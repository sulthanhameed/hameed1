import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Raaha Restaurant & Grill",
  description:
    "Learn about Raaha Restaurant & Grill — authentic Middle Eastern cuisine in Madurai, Tamil Nadu. Our story, our values, and what makes us special.",
};

export default function AboutPage() {
  return (
    <main style={{ backgroundColor: "#F8F6F2" }}>
      <Navbar />

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden flex flex-col justify-end"
        style={{ backgroundColor: "#F8F6F2", minHeight: "58vh", paddingTop: "100px" }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="font-display font-black leading-none"
            style={{
              fontSize: "clamp(100px, 26vw, 380px)",
              color: "#EDE9E1",
              letterSpacing: "-0.05em",
              userSelect: "none",
            }}
          >
            RAAHA
          </span>
        </div>
        <div className="relative max-w-screen-xl mx-auto px-8 md:px-14 pb-20 pt-14 w-full">
          <p className="section-label mb-6">Our Story</p>
          <h1
            className="font-display font-bold leading-none tracking-tighter"
            style={{ fontSize: "clamp(3.5rem, 9vw, 9rem)", color: "#111110", letterSpacing: "-0.05em" }}
          >
            About Us.
          </h1>
        </div>
      </section>

      {/* Full-bleed image */}
      <div className="w-full overflow-hidden" style={{ height: "62vh", minHeight: "340px" }}>
        <Image
          src="/images/restaurant-interior.jpg"
          alt="Raaha Restaurant interior — warm, inviting dining space in Madurai"
          width={1920}
          height={1000}
          className="w-full h-full object-cover"
          priority
        />
      </div>

      {/* ── Story ── */}
      <section className="py-40 md:py-56" style={{ backgroundColor: "#F8F6F2" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24">
            {/* Label col */}
            <div className="md:col-span-2">
              <p className="section-label md:writing-vertical md:rotate-180 md:mt-4">Who We Are</p>
            </div>

            {/* Main text */}
            <div className="md:col-span-7 space-y-10">
              <p
                className="font-display font-light italic leading-snug"
                style={{
                  fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                  color: "#111110",
                  letterSpacing: "-0.02em",
                  lineHeight: "1.4",
                }}
              >
                &ldquo;Raaha was built on a simple belief — that great Middle Eastern
                food deserves a proper home in Madurai.&rdquo;
              </p>

              <div className="space-y-6 text-base" style={{ color: "#6B6860", lineHeight: "2" }}>
                <p>
                  The name &ldquo;Raaha&rdquo; means comfort and ease — a fitting descriptor for
                  the experience we strive to create every single day. From the moment you
                  walk in, the aroma of slow-grilled meats, fragrant rice, and freshly baked
                  bread tells you exactly what kind of place this is.
                </p>
                <p>
                  Our menu spans the breadth of Middle Eastern cuisine — authentic Mandi and
                  Biryani, charcoal-kissed grill platters, celebrated shawarma, fresh seafood,
                  and handcrafted desserts like our signature Kunafa. We also draw from Indian
                  and Chinese culinary traditions, reflecting the rich cultural tapestry of
                  Madurai itself.
                </p>
                <p>
                  Rated 4.7 stars by over 5,113 Google reviewers, we&apos;re proud to have
                  earned the trust of Madurai&apos;s families, students, travellers, and food
                  lovers. Every dish is made with honest ingredients, care, and the kind of
                  attention that only a team truly passionate about food can give.
                </p>
              </div>

              <Link href="/menu" className="btn-outline self-start">
                Explore Our Menu
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12,5 19,12 12,19" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats band ── */}
      <section className="border-t border-[#DEDAD3]" style={{ backgroundColor: "#111110" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14 py-24 md:py-32">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
            {[
              { value: "4.7", suffix: "★", label: "Google Rating" },
              { value: "5,113", suffix: "", label: "Guest Reviews" },
              { value: "80", suffix: "+", label: "Menu Dishes" },
              { value: "11:30", suffix: " PM", label: "Daily Closing" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`py-10 md:py-0 ${i > 0 ? "border-t md:border-t-0 md:border-l border-[#2A2A28] md:pl-12 lg:pl-16" : ""}`}
              >
                <p
                  className="font-display font-bold leading-none mb-3"
                  style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", color: i === 0 ? "#C9A24B" : "#F8F6F2", letterSpacing: "-0.03em" }}
                >
                  {stat.value}<span style={{ fontSize: "0.6em" }}>{stat.suffix}</span>
                </p>
                <p className="section-label" style={{ color: "#6B6860" }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ambience photos ── */}
      <section className="py-40 md:py-52" style={{ backgroundColor: "#F8F6F2" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <p className="section-label mb-14">The Raaha Experience</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {[
              { src: "/images/grill-action.jpg", alt: "Live grill at Raaha — charcoal-fired meats" },
              { src: "/images/hero-mandi.jpg", alt: "Mutton Mandi — slow-cooked perfection" },
              { src: "/images/hero-kunafa.jpg", alt: "Kunafa — our celebrated Middle Eastern dessert" },
            ].map((img) => (
              <div key={img.src} className="overflow-hidden rounded-3xl bg-[#EDEAE3] group" style={{ aspectRatio: "3/4" }}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={800}
                  className="object-cover w-full h-full img-zoom"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Atmosphere + Accessibility ── */}
      <section
        className="py-32 md:py-40 border-t border-[#DEDAD3]"
        style={{ backgroundColor: "#EDEAE3" }}
      >
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32">

            <div>
              <p className="section-label mb-10">Atmosphere</p>
              <div className="flex flex-wrap gap-3">
                {[
                  "Casual", "Cozy", "Quiet", "Romantic", "Trendy", "Upmarket",
                  "Family-Friendly", "Great for Groups", "Solo Dining",
                  "Tourist-Friendly", "LGBTQ+ Friendly", "Dogs Welcome Outside",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="text-sm font-medium px-4 py-2 rounded-full border border-[#DEDAD3]"
                    style={{ backgroundColor: "#F8F6F2", color: "#6B6860" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="section-label mb-10">Accessibility & Amenities</p>
              <ul className="space-y-5">
                {[
                  { icon: "♿", text: "Wheelchair-accessible entrance & car park" },
                  { icon: "🔊", text: "Assistive hearing loop" },
                  { icon: "🚻", text: "Gender-neutral restrooms" },
                  { icon: "🚗", text: "Free street parking · Valet service" },
                  { icon: "🏠", text: "Private dining room available" },
                  { icon: "🍽️", text: "All-you-can-eat option" },
                  { icon: "🌿", text: "Healthy options & small plates" },
                  { icon: "🌙", text: "Late-night food until 11:30 PM" },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-4 border-t border-[#DEDAD3] pt-5">
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-sm" style={{ color: "#6B6860", lineHeight: "1.8" }}>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Payments ── */}
      <section className="py-20 border-t border-[#DEDAD3]" style={{ backgroundColor: "#F8F6F2" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <p className="section-label mb-8">We Accept</p>
          <div className="flex flex-wrap gap-3">
            {["Credit / Debit Cards", "Google Pay", "UPI / NFC Contactless", "Cash"].map((p) => (
              <span
                key={p}
                className="text-sm font-medium px-5 py-3 rounded-xl border border-[#DEDAD3]"
                style={{ color: "#6B6860" }}
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-32 md:py-40 text-center border-t border-[#DEDAD3]"
        style={{ backgroundColor: "#7A1F2B" }}
      >
        <div className="max-w-2xl mx-auto px-8 space-y-8">
          <p className="section-label" style={{ color: "#F0DCD9" }}>Open Every Day</p>
          <p
            className="font-display font-bold leading-tight"
            style={{ fontSize: "clamp(2.2rem, 4.5vw, 4.5rem)", color: "#F8F6F2", letterSpacing: "-0.04em" }}
          >
            Come taste what makes Raaha special.
          </p>
          <p className="text-base" style={{ color: "#F0DCD9", lineHeight: "1.9" }}>
            Reservations recommended on weekends.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <Link href="/service" className="btn-primary" style={{ backgroundColor: "#F8F6F2", color: "#7A1F2B" }}>
              Reserve a Table
            </Link>
            <Link href="/menu" className="btn-ghost" style={{ borderColor: "#F0DCD9", color: "#F8F6F2" }}>
              Explore Menu
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
