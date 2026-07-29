import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AddToCartButton from "@/components/AddToCartButton";
import { MENU_CATEGORIES, MENU_ITEMS_BY_CATEGORY } from "@/lib/menuData";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return MENU_CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = MENU_CATEGORIES.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: `${category.name} | Menu | Raaha Restaurant & Grill`,
    description: `Explore ${category.name} at Raaha Restaurant & Grill, Madurai. ${category.description}`,
  };
}

const SPICE_COLORS: Record<string, { bg: string; text: string }> = {
  mild:   { bg: "#F5E8CC", text: "#8B6A1A" },
  medium: { bg: "#FDE8D4", text: "#B05A10" },
  hot:    { bg: "#FCDAD9", text: "#B3261E" },
};

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = MENU_CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  const items = MENU_ITEMS_BY_CATEGORY[slug] || [];
  const catIndex = MENU_CATEGORIES.findIndex((c) => c.slug === slug);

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
            className="font-display font-black leading-none text-center"
            style={{
              fontSize: "clamp(80px, 22vw, 300px)",
              color: "#EDE9E1",
              letterSpacing: "-0.06em",
              userSelect: "none",
              whiteSpace: "nowrap",
            }}
          >
            {category.name.split("&")[0].trim().toUpperCase()}
          </span>
        </div>

        <div className="relative max-w-screen-xl mx-auto px-8 md:px-14 pb-16 pt-14 w-full">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 mb-10 text-[11px] uppercase tracking-[0.16em] font-semibold transition-opacity hover:opacity-50"
            style={{ color: "#9A9690" }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12,19 5,12 12,5" />
            </svg>
            Back to Menu
          </Link>

          <h1
            className="font-display font-bold leading-none tracking-tighter mb-6"
            style={{ fontSize: "clamp(3rem, 8vw, 8rem)", color: "#111110", letterSpacing: "-0.05em" }}
          >
            {category.name}.
          </h1>
          <p className="text-lg font-light max-w-md" style={{ color: "#6B6860", lineHeight: "1.9" }}>
            {category.description}
          </p>
        </div>
      </section>

      {/* Category hero image */}
      {category.imageUrl && (
        <div className="w-full overflow-hidden" style={{ height: "38vh", minHeight: "220px" }}>
          <Image
            src={category.imageUrl}
            alt={`${category.name} at Raaha Restaurant & Grill`}
            width={1920}
            height={600}
            className="w-full h-full object-cover"
            priority
          />
        </div>
      )}

      {/* ── Dish list ── */}
      <section className="py-24 md:py-36" style={{ backgroundColor: "#F8F6F2" }}>
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">

          <p className="section-label mb-12">
            {items.length} dish{items.length !== 1 ? "es" : ""} in this category
          </p>

          <div className="space-y-0">
            {items.map((item, i) => {
              const spice = item.spiceLevel ? SPICE_COLORS[item.spiceLevel] : null;
              const itemId = item.displayOrder + catIndex * 100;

              return (
                <div
                  key={i}
                  className="group border-t border-[#DEDAD3] py-10 md:py-12"
                >
                  <div className="flex gap-6 md:gap-10 items-start">
                    {/* Number */}
                    <span
                      className="font-mono text-xs pt-2 w-8 flex-shrink-0 tabular-nums"
                      style={{ color: "#DEDAD3" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Image */}
                    {item.imageUrl && (
                      <Link
                        href={`/menu/${slug}/${encodeURIComponent(item.name.toLowerCase().replace(/\s+/g, "-"))}`}
                        className="flex-shrink-0"
                      >
                        <div className="w-20 h-20 md:w-32 md:h-32 overflow-hidden rounded-2xl bg-[#EDEAE3]">
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            width={128}
                            height={128}
                            className="object-cover w-full h-full img-zoom"
                          />
                        </div>
                      </Link>
                    )}

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Tags row */}
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        {item.isSignature && (
                          <span className="chip-maroon">✦ Signature</span>
                        )}
                        {item.isVeg && (
                          <span
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
                            style={{ backgroundColor: "#E8F5E9", color: "#2E7D32" }}
                          >
                            🌱 Veg
                          </span>
                        )}
                        {item.spiceLevel && spice && (
                          <span
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
                            style={{ backgroundColor: spice.bg, color: spice.text }}
                          >
                            {item.spiceLevel === "hot" ? "🌶️" : item.spiceLevel === "medium" ? "🌶" : "◎"}{" "}
                            {item.spiceLevel}
                          </span>
                        )}
                      </div>

                      <Link href={`/menu/${slug}/${encodeURIComponent(item.name.toLowerCase().replace(/\s+/g, "-"))}`}>
                        <h2
                          className="font-display font-semibold mb-3 transition-colors duration-200 group-hover:text-[#7A1F2B] cursor-pointer"
                          style={{ fontSize: "clamp(1.3rem, 2.2vw, 2rem)", color: "#111110", letterSpacing: "-0.02em" }}
                        >
                          {item.name}
                        </h2>
                      </Link>

                      <p
                        className="text-sm leading-relaxed mb-6 max-w-xl"
                        style={{ color: "#9A9690", lineHeight: "1.85" }}
                      >
                        {item.description}
                      </p>

                      <div className="flex items-center gap-5 flex-wrap">
                        <span
                          className="font-display font-bold text-2xl"
                          style={{ color: "#111110" }}
                        >
                          ₹{item.price}
                        </span>
                        <AddToCartButton
                          item={{
                            id: itemId,
                            name: item.name,
                            price: parseFloat(item.price),
                            imageUrl: item.imageUrl,
                          }}
                          variant="button"
                        />
                        <Link
                          href={`/menu/${slug}/${encodeURIComponent(item.name.toLowerCase().replace(/\s+/g, "-"))}`}
                          className="text-[11px] uppercase tracking-[0.16em] font-semibold transition-opacity hover:opacity-50"
                          style={{ color: "#9A9690" }}
                        >
                          Details →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="border-b border-[#DEDAD3]" />
          </div>
        </div>
      </section>

      {/* Other categories */}
      <section
        className="py-20 md:py-24 border-t border-[#DEDAD3]"
        style={{ backgroundColor: "#EDEAE3" }}
      >
        <div className="max-w-screen-xl mx-auto px-8 md:px-14">
          <p className="section-label mb-8">Other Categories</p>
          <div className="flex flex-wrap gap-3">
            {MENU_CATEGORIES.filter((c) => c.slug !== slug).map((c) => (
              <Link
                key={c.slug}
                href={`/menu/${c.slug}`}
                className="px-5 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 hover:border-[#7A1F2B] hover:text-[#7A1F2B]"
                style={{
                  backgroundColor: "#F8F6F2",
                  color: "#6B6860",
                  borderColor: "#DEDAD3",
                }}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
