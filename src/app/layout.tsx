import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { RestaurantJsonLd } from "@/components/seo/json-ld";
import { site } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Gladbacher Fischhaus · Fischrestaurant & Sushi in Bergisch Gladbach",
    template: "%s · Gladbacher Fischhaus",
  },
  description: site.description,
  keywords: [
    "Fischrestaurant Bergisch Gladbach",
    "Sushi Bergisch Gladbach",
    "Fisch essen Bergisch Gladbach",
    "Frischer Fisch Bergisch Gladbach",
    "Seafood Restaurant Bergisch Gladbach",
    "Fischtheke Bergisch Gladbach",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: site.url,
    siteName: site.name,
    title: "Gladbacher Fischhaus · Frischer Fisch & feines Sushi",
    description: site.description,
    images: [
      {
        url: "/images/source/slider.webp",
        width: 1200,
        height: 630,
        alt: "Gladbacher Fischhaus – frische Fischküche und Sushi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gladbacher Fischhaus · Frischer Fisch & feines Sushi",
    description: site.description,
    images: ["/images/source/slider.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A1F2F",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-dvh antialiased">
        <RestaurantJsonLd />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-5 focus:py-2 focus:text-sm focus:text-pearl"
        >
          Zum Inhalt springen
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
