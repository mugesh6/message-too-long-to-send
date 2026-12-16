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
    title: "Four months, one sewing machine",
    dek: "A tailoring course, a rented machine and a queue of neighbours who now pay for her blouses.",
    date: "2026-08-30",
    category: "Livelihoods",
    initiativeSlug: "women-empowerment",
    image: "/stock/women-tailoring.jpg",
    imageAlt: "A trainee stitching at an industrial machine while the instructor guides her hands",
    readMinutes: 4,
    body: [
      "The first thing she stitched was a straight line on a piece of scrap cloth. It took her forty minutes and it was crooked.",
      "She was thirty-four, had studied to Class 9, and had spent the previous decade doing domestic work in four houses a day. The income was steady and the work was not, and she wanted something she could do sitting down, at home, when her daughter came back from school.",
      "The Women Empowerment initiative runs a four-month basic tailoring course. Machines, thread, cloth and instruction are free. The batch she joined had eighteen women, most of them from the same few streets.",
      "By week six she had stitched a blouse. By week ten she had stitched four, and a neighbour had asked how much she charged. She had no idea, so the teacher sat with her and worked out the costing: cloth, thread, electricity, her time.",
      "She rents a machine for ₹700 a month. Her first month of orders brought in just over ₹4,000 — less than her domestic work, but done at home, in her own time.",
      "The initiative still takes her calls. When a bridal order came in that she could not handle alone, she brought it to the tailoring room and finished it there with two other graduates.",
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
    imageAlt: "A child balancing on a board in the school's sensory room, lit by coloured spots",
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
    imageAlt: "Two pharmacists at the dispensary window with a patient",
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
    imageAlt: "Cows resting in the shaded shed at Anandam Hari Goshala",
    readMinutes: 4,
    body: [
      "The Goshala near Melkondaiyur receives animals that have stopped being useful to someone: too old to plough, too injured to walk, a calf abandoned at a market.",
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
    title: "Pain & Palliative Care Centre: 50+ beds, design under way",
    date: "2026-11-18",
    category: "Programmes",
    excerpt:
      "The Trust's next initiative will provide pain relief, nursing and family support for patients with serious illness — 50+ beds, opening in 2027.",
    body: [
      "The Pain & Palliative Care Centre planned for 2027 has moved from intention to drawings. Architects have designed a four-storey brick and concrete building with planted terraces and a shaded deck at the top, sized for 50+ beds.",
      "The centre will provide pain and symptom management, respite for families caring at home, and end-of-life care for people who would otherwise spend their last weeks in a general ward.",
      "Until it opens, palliative support continues inside the Home. Donors who want to contribute to the building fund can call the office on 044-26860099.",
    ],
    image: "/stock/palliative-hero.jpg",
    imageAlt: "Architect's render of the planned four-storey Pain & Palliative Care Centre",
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
    imageAlt: "Children at bright blue and green desks beneath the alphabet chart",
  },
  {
    slug: "comfort-care-two-years",
    title: "Comfort Care Centre completes two years",
    date: "2026-09-12",
    category: "Programmes",
    excerpt:
      "Two years of round-the-clock nursing, dementia support and palliative care — and what the team has learned.",
    body: [
      "The Comfort Care Centre opened in 2024 for elders who need continuous care and cannot afford a private nursing home. Two years on, it is full, and the waiting list is the clearest argument for the 50+ bedded Pain & Palliative Care Centre.",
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
      "Fodder can also be donated in kind. Call the office to arrange delivery to the Goshala near Melkondaiyur.",
    ],
    image: "/stock/goshala-fodder.jpg",
    imageAlt: "Illustration of a green fodder field",
  },
  {
    slug: "deepavali-orders",
    title: "Deepavali orders open at the Women Empowerment initiative",
    date: "2026-08-05",
    category: "Events",
    excerpt:
      "Aari blouses, gift hampers and bakery boxes made by trainees — order before the first week of October.",
    body: [
      "The Women Empowerment initiative is taking Deepavali orders for aari work, tailored garments and bakery hampers. Every order is produced by trainees and graduates, who are paid for the pieces they complete.",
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
  /** The publication period, shown as the edition's heading. */
  period: string;
  summary: string;
  /** Google Drive link to the edition's PDF; opens in a new tab. */
  url: string;
  /** ISO date of the period's start, used only to sort the archive newest first. */
  sortDate?: string;
  /** Fields kept from earlier saves so older stored content still renders. */
  issue?: string;
  title?: string;
  date?: string;
  highlights?: string[];
  pdf?: string;
};

export const newsletters: Newsletter[] = [
  {
    slug: "2026-sep-nov",
    period: "September – November 2026",
    summary:
      "Three months across the campus: the Home and its wards, the tuition centre, the clinic, the Women Empowerment initiative and the goshala, with the costs and numbers behind each update.",
    url: "https://drive.google.com/file/d/1gZBQdB8Kb6LClq9UgHXFgU5HfNgYo2zF/view?usp=sharing",
    sortDate: "2026-09-01",
  },
  {
    slug: "2026-jun-aug",
    period: "June – August 2026",
    summary:
      "The school year opening at the tuition centre, the clinic's monsoon caseload, and a full quarter of work at the Women Empowerment initiative.",
    url: "https://drive.google.com/file/d/1zseHjwi3JJGM58lIOA04RkdUNUxef4YF/view?usp=sharing",
    sortDate: "2026-06-01",
  },
  {
    slug: "2026-mar-may",
    period: "March – May 2026",
    summary:
      "Exam season at the tuition centre, the summer kitchen at the Home, and the goshala's fodder plan going into the rains.",
    url: "https://drive.google.com/file/d/1eHR-vo9Z_tn7rNRLgKa2m4jVwxIkeFI7/view?usp=sharing",
    sortDate: "2026-03-01",
  },
  {
    slug: "2024-oct-dec",
    period: "October – December 2024",
    summary:
      "The Deepavali season at the Women Empowerment initiative, festival days at the Home, and the year closing across every programme.",
    url: "https://drive.google.com/file/d/18zYksd1SmBQBlhKfDOCRNDbtUoANYmBw/view?usp=sharing",
    sortDate: "2024-10-01",
  },
  {
    slug: "2024-jul-sep",
    period: "July – September 2024",
    summary:
      "The new school year at the tuition centre, the clinic's outreach camps, and the herd through the first rains.",
    url: "https://drive.google.com/file/d/11pxwdGigbEUCu0WwagT_g2zvN7MwHX81/view?usp=sharing",
    sortDate: "2024-07-01",
  },
  {
    slug: "2024-mar-jun",
    period: "March – June 2024",
    summary:
      "Results season at the tuition centre, the summer kitchen, and a full quarter of updates from every initiative of the Trust.",
    url: "https://drive.google.com/file/d/1z2MxdaDKgk1zmsIEcHmf0CE-_MzeSUIB/view?usp=sharing",
    sortDate: "2024-03-01",
  },
  {
    slug: "2023-oct-2024-jan",
    period: "October 2023 – January 2024",
    summary:
      "The year-end at the Home, the tuition centre's revision batches, and the goshala's winter fodder.",
    url: "https://drive.google.com/file/d/1UZg08qXAf152NOdv9M0j3mPEGGx8ZFRf/view?usp=sharing",
    sortDate: "2023-10-01",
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
  { src: "/stock/education-classroom.jpg", alt: "Girls in uniform studying at their desks in a classroom", caption: "The afternoon batch", category: "Education", span: "tall" },
  { src: "/stock/education-tuition.jpg", alt: "A teacher with young children at blue desks in the evening class", caption: "Evening tuition", category: "Education" },
  { src: "/stock/education-computer-1.jpg", alt: "A teacher helping a boy at a computer in the lab", caption: "Computer class", category: "Education" },
  { src: "/stock/education-books.jpg", alt: "A student reading at a table in the library", caption: "The reading room", category: "Education" },
  { src: "/stock/education-snack.jpg", alt: "A teacher carrying a box of snacks past the children", caption: "The evening snack", category: "Education" },
  { src: "/stock/education-blackboard.jpg", alt: "A student writing a poem on the classroom blackboard", caption: "Poem of the week", category: "Education" },
  { src: "/stock/medical-hero.jpg", alt: "The medical centre's staff lined up outside the building under its name board", caption: "The team at the door", category: "Health" },
  { src: "/stock/medical-consult.jpg", alt: "A doctor at her desk with a patient across from her", caption: "A consultation", category: "Health" },
  { src: "/stock/medical-opd.jpg", alt: "A doctor writing a prescription for a patient", caption: "Writing the prescription", category: "Health" },
  { src: "/stock/medical-reception.jpg", alt: "A patient handing a paper across the reception counter", caption: "The reception counter", category: "Health", span: "wide" },
  { src: "/stock/medical-pharmacy.jpg", alt: "Pharmacists at the dispensary window with a patient", caption: "The dispensary window", category: "Health" },
  { src: "/stock/medical-pharmacy-window.jpg", alt: "A pharmacist handing a slip to an elderly woman at the window", caption: "Medicines at the window", category: "Health" },
  { src: "/stock/medical-physio.jpg", alt: "A physiotherapist setting a shortwave diathermy machine for a patient", caption: "Physiotherapy", category: "Health" },
  { src: "/stock/medical-ultrasound.jpg", alt: "The ultrasound machine and printer in the scan room", caption: "The scan room", category: "Health" },
  { src: "/stock/medical-camp.jpg", alt: "A doctor examining a patient", caption: "A camp in Kallikuppam", category: "Health" },
  { src: "/stock/special-hero.jpg", alt: "A teacher talking to students at their desks in front of a painted wall", caption: "At the front of the class", category: "Education" },
  { src: "/stock/special-learning.jpg", alt: "Children at blue and green desks under the alphabet chart", caption: "Under the alphabet chart", category: "Education" },
  { src: "/stock/special-therapy.jpg", alt: "A child on a balance board in the sensory room, lit by coloured spots", caption: "The sensory room", category: "Education" },
  { src: "/stock/special-family.jpg", alt: "A teacher holding a red hoop out to a child", caption: "A turn with the hoop", category: "Education" },
  { src: "/stock/special-art.jpg", alt: "A boy colouring a tree with a green crayon on the floor", caption: "Colouring a tree", category: "Education" },
  { src: "/stock/special-drawing.jpg", alt: "A teacher helping a boy with a drawing at his desk", caption: "One to one at the desk", category: "Education" },
  { src: "/stock/special-group.jpg", alt: "Children and a teacher around purple tables making crafts", caption: "Craft hour", category: "Education" },
  { src: "/stock/special-computer.jpg", alt: "A teacher helping students along a row of computers", caption: "The computer row", category: "Education", span: "wide" },
  { src: "/stock/special-music.jpg", alt: "A student playing the mridangam drum", caption: "A drum lesson", category: "Education" },
  { src: "/stock/women-hero.jpg", alt: "The Women Empowerment team on stage at the 23rd Annual Day celebration", caption: "Annual Day, 23rd year", category: "Women", span: "wide" },
  { src: "/stock/women-tailoring.jpg", alt: "Trainees at a row of sewing machines in the tailoring room", caption: "The tailoring room", category: "Women" },
  { src: "/stock/women-aari.jpg", alt: "A trainer and a trainee working aari embroidery on a green frame", caption: "Aari work, in the round", category: "Women" },
  { src: "/stock/women-bakery.jpg", alt: "Two bakers shaping cookie dough on the steel table in the bakery unit", caption: "The bakery unit's morning bake", category: "Women" },
  { src: "/stock/women-fashion.jpg", alt: "Trainees cutting cloth and stitching in the fashion designing room", caption: "A fashion designing session", category: "Women" },
  { src: "/stock/women-hygiene.jpg", alt: "Two women cutting pads on the floor of the diaper cum sanitary napkin unit", caption: "The diaper unit", category: "Women" },
  { src: "/stock/goshala-hero.jpg", alt: "Cows resting in the shed at the Goshala", caption: "The herd at Melkondaiyur", category: "Goshala", span: "tall" },
  { src: "/stock/goshala-fodder.jpg", alt: "A green fodder field being worked", caption: "Fodder, grown and bought", category: "Goshala" },
  { src: "/stock/goshala-visit.jpg", alt: "Children in a field", caption: "A school visit", category: "Goshala" },
  { src: "/stock/comfort-hero.jpg", alt: "An older person's hand held in another hand", caption: "Comfort care at the Home", category: "Home" },
  { src: "/stock/comfort-nursing.jpg", alt: "A nurse at work in a care setting", caption: "Night shift", category: "Home" },
  { src: "/generated/comfort-dementia.jpg", alt: "A quiet sunlit room with an armchair", caption: "A room with a view of the courtyard", category: "Home" },
  { src: "/generated/comfort-palliative.jpg", alt: "A hand held in comfort", caption: "Palliative support", category: "Home" },
  { src: "/stock/campus-building.jpg", alt: "The red-tiled Anandam building and its nameboard seen from the road", caption: "The campus on Padi Main Road", category: "Campus", span: "wide" },
];
