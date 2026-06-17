import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getSellerByUserId } from "@/lib/sellers";
import type { Condition } from "@/lib/types";

const CATEGORIES = ["tops", "bottoms", "outer", "shoes", "bag", "accessory"] as const;
const CONDITIONS: Condition[] = ["new", "like-new", "good", "used"];

const SWATCHES = [
  "#d9d2c7",
  "#9fb2c7",
  "#c8b6d6",
  "#e3e3e3",
  "#cfc2a8",
  "#b9b3a3",
  "#cdd1cf",
  "#bdbdbd",
];

type ProductBody = {
  title?: string;
  brand?: string;
  size?: string;
  priceJpy?: number;
  condition?: Condition;
  category?: (typeof CATEGORIES)[number];
  description?: string;
};

function randomSwatch(): string {
  return SWATCHES[Math.floor(Math.random() * SWATCHES.length)];
}

export async function POST(req: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return NextResponse.json({ error: "ログインが必要です。" }, { status: 401 });
  }

  const seller = await getSellerByUserId(user.id);
  if (!seller) {
    return NextResponse.json(
      { error: "出品者プロフィールがありません。Connect登録から始めてください。" },
      { status: 403 }
    );
  }

  if (!seller.chargesEnabled) {
    return NextResponse.json(
      { error: "Stripe Connectの登録が完了していません。" },
      { status: 403 }
    );
  }

  let body: ProductBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "リクエストが不正です。" }, { status: 400 });
  }

  const title = body.title?.trim();
  const size = body.size?.trim();
  const priceJpy = Number(body.priceJpy);
  const condition = body.condition;
  const category = body.category;

  if (!title || title.length < 2) {
    return NextResponse.json({ error: "タイトルを入力してください。" }, { status: 400 });
  }
  if (!size) {
    return NextResponse.json({ error: "サイズを入力してください。" }, { status: 400 });
  }
  if (!Number.isFinite(priceJpy) || priceJpy < 100) {
    return NextResponse.json({ error: "価格は100円以上で入力してください。" }, { status: 400 });
  }
  if (!condition || !CONDITIONS.includes(condition)) {
    return NextResponse.json({ error: "状態を選択してください。" }, { status: 400 });
  }
  if (!category || !CATEGORIES.includes(category)) {
    return NextResponse.json({ error: "カテゴリを選択してください。" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("products")
    .insert({
      seller_id: seller.id,
      title,
      brand: body.brand?.trim() || null,
      price_jpy: priceJpy,
      size,
      condition,
      category,
      description: body.description?.trim() || null,
      swatch: randomSwatch(),
      status: "active",
    })
    .select("id")
    .single();

  if (error || !data) {
    console.error("product insert error:", error?.message);
    return NextResponse.json(
      { error: error?.message ?? "商品の保存に失敗しました。" },
      { status: 502 }
    );
  }

  return NextResponse.json({ id: data.id });
}
