import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raaha Restaurant & Grill | Middle Eastern Restaurant in Madurai",
  description:
    "Raaha Restaurant & Grill — authentic Middle Eastern cuisine, grills, biryanis & shawarma in Madurai, Tamil Nadu. Rated 4.7★ by 5,113 guests. Open daily until 11:30 PM.",
  keywords: [
    "Middle Eastern restaurant Madurai",
    "Raaha Restaurant",
    "Biryani Madurai",
    "Shawarma Madurai",
    "Mandi Madurai",
    "Arabic food Madurai",
    "Grill restaurant Madurai",
    "best restaurant Madurai",
  ],
  openGraph: {
    title: "Raaha Restaurant & Grill | Middle Eastern Restaurant in Madurai",
    description: "Authentic Middle Eastern grills, biryanis & shawarma in Madurai. Rated 4.7★.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Raaha Restaurant & Grill",
  image: "/images/hero-shawarma.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "14, Gokhale Rd, Chinna Chokikulam",
    addressLocality: "Madurai",
    addressRegion: "Tamil Nadu",
    postalCode: "625002",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 9.9252,
    longitude: 78.1198,
  },
  telephone: "+918681992233",
  openingHours: ["Mo-Su 00:00-23:30"],
  servesCuisine: ["Middle Eastern", "Arabic", "Indian", "Chinese"],
  priceRange: "₹₹",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "5113",
  },
  hasMenu: "https://drive.google.com/file/d/1JFxK_IsOIEGYLg50jsw3XK3eDTmx0mPE/view",
  acceptsReservations: true,
  currenciesAccepted: "INR",
  paymentAccepted: "Credit Card, Debit Card, Cash, Google Pay, NFC",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body style={{ backgroundColor: "#FAFAF8", color: "#1A1A1A" }}>
        {children}
      </body>
    </html>
  );
}
