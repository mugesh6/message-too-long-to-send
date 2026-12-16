export type Story = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  category: string;
  initiativeSlug: string;
  image: string;
  imageAlt: string;
  readMinutes: number;
  body: string[];
  pullQuote: string;
};

export const stories: Story[] = [
  {
    slug: "the-teacher-who-came-back",
    title: "The teacher who came back",
    dek: "She sat in the third row of the tuition centre for four years. This year she stood at the front of it.",
    date: "2026-10-14",
    category: "Education",
    initiativeSlug: "education",
    image: "/stock/education-mentor.jpg",
    imageAlt: "Illustrative photograph of a student at a classroom desk",
    readMinutes: 4,
    body: [
      "The classroom is the same one she remembers: green boards, tube lights that hum, a window that lets in the noise of the street. What has changed is where she stands in it.",
      "She came to the tuition centre in Class 8, sent by a mother who could not help with homework and did not pretend otherwise. Her father drove an auto. There were three children and one income, and the arithmetic of school fees was done at the kitchen table every June.",
      "She was good at maths. It took a teacher two weeks to notice, because for the first fortnight she barely spoke. Once she started asking questions, she did not stop.",
      "The Trust paid her school fees from Class 9. She cleared her board examinations, took a degree in mathematics, and began teaching at a private school two bus stops away.",
      "This year she asked whether the tuition centre needed an evening teacher. It did.",
      "On a Tuesday in July she stood in front of a batch of sixteen children, most of them first-generation learners, and wrote a quadratic equation on the board. She told them the thing she wishes someone had told her in Class 8: that being behind is not the same as being unable.",
      "Her mother still does the arithmetic at the kitchen table. It looks different now.",
    ],
    pullQuote:
      "Being behind is not the same as being unable. It took me four years and one patient teacher to believe that.",
  },
  {
    slug: "a-room-with-a-name-on-the-door",
    title: "A room with a name on the door",
    dek: "For eleven years he slept wherever he could. At the Home he has a cot, a cupboard and a nameplate.",
    date: "2026-09-22",
    category: "Senior care",
    initiativeSlug: "senior-citizens-home",
    image: "/stock/home-ward.jpg",
    imageAlt: "Two residents on their beds in one of the Home's shared wards",
    readMinutes: 5,
    body: [
      "The first thing he asked for was a nail. Not a bed, not a meal — a nail, so that he could hang a photograph above his cot.",
      "He had worked for thirty years as a loader at a wholesale market in Chennai. When the work ended, the room he rented went with it. He spent eleven years moving between a nephew's house, a temple verandah and a rented bed in a men's shelter.",
      "He came to Anandam in 2019 through a social worker at a government hospital. The admission conversation took an hour, most of it about what he could still do for himself rather than what he needed.",
      "His room is small: a cot, a steel cupboard, a plastic chair and a window that faces the courtyard. On the wall above the cot there is a photograph of his mother, and beside it a calendar he marks every morning.",
      "He eats breakfast at seven, reads the Tamil paper until ten, and walks the courtyard in the evening with two other residents. On Fridays he watches a film in the common room and complains, reliably, about the songs.",
      "What he says he values most is not the food or the medical care, though he needs both. It is that nobody asks him when he is leaving.",
    ],
    pullQuote:
      "Here the door has my name on it. In eleven years, no door had my name on it.",
  },
  {
    slug: "twelve-weeks-one-sewing-machine",
    title: "Twelve weeks, one sewing machine",
    dek: "A tailoring course, a rented machine and a queue of neighbours who now pay for her blouses.",
    date: "2026-08-30",
    category: "Livelihoods",
    initiativeSlug: "women-empowerment",
    image: "/stock/women-tailoring.jpg",
    imageAlt: "Illustrative photograph of sewing thread and scissors",
    readMinutes: 4,
    body: [
      "The first thing she stitched was a straight line on a piece of scrap cloth. It took her forty minutes and it was crooked.",
      "She was thirty-four, had studied to Class 9, and had spent the previous decade doing domestic work in four houses a day. The income was steady and the work was not, and she wanted something she could do sitting down, at home, when her daughter came back from school.",
      "The women's wing runs a twelve-week basic tailoring course. Machines, thread, cloth and instruction are free. The batch she joined had eighteen women, most of them from the same few streets.",
      "By week six she had stitched a blouse. By week ten she had stitched four, and a neighbour had asked how much she charged. She had no idea, so the teacher sat with her and worked out the costing: cloth, thread, electricity, her time.",
      "She rents a machine for ₹700 a month. Her first month of orders brought in just over ₹4,000 — less than her domestic work, but done at home, in her own time.",
      "The wing still takes her calls. When a bridal order came in that she could not handle alone, she brought it to the tailoring room and finished it there with two other graduates.",
    ],
    pullQuote:
      "The machine costs me seven hundred rupees a month. The first month I earned four thousand. The maths is not difficult.",
  },
  {
    slug: "the-first-word",
    title: "The first word",
    dek: "He was six and had never spoken a word at school. In his second term he asked for water.",
    date: "2026-07-08",
    category: "Special education",
    initiativeSlug: "special-school",
    image: "/stock/special-therapy.jpg",
    imageAlt: "Illustrative photograph of a child working with colourful learning materials",
    readMinutes: 4,
    body: [
      "His mother had been told, by three different people, that he was 'not normal' and that she should stop expecting him to learn.",
      "He was six when he came to the Special School in 2023. He could sort objects by colour, remembered every route his mother took to the market, and did not speak. Not at school, not at home, not to his grandmother, who he followed everywhere.",
      "The assessment took two afternoons. The speech therapist found that he understood far more than he could say. The plan that followed was not ambitious: one word a week, chosen from things he actually wanted — water, biscuit, ball, Amma.",
      "The teaching was visual. A picture card, a spoken word, a hand guiding his to point. Repetition, and no pressure to perform in front of a group.",
      "In his second term, during a break, he walked to the teacher's desk and said the Tamil word for water. It was the first word anyone at the school had heard him speak.",
      "He is eight now. He speaks in short sentences, reads a little, and has a friend he plays with at break. His mother has stopped apologising for him in waiting rooms.",
      "The school's speech therapist sees eleven children a week. Most of them are on the same slow, unglamorous path: one word at a time, with a family learning alongside.",
    ],
    pullQuote:
      "He did not need a miracle. He needed someone to spend two afternoons finding out what he already understood.",
  },
  {
    slug: "medicines-that-do-not-stop-at-the-counter",
    title: "Medicines that do not stop at the counter",
    dek: "A free prescription is only free if the tablets are in the bag and someone checks whether they were taken.",
    date: "2026-06-19",
    category: "Healthcare",
    initiativeSlug: "medical-care",
    image: "/stock/medical-pharmacy.jpg",
    imageAlt: "Illustrative photograph of medicines and a thermometer",
    readMinutes: 3,
    body: [
      "The Medical Care Centre sees patients who have often stopped treatment before they arrive — not because it did not work, but because the tablets ran out and money ran out sooner.",
      "So the centre does two things that a normal outpatient clinic does not. It dispenses the medicines on site, free, before the patient leaves. And it keeps a record, so that the next visit starts with what happened after the last one.",
      "The pharmacist explains dosage in Tamil, writes it on the box in large letters for patients who read slowly, and asks them to repeat it back.",
      "A monthly review looks at which medicines run out most often, and the stock is adjusted. When something is unavailable, the desk says so rather than sending the patient away to find out for themselves.",
      "None of this is dramatic. It is the difference between a consultation that ends at the door and care that continues past it.",
    ],
    pullQuote:
      "A prescription the patient cannot fill is not treatment. It is paperwork.",
  },
  {
    slug: "a-herd-not-counted-in-litres",
    title: "A herd not counted in litres",
    dek: "At Hari Goshala no animal is kept for milk. The only measure is whether it is well.",
    date: "2026-05-11",
    category: "Animal care",
    initiativeSlug: "hari-goshala",
    image: "/stock/goshala-hero.jpg",
    imageAlt: "Illustrative photograph of cattle in a field",
    readMinutes: 4,
    body: [
      "The Goshala near Thirukondayur receives animals that have stopped being useful to someone: too old to plough, too injured to walk, a calf abandoned at a market.",
      "The first task on arrival is a veterinary examination. Some animals need weeks of wound care. Some are blind, or lame, and will stay for the rest of their lives.",
      "The Trust does not sell milk and does not sell animals. Fodder is partly grown on its own land and partly bought, which makes the Goshala one of the most predictable costs on the campus and therefore one of the easiest to underfund.",
      "A morning at the Goshala is mostly logistics: water, fodder, cleaning, and a head count that confirms every animal is standing.",
      "School groups visit through the year. The lesson is deliberately plain: an animal that cannot give you anything still deserves to be fed.",
    ],
    pullQuote:
      "An animal that cannot give you anything still deserves to be fed. That is the whole argument.",
  },
];

export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  category: "Programmes" | "Fundraising" | "Events" | "Reports";
  excerpt: string;
  body: string[];
  image: string;
  imageAlt: string;
};

export const news: NewsItem[] = [
  {
    slug: "palliative-centre-design",
    title: "Palliative Care Centre: land identified, design under way",
    date: "2026-11-18",
    category: "Programmes",
    excerpt:
      "The Trust's next wing will provide comfort care and family support for patients with serious illness. Plans are with the architects.",
    body: [
      "The Palliative Care Centre planned for 2027 has moved from intention to paperwork. Land has been identified and the Trust is working with architects on a single-storey design with eight beds, a family room and a quiet garden.",
      "The centre will provide pain and symptom management, respite for families caring at home, and end-of-life care for people who would otherwise spend their last weeks in a general ward.",
      "Until it opens, palliative support continues inside the Comfort Care Centre. Donors who want to contribute to the building fund can call the office on 044-26860099.",
    ],
    image: "/generated/comfort-palliative.jpg",
    imageAlt: "Illustration of hands held in comfort",
  },
  {
    slug: "special-school-therapy-room",
    title: "A second therapy room at the Special School",
    date: "2026-10-02",
    category: "Programmes",
    excerpt:
      "A donated room has been fitted out for occupational therapy, easing the waiting list for sensory and motor support.",
    body: [
      "The Special School has converted a storeroom into a second therapy room, fitted with a sensory corner, a therapy mat and storage for the school's teaching aids.",
      "The new room halves the waiting time for occupational therapy sessions. Children who were seen once a fortnight can now be seen weekly.",
      "The school still needs a part-time occupational therapist. Anyone qualified and interested can contact the office.",
    ],
    image: "/stock/special-learning.jpg",
    imageAlt: "Illustration of children's learning blocks",
  },
  {
    slug: "comfort-care-two-years",
    title: "Comfort Care Centre completes two years",
    date: "2026-09-12",
    category: "Programmes",
    excerpt:
      "Two years of round-the-clock nursing, dementia support and palliative care — and what the team has learned.",
    body: [
      "The Comfort Care Centre opened in 2024 for elders who need continuous care and cannot afford a private nursing home. Two years on, it is full, and the waiting list is the clearest argument for the Palliative Care Centre.",
      "The team's biggest lesson has been about families: staying in touch daily, not only at discharge, prevents most of the crises that bring residents back to hospital.",
      "A family room, where relatives can stay overnight, is used almost every night.",
    ],
    image: "/stock/comfort-nursing.jpg",
    imageAlt: "Illustration of a nurse at work",
  },
  {
    slug: "board-exam-revision",
    title: "Board exam revision classes begin for Classes 10 and 12",
    date: "2026-09-01",
    category: "Programmes",
    excerpt:
      "Evening revision batches, model papers and one-to-one doubt sessions run until the public examinations in March.",
    body: [
      "The tuition centre has started its annual revision programme for Class 10 and Class 12 students. Batches run six evenings a week, with model papers every Saturday and individual doubt sessions on Sundays.",
      "Last year's revision programme was attended by students from nine schools in and around Ambattur. Attendance is free and open to students already enrolled at the centre.",
      "Volunteers who can teach maths, science or English for two hours a week are welcome. Call the office to be added to the roster.",
    ],
    image: "/stock/education-books.jpg",
    imageAlt: "Illustration of school books",
  },
  {
    slug: "goshala-monsoon-fodder",
    title: "Monsoon fodder appeal for Hari Goshala",
    date: "2026-08-20",
    category: "Fundraising",
    excerpt:
      "Green fodder becomes scarce and expensive between October and December. The Goshala is stockpiling hay now.",
    body: [
      "Every monsoon the price of green fodder rises and the supply becomes unreliable. The Goshala is buying dry hay in advance so that the herd's feed does not depend on the week's market.",
      "A donation of ₹5,000 covers roughly a month of fodder for one animal. Recurring monthly support is more useful than a single large gift, because the herd eats every day.",
      "Fodder can also be donated in kind. Call the office to arrange delivery to the Goshala near Thirukondayur.",
    ],
    image: "/stock/goshala-fodder.jpg",
    imageAlt: "Illustration of a green fodder field",
  },
  {
    slug: "deepavali-orders",
    title: "Deepavali orders open at the women's wing",
    date: "2026-08-05",
    category: "Events",
    excerpt:
      "Aari blouses, gift hampers and bakery boxes made by trainees — order before the first week of October.",
    body: [
      "The women's wing is taking Deepavali orders for aari work, tailored garments and bakery hampers. Every order is produced by trainees and graduates, who are paid for the pieces they complete.",
      "Orders can be placed at the campus in Ambattur or by calling 044-26860099. Bulk orders for companies are welcome and can be invoiced.",
      "Last date for orders is the first week of October, so that the work can be finished without pushing the trainees past their class hours.",
    ],
    image: "/stock/women-aari.jpg",
    imageAlt: "Illustration of colourful embroidery thread",
  },
  {
    slug: "kallikuppam-health-camp",
    title: "Health camp covers four streets in Kallikuppam",
    date: "2026-07-15",
    category: "Events",
    excerpt:
      "Blood pressure, sugar and vision screening, with follow-up appointments booked on the spot.",
    body: [
      "A one-day health camp in Kallikuppam screened residents for blood pressure, blood sugar and vision, and referred patients needing further investigation to the Medical Care Centre.",
      "The camp was staffed by the centre's doctor and nurses, with volunteers handling registration and translation. Follow-up appointments were booked before people left.",
      "Camps are held every few months in different streets around the campus. Local self-help groups can request one by calling the office.",
    ],
    image: "/stock/medical-camp.jpg",
    imageAlt: "Illustration of a doctor examining a patient",
  },
  {
    slug: "annual-report-2025-26",
    title: "Annual report 2025–26 published",
    date: "2026-06-30",
    category: "Reports",
    excerpt:
      "Programme numbers, audited accounts and the year's priorities, available from the Trust office.",
    body: [
      "The Trust's annual report for 2025–26 is now available. It covers programme numbers, audited accounts, donor acknowledgements and the plans for the Palliative Care Centre.",
      "The report is printed in limited numbers. To request a copy, write to anandamtrust2003@gmail.com or call 044-26860099.",
      "Donors who need a receipt or a utilisation statement for a specific gift can request one from the office at any time.",
    ],
    image: "/stock/education-books.jpg",
    imageAlt: "Illustration of a stack of books",
  },
];

export type Newsletter = {
  slug: string;
  issue: string;
  title: string;
  date: string;
  summary: string;
  highlights: string[];
};

export const newsletters: Newsletter[] = [
  {
    slug: "2026-11",
    issue: "Issue 24",
    title: "Eight beds, one garden",
    date: "November 2026",
    summary:
      "The Palliative Care Centre design, a second therapy room, and a morning at the Goshala before the rains.",
    highlights: [
      "Inside the palliative care design: eight beds and a family room",
      "Special School waiting time halved",
      "Monsoon fodder appeal",
    ],
  },
  {
    slug: "2026-08",
    issue: "Issue 23",
    title: "The Deepavali workshop",
    date: "August 2026",
    summary:
      "Aari frames out, bakery trays in. The women's wing prepares for its busiest eight weeks of the year.",
    highlights: [
      "Deepavali orders and what a trainee earns per piece",
      "Class 10 results and the revision programme",
      "Volunteer spotlight: the Sunday doubt sessions",
    ],
  },
  {
    slug: "2026-05",
    issue: "Issue 22",
    title: "Summers are hardest in the kitchen",
    date: "May 2026",
    summary:
      "Three hundred and thirty meals a day, in May, with the power cutting out. A look at the Home's kitchen.",
    highlights: [
      "How the kitchen plans a week of meals",
      "Special diets for diabetes and recovery",
      "A donor's gift of two new refrigerators",
    ],
  },
  {
    slug: "2026-02",
    issue: "Issue 21",
    title: "Nine schools, one hall",
    date: "February 2026",
    summary:
      "Board exam season at the tuition centre, and what happens to students who do not clear on the first attempt.",
    highlights: [
      "Revision batches and model papers",
      "The catch-up programme for Class 8 entrants",
      "College applications: the paperwork nobody explains",
    ],
  },
  {
    slug: "2025-11",
    issue: "Issue 20",
    title: "Two years of comfort care",
    date: "November 2025",
    summary:
      "What round-the-clock nursing has taught the team, and why families are part of the care plan.",
    highlights: [
      "A night shift at the Comfort Care Centre",
      "Dementia care: routines over restrictions",
      "The case for the Palliative Care Centre",
    ],
  },
  {
    slug: "2025-08",
    issue: "Issue 19",
    title: "The herd in the monsoon",
    date: "August 2025",
    summary:
      "Hari Goshala through the rains: fodder, foot rot, and a calf that arrived at the gate.",
    highlights: [
      "Monsoon veterinary care",
      "Fodder costs, explained",
      "School visits resume",
    ],
  },
];

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: "Home" | "Education" | "Health" | "Women" | "Goshala" | "Campus";
  span?: "wide" | "tall";
};

export const gallery: GalleryItem[] = [
  { src: "/stock/home-hero.jpg", alt: "Residents bowing in a moment of respect during a morning gathering in the hall of the Home", caption: "Morning pranam, before the day begins", category: "Home", span: "wide" },
  { src: "/stock/home-library.jpg", alt: "Two residents reading and choosing books among the shelves of the Home's library", caption: "The library corner, open all day", category: "Home" },
  { src: "/stock/home-chess.jpg", alt: "Four residents around a chess board at a round table in the common room", caption: "Chess after breakfast", category: "Home" },
  { src: "/stock/home-ward-women.jpg", alt: "Residents seated and resting in the women's ward, with a carer at the door", caption: "The women's ward", category: "Home" },
  { src: "/stock/home-ward.jpg", alt: "Two residents on their beds in one of the men's wards", caption: "The men's ward", category: "Home" },
  { src: "/stock/home-nursing.jpg", alt: "A carer in gloves and mask helping a resident to dress beside his bed", caption: "Morning care, bed by bed", category: "Health" },
  { src: "/stock/home-physio.jpg", alt: "An attendant operating a Pulsatron therapy unit while a resident lies on the treatment table", caption: "Physiotherapy, twice a week", category: "Health" },
  { src: "/stock/home-clinic.jpg", alt: "A resident seated at the clinic counter while a nurse checks her notes, medicine shelves behind", caption: "The clinic desk", category: "Health" },
  { src: "/stock/education-hero.jpg", alt: "Children in a classroom in India", caption: "The tuition centre, Class 6 batch", category: "Education", span: "tall" },
  { src: "/stock/education-tuition.jpg", alt: "A hand writing in a notebook", caption: "Model papers on a Saturday", category: "Education" },
  { src: "/stock/education-books.jpg", alt: "A stack of school books", caption: "The annual book and uniform kit", category: "Education" },
  { src: "/stock/education-mentor.jpg", alt: "A student at a desk in a classroom", caption: "Doubt session, one to one", category: "Education" },
  { src: "/stock/medical-hero.jpg", alt: "Clinical equipment on a treatment table", caption: "The outpatient room", category: "Health" },
  { src: "/stock/medical-opd.jpg", alt: "A clinic waiting area with chairs", caption: "Nine o'clock at the clinic", category: "Health", span: "wide" },
  { src: "/stock/medical-pharmacy.jpg", alt: "Medicines and a thermometer", caption: "The free pharmacy", category: "Health" },
  { src: "/stock/medical-camp.jpg", alt: "A doctor examining a patient", caption: "A camp in Kallikuppam", category: "Health" },
  { src: "/stock/special-hero.jpg", alt: "A child building with colourful blocks", caption: "Learning through play", category: "Education" },
  { src: "/stock/special-learning.jpg", alt: "Hands sorting toy blocks", caption: "Sensory session", category: "Education" },
  { src: "/stock/special-therapy.jpg", alt: "A child with learning materials", caption: "The therapy room", category: "Education" },
  { src: "/stock/special-family.jpg", alt: "A family sitting together at home", caption: "Parent workshop", category: "Education" },
  { src: "/stock/women-hero.jpg", alt: "Women working at sewing machines", caption: "The tailoring room", category: "Women", span: "wide" },
  { src: "/stock/women-tailoring.jpg", alt: "Thread, scissors and sewing tools", caption: "Materials for a new batch", category: "Women" },
  { src: "/stock/women-aari.jpg", alt: "Colourful embroidery thread", caption: "Aari work in progress", category: "Women" },
  { src: "/stock/women-bakery.jpg", alt: "Freshly baked bread", caption: "The bakery unit's morning bake", category: "Women" },
  { src: "/stock/women-hygiene.jpg", alt: "Hands working at a loom", caption: "The utility block", category: "Women" },
  { src: "/stock/goshala-hero.jpg", alt: "Cattle standing in a field", caption: "The herd at Thirukondayur", category: "Goshala", span: "tall" },
  { src: "/stock/goshala-fodder.jpg", alt: "A green fodder field being worked", caption: "Fodder, grown and bought", category: "Goshala" },
  { src: "/stock/goshala-visit.jpg", alt: "Children in a field", caption: "A school visit", category: "Goshala" },
  { src: "/stock/comfort-hero.jpg", alt: "An older person's hand held in another hand", caption: "Comfort care", category: "Home" },
  { src: "/stock/comfort-nursing.jpg", alt: "A nurse at work in a care setting", caption: "Night shift", category: "Home" },
  { src: "/generated/comfort-dementia.jpg", alt: "A quiet sunlit room with an armchair", caption: "A room with a view of the courtyard", category: "Home" },
  { src: "/generated/comfort-palliative.jpg", alt: "A hand held in comfort", caption: "Palliative support", category: "Home" },
  { src: "/stock/campus-building.jpg", alt: "The red-tiled Anandam building and its nameboard seen from the road", caption: "The campus on Padi Main Road", category: "Campus", span: "wide" },
];
