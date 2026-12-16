import { ORG, stats, timeline, trustees } from "@/content/site";
import { initiatives } from "@/content/initiatives";
import { gallery, news, newsletters } from "@/content/stories";
import { heroSlides } from "@/content/hero";
import { donationCauses } from "@/content/donation";
import type {
  DonationCauseEntry,
  MissionContent,
  TimelineEntry,
} from "./types";
import type {
  GalleryEntry,
  InitiativeEntry,
  NewsEntry,
  NewsletterEntry,
  SiteConfig,
  StatItem,
  TrusteeItem,
} from "./types";

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export const defaultSite: SiteConfig = {
  name: ORG.name,
  tagline: ORG.tagline,
  logo: "/brand/anandam-logo.png",
  email: ORG.email,
  emailAlt: ORG.emailAlt,
  landline: ORG.landline,
  landlineHours: ORG.landlineHours,
  whatsapp: ORG.whatsapp,
  socials: [
    { label: "Instagram", href: "/contact#connect" },
    { label: "YouTube", href: "/contact#connect" },
    { label: "Facebook", href: "/contact#connect" },
    { label: "LinkedIn", href: "/contact#connect" },
  ],
  mapQuery: ORG.mapQuery,
  address: clone(ORG.address),
  contacts: {
    donations: ORG.contacts.donations.map((entry) => ({ ...entry })),
    admissions: ORG.contacts.admissions.map((entry) => ({ ...entry })),
    corporate: ORG.contacts.corporate.map((entry) => ({ ...entry })),
  },
};

export const defaultHero = clone(heroSlides);
export const defaultStats: StatItem[] = stats.map((entry) => ({
  value: entry.value,
  suffix: entry.suffix,
  label: entry.label,
  note: entry.note,
  ...("format" in entry && entry.format === "compact" ? { format: "compact" as const } : {}),
}));
export const defaultTrustees: TrusteeItem[] = clone(trustees);

export const defaultGallery: GalleryEntry[] = clone(gallery).map((item) => ({ ...item }));

export const defaultNews: NewsEntry[] = clone(news).map((item) => ({ ...item }));

export const defaultNewsletters: NewsletterEntry[] = clone(newsletters).map((item) => ({ ...item }));

export const defaultInitiatives: InitiativeEntry[] = initiatives.map((initiative) => ({
  slug: initiative.slug,
  name: initiative.name,
  cardName: initiative.cardName,
  short: initiative.short,
  kicker: initiative.kicker,
  year: initiative.year,
  image: initiative.image,
  imageAlt: initiative.imageAlt,
  intro: [...initiative.intro],
  facts: initiative.facts.map((fact) => ({ ...fact })),
  services: initiative.services.map((service) => ({ ...service })),
  programs: initiative.programs.map((program) => ({
    slug: program.slug,
    name: program.name,
    summary: program.summary,
    paragraphs: [...program.paragraphs],
    highlights: [...program.highlights],
    image: program.image,
    imageAlt: program.imageAlt,
  })),
  quote: initiative.quote ? { ...initiative.quote } : null,
}));

export const defaultMission: MissionContent = {
  eyebrow: "Why we exist",
  title: "Compassion that has a",
  titleAccent: "schedule",
  intro:
    "Good intentions are easy. Running a kitchen for 330 meals a day, a clinic that never charges, and a school for children nobody else would teach — that takes systems. These are ours.",
  cards: [
    {
      title: "Our mission",
      text: "To give a home, an education, healthcare and dignity to people in Chennai who cannot buy any of them — and to keep doing it for as long as they need us.",
    },
    {
      title: "Our vision",
      text: "A city where age, disability and poverty do not decide whether someone is cared for. One campus where seven kinds of need are met without a queue or a fee.",
    },
    {
      title: "Our promise",
      text: "No paid beds, no branches, no agents collecting on our behalf. Every rupee receipted. Every resident's file kept, every time, by name.",
    },
  ],
  values: [
    { title: "Compassion", text: "We start with the person, not the programme." },
    { title: "Dignity", text: "A room with a name on the door. A choice about lunch." },
    { title: "Service", text: "The work is unglamorous and it happens daily." },
    { title: "Integrity", text: "Receipts, records and no shortcuts with money." },
    { title: "Belonging", text: "Nobody here is a case number." },
  ],
};

export const defaultTimeline: TimelineEntry[] = timeline.map((entry) => ({ ...entry }));

export const defaultDonations: DonationCauseEntry[] = donationCauses.map((cause) => ({
  slug: cause.slug,
  name: cause.name,
  deskName: cause.deskName,
  short: cause.blurb,
  intro: cause.blurb,
  schemes: cause.schemes.map((scheme) => ({
    id: scheme.id,
    title: scheme.title,
    amount: scheme.amount ?? 0,
    detail: scheme.detail,
    repeat: scheme.repeatable ? "yes" : "no",
  })),
}));
