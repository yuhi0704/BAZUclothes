import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-28 text-center">
      <p className="label">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tightest">
        ページが見つかりません
      </h1>
      <div className="mt-8">
        <Link href="/" className="btn">
          ホームへ戻る
        </Link>
      </div>
    </div>
  );
}
