"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setErrorMessage(data.error || "Failed. Please try again."); setStatus("error"); return; }
      setStatus("success");
      setForm({ name: "", message: "" });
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
              fontSize: "clamp(60px, 15vw, 240px)",
              color: "#EDE9E1",
              letterSpacing: "-0.06em",
              userSelect: "none",
              whiteSpace: "nowrap",
            }}
          >
            CONTACT
          </span>
        </div>
        <div className="relative max-w-screen-xl mx-auto px-8 md:px-14 pb-16 pt-14 w-full">
          <p className="section-label mb-6">Get in Touch</p>
          <h1
            className="font-display font-bold leading-none tracking-tighter"
            style={{ fontSize: "clamp(3.5rem, 9vw, 9rem)", color: "#111110", letterSpacing: "-0.05em" }}
          >
            Contact.
          </h1>
        </div>
      </section>

      {/* ── Info + Form ── */}
      <section className="py-32 md:py-48" style={{ backgroundColor: "#F8F6F2" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 md:gap-32">

            {/* Info */}
            <div className="space-y-0">
              <p className="section-label mb-12">Our Details</p>

              {[
                {
                  label: "Address",
                  content: "14, Gokhale Rd\nChinna Chokikulam\nMadurai, Tamil Nadu 625002",
                  sub: "Plus Code: W4PM+7V",
                  link: null,
                },
                {
                  label: "Phone",
                  content: "+91 86819 92233",
                  sub: "Click to call",
                  link: "tel:+918681992233",
                },
                {
                  label: "Hours",
                  content: "Open daily\nCloses 11:30 PM",
                  sub: null,
                  link: null,
                },
                {
                  label: "Payments",
                  content: null,
                  sub: null,
                  link: null,
                  tags: ["Credit/Debit", "Google Pay", "UPI/NFC", "Cash"],
                },
                {
                  label: "Connect",
                  content: null,
                  sub: null,
                  link: null,
                  socials: [
                    { label: "WhatsApp", href: "https://wa.me/918681992233" },
                    { label: "Instagram", href: "https://www.instagram.com" },
                    { label: "Facebook", href: "https://www.facebook.com" },
                  ],
                },
              ].map((item) => (
                <div key={item.label} className="border-t border-[#DEDAD3] py-8">
                  <p className="section-label mb-4">{item.label}</p>

                  {item.link ? (
                    <a href={item.link} className="text-base font-medium hover:opacity-60 transition-opacity" style={{ color: "#7A1F2B" }}>
                      {item.content}
                    </a>
                  ) : item.content ? (
                    <p className="text-base" style={{ color: "#111110", whiteSpace: "pre-line", lineHeight: "1.9" }}>
                      {item.content}
                    </p>
                  ) : null}

                  {item.sub && (
                    <p className="text-xs mt-1" style={{ color: "#9A9690" }}>{item.sub}</p>
                  )}

                  {item.tags && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {item.tags.map((t) => (
                        <span key={t} className="text-xs font-medium px-3 py-1.5 rounded-full" style={{ backgroundColor: "#EDEAE3", color: "#6B6860" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.socials && (
                    <div className="space-y-3 mt-2">
                      {item.socials.map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-base font-medium underline underline-offset-4 hover:opacity-60 transition-opacity"
                          style={{ color: "#111110" }}
                        >
                          {s.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Form */}
            <div>
              <p className="section-label mb-12">Send a Message</p>

              {status === "success" ? (
                <div className="py-16 space-y-6">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#F0DCD9" }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7A1F2B" strokeWidth="2.5">
                      <polyline points="20,6 9,17 4,12" />
                    </svg>
                  </div>
                  <h3
                    className="font-display font-semibold"
                    style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: "#111110" }}
                  >
                    Message received.
                  </h3>
                  <p className="text-base" style={{ color: "#6B6860", lineHeight: "1.9" }}>
                    We&apos;ll get back to you soon. For urgent matters, please call us directly at{" "}
                    <a href="tel:+918681992233" className="underline" style={{ color: "#7A1F2B" }}>
                      +91 86819 92233
                    </a>.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-[11px] uppercase tracking-[0.16em] font-semibold underline underline-offset-4 transition-opacity hover:opacity-60"
                    style={{ color: "#7A1F2B" }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block section-label mb-3">
                      Your Name <span style={{ color: "#7A1F2B" }}>*</span>
                    </label>
                    <input
                      type="text" placeholder="Your name" required
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block section-label mb-3">
                      Message <span style={{ color: "#7A1F2B" }}>*</span>
                    </label>
                    <textarea
                      placeholder="What can we help you with?"
                      required rows={7}
                      value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm" style={{ color: "#B3261E" }}>{errorMessage}</p>
                  )}

                  <button
                    type="submit" disabled={status === "loading"}
                    className="btn-primary w-full justify-center py-5 disabled:opacity-50"
                  >
                    {status === "loading" ? "Sending…" : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Map ── */}
      <div className="border-t border-[#DEDAD3]" style={{ backgroundColor: "#EDEAE3", height: "52vh", minHeight: "300px" }}>
        <iframe
          src="https://maps.google.com/maps?q=14+Gokhale+Rd+Chinna+Chokikulam+Madurai+Tamil+Nadu+625002&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Raaha Restaurant & Grill location on Google Maps"
        />
      </div>

      {/* Address bottom bar */}
      <section className="py-14 border-t border-[#DEDAD3]" style={{ backgroundColor: "#F8F6F2" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-semibold" style={{ color: "#111110" }}>Raaha Restaurant & Grill</p>
            <p className="text-sm" style={{ color: "#9A9690" }}>14, Gokhale Rd, Chinna Chokikulam, Madurai 625002</p>
            <p className="text-sm" style={{ color: "#9A9690" }}>Open daily · Closes 11:30 PM</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+918681992233" className="btn-primary">Call Now</a>
            <a
              href="https://maps.google.com/maps?q=14+Gokhale+Rd+Chinna+Chokikulam+Madurai+Tamil+Nadu+625002"
              target="_blank" rel="noopener noreferrer"
              className="btn-ghost"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
