"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CURRENT_FEES } from "@/lib/fees";
import { yen } from "@/lib/format";
import type { Condition } from "@/lib/types";

type ConnectStatus = {
  loggedIn: boolean;
  connected: boolean;
  chargesEnabled: boolean;
  handle: string | null;
};

type Category = "tops" | "bottoms" | "outer" | "shoes" | "bag" | "accessory";

export default function SellPage() {
  const router = useRouter();
  const [price, setPrice] = useState("");
  const [title, setTitle] = useState("");
  const [brand, setBrand] = useState("");
  const [size, setSize] = useState("");
  const [condition, setCondition] = useState<Condition>("good");
  const [category, setCategory] = useState<Category>("tops");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<ConnectStatus | null>(null);
  const [loadingConnect, setLoadingConnect] = useState(false);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [connectError, setConnectError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const priceNum = Number(price) || 0;
  const fee = Math.round(priceNum * CURRENT_FEES.single);
  const payout = priceNum - fee;

  useEffect(() => {
    fetch("/api/connect/status")
      .then((r) => r.json())
      .then(setStatus)
      .catch(() =>
        setStatus({
          loggedIn: false,
          connected: false,
          chargesEnabled: false,
          handle: null,
        })
      );
  }, []);

  async function startConnect() {
    setLoadingConnect(true);
    setConnectError(null);
    try {
      const res = await fetch("/api/connect/onboard", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Connect登録に失敗しました。");
      if (data.url) window.location.href = data.url;
      else throw new Error("登録URLを取得できませんでした。");
    } catch (e) {
      setConnectError(e instanceof Error ? e.message : "エラーが発生しました。");
    } finally {
      setLoadingConnect(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    if (!status?.chargesEnabled) {
      setSubmitError("先にConnect登録を完了してください。");
      return;
    }

    setLoadingSubmit(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          brand: brand || undefined,
          size,
          priceJpy: priceNum,
          condition,
          category,
          description: description || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "出品に失敗しました。");
      router.push(`/product/${data.id}`);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "エラーが発生しました。");
    } finally {
      setLoadingSubmit(false);
    }
  }

  if (status === null) {
    return (
      <div className="container-x py-20">
        <p className="text-sm text-muted">読み込み中...</p>
      </div>
    );
  }

  if (!status.loggedIn) {
    return (
      <div className="container-x py-20">
        <p className="label">Sell</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tightest">出品する</h1>
        <p className="mt-3 max-w-xl text-sm text-muted">出品にはログインが必要です。</p>
        <Link href="/login" className="btn mt-8 inline-flex">
          ログイン
        </Link>
      </div>
    );
  }

  return (
    <div className="container-x py-14">
      <p className="label">Sell</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tightest">出品する</h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        Y2Kアイテムを出品。保存するとショップに表示され、Connect経由で売上を受け取れます。
      </p>

      <div className="mt-8 max-w-xl border border-line p-5 text-sm">
        <div className="flex items-center justify-between gap-4">
          <span className="text-muted">Stripe Connect</span>
          <span>
            {status.chargesEnabled ? "有効" : status.connected ? "確認中" : "未登録"}
          </span>
        </div>
        {status.handle && (
          <div className="mt-2 flex justify-between text-muted">
            <span>ハンドル</span>
            <span>@{status.handle}</span>
          </div>
        )}
        {!status.chargesEnabled && (
          <button
            type="button"
            className="btn mt-4 w-full"
            onClick={startConnect}
            disabled={loadingConnect}
          >
            {loadingConnect ? "処理中..." : "Connect登録を始める"}
          </button>
        )}
        {connectError && <p className="mt-3 text-xs text-muted">{connectError}</p>}
      </div>

      <form className="mt-10 grid max-w-xl gap-6" onSubmit={handleSubmit}>
        <div>
          <label className="label" htmlFor="title">
            タイトル
          </label>
          <input
            id="title"
            className="input mt-2"
            placeholder="メッシュ レイヤード トップス"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            disabled={!status.chargesEnabled || loadingSubmit}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="brand">
              ブランド
            </label>
            <input
              id="brand"
              className="input mt-2"
              placeholder="no brand / vintage"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              disabled={!status.chargesEnabled || loadingSubmit}
            />
          </div>
          <div>
            <label className="label" htmlFor="size">
              サイズ
            </label>
            <input
              id="size"
              className="input mt-2"
              placeholder="M / W26 / 24.0"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              required
              disabled={!status.chargesEnabled || loadingSubmit}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="category">
              カテゴリ
            </label>
            <select
              id="category"
              className="input mt-2"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              disabled={!status.chargesEnabled || loadingSubmit}
            >
              <option value="tops">トップス</option>
              <option value="bottoms">ボトムス</option>
              <option value="outer">アウター</option>
              <option value="shoes">シューズ</option>
              <option value="bag">バッグ</option>
              <option value="accessory">小物</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="condition">
              状態
            </label>
            <select
              id="condition"
              className="input mt-2"
              value={condition}
              onChange={(e) => setCondition(e.target.value as Condition)}
              disabled={!status.chargesEnabled || loadingSubmit}
            >
              <option value="new">新品</option>
              <option value="like-new">ほぼ新品</option>
              <option value="good">良い</option>
              <option value="used">使用感あり</option>
            </select>
          </div>
        </div>

        <div>
          <label className="label" htmlFor="price">
            価格 (円)
          </label>
          <input
            id="price"
            className="input mt-2"
            inputMode="numeric"
            value={price}
            onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ""))}
            placeholder="4800"
            required
            disabled={!status.chargesEnabled || loadingSubmit}
          />
        </div>

        <div>
          <label className="label" htmlFor="description">
            説明
          </label>
          <textarea
            id="description"
            className="input mt-2 min-h-28"
            placeholder="素材・ダメージの有無など"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={!status.chargesEnabled || loadingSubmit}
          />
        </div>

        {priceNum > 0 && (
          <div className="border border-line p-5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">販売価格</span>
              <span className="tabular-nums">{yen(priceNum)}</span>
            </div>
            <div className="mt-2 flex justify-between text-muted">
              <span>手数料（ローンチ {Math.round(CURRENT_FEES.single * 100)}%）</span>
              <span className="tabular-nums">- {yen(fee)}</span>
            </div>
            <div className="mt-3 flex justify-between border-t border-line pt-3">
              <span>受取額（Stripe手数料を除く前）</span>
              <span className="tabular-nums">{yen(payout)}</span>
            </div>
          </div>
        )}

        {submitError && <p className="text-sm text-muted">{submitError}</p>}

        <button
          type="submit"
          className="btn"
          disabled={!status.chargesEnabled || loadingSubmit}
        >
          {loadingSubmit ? "保存中..." : "出品する"}
        </button>
      </form>
    </div>
  );
}
