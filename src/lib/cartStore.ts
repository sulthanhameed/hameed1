"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (item: Omit<CartItem, "quantity">) => {
        const existing = get().items.find((i: CartItem) => i.id === item.id);
        if (existing) {
          set({
            items: get().items.map((i: CartItem) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          });
        } else {
          set({ items: [...get().items, { ...item, quantity: 1 }] });
        }
      },
      removeItem: (id: number) => {
        set({ items: get().items.filter((i: CartItem) => i.id !== id) });
      },
      updateQuantity: (id: number, quantity: number) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((i: CartItem) => i.id !== id) });
          return;
        }
        set({
          items: get().items.map((i: CartItem) =>
            i.id === id ? { ...i, quantity } : i
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      getTotal: () =>
        get().items.reduce(
          (sum: number, item: CartItem) => sum + item.price * item.quantity,
          0
        ),
      getItemCount: () =>
        get().items.reduce(
          (sum: number, item: CartItem) => sum + item.quantity,
          0
        ),
    }),
    {
      name: "raaha-cart",
    }
  )
);
