"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { yen } from "@/lib/format";
import { CURRENT_FEES } from "@/lib/fees";

export default function CartPage() {
  const { items, remove, total, clear } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isLook = items.length > 1;
  const feeRate = isLook ? CURRENT_FEES.look : CURRENT_FEES.single;
  const fee = Math.round(total * feeRate);

  async function checkout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "checkout failed");
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.message ?? "決済はまだ設定されていません。");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました。");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="container-x py-20">
        <h1 className="text-2xl font-semibold tracking-tight">カート</h1>
        <p className="mt-3 text-sm text-muted">カートは空です。</p>
        <div className="mt-6 flex gap-3">
          <Link href="/looks" className="btn">
            ルックを見る
          </Link>
          <Link href="/shop" className="btn-outline">
            単品を見る
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-12">
      <h1 className="text-2xl font-semibold tracking-tight">カート</h1>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div className="divide-y divide-line border-y border-line">
          {items.map((item) => (
            <div key={item.productId} className="flex items-center gap-4 py-4">
              <div
                className="h-20 w-16 shrink-0 border border-line"
                style={{ backgroundColor: item.swatch }}
              />
              <div className="min-w-0 flex-1">
                <Link
                  href={`/product/${item.productId}`}
                  className="text-sm tracking-tight hover:text-muted"
                >
                  {item.title}
                </Link>
              </div>
              <div className="text-sm tabular-nums">{yen(item.priceJpy)}</div>
              <button
                type="button"
                onClick={() => remove(item.productId)}
                className="text-xs text-muted underline hover:text-ink"
              >
                削除
              </button>
            </div>
          ))}
        </div>

        <div>
          <div className="border border-line p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">小計</span>
              <span className="tabular-nums">{yen(total)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-muted">
              <span>うちプラットフォーム手数料（参考）</span>
              <span className="tabular-nums">{yen(fee)}</span>
            </div>
            <div className="mt-4 border-t border-line pt-4 text-xs text-muted">
              送料・Stripe決済手数料は別途。手数料は出品者の売上から差し引かれます。
            </div>

            <button
              type="button"
              onClick={checkout}
              disabled={loading}
              className="btn mt-6 w-full disabled:opacity-50"
            >
              {loading ? "処理中..." : "レジに進む"}
            </button>

            {error && (
              <p className="mt-3 text-xs text-muted">{error}</p>
            )}

            <button
              type="button"
              onClick={clear}
              className="mt-3 w-full text-xs text-muted underline hover:text-ink"
            >
              カートを空にする
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
