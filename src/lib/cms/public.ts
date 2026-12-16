import type { Initiative } from "@/content/initiatives";
import { initiatives } from "@/content/initiatives";
import type { DonationCause } from "@/content/donation";
import { donationCauses } from "@/content/donation";
import {
  defaultDonations,
  defaultGallery,
  defaultHero,
  defaultInitiatives,
  defaultMission,
  defaultNews,
  defaultNewsletters,
  defaultSite,
  defaultStats,
  defaultTimeline,
  defaultTrustees,
} from "./defaults";
import { isPreview } from "./preview";
import { readDoc, type CollectionName } from "./store";
import type {
  DonationCauseEntry,
  GalleryEntry,
  InitiativeEntry,
  MissionContent,
  NewsEntry,
  NewsletterEntry,
  SiteConfig,
  StatItem,
  TimelineEntry,
  TrusteeItem,
} from "./types";

/**
 * Published content wins; the code's own defaults are the fallback, so the
 * site looks exactly as before until somebody publishes a change.
 * While a signed-in editor is previewing, the draft is shown instead.
 */
async function resolve<T>(name: CollectionName, fallback: T): Promise<T | null> {
  const doc = await readDoc<T>(name);
  if (await isPreview()) {
    if (doc.draft !== null) return doc.draft;
    return doc.published;
  }
  return doc.published;
}

export async function getSiteConfig(): Promise<SiteConfig> {
  const stored = await resolve<Partial<SiteConfig>>("site", {});
  if (!stored) return defaultSite;
  return {
    ...defaultSite,
    ...stored,
    address: { ...defaultSite.address, ...(stored.address ?? {}) },
    contacts: {
      donations: stored.contacts?.donations?.length ? stored.contacts.donations : defaultSite.contacts.donations,
      admissions: stored.contacts?.admissions?.length ? stored.contacts.admissions : defaultSite.contacts.admissions,
      corporate: stored.contacts?.corporate?.length ? stored.contacts.corporate : defaultSite.contacts.corporate,
    },
    socials: stored.socials?.length ? stored.socials : defaultSite.socials,
  };
}

export async function getHeroSlides() {
  const stored = await resolve("hero", defaultHero);
  return stored && stored.length ? stored : defaultHero;
}

export async function getStats(): Promise<StatItem[]> {
  const stored = await resolve<StatItem[]>("stats", defaultStats);
  return stored && stored.length ? stored : defaultStats;
}

export async function getTrustees(): Promise<TrusteeItem[]> {
  const stored = await resolve<TrusteeItem[]>("trustees", defaultTrustees);
  return stored && stored.length ? stored : defaultTrustees;
}

export async function getGallery(): Promise<GalleryEntry[]> {
  const stored = await resolve<GalleryEntry[]>("gallery", defaultGallery);
  return stored ?? defaultGallery;
}

export async function getNews(): Promise<NewsEntry[]> {
  const stored = await resolve<NewsEntry[]>("news", defaultNews);
  return stored ?? defaultNews;
}

export async function getNewsletters(): Promise<NewsletterEntry[]> {
  const stored = await resolve<NewsletterEntry[]>("newsletters", defaultNewsletters);
  return stored ?? defaultNewsletters;
}

export async function getMission(): Promise<MissionContent> {
  const stored = await resolve<Partial<MissionContent>>("mission", {});
  if (!stored) return defaultMission;
  return {
    eyebrow: stored.eyebrow || defaultMission.eyebrow,
    title: stored.title || defaultMission.title,
    titleAccent: stored.titleAccent ?? defaultMission.titleAccent,
    intro: stored.intro || defaultMission.intro,
    cards: stored.cards?.length ? stored.cards : defaultMission.cards,
    values: stored.values?.length ? stored.values : defaultMission.values,
  };
}

export async function getTimeline(): Promise<TimelineEntry[]> {
  const stored = await resolve<TimelineEntry[]>("timeline", defaultTimeline);
  return stored && stored.length ? stored : defaultTimeline;
}

/**
 * The giving areas on the donate page. Wording and amounts come from the
 * dashboard; icon, tint and ordering stay with the code so the page keeps its
 * design. Scheme references are kept from the code when an editor only rewrites
 * the wording, so recorded donations still match a scheme after an edit.
 */
export async function getDonationCauses(): Promise<DonationCause[]> {
  const stored = await resolve<DonationCauseEntry[]>("donations", defaultDonations);
  const overrides = stored ?? defaultDonations;
  const bySlug = new Map(overrides.map((entry) => [entry.slug, entry]));

  return donationCauses.map((base) => {
    const edit = bySlug.get(base.slug);
    if (!edit) return base;
    const schemes = (edit.schemes ?? [])
      .filter((scheme) => scheme.title?.trim())
      .map((scheme, index) => {
        const known = base.schemes[index];
        return {
          id: scheme.id?.trim() || known?.id || `${base.slug}-${index + 1}`,
          title: scheme.title.trim(),
          amount: Number(scheme.amount) > 0 ? Math.round(Number(scheme.amount)) : null,
          detail: scheme.detail || known?.detail || "",
          repeatable: scheme.repeat === "yes",
        };
      });
    return {
      ...base,
      name: edit.name || base.name,
      deskName: edit.deskName || base.deskName,
      blurb: edit.short || edit.intro || base.blurb,
      schemes: schemes.length ? schemes : base.schemes,
    };
  });
}

export async function getInitiatives(): Promise<Initiative[]> {
  const stored = await resolve<InitiativeEntry[]>("initiatives", defaultInitiatives);
  const overrides = stored ?? defaultInitiatives;
  const bySlug = new Map(overrides.map((entry) => [entry.slug, entry]));

  return initiatives.map((base) => {
    const edit = bySlug.get(base.slug);
    if (!edit) return base;
    const programs = base.programs.map((program) => {
      const draft = edit.programs?.find((entry) => entry.slug === program.slug);
      if (!draft) return program;
      return {
        ...program,
        name: draft.name || program.name,
        summary: draft.summary || program.summary,
        paragraphs: draft.paragraphs?.length ? draft.paragraphs : program.paragraphs,
        highlights: draft.highlights?.length ? draft.highlights : program.highlights,
        image: draft.image || program.image,
        imageAlt: draft.imageAlt || program.imageAlt,
      };
    });
    return {
      ...base,
      name: edit.name || base.name,
      cardName: edit.cardName || base.cardName,
      short: edit.short || base.short,
      kicker: edit.kicker || base.kicker,
      year: edit.year || base.year,
      image: edit.image || base.image,
      imageAlt: edit.imageAlt || base.imageAlt,
      intro: edit.intro?.length ? edit.intro : base.intro,
      facts: edit.facts?.length ? edit.facts : base.facts,
      services: edit.services?.length ? edit.services : base.services,
      programs,
      quote: edit.quote ?? base.quote,
    };
  });
}
