import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { BRAND_CONFIG } from "@/config/brand.config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chocolate-vitrine.netlify.app"),
  title: `${BRAND_CONFIG.brandName} · Veste Réversible Côte d'Ivoire 2-en-1 (100 $ CAD)`,
  description:
    "CHOCOLATÉ. Veste réversible Côte d'Ivoire 2-en-1 : Vert Émeraude et Orange Ivoire en une seule pièce. 100 $ CAD au Canada.",
  openGraph: {
    title: `${BRAND_CONFIG.brandName} · Veste Réversible 2-en-1`,
    description:
      "Une seule veste, deux visages complets : Vert Émeraude et Orange Ivoire inclus. 100 $ CAD au Canada.",
    locale: "fr_CA",
    type: "website",
    images: [
      {
        url: "/images/apple/hero-black-vert.jpg",
        width: 1600,
        height: 900,
        alt: "CHOCOLATÉ · Veste Réversible Côte d'Ivoire 2-en-1 sur fond noir",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${BRAND_CONFIG.product.name} (${BRAND_CONFIG.brandName})`,
    description: BRAND_CONFIG.product.description,
    image: [
      "/images/apple/hero-black-vert.jpg",
      "/images/apple/hero-black-orange.jpg",
      "/images/showroom-duo.jpg",
    ],
    sku: "CI-2EN1-A01",
    brand: {
      "@type": "Brand",
      name: BRAND_CONFIG.brandName,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "CAD",
      price: BRAND_CONFIG.product.priceCad,
      availability: "https://schema.org/InStock",
      areaServed: "CA",
    },
  };

  return (
    <html lang="fr-CA" className={inter.variable}>
      <body className="min-h-screen bg-[#111111] text-[#f5f5f7] antialiased selection:bg-[#0071e3] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
