import Link from "next/link";
import { notFound } from "next/navigation";
import { AddProductButton } from "@/components/AddToCart";
import { fetchProduct, fetchSeller } from "@/lib/queries";
import { yen, conditionLabel } from "@/lib/format";

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await fetchProduct(params.id);
  if (!product) notFound();
  const seller = await fetchSeller(product.sellerId);

  return (
    <div className="container-x py-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <div
          className="aspect-[4/5] w-full border border-line"
          style={{ backgroundColor: product.swatch }}
        />

        <div className="lg:py-2">
          <div className="text-xs text-muted">{product.brand ?? "no brand"}</div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            {product.title}
          </h1>
          <div className="mt-4 text-2xl tabular-nums">{yen(product.priceJpy)}</div>

          <dl className="mt-8 grid grid-cols-2 gap-y-4 border-t border-line pt-6 text-sm">
            <dt className="text-muted">サイズ</dt>
            <dd>{product.size}</dd>
            <dt className="text-muted">状態</dt>
            <dd>{conditionLabel(product.condition)}</dd>
            <dt className="text-muted">出品者</dt>
            <dd>
              <Link href={`/seller/${product.sellerId}`} className="underline">
                @{seller?.handle ?? product.sellerHandle}
              </Link>
            </dd>
          </dl>

          {product.description && (
            <p className="mt-6 text-sm leading-relaxed text-muted">
              {product.description}
            </p>
          )}

          <div className="mt-8">
            <AddProductButton
              item={{
                productId: product.id,
                title: product.title,
                priceJpy: product.priceJpy,
                sellerId: product.sellerId,
                swatch: product.swatch,
              }}
            />
            <p className="mt-3 text-xs text-muted">
              決済はStripeで安全に処理されます。カード情報はサイトに保存されません。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
