import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="container-x py-24 text-center">
      <p className="label">Order</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tightest">
        ご購入ありがとうございます
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
        注文を受け付けました。出品者が発送すると、追跡番号がマイページに表示されます。
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/looks" className="btn">
          ルックを見る
        </Link>
        <Link href="/" className="btn-outline">
          ホームへ
        </Link>
      </div>
    </div>
  );
}
