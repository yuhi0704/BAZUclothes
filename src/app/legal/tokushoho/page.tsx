const rows: { label: string; value: string }[] = [
  { label: "販売事業者", value: "（運営者氏名を記載）" },
  { label: "運営統括責任者", value: "（氏名を記載）" },
  { label: "所在地", value: "（連絡可能な住所を記載。請求があれば遅滞なく開示）" },
  { label: "連絡先", value: "（メールアドレスを記載）" },
  { label: "販売価格", value: "各商品ページに表示" },
  { label: "商品代金以外の必要料金", value: "送料、Stripe決済手数料" },
  { label: "支払方法", value: "クレジットカード（Stripe）" },
  { label: "支払時期", value: "注文確定時" },
  { label: "引渡し時期", value: "出品者の発送後、追跡番号を通知" },
  {
    label: "返品・交換",
    value:
      "商品到着後の返品可否は各取引・商品ページの条件に従います。不良品の場合は到着後7日以内にご連絡ください。",
  },
];

export default function TokushohoPage() {
  return (
    <div className="container-x py-14">
      <p className="label">Legal</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tightest">
        特定商取引法に基づく表記
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        ※ 公開前に括弧内を実際の情報に置き換えてください。
      </p>

      <dl className="mt-10 max-w-2xl divide-y divide-line border-y border-line">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[200px_1fr]">
            <dt className="text-sm text-muted">{r.label}</dt>
            <dd className="text-sm leading-relaxed">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
