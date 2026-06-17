import Link from "next/link";
import { CartLink } from "./CartLink";
import { isSupabaseEnabled } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

const nav = [
  { href: "/looks", label: "Looks" },
  { href: "/shop", label: "Shop" },
  { href: "/requests", label: "Requests" },
  { href: "/sell", label: "Sell" },
];

async function getUserEmail(): Promise<string | null> {
  if (!isSupabaseEnabled()) return null;
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user?.email ?? null;
  } catch {
    return null;
  }
}

export async function Header() {
  const email = await getUserEmail();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tightest">
          BAZUclothes
        </Link>

        <nav className="hidden items-center gap-8 sm:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm tracking-tight text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <CartLink />
          {email ? (
            <div className="flex items-center gap-3">
              <Link
                href="/account"
                className="hidden max-w-[160px] truncate text-sm text-muted hover:text-ink sm:inline"
              >
                {email}
              </Link>
              <form action="/auth/signout" method="post">
                <button type="submit" className="btn-outline px-4 py-2">
                  Logout
                </button>
              </form>
            </div>
          ) : (
            <Link href="/login" className="btn-outline px-4 py-2">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
