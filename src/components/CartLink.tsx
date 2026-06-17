"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export function CartLink() {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      className="text-sm tracking-tight text-muted transition-colors hover:text-ink"
    >
      Cart{count > 0 ? ` (${count})` : ""}
    </Link>
  );
}
