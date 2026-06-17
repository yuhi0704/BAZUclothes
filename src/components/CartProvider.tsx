"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type CartItem = {
  productId: string;
  title: string;
  priceJpy: number;
  sellerId: string;
  swatch: string;
};

type CartState = {
  items: CartItem[];
  add: (item: CartItem) => void;
  addMany: (items: CartItem[]) => void;
  remove: (productId: string) => void;
  clear: () => void;
  total: number;
  count: number;
};

const CartContext = createContext<CartState | null>(null);
const STORAGE_KEY = "bazu_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const add = useCallback((item: CartItem) => {
    setItems((prev) =>
      prev.some((i) => i.productId === item.productId) ? prev : [...prev, item]
    );
  }, []);

  const addMany = useCallback((next: CartItem[]) => {
    setItems((prev) => {
      const ids = new Set(prev.map((i) => i.productId));
      const merged = [...prev];
      for (const item of next) {
        if (!ids.has(item.productId)) {
          merged.push(item);
          ids.add(item.productId);
        }
      }
      return merged;
    });
  }, []);

  const remove = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.priceJpy, 0),
    [items]
  );

  const value: CartState = {
    items,
    add,
    addMany,
    remove,
    clear,
    total,
    count: items.length,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
