import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/site/Icon";
import { ArrowLink, Breadcrumbs, CtaBand, Eyebrow } from "@/components/site/Bits";
import { getInitiative, initiatives } from "@/content/initiatives";
import { stories } from "@/content/stories";

type Params = { slug: string };

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) return { title: "Story not found" };
  return {
    title: story.title,
    description: story.dek,
    alternates: { canonical: `/stories/${story.slug}` },
    openGraph: { title: story.title, description: story.dek, type: "article", images: [{ url: story.image }] },
  };
}

export default async function StoryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) notFound();
  const ini = getInitiative(story.initiativeSlug);
  const more = stories.filter((s) => s.slug !== story.slug).slice(0, 3);
  const [first, ...body] = story.body;

  return (
    <>
      <article>
        <header className="border-b border-line bg-surface">
          <div className="shell py-10 lg:py-14">
            <Breadcrumbs items={[{ href: "/stories", label: "Stories" }, { label: story.title }]} />
            <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <Eyebrow>{story.category}</Eyebrow>
                <h1 className="display mt-4 text-[clamp(2rem,1.3rem+3vw,3.6rem)]">{story.title}</h1>
                <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-body">{story.dek}</p>
                <p className="mt-5 text-xs uppercase tracking-[0.14em] text-muted">
                  {new Date(story.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} ·{" "}
                  {story.readMinutes} min read
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={story.image}
                alt={story.imageAlt}
                width={900}
                height={640}
                className="aspect-[4/3] w-full rounded-[16px] object-cover shadow-soft"
              />
            </div>
          </div>
        </header>

        <div className="shell grid gap-12 py-14 lg:grid-cols-[1fr_280px]">
          <div className="prose-anandam max-w-[70ch]">
            <p className="text-[1.16rem] leading-relaxed text-ink">{first}</p>
            {body.slice(0, 3).map((p, i) => (
              <p key={i} className="text-[1.02rem] leading-relaxed">
                {p}
              </p>
            ))}
            <blockquote>{story.pullQuote}</blockquote>
            {body.slice(3).map((p, i) => (
              <p key={i} className="text-[1.02rem] leading-relaxed">
                {p}
              </p>
            ))}
            <p className="mt-8 rounded-2xl border border-line bg-surface p-4 text-xs leading-relaxed text-muted">
              Names and identifying details have been withheld or generalised at the Trust&rsquo;s request, in line with
              its privacy policy for residents, students and beneficiaries.
            </p>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            {ini && (
              <div className="rounded-[16px] border border-line bg-surface p-5" style={{ borderTop: `4px solid ${ini.theme.accent}` }}>
                <p className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-muted">Related initiative</p>
                <h2 className="mt-2 font-semibold text-ink">{ini.name}</h2>
                <p className="mt-1 text-xs leading-relaxed text-body">{ini.short}</p>
                <ArrowLink href={`/initiatives/${ini.slug}`} className="mt-3">
                  Explore
                </ArrowLink>
              </div>
            )}
            <div className="rounded-[16px] border border-line bg-paper p-5">
              <p className="text-sm font-semibold text-ink">Share this story</p>
              <div className="mt-3 flex gap-2">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${story.title} — Anandam Trust`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink hover:border-royal hover:text-royal"
                  aria-label="Share on WhatsApp"
                >
                  <Icon name="whatsapp" size={18} />
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(story.title)}&body=${encodeURIComponent(story.dek)}`}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink hover:border-royal hover:text-royal"
                  aria-label="Share by email"
                >
                  <Icon name="mail" size={18} />
                </a>
                <Link
                  href="/newsletters"
                  className="flex flex-1 items-center justify-center rounded-full border border-line px-3 text-xs font-semibold text-ink hover:border-royal hover:text-royal"
                >
                  Monthly letter
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <section className="bg-surface py-14">
        <div className="shell">
          <Eyebrow>More stories</Eyebrow>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {more.map((s) => (
              <Link key={s.slug} href={`/stories/${s.slug}`} className="group rounded-[16px] border border-line bg-paper p-5 transition-colors hover:bg-white">
                <span className="text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-gold-deep">{s.category}</span>
                <h3 className="mt-1.5 font-semibold text-ink group-hover:text-royal">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{s.dek}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted">
            {initiatives.length} programmes · <Link className="underline" href="/initiatives">see all initiatives</Link>
          </p>
        </div>
      </section>

      <CtaBand title="The next story needs a funder." />
    </>
  );
}
