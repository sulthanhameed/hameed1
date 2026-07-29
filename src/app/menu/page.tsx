import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu | Raaha Restaurant & Grill",
  description:
    "Explore Raaha's full menu — Middle Eastern grills, biryanis, shawarma, seafood, mocktails and desserts. All fresh, all made to order.",
};

const CATEGORIES = [
  {
    name: "Starters & Soups",
    slug: "starters-soups",
    description: "Bold flavours to begin your meal — aromatic soups and live-flame starters.",
    imageUrl: "/images/hero-tandoori.jpg",
    count: 6,
  },
  {
    name: "Grill & BBQ",
    slug: "grill-bbq",
    description: "Slow-grilled over open flame — signature platters and charcoal-kissed skewers.",
    imageUrl: "/images/grill-action.jpg",
    count: 4,
  },
  {
    name: "Biryani & Mandi",
    slug: "biryani-mandi",
    description: "Fragrant basmati rice dishes cooked with time and tradition.",
    imageUrl: "/images/biryani.jpg",
    count: 4,
  },
  {
    name: "Seafood",
    slug: "seafood",
    description: "Fresh catches, grilled and seasoned with house Arabic spices.",
    imageUrl: "/images/seafood-platter.jpg",
    count: 3,
  },
  {
    name: "Shawarma",
    slug: "shawarma",
    description: "Slow-rotisserie chicken — our most celebrated preparation.",
    imageUrl: "/images/hero-shawarma.jpg",
    count: 3,
  },
  {
    name: "Beverages & Mocktails",
    slug: "beverages-mocktails",
    description: "Refreshing drinks, layered mocktails, lassi and fresh juices.",
    imageUrl: "/images/hero-falooda.jpg",
    count: 5,
  },
  {
    name: "Desserts",
    slug: "desserts",
    description: "Sweet endings, crafted with Middle Eastern ingredients and care.",
    imageUrl: "/images/hero-kunafa.jpg",
    count: 3,
  },
];

export default function MenuPage() {
  return (
    <main style={{ backgroundColor: "#F8F6F2" }}>
      <Navbar />

      {/* ── Banner ── */}
      <section
        className="relative overflow-hidden flex flex-col justify-end"
        style={{ backgroundColor: "#F8F6F2", minHeight: "60vh", paddingTop: "100px" }}
      >
        {/* Ghost MENU text */}
        <div
          className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="font-display font-black leading-none"
            style={{
              fontSize: "clamp(120px, 30vw, 420px)",
              color: "#EDE9E1",
              letterSpacing: "-0.06em",
              userSelect: "none",
            }}
          >
            MENU
          </span>
        </div>

        <div className="relative max-w-screen-xl mx-auto px-8 md:px-14 pb-20 pt-16 w-full">
          <p className="section-label mb-6">Raaha Restaurant & Grill</p>
          <h1
            className="font-display font-bold leading-none tracking-tighter mb-8"
            style={{ fontSize: "clamp(3.5rem, 9vw, 9rem)", color: "#111110", letterSpacing: "-0.05em" }}
          >
            Our Menu.
          </h1>
          <p className="text-lg font-light max-w-lg mb-10" style={{ color: "#6B6860", lineHeight: "1.9" }}>
            Select a category to explore dishes with descriptions and prices.
            Or download the complete PDF for a full overview.
          </p>
          <a
            href="https://drive.google.com/file/d/1JFxK_IsOIEGYLg50jsw3XK3eDTmx0mPE/view"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] font-semibold transition-opacity hover:opacity-60"
            style={{ color: "#7A1F2B" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7,10 12,15 17,10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Full PDF Menu
          </a>
        </div>
      </section>

      {/* Hero image strip */}
      <div className="w-full overflow-hidden" style={{ height: "42vh", minHeight: "260px" }}>
        <Image
          src="/images/hero-tandoori.jpg"
          alt="Raaha Tandoori Non-Veg Platter — our celebrated starter"
          width={1920}
          height={700}
          className="w-full h-full object-cover"
          priority
        />
      </div>

      {/* ── Categories ── */}
      <section className="py-24 md:py-36" style={{ backgroundColor: "#F8F6F2" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">

          <p className="section-label mb-14">
            {CATEGORIES.length} categories — select one to explore
          </p>

          <div className="space-y-0">
            {CATEGORIES.map((cat, i) => (
              <Link
                key={cat.slug}
                href={`/menu/${cat.slug}`}
                className="group flex items-center gap-8 md:gap-12 py-8 md:py-10 border-t border-[#DEDAD3] -mx-8 md:-mx-14 px-8 md:px-14 transition-all duration-200 hover:bg-[#EDEAE3] ripple-container"
              >
                {/* Index number */}
                <span className="font-mono text-xs w-8 flex-shrink-0 tabular-nums" style={{ color: "#DEDAD3" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Thumbnail */}
                <div className="w-16 h-16 md:w-24 md:h-24 overflow-hidden rounded-2xl flex-shrink-0 bg-[#EDEAE3]">
                  <Image
                    src={cat.imageUrl}
                    alt={cat.name}
                    width={96}
                    height={96}
                    className="object-cover w-full h-full img-zoom"
                  />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <h2
                    className="font-display font-semibold mb-1 transition-colors duration-200 group-hover:text-[#7A1F2B]"
                    style={{ fontSize: "clamp(1.4rem, 2.5vw, 2.2rem)", color: "#111110", letterSpacing: "-0.02em" }}
                  >
                    {cat.name}
                  </h2>
                  <p className="text-sm hidden md:block leading-relaxed" style={{ color: "#9A9690" }}>
                    {cat.description}
                  </p>
                </div>

                {/* Count + arrow */}
                <div className="flex items-center gap-6 flex-shrink-0">
                  <span
                    className="text-sm font-medium hidden sm:block"
                    style={{ color: "#9A9690" }}
                  >
                    {cat.count} dishes
                  </span>
                  <div
                    className="w-10 h-10 rounded-full border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-1"
                    style={{ borderColor: "#7A1F2B" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7A1F2B" strokeWidth="2.5">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12,5 19,12 12,19" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
            <div className="border-b border-[#DEDAD3]" />
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-28 md:py-36 text-center border-t border-[#DEDAD3]"
        style={{ backgroundColor: "#EDEAE3" }}
      >
        <div className="max-w-2xl mx-auto px-8 space-y-7">
          <p className="section-label">Ready to dine?</p>
          <p
            className="font-display font-bold leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#111110", letterSpacing: "-0.04em" }}
          >
            Reserve your table or order directly.
          </p>
          <p className="text-base" style={{ color: "#6B6860", lineHeight: "1.9" }}>
            Open daily until 11:30 PM. Walk-ins welcome, reservations recommended on weekends.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link href="/service" className="btn-primary">
              Reserve a Table
            </Link>
            <a
              href="https://wa.me/918681992233"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Order via WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
