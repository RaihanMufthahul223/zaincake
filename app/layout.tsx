import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const BASE_URL = "https://zaincake.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "ZainCake 🎂 – Kue Homemade Lezat, Fresh & Premium",
    template: "%s | ZainCake",
  },
  description:
    "🍰 ZainCake – Kue homemade premium yang dibuat dengan cinta! Nikmati Kue Bolen Coklat Keju, Bolu Jadul, Bolu Ketan Keju & Kue Sus Buah. Bahan segar, tanpa pengawet. Pesan via WhatsApp sekarang!",
  keywords: [
    "kue homemade",
    "kue bolen coklat keju",
    "kue bolu jadul",
    "bolu ketan keju",
    "kue sus buah",
    "zaincake",
    "kue online indonesia",
    "pesan kue online",
    "kue artisan",
    "kue premium",
    "kue tanpa pengawet",
    "kue segar",
    "oleh-oleh kue",
    "kue hadiah",
  ],
  authors: [{ name: "ZainCake", url: BASE_URL }],
  creator: "ZainCake",
  publisher: "ZainCake",
  category: "food",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "ZainCake 🎂 – Kue Homemade Lezat, Fresh & Premium",
    description:
      "🍰 Kue homemade premium yang dibuat dengan cinta! Bolen Coklat Keju, Bolu Jadul, Bolu Ketan Keju & Kue Sus Buah. Bahan segar, tanpa pengawet. Pesan via WhatsApp!",
    url: BASE_URL,
    siteName: "ZainCake",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "ZainCake – Kue Homemade Premium Lezat & Menggugah Selera",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZainCake 🎂 – Kue Homemade Lezat, Fresh & Premium",
    description:
      "🍰 Kue homemade premium dibuat dengan cinta! Bolen Coklat Keju, Bolu Jadul, Bolu Ketan Keju & Kue Sus Buah. Pesan via WhatsApp sekarang!",
    images: ["/hero.png"],
    creator: "@zaincake",
  },
  alternates: {
    canonical: BASE_URL,
  },
  other: {
    "theme-color": "#b5451b",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "ZainCake",
    "format-detection": "telephone=no",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "ZainCake",
  description:
    "ZainCake menghadirkan kue homemade berkualitas tinggi: Kue Bolen Coklat Keju, Kue Bolu Jadul, Bolu Ketan Keju, dan Kue Sus Buah. Dipesan langsung, dibuat dengan cinta.",
  url: BASE_URL,
  logo: `${BASE_URL}/hero.png`,
  image: `${BASE_URL}/hero.png`,
  priceRange: "Rp 35.000 – Rp 50.000",
  telephone: "+6282215725846",
  address: {
    "@type": "PostalAddress",
    addressCountry: "ID",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "08:00",
    closes: "20:00",
  },
  servesCuisine: "Indonesian Bakery",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Menu Kue ZainCake",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Kue Bolen Coklat Keju",
          description:
            "Pastry berlapis renyah dengan isian coklat pekat dan keju leleh yang gurih.",
          image: `${BASE_URL}/bolen1.png`,
        },
        price: "45000",
        priceCurrency: "IDR",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Kue Bolu Jadul",
          description:
            "Resep warisan nenek moyang. Tekstur lembut mengembang dengan aroma vanila yang nostalgik.",
          image: `${BASE_URL}/bolu-jadul.png`,
        },
        price: "35000",
        priceCurrency: "IDR",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Bolu Ketan Keju",
          description:
            "Bolu berbahan tepung ketan dengan tekstur kenyal, lembut, dan padat rasa, dibalut keju meleleh.",
          image: `${BASE_URL}/bolu-ketan.png`,
        },
        price: "50000",
        priceCurrency: "IDR",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Kue Sus Buah",
          description:
            "Kulit sus renyah dengan isian vla lembut dan potongan buah-buahan segar berwarna-warni.",
          image: `${BASE_URL}/kue-sus.png`,
        },
        price: "35000",
        priceCurrency: "IDR",
      },
    ],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "500",
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [
    `https://wa.me/6282215725846`,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#b5451b" />
      </head>
      <body>
        {children}
        <Script
          id="json-ld-bakery"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
