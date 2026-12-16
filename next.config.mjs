import path from "node:path";
import { fileURLToPath } from "node:url";

// Pin the project root to this folder, so a lockfile in a parent folder (for example in your home
// folder) doesn't make Next.js guess a different workspace root.
const root = path.dirname(fileURLToPath(import.meta.url));

const demo = (process.env.SITE_MODE ?? "").trim().toLowerCase() === "demo";

/** @type {import("next").NextConfig} */
const nextConfig = {
  experimental: { agentUpgrade: "security" },
  allowedDevOrigins: ["127.0.0.1", "*.vercel.run", "*.p3.mlaiworld.com"],
  turbopack: { root },
  outputFileTracingRoot: root,
  // SITE_MODE=demo keeps this copy out of search results even when a crawler ignores robots.txt.
  async headers() {
    if (!demo) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
};

export default nextConfig;
