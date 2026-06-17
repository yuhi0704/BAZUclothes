"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseEnabled } from "@/lib/supabase/config";

type Mode = "login" | "signup";

export default function LoginPage() {
  const router = useRouter();
  const enabled = isSupabaseEnabled();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);

    if (!enabled) {
      setMessage(
        "Supabaseが未設定です。.env.local に NEXT_PUBLIC_SUPABASE_URL と ANON_KEY を設定してください。"
      );
      return;
    }

    setLoading(true);
    const supabase = createClient();

    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage("確認メールを送りました。メール内のリンクから認証してください。");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "エラーが発生しました。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-x py-20">
      <div className="mx-auto max-w-sm">
        <p className="label">Account</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          {mode === "login" ? "ログイン" : "アカウント作成"}
        </h1>

        <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
          <div>
            <label className="label">メールアドレス</label>
            <input
              className="input mt-2"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="label">パスワード</label>
            <input
              className="input mt-2"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="6文字以上"
            />
          </div>
          <button className="btn" type="submit" disabled={loading}>
            {loading
              ? "処理中..."
              : mode === "login"
                ? "ログイン"
                : "登録する"}
          </button>
        </form>

        {message && <p className="mt-4 text-sm text-muted">{message}</p>}

        <button
          type="button"
          className="mt-6 text-sm text-muted underline hover:text-ink"
          onClick={() => {
            setMode(mode === "login" ? "signup" : "login");
            setMessage(null);
          }}
        >
          {mode === "login"
            ? "アカウントを作成する"
            : "既にアカウントをお持ちの方はログイン"}
        </button>
      </div>
    </div>
  );
}
