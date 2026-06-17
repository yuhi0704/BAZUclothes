import { NextResponse } from "next/server";
import { fetchProduct } from "@/lib/queries";
import { getSellerConnectBySellerId } from "@/lib/sellers";
import { CURRENT_FEES } from "@/lib/fees";
import { getStripe, siteOrigin } from "@/lib/stripe/server";

type IncomingItem = { productId: string };

// Stripe Connect Express を使ったチェックアウト。
// 環境変数が未設定の場合は、セットアップ手順を返して開発を止めない。
export async function POST(req: Request) {
  let body: { items?: IncomingItem[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }

  const items = body.items ?? [];
  if (items.length === 0) {
    return NextResponse.json({ error: "cart is empty" }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      {
        message:
          "Stripeが未設定です。.env.local に STRIPE_SECRET_KEY を設定すると決済が有効になります。",
      },
      { status: 200 }
    );
  }

  const origin = siteOrigin(req);

  // 商品をサーバー側で再取得（価格の改ざん防止）
  const fetched = await Promise.all(items.map((i) => fetchProduct(i.productId)));
  const resolved = fetched.filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  if (resolved.length === 0) {
    return NextResponse.json({ error: "no valid items" }, { status: 400 });
  }

  const isLook = resolved.length > 1;
  const feeRate = isLook ? CURRENT_FEES.look : CURRENT_FEES.single;

  const subtotal = resolved.reduce((sum, p) => sum + p.priceJpy, 0);
  const applicationFee = Math.round(subtotal * feeRate);

  // Phase 1: 単一出品者のルック/単品のみ分配対応。
  // 複数出品者ルックは Phase 3 で transfer を分割する。
  const sellerId = resolved[0].sellerId;
  const connect = await getSellerConnectBySellerId(sellerId);
  const sellerStripeAccount =
    connect?.chargesEnabled && connect.stripeAccountId
      ? connect.stripeAccountId
      : process.env[`STRIPE_ACCOUNT_${sellerId.toUpperCase().replace(/-/g, "_")}`];

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: resolved.map((p) => ({
        quantity: 1,
        price_data: {
          currency: "jpy",
          unit_amount: p.priceJpy,
          product_data: { name: p.title },
        },
      })),
      payment_intent_data: sellerStripeAccount
        ? {
            application_fee_amount: applicationFee,
            transfer_data: { destination: sellerStripeAccount },
          }
        : undefined,
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Stripeの決済セッション作成に失敗しました。";
    console.error("checkout error:", message);
    return NextResponse.json(
      { error: `決済の準備に失敗しました: ${message}` },
      { status: 502 }
    );
  }
}
