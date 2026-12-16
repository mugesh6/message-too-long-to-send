import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import FloatingTools from "@/components/site/FloatingTools";
import SiteChrome from "@/components/site/SiteChrome";
import { ORG } from "@/content/site";
import { getSiteConfig } from "@/lib/cms/public";
import { isDemo } from "@/lib/site-mode";

export const dynamic = "force-dynamic";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://anandamoldagehome.org";
const demo = isDemo();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anandam Trust — A free home, and seven initiatives of care in Chennai",
    template: "%s · Anandam Trust",
  },
  description:
    "Anandam Trust, Ambattur, Chennai: a free home for 110 senior citizens, free education, medical care, a special school, women empowerment training, a goshala and a pain and palliative care centre. Serving since 1995.",
  keywords: [
    "Anandam Trust",
    "old age home Chennai",
    "free home for senior citizens",
    "donate Chennai charity",
    "special school Chennai",
    "goshala Chennai",
    "NGO Ambattur",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: ORG.name,
    title: "Anandam Trust — Small acts. Shared strength.",
    description:
      "A free home for senior citizens and six more initiatives of care in Ambattur, Chennai. Serving since 1995.",
    url: "/",
    images: [{ url: "/stock/home-hero.jpg", width: 2000, height: 1334, alt: "Anandam Trust, Ambattur, Chennai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anandam Trust — Small acts. Shared strength.",
    description: "A free home for senior citizens and six more initiatives of care in Ambattur, Chennai.",
    images: ["/stock/home-hero.jpg"],
  },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  robots: demo ? { index: false, follow: false, nocache: true } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffcf5" },
    { media: "(prefers-color-scheme: dark)", color: "#142b49" },
  ],
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const site = await getSiteConfig();
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.name,
    alternateName: "Anandam Old Age Home",
    url: siteUrl,
    foundingDate: "1995",
    description:
      "A free home for senior citizens and six more initiatives of care — education, medical care, special education, women's livelihoods, animal care and pain and palliative care — in Ambattur, Chennai.",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: site.address.pincode,
      addressCountry: "IN",
    },
    telephone: `+91-${site.landline.replace(/-/g, "")}`,
    email: site.email,
    areaServed: "Chennai",
  };

  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body className="antialiased">
        <SiteChrome site={site}>{children}</SiteChrome>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </body>
    </html>
  );
}
