import Link from "next/link";

const cols = [
  {
    title: "Marketplace",
    links: [
      { href: "/looks", label: "Looks" },
      { href: "/shop", label: "Shop" },
      { href: "/requests", label: "Requests" },
      { href: "/sell", label: "Sell" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "BAZUclothesとは" },
      { href: "/fees", label: "手数料" },
      { href: "/legal/tokushoho", label: "特定商取引法に基づく表記" },
      { href: "/legal/privacy", label: "プライバシーポリシー" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="text-lg font-semibold tracking-tightest">
            BAZUclothes
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            TikTokで見たコーデを、丸ごと買える・出品できる。Y2K専門のマーケットプレイス。
          </p>
        </div>

        {cols.map((col) => (
          <div key={col.title}>
            <div className="label">{col.title}</div>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm tracking-tight text-muted transition-colors hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="container-x flex h-14 items-center justify-between text-xs text-muted">
          <span>© {new Date().getFullYear()} BAZUclothes</span>
          <span>Made for Y2K</span>
        </div>
      </div>
    </footer>
  );
}
