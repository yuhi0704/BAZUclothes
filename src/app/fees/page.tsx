import { LAUNCH_FEES, STANDARD_FEES } from "@/lib/fees";

const rows: { kind: keyof typeof LAUNCH_FEES; label: string }[] = [
  { kind: "single", label: "単品出品" },
  { kind: "look", label: "ルック丸ごと" },
  { kind: "request", label: "リクエスト成約" },
  { kind: "exchange", label: "交換（追い金部分）" },
];

export default function FeesPage() {
  return (
    <div className="container-x py-14">
      <p className="label">Fees</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tightest">手数料</h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        プラットフォーム手数料です。Stripeの決済手数料は別途かかります。
        ローンチ期は通常より割安に設定しています。
      </p>

      <div className="mt-10 max-w-xl border border-line">
        <div className="grid grid-cols-3 border-b border-line bg-subtle text-xs uppercase tracking-[0.14em] text-muted">
          <div className="px-4 py-3">種別</div>
          <div className="px-4 py-3">ローンチ期</div>
          <div className="px-4 py-3">通常期</div>
        </div>
        {rows.map((r) => (
          <div key={r.kind} className="grid grid-cols-3 border-b border-line text-sm last:border-b-0">
            <div className="px-4 py-3">{r.label}</div>
            <div className="px-4 py-3 tabular-nums">
              {Math.round(LAUNCH_FEES[r.kind] * 100)}%
            </div>
            <div className="px-4 py-3 tabular-nums text-muted">
              {Math.round(STANDARD_FEES[r.kind] * 100)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
