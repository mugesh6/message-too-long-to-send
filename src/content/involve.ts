export const waysToHelp = [
  {
    slug: "donate",
    name: "Give once or monthly",
    kicker: "Money",
    text: "Fund meals, medicines, school kits or a trainee's materials. Every gift is receipted, and monthly giving is what keeps the kitchen running.",
    href: "/donate",
    accent: "#254a91",
    tint: "#e5f2ff",
    icon: "heart" as const,
  },
  {
    slug: "volunteer",
    name: "Volunteer a skill",
    kicker: "Time",
    text: "Teach maths on a Sunday, sing with the residents, take photographs, fix a machine, or run a mock interview for a Class 12 student.",
    href: "/volunteer",
    accent: "#b8541a",
    tint: "#fff0e5",
    icon: "spark" as const,
  },
  {
    slug: "csr",
    name: "Partner as a company",
    kicker: "CSR",
    text: "Adopt a programme, fund a room, or send a team for a structured volunteering day. 80G receipts and utilisation reports provided.",
    href: "/csr",
    accent: "#1f6b4a",
    tint: "#e6f5ec",
    icon: "hands" as const,
  },
  {
    slug: "celebrate",
    name: "Celebrate with us",
    kicker: "Occasions",
    text: "Mark a birthday, anniversary or remembrance by sponsoring a meal, a festival or a day at the Home. We will send photographs.",
    href: "/celebrate",
    accent: "#5b3a99",
    tint: "#ede5fa",
    icon: "gift" as const,
  },
  {
    slug: "in-kind",
    name: "Give in kind",
    kicker: "Goods",
    text: "Rice, dal, cooking oil, toiletries, stationery, cloth, fodder. Call first so we can tell you what is actually short this week.",
    href: "/contact",
    accent: "#a8471b",
    tint: "#fde9d8",
    icon: "box" as const,
  },
  {
    slug: "spread",
    name: "Spread the word",
    kicker: "Voice",
    text: "Share a story, invite us to your community group, or ask your employer to match your gift. Awareness is the cheapest donation there is.",
    href: "/stories",
    accent: "#2b5486",
    tint: "#e5edf7",
    icon: "megaphone" as const,
  },
];

export const volunteerRoles = [
  {
    title: "Tuition teacher",
    commitment: "2 hours a week",
    where: "Ambattur campus",
    text: "Maths, science or English for Classes 6 to 12. Sunday doubt sessions especially need volunteers.",
    needs: "Degree or final-year student; Tamil or English",
  },
  {
    title: "Weekend companion",
    commitment: "2–3 hours, Saturday",
    where: "The Home",
    text: "Sit with residents, read the paper aloud, play carrom, or bring a guitar if you have one.",
    needs: "No qualification; patience and a police verification",
  },
  {
    title: "Medical volunteer",
    commitment: "One clinic session a month",
    where: "Medical Care Centre",
    text: "Doctors, nurses and pharmacists to support the outpatient clinic and health camps.",
    needs: "Valid registration with the relevant council",
  },
  {
    title: "Goshala helper",
    commitment: "One morning a month",
    where: "Melkondaiyur",
    text: "Feeding, cleaning, grooming and, in the school holidays, helping with group visits.",
    needs: "Physical fitness; tetanus vaccination advised",
  },
  {
    title: "Professional skills",
    commitment: "Project based",
    where: "Remote or campus",
    text: "Accounting, legal, design, photography, web, translation into Tamil, or grant writing.",
    needs: "Portfolio or reference",
  },
];

export const csrTiers = [
  {
    name: "Adopt a programme",
    amount: "From ₹1,00,000 a year",
    text: "Fund one initiative's recurring costs — medicines, tuition or trainee materials — with a named utilisation report each quarter.",
    points: ["Quarterly utilisation report", "80G receipt", "Site visit for your team", "Logo on the programme page with consent"],
  },
  {
    name: "Fund a room",
    amount: "From ₹5,00,000 once",
    text: "A therapy room, a ward, a kitchen upgrade or the palliative care building fund. Naming is discussed with the Trust.",
    points: ["Project brief and milestones", "Signed agreement and receipts", "Completion report with photographs", "Plaque with consent"],
  },
  {
    name: "Team volunteering day",
    amount: "From ₹25,000",
    text: "A structured half-day for 10–30 employees: painting, gardening, packing kits, or a skills workshop for students.",
    points: ["Plan agreed in advance", "Materials and lunch included", "Safeguarding briefing", "Photographs and a short report"],
  },
];

export const donationTiers = [
  { amount: 500, label: "₹500", text: "A school kit, or a day of meals for a resident." },
  { amount: 1500, label: "₹1,500", text: "A month of medicines, or a month of tuition and snacks." },
  { amount: 5000, label: "₹5,000", text: "A month of care for a resident, or a term of school for a child." },
  { amount: 15000, label: "₹15,000", text: "A sewing machine for a graduate, or fodder for a month." },
];

export const donationFaqs = [
  {
    q: "How is my donation used?",
    a: "Gifts are pooled into the programme you choose and spent on that programme's running costs — food, medicines, teaching materials, fodder or staff. The Trust issues a receipt for every gift and shares a utilisation summary on request.",
  },
  {
    q: "Is my donation tax deductible?",
    a: "Anandam Trust is a registered public charitable trust. Donations are eligible for deduction under Section 80G of the Income Tax Act; the Trust provides an 80G receipt with the registration details. Please confirm the current validity of the exemption with the Trust office before relying on it for your return.",
  },
  {
    q: "Can I set up a monthly gift?",
    a: "Yes, and it is the most useful kind of support. Call 94449 53268 and the office will set up a standing instruction or UPI mandate and send a receipt each month.",
  },
  {
    q: "Can I choose what my money funds?",
    a: "Yes. Choose a programme on the donation form. If you have no preference, the Trust directs the gift to the area of greatest need that month.",
  },
  {
    q: "Do you accept foreign donations?",
    a: "Foreign contributions require FCRA registration, which the Trust does not currently hold. Please contact the office before transferring from outside India.",
  },
  {
    q: "Will I get a receipt?",
    a: "Yes. Every gift is receipted by email or post. If you have not received one within a week, call the office on 044-26860099.",
  },
  {
    q: "Which cards and payment methods work online?",
    a: "Card, UPI and netbanking through CCAvenue, the Trust's payment gateway, on an Indian merchant account. Nothing is charged until you confirm on the bank's page, and the Trust never sees your card number. If money leaves your account without a receipt, call the office within 7 days for a refund.",
  },
];

/* ------------------------------------------------------------------
   Many Hands Hub — the contribution board on Get Involved.
   `give` describes what a visitor can offer, `causes` where it can go.
   Every route ends on a page that already exists, so choosing always
   lands somewhere real to act.
------------------------------------------------------------------- */

export type HubGiveId = "money" | "time" | "skill" | "goods" | "occasion" | "voice";

export type HubCauseId =
  | "senior-citizens-home"
  | "education"
  | "medical-care"
  | "special-school"
  | "women-empowerment"
  | "hari-goshala"
  | "comfort-care"
  | "any";

export type HubRoute = {
  id: string;
  title: string;
  detail: string;
  give: HubGiveId[];
  causes: HubCauseId[];
  commitment: string;
  href: string;
  cta: string;
};

export const hubContributions = [
  {
    id: "meal",
    label: "Sponsor a meal",
    meta: "₹500 · a day of meals for one resident",
    icon: "heart" as const,
    href: "/donate",
  },
  {
    id: "skill",
    label: "Volunteer a skill",
    meta: "2 hours a week · tuition, clinic or a workshop",
    icon: "spark" as const,
    href: "/volunteer",
  },
  {
    id: "kit",
    label: "Fund a school kit",
    meta: "₹500 · a uniform for one student, one year",
    icon: "book" as const,
    href: "/donate",
  },
];

export const hubGiveOptions: { id: HubGiveId; label: string; icon: string }[] = [
  { id: "money", label: "Money", icon: "heart" },
  { id: "time", label: "Time", icon: "clock" },
  { id: "skill", label: "A skill", icon: "spark" },
  { id: "goods", label: "Goods", icon: "box" },
  { id: "occasion", label: "An occasion", icon: "gift" },
  { id: "voice", label: "A voice", icon: "megaphone" },
];

export const hubCauseOptions: { id: HubCauseId; label: string; short: string }[] = [
  { id: "any", label: "Anywhere it is needed", short: "Anywhere" },
  { id: "senior-citizens-home", label: "The Home", short: "Home" },
  { id: "education", label: "Education", short: "Education" },
  { id: "medical-care", label: "Medical care", short: "Medical" },
  { id: "special-school", label: "Special School", short: "Special School" },
  { id: "women-empowerment", label: "Women Empowerment", short: "Women" },
  { id: "hari-goshala", label: "Hari Goshala", short: "Goshala" },
  { id: "comfort-care", label: "Palliative Care", short: "Palliative" },
];

export const hubRoutes: HubRoute[] = [
  {
    id: "home-meal-day",
    title: "Food for the whole Home, one day",
    detail: "Three meals cooked and served to every resident for a day, at Anna Street, Ambattur.",
    give: ["money"],
    causes: ["senior-citizens-home"],
    commitment: "₹5,000",
    href: "/donate",
    cta: "Give this",
  },
  {
    id: "home-weekend",
    title: "Weekend companion",
    detail: "Sit with residents, read the paper aloud, play carrom or bring a guitar — Saturday mornings.",
    give: ["time"],
    causes: ["senior-citizens-home"],
    commitment: "2–3 hours, Saturday",
    href: "/volunteer",
    cta: "Volunteer",
  },
  {
    id: "home-goods",
    title: "Rice, dal and cooking oil",
    detail: "The kitchen runs through about 40 kg of rice a day. Call first so we tell you what is actually short.",
    give: ["goods"],
    causes: ["senior-citizens-home"],
    commitment: "Call before you buy",
    href: "/contact",
    cta: "Ask the office",
  },
  {
    id: "home-birthday",
    title: "A birthday meal for the whole Home",
    detail: "Mark a birthday or anniversary by feeding every resident, and we send the photographs back.",
    give: ["occasion", "money"],
    causes: ["senior-citizens-home"],
    commitment: "₹5,000",
    href: "/celebrate",
    cta: "Plan it",
  },
  {
    id: "home-story",
    title: "Carry a resident's story out",
    detail: "Interview, photograph or film a resident and share it with your own circle. We credit your work.",
    give: ["voice", "skill"],
    causes: ["senior-citizens-home", "any"],
    commitment: "One afternoon",
    href: "/stories",
    cta: "Read the stories",
  },
  {
    id: "edu-kit",
    title: "A school kit for one child",
    detail: "Uniform, books and stationery for a school-going child at the free tuition centre.",
    give: ["money"],
    causes: ["education"],
    commitment: "₹500",
    href: "/donate",
    cta: "Give this",
  },
  {
    id: "edu-year",
    title: "One student's full academic year",
    detail: "Fees, books, stationery and transport, paid to the institution through the year.",
    give: ["money"],
    causes: ["education"],
    commitment: "₹12,000",
    href: "/donate",
    cta: "Give this",
  },
  {
    id: "edu-tuition",
    title: "Tuition teacher",
    detail: "Maths, science or English for Classes 6 to 12. Sunday doubt sessions need people most.",
    give: ["time", "skill"],
    causes: ["education"],
    commitment: "2 hours a week",
    href: "/volunteer",
    cta: "Volunteer",
  },
  {
    id: "edu-goods",
    title: "Stationery, bags and uniforms",
    detail: "Notebooks, geometry boxes, school bags and stitched uniforms before the June term.",
    give: ["goods"],
    causes: ["education"],
    commitment: "Term time, May–June",
    href: "/contact",
    cta: "Ask the office",
  },
  {
    id: "edu-festival",
    title: "Diwali or Pongal with the children",
    detail: "New clothes, sweets and a celebration at the tuition centre, in your family's name if you wish.",
    give: ["occasion", "money"],
    causes: ["education"],
    commitment: "₹1,000 per child",
    href: "/celebrate",
    cta: "Plan it",
  },
  {
    id: "med-ten",
    title: "Ten patients through the clinic",
    detail: "Consultation and a week of medicines for ten people who cannot pay for either.",
    give: ["money"],
    causes: ["medical-care"],
    commitment: "₹1,000",
    href: "/donate",
    cta: "Give this",
  },
  {
    id: "med-clinic",
    title: "A clinic session a month",
    detail: "Doctors, nurses and pharmacists to support the outpatient clinic and neighbourhood camps.",
    give: ["time", "skill"],
    causes: ["medical-care"],
    commitment: "One session a month",
    href: "/volunteer",
    cta: "Volunteer",
  },
  {
    id: "med-goods",
    title: "Toiletries and clean cloth",
    detail: "Soap, diapers, bed sheets and towels for the wards. Call for the current shortage list.",
    give: ["goods"],
    causes: ["medical-care", "comfort-care", "any"],
    commitment: "Call before you buy",
    href: "/contact",
    cta: "Ask the office",
  },
  {
    id: "special-assist",
    title: "Classroom assistant",
    detail: "Sit alongside a child through the morning routine — snack time, play, circle time.",
    give: ["time"],
    causes: ["special-school"],
    commitment: "2 hours a week",
    href: "/volunteer",
    cta: "Volunteer",
  },
  {
    id: "special-therapy",
    title: "Therapy or counselling professional",
    detail: "Speech, occupational or physical therapy, or counselling for families, on a schedule we agree.",
    give: ["skill", "time"],
    causes: ["special-school"],
    commitment: "Project based",
    href: "/volunteer",
    cta: "Volunteer",
  },
  {
    id: "special-give",
    title: "Therapy materials for one child",
    detail: "Sensory toys, communication cards and learning aids used in individual sessions.",
    give: ["money"],
    causes: ["special-school"],
    commitment: "From ₹1,500",
    href: "/donate",
    cta: "Give this",
  },
  {
    id: "women-trainer",
    title: "Tailoring or computer trainer",
    detail: "Teach a batch of women in the free skill programme, supported by Atos Foundation.",
    give: ["skill", "time"],
    causes: ["women-empowerment"],
    commitment: "One batch, 3 months",
    href: "/volunteer",
    cta: "Volunteer",
  },
  {
    id: "women-machines",
    title: "Sewing machines and fabric",
    detail: "A trainee graduates with a machine of her own; fabric and thread keep the batches running.",
    give: ["goods", "money"],
    causes: ["women-empowerment"],
    commitment: "₹15,000 a machine",
    href: "/contact",
    cta: "Ask the office",
  },
  {
    id: "women-csr",
    title: "Fund a women's batch as a company",
    detail: "The programme is CSR-funded; a partner covers trainer, materials and a graduation kit per batch.",
    give: ["money", "voice"],
    causes: ["women-empowerment"],
    commitment: "From ₹1,00,000 a year",
    href: "/csr",
    cta: "Partner with us",
  },
  {
    id: "goshala-fodder",
    title: "Fodder for a month",
    detail: "Green fodder, dry hay and mineral mixture for 120+ rescued cattle at Melkondaiyur.",
    give: ["money"],
    causes: ["hari-goshala"],
    commitment: "₹15,000",
    href: "/donate",
    cta: "Give this",
  },
  {
    id: "goshala-morning",
    title: "A morning at the goshala",
    detail: "Feeding, cleaning and grooming with the caretakers, then a tour of the sheds.",
    give: ["time"],
    causes: ["hari-goshala"],
    commitment: "One morning a month",
    href: "/volunteer",
    cta: "Volunteer",
  },
  {
    id: "goshala-goods",
    title: "Fodder, rope and buckets",
    detail: "Green fodder by the bundle, coir rope, buckets and brushes. Call before you buy.",
    give: ["goods"],
    causes: ["hari-goshala"],
    commitment: "Call before you buy",
    href: "/contact",
    cta: "Ask the office",
  },
  {
    id: "palliative-build",
    title: "The 50-bed palliative centre",
    detail: "An upcoming 2027 building — its fund needs gifts, professional advice and material support.",
    give: ["money", "skill"],
    causes: ["comfort-care"],
    commitment: "2027 · 50+ beds",
    href: "/initiatives/comfort-care",
    cta: "See the plan",
  },
  {
    id: "palliative-csr",
    title: "Name a ward with your company",
    detail: "Rooms, beds and equipment at the palliative centre, with a utilisation report each quarter.",
    give: ["money", "voice"],
    causes: ["comfort-care"],
    commitment: "From ₹5,00,000",
    href: "/csr",
    cta: "Partner with us",
  },
  {
    id: "any-pro",
    title: "Accounting, design, legal or translation",
    detail: "The professional skills the Trust cannot hire: audits, web, Tamil translation, grants.",
    give: ["skill"],
    causes: ["any"],
    commitment: "Project based",
    href: "/volunteer",
    cta: "Volunteer",
  },
  {
    id: "any-match",
    title: "Ask your employer to match your gift",
    detail: "Many Chennai employers double a staff gift. We will write the letter your HR team needs.",
    give: ["voice"],
    causes: ["any"],
    commitment: "One email",
    href: "/csr",
    cta: "See how",
  },
  {
    id: "any-talk",
    title: "Invite us to your community",
    detail: "A 20-minute talk with photographs for a residents' association, college or alumni group.",
    give: ["voice", "time"],
    causes: ["any"],
    commitment: "20 minutes",
    href: "/contact",
    cta: "Ask the office",
  },
];
