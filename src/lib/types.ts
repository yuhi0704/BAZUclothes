export type Condition = "new" | "like-new" | "good" | "used";

export type Seller = {
  id: string;
  handle: string;
  name: string;
  tiktok?: string;
  bio?: string;
};

export type Product = {
  id: string;
  title: string;
  brand?: string;
  priceJpy: number;
  size: string;
  condition: Condition;
  category: "tops" | "bottoms" | "outer" | "shoes" | "bag" | "accessory";
  sellerId: string;
  // 単一画像のプレースホルダ。実画像は Supabase Storage 等に後で差し替え。
  swatch: string;
  description?: string;
};

export type Look = {
  id: string;
  title: string;
  sellerId: string;
  tiktokUrl?: string;
  productIds: string[];
  // ローンチ期の手数料率（出品種別ごと）。詳細は lib/fees.ts。
  note?: string;
};

// 画面表示用にデータを結合したDTO（出品者ハンドルなどを含む）
export type ProductWithSeller = Product & {
  sellerHandle: string;
};

export type LookWithItems = Look & {
  sellerHandle: string;
  items: ProductWithSeller[];
  total: number;
};
