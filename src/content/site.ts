export const ORG = {
  name: "Anandam Trust",
  tagline: "A Journey of Compassion, Care and Service",
  legalName: "Anandam Trust, Chennai",
  founded: 1995,
  address: {
    line1: "Anna Street, Gangai Nagar",
    line2: "Kallikuppam, Ambattur",
    city: "Chennai",
    pincode: "600053",
    state: "Tamil Nadu",
    country: "India",
  },
  mapQuery:
    "Anandam Trust, Anna Street, Gangai Nagar, Kallikuppam, Ambattur, Chennai 600053",
  email: "anandamtrust2003@gmail.com",
  emailAlt: "anandam@anandamtrust.org",
  landline: "044-26860099",
  landlineHours: "10.00 AM – 5.00 PM, Monday to Saturday",
  contacts: {
    donations: [
      { name: "Parvathy Balakrishnan", phone: "9444953268" },
      { name: "Jayanthi Ravindran", phone: "9710446131" },
    ],
    admissions: [
      { name: "K. Narayanan", phone: "9841001925" },
      { name: "Sumathi Santhanam", phone: "9043079205" },
    ],
    corporate: [{ name: "Bhageerathy Ramamoorthy", phone: "9841819889" }],
  },
  whatsapp: "917299073816",
} as const;

export const trustees = [
  {
    name: "Ms. Bhageerathy Ramamoorthy",
    role: "Managing Trustee",
    bio: "Leads the Trust's administration, donor relationships and corporate partnerships, and has guided the Home since its earliest years.",
  },
  {
    name: "Mr. K. Narayanan",
    role: "Trustee · Admissions",
    bio: "Oversees admissions for the Home and the Special School, and is the first conversation most families have with Anandam.",
  },
  {
    name: "Mr. R. Rajkumar",
    role: "Trustee",
    bio: "Supports strategy, government liaison and resource mobilisation across the Trust's seven service initiatives.",
  },
  {
    name: "Prof. Anand Jagadeesan",
    role: "Trustee",
    bio: "Guides the educational assistance programme and the tuition centre's academic direction.",
  },
  {
    name: "Mr. S. Ramamoorthy",
    role: "Trustee",
    bio: "Oversees project planning and implementation, including the campus expansion and the Hari Goshala.",
  },
];

export const timeline = [
  { year: "1995", title: "Anandam Trust registered", text: "A group of families in Ambattur register a public charitable trust with one intention: nobody in their neighbourhood should grow old alone." },
  { year: "2003", title: "A free home for senior citizens", text: "The Home opens its doors. It is not a paid home and it has never had branches — a promise the Trust still keeps." },
  { year: "2010", title: "Educational assistance", text: "School fees, books and a free tuition centre begin supporting first-generation learners." },
  { year: "2015", title: "Free medical care centre", text: "Consultations, medicines and follow-up care at no cost for low-income households." },
  { year: "2021", title: "Hari Goshala", text: "A shelter near Melkondaiyur extends the Trust's care to cattle in distress." },
  { year: "2022", title: "Anandam Special School", text: "A learning centre for children with learning difficulties and special educational needs." },
  { year: "2024", title: "Comfort Care Centre", text: "Round-the-clock medical care and companionship for senior citizens who need more support than the Home alone can give." },
  { year: "2027", title: "Pain & Palliative Care Centre", text: "The next initiative: a 50+ bedded building for pain relief, nursing and family support for patients with serious illness. Design under way; opening planned for 2027." },
];

export const stats = [
  { value: 220, suffix: "+", label: "Elders cared for", note: "Residents supported at the Home since 2003" },
  { value: 6500, suffix: "+", label: "Students supported", note: "School fees, books and free tuition" },
  { value: 140523, suffix: "+", label: "Patient visits", note: "Free consultations at the Medical Care Centre" },
  { value: 1200000, suffix: "+", label: "Meals served", note: "Breakfast, lunch and dinner, every day", format: "compact" },
  { value: 600, suffix: "+", label: "Women trained", note: "Tailoring, aari, bakery and computer skills" },
  { value: 120, suffix: "+", label: "Animals cared for", note: "Cattle sheltered and treated at Hari Goshala" },
  { value: 35, suffix: "+", label: "Years of service", note: "Registered in 1995, serving ever since" },
  { value: 140, suffix: "+", label: "Team members", note: "Caretakers, teachers, nurses, therapists, cooks" },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Our Team" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/impact", label: "Impact" },
  { href: "/gallery", label: "Gallery" },
  { href: "/newsletters", label: "Newsletter" },
  { href: "/get-involved", label: "Get involved" },
  { href: "/contact", label: "Contact" },
];

export const TRUST_NOTE =
  "Anandam is a free home for senior citizens. It is not a paid home and it has no branches.";

/** Copy used where the Trust must still confirm a figure or a process. */
export const DISCLOSURE = {
  figures:
    "Cumulative figures reported by the Trust. Individual counts are reviewed annually and confirmed in the annual report.",
  imagery:
    "Photographs of the Home for senior citizens, the education centre, the special school, the medical centre, the Women Empowerment initiative and the Goshala were supplied by Anandam Trust and show its own residents, students, patients and cattle. The remaining photographs are illustrative stock images used while the Trust's wider archive is being catalogued.",
  payments:
    "Online payment is being set up. Until it goes live, donations are received by bank transfer or UPI through the Trust office — call 94449 53268.",
};
