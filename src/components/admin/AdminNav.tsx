"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/donations", label: "Donations" },
  { href: "/admin/donations/reports", label: "Donation reports" },
  { href: "/admin/hero", label: "Homepage banner" },
  { href: "/admin/mission", label: "Vision and mission" },
  { href: "/admin/initiatives", label: "Initiatives" },
  { href: "/admin/timeline", label: "Roadmap years" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/news", label: "News and events" },
  { href: "/admin/newsletters", label: "Newsletters" },
  { href: "/admin/media", label: "Photos and PDFs" },
  { href: "/admin/donations-schemes", label: "Donation amounts" },
  { href: "/admin/stats", label: "Impact figures" },
  { href: "/admin/trustees", label: "Trustees" },
  { href: "/admin/site", label: "Logo and contact" },
];

const adminLinks = [
  { href: "/admin/users", label: "Staff accounts" },
  { href: "/admin/backup", label: "Backup" },
];

export default function AdminNav({ role }: { role: "admin" | "staff" }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  const item = (href: string, label: string) => {
    const active = pathname === href;
    return (
      <Link
        key={href}
        href={href}
        className={`block rounded-lg px-3 py-2 text-sm ${
          active ? "bg-royal font-semibold text-white" : "text-body hover:bg-line/40 hover:text-ink"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <nav aria-label="Dashboard" className="rounded-2xl border border-line bg-surface p-3">
      <div className="space-y-1">{links.map((link) => item(link.href, link.label))}</div>
      {role === "admin" && (
        <>
          <p className="mt-4 px-3 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted">Administrator</p>
          <div className="mt-1 space-y-1">{adminLinks.map((link) => item(link.href, link.label))}</div>
        </>
      )}
      <div className="mt-4 border-t border-line pt-3">
        <Link href="/" target="_blank" className="block rounded-lg px-3 py-2 text-sm text-royal hover:bg-line/40">
          Open the website ↗
        </Link>
        <button
          onClick={() => void logout()}
          className="mt-1 block w-full rounded-lg px-3 py-2 text-left text-sm text-body hover:bg-line/40 hover:text-ink"
        >
          Sign out
        </button>
      </div>
    </nav>
  );
}
