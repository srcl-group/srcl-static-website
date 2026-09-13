// One-off importer: merges docs/Project List_SRCL - Sheet1.csv into lib/projects.ts.
// Matches CSV projects against the existing curated register by title similarity;
// matches get their CSV districts unioned in, non-matches become new completed entries.
// Not wired into npm scripts — rerun manually if the CSV changes.
import fs from "node:fs";

const csv = fs.readFileSync("docs/Project List_SRCL - Sheet1.csv", "utf8");
const tsPath = "lib/projects.ts";
const ts = fs.readFileSync(tsPath, "utf8");

function parseCSV(t) {
  const rows = [];
  let f = [], cur = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) {
      if (c === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; }
      else cur += c;
    } else {
      if (c === '"') q = true;
      else if (c === ",") { f.push(cur); cur = ""; }
      else if (c === "\n") { f.push(cur); rows.push(f); f = []; cur = ""; }
      else if (c === "\r") { /* skip */ }
      else cur += c;
    }
  }
  if (cur || f.length) { f.push(cur); rows.push(f); }
  return rows;
}

const DISTRICT_ID_BY_NAME = {
  "barguna": "borguna", "barisal": "barishal", "bhola": "bhola", "jhalokati": "jhalokati",
  "patuakhali": "patuakhali", "pirojpur": "pirojpur", "bandarban": "bandarban",
  "brahamanbaria": "brahmanbaria", "chandpur": "chandpur", "chattogram": "chattogram",
  "cumilla": "cumilla", "cox's bazar": "coxs-bazar", "feni": "feni",
  "khagrachhari": "khagrachari", "lakshmipur": "lakshmipur", "noakhali": "noakhali",
  "rangamati": "rangamati", "dhaka": "dhaka", "faridpur": "faridpur", "gazipur": "gazipur",
  "gopalganj": "gopalganj", "kishoreganj": "kishorganj", "madaripur": "madaripur",
  "manikganj": "manikganj", "munshiganj": "munshiganj", "narayanganj": "narayanganj",
  "narsingdi": "narsingdi", "rajbari": "rajbari", "shariatpur": "shariatpur",
  "tangail": "tangail", "bagerhat": "bagerhat", "chuadanga": "chuadanga",
  "jashore": "jashore", "jhenaidah": "jhinaidaha", "khulna": "khulna", "kushtia": "kushtia",
  "magura": "magura", "meherpur": "meherpur", "narail": "narail", "satkhira": "shatkhira",
  "jamalpur": "jamalpur", "mymensingh": "mymensingh", "netrakona": "netrokona",
  "sherpur": "sherpur", "bogra": "bogura", "joypurhat": "jaipurhat", "naogaon": "naogaon",
  "natore": "nator", "chapai nawabganj": "chapainawabganj", "pabna": "pabna",
  "rajshahi": "rajshahi", "sirajganj": "sirajganj", "dinajpur": "dinajpur",
  "gaibandha": "gaibandha", "lalmonirhat": "lalmonirhat", "nilphamari": "nilfamari",
  "panchagarh": "panchagarh", "rangpur": "rangpur", "kurigram": "kurigram",
  "thakurgaon": "thakurgaon", "habiganj": "habiganj", "maulvibazar": "maulvibazar",
  "sunamganj": "sunamganj", "sylhet": "sylhet",
};

const rows = parseCSV(csv).slice(1);
let dist = "";
const projects = new Map(); // name -> Set(districtId)
for (const r of rows) {
  const ds = (r[3] || "").trim();
  const name = (r[4] || "").trim();
  if (ds) dist = ds;
  if (!name) continue;
  const id = DISTRICT_ID_BY_NAME[dist.toLowerCase()];
  if (!id) { console.error("UNMAPPED DISTRICT:", dist); continue; }
  if (!projects.has(name)) projects.set(name, new Set());
  projects.get(name).add(id);
}

function norm(s) {
  return s.toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\bproject\b|\bfor\b|\bof\b|\bthe\b|\band\b/g, " ")
    .replace(/\s+/g, " ").trim();
}
function tokens(s) { return new Set(norm(s).split(" ").filter((w) => w.length > 3)); }
function jaccard(a, b) {
  const A = tokens(a), B = tokens(b);
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / (A.size + B.size - inter || 1);
}

const slugs = [...ts.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const titles = [...ts.matchAll(/title:\s*\n?\s*"([\s\S]*?)"/g)].map((m) => m[1].replace(/\s+/g, " ").trim());
const distArrays = [...ts.matchAll(/districts:\s*(\[[^\]]*\])/g)].map((m) =>
  [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]),
);
const existing = slugs.map((s, i) => ({
  slug: s,
  title: titles[i],
  districts: new Set(distArrays[i] || []),
}));

const THEME_RULES = [
  [/\beia\b|environmental impact|esia|chemical godown|redmin/i, "ecology"],
  [/\bgis\b|natural capital mapping|land cover/i, "gis"],
  [/drone|remote sensing|topographical/i, "remote-sensing"],
  [/highway|road|bridge|upgrad|widening|bypass/i, "infrastructure"],
  [/water supply|\bwtp\b|\bdtw\b|sanitation|drinking water|pond|wash\b|salinity/i, "water"],
  [/climate|\bcbop\b|\bsia\b/i, "climate"],
  [/day.?care|women|gender|training module|\biga\b|income.generating/i, "socio-economic"],
  [/cattle|livestock|fisheries|aquaculture|jute|agricultur/i, "agriculture"],
  [/jail|building|construction|office|complex|hostel|quarter|hospital|academy|college|museum|library|residential|godown/i, "infrastructure"],
];
function themeFor(name) {
  for (const [re, theme] of THEME_RULES) if (re.test(name)) return theme;
  return "infrastructure";
}

const THEME_IMAGE = {
  infrastructure: ["/assets/hero/rhd-infrastructure.jpg", "Public infrastructure works in Bangladesh."],
  water: ["/assets/hero/sanitation.jpg", "Rural water supply and sanitation infrastructure in Bangladesh."],
  climate: ["/assets/hero/impact-assessment-3.jpg", "Environmental and climate field assessment in Bangladesh."],
  ecology: ["/assets/projects/redmin-eia.jpg", "Industrial and environmental site assessment in Bangladesh."],
  agriculture: ["/assets/hero/iga.jpg", "Rural livelihood and agriculture community in Bangladesh."],
  gis: ["/assets/projects/gis-sufal-forest.jpg", "GIS field survey and mapping work in Bangladesh."],
  "remote-sensing": ["/assets/hero/aerial-drone-survey.jpg", "Aerial drone survey fieldwork in Bangladesh."],
  "socio-economic": ["/assets/projects/iga-women-training.jpg", "Community training and capacity-building session in Bangladesh."],
};

function slugify(name) {
  return name.toLowerCase()
    .replace(/["“”‘’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .split("-").slice(0, 8).join("-");
}
function escTs(s) {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

const DISTRICT_EN_BY_ID = Object.fromEntries(
  Object.entries(DISTRICT_ID_BY_NAME).map(([name, id]) => [id, name.replace(/(^|\s)\S/g, (c) => c.toUpperCase())]),
);

const matched = [];
const newEntries = [];
const usedSlugs = new Set(slugs);

for (const [name, distSet] of projects) {
  let best = null, bestScore = 0;
  for (const e of existing) {
    const score = norm(e.title) === norm(name) ? 1 : jaccard(name, e.title);
    if (score > bestScore) { bestScore = score; best = e; }
  }
  if (bestScore >= 0.72) {
    const add = [...distSet].filter((d) => !best.districts.has(d));
    if (add.length) matched.push({ slug: best.slug, add });
    continue;
  }
  const districts = [...distSet];
  const theme = themeFor(name);
  const [image, imageAlt] = THEME_IMAGE[theme];
  let slug = slugify(name);
  let n = 2;
  while (usedSlugs.has(slug)) slug = `${slugify(name)}-${n++}`;
  usedSlugs.add(slug);
  const location = districts.length === 0
    ? "All over Bangladesh"
    : districts.length <= 3
      ? districts.map((d) => DISTRICT_EN_BY_ID[d]).join(", ")
      : `${districts.length} Districts, Bangladesh`;
  newEntries.push({ slug, title: name.trim(), location, theme, image, imageAlt, districts });
}

console.log(`Matched (district-union): ${matched.length}`);
console.log(`New entries: ${newEntries.length}`);

// --- Apply district-union edits ---
let out = ts;
for (const { slug, add } of matched) {
  const slugIdx = out.indexOf(`slug: "${slug}"`);
  if (slugIdx === -1) { console.error("slug not found for edit:", slug); continue; }
  const distMatch = /districts:\s*(\[[^\]]*\])/.exec(out.slice(slugIdx, slugIdx + 3000));
  if (!distMatch) { console.error("districts field not found for:", slug); continue; }
  const existingIds = [...distMatch[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  const merged = [...new Set([...existingIds, ...add])];
  const newArr = `[${merged.map((d) => `"${d}"`).join(", ")}]`;
  const absStart = slugIdx + distMatch.index;
  const absEnd = absStart + distMatch[0].length;
  out = out.slice(0, absStart) + `districts: ${newArr}` + out.slice(absEnd);
}

// --- Append new entries ---
function entryTs(e) {
  const districtsStr = e.districts.length
    ? `[${e.districts.map((d) => `"${d}"`).join(", ")}]`
    : "[]";
  return `  {
    slug: "${e.slug}",
    title: "${escTs(e.title)}",
    client: "Government of Bangladesh", // ponytail: CSV has no client column, generic default
    location: "${escTs(e.location)}",
    status: "completed",
    summary: "${escTs(e.title)}",
    image: "${e.image}",
    imageAlt: "${e.imageAlt}",
    theme: "${e.theme}",
    districts: ${districtsStr},
  },`;
}

const banner = `\n  // ───────────── CSV import (2026 project register update) ─────────────\n`;
const insertion = banner + newEntries.map(entryTs).join("\n") + "\n";
const closeIdx = out.lastIndexOf("];");
out = out.slice(0, closeIdx) + insertion + out.slice(closeIdx);

fs.writeFileSync(tsPath, out, "utf8");
console.log("Wrote", tsPath);
