export type SiteConfig = {
  name: string;
  tagline: string;
  logo: string;
  email: string;
  emailAlt: string;
  landline: string;
  landlineHours: string;
  whatsapp: string;
  socials: { label: string; href: string }[];
  mapQuery: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    pincode: string;
    state: string;
    country: string;
  };
  contacts: {
    donations: { name: string; phone: string }[];
    admissions: { name: string; phone: string }[];
    corporate: { name: string; phone: string }[];
  };
};

export type StatItem = {
  value: number;
  suffix: string;
  label: string;
  note: string;
  format?: "compact";
};

export type TrusteeItem = { name: string; role: string; bio: string };

export type GalleryEntry = {
  src: string;
  alt: string;
  caption: string;
  category: "Home" | "Education" | "Health" | "Women" | "Goshala" | "Campus";
  span?: "wide" | "tall";
  video?: string;
};

export type NewsEntry = {
  slug: string;
  title: string;
  date: string;
  category: "Programmes" | "Fundraising" | "Events" | "Reports";
  excerpt: string;
  body: string[];
  image: string;
  imageAlt: string;
};

export type NewsletterEntry = {
  slug: string;
  period: string;
  summary: string;
  url: string;
  sortDate?: string;
  /** Fields from earlier editions, kept so older stored content still renders. */
  issue?: string;
  title?: string;
  date?: string;
  highlights?: string[];
  pdf?: string;
};

export type MissionContent = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  cards: { title: string; text: string }[];
  values: { title: string; text: string }[];
};

export type TimelineEntry = { year: string; title: string; text: string };

export type DonationSchemeEntry = {
  /** Stable reference recorded against each donation; left alone when only the wording changes. */
  id: string;
  title: string;
  /** 0 means the donor chooses the amount. */
  amount: number;
  detail: string;
  /** "yes" when the gift can be given every month. */
  repeat: "yes" | "no";
};

export type DonationCauseEntry = {
  slug: string;
  name: string;
  deskName: string;
  short: string;
  intro: string;
  schemes: DonationSchemeEntry[];
};

export type InitiativeEntry = {
  slug: string;
  name: string;
  cardName: string;
  short: string;
  kicker: string;
  year: string;
  image: string;
  imageAlt: string;
  intro: string[];
  facts: { label: string; value: string }[];
  services: { title: string; text: string }[];
  programs: {
    slug: string;
    name: string;
    summary: string;
    paragraphs: string[];
    highlights: string[];
    image: string;
    imageAlt: string;
  }[];
  quote: { text: string; by: string; role: string } | null;
};
