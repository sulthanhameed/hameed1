import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#DEDAD3]" style={{ backgroundColor: "#111110" }}>
      {/* Main footer grid */}
      <div className="max-w-screen-xl mx-auto px-8 md:px-14 py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-14 md:gap-10">

          {/* Brand block */}
          <div className="md:col-span-4 space-y-7">
            <div className="flex items-center gap-4">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "#7A1F2B" }}
              >
                <span className="font-display font-bold text-white text-base">R</span>
              </div>
              <div>
                <span className="font-display font-semibold text-lg" style={{ color: "#F8F6F2" }}>
                  Raaha
                </span>
                <p className="text-[11px] uppercase tracking-widest font-medium" style={{ color: "#6B6860" }}>
                  Restaurant & Grill
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed" style={{ color: "#6B6860", maxWidth: "280px", lineHeight: "1.9" }}>
              Authentic Middle Eastern dining in the heart of Madurai, Tamil Nadu.
              Open daily until 11:30 PM.
            </p>

            <div className="flex items-center gap-3">
              <div className="flex gap-[3px]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill="#C9A24B">
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-semibold" style={{ color: "#C9A24B" }}>4.7</span>
              <span className="text-xs" style={{ color: "#6B6860" }}>· 5,113 Google Reviews</span>
            </div>
          </div>

          {/* Nav links */}
          <div className="md:col-span-2 md:col-start-6">
            <h3 className="text-[10px] uppercase tracking-[0.18em] font-semibold mb-7" style={{ color: "#9A9690" }}>
              Navigate
            </h3>
            <div className="space-y-4">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/about", label: "About" },
                { href: "/service", label: "Service" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
              key={link.href}
                href={link.href}
                className="block text-sm transition-colors duration-200 hover:opacity-60"
                style={{ color: "#6B6860" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Visit */}
          <div className="md:col-span-2">
            <h3 className="text-[10px] uppercase tracking-[0.18em] font-semibold mb-7" style={{ color: "#9A9690" }}>
              Visit Us
            </h3>
            <div className="space-y-3 text-sm" style={{ color: "#6B6860", lineHeight: "1.9" }}>
              <p>14, Gokhale Rd</p>
              <p>Chinna Chokikulam</p>
              <p>Madurai, TN 625002</p>
              <p className="pt-2">Open daily</p>
              <p>Closes 11:30 PM</p>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <h3 className="text-[10px] uppercase tracking-[0.18em] font-semibold mb-7" style={{ color: "#9A9690" }}>
              Contact
            </h3>
            <div className="space-y-4">
              {[
                { href: "tel:+918681992233", label: "+91 86819 92233" },
                { href: "https://wa.me/918681992233", label: "WhatsApp Order", external: true },
                { href: "https://www.instagram.com", label: "Instagram", external: true },
                { href: "https://www.facebook.com", label: "Facebook", external: true },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target={(item as { external?: boolean }).external ? "_blank" : undefined}
                  rel={(item as { external?: boolean }).external ? "noopener noreferrer" : undefined}
                  className="block text-sm transition-colors duration-200 hover:opacity-60"
                  style={{ color: "#6B6860" }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t max-w-screen-xl mx-auto px-8 md:px-14 py-7 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: "#222220" }}>
        <p className="text-xs" style={{ color: "#6B6860" }}>
          © {new Date().getFullYear()} Raaha Restaurant & Grill. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <span className="text-xs" style={{ color: "#6B6860" }}>Madurai, Tamil Nadu, India</span>
          <span className="text-[#333330]">·</span>
          <a
            href="https://maps.google.com/maps?q=14+Gokhale+Rd+Chinna+Chokikulam+Madurai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs transition-colors hover:opacity-60"
            style={{ color: "#6B6860" }}
          >
            Get Directions
          </a>
        </div>
      </div>
    </footer>
  );
}
