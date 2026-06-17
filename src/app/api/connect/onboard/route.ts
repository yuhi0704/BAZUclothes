import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getOrCreateSellerProfile, updateSellerStripeAccount } from "@/lib/sellers";
import { getStripe, siteOrigin } from "@/lib/stripe/server";

// ログイン済みユーザー向け Stripe Connect Express オンボーディング
export async function POST(req: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Stripeが未設定です。" }, { status: 503 });
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return NextResponse.json({ error: "ログインが必要です。" }, { status: 401 });
  }

  try {
    const seller = await getOrCreateSellerProfile(user.id, user.email);
    const origin = siteOrigin(req);

    let accountId = seller.stripeAccountId;

    if (!accountId) {
      const account = await stripe.accounts.create({
        type: "express",
        country: "JP",
        email: user.email,
        capabilities: {
          card_payments: { requested: true },
          transfers: { requested: true },
        },
        business_profile: {
          product_description: "Y2K fashion marketplace seller on BAZUclothes",
        },
        metadata: {
          bazu_seller_id: seller.id,
          bazu_user_id: user.id,
        },
      });
      accountId = account.id;
      await updateSellerStripeAccount(seller.id, accountId, false);
    }

    const accountLink = await stripe.accountLinks.create({
      account: accountId,
      refresh_url: `${origin}/sell/connect/refresh`,
      return_url: `${origin}/sell/connect/return`,
      type: "account_onboarding",
    });

    return NextResponse.json({ url: accountLink.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Connect登録に失敗しました。";
    console.error("connect onboard error:", message);
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
