import { writeFile } from "node:fs/promises";

const BASE = "http://127.0.0.1:3000";

const initiativeSlugs = [
  "senior-citizens-home", "education", "medical-care", "special-school",
  "women-empowerment", "hari-goshala", "comfort-care",
];
const storySlugs = [
  "the-teacher-who-came-back", "a-room-with-a-name-on-the-door", "twelve-weeks-one-sewing-machine",
  "the-first-word", "medicines-that-do-not-stop-at-the-counter", "a-herd-not-counted-in-litres",
];
const newsSlugs = [
  "palliative-centre-design", "special-school-therapy-room", "comfort-care-two-years", "board-exam-revision",
  "goshala-monsoon-fodder", "deepavali-orders", "kallikuppam-health-camp", "annual-report-2025-26",
];

const routes = [
  ["/", "Home"],
  ["/about", "About the Trust"],
  ["/initiatives", "Initiatives"],
  ...initiativeSlugs.map((s) => [`/initiatives/${s}`, `Initiative · ${s}`]),
  ["/impact", "Impact"],
  ["/donate", "Donate"],
  ["/get-involved", "Get involved"],
  ["/volunteer", "Volunteer"],
  ["/celebrate", "Celebrate"],
  ["/csr", "CSR partnerships"],
  ["/contact", "Contact"],
  ["/gallery", "Gallery"],
  ["/news", "News & updates"],
  ...newsSlugs.map((s) => [`/news/${s}`, `News · ${s}`]),
  ["/stories", "Stories"],
  ...storySlugs.map((s) => [`/stories/${s}`, `Story · ${s}`]),
  ["/newsletters", "Newsletters"],
  ["/policies/privacy", "Privacy policy"],
  ["/policies/terms", "Terms of use"],
  ["/policies/refund", "Refund policy"],
  ["/credits", "Credits & sources"],
  ["/search", "Search"],
];

const ENT = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  rsquo: "\u2019", lsquo: "\u2018", ldquo: "\u201c", rdquo: "\u201d",
  ndash: "\u2013", mdash: "\u2014", hellip: "\u2026", rupee: "\u20b9",
  copy: "\u00a9", middot: "\u00b7", bull: "\u2022", deg: "\u00b0",
  times: "\u00d7", rarr: "\u2192", check: "\u2713",
};

function decode(s) {
  return s.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (m, g) => {
    if (g[0] === "#") {
      const code = g[1] === "x" || g[1] === "X" ? parseInt(g.slice(2), 16) : parseInt(g.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENT[g] ?? m;
  });
}

const MARK = "\u0001";

function blocks(html) {
  let s = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<head[\s\S]*?<\/head>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<(span|dt|dd|p|div|em|strong|b)\b[^>]*class="[^"]*sr-only[^"]*"[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<button[^>]*>[\s\S]*?<\/button>/gi, (m) => m.replace(/<[^>]+>/g, " ").trim() ? m : " ");

  s = s
    .replace(/<h([1-6])[^>]*>/gi, `\n${MARK}H$1 ${MARK}`)
    .replace(/<\/(h[1-6])>/gi, "\n")
    .replace(/<(p|blockquote|figcaption|dt|dd|summary|caption)[^>]*>/gi, `\n${MARK}T ${MARK}`)
    .replace(/<t[dh][^>]*>/gi, " ")
    .replace(/<\/t[dh]>/gi, " \u00b7 ")
    .replace(/<\/(p|blockquote|figcaption|dt|dd|summary|caption|div|section|article|ul|ol|table|tr)>/gi, "\n")
    .replace(/<li[^>]*>/gi, `\n${MARK}L ${MARK}`)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ");

  s = decode(s);

  const out = [];
  for (const raw of s.split("\n")) {
    let kind = "t";
    let line = raw;
    const m = line.match(new RegExp(`^\\s*${MARK}([HLT])([0-9]?)\\s*${MARK}([\\s\\S]*)$`));
    if (m) {
      kind = m[1] === "H" ? `h${m[2]}` : m[1] === "L" ? "li" : "p";
      line = m[3];
    }
    line = line.replace(/[\u0001]/g, "").replace(/[ \t\u00a0]+/g, " ").replace(/\s+([.,;:!?])/g, "$1").replace(/\s*\u00b7\s*$/, "").trim();
    if (!line) continue;
    if (/^[·•|\-–—/·]+$/.test(line)) continue;
    if (/^\d(\s\d)*$/.test(line) && line.length <= 5) continue;
    // a gift-card price starts its own item when a new sentence follows it
    for (const part of line.split(/(?<=[a-z0-9])\s(?=\u20b9[\d,]+ [A-Z])/g)) {
      const t = part.trim().replace(/\s*\u00b7\s*$/, "");
      if (t) out.push({ kind, text: t });
    }
  }

  // responsive layouts repeat the same copy: keep the first occurrence of a line
  const seen = new Set();
  const dedup = [];
  for (const b of out) {
    if (/^\d{2}\s*\/\s*\d{2}$/.test(b.text)) continue;
    const key = b.text.toLowerCase();
    if (key.length > 10 || b.kind.startsWith("h")) {
      if (seen.has(key)) continue;
      seen.add(key);
    }
    const prev = dedup[dedup.length - 1];
    // a stat value followed by its label reads as one line: "35 yrs of service"
    if (prev && !b.kind.startsWith("h") && !prev.kind.startsWith("h") &&
        /^[\u20b9\d]/.test(prev.text) && prev.text.length <= 12 &&
        b.text.length <= 40 && !/[.!?:]$/.test(b.text)) {
      prev.text = `${prev.text} ${b.text}`;
      continue;
    }
    dedup.push(b);
  }
  return dedup;
}

async function grab(path) {
  const res = await fetch(BASE + path, { headers: { "user-agent": "content-export" } });
  const html = await res.text();
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const docTitle = decode(((html.match(/<title>([\s\S]*?)<\/title>/i) || [null, ""])[1] || "").replace(/<[^>]+>/g, " ")).trim();
  const desc = decode(((html.match(/<meta name="description" content="([^"]*)"/i) || [null, ""])[1] || "")).trim();
  return {
    path,
    status: res.status,
    docTitle,
    description: desc,
    blocks: blocks(mainMatch ? mainMatch[1] : html),
  };
}

const pages = [];
for (const [path, label] of routes) {
  try {
    const p = await grab(path);
    p.label = label;
    pages.push(p);
    console.error(`${p.status} ${path} ${p.blocks.length}`);
  } catch (e) {
    console.error(`FAIL ${path} ${e.message}`);
    pages.push({ path, label, status: 0, docTitle: "", description: "", blocks: [] });
  }
}

await writeFile(".scratch/content.json", JSON.stringify(pages, null, 2));
console.error(`pages: ${pages.length} blocks: ${pages.reduce((a, p) => a + p.blocks.length, 0)}`);
