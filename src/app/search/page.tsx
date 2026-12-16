import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/site/Icon";
import { ArrowLink, Eyebrow, PageHero } from "@/components/site/Bits";
import { initiatives } from "@/content/initiatives";
import { news, stories } from "@/content/stories";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Anandam Trust's initiatives, programmes, stories and news.",
  robots: { index: false, follow: true },
};

type Entry = { title: string; href: string; kind: string; text: string };

const pages: Entry[] = [
  { title: "Our Team", href: "/team", kind: "Page", text: "The five trustees, with portraits, roles and how each serves the Trust." },
  { title: "About the Trust", href: "/about", kind: "Page", text: "History since 1995, trustees, governance, mission, vision and accountability." },
  { title: "All initiatives", href: "/initiatives", kind: "Page", text: "Seven initiatives of care on one campus in Ambattur, Chennai." },
  { title: "Impact", href: "/impact", kind: "Page", text: "Cumulative figures, programme counts and the annual report." },
  { title: "Gallery", href: "/gallery", kind: "Page", text: "Photographs from the Home, tuition centre, clinic, Women Empowerment initiative and goshala." },
  { title: "News", href: "/news", kind: "Page", text: "Programme updates, appeals, events and reports." },
  { title: "Stories", href: "/stories", kind: "Page", text: "Long-form stories from the seven programmes." },
  { title: "Get involved", href: "/get-involved", kind: "Page", text: "Donate, volunteer, corporate partnership, celebrate, in-kind gifts, spread the word." },
  { title: "Donate", href: "/donate", kind: "Page", text: "Pledge a gift, choose an initiative, monthly giving, 80G receipts and donation FAQs." },
  { title: "Volunteer", href: "/volunteer", kind: "Page", text: "Tuition teaching, weekend companionship, medical volunteers, skills trainers, goshala mornings." },
  { title: "Corporate partnerships", href: "/csr", kind: "Page", text: "CSR programme adoption, room funding, team volunteering days and utilisation reports." },
  { title: "Celebrate with us", href: "/celebrate", kind: "Page", text: "Birthdays, anniversaries, remembrance, festival sponsorship and school kits." },
  { title: "Contact", href: "/contact", kind: "Page", text: "Address in Ambattur, phone numbers, admissions, donations desk and visit guidance." },
  { title: "Newsletters", href: "/newsletters", kind: "Page", text: "Monthly letter archive and subscription." },
  { title: "Admissions to the Home", href: "/contact", kind: "Service", text: "Call K. Narayanan on 98410 01925 to discuss admission to the free home for senior citizens." },
  { title: "Medical care", href: "/initiatives/medical-care", kind: "Service", text: "Free consultations, free medicines and follow-up at the Medical Care Centre." },
  { title: "Pain & Palliative Care Centre", href: "/initiatives/comfort-care", kind: "Service", text: "Pain management, comfort and family support; a 50+ bedded centre opening in 2027." },
];

const entries: Entry[] = [
  ...pages,
  ...initiatives.map((i) => ({ title: i.name, href: `/initiatives/${i.slug}`, kind: "Initiative", text: `${i.short} ${i.intro.join(" ")} ${i.kicker}` })),
  ...initiatives.flatMap((i) =>
    i.programs.map((p) => ({ title: `${p.name} — ${i.cardName}`, href: `/initiatives/${i.slug}/${p.slug}`, kind: "Programme", text: `${p.summary} ${p.highlights.join(" ")}` })),
  ),
  ...stories.map((s) => ({ title: s.title, href: `/stories/${s.slug}`, kind: "Story", text: `${s.dek} ${s.category} ${s.body.join(" ")}` })),
  ...news.map((n) => ({ title: n.title, href: `/news/${n.slug}`, kind: "News", text: `${n.excerpt} ${n.category} ${n.body.join(" ")}` })),
];

function score(entry: Entry, tokens: string[]) {
  const hay = `${entry.title} ${entry.text} ${entry.kind}`.toLowerCase();
  let total = 0;
  for (const t of tokens) {
    if (!hay.includes(t)) return 0;
    total += 1;
    if (entry.title.toLowerCase().includes(t)) total += 3;
  }
  return total;
}

const popular = ["donate", "senior citizens", "tuition", "medical", "volunteer", "goshala", "special school", "admissions"];

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const tokens = query.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
  const results = tokens.length
    ? entries.map((e) => ({ e, s: score(e, tokens) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s).slice(0, 24)
    : [];

  return (
    <>
      <PageHero
        eyebrow="Search"
        title={query ? <>Results for &ldquo;{query}&rdquo;</> : <>Search Anandam.</>}
        intro={query ? `${results.length} match${results.length === 1 ? "" : "es"} across initiatives, programmes, stories and news.` : "Find an initiative, a programme, a story or a page."}
        breadcrumbs={[{ label: "Search" }]}
        tint="#e5edf7"
        accent="#2b5486"
      >
        <form action="/search" method="get" role="search" className="flex max-w-xl gap-2">
          <label htmlFor="q" className="sr-only">
            Search term
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Try ‘tuition’, ‘admissions’ or ‘goshala’"
            className="h-12 flex-1 rounded-full border border-line bg-white px-5 text-sm text-ink outline-none focus:border-royal focus:ring-2 focus:ring-royal/20"
          />
          <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">
            <Icon name="search" size={16} /> Search
          </button>
        </form>
      </PageHero>

      <div className="shell py-12 lg:py-16">
        {!query && (
          <div className="max-w-2xl">
            <Eyebrow>Try one of these</Eyebrow>
            <div className="mt-3 flex flex-wrap gap-2">
              {popular.map((p) => (
                <Link key={p} href={`/search?q=${encodeURIComponent(p)}`} className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-body hover:border-royal/50">
                  {p}
                </Link>
              ))}
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {[initiatives[0], initiatives[1], initiatives[4], initiatives[5]].map((i) => (
                <Link key={i.slug} href={`/initiatives/${i.slug}`} className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 hover:bg-paper">
                  <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: i.theme.tint, color: i.theme.accent }}>
                    <Icon name={i.icon} size={18} />
                  </span>
                  <span className="text-sm font-semibold text-ink group-hover:text-royal">{i.cardName}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {query && results.length === 0 && (
          <div className="rounded-[16px] border border-dashed border-line bg-surface p-10 text-center">
            <h2 className="text-lg font-semibold text-ink">Nothing matched &ldquo;{query}&rdquo;.</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-body">
              Try a single word — a programme, a place or a need. Or call the office on 044-26860099 and ask a person.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {popular.slice(0, 4).map((p) => (
                <Link key={p} href={`/search?q=${encodeURIComponent(p)}`} className="rounded-full border border-line px-4 py-2 text-sm hover:bg-paper">
                  {p}
                </Link>
              ))}
            </div>
          </div>
        )}

        {results.length > 0 && (
          <ul className="divide-y divide-line rounded-[16px] border border-line bg-surface">
            {results.map(({ e }) => (
              <li key={e.href + e.title}>
                <Link href={e.href} className="group flex items-start gap-4 p-5 hover:bg-paper">
                  <span className="mt-0.5 rounded-full bg-paper px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-muted">
                    {e.kind}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink group-hover:text-royal">{e.title}</span>
                    <span className="mt-0.5 line-clamp-2 block text-sm leading-relaxed text-body">
                      {e.text.slice(0, 180)}…
                    </span>
                  </span>
                  <Icon name="arrow" size={16} className="ml-auto mt-1 shrink-0 text-muted transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-line pt-6">
          <ArrowLink href="/initiatives">Browse all seven initiatives</ArrowLink>
          <ArrowLink href="/contact">Ask a person instead</ArrowLink>
        </div>
      </div>
    </>
  );
}
