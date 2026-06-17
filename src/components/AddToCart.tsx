"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart, type CartItem } from "./CartProvider";

export function AddProductButton({ item }: { item: CartItem }) {
  const { add, items } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = items.some((i) => i.productId === item.productId);

  return (
    <button
      type="button"
      className="btn w-full"
      onClick={() => {
        add(item);
        setAdded(true);
      }}
    >
      {inCart || added ? "カートに追加済み" : "カートに入れる"}
    </button>
  );
}

export function AddLookButton({ items }: { items: CartItem[] }) {
  const { addMany } = useCart();
  const router = useRouter();

  return (
    <button
      type="button"
      className="btn w-full"
      onClick={() => {
        addMany(items);
        router.push("/cart");
      }}
    >
      ルックを丸ごとカートへ（{items.length}点）
    </button>
  );
}
