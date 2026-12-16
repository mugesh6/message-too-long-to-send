import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import AdminNav from "@/components/admin/AdminNav";
import { currentUser } from "@/lib/cms/auth";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard · Anandam CMS", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line bg-surface print:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-royal px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
              CMS
            </span>
            <span className="font-serif text-lg font-semibold">Anandam Trust dashboard</span>
          </div>
          <p className="text-sm text-muted">
            Signed in as <span className="font-medium text-ink">{user.name}</span>{" "}
            <span className="rounded-full bg-line/50 px-2 py-0.5 text-xs uppercase tracking-wide">{user.role}</span>
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start print:hidden">
          <AdminNav role={user.role} />
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
