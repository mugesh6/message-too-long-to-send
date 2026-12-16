// Donation scheme table. Titles and amounts follow the Trust's published
// "Donate" list (anandamoldagehome.org/donate-cc), so the website and the
// office quote the same figures. A null amount means the donor names it.

export type DonationScheme = {
  id: string;
  title: string;
  amount: number | null;
  detail: string;
  repeatable?: boolean;
};

export type DonationCause = {
  slug: string;
  name: string;
  deskName: string;
  icon: "home" | "book" | "heart" | "users" | "scissors" | "cow" | "leaf";
  theme: { tint: string; accent: string; deep: string };
  blurb: string;
  schemes: DonationScheme[];
};

export const donationCauses: DonationCause[] = [
  {
    slug: "senior-citizens-home",
    name: "Anandam Home",
    deskName: "Home for senior citizens",
    icon: "home",
    theme: { tint: "#e5f2ff", accent: "#254a91", deep: "#142b49" },
    blurb: "Food, care, medicines and a room of their own for residents at Anna Street, Ambattur.",
    schemes: [
      {
        id: "home-adopt",
        title: "Adopt a grandparent for a month",
        amount: 3000,
        detail: "A month of meals, laundry, toiletries and daily care for one resident.",
        repeatable: true,
      },
      {
        id: "home-food-once",
        title: "One-time food expenses",
        amount: 5000,
        detail: "A single gift towards the kitchen — rice, dal, oil and vegetables.",
      },
      {
        id: "home-food-day",
        title: "Food for the whole Home, one day",
        amount: 10000,
        detail: "Three meals cooked and served to every resident for a day.",
      },
      {
        id: "home-medical-year",
        title: "A resident's medical care for a year",
        amount: 12000,
        detail: "Doctor visits, monthly medicines and investigations through the year.",
      },
      {
        id: "home-corpus",
        title: "Corpus fund — one day of care, every year",
        amount: 100000,
        detail: "Held as corpus so that the interest funds one day of the Home each year.",
      },
      {
        id: "home-other",
        title: "Some other amount",
        amount: null,
        detail: "Name your own gift. The office will confirm how it is used.",
      },
    ],
  },
  {
    slug: "education",
    name: "Education",
    deskName: "Educational assistance",
    icon: "book",
    theme: { tint: "#fff0e5", accent: "#b04f16", deep: "#7a3210" },
    blurb: "School and college fees, uniforms, books, snacks and evening tuition for children.",
    schemes: [
      {
        id: "edu-uniform",
        title: "Uniform for one student, one year",
        amount: 500,
        detail: "Two sets of uniform stitched for a school-going child.",
      },
      {
        id: "edu-diwali",
        title: "A Diwali dress for one student",
        amount: 1000,
        detail: "New clothes for the festival, chosen and given by the tuition centre.",
      },
      {
        id: "edu-snacks",
        title: "Evening snacks for the class, one day",
        amount: 3000,
        detail: "A hot snack for every child at the evening tuition centre.",
      },
      {
        id: "edu-year",
        title: "Education expenses for one student, one year",
        amount: 12000,
        detail: "Fees, books, stationery and transport for a full academic year.",
      },
      {
        id: "edu-college",
        title: "A student's college year",
        amount: 25000,
        detail: "Higher education fees for one school-leaver, paid to the institution.",
      },
      {
        id: "edu-corpus",
        title: "Scholarship corpus — one student, every year",
        amount: 100000,
        detail: "Invested so the interest carries one student's schooling each year.",
      },
      {
        id: "edu-other",
        title: "Some other amount",
        amount: null,
        detail: "Name your own gift. The office will confirm how it is used.",
      },
    ],
  },
  {
    slug: "medical-care",
    name: "Medical care",
    deskName: "Medical care centre",
    icon: "heart",
    theme: { tint: "#e6f5ec", accent: "#1f6b4a", deep: "#123f2c" },
    blurb: "Free consultation, medicines and neighbourhood camps for people who cannot pay.",
    schemes: [
      {
        id: "med-ten-patients",
        title: "Ten patients for a day",
        amount: 1000,
        detail: "Consultation and a week of medicines for ten people at the centre.",
      },
      {
        id: "med-half-day",
        title: "Run the medical centre for half a day",
        amount: 5000,
        detail: "Doctor time and pharmacy stock for a morning or an afternoon clinic.",
      },
      {
        id: "med-full-day",
        title: "Run the medical centre for a full day",
        amount: 10000,
        detail: "A whole clinic day: doctor, nurse, medicines and follow-up calls.",
      },
      {
        id: "med-camp",
        title: "One medical camp",
        amount: 30000,
        detail: "A camp in a neighbourhood — doctors, screening, medicines and referral.",
      },
      {
        id: "med-corpus",
        title: "Medical corpus — one day of care, every year",
        amount: 100000,
        detail: "Corpus held so the interest funds a clinic day every year.",
      },
      {
        id: "med-other",
        title: "Some other amount",
        amount: null,
        detail: "Name your own gift. The office will confirm how it is used.",
      },
    ],
  },
  {
    slug: "special-school",
    name: "Special school",
    deskName: "Special school",
    icon: "users",
    theme: { tint: "#ede5fa", accent: "#5b3a99", deep: "#37215f" },
    blurb: "Classroom learning, speech and occupational therapy for children with special needs.",
    schemes: [
      {
        id: "special-year",
        title: "A student with special needs, one year",
        amount: 20000,
        detail: "A year of school, therapy sessions, materials and family counselling.",
      },
      {
        id: "special-other",
        title: "Some other amount",
        amount: null,
        detail: "Name your own gift. The office will confirm how it is used.",
      },
    ],
  },
  {
    slug: "women-empowerment",
    name: "Women's skills",
    deskName: "Women's empowerment",
    icon: "scissors",
    theme: { tint: "#fde9d8", accent: "#a8471b", deep: "#6d2a0d" },
    blurb: "Tailoring, aari work, bakery and hygiene training that turns a skill into an income.",
    schemes: [
      {
        id: "women-other",
        title: "Give any amount",
        amount: null,
        detail: "Materials, machines or a trainee's stipend for the vocational centre.",
      },
    ],
  },
  {
    slug: "hari-goshala",
    name: "Hari Goshala",
    deskName: "Hari Goshala",
    icon: "cow",
    theme: { tint: "#e8f4e4", accent: "#3f6b26", deep: "#26420f" },
    blurb: "Fodder, veterinary care and shelter for the cows, calves and rescued cattle in our care.",
    schemes: [
      {
        id: "cow-medical",
        title: "Medical care for a cow and calf, one year",
        amount: 2000,
        detail: "Vaccination, deworming and vet visits for a year.",
      },
      {
        id: "cow-month",
        title: "Maintenance of a cow and calf, one month",
        amount: 5000,
        detail: "Green fodder, hay, water and shed upkeep for one month.",
        repeatable: true,
      },
      {
        id: "godhanam",
        title: "Godhanam — gift a cow with her calf",
        amount: 100000,
        detail: "A cow and calf given into the Goshala's care in your name.",
      },
      {
        id: "goshala-month",
        title: "Running the Goshala for a month",
        amount: 300000,
        detail: "The herd's fodder, staff, power, water and veterinary cover for a month.",
      },
      {
        id: "cow-other",
        title: "Some other amount",
        amount: null,
        detail: "Name your own gift. The office will confirm how it is used.",
      },
    ],
  },
  {
    slug: "comfort-care",
    name: "Comfort care",
    deskName: "Pain & palliative care",
    icon: "leaf",
    theme: { tint: "#e5edf7", accent: "#2b5486", deep: "#17324f" },
    blurb: "The fund for the pain and palliative care centre now in planning at Ambattur.",
    schemes: [
      {
        id: "comfort-other",
        title: "Give any amount",
        amount: null,
        detail: "Building fund, equipment or home-care kits for the palliative centre.",
      },
    ],
  },
];

export const MIN_DONATION = 100;
export const MAX_DONATION = 1_000_000;

export function findCause(slug: string) {
  return donationCauses.find((c) => c.slug === slug);
}

export function findScheme(causeSlug: string, schemeId: string) {
  return findCause(causeSlug)?.schemes.find((s) => s.id === schemeId);
}

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
