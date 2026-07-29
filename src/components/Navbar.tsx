"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/lib/cartStore";
import CartPanel from "./CartPanel";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/service", label: "Service" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { getItemCount, openCart } = useCartStore();
  const itemCount = getItemCount();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#F8F6F2]/96 backdrop-blur-md border-b border-[#DEDAD3]"
            : "bg-transparent"
        }`}
        style={{ height: "100px" }}
      >
        <div className="max-w-screen-xl mx-auto px-8 md:px-14 h-full flex items-center justify-between">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-4 flex-shrink-0 group">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: "#7A1F2B" }}
            >
              <span className="font-display font-bold text-white text-base tracking-tight">R</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-semibold text-lg tracking-tight" style={{ color: "#111110" }}>
                Raaha
              </span>
              <span className="hidden sm:block text-[11px] font-medium tracking-widest uppercase" style={{ color: "#9A9690" }}>
                Restaurant & Grill
              </span>
            </div>
          </Link>

          {/* ── Centre Nav ── */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-[11px] uppercase tracking-[0.18em] font-semibold transition-all duration-200 hover:opacity-50 pb-0.5"
                  style={{ color: "#111110" }}
                >
                  {link.label}
                  {active && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full"
                      style={{ backgroundColor: "#7A1F2B" }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* ── Right ── */}
          <div className="flex items-center gap-5">
            {/* Cart */}
            <button
              onClick={openCart}
              className="relative flex items-center group"
              aria-label="Open cart"
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-colors duration-200 group-hover:stroke-[#7A1F2B]"
                style={{ stroke: "#111110" }}
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {itemCount > 0 && (
                <span
                  className="absolute -top-2 -right-2.5 w-[18px] h-[18px] rounded-full text-white text-[9px] font-bold flex items-center justify-center"
                  style={{ backgroundColor: "#7A1F2B" }}
                >
                  {itemCount}
                </span>
              )}
            </button>

            {/* Reserve CTA — desktop only */}
            <Link
              href="/service#reserve"
              className="hidden lg:inline-flex btn-primary text-[10px] py-3 px-5"
            >
              Reserve
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col gap-[5px] p-1"
              aria-label="Toggle menu"
            >
              <span className={`block h-[1.5px] w-6 transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} style={{ background: "#111110" }} />
              <span className={`block h-[1.5px] w-6 transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} style={{ background: "#111110" }} />
              <span className={`block h-[1.5px] w-6 transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} style={{ background: "#111110" }} />
            </button>
          </div>
        </div>

        {/* ── Mobile drawer ── */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#DEDAD3]" style={{ backgroundColor: "#F8F6F2" }}>
            <div className="max-w-screen-xl mx-auto px-8 py-8 flex flex-col gap-7">
              {NAV_LINKS.map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm uppercase tracking-[0.18em] font-semibold"
                    style={{ color: active ? "#7A1F2B" : "#111110" }}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/service#reserve"
                onClick={() => setMobileOpen(false)}
                className="btn-primary self-start"
              >
                Reserve a Table
              </Link>
            </div>
          </div>
        )}
      </nav>

      <CartPanel />
    </>
  );
}
