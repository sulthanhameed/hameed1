"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Order {
  id: number;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  orderType: string;
  status: string;
  estimatedTime: string | null;
  total: string;
  createdAt: string;
}

interface OrderItem {
  id: number;
  itemName: string;
  quantity: number;
  price: string;
}

const ORDER_STEPS_DELIVERY = [
  { key: "placed", label: "Order Placed" },
  { key: "preparing", label: "Preparing" },
  { key: "out_for_delivery", label: "Out for Delivery" },
  { key: "delivered", label: "Delivered" },
];

const ORDER_STEPS_TAKEAWAY = [
  { key: "placed", label: "Order Placed" },
  { key: "preparing", label: "Preparing" },
  { key: "ready", label: "Ready for Pickup" },
  { key: "delivered", label: "Collected" },
];

function getStepIndex(status: string, steps: typeof ORDER_STEPS_DELIVERY) {
  const idx = steps.findIndex((s) => s.key === status);
  return idx === -1 ? 0 : idx;
}

function TrackContent() {
  const searchParams = useSearchParams();
  const initialOrderNumber = searchParams.get("order") || "";

  const [orderNumber, setOrderNumber] = useState(initialOrderNumber);
  const [searchInput, setSearchInput] = useState(initialOrderNumber);
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchOrder = async (num: string) => {
    if (!num.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/orders?orderNumber=${encodeURIComponent(num.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Order not found.");
        setOrder(null);
        setOrderItems([]);
        return;
      }
      setOrder(data.order);
      setOrderItems(data.items);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialOrderNumber) {
      fetchOrder(initialOrderNumber);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = order?.orderType === "delivery" ? ORDER_STEPS_DELIVERY : ORDER_STEPS_TAKEAWAY;
  const currentStep = order ? getStepIndex(order.status, steps) : 0;

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-16 overflow-hidden" style={{ backgroundColor: "#FAFAF8" }}>
        <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden">
          <span
            className="font-display font-bold text-[12vw] leading-none tracking-tighter"
            style={{ color: "#F0DCD9", opacity: 0.5, userSelect: "none", whiteSpace: "nowrap" }}
          >
            TRACK ORDER
          </span>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 md:px-10">
          <p className="text-xs uppercase tracking-widest font-medium text-[#6B6860] mb-4">
            Live Order Tracking
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[#1A1A1A] leading-none">
            Track Your Order.
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24" style={{ backgroundColor: "#FAFAF8" }}>
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          {/* Search */}
          <div className="mb-12">
            <p className="text-xs uppercase tracking-widest text-[#6B6860] mb-3">Order Number</p>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="e.g. RH-ABC123-XYZ"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setOrderNumber(searchInput);
                    fetchOrder(searchInput);
                  }
                }}
                className="flex-1 border border-[#DEDBD5] rounded-lg px-4 py-3 text-sm text-[#1A1A1A] bg-[#FAFAF8] focus:border-[#7A1F2B] transition-colors placeholder:text-[#6B6860] outline-none"
              />
              <button
                onClick={() => {
                  setOrderNumber(searchInput);
                  fetchOrder(searchInput);
                }}
                disabled={loading}
                className="px-6 py-3 rounded-lg text-sm uppercase tracking-widest font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                style={{ backgroundColor: "#7A1F2B" }}
              >
                {loading ? "..." : "Track"}
              </button>
            </div>
          </div>

          {error && (
            <div className="py-8 text-center">
              <p className="text-sm" style={{ color: "#B3261E" }}>{error}</p>
              <p className="text-xs text-[#6B6860] mt-2">Check your order number and try again.</p>
            </div>
          )}

          {order && (
            <div className="space-y-10">
              {/* Order header */}
              <div className="border-t border-[#DEDBD5] pt-8">
                <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#6B6860] mb-1">Order</p>
                    <p className="font-display text-2xl font-semibold text-[#1A1A1A]">{order.orderNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-widest text-[#6B6860] mb-1">Total</p>
                    <p className="font-display text-2xl font-semibold" style={{ color: "#7A1F2B" }}>
                      ₹{parseFloat(order.total).toFixed(0)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-[#6B6860]">
                  <span className="capitalize">{order.orderType}</span>
                  <span>·</span>
                  <span>{order.customerName}</span>
                  {order.estimatedTime && (
                    <>
                      <span>·</span>
                      <span>Est. {order.estimatedTime}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Step tracker */}
              <div>
                <p className="text-xs uppercase tracking-widest text-[#6B6860] mb-6">Status</p>
                <div className="flex items-center gap-0">
                  {steps.map((step, i) => (
                    <div key={step.key} className="flex items-center flex-1">
                      <div className="flex flex-col items-center relative">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all"
                          style={{
                            borderColor: i <= currentStep ? "#7A1F2B" : "#DEDBD5",
                            backgroundColor: i <= currentStep ? "#7A1F2B" : "#FAFAF8",
                          }}
                        >
                          {i < currentStep ? (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                              <polyline points="20,6 9,17 4,12" />
                            </svg>
                          ) : i === currentStep ? (
                            <div className="w-2.5 h-2.5 rounded-full bg-white" />
                          ) : null}
                        </div>
                        <p
                          className="absolute top-10 text-[10px] font-medium text-center w-20 leading-tight"
                          style={{ color: i <= currentStep ? "#1A1A1A" : "#6B6860" }}
                        >
                          {step.label}
                        </p>
                      </div>
                      {i < steps.length - 1 && (
                        <div
                          className="flex-1 h-0.5 mx-1 transition-all"
                          style={{ backgroundColor: i < currentStep ? "#7A1F2B" : "#DEDBD5" }}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-16" />
              </div>

              {/* Order items */}
              {orderItems.length > 0 && (
                <div className="border-t border-[#DEDBD5] pt-8">
                  <p className="text-xs uppercase tracking-widest text-[#6B6860] mb-6">Items</p>
                  <div className="space-y-0">
                    {orderItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-3 border-t border-[#DEDBD5]">
                        <div>
                          <p className="text-sm font-medium text-[#1A1A1A]">{item.itemName}</p>
                          <p className="text-xs text-[#6B6860]">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-semibold text-[#1A1A1A]">
                          ₹{(parseFloat(item.price) * item.quantity).toFixed(0)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Map */}
              <div className="border-t border-[#DEDBD5] pt-8">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs uppercase tracking-widest text-[#6B6860]">
                    {order.orderType === "delivery" ? "Delivery from Raaha" : "Pickup Location"}
                  </p>
                  <a
                    href="https://maps.google.com/maps?q=14+Gokhale+Rd+Chinna+Chokikulam+Madurai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-widest font-medium underline underline-offset-4"
                    style={{ color: "#7A1F2B" }}
                  >
                    Get Directions
                  </a>
                </div>
                <div className="rounded-xl overflow-hidden elevation-1 h-56">
                  <iframe
                    src="https://maps.google.com/maps?q=14+Gokhale+Rd+Chinna+Chokikulam+Madurai&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Raaha Restaurant location"
                  />
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: "#7A1F2B" }}
                  />
                  <div>
                    <p className="text-sm font-medium text-[#1A1A1A]">Raaha Restaurant & Grill</p>
                    <p className="text-xs text-[#6B6860]">14, Gokhale Rd, Chinna Chokikulam, Madurai 625002</p>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="border-t border-[#DEDBD5] pt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+918681992233"
                  className="flex-1 py-3 rounded-lg text-sm uppercase tracking-widest font-medium text-white text-center hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: "#7A1F2B" }}
                >
                  Call Raaha
                </a>
                <a
                  href="https://wa.me/918681992233"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-lg text-sm uppercase tracking-widest font-medium text-center border border-[#7A1F2B] hover:bg-[#7A1F2B] hover:text-white transition-colors"
                  style={{ color: "#7A1F2B" }}
                >
                  WhatsApp Support
                </a>
              </div>
            </div>
          )}

          {!order && !loading && !error && (
            <div className="text-center py-12 space-y-3">
              <p className="font-display text-xl text-[#1A1A1A]">Enter your order number above.</p>
              <p className="text-sm text-[#6B6860]">
                You&apos;ll find it in your confirmation message.
              </p>
              <Link href="/menu" className="block mt-6 text-xs uppercase tracking-widest font-medium underline underline-offset-4" style={{ color: "#7A1F2B" }}>
                Browse Menu
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default function TrackPage() {
  return (
    <Suspense>
      <TrackContent />
    </Suspense>
  );
}
