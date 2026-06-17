import Link from "next/link";
import { notFound } from "next/navigation";
import { AddLookButton } from "@/components/AddToCart";
import { fetchLook } from "@/lib/queries";
import { yen } from "@/lib/format";
import { feeLabel } from "@/lib/fees";

export default async function LookPage({
  params,
}: {
  params: { id: string };
}) {
  const look = await fetchLook(params.id);
  if (!look) notFound();
  const items = look.items;

  return (
    <div className="container-x py-12">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="grid grid-cols-3 gap-1 border border-line p-1">
            {items.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="aspect-square"
                style={{ backgroundColor: p.swatch }}
              />
            ))}
          </div>

          <div className="mt-6 divide-y divide-line border-y border-line">
            {items.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="flex items-center justify-between py-3 text-sm transition-colors hover:text-muted"
              >
                <span>{p.title}</span>
                <span className="tabular-nums">{yen(p.priceJpy)}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:py-2">
          <p className="label">Look</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            {look.title}
          </h1>
          <div className="mt-2 text-sm text-muted">
            <Link href={`/seller/${look.sellerId}`} className="underline">
              @{look.sellerHandle}
            </Link>{" "}
            · {items.length}点セット
          </div>

          <div className="mt-6 text-2xl tabular-nums">{yen(look.total)}</div>
          <p className="mt-1 text-xs text-muted">丸ごと購入（1回のチェックアウト）</p>

          <div className="mt-8">
            <AddLookButton
              items={items.map((p) => ({
                productId: p.id,
                title: p.title,
                priceJpy: p.priceJpy,
                sellerId: p.sellerId,
                swatch: p.swatch,
              }))}
            />
          </div>

          {look.tiktokUrl && (
            <a
              href={look.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-3 w-full"
            >
              TikTokで見る
            </a>
          )}

          <p className="mt-6 text-xs leading-relaxed text-muted">
            ローンチ手数料 {feeLabel("look")}（ルック）。
            決済はStripeで処理され、出品者ごとに自動で分配されます。
          </p>
        </div>
      </div>
    </div>
  );
}
