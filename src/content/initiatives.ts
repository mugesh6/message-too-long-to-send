export type Program = {
  slug: string;
  name: string;
  summary: string;
  paragraphs: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
};

export type Initiative = {
  slug: string;
  name: string;
  cardName: string;
  short: string;
  kicker: string;
  year: string;
  icon: "home" | "book" | "heart" | "spark" | "scissors" | "cow" | "hands";
  theme: { tint: string; accent: string; deep: string };
  image: string;
  imageAlt: string;
  intro: string[];
  facts: { label: string; value: string }[];
  services: { title: string; text: string }[];
  servicesTitle?: string;
  programs: Program[];
  overview?: { title: string; text: string }[];
  impact?: { title: string; items: { value: string; label: string }[] };
  contact?: { name: string; phone: string; address: string; note?: string };
  partnerLogos?: { src: string; alt: string }[];
  quote?: { text: string; by: string; role: string };
  tiers: { amount: string; label: string; text: string }[];
  donations?: boolean;
  gallery: { src: string; alt: string }[];
  faqs: { q: string; a: string }[];
};

export const initiatives: Initiative[] = [
  {
    slug: "senior-citizens-home",
    name: "A Free Home for Senior Citizens",
    cardName: "Anandam Home",
    short: "A permanent, free home for 110 elders who have no income and no one to care for them.",
    kicker: "Residential care · since 2003",
    year: "2003",
    icon: "home",
    theme: { tint: "#e5f2ff", accent: "#254a91", deep: "#142b49" },
    image: "/stock/home-dining.jpg",
    imageAlt: "Residents of the Home seated along the long dining-hall tables, with rice and sambar served in their steel plates",
    intro: [
      "Anandam means joy. The name was chosen for a home where a person who has spent a lifetime working can finally rest — not as a guest, not as a paying resident, but as family.",
      "The Home sits on 24,000 square feet in Ambattur, Chennai. It is free, it is permanent, and it is there for elders who have no income and no children to care for them. Anyone who meets the admission criteria is welcome regardless of caste, creed or religion.",
    ],
    facts: [
      { label: "Residents", value: "110" },
      { label: "Opened", value: "2003" },
      { label: "Campus", value: "24,000 sq ft" },
      { label: "Meals daily", value: "330" },
    ],
    services: [
      { title: "A room of one's own", text: "Furnished rooms with cots, storage, fans and attached bathroom access, kept clean by a housekeeping team." },
      { title: "Three meals, every day", text: "Breakfast, lunch and dinner cooked on site, with special diets for diabetes, hypertension and post-surgery recovery." },
      { title: "Medical attention", text: "Daily visits from the in-house nurse, weekly doctor rounds and free medicines from the Medical Care Centre next door." },
      { title: "Company", text: "Morning prayers, newspaper hour, television, indoor games, festival celebrations and daily conversation." },
      { title: "Physiotherapy", text: "Mobility support and exercises for residents recovering from fractures, strokes and age-related weakness." },
      { title: "Dignity at the end", text: "Palliative support and family-style last rites for residents who have nobody else to arrange them." },
    ],
    programs: [
      {
        slug: "daily-care",
        name: "Daily care and companionship",
        summary: "What a normal Tuesday looks like inside the Home, from the first cup of coffee to lights out.",
        paragraphs: [
          "The day begins at six with coffee and a short prayer. By seven the dining hall is full. Residents who can walk come on their own; those who cannot are brought by caretakers who know exactly how each person takes their coffee.",
          "Mornings are for the newspaper, the garden and the barber who visits on alternate Wednesdays. Afternoons are quieter, with television in the common room and a nap. Evenings bring a walk around the courtyard, a game of carrom and, on Fridays, a film.",
          "For many residents the hardest thing to lose was not a house but a routine that belonged to them. We try to keep one.",
        ],
        highlights: [
          "24-hour caretakers on rotation, with a night supervisor on campus",
          "Daily nurse rounds and a doctor on call",
          "Special diets for diabetes, hypertension and recovery",
          "A resident committee that plans festivals and outings",
        ],
        image: "/stock/home-library.jpg",
        imageAlt: "Two residents choosing books from the shelves in the Home's library",
      },
      {
        slug: "healthcare",
        name: "Healthcare and physiotherapy",
        summary: "Free medical care, medicines and mobility support for residents, including those without any family.",
        paragraphs: [
          "Age brings conditions that a filing cabinet cannot solve by itself. The Home keeps a medical file for every resident: blood pressure, sugar, medicines, allergies, hospital admissions and the name of the family doctor, if there was one.",
          "The Medical Care Centre on campus means a resident can be seen the same day, without a bus fare or a queue. Physiotherapy is scheduled in the morning and again after lunch for residents recovering from fractures or strokes.",
          "When hospital care is needed, the Trust arranges admission, accompanies the resident and follows up on discharge. No resident is turned away because nobody signed a form.",
        ],
        highlights: [
          "Weekly doctor visits and daily nurse rounds",
          "Free medicines from the on-campus pharmacy",
          "Physiotherapy six days a week",
          "Hospital admission, accompaniment and discharge follow-up",
        ],
        image: "/stock/home-physio.jpg",
        imageAlt: "An attendant operating a Pulsatron therapy unit while a resident rests on the table",
      },
      {
        slug: "wellbeing",
        name: "Wellbeing, festivals and outings",
        summary: "The part of care that does not fit on a medical chart: birthdays, bhajans, movie days and the beach.",
        paragraphs: [
          "Pongal, Deepavali, Christmas and every resident's birthday are celebrated properly. Families are invited. Residents who have nobody are given the same cake, the same photograph on the wall and the same fuss.",
          "Twice a year the Home organises an outing — Marina Beach, the zoo, or a temple town. For residents who have not left Ambattur in a decade, a bus ride is an event.",
          "Volunteers who come to sing, to play chess or simply to sit and listen are part of the care plan. Loneliness responds to company better than to medication.",
        ],
        highlights: [
          "Birthdays and festivals celebrated with families and volunteers",
          "Two organised outings a year",
          "Music, bhajans and film afternoons",
          "Visitors welcome daily between 10.00 AM and 5.00 PM",
        ],
        image: "/stock/home-chess.jpg",
        imageAlt: "Residents playing chess at a table in the Home's common room",
      },
    ],
    quote: {
      text: "I came here with one bag and no address. Now I have a room, a doctor and people who ask whether I slept well.",
      by: "A resident",
      role: "At the Home since 2014",
    },
    tiers: [
      { amount: "₹500", label: "A day of meals", text: "Breakfast, lunch and dinner for a resident for a day." },
      { amount: "₹1,500", label: "A week of care", text: "A resident's meals, medicines and caretaking for a week." },
      { amount: "₹5,000", label: "A month of dignity", text: "Support a resident's full monthly care — food, health, laundry and company." },
    ],
    gallery: [
      { src: "/stock/home-hero.jpg", alt: "Residents bowing in a moment of respect during a morning gathering in the Home's hall" },
      { src: "/stock/home-library.jpg", alt: "Two residents choosing books in the Home's library" },
      { src: "/stock/home-chess.jpg", alt: "Residents at a chess board in the common room" },
      { src: "/stock/home-physio.jpg", alt: "A resident resting under a Pulsatron therapy unit" },
      { src: "/stock/home-nursing.jpg", alt: "A carer helping a resident to dress at his bedside" },
      { src: "/stock/home-ward.jpg", alt: "Two residents in one of the men's wards" },
      { src: "/stock/home-ward-women.jpg", alt: "Residents in the women's ward, with a carer at the door" },
      { src: "/stock/home-clinic.jpg", alt: "A resident at the clinic counter, with the medicine shelves behind" },
    ],
    faqs: [
      { q: "Is the Home really free?", a: "Yes. Anandam is not a paid home. Residents are not charged for stay, food, medicine or care. The Trust raises the entire running cost from donors and well-wishers." },
      { q: "Who can apply for admission?", a: "Senior citizens with no income and no family able to care for them. Call Mr. K. Narayanan on 98410 01925 to discuss a particular situation — every case is looked at individually." },
      { q: "Are there branches?", a: "No. Anandam operates one Home, in Ambattur, Chennai. The Trust does not have branches and does not authorise agents to collect donations on its behalf." },
    ],
  },
  {
    slug: "education",
    name: "Educational Assistance",
    cardName: "Education",
    short: "School fees, books, uniforms and a free tuition centre for first-generation learners.",
    kicker: "Learning · since 2010",
    year: "2010",
    icon: "book",
    theme: { tint: "#fff0e5", accent: "#b04f16", deep: "#7a3210" },
    image: "/stock/education-hero.jpg",
    imageAlt: "A student writing out a long poem in chalk on the green classroom blackboard, a teacher further along the corridor",
    intro: [
      "The first person in a family to finish school carries more than a certificate. They carry the family's expectations, and often a bill nobody at home can pay.",
      "Anandam Educational Assistance was started in 2010 for exactly those students: children from low-income households in and around Ambattur who were doing well at school and about to drop out for want of fees, books or a uniform.",
      "Today the programme supports school and college students, and runs a free tuition centre after school hours for first-generation learners.",
    ],
    facts: [
      { label: "Students supported", value: "6,500+" },
      { label: "Started", value: "2010" },
      { label: "Tuition centre", value: "Free" },
      { label: "Classes", value: "6 to 12" },
    ],
    services: [
      { title: "School fees", text: "Term fees paid directly to the school so the money reaches the classroom." },
      { title: "Books and uniforms", text: "A full kit at the start of every academic year, including notebooks, geometry sets and shoes." },
      { title: "Free tuition", text: "After-school coaching in maths, science, English and Tamil, taught by trained teachers." },
      { title: "Exam preparation", text: "Special classes for Class 10 and 12 board examinations, with model papers and revision sessions." },
      { title: "College guidance", text: "Help with applications, scholarships and the paperwork that decides whether a student enrols." },
      { title: "A quiet place to study", text: "A reading room with reference books, lighting and a teacher on hand for doubts." },
    ],
    programs: [
      {
        slug: "tuition-centre",
        name: "Free tuition centre",
        summary: "After-school classes for first-generation learners, from Class 6 to Class 12.",
        paragraphs: [
          "The tuition centre runs six days a week in the afternoon, after government and corporation schools finish. Students walk over from the surrounding streets, many carrying the day's homework in a plastic folder.",
          "Classes are small and taught by qualified teachers. Maths and English get the most time because they are where first-generation learners most often fall behind, but every subject on the board syllabus is covered.",
          "The centre is free. There is no registration fee, no deposit and no condition other than attendance. A hot snack is served before class, because a hungry student is not a student for long.",
        ],
        highlights: [
          "Small batches with qualified teachers",
          "Classes 6 to 12, all board subjects",
          "Board exam revision and model papers",
          "Free stationery, reference books and an evening snack",
        ],
        image: "/stock/education-tuition.jpg",
        imageAlt: "A teacher working with young children at blue desks during the evening tuition class",
      },
      {
        slug: "scholarships",
        name: "Fees, books and scholarships",
        summary: "Paying school and college fees directly, and keeping a student enrolled through the year.",
        paragraphs: [
          "Most dropouts in the neighbourhood are not caused by ability. They are caused by a fees notice in December, a father out of work, or a uniform that no longer fits.",
          "The Trust pays school and college fees directly to the institution, supplies the year's books and uniform, and follows each student's progress with the class teacher.",
          "Students who reach college are helped with scholarship applications and admission paperwork. Several former beneficiaries now teach at the tuition centre themselves.",
        ],
        highlights: [
          "Fees paid directly to schools and colleges",
          "Annual books, uniform and stationery kit",
          "Progress tracked with class teachers",
          "Scholarship and college admission guidance",
        ],
        image: "/stock/education-books.jpg",
        imageAlt: "A student reading at a table in front of the library shelves",
      },
      {
        slug: "learning-support",
        name: "Learning support and mentoring",
        summary: "Catch-up classes, reading help and a mentor for students who are close to giving up.",
        paragraphs: [
          "Some students arrive at the tuition centre two or three years behind where their class should be. Teaching them the syllabus without filling the gaps does not work.",
          "The centre runs catch-up sessions in reading and basic arithmetic, and pairs each struggling student with a volunteer mentor who calls once a week and checks in on attendance.",
          "Parents are invited in every term. When a family understands what is being asked of a child, the child usually gets the time and the quiet to do it.",
        ],
        highlights: [
          "Catch-up classes in reading and arithmetic",
          "Weekly volunteer mentor calls",
          "Termly parent meetings",
          "Career orientation for Classes 10 and 12",
        ],
        image: "/stock/education-mentor.jpg",
        imageAlt: "A teacher with teenage students working at their desks",
      },
    ],
    quote: {
      text: "My mother could not read the fees notice. I could. That is the whole reason I am still in school.",
      by: "A Class 11 student",
      role: "Tuition centre, Ambattur",
    },
    tiers: [
      { amount: "₹500", label: "A school kit", text: "Notebooks, stationery and a school bag for one student." },
      { amount: "₹1,500", label: "A term of tuition", text: "After-school classes and an evening snack for a month." },
      { amount: "₹5,000", label: "A year of school", text: "Contributes to one student's annual fees, books and uniform." },
    ],
    gallery: [
      { src: "/stock/education-classroom.jpg", alt: "Girls in uniform studying at their desks" },
      { src: "/stock/education-tuition.jpg", alt: "Young children and their teacher in the evening class" },
      { src: "/stock/education-computer-1.jpg", alt: "A teacher helping a boy at a computer in the lab" },
      { src: "/stock/education-books.jpg", alt: "A student reading in the library" },
      { src: "/stock/education-snack.jpg", alt: "A teacher carrying a box of snacks past the children" },
      { src: "/stock/education-blackboard.jpg", alt: "A student writing a poem on the classroom blackboard" },
    ],
    faqs: [
      { q: "How does a student join the tuition centre?", a: "Families can visit the campus in Ambattur or call the office on 044-26860099. Admission is based on the family's income and the student's need, not on marks or community." },
      { q: "Does the Trust pay college fees?", a: "Where funds allow, yes — for students who have come through the programme. Scholarship applications are also supported." },
      { q: "Can I sponsor one named student?", a: "Yes. Sponsor-a-student is arranged through the Trust office, with the school's fee receipt shared with the donor. Student identities are never published." },
    ],
  },
  {
    slug: "medical-care",
    name: "Medical Care Centre",
    cardName: "Medical care",
    short: "Free consultations, medicines and follow-up care for low-income households in Ambattur.",
    kicker: "Health · since 2015",
    year: "2015",
    icon: "heart",
    theme: { tint: "#e6f5ec", accent: "#1f6b4a", deep: "#123f2c" },
    image: "/stock/medical-hero.jpg",
    imageAlt: "The medical centre's team in white coats outside the building, under its name board",
    intro: [
      "A fever should not become a debt. For a daily-wage household in Ambattur, one hospital visit can cost a week's income — so people wait, and wait, until waiting is no longer an option.",
      "Anandam Medical Care Centre opened in 2015 to break that wait. Consultations are free. Medicines are free. Follow-up is free. The centre serves residents of the Home, families in the neighbourhood and patients referred by local schools and self-help groups.",
    ],
    facts: [
      { label: "Patient visits", value: "140,523+" },
      { label: "Opened", value: "2015" },
      { label: "Consultation fee", value: "₹0" },
      { label: "Medicines", value: "Free" },
    ],
    services: [
      { title: "General medicine", text: "Daily outpatient consultations for fever, infections, diabetes, hypertension and common chronic conditions." },
      { title: "Free pharmacy", text: "Essential medicines dispensed on site at no cost, with dosage explained in Tamil." },
      { title: "Diagnostics", text: "Basic blood tests, blood pressure and sugar monitoring, with referrals for scans and specialist care." },
      { title: "Wound and dressing care", text: "Daily dressing for ulcers, burns and post-operative wounds, especially for patients who cannot travel." },
      { title: "Referral support", text: "Referrals to government and private hospitals, with help on paperwork and follow-up." },
      { title: "Community health camps", text: "Periodic camps in surrounding streets for screening, eye checks and health awareness." },
    ],
    programs: [
      {
        slug: "outpatient-care",
        name: "Free outpatient care",
        summary: "Daily consultations and medicines for anyone who cannot afford private care.",
        paragraphs: [
          "The centre opens at nine. By ten the small waiting room is full: a construction worker with a shoulder injury, a mother with a child running a temperature, an elderly woman who has stopped taking her blood pressure tablets because they cost too much.",
          "Consultations are free and so are the medicines. Where a condition needs a specialist, the centre refers the patient and helps with the appointment rather than sending them away with a prescription they cannot fill.",
          "Every visit is recorded so that repeat patients are followed up, not simply seen once and forgotten.",
        ],
        highlights: [
          "Free consultation for all patients",
          "Essential medicines dispensed on site",
          "Blood pressure and sugar monitoring",
          "Patient records kept for follow-up",
        ],
        image: "/stock/medical-opd.jpg",
        imageAlt: "A doctor writing a prescription across the table from a patient",
      },
      {
        slug: "pharmacy",
        name: "Pharmacy and diagnostics",
        summary: "The medicines and basic tests that make a free consultation actually free.",
        paragraphs: [
          "A prescription is only useful if it can be filled. The centre's pharmacy stocks essential medicines for chronic conditions, infections and common illnesses, and dispenses them at no charge.",
          "Basic diagnostics — blood sugar, haemoglobin, blood pressure — are done on site. For anything more, the centre arranges a referral and, where possible, covers the cost through donor funds.",
          "Medicine stock is reviewed monthly. Out-of-stock items are written on a board at the desk so patients are not told to come back without an explanation.",
        ],
        highlights: [
          "Free essential medicines for chronic and acute conditions",
          "On-site blood sugar and haemoglobin testing",
          "Monthly stock review and transparent out-of-stock board",
          "Referral support for scans and specialist consultations",
        ],
        image: "/stock/medical-pharmacy.jpg",
        imageAlt: "Two pharmacists behind the dispensary window, a patient at the counter",
      },
      {
        slug: "community-health",
        name: "Community health camps",
        summary: "Screening, eye checks and health awareness in the streets around the campus.",
        paragraphs: [
          "Many of the people who need the centre most never walk through its door. They work during clinic hours, or they do not believe that anything free can be any good.",
          "Health camps take screening into the neighbourhood: blood pressure, sugar, vision and general check-ups, with follow-up appointments booked on the spot.",
          "The camps also cover the quiet problems — nutrition, sanitation, tobacco use and the cost of medicines — which are discussed in Tamil with local self-help groups.",
        ],
        highlights: [
          "Periodic screening camps in surrounding streets",
          "Eye checks and spectacle referrals",
          "Nutrition and chronic-illness awareness sessions",
          "Follow-up bookings made on the day",
        ],
        image: "/stock/medical-physio.jpg",
        imageAlt: "A physiotherapist at the shortwave diathermy machine",
      },
    ],
    tiers: [
      { amount: "₹500", label: "Ten consultations", text: "Covers the medicines for ten outpatient visits." },
      { amount: "₹1,500", label: "A month of medicines", text: "Chronic-illness medicines for several patients for a month." },
      { amount: "₹5,000", label: "A health camp", text: "Contributes to a neighbourhood screening camp for around 80 people." },
    ],
    gallery: [
      { src: "/stock/medical-hero.jpg", alt: "The staff of the medical centre in white coats outside the building" },
      { src: "/stock/medical-consult.jpg", alt: "A doctor at her desk with a patient across from her" },
      { src: "/stock/medical-opd.jpg", alt: "A doctor writing a prescription for a patient" },
      { src: "/stock/medical-reception.jpg", alt: "A patient handing a paper across the reception counter" },
      { src: "/stock/medical-pharmacy.jpg", alt: "Pharmacists at the dispensary window with a patient" },
      { src: "/stock/medical-pharmacy-window.jpg", alt: "A pharmacist handing a slip to an elderly woman" },
      { src: "/stock/medical-physio.jpg", alt: "A physiotherapist at the shortwave diathermy machine" },
      { src: "/stock/medical-ultrasound.jpg", alt: "The ultrasound machine and printer in the scan room" },
    ],
    faqs: [
      { q: "Who can use the Medical Care Centre?", a: "Anyone who cannot afford private care. There is no means test at the door — patients are asked about their situation so the Trust can plan its medicine stock." },
      { q: "Do I need an appointment?", a: "No. The outpatient clinic runs on a walk-in basis during working hours. Call 044-26860099 to check the day's timings." },
      { q: "Does the centre handle emergencies?", a: "The centre is an outpatient facility, not an emergency department. For emergencies, go to the nearest government hospital; the centre can advise on referral." },
    ],
  },
  {
    slug: "special-school",
    name: "Anandam Special School",
    cardName: "Special school",
    short: "Specialist education, therapy and family support for children with learning difficulties.",
    kicker: "Inclusive learning · since 2022",
    year: "2022",
    icon: "spark",
    theme: { tint: "#ede5fa", accent: "#5b3a99", deep: "#37215f" },
    image: "/stock/special-hero.jpg",
    imageAlt: "Students at their desks while a teacher leads the lesson, in front of a painted classroom wall",
    intro: [
      "Some children are called slow before anyone has properly taught them. A learning difficulty is not a lack of intelligence, but in a crowded classroom it can look like one.",
      "Anandam Special School opened in 2022 for children from low-income families who have learning difficulties and special educational needs. Teaching is individual, patient and built around the child rather than the syllabus.",
      "Speech therapy, occupational therapy and counselling are part of the school day, and parents are taught how to continue the work at home.",
    ],
    facts: [
      { label: "Opened", value: "2022" },
      { label: "Class size", value: "Small" },
      { label: "Therapy", value: "On site" },
      { label: "Fees", value: "Free" },
    ],
    services: [
      { title: "Individual education plans", text: "Every child has a written plan, reviewed each term with teachers, therapists and parents." },
      { title: "Speech therapy", text: "Weekly sessions for children with speech delay, stammering and communication difficulties." },
      { title: "Occupational therapy", text: "Support for motor skills, sensory regulation, handwriting and daily living." },
      { title: "Behaviour support", text: "Positive behaviour strategies, with a counsellor working alongside teachers and families." },
      { title: "Parent training", text: "Monthly workshops so that the work at school continues at home." },
      { title: "Inclusion support", text: "Help for children ready to move into a mainstream school, including liaison with the receiving school." },
    ],
    programs: [
      {
        slug: "learning-programmes",
        name: "Individual learning programmes",
        summary: "A plan per child, reviewed every term, taught in small groups.",
        paragraphs: [
          "No two children arrive with the same difficulty. One may read fluently but freeze at numbers; another may speak little but draw with extraordinary precision.",
          "Each child's programme is written after an assessment with teachers, a therapist and the parents. It sets out what the child can do now, what the next three months should add, and how progress will be measured.",
          "Classes are deliberately small. Teaching uses visual schedules, manipulatives and repetition, and celebrates the small gains that a larger classroom would never notice.",
        ],
        highlights: [
          "Assessment before admission, with parents in the room",
          "Written individual education plan for every child",
          "Small groups with a teacher and an assistant",
          "Termly review with parents and therapists",
        ],
        image: "/stock/special-learning.jpg",
        imageAlt: "Children at bright blue and green desks beneath the alphabet chart",
      },
      {
        slug: "therapy",
        name: "Therapy and counselling",
        summary: "Speech, occupational therapy and emotional support built into the school day.",
        paragraphs: [
          "Therapy that happens somewhere else rarely happens at all for a family with two daily-wage incomes. At Anandam the therapists come to the school, and sessions sit inside the timetable.",
          "Speech therapy works on communication, not just pronunciation. Occupational therapy works on the motor and sensory skills that make writing, dressing and sitting still possible.",
          "A counsellor supports children through the frustration that comes with repeated failure, and works with parents on the guilt and exhaustion that come with it too.",
        ],
        highlights: [
          "Weekly speech therapy sessions",
          "Occupational therapy for motor and sensory needs",
          "Counselling for children and parents",
          "Home programmes families can continue",
        ],
        image: "/stock/special-therapy.jpg",
        imageAlt: "A child balancing on a board in the sensory room while a classmate holds a ball",
      },
      {
        slug: "family-support",
        name: "Family support and inclusion",
        summary: "Helping parents understand the diagnosis, and helping children move into mainstream school when ready.",
        paragraphs: [
          "Many parents arrive having been told only that their child is 'not normal'. Part of the school's work is replacing that sentence with an assessment, a plan and a realistic picture of what comes next.",
          "Monthly parent workshops cover behaviour at home, sleep, medication, school choice and the paperwork for disability certificates and government schemes.",
          "Children who are ready are supported into mainstream schools, with the receiving teacher briefed and the family followed up for a full year.",
        ],
        highlights: [
          "Monthly parent workshops",
          "Guidance on disability certificates and schemes",
          "Transition support into mainstream schools",
          "One year of follow-up after transition",
        ],
        image: "/stock/special-family.jpg",
        imageAlt: "A teacher guiding a child with a red hoop while classmates watch",
      },
    ],
    tiers: [
      { amount: "₹1,00,000", label: "A student with special needs, one year", text: "A year of school, therapy sessions, materials and family counselling." },
      { amount: "₹5,000", label: "Lunch for a day", text: "A full midday meal for every child and teacher at the special school." },
      { amount: "Your amount", label: "Some other amount", text: "Name your own gift. The office will confirm how it is used." },
    ],
    gallery: [
      { src: "/stock/special-classroom.jpg", alt: "A teacher talking to the class at their desks" },
      { src: "/stock/special-art.jpg", alt: "A boy colouring a tree on paper at the floor" },
      { src: "/stock/special-drawing.jpg", alt: "A teacher helping a student with a drawing at his desk" },
      { src: "/stock/special-group.jpg", alt: "A group craft session around purple tables" },
      { src: "/stock/special-computer.jpg", alt: "A teacher helping students at the computer row" },
      { src: "/stock/special-music.jpg", alt: "A student playing the mridangam drum" },
      { src: "/stock/special-therapy.jpg", alt: "The sensory room, with a balance board and coloured lights" },
      { src: "/stock/special-family.jpg", alt: "A child reaching for a hoop held out by a teacher" },
    ],
    faqs: [
      { q: "How is a child admitted?", a: "Call the office on 044-26860099 and ask for the Special School. A short assessment with the child and parents follows, and admission is confirmed within a week." },
      { q: "Is there a fee?", a: "No. Teaching, therapy and learning materials are free for families below the income threshold." },
      { q: "What ages do you teach?", a: "The school works with primary and middle-school-age children. Older students are supported towards vocational training or mainstream schooling." },
    ],
  },
  {
    slug: "women-empowerment",
    name: "Women Empowerment",
    cardName: "Women Empowerment",
    short: "Free certified skill training for single mothers, widows and underprivileged women, with Atos Foundation.",
    kicker: "SDG 5 · Ambattur, Chennai",
    year: "2019",
    icon: "scissors",
    theme: { tint: "#fde9d8", accent: "#a8471b", deep: "#6d2a0d" },
    image: "/stock/women-hero.jpg",
    imageAlt: "Trainees and the Women Empowerment team in their sarees on stage at Anandam's 23rd Annual Day celebration",
    intro: [
      "Anandam Women Empowerment, supported by Atos Foundation, runs a free skill-based training programme for single mothers, widows, and underprivileged women in Ambattur, Chennai, working towards SDG 5 — gender equality and the empowerment of all women and girls.",
      "The programme equips women with certified vocational skills, enabling them to earn ₹8,000–₹15,000 per month and achieve financial independence while balancing care-giving responsibilities. The first four-month training programme, which started in April, was completed in July 2026.",
      "With Atos Foundation's CSR support, the programme will train 768 women per year over two years (FY 2026–27 and FY 2027–28), reaching a total of 1,536 beneficiaries through three batches of four-month certified courses annually in Tailoring, Aari Embroidery & Fashion Designing, Computer Literacy, Bakery Unit, and Diaper cum Sanitary Napkin Manufacturing.",
    ],
    facts: [
      { label: "Women per year (Atos funded)", value: "768" },
      { label: "Proposed reach FY 2026–28", value: "1,536" },
      { label: "Certified course", value: "4 months" },
      { label: "Batches a year", value: "3" },
    ],
    services: [
      { title: "Tailoring Class", text: "Training women in stitching, garment making, and basic tailoring skills to support self-employment and income generation." },
      { title: "Aari Embroidery", text: "Providing specialized embroidery training that helps women create decorative designs for sarees, blouses, and fashion wear." },
      { title: "Bakery Unit", text: "Training women in preparing bakery products such as cakes, snacks, and baked items — all produced for in-house consumption, serving elders, staff, and students across Anandam's education centres and special school." },
      { title: "Computer Literacy", text: "Teaching basic computer skills, digital knowledge, and office applications to improve confidence and employability." },
      { title: "Fashion Designing", text: "Introducing women to creative clothing design, pattern making, and modern fashion trends to enhance career opportunities." },
      { title: "Diaper Unit Production", text: "Providing practical training in diaper cum sanitary napkin and under pad production — all diapers and sanitary napkins produced are used internally within Anandam to support elders, students in our education centre and special school students, ensuring hygiene and timely care." },
    ],
    programs: [
      {
        slug: "tailoring",
        name: "Tailoring Class",
        summary: "Training women in stitching, garment making, and basic tailoring skills to support self-employment and income generation.",
        paragraphs: [
          "Training women in stitching, garment making, and basic tailoring skills to support self-employment and income generation.",
        ],
        highlights: [],
        image: "/stock/women-tailoring.jpg",
        imageAlt: "Trainees stitching at a row of JACK industrial machines in the tailoring room, the instructor standing beside the first table",
      },
      {
        slug: "aari-embroidery",
        name: "Aari Embroidery",
        summary: "Providing specialized embroidery training that helps women create decorative designs for sarees, blouses, and fashion wear.",
        paragraphs: [
          "Providing specialized embroidery training that helps women create decorative designs for sarees, blouses, and fashion wear.",
        ],
        highlights: [],
        image: "/stock/women-aari.jpg",
        imageAlt: "A trainer and a trainee working gold thread on a green aari frame, the rest of the class stitching around them",
      },
      {
        slug: "bakery",
        name: "Bakery Unit",
        summary: "Training women in preparing bakery products such as cakes, snacks, and baked items — all produced for in-house consumption, serving elders, staff, and students across Anandam's education centres and special school.",
        paragraphs: [
          "Training women in preparing bakery products such as cakes, snacks, and baked items — all produced for in-house consumption, serving elders, staff, and students across Anandam's education centres and special school.",
        ],
        highlights: [],
        image: "/stock/women-bakery.jpg",
        imageAlt: "Two bakers in aprons and hairnets pressing and cutting cookie dough on the steel worktable, the Anandam Women Empowerment board above them",
      },
      {
        slug: "computer-literacy",
        name: "Computer Literacy",
        summary: "Teaching basic computer skills, digital knowledge, and office applications to improve confidence and employability.",
        paragraphs: [
          "Teaching basic computer skills, digital knowledge, and office applications to improve confidence and employability.",
        ],
        highlights: [],
        image: "/stock/women-computer.jpg",
        imageAlt: "Women working at the computer hall terminals while the trainer explains a lesson at the front table",
      },
      {
        slug: "fashion-designing",
        name: "Fashion Designing",
        summary: "Introducing women to creative clothing design, pattern making, and modern fashion trends to enhance career opportunities.",
        paragraphs: [
          "Introducing women to creative clothing design, pattern making, and modern fashion trends to enhance career opportunities.",
        ],
        highlights: [],
        image: "/stock/women-fashion.jpg",
        imageAlt: "Trainees cutting cloth on the floor and stitching at machines under the Anandam Women Empowerment board in the fashion designing room",
      },
      {
        slug: "diaper-unit",
        name: "Diaper Unit Production",
        summary: "Providing practical training in diaper cum sanitary napkin and under pad production — all diapers and sanitary napkins produced are used internally within Anandam to support elders, students in our education centre and special school students, ensuring hygiene and timely care.",
        paragraphs: [
          "Providing practical training in diaper cum sanitary napkin and under pad production — all diapers and sanitary napkins produced are used internally within Anandam to support elders, students in our education centre and special school students, ensuring hygiene and timely care.",
        ],
        highlights: [],
        image: "/stock/women-hygiene.jpg",
        imageAlt: "Two women cutting and folding diaper pads on the floor of the hygiene unit, white rolls stacked on the table behind them",
      },
    ],
    overview: [
      { title: "Whom we support", text: "Single mothers of children with special needs, widows, and women from economically weaker sections aged 18–50 years in and around Ambattur, Chennai — where nearly 80% of women are non-working or marginally employed." },
      { title: "Sustainable model", text: "All products — bakery items, hygiene products — are consumed within Anandam, ensuring consistent supply. The model runs fully on CSR and donor funding with no dependence on commercial sales." },
    ],
    impact: {
      title: "Beneficiaries served within Anandam",
      items: [
        { value: "100+", label: "Senior citizens supported" },
        { value: "300+", label: "Students benefited" },
        { value: "90+", label: "Special needs children" },
        { value: "50% → 100%", label: "Unit capacity expansion" },
      ],
    },
    contact: {
      name: "Mrs. Bhageerathy Ramamoorthy",
      phone: "9841819889",
      address: "Anna Street, Gangai Nagar, Kallikuppam, Chennai – 600 053",
      note: "CSR funded by Atos Foundation",
    },
    tiers: [],
    donations: false,
    partnerLogos: [
      { src: "/brand/anandam-women-logo.png", alt: "Anandam Women Empowerment" },
      { src: "/brand/atos-logo.png", alt: "Atos" },
    ],
    gallery: [
      { src: "/stock/women-hero.jpg", alt: "The Women Empowerment team on stage at the 23rd Annual Day celebration" },
      { src: "/stock/women-tailoring.jpg", alt: "Trainees at a row of sewing machines in the tailoring room" },
      { src: "/stock/women-aari.jpg", alt: "A trainer and a trainee working aari embroidery on a green frame" },
      { src: "/stock/women-bakery.jpg", alt: "Two bakers shaping cookie dough on the steel table in the bakery unit" },
      { src: "/stock/women-fashion.jpg", alt: "Trainees cutting cloth and stitching in the fashion designing room" },
      { src: "/stock/women-hygiene.jpg", alt: "Two women cutting pads on the floor of the diaper cum sanitary napkin unit" },
    ],
    faqs: [],
  },
  {
    slug: "hari-goshala",
    name: "Hari Goshala",
    cardName: "Hari Goshala",
    short: "Shelter, fodder and veterinary care for cattle in distress, near Melkondaiyur.",
    kicker: "Animal care · since 2021",
    year: "2021",
    icon: "cow",
    theme: { tint: "#e8f4e4", accent: "#3f6b26", deep: "#26420f" },
    image: "/stock/goshala-hero.jpg",
    imageAlt: "Cows resting in the shaded shed at Anandam Hari Goshala, with painted pictures of Krishna and his cows on the beams above them",
    intro: [
      "The Goshala began with cattle that had nowhere else to go: injured, abandoned, or too old to be useful to anyone. It now shelters and cares for them near Melkondaiyur.",
      "Where the Trust's other initiatives serve people, this one keeps a promise that care does not stop at the human. Cattle are fed, treated and sheltered for as long as they live.",
      "The Goshala also produces compost and organic inputs for the campus garden, closing a small loop between the animals and the land.",
    ],
    facts: [
      { label: "Animals cared for", value: "120+" },
      { label: "Opened", value: "2021" },
      { label: "Location", value: "Melkondaiyur" },
      { label: "Vet visits", value: "Regular" },
    ],
    services: [
      { title: "Shelter", text: "Shaded sheds, clean floors and fresh water, with space to move rather than a tether." },
      { title: "Fodder", text: "Green fodder, dry hay and supplements, grown partly on the Trust's own land." },
      { title: "Veterinary care", text: "Regular visits, vaccinations and treatment for injuries and age-related illness." },
      { title: "Rescue", text: "Cattle found injured or abandoned in the area are brought in and treated." },
      { title: "Compost", text: "Manure composted and used on the campus garden and given to local farmers." },
      { title: "Community visits", text: "School groups and volunteers visit to learn how the Goshala works." },
    ],
    programs: [
      {
        slug: "shelter-and-fodder",
        name: "Shelter and daily fodder",
        summary: "The unglamorous core: clean sheds, water and two feeds a day, every day.",
        paragraphs: [
          "A Goshala is mostly logistics. Fodder has to be bought or grown, water has to be hauled, sheds have to be cleaned and someone has to be there at five in the morning.",
          "The Trust grows part of the green fodder on its own land and buys the rest. Supplements are given to older animals and to calves.",
          "The Goshala is not a dairy. No animal is kept for its milk, and none is sold. The point is care, not yield.",
        ],
        highlights: [
          "Two feeds a day, with supplements for older animals",
          "Shaded sheds cleaned daily",
          "Part of the fodder grown on Trust land",
          "No animal sold or kept for milk production",
        ],
        image: "/stock/goshala-fodder.jpg",
        imageAlt: "Illustrative photograph of green fodder",
      },
      {
        slug: "veterinary-care",
        name: "Veterinary care and rescue",
        summary: "Treatment for injuries, age-related illness and cattle found abandoned nearby.",
        paragraphs: [
          "Most arrivals come with a problem: a wound, a fracture, blindness, or simply old age and no one to feed them. Each animal is examined by a visiting veterinarian and treated before being introduced to the herd.",
          "Vaccination and deworming are scheduled through the year. Long-term patients are kept in a separate pen where they can be watched.",
          "Rescue calls come from nearby villages and from people who know the Goshala exists. Where transport is possible, the Trust brings the animal in.",
        ],
        highlights: [
          "Examination before introduction to the herd",
          "Scheduled vaccination and deworming",
          "Separate pens for long-term patients",
          "Rescue of abandoned and injured cattle",
        ],
        image: "/stock/goshala-vet.jpg",
        imageAlt: "Illustrative photograph of cattle resting in a pasture",
      },
      {
        slug: "volunteer-visits",
        name: "Volunteering and school visits",
        summary: "Feeding, cleaning and learning — a morning that changes how children see animals.",
        paragraphs: [
          "Volunteers come for a morning to help with feeding, cleaning and grooming, and leave having done something concrete rather than symbolic.",
          "School groups visit through the year. Children learn where milk comes from, why a cow is not a machine, and what it costs to keep an animal well.",
          "Volunteer slots are limited and must be booked in advance so the Goshala can plan fodder and supervision.",
        ],
        highlights: [
          "Morning volunteer slots, booked in advance",
          "School and college group visits",
          "Feeding, cleaning and grooming tasks",
          "Composting and kitchen-garden sessions",
        ],
        image: "/stock/goshala-visit.jpg",
        imageAlt: "Illustrative photograph of a farm visit",
      },
    ],
    tiers: [
      { amount: "₹500", label: "A week of fodder", text: "Green fodder and hay for one animal for a week." },
      { amount: "₹1,500", label: "A month of care", text: "Contributes to one animal's feed and supplements for a month." },
      { amount: "₹5,000", label: "Veterinary support", text: "Contributes towards treatment and vaccination for the herd." },
    ],
    gallery: [
      { src: "/stock/goshala-hero.jpg", alt: "Cows resting in the shaded shed at the Goshala" },
      { src: "/stock/goshala-fodder.jpg", alt: "Green fodder" },
      { src: "/stock/goshala-vet.jpg", alt: "A veterinary check" },
      { src: "/stock/goshala-visit.jpg", alt: "A visit to the Goshala" },
    ],
    faqs: [
      { q: "Can I visit the Goshala?", a: "Yes, by prior arrangement. Call 044-26860099 to book a morning slot; the Goshala is near Melkondaiyur, outside Ambattur." },
      { q: "Do you accept rescued cattle?", a: "Where space and funds allow. Call the office with the location and condition of the animal so the team can assess transport and treatment." },
      { q: "Can I sponsor fodder for a month?", a: "Yes. Fodder sponsorship is one of the most useful recurring donations because it is needed every single day." },
    ],
  },
  {
    slug: "comfort-care",
    name: "Pain & Palliative Care Centre",
    cardName: "Pain & Palliative Care",
    short: "An upcoming 50+ bedded centre for pain relief, nursing and family support for patients with serious illness. Opening 2027.",
    kicker: "Upcoming · opening 2027",
    year: "2027",
    icon: "hands",
    theme: { tint: "#e5edf7", accent: "#2b5486", deep: "#17324f" },
    image: "/stock/palliative-hero.jpg",
    imageAlt: "Architect's render of the planned Anandam Pain & Palliative Care Centre — a four-storey brick and concrete building with planted terraces and a shaded deck",
    intro: [
      "When an illness cannot be cured, families are usually offered two choices: a hospital corridor, or a bed at home that nobody is trained to manage. Pain, pressure sores, sleepless nights and a carer who is exhausted by week two are the result.",
      "Anandam's palliative work began inside the Home, with round-the-clock nursing for residents whose illness had gone beyond what a room and a carer could hold. The Pain & Palliative Care Centre is the Trust's next initiative: a 50+ bedded building on the Ambattur campus, opening in 2027.",
      "It is planned so that pain is treated, families are taught what to expect, and nobody spends their last weeks alone. Until the building opens, that care continues inside the Home with a nurse on site and doctors on call.",
    ],
    facts: [
      { label: "Opening", value: "2027" },
      { label: "Beds", value: "50+" },
      { label: "Care", value: "24 × 7" },
      { label: "Fee", value: "Free" },
    ],
    servicesTitle: "What the centre is being built to do.",
    services: [
      { title: "Nursing care", text: "Nurses on duty at all hours for medication, wound care and observation." },
      { title: "Dementia support", text: "Structured routines, orientation cues and trained staff for patients with memory loss." },
      { title: "Palliative support", text: "Pain management and comfort care for patients with advanced illness." },
      { title: "Physiotherapy", text: "Daily mobility work to keep patients moving for as long as possible." },
      { title: "Family involvement", text: "Families are welcome at any hour and kept informed of every change." },
      { title: "Nutrition", text: "Soft and liquid diets, and feeding support for patients who cannot eat unaided." },
    ],
    programs: [
      {
        slug: "nursing",
        name: "24-hour nursing",
        summary: "Medication, observation and a person awake and nearby through the night.",
        paragraphs: [
          "The difference between a home and a care centre is what happens at three in the morning. The centre is planned around a nurse on site through the night, with doctor support on call.",
          "Medication is charted and given on time. Vitals are recorded, changes are reported, and families are told the same day rather than at the next visit.",
          "Residents who can still walk are encouraged to, with support. Those who cannot are turned, repositioned and kept clean — the unglamorous work that prevents bedsores.",
        ],
        highlights: [
          "Nurse on site day and night",
          "Charted medication and vitals",
          "Pressure-area care and repositioning",
          "Same-day updates to families",
        ],
        image: "/stock/comfort-nursing.jpg",
        imageAlt: "Illustrative photograph of a nurse attending to a patient",
      },
      {
        slug: "dementia",
        name: "Dementia and memory care",
        summary: "Routines, cues and patience for residents living with memory loss.",
        paragraphs: [
          "Dementia care is mostly about reducing confusion. The same room, the same routine, the same faces and a large, clear clock do more than any single intervention.",
          "Staff are trained to redirect rather than argue, and to look for the unmet need behind difficult behaviour — pain, hunger, a full bladder, or fear.",
          "Families are part of the routine. Familiar photographs, songs and food help a resident hold on to who they are for longer.",
        ],
        highlights: [
          "Consistent routines and orientation cues",
          "Staff trained in redirection and de-escalation",
          "Family photographs and familiar music",
          "Monthly family conversations",
        ],
        image: "/generated/comfort-dementia.jpg",
        imageAlt: "Illustrative photograph of a calm room with natural light",
      },
      {
        slug: "palliative",
        name: "Palliative and end-of-life care",
        summary: "Comfort, pain relief and family support when cure is no longer the goal.",
        paragraphs: [
          "When an illness cannot be cured, care still has a purpose: to keep a person comfortable, and to keep their family informed and supported.",
          "The centre is planned with visiting doctors for pain management, and with families on what to expect and how to be present. Nobody dies alone in a corridor.",
          "That is the work the 50+ bedded building at Ambattur is being built for, and it is the reason the Trust is raising funds for it now.",
        ],
        highlights: [
          "Pain and symptom management with visiting doctors",
          "Family counselling and practical support",
          "Nobody left alone at the end of life",
          "50+ bedded centre opening in 2027",
        ],
        image: "/generated/comfort-palliative.jpg",
        imageAlt: "Illustrative photograph of hands held in comfort",
      },
    ],
    tiers: [
      { amount: "₹500", label: "A day of nursing", text: "Contributes to a day of round-the-clock nursing care." },
      { amount: "₹1,500", label: "A week of comfort", text: "Nursing, medication and meals for one patient for a week." },
      { amount: "₹5,000", label: "A month of dignity", text: "Contributes to a patient's monthly care at the centre." },
    ],
    gallery: [
      { src: "/stock/palliative-hero.jpg", alt: "Architect's render of the planned Pain & Palliative Care Centre building" },
      { src: "/stock/comfort-nursing.jpg", alt: "Nursing care" },
      { src: "/generated/comfort-dementia.jpg", alt: "A quiet room in the care centre" },
      { src: "/generated/comfort-palliative.jpg", alt: "A hand held in comfort" },
    ],
    faqs: [
      { q: "When does the centre open?", a: "The 50+ bedded building is planned to open in 2027. Until then, palliative and round-the-clock care continues inside the Home; call the office to discuss a patient." },
      { q: "How is admission decided?", a: "By medical need and the family's circumstances. Call the office on 044-26860099 and ask for the Pain & Palliative Care Centre; a doctor's assessment follows." },
      { q: "Is there a charge?", a: "No. The centre is free for families who cannot afford private care." },
      { q: "Can family stay overnight?", a: "Yes, a family member can stay with a patient, particularly in the first days and at the end of life." },
    ],
  },
];

export function getInitiative(slug: string) {
  return initiatives.find((i) => i.slug === slug);
}
