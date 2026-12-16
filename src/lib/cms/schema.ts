export type FieldType =
  | "text"
  | "textarea"
  | "lines"
  | "number"
  | "date"
  | "url"
  | "image"
  | "pdf"
  | "select"
  | "list"
  | "object";

export type Field = {
  key: string;
  label: string;
  type: FieldType;
  help?: string;
  options?: { value: string; label: string }[];
  required?: boolean;
  rows?: number;
  /** list: the shape of one item */
  fields?: Field[];
  /** list: how one item is titled in the editor */
  itemLabel?: string;
};

export type CollectionSchema = {
  name: string;
  title: string;
  description: string;
  previewPath: string;
  /** "list" stores an array, "object" stores one record. */
  kind: "list" | "object";
  singular: string;
  fields: Field[];
  /** An empty list is a valid value; other collections fall back to code. */
  allowEmpty?: boolean;
};

export const schemas: Record<string, CollectionSchema> = {
  site: {
    name: "site",
    title: "Logo, contact and social links",
    description: "The name, logo, phone numbers, email and social links used in the header, footer and contact page.",
    previewPath: "/contact",
    kind: "object",
    singular: "site detail",
    fields: [
      { key: "name", label: "Trust name", type: "text", required: true },
      { key: "tagline", label: "Tagline", type: "text" },
      { key: "logo", label: "Logo image", type: "image", help: "A PNG with a transparent background works best." },
      { key: "email", label: "Email address", type: "text", required: true },
      { key: "emailAlt", label: "Second email address", type: "text" },
      { key: "landline", label: "Landline", type: "text" },
      { key: "landlineHours", label: "Office hours", type: "text" },
      { key: "whatsapp", label: "WhatsApp number (country code, no +)", type: "text" },
      {
        key: "address",
        label: "Address",
        type: "object",
        fields: [
          { key: "line1", label: "Line 1", type: "text" },
          { key: "line2", label: "Line 2", type: "text" },
          { key: "city", label: "City", type: "text" },
          { key: "pincode", label: "PIN code", type: "text" },
          { key: "state", label: "State", type: "text" },
          { key: "country", label: "Country", type: "text" },
        ],
      },
      {
        key: "socials",
        label: "Social media links",
        type: "list",
        itemLabel: "link",
        fields: [
          { key: "label", label: "Name", type: "text", required: true },
          { key: "href", label: "Link", type: "url" },
        ],
      },
      {
        key: "contacts",
        label: "Office contacts",
        type: "object",
        fields: [
          {
            key: "donations",
            label: "Donations",
            type: "list",
            itemLabel: "person",
            fields: [
              { key: "name", label: "Name", type: "text" },
              { key: "phone", label: "Phone", type: "text" },
            ],
          },
          {
            key: "admissions",
            label: "Admissions",
            type: "list",
            itemLabel: "person",
            fields: [
              { key: "name", label: "Name", type: "text" },
              { key: "phone", label: "Phone", type: "text" },
            ],
          },
          {
            key: "corporate",
            label: "Corporate and CSR",
            type: "list",
            itemLabel: "person",
            fields: [
              { key: "name", label: "Name", type: "text" },
              { key: "phone", label: "Phone", type: "text" },
            ],
          },
        ],
      },
    ],
  },
  hero: {
    name: "hero",
    title: "Homepage banner",
    description: "The rotating banner at the top of the home page. Each slide has its own photo, headline and link.",
    previewPath: "/",
    kind: "list",
    singular: "slide",
    fields: [
      { key: "image", label: "Photo", type: "image", required: true },
      { key: "alt", label: "Photo description", type: "text", help: "Read aloud by screen readers." },
      { key: "kicker", label: "Small line above the headline", type: "text" },
      { key: "title", label: "Headline", type: "text", required: true },
      { key: "accentWord", label: "Highlighted words", type: "text" },
      { key: "body", label: "Paragraph", type: "textarea", rows: 3 },
      { key: "href", label: "Button link", type: "url" },
      { key: "cta", label: "Button text", type: "text" },
    ],
  },
  stats: {
    name: "stats",
    title: "Beneficiary numbers and impact",
    description: "The counted figures shown on the home page and the impact page.",
    previewPath: "/impact",
    kind: "list",
    singular: "figure",
    fields: [
      { key: "value", label: "Number", type: "number", required: true },
      { key: "suffix", label: "Suffix (+, etc.)", type: "text" },
      { key: "label", label: "What it counts", type: "text", required: true },
      { key: "note", label: "Note", type: "text" },
    ],
  },
  trustees: {
    name: "trustees",
    title: "Trustees",
    description: "The people shown on the Our Team page.",
    previewPath: "/team",
    kind: "list",
    singular: "trustee",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "role", label: "Role", type: "text" },
      { key: "bio", label: "Short biography", type: "textarea", rows: 3 },
    ],
  },
  initiatives: {
    name: "initiatives",
    title: "Initiatives",
    description: "The seven initiatives of the Trust. Each has its page photo, introduction, facts and programme cards.",
    previewPath: "/initiatives",
    kind: "list",
    singular: "initiative",
    fields: [
      { key: "name", label: "Full name", type: "text", required: true },
      { key: "cardName", label: "Short name (cards)", type: "text" },
      { key: "short", label: "One-line summary", type: "textarea", rows: 2 },
      { key: "kicker", label: "Small line above the name", type: "text" },
      { key: "year", label: "Year started", type: "text" },
      { key: "image", label: "Page photo", type: "image" },
      { key: "imageAlt", label: "Photo description", type: "text" },
      {
        key: "partnerLogos",
        label: "Partner logos (shown left and right under the banner)",
        type: "list",
        itemLabel: "logo",
        help: "Add two: the initiative's own logo first, then its funding partner.",
        fields: [
          { key: "src", label: "Logo", type: "image" },
          { key: "alt", label: "Logo name", type: "text" },
        ],
      },
      { key: "intro", label: "Introduction paragraphs", type: "lines", rows: 6, help: "One paragraph per line." },
      {
        key: "facts",
        label: "Key facts",
        type: "list",
        itemLabel: "fact",
        fields: [
          { key: "label", label: "Label", type: "text" },
          { key: "value", label: "Value", type: "text" },
        ],
      },
      {
        key: "services",
        label: "What we provide",
        type: "list",
        itemLabel: "service",
        fields: [
          { key: "title", label: "Title", type: "text" },
          { key: "text", label: "Description", type: "textarea", rows: 2 },
        ],
      },
      {
        key: "programs",
        label: "Programmes",
        type: "list",
        itemLabel: "programme",
        fields: [
          { key: "name", label: "Name", type: "text" },
          { key: "summary", label: "Summary", type: "textarea", rows: 2 },
          { key: "paragraphs", label: "Paragraphs", type: "lines", rows: 8, help: "One paragraph per line." },
          { key: "highlights", label: "Highlights", type: "lines", rows: 4, help: "One highlight per line." },
          { key: "image", label: "Photo", type: "image" },
          { key: "imageAlt", label: "Photo description", type: "text" },
        ],
      },
      {
        key: "quote",
        label: "Quote",
        type: "object",
        fields: [
          { key: "text", label: "Quote", type: "textarea", rows: 2 },
          { key: "by", label: "Said by", type: "text" },
          { key: "role", label: "Their role", type: "text" },
        ],
      },
    ],
  },
  gallery: {
    name: "gallery",
    title: "Photo and video gallery",
    description: "The photographs and films on the gallery page and the home page strip.",
    previewPath: "/gallery",
    kind: "list",
    singular: "item",
    allowEmpty: true,
    fields: [
      { key: "src", label: "Photo", type: "image", required: true },
      { key: "alt", label: "Photo description", type: "text" },
      { key: "caption", label: "Caption", type: "text" },
      {
        key: "category",
        label: "Category",
        type: "select",
        options: [
          { value: "Home", label: "Home" },
          { value: "Education", label: "Education" },
          { value: "Health", label: "Health" },
          { value: "Women", label: "Women" },
          { value: "Goshala", label: "Goshala" },
          { value: "Campus", label: "Campus" },
        ],
      },
      {
        key: "span",
        label: "Tile size",
        type: "select",
        options: [
          { value: "", label: "Normal" },
          { value: "wide", label: "Wide" },
          { value: "tall", label: "Tall" },
        ],
      },
      { key: "video", label: "Video link (optional)", type: "url" },
    ],
  },
  news: {
    name: "news",
    title: "News, announcements and events",
    description: "Stories shown on the news pages and the home page.",
    previewPath: "/news",
    kind: "list",
    singular: "story",
    allowEmpty: true,
    fields: [
      { key: "title", label: "Headline", type: "text", required: true },
      { key: "date", label: "Date", type: "date" },
      {
        key: "category",
        label: "Category",
        type: "select",
        options: [
          { value: "Programmes", label: "Programmes" },
          { value: "Fundraising", label: "Fundraising" },
          { value: "Events", label: "Events" },
          { value: "Reports", label: "Reports" },
        ],
      },
      { key: "excerpt", label: "Short summary", type: "textarea", rows: 2 },
      { key: "body", label: "Story", type: "lines", rows: 8, help: "One paragraph per line." },
      { key: "image", label: "Photo", type: "image" },
      { key: "imageAlt", label: "Photo description", type: "text" },
    ],
  },
  newsletters: {
    name: "newsletters",
    title: "Newsletters",
    description: "Each edition, with the Google Drive link visitors use to read it.",
    previewPath: "/newsletters",
    kind: "list",
    singular: "edition",
    allowEmpty: true,
    fields: [
      { key: "period", label: "Publication period", type: "text", required: true, help: "For example: September – November 2026." },
      { key: "summary", label: "Summary", type: "textarea", rows: 3 },
      { key: "url", label: "Google Drive link", type: "url", help: "Opens in a new tab when a visitor chooses Read the Newsletter." },
      { key: "sortDate", label: "Order date", type: "date", help: "Used only to sort the archive, newest first. Use the period's first day." },
    ],
  },
  mission: {
    name: "mission",
    title: "Vision, mission and values",
    description: "The Why we exist section on the home page: the heading, the three cards and the five values beneath them.",
    previewPath: "/#why-we-exist",
    kind: "object",
    singular: "mission statement",
    fields: [
      { key: "eyebrow", label: "Small line above the heading", type: "text" },
      { key: "title", label: "Heading", type: "text", required: true },
      { key: "titleAccent", label: "Highlighted word in the heading", type: "text", help: "Shown in the royal blue. Leave empty for no highlight." },
      { key: "intro", label: "Introductory paragraph", type: "textarea", rows: 4 },
      {
        key: "cards",
        label: "The three cards",
        type: "list",
        itemLabel: "card",
        fields: [
          { key: "title", label: "Card title", type: "text", required: true },
          { key: "text", label: "Card text", type: "textarea", rows: 4 },
        ],
      },
      {
        key: "values",
        label: "The values",
        type: "list",
        itemLabel: "value",
        fields: [
          { key: "title", label: "Value", type: "text", required: true },
          { key: "text", label: "One line about it", type: "text" },
        ],
      },
    ],
  },
  timeline: {
    name: "timeline",
    title: "Roadmap years",
    description: "The dated milestones on the home page and the About page. A future year such as 2027 is written here too.",
    previewPath: "/about",
    kind: "list",
    singular: "milestone",
    fields: [
      { key: "year", label: "Year", type: "text", required: true, help: "For a year still ahead, write it as planned, for example 2027." },
      { key: "title", label: "What happened", type: "text", required: true },
      { key: "text", label: "Description", type: "textarea", rows: 3 },
    ],
  },
  donations: {
    name: "donations",
    title: "Donation categories and amounts",
    description: "The six giving areas on the donate page. Change the wording and the amounts; the reference of a scheme is kept so old receipts still match.",
    previewPath: "/donate",
    kind: "list",
    singular: "giving area",
    fields: [
      { key: "slug", label: "Reference (leave unchanged)", type: "text", help: "Fixed code for this area. Editing it stops collected donations matching the page." },
      { key: "name", label: "Full name", type: "text", required: true },
      { key: "deskName", label: "Name written on the receipt", type: "text", required: true },
      { key: "short", label: "Short label", type: "text" },
      { key: "intro", label: "Description on the donate page", type: "textarea", rows: 3 },
      {
        key: "schemes",
        label: "Amounts a donor can choose",
        type: "list",
        itemLabel: "amount",
        fields: [
          { key: "id", label: "Reference (leave unchanged)", type: "text" },
          { key: "title", label: "What the gift funds", type: "text", required: true },
          { key: "amount", label: "Amount in rupees", type: "number", help: "Write 0 to let the donor choose any amount." },
          { key: "detail", label: "One line of detail", type: "text" },
          {
            key: "repeat",
            label: "Can be given monthly",
            type: "select",
            options: [
              { value: "no", label: "No" },
              { value: "yes", label: "Yes" },
            ],
          },
        ],
      },
    ],
  },
};

export function schemaFor(name: string): CollectionSchema | null {
  return schemas[name] ?? null;
}
