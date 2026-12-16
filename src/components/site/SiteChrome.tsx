"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import FloatingTools from "./FloatingTools";
import { ScrollProgress } from "./Motion";
import type { SiteConfig } from "@/lib/cms/types";

/**
 * The public header, footer and floating tools, hidden inside /admin where
 * the dashboard has its own chrome.
 */
export default function SiteChrome({ site, children }: { site: SiteConfig; children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname === "/admin" || pathname?.startsWith("/admin/");

  if (isAdmin) {
    return <main id="main">{children}</main>;
  }

  return (
    <>
      <ScrollProgress />
      <Header site={site} />
      <main id="main">{children}</main>
      <Footer site={site} />
      <FloatingTools site={site} />
    </>
  );
}
