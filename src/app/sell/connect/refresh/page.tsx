"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ConnectRefreshPage() {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/connect/onboard", { method: "POST" })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "再開に失敗しました。");
        if (data.url) window.location.href = data.url;
        else throw new Error("登録URLを取得できませんでした。");
      })
      .catch((e) => setError(e instanceof Error ? e.message : "エラーが発生しました。"));
  }, []);

  return (
    <div className="container-x py-24 text-center">
      <p className="label">Connect</p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight">登録を再開</h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
        {error ?? "Stripeの登録画面へ移動しています..."}
      </p>
      {error && (
        <div className="mt-8">
          <Link href="/sell" className="btn">
            出品ページへ戻る
          </Link>
        </div>
      )}
    </div>
  );
}
