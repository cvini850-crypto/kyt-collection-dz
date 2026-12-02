"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Perfume, SizeKey } from "@/data/perfumes";
import { priceOf } from "@/data/perfumes";

export interface CartItem {
  key: string;
  perfume: Perfume;
  size: SizeKey;
  qty: number;
}

interface ShopState {
  cart: CartItem[];
  cartOpen: boolean;
  searchOpen: boolean;
  query: string;
  quickOrder: { perfume: Perfume; size: SizeKey } | null;
  checkoutOpen: boolean;
  toast: string | null;
  addToCart: (perfume: Perfume, size: SizeKey, qty?: number) => void;
  removeFromCart: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  setSize: (key: string, size: SizeKey) => void;
  clearCart: () => void;
  setCartOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  setQuery: (q: string) => void;
  setQuickOrder: (v: { perfume: Perfume; size: SizeKey } | null) => void;
  setCheckoutOpen: (v: boolean) => void;
  notify: (msg: string) => void;
  cartCount: number;
  cartTotal: number;
}

const ShopContext = createContext<ShopState | null>(null);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [quickOrder, setQuickOrder] = useState<{ perfume: Perfume; size: SizeKey } | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  }, []);

  const addToCart = useCallback(
    (perfume: Perfume, size: SizeKey, qty = 1) => {
      const key = `${perfume.slug}__${size}`;
      setCart((prev) => {
        const found = prev.find((i) => i.key === key);
        if (found) {
          return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
        }
        return [...prev, { key, perfume, size, qty }];
      });
      notify(`تمت إضافة «${perfume.nameAr}» إلى السلة`);
    },
    [notify]
  );

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => i.key !== key)
        : prev.map((i) => (i.key === key ? { ...i, qty } : i))
    );
  }, []);

  const setSize = useCallback(
    (key: string, size: SizeKey) => {
      setCart((prev) =>
        prev.map((i) =>
          i.key === key ? { ...i, size, key: `${i.perfume.slug}__${size}` } : i
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => setCart([]), []);

  const { cartCount, cartTotal } = useMemo(() => {
    return {
      cartCount: cart.reduce((a, i) => a + i.qty, 0),
      cartTotal: cart.reduce((a, i) => a + priceOf(i.size) * i.qty, 0),
    };
  }, [cart]);

  const value: ShopState = {
    cart,
    cartOpen,
    searchOpen,
    query,
    quickOrder,
    checkoutOpen,
    toast,
    addToCart,
    removeFromCart,
    setQty,
    setSize,
    clearCart,
    setCartOpen,
    setSearchOpen,
    setQuery,
    setQuickOrder,
    setCheckoutOpen,
    notify,
    cartCount,
    cartTotal,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopState {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}
