"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ConnectReturnPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Connect登録を確認しています...");

  useEffect(() => {
    fetch("/api/connect/status")
      .then((r) => r.json())
      .then((data) => {
        if (data.chargesEnabled) {
          setMessage("Connect登録が完了しました。出品できます。");
        } else {
          setMessage(
            "登録情報を受け取りました。Stripe側の確認が完了すると出品できます。"
          );
        }
      })
      .catch(() => setMessage("状態の確認に失敗しました。出品ページから再度お試しください。"));
  }, []);

  return (
    <div className="container-x py-24 text-center">
      <p className="label">Connect</p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight">出品者登録</h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
        {message}
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/sell" className="btn">
          出品ページへ
        </Link>
        <button type="button" className="btn-outline" onClick={() => router.push("/")}>
          ホームへ
        </button>
      </div>
    </div>
  );
}
