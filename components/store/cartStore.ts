"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Watch } from "@/lib/data";

export interface CartItem extends Watch {
  quantity: number;
  selectedSize?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (watch: Watch) => void;
  removeItem: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  clearCart: () => void;
  total: () => number;
  count: () => number;
  wishlist: number[];
  toggleWish: (id: number) => void;
  isWished: (id: number) => boolean;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      wishlist: [],

      addItem: (watch) => {
        const existing = get().items.find((i) => i.id === watch.id);
        if (existing) {
          set({ items: get().items.map((i) => i.id === watch.id ? { ...i, quantity: i.quantity + 1 } : i) });
        } else {
          set({ items: [...get().items, { ...watch, quantity: 1 }] });
        }
      },

      removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),

      updateQty: (id, qty) => {
        if (qty < 1) { get().removeItem(id); return; }
        set({ items: get().items.map((i) => i.id === id ? { ...i, quantity: qty } : i) });
      },

      clearCart: () => set({ items: [] }),

      total: () => get().items.reduce((s, i) => s + i.price * i.quantity, 0),

      count: () => get().items.reduce((s, i) => s + i.quantity, 0),

      toggleWish: (id) => {
        const wl = get().wishlist;
        set({ wishlist: wl.includes(id) ? wl.filter((x) => x !== id) : [...wl, id] });
      },

      isWished: (id) => get().wishlist.includes(id),
    }),
    { name: "aurum-cart" }
  )
);
