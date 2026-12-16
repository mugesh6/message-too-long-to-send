import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/site/Icon";
import { ArrowLink, Breadcrumbs, CtaBand, Eyebrow } from "@/components/site/Bits";
import { news } from "@/content/stories";
import { NewsletterForm } from "@/components/site/Forms";

type Params = { slug: string };

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) return { title: "Update not found" };
  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: `/news/${item.slug}` },
    openGraph: { title: item.title, description: item.excerpt, images: [{ url: item.image }] },
  };
}

export default async function NewsItemPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) notFound();
  const more = news.filter((n) => n.slug !== item.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="border-b border-line bg-surface">
          <div className="shell max-w-4xl py-10 lg:py-14">
            <Breadcrumbs items={[{ href: "/news", label: "News" }, { label: item.title }]} />
            <p className="mt-8 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">
              {item.category}
              <span className="h-1 w-1 rounded-full bg-muted" />
              <span className="text-muted">
                {new Date(item.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              </span>
            </p>
            <h1 className="display mt-4 text-[clamp(2rem,1.25rem+2.8vw,3.4rem)]">{item.title}</h1>
            <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-body">{item.excerpt}</p>
          </div>
        </header>

        <div className="shell max-w-4xl py-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.imageAlt}
            width={1000}
            height={600}
            className="aspect-[16/9] w-full rounded-[16px] object-cover"
          />
          <p className="mt-2 text-xs text-muted">Illustrative photograph.</p>

          <div className="prose-anandam mt-8 max-w-[68ch]">
            {item.body.map((p, i) => (
              <p key={i} className={i === 0 ? "text-[1.08rem] leading-relaxed text-ink" : "text-[1.02rem] leading-relaxed"}>
                {p}
              </p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 rounded-[16px] border border-line bg-surface p-5">
            <p className="flex-1 text-sm text-body">
              <strong className="text-ink">Want to help with this?</strong> The office can tell you exactly what is
              short this week.
            </p>
            <Link href="/donate" className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink">
              Donate <Icon name="heart" size={15} />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink">
              Contact
            </Link>
          </div>
        </div>
      </article>

      <section className="bg-surface py-14">
        <div className="shell grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Eyebrow>More updates</Eyebrow>
            <div className="mt-5 space-y-3">
              {more.map((n) => (
                <Link key={n.slug} href={`/news/${n.slug}`} className="group flex items-start gap-4 rounded-xl border border-line bg-paper p-4 hover:bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={n.image} alt="" width={96} height={96} loading="lazy" className="h-16 w-16 shrink-0 rounded-lg object-cover" />
                  <span>
                    <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-gold-deep">{n.category}</span>
                    <span className="mt-0.5 block text-sm font-semibold leading-snug text-ink group-hover:text-royal">{n.title}</span>
                  </span>
                </Link>
              ))}
            </div>
            <ArrowLink href="/news" className="mt-5">
              All news
            </ArrowLink>
          </div>
          <div className="rounded-[16px] bg-ink p-6 text-white">
            <h2 className="text-lg font-semibold">Get the monthly letter</h2>
            <p className="mt-1 text-sm text-white/65">Programme updates and honest numbers, once a month.</p>
            <div className="mt-4">
              <NewsletterForm compact />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
