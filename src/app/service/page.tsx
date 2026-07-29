"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SERVICES = [
  {
    number: "01",
    name: "Dine-In",
    description:
      "Our warm, spacious dining room is open daily. Whether it's an intimate dinner, a family gathering, or a lively group outing — we've laid the table for you.",
    highlight: "Private dining room available for special occasions",
  },
  {
    number: "02",
    name: "Drive-Through",
    description:
      "In a hurry? Order at our drive-through counter and pick up your food without leaving your car. Available every day.",
    highlight: "Quick and convenient — no waiting inside",
  },
  {
    number: "03",
    name: "No-Contact Delivery",
    description:
      "We deliver safely to your door. Leave instructions for our rider and your order is placed at your doorstep — fully contactless.",
    highlight: "Safe · Hygienic · Contactless",
  },
  {
    number: "04",
    name: "Takeaway & Kerbside",
    description:
      "Order ahead and collect at the counter — or park outside and call us to have your order brought to your car. Perfect for busy days.",
    highlight: "Call +91 86819 92233 to order ahead",
  },
  {
    number: "05",
    name: "Catering & Private Events",
    description:
      "Planning a corporate lunch, a wedding, or a celebration? Raaha's catering team brings the full kitchen to your event with customised menus and professional setup.",
    highlight: "Corporate, social, and wedding catering — contact us",
  },
  {
    number: "06",
    name: "Counter Service",
    description:
      "Walk in, order at the counter, and dine in or take away — no waiter, no wait. Ideal for quick bites and solo diners.",
    highlight: "Fast · Casual · Friendly",
  },
];

export default function ServicePage() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", date: "", time: "",
    partySize: "", occasion: "", specialRequests: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setErrorMessage(data.error || "Failed. Please try again."); setStatus("error"); return; }
      setStatus("success");
      setForm({ name: "", phone: "", email: "", date: "", time: "", partySize: "", occasion: "", specialRequests: "" });
    } catch {
      setErrorMessage("Network error. Please try again.");
      setStatus("error");
    }
  };

  const inputClass =
    "w-full border border-[#DEDAD3] rounded-xl px-5 py-4 text-sm text-[#111110] bg-[#F8F6F2] focus:border-[#7A1F2B] transition-colors placeholder:text-[#9A9690] outline-none font-medium";

  return (
    <main style={{ backgroundColor: "#F8F6F2" }}>
      <Navbar />

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden flex flex-col justify-end"
        style={{ backgroundColor: "#F8F6F2", minHeight: "52vh", paddingTop: "100px" }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="font-display font-black leading-none"
            style={{
              fontSize: "clamp(70px, 18vw, 280px)",
              color: "#EDE9E1",
              letterSpacing: "-0.06em",
              userSelect: "none",
              whiteSpace: "nowrap",
            }}
          >
            SERVICE
          </span>
        </div>
        <div className="relative max-w-screen-xl mx-auto px-8 md:px-14 pb-16 pt-14 w-full">
          <p className="section-label mb-6">How We Serve You</p>
          <h1
            className="font-display font-bold leading-none tracking-tighter"
            style={{ fontSize: "clamp(3.5rem, 9vw, 9rem)", color: "#111110", letterSpacing: "-0.05em" }}
          >
            Service.
          </h1>
        </div>
      </section>

      {/* ── Services list ── */}
      <section className="py-24 md:py-36" style={{ backgroundColor: "#F8F6F2" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <div className="space-y-0">
            {SERVICES.map((service, i) => (
              <div
                key={i}
                className="border-t border-[#DEDAD3] py-12 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 group"
              >
                <div className="md:col-span-1">
                  <span className="font-mono text-xs" style={{ color: "#DEDAD3" }}>{service.number}</span>
                </div>
                <div className="md:col-span-4">
                  <h2
                    className="font-display font-semibold leading-tight transition-colors group-hover:text-[#7A1F2B]"
                    style={{ fontSize: "clamp(1.8rem, 3vw, 2.8rem)", color: "#111110", letterSpacing: "-0.03em" }}
                  >
                    {service.name}
                  </h2>
                </div>
                <div className="md:col-span-6 md:pt-2">
                  <p className="text-base leading-relaxed mb-4" style={{ color: "#6B6860", lineHeight: "1.9" }}>
                    {service.description}
                  </p>
                  <p className="text-sm font-semibold" style={{ color: "#7A1F2B" }}>{service.highlight}</p>
                </div>
              </div>
            ))}
            <div className="border-b border-[#DEDAD3]" />
          </div>
        </div>
      </section>

      {/* ── Reservation form ── */}
      <section
        id="reserve"
        className="py-32 md:py-48 border-t border-[#DEDAD3]"
        style={{ backgroundColor: "#EDEAE3" }}
      >
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24">

            {/* Left: header */}
            <div className="md:col-span-5 space-y-8">
              <p className="section-label">Table Reservations</p>
              <h2
                className="font-display font-bold leading-tight"
                style={{ fontSize: "clamp(2.8rem, 5vw, 5rem)", color: "#111110", letterSpacing: "-0.04em" }}
              >
                Reserve Your
                <br />
                <em className="italic font-light" style={{ color: "#7A1F2B" }}>Table.</em>
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "#6B6860", lineHeight: "1.9" }}>
                Fill in your details and we&apos;ll confirm your booking. For immediate
                assistance, call us directly.
              </p>
              <div className="border-t border-[#DEDAD3] pt-8">
                <a
                  href="tel:+918681992233"
                  className="inline-flex items-center gap-3 group"
                >
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center transition-colors"
                    style={{ backgroundColor: "#7A1F2B" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.72 19.79 19.79 0 01.22 1.1 2 2 0 012.22 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest font-semibold" style={{ color: "#9A9690" }}>Prefer to call?</p>
                    <p className="font-semibold" style={{ color: "#111110" }}>+91 86819 92233</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Right: form */}
            <div className="md:col-span-7">
              {status === "success" ? (
                <div className="py-20 text-center space-y-6">
                  <div
                    className="w-20 h-20 rounded-full mx-auto flex items-center justify-center"
                    style={{ backgroundColor: "#F0DCD9" }}
                  >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7A1F2B" strokeWidth="2.5">
                      <polyline points="20,6 9,17 4,12" />
                    </svg>
                  </div>
                  <h3
                    className="font-display font-semibold"
                    style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: "#111110" }}
                  >
                    Thanks — we&apos;ll see you at Raaha.
                  </h3>
                  <p className="text-sm" style={{ color: "#6B6860" }}>
                    Your reservation request has been received. We&apos;ll confirm via phone shortly.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-[11px] uppercase tracking-[0.16em] font-semibold underline underline-offset-4 transition-opacity hover:opacity-60"
                    style={{ color: "#7A1F2B" }}
                  >
                    Make another reservation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block section-label mb-3">
                        Full Name <span style={{ color: "#7A1F2B" }}>*</span>
                      </label>
                      <input
                        type="text" placeholder="Your name" required
                        value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block section-label mb-3">
                        Phone <span style={{ color: "#7A1F2B" }}>*</span>
                      </label>
                      <input
                        type="tel" placeholder="+91 XXXXX XXXXX" required
                        value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block section-label mb-3">Email Address</label>
                    <input
                      type="email" placeholder="your@email.com (optional)"
                      value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block section-label mb-3">Date <span style={{ color: "#7A1F2B" }}>*</span></label>
                      <input
                        type="date" required
                        value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block section-label mb-3">Time <span style={{ color: "#7A1F2B" }}>*</span></label>
                      <input
                        type="time" required
                        value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block section-label mb-3">Guests <span style={{ color: "#7A1F2B" }}>*</span></label>
                      <select
                        required value={form.partySize}
                        onChange={(e) => setForm({ ...form, partySize: e.target.value })}
                        className={inputClass}
                      >
                        <option value="">Select</option>
                        {[1,2,3,4,5,6,7,8,"9-12","12+"].map((n) => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block section-label mb-3">Occasion (optional)</label>
                    <select
                      value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">Select occasion</option>
                      {["Birthday","Anniversary","Business Dinner","Family Gathering","Date Night","Other"].map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block section-label mb-3">Special Requests</label>
                    <textarea
                      placeholder="Dietary restrictions, seating preferences, accessibility needs…"
                      rows={4} value={form.specialRequests}
                      onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm" style={{ color: "#B3261E" }}>{errorMessage}</p>
                  )}

                  <button
                    type="submit" disabled={status === "loading"}
                    className="btn-primary w-full justify-center text-sm py-5 disabled:opacity-50"
                  >
                    {status === "loading" ? "Submitting…" : "Reserve Table"}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* ── Order options ── */}
      <section className="py-28 md:py-36 border-t border-[#DEDAD3] text-center" style={{ backgroundColor: "#F8F6F2" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <p className="section-label mb-5">Order Options</p>
          <h2
            className="font-display font-bold mb-14 leading-tight"
            style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)", color: "#111110", letterSpacing: "-0.04em" }}
          >
            Order the way you like.
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/918681992233?text=I'd like to place an order"
              target="_blank" rel="noopener noreferrer"
              className="btn-primary gap-3"
              style={{ backgroundColor: "#25D366" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Order
            </a>
            <Link href="/menu" className="btn-outline">Order from Menu</Link>
            <a href="tel:+918681992233" className="btn-ghost">Call to Order</a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
