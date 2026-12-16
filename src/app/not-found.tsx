import Link from "next/link";
import Icon from "@/components/site/Icon";
import { initiatives } from "@/content/initiatives";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col justify-center py-20">
      <p className="flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-deep">
        <span className="h-px w-7 bg-gold" aria-hidden="true" /> Page not found
      </p>
      <h1 className="display mt-5 max-w-[18ch] text-[clamp(2.4rem,1.4rem+4vw,4.6rem)]">
        This page has moved on.
      </h1>
      <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-body">
        The link may be old, or the page may never have existed. Nothing is broken on the campus — only on this URL.
        Here are the doors that are open.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white hover:bg-royal">
          Home <Icon name="arrow" size={16} />
        </Link>
        <Link href="/initiatives" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink hover:bg-surface">
          All initiatives
        </Link>
        <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink hover:bg-surface">
          Contact the office
        </Link>
      </div>
      <div className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {initiatives.map((i) => (
          <Link key={i.slug} href={`/initiatives/${i.slug}`} className="flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-body hover:text-royal">
            <span className="h-2 w-2 rounded-full" style={{ background: i.theme.accent }} />
            {i.cardName}
          </Link>
        ))}
      </div>
    </section>
  );
}
