import { createClient } from "@/lib/supabase/server";
import { isSupabaseEnabled } from "@/lib/supabase/config";
import {
  products as seedProducts,
  looks as seedLooks,
  sellers as seedSellers,
} from "@/lib/data";
import type {
  Look,
  LookWithItems,
  Product,
  ProductWithSeller,
  Seller,
} from "@/lib/types";

// データ取得層。
// Supabase が設定されていれば DB から、未設定ならシードデータから返す。
// これにより env なしでも開発でき、設定すれば本番データに切り替わる。

function enrichProduct(p: Product, sellersById: Map<string, Seller>): ProductWithSeller {
  return { ...p, sellerHandle: sellersById.get(p.sellerId)?.handle ?? "unknown" };
}

function buildSeed() {
  const sellersById = new Map(seedSellers.map((s) => [s.id, s]));
  return { sellersById };
}

// --- 商品 ---

function seedProductsEnriched(): ProductWithSeller[] {
  const { sellersById } = buildSeed();
  return seedProducts.map((p) => enrichProduct(p, sellersById));
}

export async function fetchProducts(): Promise<ProductWithSeller[]> {
  if (!isSupabaseEnabled()) return seedProductsEnriched();

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*, sellers(handle)")
      .eq("status", "active")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return seedProductsEnriched();
    return data.map(mapDbProduct);
  } catch {
    return seedProductsEnriched();
  }
}

export async function fetchProduct(id: string): Promise<ProductWithSeller | null> {
  const seedFallback = () => {
    const { sellersById } = buildSeed();
    const p = seedProducts.find((x) => x.id === id);
    return p ? enrichProduct(p, sellersById) : null;
  };

  if (!isSupabaseEnabled()) return seedFallback();

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*, sellers(handle)")
      .eq("id", id)
      .maybeSingle();

    if (error) return seedFallback();
    if (!data) return null;
    return mapDbProduct(data);
  } catch {
    return seedFallback();
  }
}

export async function fetchProductsBySeller(
  sellerId: string
): Promise<ProductWithSeller[]> {
  const all = await fetchProducts();
  return all.filter((p) => p.sellerId === sellerId);
}

// --- ルック ---

export async function fetchLooks(): Promise<LookWithItems[]> {
  const seedFallback = () => seedLooks.map((l) => buildSeedLook(l));

  if (!isSupabaseEnabled()) return seedFallback();

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("looks")
      .select("*, sellers(handle), look_items(product_id)")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return seedFallback();

    const products = await fetchProducts();
    const productsById = new Map(products.map((p) => [p.id, p]));

    return data.map((row: any) => mapDbLook(row, productsById));
  } catch {
    return seedFallback();
  }
}

export async function fetchLook(id: string): Promise<LookWithItems | null> {
  const all = await fetchLooks();
  return all.find((l) => l.id === id) ?? null;
}

export async function fetchLooksBySeller(
  sellerId: string
): Promise<LookWithItems[]> {
  const all = await fetchLooks();
  return all.filter((l) => l.sellerId === sellerId);
}

// --- 出品者 ---

export async function fetchSeller(id: string): Promise<Seller | null> {
  const seedFallback = () => seedSellers.find((s) => s.id === id) ?? null;

  if (!isSupabaseEnabled()) return seedFallback();

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("sellers")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) return seedFallback();
    if (!data) return null;
    return {
      id: data.id,
      handle: data.handle,
      name: data.name,
      tiktok: data.tiktok ?? undefined,
      bio: data.bio ?? undefined,
    };
  } catch {
    return seedFallback();
  }
}

// --- マッピング ---

function mapDbProduct(row: any): ProductWithSeller {
  return {
    id: row.id,
    title: row.title,
    brand: row.brand ?? undefined,
    priceJpy: row.price_jpy,
    size: row.size,
    condition: row.condition,
    category: row.category,
    sellerId: row.seller_id,
    swatch: row.swatch ?? "#e3e3e3",
    description: row.description ?? undefined,
    sellerHandle: row.sellers?.handle ?? "unknown",
  };
}

function mapDbLook(
  row: any,
  productsById: Map<string, ProductWithSeller>
): LookWithItems {
  const ids: string[] = (row.look_items ?? []).map((li: any) => li.product_id);
  const items = ids
    .map((id) => productsById.get(id))
    .filter((p): p is ProductWithSeller => Boolean(p));
  return {
    id: row.id,
    title: row.title,
    sellerId: row.seller_id,
    tiktokUrl: row.tiktok_url ?? undefined,
    note: row.note ?? undefined,
    productIds: ids,
    sellerHandle: row.sellers?.handle ?? "unknown",
    items,
    total: items.reduce((sum, p) => sum + p.priceJpy, 0),
  };
}

function buildSeedLook(l: Look): LookWithItems {
  const { sellersById } = buildSeed();
  const items = l.productIds
    .map((id) => seedProducts.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .map((p) => enrichProduct(p, sellersById));
  return {
    ...l,
    sellerHandle: sellersById.get(l.sellerId)?.handle ?? "unknown",
    items,
    total: items.reduce((sum, p) => sum + p.priceJpy, 0),
  };
}
