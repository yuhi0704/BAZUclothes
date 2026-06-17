export default function AboutPage() {
  return (
    <div className="container-x py-14">
      <p className="label">About</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tightest">
        BAZUclothesとは
      </h1>
      <div className="mt-6 max-w-2xl space-y-5 text-sm leading-relaxed text-muted">
        <p>
          BAZUclothesは、Y2K（2000年代）ファッションに特化したマーケットプレイスです。
          TikTokで見たコーデを、一着ずつ探すのではなく「丸ごと」買える体験を目指しています。
        </p>
        <p>
          出品者はコーデを「ルック」としてまとめて出品でき、購入者は1回のチェックアウトで
          全身を揃えられます。欲しい服はリクエストでき、持っている人から逆オファーが届きます。
        </p>
        <p>
          決済はStripeで安全に処理され、カード情報がサイトに保存されることはありません。
        </p>
      </div>
    </div>
  );
}
