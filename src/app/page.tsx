import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AddToCartButton from "@/components/AddToCartButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Raaha Restaurant & Grill | Middle Eastern Restaurant in Madurai",
  description:
    "Raaha Restaurant & Grill — authentic Middle Eastern dining in Madurai, Tamil Nadu. Rated 4.7★ by 5,113 guests. Dine-in, delivery, takeaway & catering. Open daily until 11:30 PM.",
  openGraph: {
    title: "Raaha Restaurant & Grill | Middle Eastern Restaurant in Madurai",
    description: "Authentic Middle Eastern cuisine, grills & biryanis in Madurai. Rated 4.7★.",
    images: ["/images/hero-shawarma.jpg"],
    type: "website",
  },
};

const FEATURED_DISHES = [
  {
    id: 1,
    name: "Raaha Special Shawarma",
    description: "6 pcs slow-rotisserie chicken with house garlic sauce",
    price: 520,
    imageUrl: "/images/hero-shawarma.jpg",
    href: "/menu/shawarma",
    tag: "Signature",
  },
  {
    id: 2,
    name: "Mutton Mandi",
    description: "Slow-cooked mutton on fragrant saffron rice",
    price: 680,
    imageUrl: "/images/hero-mandi.jpg",
    href: "/menu/biryani-mandi",
    tag: "Most Loved",
  },
  {
    id: 3,
    name: "Butter Garlic Prawns",
    description: "King prawns in fresh garlic and clarified butter",
    price: 640,
    imageUrl: "/images/hero-prawns.jpg",
    href: "/menu/seafood",
    tag: "Chef's Pick",
  },
  {
    id: 4,
    name: "Kunafa",
    description: "Golden crispy shredded pastry with molten cheese & syrup",
    price: 280,
    imageUrl: "/images/hero-kunafa.jpg",
    href: "/menu/desserts",
    tag: "Dessert",
  },
];

const REVIEWS = [
  {
    quote: "The chicken biryani is exceptional — the masala is perfectly balanced and the meat is tender. A fantastic group dining experience.",
    author: "Yours Digitall",
    role: "Local Guide · 608 reviews",
    stars: 5,
  },
  {
    quote: "Rich, flavorful, and authentically Middle Eastern. The spices are well-balanced and the food feels genuinely crafted, not generic.",
    author: "Dominic Savio",
    role: "Diner",
    stars: 5,
  },
  {
    quote: "Great ambience, very clean, and an impressive variety. The fish platter and chicken dishes are standouts. Worth every rupee.",
    author: "JAWA KUMAR",
    role: "Local Guide · 753 reviews",
    stars: 5,
  },
];

const GALLERY_IMAGES = [
  { src: "/images/hero-shawarma.jpg", alt: "Raaha Special Shawarma with garlic sauce drizzle" },
  { src: "/images/hero-tandoori.jpg", alt: "Tandoori Non-Veg Platter with char marks" },
  { src: "/images/hero-mandi.jpg", alt: "Mutton Mandi on fragrant saffron rice" },
  { src: "/images/hero-prawns.jpg", alt: "Butter Garlic Prawns with glaze" },
  { src: "/images/hero-kunafa.jpg", alt: "Kunafa with golden crust and syrup drizzle" },
  { src: "/images/restaurant-interior.jpg", alt: "Raaha Restaurant interior ambience" },
];

const SERVICES = ["Dine-In", "Drive-Through", "Delivery", "Takeaway", "Catering", "Private Dining"];

export default function HomePage() {
  return (
    <main style={{ backgroundColor: "#F8F6F2" }}>
      <Navbar />

      {/* ═══════════════════════════════════════════════
          HERO — full viewport, oversized editorial type
      ═══════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex flex-col overflow-hidden"
        style={{ backgroundColor: "#F8F6F2", paddingTop: "100px" }}
      >
        {/* Giant ghost text — behind everything */}
        <div
          className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="font-display font-black leading-none tracking-tighter"
            style={{
              fontSize: "clamp(120px, 25vw, 320px)",
              color: "#EDE9E1",
              letterSpacing: "-0.05em",
              userSelect: "none",
            }}
          >
            RAAHA
          </span>
        </div>

        {/* Main hero content */}
        <div className="relative flex-1 max-w-screen-xl mx-auto px-8 md:px-14 flex flex-col justify-between py-12 w-full">

          {/* Top label row */}
          <div className="flex items-center justify-between">
            <span className="section-label">Middle Eastern Grill · Madurai, India</span>
            <span className="section-label hidden md:block">Open daily · Closes 11:30 PM</span>
          </div>

          {/* Hero body: headline + image */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0 items-end mt-16 md:mt-0">

            {/* Left col: massive headline */}
            <div className="md:col-span-7 space-y-10 animate-fade-up">
              <h1
                className="font-display font-bold leading-[0.88] tracking-tighter"
                style={{
                  fontSize: "clamp(4rem, 10vw, 10rem)",
                  color: "#111110",
                }}
              >
                Grilled.
                <br />
                <em className="font-light italic" style={{ color: "#7A1F2B" }}>
                  Crafted.
                </em>
                <br />
                Served.
              </h1>

              <p
                className="text-lg font-light leading-relaxed max-w-lg"
                style={{ color: "#6B6860", lineHeight: "1.8" }}
              >
                Authentic Middle Eastern flavours slow-grilled over open flame —
                brought to the heart of Madurai.
              </p>

              {/* Rating line */}
              <div className="flex items-center gap-4">
                <div className="flex gap-[3px]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#C9A24B">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                    </svg>
                  ))}
                </div>
                <span className="font-display font-bold text-xl" style={{ color: "#111110" }}>4.7</span>
                <span className="text-sm" style={{ color: "#9A9690" }}>/ 5,113 Google Reviews</span>
              </div>

              {/* CTA row */}
              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="/menu" className="btn-primary">
                  Explore Menu
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12,5 19,12 12,19" />
                  </svg>
                </Link>
                <Link href="/service" className="btn-outline">
                  Reserve a Table
                </Link>
                <a
                  href="https://wa.me/918681992233?text=I'd like to place an order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  Order Online
                </a>
              </div>
            </div>

            {/* Right col: hero food image */}
            <div className="md:col-span-5 flex justify-end items-end relative animate-slide-left delay-200">
              {/* Floating stat card */}
              <div
                className="absolute top-6 left-0 md:-left-8 z-10 floating-badge hidden md:flex"
                style={{ minWidth: "160px" }}
              >
                <div className="flex gap-[2px] mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="10" height="10" viewBox="0 0 24 24" fill="#C9A24B">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                    </svg>
                  ))}
                </div>
                <p className="font-display font-bold text-2xl" style={{ color: "#111110" }}>4.7 / 5</p>
                <p className="text-[10px] font-medium uppercase tracking-widest" style={{ color: "#9A9690" }}>5,113 Reviews</p>
              </div>

              {/* Main food image */}
              <div
                className="relative overflow-hidden rounded-3xl elevation-3 w-full max-w-xs md:max-w-sm"
                style={{ aspectRatio: "3/4" }}
              >
                <Image
                  src="/images/hero-shawarma.jpg"
                  alt="Raaha Special Shawarma with garlic sauce drizzle — our signature dish"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Chip */}
                <div className="absolute top-5 left-5">
                  <span className="chip-maroon">🔥 Chef&apos;s Signature</span>
                </div>
              </div>

              {/* Bottom price tag */}
              <div
                className="absolute -bottom-4 left-4 md:left-0 floating-badge flex-row items-center gap-3 hidden md:flex"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden">
                  <Image src="/images/hero-shawarma.jpg" alt="" width={32} height={32} className="object-cover" />
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: "#111110" }}>Raaha Special Shawarma</p>
                  <p className="font-display font-bold" style={{ color: "#7A1F2B" }}>₹520</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom: scroll hint */}
          <div className="hidden md:flex items-center gap-3 mt-12 pb-4">
            <div className="w-px h-12" style={{ backgroundColor: "#DEDAD3" }} />
            <p className="section-label">Scroll to explore</p>
          </div>
        </div>

        {/* ── Ticker strip ── */}
        <div className="border-t border-[#DEDAD3] py-5 overflow-hidden" style={{ backgroundColor: "#F8F6F2" }}>
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {[
              "Biryani", "Mandi", "Fish BBQ", "Fish Fingers", "Kunafa",
              "Seafood Platter", "Butter Garlic Prawns", "Dragon Chicken",
              "Mutton Mandi", "Plate Shawarma", "Falooda", "Chicken Tikka", "Baklava",
              "Biryani", "Mandi", "Fish BBQ", "Fish Fingers", "Kunafa",
              "Seafood Platter", "Butter Garlic Prawns", "Dragon Chicken",
              "Mutton Mandi", "Plate Shawarma", "Falooda", "Chicken Tikka", "Baklava",
            ].map((tag, i) => (
              <span key={i} className="section-label flex items-center gap-6">
                {tag}
                <span style={{ color: "#DEDAD3" }}>×</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          INTRO — generous whitespace editorial layout
      ═══════════════════════════════════════════════ */}
      <section className="py-40 md:py-52" style={{ backgroundColor: "#F8F6F2" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 items-center">

            {/* Left: text */}
            <div className="md:col-span-5 space-y-10">
              <p className="section-label">Our Story</p>
              <h2
                className="font-display font-semibold leading-tight"
                style={{ fontSize: "clamp(2.4rem, 4.5vw, 4rem)", color: "#111110", letterSpacing: "-0.03em" }}
              >
                Where Middle Eastern
                <br />
                <em className="font-light italic">tradition</em>{" "}
                meets Madurai.
              </h2>
              <div className="space-y-5" style={{ color: "#6B6860", fontSize: "1rem", lineHeight: "1.9" }}>
                <p>
                  Raaha Restaurant & Grill brings the warmth of Arabic hospitality and the
                  bold flavours of the Middle East to Tamil Nadu. From slow-cooked Mutton
                  Mandi to flame-grilled shawarma and delicate Kunafa — every dish is made
                  with care, honest ingredients, and time-honoured technique.
                </p>
                <p>
                  Casual enough for a weeknight, special enough for every occasion. Families,
                  groups, solo diners, and everyone in between — Raaha is for all of Madurai.
                </p>
              </div>
              <Link href="/about" className="btn-outline self-start">
                Our Full Story
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12,5 19,12 12,19" />
                </svg>
              </Link>
            </div>

            {/* Right: image + stat card */}
            <div className="md:col-span-7 relative">
              <div
                className="overflow-hidden rounded-3xl elevation-2"
                style={{ aspectRatio: "4/3" }}
              >
                <Image
                  src="/images/restaurant-interior.jpg"
                  alt="Raaha Restaurant interior — warm, inviting dining room"
                  fill
                  className="object-cover img-zoom"
                />
              </div>

              {/* Floating stats */}
              <div
                className="absolute -bottom-8 -left-6 md:-left-10 rounded-2xl p-6 md:p-8 elevation-3 hidden md:block"
                style={{ backgroundColor: "#F8F6F2", minWidth: "260px" }}
              >
                <div className="flex gap-8">
                  {[
                    { val: "4.7★", label: "Rating" },
                    { val: "5K+", label: "Reviews" },
                    { val: "80+", label: "Dishes" },
                  ].map((s, i) => (
                    <div key={i} className={`${i > 0 ? "border-l border-[#DEDAD3] pl-8" : ""}`}>
                      <p className="font-display font-bold text-3xl" style={{ color: i === 0 ? "#7A1F2B" : "#111110" }}>{s.val}</p>
                      <p className="section-label mt-1">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FEATURED DISHES — large card grid
      ═══════════════════════════════════════════════ */}
      <section
        className="py-40 md:py-52 border-t border-[#DEDAD3]"
        style={{ backgroundColor: "#F8F6F2" }}
      >
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">

          {/* Section header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 md:mb-28">
            <div>
              <p className="section-label mb-5">Guest Favourites</p>
              <h2
                className="font-display font-bold leading-none tracking-tight"
                style={{ fontSize: "clamp(3rem, 6vw, 6rem)", color: "#111110", letterSpacing: "-0.04em" }}
              >
                Dishes guests
                <br />
                <em className="font-light italic" style={{ color: "#7A1F2B" }}>come back for.</em>
              </h2>
            </div>
            <Link
              href="/menu"
              className="hidden md:flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-semibold hover:gap-4 transition-all duration-200"
              style={{ color: "#7A1F2B" }}
            >
              Full Menu
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12,5 19,12 12,19" />
              </svg>
            </Link>
          </div>

          {/* Dish grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
            {FEATURED_DISHES.map((dish, idx) => (
              <div key={dish.id} className="group flex flex-col">
                <Link href={dish.href} className="block">
                  <div
                    className="overflow-hidden rounded-2xl mb-5 bg-[#EDEAE3] relative"
                    style={{ aspectRatio: "3/4" }}
                  >
                    <Image
                      src={dish.imageUrl}
                      alt={dish.name}
                      width={480}
                      height={640}
                      className="object-cover w-full h-full img-zoom"
                    />
                    {/* Tag chip */}
                    <div className="absolute top-4 left-4">
                      {idx === 0 ? (
                        <span className="chip-maroon">✦ {dish.tag}</span>
                      ) : (
                        <span className="chip-gold">✦ {dish.tag}</span>
                      )}
                    </div>
                  </div>

                  <h3
                    className="font-display font-semibold text-xl leading-tight mb-2 group-hover:text-[#7A1F2B] transition-colors duration-200"
                    style={{ color: "#111110" }}
                  >
                    {dish.name}
                  </h3>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: "#9A9690" }}>
                    {dish.description}
                  </p>
                </Link>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#DEDAD3]">
                  <span className="font-display font-bold text-xl" style={{ color: "#111110" }}>₹{dish.price}</span>
                  <AddToCartButton
                    item={{ id: dish.id, name: dish.name, price: dish.price, imageUrl: dish.imageUrl }}
                    variant="button"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 md:hidden text-center">
            <Link href="/menu" className="btn-outline">View Full Menu</Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          SERVICES STRIP — minimal editorial band
      ═══════════════════════════════════════════════ */}
      <section
        className="py-14 border-t border-b border-[#DEDAD3]"
        style={{ backgroundColor: "#EDEAE3" }}
      >
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {SERVICES.map((s, i) => (
              <span key={s} className="flex items-center gap-10">
                <span className="text-sm font-medium" style={{ color: "#6B6860" }}>{s}</span>
                {i < SERVICES.length - 1 && (
                  <span className="text-[#DEDAD3] hidden sm:inline text-lg font-thin">·</span>
                )}
              </span>
            ))}
            <Link
              href="/service"
              className="ml-6 text-[11px] uppercase tracking-[0.16em] font-semibold underline underline-offset-4 transition-opacity hover:opacity-60"
              style={{ color: "#7A1F2B" }}
            >
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FULL-BLEED FEATURE SECTION — grill action
      ═══════════════════════════════════════════════ */}
      <section className="grid grid-cols-1 md:grid-cols-2" style={{ minHeight: "560px" }}>
        {/* Image */}
        <div className="relative overflow-hidden" style={{ minHeight: "400px" }}>
          <Image
            src="/images/grill-action.jpg"
            alt="Live charcoal grill at Raaha Restaurant — meats being grilled over open flame"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(0,0,0,0.15), transparent)" }} />
        </div>

        {/* Text panel */}
        <div
          className="flex flex-col justify-center px-10 md:px-16 lg:px-20 py-20"
          style={{ backgroundColor: "#111110" }}
        >
          <p className="section-label mb-6" style={{ color: "#6B6860" }}>Live Fire Cooking</p>
          <h2
            className="font-display font-bold mb-8 leading-tight"
            style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)", color: "#F8F6F2", letterSpacing: "-0.03em" }}
          >
            Every dish,
            <br />
            <em className="italic font-light" style={{ color: "#C9A24B" }}>open flame.</em>
          </h2>
          <p className="text-base leading-loose mb-10" style={{ color: "#9A9690", maxWidth: "400px" }}>
            Our grill is alive, every service. Meats are marinated overnight,
            grilled to order, and served straight from the flame — no shortcuts, no shortcuts ever.
          </p>
          <Link href="/menu/grill-bbq" className="btn-outline self-start" style={{ borderColor: "#6B6860", color: "#F8F6F2" }}>
            See Grill Menu
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          REVIEWS — oversized pull-quote layout
      ═══════════════════════════════════════════════ */}
      <section className="py-40 md:py-56" style={{ backgroundColor: "#F8F6F2" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24">
            <div>
              <p className="section-label mb-5">What Our Guests Say</p>
              <div className="flex items-end gap-5">
                <span
                  className="font-display font-bold leading-none"
                  style={{ fontSize: "clamp(4rem, 9vw, 8rem)", color: "#111110", letterSpacing: "-0.05em" }}
                >
                  4.7
                </span>
                <div className="mb-3">
                  <div className="flex gap-1 mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#C9A24B">
                        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm" style={{ color: "#9A9690" }}>Based on 5,113 Google Reviews</p>
                </div>
              </div>
            </div>

            {/* Rating bars */}
            <div className="space-y-2 w-full md:w-64">
              {[
                { label: "5★", pct: 78 },
                { label: "4★", pct: 14 },
                { label: "3★", pct: 5 },
                { label: "2★", pct: 2 },
                { label: "1★", pct: 1 },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-4">
                  <span className="text-xs font-medium w-6" style={{ color: "#9A9690" }}>{row.label}</span>
                  <div className="flex-1 h-1 rounded-full bg-[#EDEAE3] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${row.pct}%`, backgroundColor: "#C9A24B" }}
                    />
                  </div>
                  <span className="text-xs w-7 text-right" style={{ color: "#9A9690" }}>{row.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {REVIEWS.map((review, i) => (
              <div
                key={i}
                className={`py-14 px-0 md:px-10 ${
                  i > 0 ? "md:border-l border-t md:border-t-0 border-[#DEDAD3]" : ""
                } ${i === 0 ? "border-t border-[#DEDAD3]" : ""}`}
              >
                <div className="flex gap-1 mb-8">
                  {Array.from({ length: review.stars }).map((_, j) => (
                    <svg key={j} width="13" height="13" viewBox="0 0 24 24" fill="#C9A24B">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                    </svg>
                  ))}
                </div>

                <blockquote
                  className="font-display italic font-light mb-8 leading-snug"
                  style={{ fontSize: "clamp(1.3rem, 2vw, 1.65rem)", color: "#111110", lineHeight: "1.5" }}
                >
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: "#7A1F2B" }}
                  >
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "#111110" }}>{review.author}</p>
                    <p className="text-xs" style={{ color: "#9A9690" }}>{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          GALLERY — editorial masonry-style
      ═══════════════════════════════════════════════ */}
      <section
        className="py-40 md:py-52 border-t border-[#DEDAD3]"
        style={{ backgroundColor: "#F8F6F2" }}
      >
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">

          <div className="flex items-end justify-between mb-20">
            <div>
              <p className="section-label mb-5">Gallery</p>
              <h2
                className="font-display font-bold leading-none tracking-tight"
                style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)", color: "#111110", letterSpacing: "-0.04em" }}
              >
                A look inside
                <br />
                <em className="italic font-light">Raaha.</em>
              </h2>
            </div>
          </div>

          {/* Asymmetric grid */}
          <div className="grid grid-cols-12 grid-rows-2 gap-4 md:gap-5" style={{ height: "620px" }}>
            {/* Large left */}
            <div className="col-span-12 md:col-span-7 row-span-2 overflow-hidden rounded-3xl group bg-[#EDEAE3]">
              <Image
                src={GALLERY_IMAGES[0].src}
                alt={GALLERY_IMAGES[0].alt}
                width={900}
                height={700}
                className="object-cover w-full h-full img-zoom"
              />
            </div>
            {/* Top right */}
            <div className="col-span-6 md:col-span-3 row-span-1 overflow-hidden rounded-2xl group bg-[#EDEAE3]">
              <Image
                src={GALLERY_IMAGES[1].src}
                alt={GALLERY_IMAGES[1].alt}
                width={400}
                height={300}
                className="object-cover w-full h-full img-zoom"
              />
            </div>
            {/* Bottom right 1 */}
            <div className="col-span-6 md:col-span-2 row-span-1 overflow-hidden rounded-2xl group bg-[#EDEAE3]">
              <Image
                src={GALLERY_IMAGES[2].src}
                alt={GALLERY_IMAGES[2].alt}
                width={300}
                height={300}
                className="object-cover w-full h-full img-zoom"
              />
            </div>
            {/* Bottom right 2 */}
            <div className="hidden md:block col-span-3 row-span-1 overflow-hidden rounded-2xl group bg-[#EDEAE3]">
              <Image
                src={GALLERY_IMAGES[4].src}
                alt={GALLERY_IMAGES[4].alt}
                width={400}
                height={300}
                className="object-cover w-full h-full img-zoom"
              />
            </div>
            {/* Bottom right 3 */}
            <div className="hidden md:block col-span-2 row-span-1 overflow-hidden rounded-2xl group bg-[#EDEAE3]">
              <Image
                src={GALLERY_IMAGES[5].src}
                alt={GALLERY_IMAGES[5].alt}
                width={300}
                height={300}
                className="object-cover w-full h-full img-zoom"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          MAP + HOURS — generous editorial panel
      ═══════════════════════════════════════════════ */}
      <section
        className="py-40 md:py-52 border-t border-[#DEDAD3]"
        style={{ backgroundColor: "#EDEAE3" }}
      >
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32 items-start">

            {/* Left info */}
            <div className="space-y-12">
              <div>
                <p className="section-label mb-6">Find Us</p>
                <h2
                  className="font-display font-bold leading-tight"
                  style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)", color: "#111110", letterSpacing: "-0.04em" }}
                >
                  We&apos;re in the heart
                  <br />
                  <em className="italic font-light">of Madurai.</em>
                </h2>
              </div>

              <div className="space-y-8">
                {[
                  {
                    label: "Address",
                    value: "14, Gokhale Rd, Chinna Chokikulam\nMadurai, Tamil Nadu 625002",
                    link: null,
                  },
                  {
                    label: "Hours",
                    value: "Open daily · Closes 11:30 PM",
                    link: null,
                  },
                  {
                    label: "Phone",
                    value: "+91 86819 92233",
                    link: "tel:+918681992233",
                  },
                  {
                    label: "Parking",
                    value: "Free street parking · Valet available",
                    link: null,
                  },
                ].map((item) => (
                  <div key={item.label} className="border-t border-[#DEDAD3] pt-6">
                    <p className="section-label mb-2">{item.label}</p>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="text-base font-medium hover:underline underline-offset-4 transition-opacity hover:opacity-70"
                        style={{ color: "#7A1F2B" }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-base" style={{ color: "#111110", whiteSpace: "pre-line" }}>
                        {item.value}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <a href="tel:+918681992233" className="btn-primary self-start">
                Call to Reserve
              </a>
            </div>

            {/* Map */}
            <div className="rounded-3xl overflow-hidden elevation-2 bg-[#EDEAE3]" style={{ height: "480px" }}>
              <iframe
                src="https://maps.google.com/maps?q=14+Gokhale+Rd+Chinna+Chokikulam+Madurai+Tamil+Nadu+625002&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Raaha Restaurant location on Google Maps"
              />
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          CTA BAND — full-width maroon accent
      ═══════════════════════════════════════════════ */}
      <section
        className="py-28 md:py-36 text-center"
        style={{ backgroundColor: "#7A1F2B" }}
      >
        <div className="max-w-3xl mx-auto px-8 space-y-8">
          <p className="section-label" style={{ color: "#F0DCD9" }}>Open Every Day</p>
          <h2
            className="font-display font-bold leading-tight"
            style={{ fontSize: "clamp(2.5rem, 5.5vw, 5rem)", color: "#F8F6F2", letterSpacing: "-0.04em" }}
          >
            Ready to experience
            <br />
            <em className="italic font-light" style={{ color: "#F5E8CC" }}>real Middle Eastern flavour?</em>
          </h2>
          <p className="text-base" style={{ color: "#F0DCD9", lineHeight: "1.9" }}>
            Reserve your table, order online, or simply walk in — we&apos;re open daily until 11:30 PM.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <Link
              href="/service"
              className="btn-primary"
              style={{ backgroundColor: "#F8F6F2", color: "#7A1F2B" }}
            >
              Reserve a Table
            </Link>
            <a
              href="https://wa.me/918681992233"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{ borderColor: "#F0DCD9", color: "#F8F6F2" }}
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
