import Link from "next/link";
import { redirect } from "next/navigation";
import { isSupabaseEnabled } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  if (!isSupabaseEnabled()) {
    return (
      <div className="container-x py-20">
        <h1 className="text-2xl font-semibold tracking-tight">マイページ</h1>
        <p className="mt-3 text-sm text-muted">
          Supabaseが未設定です。.env.local を設定するとログイン情報が表示されます。
        </p>
      </div>
    );
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <div className="container-x py-16">
      <p className="label">Account</p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight">マイページ</h1>

      <dl className="mt-8 max-w-md divide-y divide-line border-y border-line text-sm">
        <div className="grid grid-cols-[120px_1fr] py-4">
          <dt className="text-muted">メール</dt>
          <dd>{user.email}</dd>
        </div>
        <div className="grid grid-cols-[120px_1fr] py-4">
          <dt className="text-muted">ユーザーID</dt>
          <dd className="truncate font-mono text-xs">{user.id}</dd>
        </div>
      </dl>

      <div className="mt-8 flex gap-3">
        <Link href="/sell" className="btn">
          出品する
        </Link>
        <form action="/auth/signout" method="post">
          <button type="submit" className="btn-outline">
            ログアウト
          </button>
        </form>
      </div>
    </div>
  );
}
