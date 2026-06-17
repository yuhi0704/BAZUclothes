import { yen } from "@/lib/format";

const sampleRequests = [
  {
    id: "r1",
    title: "ローライズのフレアデニム探してます",
    budget: 8000,
    size: "W26",
    handle: "mami_y2k",
    offers: 3,
  },
  {
    id: "r2",
    title: "ベロアのセットアップ、上下で",
    budget: 12000,
    size: "M",
    handle: "saki000",
    offers: 1,
  },
  {
    id: "r3",
    title: "メンズ バギーカーゴ ブラック系",
    budget: 9000,
    size: "L",
    handle: "ren.vtg",
    offers: 5,
  },
];

export default function RequestsPage() {
  return (
    <div className="container-x py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Requests</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tightest">
            欲しい服をリクエスト
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            探す代わりに「欲しい」を投稿。条件に合う服を持っている人が逆オファーします。
          </p>
        </div>
        <button className="btn">リクエストを投稿</button>
      </div>

      <div className="mt-10 divide-y divide-line border-y border-line">
        {sampleRequests.map((r) => (
          <div
            key={r.id}
            className="flex flex-wrap items-center justify-between gap-4 py-5"
          >
            <div className="min-w-0">
              <div className="text-sm tracking-tight">{r.title}</div>
              <div className="mt-1 text-xs text-muted">
                @{r.handle} · サイズ {r.size} · 予算 {yen(r.budget)}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="tag">{r.offers}件のオファー</span>
              <button className="btn-outline px-4 py-2">オファーする</button>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-muted">
        Phase 1ではサンプル表示です。Supabase接続後に投稿・オファーが保存されます。
      </p>
    </div>
  );
}
