import type { MetadataRoute } from "next";
import { isDemo } from "@/lib/site-mode";

const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://anandamoldagehome.org").replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  // The review copy must never be indexed: keep every crawler out and publish no sitemap.
  if (isDemo()) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/search"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
