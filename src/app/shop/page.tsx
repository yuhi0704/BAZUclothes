import { ProductCard } from "@/components/ProductCard";
import { fetchProducts } from "@/lib/queries";

export default async function ShopPage() {
  const products = await fetchProducts();

  return (
    <div className="container-x py-14">
      <p className="label">Shop</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tightest">単品で探す</h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        Y2Kの単品アイテム。サイズと状態を確認して購入できます。
      </p>

      <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
