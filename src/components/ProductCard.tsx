import Link from "next/link";
import type { ProductWithSeller } from "@/lib/types";
import { yen, conditionLabel } from "@/lib/format";

export function ProductCard({ product }: { product: ProductWithSeller }) {
  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div
        className="aspect-[4/5] w-full border border-line"
        style={{ backgroundColor: product.swatch }}
      />
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm tracking-tight">{product.title}</div>
          <div className="mt-1 truncate text-xs text-muted">
            @{product.sellerHandle} · {product.size} ·{" "}
            {conditionLabel(product.condition)}
          </div>
        </div>
        <div className="shrink-0 text-sm tabular-nums">{yen(product.priceJpy)}</div>
      </div>
    </Link>
  );
}
