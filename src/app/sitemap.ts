import type { MetadataRoute } from "next";
import { initiatives } from "@/content/initiatives";
import { news, stories } from "@/content/stories";
import { isDemo } from "@/lib/site-mode";

const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://anandamoldagehome.org").replace(/\/$/, "");

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/about", priority: 0.9, changeFrequency: "yearly" },
  { path: "/team", priority: 0.8, changeFrequency: "yearly" },
  { path: "/initiatives", priority: 0.9, changeFrequency: "monthly" },
  { path: "/impact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/donate", priority: 0.9, changeFrequency: "monthly" },
  { path: "/get-involved", priority: 0.8, changeFrequency: "monthly" },
  { path: "/volunteer", priority: 0.7, changeFrequency: "monthly" },
  { path: "/csr", priority: 0.7, changeFrequency: "monthly" },
  { path: "/celebrate", priority: 0.7, changeFrequency: "monthly" },
  { path: "/stories", priority: 0.7, changeFrequency: "monthly" },
  { path: "/news", priority: 0.7, changeFrequency: "weekly" },
  { path: "/newsletters", priority: 0.6, changeFrequency: "monthly" },
  { path: "/gallery", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/search", priority: 0.3, changeFrequency: "monthly" },
  { path: "/credits", priority: 0.2, changeFrequency: "yearly" },
  { path: "/policies/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/policies/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/policies/refund", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Nothing is published for indexing on the review copy.
  if (isDemo()) return [];

  const now = new Date();

  const staticEntries = routes.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const initiativeEntries = initiatives.flatMap((i) => [
    { url: `${base}/initiatives/${i.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
    ...i.programs.map((p) => ({
      url: `${base}/initiatives/${i.slug}/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]);

  const storyEntries = stories.map((s) => ({
    url: `${base}/stories/${s.slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const newsEntries = news.map((n) => ({
    url: `${base}/news/${n.slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticEntries, ...initiativeEntries, ...storyEntries, ...newsEntries];
}
