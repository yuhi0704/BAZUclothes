import Link from "next/link";
import { LookCard } from "@/components/LookCard";
import { ProductCard } from "@/components/ProductCard";
import { fetchLooks, fetchProducts } from "@/lib/queries";
import { feeLabel } from "@/lib/fees";

export default async function HomePage() {
  const [looks, products] = await Promise.all([fetchLooks(), fetchProducts()]);

  return (
    <>
      <section className="border-b border-line">
        <div className="container-x py-20 sm:py-28">
          <p className="label">Y2K marketplace</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tightest sm:text-6xl">
            TikTokで見たコーデを、
            <br />
            丸ごと買える・出品できる。
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            一着ずつ探すフリマじゃない。動画のコーデをそのままカートへ。
            欲しい服はリクエストすれば、持っている人から届く。
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/looks" className="btn">
              ルックを見る
            </Link>
            <Link href="/sell" className="btn-outline">
              出品する
            </Link>
          </div>
          <p className="mt-6 text-xs text-muted">
            ローンチ手数料 単品 {feeLabel("single")} / ルック {feeLabel("look")}（通常より割安）
          </p>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Looks</h2>
          <Link href="/looks" className="text-sm text-muted hover:text-ink">
            すべて見る
          </Link>
        </div>
        <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {looks.map((look) => (
            <LookCard key={look.id} look={look} />
          ))}
        </div>
      </section>

      <section className="container-x py-8 pb-20">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold tracking-tight">New arrivals</h2>
          <Link href="/shop" className="text-sm text-muted hover:text-ink">
            すべて見る
          </Link>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
