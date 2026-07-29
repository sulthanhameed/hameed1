"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/lib/cartStore";

export default function CartPanel() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotal } = useCartStore();
  const panelRef = useRef<HTMLDivElement>(null);
  const total = getTotal();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
        onClick={closeCart}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md flex flex-col"
        style={{ backgroundColor: "#FAFAF8" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#DEDBD5]">
          <div>
            <h2 className="font-display text-xl font-semibold" style={{ color: "#1A1A1A" }}>
              Your Order
            </h2>
            <p className="text-xs text-[#6B6860] mt-0.5">
              {items.length === 0 ? "No items yet" : `${items.length} item${items.length !== 1 ? "s" : ""}`}
            </p>
          </div>
          <button
            onClick={closeCart}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#E8E4DD] transition-colors"
            aria-label="Close cart"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-16 h-16 rounded-full bg-[#E8E4DD] flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6B6860" strokeWidth="1.5">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-[#1A1A1A]">Your cart is empty</p>
                <p className="text-sm text-[#6B6860] mt-1">Add dishes from our menu to get started.</p>
              </div>
              <button
                onClick={closeCart}
                className="text-xs uppercase tracking-widest font-medium underline underline-offset-4"
                style={{ color: "#7A1F2B" }}
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 py-3 border-b border-[#DEDBD5]">
                  {item.imageUrl && (
                    <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-[#E8E4DD]">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        width={56}
                        height={56}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-[#1A1A1A] truncate">{item.name}</p>
                    <p className="text-xs text-[#6B6860] mt-0.5">₹{item.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-full border border-[#DEDBD5] flex items-center justify-center text-sm hover:border-[#7A1F2B] transition-colors"
                      >
                        −
                      </button>
                      <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-full border border-[#DEDBD5] flex items-center justify-center text-sm hover:border-[#7A1F2B] transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <span className="text-sm font-semibold" style={{ color: "#7A1F2B" }}>
                      ₹{(item.price * item.quantity).toFixed(0)}
                    </span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[#6B6860] hover:text-red-600 transition-colors"
                      aria-label="Remove item"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3,6 5,6 21,6" />
                        <path d="M19,6v14a2,2,0,0,1-2,2H7a2,2,0,0,1-2-2V6m3,0V4a1,1,0,0,1,1-1h4a1,1,0,0,1,1,1v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#DEDBD5] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6B6860]">Subtotal</span>
              <span className="font-semibold font-display text-lg" style={{ color: "#1A1A1A" }}>
                ₹{total.toFixed(0)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full text-center py-3 rounded-lg text-sm uppercase tracking-widest font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#7A1F2B" }}
            >
              Checkout
            </Link>
            <button
              onClick={closeCart}
              className="block w-full text-center py-2 text-xs uppercase tracking-widest font-medium text-[#6B6860] hover:text-[#1A1A1A] transition-colors"
            >
              Continue Browsing
            </button>
          </div>
        )}
      </div>
    </>
  );
}
