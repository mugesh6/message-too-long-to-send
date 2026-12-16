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
    title: "Skills trainer",
    commitment: "3 hours a week, 8 weeks",
    where: "Women's wing",
    text: "Tailoring, baking, aari work, computer literacy, basic bookkeeping or digital payments.",
    needs: "Practical experience; teaching experience welcome",
  },
  {
    title: "Goshala helper",
    commitment: "One morning a month",
    where: "Thirukondayur",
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
    text: "Fund one wing's recurring costs — medicines, tuition or trainee materials — with a named utilisation report each quarter.",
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
