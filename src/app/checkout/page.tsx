"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCartStore } from "@/lib/cartStore";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const total = getTotal();

  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    orderType: "takeaway" as "delivery" | "takeaway" | "dine-in",
    address: "",
    paymentMethod: "",
    orderNotes: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [orderNumber, setOrderNumber] = useState("");

  const inputClass =
    "w-full border border-[#DEDBD5] rounded-lg px-4 py-3 text-sm text-[#1A1A1A] bg-[#FAFAF8] focus:border-[#7A1F2B] transition-colors placeholder:text-[#6B6860] outline-none";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity })),
          total,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Failed to place order. Please try again.");
        setStatus("error");
        return;
      }
      setOrderNumber(data.order.orderNumber);
      clearCart();
      setStatus("success");
    } catch {
      setErrorMessage("Network error. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <main>
        <Navbar />
        <section className="min-h-screen flex items-center justify-center py-24" style={{ backgroundColor: "#FAFAF8" }}>
          <div className="max-w-md mx-auto px-6 text-center space-y-6">
            <div
              className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6"
              style={{ backgroundColor: "#F0DCD9" }}
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#7A1F2B" strokeWidth="2">
                <polyline points="20,6 9,17 4,12" />
              </svg>
            </div>
            <h1 className="font-display text-3xl font-bold text-[#1A1A1A]">Order Placed!</h1>
            <p className="text-sm text-[#6B6860] leading-relaxed">
              Your order <span className="font-semibold text-[#1A1A1A]">{orderNumber}</span> has been received.
              We&apos;re preparing it now.
            </p>
            <div className="flex flex-col gap-3 pt-4">
              <button
                onClick={() => router.push(`/track?order=${orderNumber}`)}
                className="w-full py-3 rounded-lg text-sm uppercase tracking-widest font-semibold text-white"
                style={{ backgroundColor: "#7A1F2B" }}
              >
                Track Order
              </button>
              <Link
                href="/menu"
                className="block w-full py-3 rounded-lg text-sm uppercase tracking-widest font-medium border border-[#DEDBD5] text-[#1A1A1A] text-center hover:border-[#7A1F2B] transition-colors"
              >
                Continue Browsing
              </Link>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      <section className="pt-36 pb-24" style={{ backgroundColor: "#FAFAF8" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-widest font-medium text-[#6B6860] mb-2">
              Almost there
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-[#1A1A1A]">Checkout.</h1>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <p className="font-display text-2xl text-[#1A1A1A]">Your cart is empty.</p>
              <Link
                href="/menu"
                className="inline-block text-xs uppercase tracking-widest font-medium underline underline-offset-4"
                style={{ color: "#7A1F2B" }}
              >
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              {/* Order summary */}
              <div>
                <p className="text-xs uppercase tracking-widest font-medium text-[#6B6860] mb-6">
                  Your Order
                </p>
                <div className="space-y-0">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between py-4 border-t border-[#DEDBD5]">
                      <div>
                        <p className="text-sm font-medium text-[#1A1A1A]">{item.name}</p>
                        <p className="text-xs text-[#6B6860]">₹{item.price} × {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold text-[#1A1A1A]">₹{(item.price * item.quantity).toFixed(0)}</p>
                    </div>
                  ))}
                  <div className="border-t border-[#1A1A1A] pt-4 flex items-center justify-between">
                    <p className="font-semibold text-[#1A1A1A]">Total</p>
                    <p className="font-display text-2xl font-bold" style={{ color: "#7A1F2B" }}>
                      ₹{total.toFixed(0)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Checkout form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <p className="text-xs uppercase tracking-widest font-medium text-[#6B6860] mb-6">
                  Your Details
                </p>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6B6860] mb-2">
                    Full Name <span style={{ color: "#7A1F2B" }}>*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6B6860] mb-2">
                    Phone <span style={{ color: "#7A1F2B" }}>*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    required
                    value={form.customerPhone}
                    onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                    className={inputClass}
                  />
                </div>

                {/* Order type */}
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6B6860] mb-3">
                    Order Type <span style={{ color: "#7A1F2B" }}>*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["delivery", "takeaway", "dine-in"] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm({ ...form, orderType: type })}
                        className={`py-2.5 rounded-lg text-xs uppercase tracking-widest font-medium border transition-all ${
                          form.orderType === type
                            ? "border-[#7A1F2B] bg-[#7A1F2B] text-white"
                            : "border-[#DEDBD5] text-[#6B6860] hover:border-[#7A1F2B]"
                        }`}
                      >
                        {type === "dine-in" ? "Dine-In" : type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {form.orderType === "delivery" && (
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#6B6860] mb-2">
                      Delivery Address <span style={{ color: "#7A1F2B" }}>*</span>
                    </label>
                    <textarea
                      placeholder="Full delivery address"
                      required
                      rows={3}
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                )}

                {/* Payment */}
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6B6860] mb-3">
                    Payment Method <span style={{ color: "#7A1F2B" }}>*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {["Cash on Delivery", "Google Pay / UPI", "Credit / Debit Card", "NFC Contactless"].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setForm({ ...form, paymentMethod: p })}
                        className={`py-2.5 rounded-lg text-xs font-medium border transition-all text-center ${
                          form.paymentMethod === p
                            ? "border-[#7A1F2B] bg-[#7A1F2B] text-white"
                            : "border-[#DEDBD5] text-[#6B6860] hover:border-[#7A1F2B]"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#6B6860] mb-2">
                    Order Notes (optional)
                  </label>
                  <textarea
                    placeholder="Dietary requirements, special requests..."
                    rows={2}
                    value={form.orderNotes}
                    onChange={(e) => setForm({ ...form, orderNotes: e.target.value })}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {status === "error" && (
                  <p className="text-sm" style={{ color: "#B3261E" }}>{errorMessage}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading" || !form.paymentMethod}
                  className="w-full py-4 rounded-lg text-sm uppercase tracking-widest font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 ripple-container"
                  style={{ backgroundColor: "#7A1F2B" }}
                >
                  {status === "loading" ? "Placing Order..." : `Place Order · ₹${total.toFixed(0)}`}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
