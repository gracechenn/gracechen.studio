import type { Metadata } from "next";
import "./globals.css";
import { bethEllen, texGyreHeros } from "@/lib/fonts";
import { CartProvider } from "@/context/CartContext";

const siteUrl = "https://gracechen.studio";
const siteName = "Grace Chen";
const siteDescription =
  "Original oil paintings and prints by artist Grace Chen — seascapes, gardens, and quiet everyday scenes, plus the Splendid Mail Club.";

// Social profiles surfaced in the site footer, reused for OpenGraph/JSON-LD.
const socialLinks = [
  "https://instagram.com/gracechen.studio",
  "https://www.tiktok.com/@gracechen.studio",
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s · Grace Chen",
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: siteName,
    description: siteDescription,
    // Default share image — owner must add `public/og.png` (1200×630).
    images: [{ url: "/og.png", width: 1200, height: 630, alt: siteName }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Sitewide structured data (schema.org).
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  jobTitle: "Artist",
  url: siteUrl,
  email: "gracechen567@gmail.com",
  sameAs: socialLinks,
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bethEllen.variable} ${texGyreHeros.variable} h-full`}>
      <body className="min-h-full">
        <CartProvider>{children}</CartProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </body>
    </html>
  );
}
