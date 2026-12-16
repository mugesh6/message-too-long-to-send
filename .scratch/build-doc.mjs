import { readFile, writeFile, mkdir } from "node:fs/promises";

const pages = JSON.parse(await readFile(".scratch/content.json", "utf8"));

// The impact counters render 0 until their client-side animation runs; use the published figures.
const statsSrc = await readFile("src/content/site.ts", "utf8");
const stats = [...statsSrc.matchAll(/\{ value: (\d+), suffix: "([^"]*)", label: "([^"]*)"[^}]*\}/g)].map(
  ([full, v, suffix, label]) => ({
    label: label.toLowerCase(),
    compact: full.includes('format: "compact"'),
    text: full.includes('format: "compact"')
      ? `${(Number(v) / 1e6).toFixed(1).replace(/\.0$/, "")}M${suffix}`
      : v.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + suffix,
  }),
);
const findStat = (label) => {
  const key = (label || "").trim().toLowerCase();
  if (!key) return null;
  return stats.find((st) => st.label === key) || stats.find((st) => st.label.startsWith(key) || key.startsWith(st.label)) || null;
};

for (const pg of pages) {
  const blocks = pg.blocks;
  blocks.forEach((b, i) => {
    const bare = b.text.match(/^0\s*\+?$/);
    if (bare) {
      for (let j = i - 1; j >= Math.max(0, i - 3); j--) {
        const hit = findStat(blocks[j].text);
        if (hit) { b.text = hit.text; return; }
      }
      return;
    }
    const withLabel = b.text.match(/^0\s*\+?\s+(.+)$/);
    if (withLabel) {
      const rest = withLabel[1].trim();
      const own = findStat(rest);
      if (own) { b.text = `${own.text} ${rest}`; return; }
      for (let j = i - 1; j >= Math.max(0, i - 3); j--) {
        const hit = findStat(blocks[j].text);
        if (hit) { b.text = `${hit.text} ${rest}`; return; }
      }
    }
  });
}

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const isLabel = (t) => t.length <= 58 && !/[.!?]$/.test(t);

function blockHtml(b) {
  const t = esc(b.text);
  if (b.kind.startsWith("h")) {
    const level = Math.min(4, Math.max(2, Number(b.kind.slice(1))));
    return `<h${level} class="s">${t}</h${level}>`;
  }
  const stat = b.text.match(/^((?:₹)?[\d][\d,.]*(?:M)?(?:\+)?)\s+([A-Z][\s\S]*)$/);
  if (stat && stat[2].length <= 46 && !/[.!?]$/.test(stat[2]))
    return `<p class="tx"><b class="v">${esc(stat[1])}</b> ${esc(stat[2])}</p>`;
  if (b.kind === "li") return `<p class="li">${t}</p>`;
  if (isLabel(b.text)) return `<p class="lbl">${t}</p>`;
  return `<p class="tx">${t}</p>`;
}

const words = pages.reduce(
  (a, p) => a + p.blocks.reduce((n, b) => n + b.text.split(/\s+/).filter(Boolean).length, 0),
  0,
);

const date = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

const tocItem = (p, i) => `<li><span class="n">${String(i + 1).padStart(2, "0")}</span>
      <span class="t">${esc(p.label)}<em>${esc(p.path)}</em></span></li>`;
const half = Math.ceil(pages.length / 2);
const toc = `<table class="cols"><tr>
    <td><ol>${pages.slice(0, half).map((p, i) => tocItem(p, i)).join("")}</ol></td>
    <td class="gutter"></td>
    <td><ol>${pages.slice(half).map((p, i) => tocItem(p, i + half)).join("")}</ol></td>
  </tr></table>`;

const body = pages
  .map(
    (p, i) => `<section class="page" id="p${i + 1}">
  <header class="ph">
    <span class="pn">${String(i + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}</span>
    <h1 class="pt">${esc(p.label)}</h1>
    <p class="pp">${esc(p.path)}</p>
    ${p.description ? `<p class="pd"><span>Meta description</span> ${esc(p.description)}</p>` : ""}
  </header>
  <div class="pb">
    ${p.blocks.map(blockHtml).join("\n    ")}
  </div>
</section>`,
  )
  .join("\n");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Anandam Trust — website content, page by page</title>
<style>
@font-face { font-family: "Anandam Sans"; font-weight: 100 900; src: url("../public/fonts/anandam/inter-tight-normal-latin.woff2") format("woff2"); }
@font-face { font-family: "Anandam Serif"; font-weight: 200 800; src: url("../public/fonts/anandam/newsreader-normal-latin.woff2") format("woff2"); }

@page {
  size: A4;
  margin: 20mm 18mm 18mm 18mm;
  @top-left { content: string(section); font: 500 7.5pt "Anandam Sans"; color: #5a6779; letter-spacing: .06em; text-transform: uppercase; }
  @top-right { content: "Anandam Trust · website content"; font: 500 7.5pt "Anandam Sans"; color: #5a6779; letter-spacing: .06em; text-transform: uppercase; }
  @bottom-right { content: counter(page); font: 500 8pt "Anandam Sans"; color: #142b49; }
  @bottom-left { content: "Text only · no images"; font: 400 7.5pt "Anandam Sans"; color: #5f6b7e; }
}
@page :first { margin: 0; @top-left { content: none } @top-right { content: none } @bottom-right { content: none } @bottom-left { content: none } }

html { -weasy-hyphens: none; }
body { margin: 0; font-family: "Anandam Sans", "DejaVu Sans", sans-serif; color: #33425c; font-size: 9.6pt; line-height: 1.55; }

/* cover */
.cover { page: first; width: 210mm; height: 297mm; box-sizing: border-box; padding: 30mm 22mm 20mm; background: #fffcf5; display: block; page-break-after: always; }
.cover .rule { width: 34mm; height: 3px; background: #f5b942; margin-bottom: 10mm; }
.cover .eyebrow { font-size: 8.5pt; letter-spacing: .22em; text-transform: uppercase; color: #254a91; font-weight: 600; }
.cover h1 { font-family: "Anandam Serif", serif; font-weight: 500; font-size: 40pt; line-height: 1.04; color: #142b49; margin: 6mm 0 0; letter-spacing: -.01em; }
.cover h1 em { font-style: italic; color: #254a91; }
.cover .sub { margin-top: 7mm; font-size: 11pt; line-height: 1.5; color: #47536b; max-width: 118mm; }
.cover .facts { margin-top: 16mm; display: flex; gap: 0; border-top: 1px solid #e8e2d3; border-bottom: 1px solid #e8e2d3; }
.cover .facts div { flex: 1; padding: 5mm 0 4.5mm; }
.cover .facts div + div { border-left: 1px solid #e8e2d3; padding-left: 6mm; }
.cover .facts b { display: block; font-family: "Anandam Serif", serif; font-size: 20pt; color: #142b49; font-weight: 600; line-height: 1.1; }
.cover .facts span { display: block; font-size: 7.5pt; letter-spacing: .1em; text-transform: uppercase; color: #5a6779; margin-top: 1.5mm; }
.cover .note { margin-top: 12mm; font-size: 8.6pt; color: #47536b; max-width: 120mm; line-height: 1.6; }
.cover .foot { position: absolute; bottom: 20mm; left: 22mm; right: 22mm; font-size: 8pt; color: #5a6779; display: flex; justify-content: space-between; }

/* contents */
.toc { page-break-after: always; }
.toc h2 { font-family: "Anandam Serif", serif; font-weight: 500; font-size: 22pt; color: #142b49; margin: 0 0 2mm; }
.toc .lead { font-size: 9.5pt; color: #47536b; margin: 0 0 5mm; }
.toc table.cols { width: 100%; border-collapse: collapse; }
.toc table.cols td { width: 47%; vertical-align: top; padding: 0; }
.toc table.cols td.gutter { width: 6%; }
.toc ol { list-style: none; margin: 0; padding: 0; }
.toc li { display: flex; gap: 2.6mm; padding: 1.15mm 0; border-bottom: .4px solid #efe9dc; }
.toc .n { font-size: 7.5pt; color: #7d6a44; font-variant-numeric: tabular-nums; padding-top: .8mm; }
.toc .t { font-size: 8.8pt; color: #142b49; font-weight: 500; }
.toc .t em { display: block; font-style: normal; font-size: 7.4pt; color: #5f6b7e; letter-spacing: .01em; }

/* page sections */
.page { break-before: page; }
.page:first-of-type { break-before: auto; }
.ph { border-bottom: 2px solid #142b49; padding-bottom: 3.5mm; margin-bottom: 5mm; }
.ph .pn { font-size: 7.4pt; letter-spacing: .16em; color: #7d6a44; font-weight: 600; }
.ph .pt { string-set: section content(); font-family: "Anandam Serif", serif; font-size: 17pt; line-height: 1.15; color: #142b49; font-weight: 500; margin: 1.5mm 0 1mm; }
.ph .pp { font-size: 8pt; color: #254a91; margin: 0; letter-spacing: .02em; }
.ph .pd { font-size: 8pt; color: #47536b; margin: 2.5mm 0 0; padding-left: 3mm; border-left: 2px solid #e8e2d3; }
.ph .pd span { font-size: 6.8pt; letter-spacing: .12em; text-transform: uppercase; color: #5f6b7e; display: block; }

.pb h2.s, .pb h3.s, .pb h4.s { font-family: "Anandam Serif", serif; color: #142b49; font-weight: 500; break-after: avoid; }
.pb h2.s { font-size: 13pt; margin: 6mm 0 1.8mm; line-height: 1.25; }
.pb h3.s { font-size: 10.6pt; margin: 4.5mm 0 1.2mm; }
.pb h4.s { font-size: 9.6pt; margin: 3.5mm 0 1mm; }
.pb p { margin: 0 0 1.9mm; }
.pb p.tx { color: #33425c; font-size: 9.4pt; }
.pb p.li { padding-left: 4mm; position: relative; color: #33425c; }
.pb b.v { color: #142b49; font-weight: 600; }
.pb p.li::before { content: "—"; position: absolute; left: 0; color: #9a8452; }
.pb p.lbl { font-size: 7.6pt; letter-spacing: .12em; text-transform: uppercase; color: #254a91; font-weight: 600; margin: 4mm 0 1.2mm; break-after: avoid; }
.pb p.lbl + p.tx, .pb p.lbl + p.li { margin-top: 0; }
@media screen {
  body { max-width: 100%; overflow-wrap: break-word; }
  .cover { width: auto; height: auto; padding: 18mm 14mm 12mm; }
  .cover .foot { position: static; margin-top: 16mm; }
  .toc table.cols td, .toc table.cols tr { display: block; width: auto; }
  .toc table.cols td.gutter { display: none; }
  .page { break-before: auto; margin: 14mm 6mm 0; }
  .toc, .cover { margin: 0 6mm; }
}
@media screen and (min-width: 900px) {
  .toc table.cols td { display: table-cell; width: 47%; }
  .toc table.cols td.gutter { display: table-cell; width: 6%; }
}
.toc .t em, .ph .pp, .ph .pd { overflow-wrap: anywhere; }
.meta { font-size: 8pt; color: #5a6779; margin-top: 6mm; border-top: .4px solid #efe9dc; padding-top: 2mm; }
</style>
</head>
<body>

<div class="cover">
  <div class="rule"></div>
  <div class="eyebrow">Anandam Trust · Ambattur, Chennai</div>
  <h1>Every word on the website,<br><em>page by page.</em></h1>
  <p class="sub">The complete text content of anandamoldagehome.org — all ${pages.length} public pages, in the order a visitor meets them, with no images, styling or code.</p>
  <div class="facts">
    <div><b>${pages.length}</b><span>Pages</span></div>
    <div><b>${words.toLocaleString("en-IN")}</b><span>Words</span></div>
    <div><b>7</b><span>Initiatives</span></div>
  </div>
  <p class="note">Each page begins with its name, its address on the site and the meta description a search engine shows. Headings appear larger, body text in full, and the short labels that sit above a heading (such as “Who we are”) in small capitals.</p>
  <div class="foot"><span>Content export · ${date}</span><span>Text only</span></div>
</div>

<div class="toc">
  <h2>Contents</h2>
  <p class="lead">In site order: the home page first, then the Trust, the seven initiatives, giving, the media pages and the policies.</p>
  ${toc}
</div>

${body}

</body>
</html>
`;

await mkdir("reports", { recursive: true });
await writeFile("reports/anandam-website-content.html", html);
console.log(`html written · ${pages.length} pages · ${words} words`);
