"use client";

import { useState } from "react";
import { useCartStore, CartItem } from "@/lib/cartStore";

interface AddToCartButtonProps {
  item: Omit<CartItem, "quantity">;
  variant?: "icon" | "button" | "full";
  className?: string;
}

export default function AddToCartButton({
  item,
  variant = "button",
  className = "",
}: AddToCartButtonProps) {
  const { addItem } = useCartStore();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  if (variant === "icon") {
    return (
      <button
        onClick={handleAdd}
        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
          added
            ? "bg-[#7A1F2B] text-white"
            : "border border-[#DEDAD3] text-[#111110] hover:border-[#7A1F2B] hover:text-[#7A1F2B]"
        } ${className}`}
        aria-label={added ? "Added to cart" : "Add to cart"}
      >
        {added ? (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
            <polyline points="20,6 9,17 4,12" />
          </svg>
        ) : (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        )}
      </button>
    );
  }

  if (variant === "full") {
    return (
      <button
        onClick={handleAdd}
        className={`flex-1 py-4 rounded-xl text-[11px] uppercase tracking-[0.16em] font-semibold transition-all duration-300 border-2 ripple-container ${
          added
            ? "bg-[#7A1F2B] text-white border-[#7A1F2B]"
            : "border-[#7A1F2B] text-[#7A1F2B] hover:bg-[#7A1F2B] hover:text-white"
        } ${className}`}
      >
        {added ? "✓ Added to Cart" : "Add to Cart"}
      </button>
    );
  }

  // Default: button variant
  return (
    <button
      onClick={handleAdd}
      className={`text-[10px] uppercase tracking-[0.14em] font-semibold px-4 py-2 rounded-lg transition-all duration-300 border ripple-container ${
        added
          ? "bg-[#7A1F2B] text-white border-[#7A1F2B]"
          : "border-[#DEDAD3] text-[#6B6860] hover:border-[#7A1F2B] hover:text-[#7A1F2B]"
      } ${className}`}
    >
      {added ? "✓ Added" : "+ Add"}
    </button>
  );
}
