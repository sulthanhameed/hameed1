import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AddToCartButton from "@/components/AddToCartButton";
import { MENU_CATEGORIES, MENU_ITEMS_BY_CATEGORY } from "@/lib/menuData";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string; dish: string }>;
}

function slugifyDish(name: string) {
  return encodeURIComponent(name.toLowerCase().replace(/\s+/g, "-"));
}

export async function generateStaticParams() {
  const paths: { slug: string; dish: string }[] = [];
  for (const cat of MENU_CATEGORIES) {
    const items = MENU_ITEMS_BY_CATEGORY[cat.slug] || [];
    for (const item of items) {
      paths.push({ slug: cat.slug, dish: item.name.toLowerCase().replace(/\s+/g, "-") });
    }
  }
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, dish } = await params;
  const category = MENU_CATEGORIES.find((c) => c.slug === slug);
  if (!category) return {};
  const items = MENU_ITEMS_BY_CATEGORY[slug] || [];
  const dishDecoded = decodeURIComponent(dish);
  const item = items.find((i) => i.name.toLowerCase().replace(/\s+/g, "-") === dishDecoded);
  if (!item) return {};
  return {
    title: `${item.name} | ${category.name} | Raaha Restaurant & Grill`,
    description: `${item.description} Available at Raaha Restaurant & Grill, Madurai.`,
    openGraph: {
      title: item.name,
      description: item.description,
      images: item.imageUrl ? [item.imageUrl] : [],
    },
  };
}

const DISH_REVIEWS: Record<string, Array<{ quote: string; author: string; stars: number }>> = {
  "Chicken Biryani": [
    { quote: "The biryani here is next level — perfect masala balance and incredibly tender meat.", author: "Yours Digitall", stars: 5 },
    { quote: "Best biryani in Madurai, hands down. The layers of flavor are incredible.", author: "Saravana Raj", stars: 5 },
  ],
  "Raaha Special Shawarma (6 pcs Chicken)": [
    { quote: "The shawarma is a must-try — juicy, well-spiced, and the garlic sauce is phenomenal.", author: "Mohammed Sameer", stars: 5 },
  ],
  "Mutton Mandi": [
    { quote: "Authentically Middle Eastern — the mutton just falls off the bone. Rich and deeply satisfying.", author: "Dominic Savio", stars: 5 },
  ],
  "Butter Garlic Prawns": [
    { quote: "The prawns were fresh, perfectly cooked, and the butter garlic sauce was divine.", author: "Vani Nachiappan", stars: 5 },
  ],
  "Kunafa": [
    { quote: "The Kunafa is simply outstanding — crispy, cheesy, sweet. A perfect end to the meal.", author: "JAWA KUMAR", stars: 5 },
  ],
};

const SPICE_COLORS: Record<string, string> = {
  mild: "#C9A24B",
  medium: "#E08030",
  hot: "#B3261E",
};

export default async function DishDetailPage({ params }: Props) {
  const { slug, dish } = await params;
  const category = MENU_CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  const items = MENU_ITEMS_BY_CATEGORY[slug] || [];
  const dishDecoded = decodeURIComponent(dish);
  const item = items.find((i) => i.name.toLowerCase().replace(/\s+/g, "-") === dishDecoded);
  if (!item) notFound();

  const related = items.filter((i) => i.name !== item.name).slice(0, 3);
  const dishReviews = DISH_REVIEWS[item.name] || [];
  const catIndex = MENU_CATEGORIES.findIndex((c) => c.slug === slug);
  const itemId = item.displayOrder + catIndex * 100;

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section
        className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28"
        style={{ backgroundColor: "#FAFAF8" }}
      >
        {/* Giant dish name background text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center select-none pointer-events-none overflow-hidden gap-2">
          {[0, 1, 2].map((row) => (
            <span
              key={row}
              className="font-display font-bold text-[15vw] leading-none tracking-tighter"
              style={{
                color: "#F0DCD9",
                opacity: 0.5 - row * 0.12,
                userSelect: "none",
                whiteSpace: "nowrap",
              }}
            >
              {item.name.split(" ").slice(0, 2).join(" ").toUpperCase()}
            </span>
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-16 w-full">
          {/* Back link */}
          <Link
            href={`/menu/${slug}`}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-medium text-[#6B6860] hover:text-[#7A1F2B] transition-colors mb-12"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12,19 5,12 12,5" />
            </svg>
            {category.name}
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Info */}
            <div className="order-2 md:order-1 space-y-6">
              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {item.isSignature && (
                  <span
                    className="text-xs uppercase tracking-widest font-semibold px-3 py-1 rounded-full"
                    style={{ backgroundColor: "#F0DCD9", color: "#7A1F2B" }}
                  >
                    🔥 Chef&apos;s Signature
                  </span>
                )}
                {item.isVeg && (
                  <span className="text-xs uppercase tracking-widest font-semibold px-3 py-1 rounded-full bg-green-50 text-green-700">
                    🌱 Vegetarian
                  </span>
                )}
                {item.spiceLevel && (
                  <span
                    className="text-xs uppercase tracking-widest font-semibold px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: `${SPICE_COLORS[item.spiceLevel]}22`,
                      color: SPICE_COLORS[item.spiceLevel],
                    }}
                  >
                    {item.spiceLevel === "hot" ? "🌶️" : item.spiceLevel === "medium" ? "🌶" : "◎"} {item.spiceLevel} spice
                  </span>
                )}
              </div>

              <h1 className="font-display text-4xl md:text-6xl font-bold text-[#1A1A1A] leading-tight">
                {item.name}
              </h1>

              <p className="text-base text-[#6B6860] leading-relaxed max-w-lg">
                {item.description}
              </p>

              <p className="font-display text-4xl font-bold" style={{ color: "#7A1F2B" }}>
                ₹{item.price}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <AddToCartButton
                  item={{
                    id: itemId,
                    name: item.name,
                    price: parseFloat(item.price),
                    imageUrl: item.imageUrl,
                  }}
                  variant="full"
                />
                <a
                  href={`https://wa.me/918681992233?text=I'd like to order ${encodeURIComponent(item.name)} — ₹${item.price}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-lg text-sm uppercase tracking-widest font-medium text-center transition-colors border border-[#7A1F2B] hover:bg-[#7A1F2B] hover:text-white"
                  style={{ color: "#7A1F2B" }}
                >
                  Order Now
                </a>
              </div>
            </div>

            {/* Right: Dish photo */}
            <div className="order-1 md:order-2 flex justify-center">
              <div
                className="relative w-full max-w-sm overflow-hidden rounded-2xl elevation-3"
                style={{ aspectRatio: "3/4" }}
              >
                <Image
                  src={item.imageUrl || category.imageUrl || "/images/hero-shawarma.jpg"}
                  alt={item.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dish Reviews */}
      {dishReviews.length > 0 && (
        <section className="py-20 border-t border-[#DEDBD5]" style={{ backgroundColor: "#FAFAF8" }}>
          <div className="max-w-4xl mx-auto px-6 md:px-10">
            <p className="text-xs uppercase tracking-widest font-medium text-[#6B6860] mb-10">
              Guest Reviews for this Dish
            </p>
            <div className="space-y-8">
              {dishReviews.map((review, i) => (
                <div key={i} className="border-t border-[#DEDBD5] pt-8">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: review.stars }).map((_, j) => (
                      <svg key={j} width="12" height="12" viewBox="0 0 24 24" fill="#C9A24B">
                        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="font-display text-xl font-light italic text-[#1A1A1A] mb-3 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <p className="text-sm font-semibold text-[#1A1A1A]">{review.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Dishes */}
      {related.length > 0 && (
        <section className="py-20 border-t border-[#DEDBD5]" style={{ backgroundColor: "#E8E4DD" }}>
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <p className="text-xs uppercase tracking-widest font-medium text-[#6B6860] mb-10">
              You Might Also Enjoy
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((rel, i) => {
                const relId = rel.displayOrder + catIndex * 100;
                return (
                  <div key={i} className="group">
                    <Link href={`/menu/${slug}/${slugifyDish(rel.name)}`} className="block">
                      <div
                        className="overflow-hidden rounded-xl mb-4 bg-[#DEDBD5]"
                        style={{ aspectRatio: "4/3" }}
                      >
                        <Image
                          src={rel.imageUrl || category.imageUrl}
                          alt={rel.name}
                          width={400}
                          height={300}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#1A1A1A] group-hover:text-[#7A1F2B] transition-colors mb-1">
                        {rel.name}
                      </h3>
                    </Link>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#1A1A1A]">₹{rel.price}</span>
                      <AddToCartButton
                        item={{
                          id: relId,
                          name: rel.name,
                          price: parseFloat(rel.price),
                          imageUrl: rel.imageUrl,
                        }}
                        variant="button"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Contact on scroll */}
      <section className="py-20 border-t border-[#DEDBD5]" style={{ backgroundColor: "#FAFAF8" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-xs uppercase tracking-widest font-medium text-[#6B6860] mb-6">
                Come Visit Us
              </p>
              <h2 className="font-display text-4xl font-semibold text-[#1A1A1A] mb-8">
                Ready to taste it in person?
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#6B6860] mb-1">Address</p>
                  <p className="text-sm text-[#1A1A1A]">14, Gokhale Rd, Chinna Chokikulam, Madurai 625002</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#6B6860] mb-1">Phone</p>
                  <a href="tel:+918681992233" className="text-sm text-[#7A1F2B] hover:underline">
                    +91 86819 92233
                  </a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#6B6860] mb-1">Hours</p>
                  <p className="text-sm text-[#1A1A1A]">Open daily · Closes 11:30 PM</p>
                </div>
              </div>
              <div className="flex gap-3 mt-8">
                <a
                  href="tel:+918681992233"
                  className="px-5 py-2.5 rounded-lg text-sm uppercase tracking-widest font-medium text-white"
                  style={{ backgroundColor: "#7A1F2B" }}
                >
                  Call Us
                </a>
                <a
                  href="https://wa.me/918681992233"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-lg text-sm uppercase tracking-widest font-medium border border-[#7A1F2B] hover:bg-[#7A1F2B] hover:text-white transition-colors"
                  style={{ color: "#7A1F2B" }}
                >
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden elevation-1 h-64 bg-[#E8E4DD]">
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
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
