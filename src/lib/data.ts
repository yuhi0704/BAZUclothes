import type { Look, Product, Seller } from "./types";

// Phase 1 のシードデータ。
// 本番では Supabase の sellers / products / looks テーブルに置き換える。

export const sellers: Seller[] = [
  {
    id: "s1",
    handle: "y2k_aoi",
    name: "AOI",
    tiktok: "https://www.tiktok.com/@y2k_aoi",
    bio: "2000年代のリアルY2K古着。原宿・下北で買付け。",
  },
  {
    id: "s2",
    handle: "rin_archive",
    name: "RIN",
    tiktok: "https://www.tiktok.com/@rin_archive",
    bio: "ローライズ・メッシュ・キラキラ。甘辛ミックス。",
  },
  {
    id: "s3",
    handle: "kotaro.vtg",
    name: "KOTARO",
    tiktok: "https://www.tiktok.com/@kotaro.vtg",
    bio: "メンズY2K / バギー / スポーツミックス。",
  },
];

export const products: Product[] = [
  {
    id: "p1",
    title: "メッシュ レイヤード トップス",
    brand: "no brand",
    priceJpy: 4800,
    size: "M",
    condition: "good",
    category: "tops",
    sellerId: "s2",
    swatch: "#d9d2c7",
    description:
      "透け感のあるメッシュ素材。2000年代らしいレイヤードスタイルに。目立つダメージなし。",
  },
  {
    id: "p2",
    title: "ローライズ フレア デニム",
    brand: "vintage",
    priceJpy: 7600,
    size: "W26",
    condition: "good",
    category: "bottoms",
    sellerId: "s2",
    swatch: "#9fb2c7",
    description: "ウエスト低め、裾フレア。リアルY2Kシルエット。",
  },
  {
    id: "p3",
    title: "ベビーフォト プリント ベロアジップ",
    brand: "vintage",
    priceJpy: 6200,
    size: "S",
    condition: "like-new",
    category: "outer",
    sellerId: "s1",
    swatch: "#c8b6d6",
    description: "ベロア素材のジップアップ。発色良好。",
  },
  {
    id: "p4",
    title: "厚底 スニーカー",
    brand: "no brand",
    priceJpy: 5400,
    size: "24.0",
    condition: "good",
    category: "shoes",
    sellerId: "s1",
    swatch: "#e3e3e3",
    description: "プラットフォームソール。コーデの主役に。",
  },
  {
    id: "p5",
    title: "ミニ ハンドバッグ",
    brand: "vintage",
    priceJpy: 3900,
    size: "F",
    condition: "good",
    category: "bag",
    sellerId: "s1",
    swatch: "#cfc2a8",
    description: "手のひらサイズ。Y2Kの定番アクセント。",
  },
  {
    id: "p6",
    title: "バギー カーゴ パンツ",
    brand: "vintage",
    priceJpy: 8200,
    size: "L",
    condition: "good",
    category: "bottoms",
    sellerId: "s3",
    swatch: "#b9b3a3",
    description: "ワイドシルエットのカーゴ。メンズY2Kに。",
  },
  {
    id: "p7",
    title: "ロゴ プリント Tシャツ",
    brand: "vintage",
    priceJpy: 3200,
    size: "XL",
    condition: "used",
    category: "tops",
    sellerId: "s3",
    swatch: "#cdd1cf",
    description: "ビッグシルエット。プリントに味あり。",
  },
  {
    id: "p8",
    title: "サングラス (スモール)",
    brand: "no brand",
    priceJpy: 2400,
    size: "F",
    condition: "like-new",
    category: "accessory",
    sellerId: "s2",
    swatch: "#bdbdbd",
    description: "細フレームのスモールサングラス。",
  },
];

export const looks: Look[] = [
  {
    id: "l1",
    title: "甘辛ミックス ローライズ",
    sellerId: "s2",
    tiktokUrl: "https://www.tiktok.com/@rin_archive/video/0000000000000000000",
    productIds: ["p1", "p2", "p8"],
    note: "TikTokでバズった3点セット。",
  },
  {
    id: "l2",
    title: "ベロア × 厚底",
    sellerId: "s1",
    tiktokUrl: "https://www.tiktok.com/@y2k_aoi/video/0000000000000000000",
    productIds: ["p3", "p4", "p5"],
    note: "全身でまとめ買いできるコーデ。",
  },
  {
    id: "l3",
    title: "メンズ バギー スポーツミックス",
    sellerId: "s3",
    tiktokUrl: "https://www.tiktok.com/@kotaro.vtg/video/0000000000000000000",
    productIds: ["p7", "p6"],
    note: "ゆるシルエットのメンズコーデ。",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getLook(id: string): Look | undefined {
  return looks.find((l) => l.id === id);
}

export function getSeller(id: string): Seller | undefined {
  return sellers.find((s) => s.id === id);
}

export function lookProducts(look: Look): Product[] {
  return look.productIds
    .map((id) => getProduct(id))
    .filter((p): p is Product => Boolean(p));
}

export function lookTotal(look: Look): number {
  return lookProducts(look).reduce((sum, p) => sum + p.priceJpy, 0);
}
