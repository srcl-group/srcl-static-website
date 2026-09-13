# District Impact Map Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the `ImpactBand` homepage section with a two-column "SRCL by the numbers" block — stats on the left, an interactive 64-district Bangladesh SVG map on the right that highlights districts where SRCL has worked and reveals project details on hover/click.

**Architecture:** RSC-first. A server wrapper (`ImpactMap`) keeps the dark band and composes a server stats column + a client map island. The map island renders an inline SVG (geometry generated once from a reference asset), holds hover/selection state, and shows a tooltip + a detail panel. No external map/geo libraries.

**Tech Stack:** Next.js 16 (App Router, React 19, React Compiler on, Turbopack), Tailwind v4 (CSS-first `@theme` tokens), `motion/react` for animation, TypeScript.

## Global Constraints

- This Next.js has breaking changes vs. training data. Before writing app code, consult `srcl-web/node_modules/next/dist/docs/` (per `srcl-web/AGENTS.md`).
- All commands run inside `srcl-web/`.
- No new npm dependencies.
- **No em-dashes in any visible copy** (English or Bangla) — brand rule. Em-dashes in code/comments are fine.
- Every animation must have a `prefers-reduced-motion` fallback via `useReducedMotion()` from `motion/react`.
- Server→Client boundary: pass only serializable data (strings, numbers, arrays/objects of those) into `"use client"` components — never functions or components.
- Use Canopy color tokens (`--color-*` in `globals.css`); no inline hex except inside the generated geometry file. Section background is `bg-forest-deep`.
- Text uses the component type roles (`.font-data-display`, `.font-data-label`, `.font-body-md`, etc.), not raw Tailwind font utilities.
- WCAG 2.1 AA: visible `:focus-visible`, semantic roles, a text alternative for the map.
- **No git:** `F:\Work Station\SRCL` is not a git repository. Each task ends with a **Checkpoint** (run the listed verification) instead of a commit. Do not run `git`.
- **No unit-test runner exists.** Data integrity is verified by `node` validation scripts and the TypeScript build (`npm run build`); UI is verified by `npm run build` + `npm run lint` + Playwright driving the dev server. This is the project's established verification path.

---

## File Structure

New:
- `srcl-web/scripts/generate-map-geo.mjs` — one-shot generator: reads the reference asset, emits `lib/bd-geo.ts`.
- `srcl-web/scripts/validate-map-data.mjs` — data integrity check (runs with plain `node`).
- `srcl-web/lib/bd-geo.ts` — generated: `BD_VIEWBOX`, `DistrictId` union, `BD_DISTRICT_GEO`.
- `srcl-web/lib/districts.ts` — `District` interface + `DISTRICTS` (en/bn names).
- `srcl-web/lib/district-projects.ts` — derived selectors over `PROJECTS`.
- `srcl-web/components/impact/ImpactMap.tsx` — server wrapper (replaces `ImpactBand` in the slot).
- `srcl-web/components/impact/MapStats.tsx` — server, left column stats.
- `srcl-web/components/impact/DistrictMapClient.tsx` — client island, holds state.
- `srcl-web/components/impact/DistrictMap.tsx` — presentational SVG.
- `srcl-web/components/impact/MapTooltip.tsx` — hover label.
- `srcl-web/components/impact/DistrictPanel.tsx` — selected-district project list.

Edited:
- `srcl-web/lib/projects.ts` — add `districts: DistrictId[]` to `Project` + populate all entries.
- `srcl-web/lib/i18n/en.ts`, `srcl-web/lib/i18n/bn.ts` — add `impact.map` strings.
- `srcl-web/app/[lang]/page.tsx` — swap `ImpactBand` → `ImpactMap`.

Removed:
- `srcl-web/components/impact/ImpactBand.tsx` (superseded). `CountUp.tsx` is kept and reused.

Reference asset (already present at repo root): `F:\Work Station\SRCL\bd-districts-raw.json` — `{ viewBox, groups:[{region, paths[]}], labels:[{name,x,y}] }`, 64 of each.

---

## Task 1: Generate district geometry (`lib/bd-geo.ts`)

**Files:**
- Create: `srcl-web/scripts/generate-map-geo.mjs`
- Create (generated output): `srcl-web/lib/bd-geo.ts`

**Interfaces:**
- Produces: `export const BD_VIEWBOX: string`; `export type DistrictId = "dhaka" | … (64 literals)`; `export interface DistrictGeo { paths: string[]; label: { x: number; y: number } }`; `export const BD_DISTRICT_GEO: Record<DistrictId, DistrictGeo>`.
- The 64 ids are the slugified reference region names. Slug rule: `lowercase`, strip apostrophes, non-alphanumerics → `-`, trim. e.g. `"Cox's Bazar"` → `coxs-bazar`, `"Kishorganj"` → `kishorganj`.

- [ ] **Step 1: Write the generator script**

Create `srcl-web/scripts/generate-map-geo.mjs`:

```js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAW = path.resolve(__dirname, "../../bd-districts-raw.json");
const OUT = path.resolve(__dirname, "../lib/bd-geo.ts");

const slug = (name) =>
  name.toLowerCase().replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Round every number inside an SVG path string to an integer to shrink output.
const roundPath = (d) => d.replace(/-?\d+\.\d+/g, (m) => String(Math.round(parseFloat(m))));

const data = JSON.parse(fs.readFileSync(RAW, "utf8"));
const labelByName = new Map(data.labels.map((l) => [slug(l.name), { x: Math.round(+l.x), y: Math.round(+l.y) }]));

const entries = data.groups.map((g) => {
  const id = slug(g.region);
  const label = labelByName.get(id) ?? { x: 0, y: 0 };
  const paths = g.paths.map(roundPath);
  return { id, label, paths };
});

if (entries.length !== 64) throw new Error(`Expected 64 districts, got ${entries.length}`);

const ids = entries.map((e) => e.id);
const union = ids.map((id) => `"${id}"`).join(" | ");

const body = entries
  .map(
    (e) =>
      `  "${e.id}": { paths: [${e.paths.map((p) => JSON.stringify(p)).join(", ")}], label: { x: ${e.label.x}, y: ${e.label.y} } },`,
  )
  .join("\n");

const out = `// GENERATED by scripts/generate-map-geo.mjs from bd-districts-raw.json. Do not edit by hand.
export const BD_VIEWBOX = ${JSON.stringify(data.viewBox)};

export type DistrictId = ${union};

export interface DistrictGeo {
  paths: string[];
  label: { x: number; y: number };
}

export const BD_DISTRICT_GEO: Record<DistrictId, DistrictGeo> = {
${body}
};
`;

fs.writeFileSync(OUT, out);
console.log(`Wrote ${OUT} with ${entries.length} districts.`);
```

- [ ] **Step 2: Run the generator**

Run: `node scripts/generate-map-geo.mjs`
Expected: `Wrote …/lib/bd-geo.ts with 64 districts.`

- [ ] **Step 3: Sanity-check the output compiles and has 64 keys**

Run: `node -e "const t=require('fs').readFileSync('lib/bd-geo.ts','utf8'); const keys=[...t.matchAll(/\"([a-z0-9-]+)\":\s*\{ paths:/g)].map(m=>m[1]); console.log('keys',keys.length); console.log('has coxs-bazar', keys.includes('coxs-bazar'));"`
Expected: `keys 64` and `has coxs-bazar true`

- [ ] **Step 4: Checkpoint**

Run: `npx tsc --noEmit -p tsconfig.json` (the generated file must type-check standalone)
Expected: no errors referencing `lib/bd-geo.ts`.

---

## Task 2: District metadata (`lib/districts.ts`)

**Files:**
- Create: `srcl-web/lib/districts.ts`

**Interfaces:**
- Consumes: `DistrictId` from `./bd-geo`.
- Produces: `export interface District { id: DistrictId; en: string; bn: string }`; `export const DISTRICTS: readonly District[]` (all 64); `export const DISTRICT_BY_ID: Record<DistrictId, District>`.

- [ ] **Step 1: Write the data file**

Create `srcl-web/lib/districts.ts`:

```ts
import type { DistrictId } from "./bd-geo";

export interface District {
  id: DistrictId;
  en: string;
  bn: string;
}

export const DISTRICTS: readonly District[] = [
  { id: "dhaka", en: "Dhaka", bn: "ঢাকা" },
  { id: "naogaon", en: "Naogaon", bn: "নওগাঁ" },
  { id: "kurigram", en: "Kurigram", bn: "কুড়িগ্রাম" },
  { id: "lalmonirhat", en: "Lalmonirhat", bn: "লালমনিরহাট" },
  { id: "feni", en: "Feni", bn: "ফেনী" },
  { id: "khagrachari", en: "Khagrachhari", bn: "খাগড়াছড়ি" },
  { id: "rangamati", en: "Rangamati", bn: "রাঙ্গামাটি" },
  { id: "noakhali", en: "Noakhali", bn: "নোয়াখালী" },
  { id: "chandpur", en: "Chandpur", bn: "চাঁদপুর" },
  { id: "lakshmipur", en: "Lakshmipur", bn: "লক্ষ্মীপুর" },
  { id: "cumilla", en: "Cumilla", bn: "কুমিল্লা" },
  { id: "brahmanbaria", en: "Brahmanbaria", bn: "ব্রাহ্মণবাড়িয়া" },
  { id: "chattogram", en: "Chattogram", bn: "চট্টগ্রাম" },
  { id: "borguna", en: "Barguna", bn: "বরগুনা" },
  { id: "patuakhali", en: "Patuakhali", bn: "পটুয়াখালী" },
  { id: "jhalokati", en: "Jhalokathi", bn: "ঝালকাঠি" },
  { id: "pirojpur", en: "Pirojpur", bn: "পিরোজপুর" },
  { id: "bhola", en: "Bhola", bn: "ভোলা" },
  { id: "barishal", en: "Barishal", bn: "বরিশাল" },
  { id: "chuadanga", en: "Chuadanga", bn: "চুয়াডাঙ্গা" },
  { id: "kushtia", en: "Kushtia", bn: "কুষ্টিয়া" },
  { id: "meherpur", en: "Meherpur", bn: "মেহেরপুর" },
  { id: "jashore", en: "Jashore", bn: "যশোর" },
  { id: "shatkhira", en: "Satkhira", bn: "সাতক্ষীরা" },
  { id: "magura", en: "Magura", bn: "মাগুরা" },
  { id: "narail", en: "Narail", bn: "নড়াইল" },
  { id: "jhinaidaha", en: "Jhenaidah", bn: "ঝিনাইদহ" },
  { id: "bagerhat", en: "Bagerhat", bn: "বাগেরহাট" },
  { id: "khulna", en: "Khulna", bn: "খুলনা" },
  { id: "shariatpur", en: "Shariatpur", bn: "শরীয়তপুর" },
  { id: "madaripur", en: "Madaripur", bn: "মাদারীপুর" },
  { id: "gopalganj", en: "Gopalganj", bn: "গোপালগঞ্জ" },
  { id: "faridpur", en: "Faridpur", bn: "ফরিদপুর" },
  { id: "munshiganj", en: "Munshiganj", bn: "মুন্সিগঞ্জ" },
  { id: "tangail", en: "Tangail", bn: "টাঙ্গাইল" },
  { id: "narsingdi", en: "Narsingdi", bn: "নরসিংদী" },
  { id: "rajbari", en: "Rajbari", bn: "রাজবাড়ী" },
  { id: "narayanganj", en: "Narayanganj", bn: "নারায়ণগঞ্জ" },
  { id: "manikganj", en: "Manikganj", bn: "মানিকগঞ্জ" },
  { id: "kishorganj", en: "Kishoreganj", bn: "কিশোরগঞ্জ" },
  { id: "gazipur", en: "Gazipur", bn: "গাজীপুর" },
  { id: "habiganj", en: "Habiganj", bn: "হবিগঞ্জ" },
  { id: "maulvibazar", en: "Maulvibazar", bn: "মৌলভীবাজার" },
  { id: "sylhet", en: "Sylhet", bn: "সিলেট" },
  { id: "netrokona", en: "Netrokona", bn: "নেত্রকোণা" },
  { id: "sherpur", en: "Sherpur", bn: "শেরপুর" },
  { id: "jamalpur", en: "Jamalpur", bn: "জামালপুর" },
  { id: "mymensingh", en: "Mymensingh", bn: "ময়মনসিংহ" },
  { id: "bandarban", en: "Bandarban", bn: "বান্দরবান" },
  { id: "nator", en: "Natore", bn: "নাটোর" },
  { id: "pabna", en: "Pabna", bn: "পাবনা" },
  { id: "sirajganj", en: "Sirajganj", bn: "সিরাজগঞ্জ" },
  { id: "jaipurhat", en: "Joypurhat", bn: "জয়পুরহাট" },
  { id: "bogura", en: "Bogura", bn: "বগুড়া" },
  { id: "chapainawabganj", en: "Chapainawabganj", bn: "চাঁপাইনবাবগঞ্জ" },
  { id: "rajshahi", en: "Rajshahi", bn: "রাজশাহী" },
  { id: "dinajpur", en: "Dinajpur", bn: "দিনাজপুর" },
  { id: "nilfamari", en: "Nilphamari", bn: "নীলফামারী" },
  { id: "gaibandha", en: "Gaibandha", bn: "গাইবান্ধা" },
  { id: "thakurgaon", en: "Thakurgaon", bn: "ঠাকুরগাঁও" },
  { id: "panchagarh", en: "Panchagarh", bn: "পঞ্চগড়" },
  { id: "rangpur", en: "Rangpur", bn: "রংপুর" },
  { id: "sunamganj", en: "Sunamganj", bn: "সুনামগঞ্জ" },
  { id: "coxs-bazar", en: "Cox's Bazar", bn: "কক্সবাজার" },
];

export const DISTRICT_BY_ID = Object.fromEntries(
  DISTRICTS.map((d) => [d.id, d]),
) as Record<DistrictId, District>;
```

- [ ] **Step 2: Verify every id matches a geometry key (no typos)**

Run: `node -e "const fs=require('fs'); const geo=fs.readFileSync('lib/bd-geo.ts','utf8'); const keys=new Set([...geo.matchAll(/\"([a-z0-9-]+)\":\s*\{ paths:/g)].map(m=>m[1])); const d=fs.readFileSync('lib/districts.ts','utf8'); const ids=[...d.matchAll(/id:\s*\"([a-z0-9-]+)\"/g)].map(m=>m[1]); const missing=ids.filter(i=>!keys.has(i)); console.log('district entries',ids.length,'missing geo',missing);"`
Expected: `district entries 64 missing geo []`

- [ ] **Step 3: Checkpoint**

Run: `npx tsc --noEmit`
Expected: no errors (the `DISTRICTS` ids must satisfy the `DistrictId` union — any typo fails here).

---

## Task 3: Add `districts` to projects + derived selectors

**Files:**
- Modify: `srcl-web/lib/projects.ts` (interface at `:11`, entries in `PROJECTS` at `:37`)
- Create: `srcl-web/lib/district-projects.ts`
- Create: `srcl-web/scripts/validate-map-data.mjs`

**Interfaces:**
- Consumes: `PROJECTS`, `Project` from `./projects`; `DistrictId` from `./bd-geo`.
- Produces (in `district-projects.ts`):
  - `export function getActiveDistrictIds(): Set<DistrictId>`
  - `export function getProjectsByDistrict(): Partial<Record<DistrictId, Project[]>>`
  - `export function getNationwideProjects(): readonly Project[]`

- [ ] **Step 1: Add the field to the `Project` interface**

In `srcl-web/lib/projects.ts`, add an import at the top and a field to the interface:

```ts
import type { DistrictId } from "./bd-geo";
```

Inside `export interface Project { … }`, add:

```ts
  /** Districts this project touches. Empty for nationwide / multi-region programmes. */
  districts: DistrictId[];
```

- [ ] **Step 2: Populate `districts` on every project by its `location` string**

For each entry in `PROJECTS`, add a `districts` array using this exact mapping (match on the `location` value; `location` strings are unique enough that this is unambiguous):

| `location` | `districts` |
|---|---|
| `"All over Bangladesh"` / `"All Over Bangladesh"` | `[]` |
| `"44 Districts, Bangladesh"` | `[]` |
| `"431 Upazilas, all over Bangladesh"` | `[]` |
| `"Coastal Region"` | `["khulna","shatkhira","bagerhat","patuakhali","borguna","bhola","pirojpur","coxs-bazar"]` |
| `"Southern Region"` | `["khulna","shatkhira","bagerhat","patuakhali","borguna","bhola","pirojpur","coxs-bazar"]` |
| `"Haor Region"` / `"Haor Region districts"` | `["sunamganj","habiganj","netrokona","kishorganj","sylhet","brahmanbaria"]` |
| `"Mymensingh Division"` | `["mymensingh","jamalpur","sherpur","netrokona"]` |
| `"Rangpur Zone"` | `["rangpur"]` |
| `"Chattogram to Cox's Bazar"` | `["chattogram","coxs-bazar"]` |
| `"Rajshahi and Chapainawabganj"` | `["rajshahi","chapainawabganj"]` |
| `"Khulna, Mymensingh, Rangpur"` | `["khulna","mymensingh","rangpur"]` |
| `"Khulna, Satkhira, Bagerhat"` | `["khulna","shatkhira","bagerhat"]` |
| `"Kurigram"` | `["kurigram"]` |
| `"Thakurgaon"` | `["thakurgaon"]` |
| `"Dhaka"` | `["dhaka"]` |
| `"Narayanganj"` | `["narayanganj"]` |
| `"Chattogram"` | `["chattogram"]` |
| `"Madhabdi, Narsingdi"` | `["narsingdi"]` |

Apply to all 31 entries (some `location` values repeat, e.g. several `"Dhaka"` and several `"All over Bangladesh"` — give each its mapped value).

- [ ] **Step 3: Create the derived selectors**

Create `srcl-web/lib/district-projects.ts`:

```ts
import { PROJECTS, type Project } from "./projects";
import type { DistrictId } from "./bd-geo";

export function getActiveDistrictIds(): Set<DistrictId> {
  const set = new Set<DistrictId>();
  for (const project of PROJECTS) {
    for (const id of project.districts) set.add(id);
  }
  return set;
}

export function getProjectsByDistrict(): Partial<Record<DistrictId, Project[]>> {
  const map: Partial<Record<DistrictId, Project[]>> = {};
  for (const project of PROJECTS) {
    for (const id of project.districts) {
      (map[id] ??= []).push(project);
    }
  }
  return map;
}

export function getNationwideProjects(): readonly Project[] {
  return PROJECTS.filter((p) => p.districts.length === 0);
}
```

- [ ] **Step 4: Write the data validator (the failing test)**

Create `srcl-web/scripts/validate-map-data.mjs`:

```js
import fs from "node:fs";

const geo = fs.readFileSync("lib/bd-geo.ts", "utf8");
const proj = fs.readFileSync("lib/projects.ts", "utf8");

const geoIds = new Set([...geo.matchAll(/"([a-z0-9-]+)":\s*\{ paths:/g)].map((m) => m[1]));
if (geoIds.size !== 64) throw new Error(`Expected 64 geo districts, got ${geoIds.size}`);

const referenced = [];
for (const block of proj.matchAll(/districts:\s*\[([^\]]*)\]/g)) {
  for (const tok of block[1].matchAll(/"([a-z0-9-]+)"/g)) referenced.push(tok[1]);
}
const projectCount = [...proj.matchAll(/districts:\s*\[/g)].length;
if (projectCount !== 31) throw new Error(`Expected 31 projects with districts, got ${projectCount}`);

const unknown = [...new Set(referenced)].filter((id) => !geoIds.has(id));
if (unknown.length) throw new Error(`Unknown district ids in projects: ${unknown.join(", ")}`);

const active = new Set(referenced);
if (active.size < 1) throw new Error("No active districts — map would be empty");

console.log(`OK: 64 geo districts, ${projectCount} projects, ${active.size} active districts.`);
```

- [ ] **Step 5: Run the validator before populating — verify it fails**

(If you run this BEFORE Step 2 is complete, or with a deliberately wrong id, it errors.) After Steps 2-4, run:

Run: `node scripts/validate-map-data.mjs`
Expected: `OK: 64 geo districts, 31 projects, NN active districts.` (NN is roughly 20-25). If it throws "Unknown district ids", fix the mapping typo.

- [ ] **Step 6: Checkpoint**

Run: `npx tsc --noEmit`
Expected: no errors (every `districts` literal is checked against `DistrictId`).

---

## Task 4: i18n strings for the map

**Files:**
- Modify: `srcl-web/lib/i18n/en.ts` (the `impact: { … }` block at `:104`)
- Modify: `srcl-web/lib/i18n/bn.ts` (the `impact: { … }` block at `:103`)

**Interfaces:**
- Produces: `dict.impact.map` with shape `{ title: string; intro: string; nationwideLabel: string; projectsIn: string; ongoing: string; completed: string; defaultPrompt: string }`. (`projectsIn` contains a `{district}` placeholder the component replaces.)

- [ ] **Step 1: Add the `map` object to the English dict**

In `srcl-web/lib/i18n/en.ts`, inside the `impact: { … }` object (after `statLabels`), add:

```ts
    map: {
      title: "Where we work",
      intro: "Districts across Bangladesh where SRCL has delivered fieldwork and studies. Select a district to see its projects.",
      nationwideLabel: "Nationwide programmes",
      projectsIn: "Projects in {district}",
      ongoing: "Ongoing",
      completed: "Completed",
      defaultPrompt: "Select a highlighted district to see SRCL projects there.",
    },
```

- [ ] **Step 2: Add the matching `map` object to the Bangla dict**

In `srcl-web/lib/i18n/bn.ts`, inside its `impact: { … }` object, add (note: no em-dashes):

```ts
    map: {
      title: "আমরা যেখানে কাজ করি",
      intro: "বাংলাদেশের যেসব জেলায় এসআরসিএল মাঠপর্যায়ের কাজ ও গবেষণা পরিচালনা করেছে। প্রকল্প দেখতে একটি জেলা নির্বাচন করুন।",
      nationwideLabel: "দেশব্যাপী কর্মসূচি",
      projectsIn: "{district} জেলার প্রকল্প",
      ongoing: "চলমান",
      completed: "সম্পন্ন",
      defaultPrompt: "এসআরসিএল-এর প্রকল্প দেখতে চিহ্নিত একটি জেলা নির্বাচন করুন।",
    },
```

- [ ] **Step 3: Checkpoint**

Run: `npx tsc --noEmit`
Expected: no errors. If the `Dict` type is structural and both locales must match, ensure both `map` objects have identical keys. (If `en.ts` defines the `Dict` type via `typeof`, `bn.ts` is checked against it automatically.)

---

## Task 5: Presentational SVG map + tooltip

**Files:**
- Create: `srcl-web/components/impact/DistrictMap.tsx`
- Create: `srcl-web/components/impact/MapTooltip.tsx`

**Interfaces:**
- Consumes: `BD_VIEWBOX`, `BD_DISTRICT_GEO`, `DistrictId` from `@/lib/bd-geo`.
- Produces:
  - `DistrictMap` props: `{ activeIds: Set<DistrictId>; selectedId: DistrictId | null; nameById: Record<DistrictId, string>; onSelect: (id: DistrictId) => void; onHover: (id: DistrictId | null, x: number, y: number) => void }`
  - `MapTooltip` props: `{ name: string; count: number; countLabel: (n: number) => string; x: number; y: number; visible: boolean }`

- [ ] **Step 1: Write `DistrictMap.tsx`**

```tsx
"use client";

import { BD_VIEWBOX, BD_DISTRICT_GEO, type DistrictId } from "@/lib/bd-geo";

interface DistrictMapProps {
  activeIds: Set<DistrictId>;
  selectedId: DistrictId | null;
  nameById: Record<DistrictId, string>;
  onSelect: (id: DistrictId) => void;
  onHover: (id: DistrictId | null, x: number, y: number) => void;
}

const ALL_IDS = Object.keys(BD_DISTRICT_GEO) as DistrictId[];

export function DistrictMap({ activeIds, selectedId, nameById, onSelect, onHover }: DistrictMapProps) {
  return (
    <svg
      viewBox={BD_VIEWBOX}
      role="group"
      aria-label="Map of Bangladesh districts where SRCL has worked"
      className="h-auto w-full select-none"
    >
      {ALL_IDS.map((id) => {
        const geo = BD_DISTRICT_GEO[id];
        const active = activeIds.has(id);
        const selected = selectedId === id;
        const fill = selected
          ? "var(--color-primary-fixed-dim)"
          : active
            ? "var(--color-primary)"
            : "var(--color-on-secondary-fixed-variant)";
        return (
          <g
            key={id}
            data-region={id}
            className="transition-[fill] duration-200"
            style={{ cursor: active ? "pointer" : "default" }}
            tabIndex={active ? 0 : undefined}
            role={active ? "button" : undefined}
            aria-label={active ? `${nameById[id]}, ${activeIds.has(id) ? "view projects" : ""}` : undefined}
            onClick={active ? () => onSelect(id) : undefined}
            onKeyDown={
              active
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(id);
                    }
                  }
                : undefined
            }
            onMouseMove={(e) => onHover(id, e.clientX, e.clientY)}
            onMouseLeave={() => onHover(null, 0, 0)}
          >
            {geo.paths.map((d, i) => (
              <path
                key={i}
                d={d}
                fill={fill}
                stroke="var(--color-forest-deep)"
                strokeWidth={selected ? 2 : 0.6}
              />
            ))}
            {active ? (
              <text
                x={geo.label.x}
                y={geo.label.y}
                textAnchor="middle"
                className="pointer-events-none fill-[var(--color-on-primary)] font-data-label"
                style={{ fontSize: 11 }}
              >
                {nameById[id]}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
```

- [ ] **Step 2: Write `MapTooltip.tsx`**

```tsx
"use client";

interface MapTooltipProps {
  name: string;
  count: number;
  countLabel: (n: number) => string;
  x: number;
  y: number;
  visible: boolean;
}

export function MapTooltip({ name, count, countLabel, x, y, visible }: MapTooltipProps) {
  if (!visible) return null;
  return (
    <div
      role="presentation"
      className="pointer-events-none fixed z-50 rounded-md bg-surface px-3 py-2 shadow-lg"
      style={{ left: x + 14, top: y + 14 }}
    >
      <p className="font-data-label text-on-surface">{name}</p>
      <p className="font-body-sm text-on-surface-variant">{countLabel(count)}</p>
    </div>
  );
}
```

- [ ] **Step 3: Checkpoint**

Run: `npx tsc --noEmit`
Expected: no errors. (These are presentational; full visual check happens in Task 7.)

---

## Task 6: Detail panel

**Files:**
- Create: `srcl-web/components/impact/DistrictPanel.tsx`

**Interfaces:**
- Consumes: `Project` from `@/lib/projects`; `DistrictId` from `@/lib/bd-geo`.
- Produces: `DistrictPanel` props:
  ```ts
  {
    selectedId: DistrictId | null;
    selectedName: string | null;
    projects: Project[];          // projects for the selected district (empty if none/null)
    nationwideCount: number;
    strings: { nationwideLabel: string; projectsIn: string; ongoing: string; completed: string; defaultPrompt: string };
  }
  ```

- [ ] **Step 1: Write `DistrictPanel.tsx`**

```tsx
import type { Project } from "@/lib/projects";
import type { DistrictId } from "@/lib/bd-geo";

interface DistrictPanelProps {
  selectedId: DistrictId | null;
  selectedName: string | null;
  projects: Project[];
  nationwideCount: number;
  strings: {
    nationwideLabel: string;
    projectsIn: string;
    ongoing: string;
    completed: string;
    defaultPrompt: string;
  };
}

export function DistrictPanel({ selectedName, projects, nationwideCount, strings }: DistrictPanelProps) {
  if (!selectedName) {
    return (
      <div className="rounded-lg border border-inverse-on-surface/15 p-5">
        <p className="font-body-md text-inverse-on-surface/80">{strings.defaultPrompt}</p>
        <p className="mt-3 font-data-label text-inverse-on-surface/60">
          {nationwideCount} {strings.nationwideLabel}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-inverse-on-surface/15 p-5">
      <h3 className="font-title-lg text-inverse-on-surface">
        {strings.projectsIn.replace("{district}", selectedName)}
      </h3>
      <ul className="mt-4 flex flex-col gap-4">
        {projects.map((p) => (
          <li key={p.slug} className="border-l-2 border-primary-fixed-dim pl-4">
            <p className="font-body-md text-inverse-on-surface">{p.title}</p>
            <p className="mt-1 font-body-sm text-inverse-on-surface/70">{p.location}</p>
            <span className="mt-2 inline-block font-data-label text-primary-fixed-dim">
              {p.status === "ongoing" ? strings.ongoing : strings.completed}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

- [ ] **Step 2: Checkpoint**

Run: `npx tsc --noEmit`
Expected: no errors.

---

## Task 7: Client island + server wrapper + page swap

**Files:**
- Create: `srcl-web/components/impact/DistrictMapClient.tsx`
- Create: `srcl-web/components/impact/MapStats.tsx`
- Create: `srcl-web/components/impact/ImpactMap.tsx`
- Modify: `srcl-web/app/[lang]/page.tsx` (`:4` import, `:86` usage)
- Delete: `srcl-web/components/impact/ImpactBand.tsx`

**Interfaces:**
- Consumes: everything from Tasks 1-6, plus `Stat` from `@/lib/content` and `CountUp` from `./CountUp`.
- `DistrictMapClient` props: `{ activeIds: DistrictId[]; nameById: Record<DistrictId, string>; projectsByDistrict: Record<string, Project[]>; nationwideCount: number; strings: {...DistrictPanel strings...; countLabel pieces} }`.
- `ImpactMap` props (replaces `ImpactBand`): `{ heading: string; stats: readonly Stat[]; lang: "en" | "bn"; map: Dict["impact"]["map"] }`.

- [ ] **Step 1: Write `MapStats.tsx` (server, left column)**

```tsx
import { CountUp } from "./CountUp";
import type { Stat } from "@/lib/content";

interface MapStatsProps {
  stats: readonly Stat[];
}

export function MapStats({ stats }: MapStatsProps) {
  return (
    <dl className="flex flex-col gap-8">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-2">
          <dd>
            <CountUp value={stat.value} suffix={stat.suffix} pad={stat.pad} />
          </dd>
          <dt className="font-data-label text-inverse-on-surface/70">{stat.label}</dt>
        </div>
      ))}
    </dl>
  );
}
```

- [ ] **Step 2: Write `DistrictMapClient.tsx` (client island)**

```tsx
"use client";

import { useMemo, useState } from "react";
import type { DistrictId } from "@/lib/bd-geo";
import type { Project } from "@/lib/projects";
import { DistrictMap } from "./DistrictMap";
import { MapTooltip } from "./MapTooltip";
import { DistrictPanel } from "./DistrictPanel";

interface DistrictMapClientProps {
  activeIds: DistrictId[];
  nameById: Record<DistrictId, string>;
  projectsByDistrict: Partial<Record<DistrictId, Project[]>>;
  nationwideCount: number;
  strings: {
    nationwideLabel: string;
    projectsIn: string;
    ongoing: string;
    completed: string;
    defaultPrompt: string;
    projectsCountOne: string; // "1 project"
    projectsCountMany: string; // "{n} projects"
  };
}

export function DistrictMapClient({
  activeIds,
  nameById,
  projectsByDistrict,
  nationwideCount,
  strings,
}: DistrictMapClientProps) {
  const activeSet = useMemo(() => new Set(activeIds), [activeIds]);
  const [selectedId, setSelectedId] = useState<DistrictId | null>(null);
  const [tooltip, setTooltip] = useState<{ id: DistrictId | null; x: number; y: number }>({
    id: null,
    x: 0,
    y: 0,
  });

  const countFor = (id: DistrictId) => projectsByDistrict[id]?.length ?? 0;
  const countLabel = (n: number) =>
    n === 1 ? strings.projectsCountOne : strings.projectsCountMany.replace("{n}", String(n));

  const selectedProjects = selectedId ? projectsByDistrict[selectedId] ?? [] : [];

  return (
    <div className="flex flex-col gap-6">
      <div className="relative">
        <DistrictMap
          activeIds={activeSet}
          selectedId={selectedId}
          nameById={nameById}
          onSelect={setSelectedId}
          onHover={(id, x, y) => setTooltip({ id, x, y })}
        />
        <MapTooltip
          name={tooltip.id ? nameById[tooltip.id] : ""}
          count={tooltip.id ? countFor(tooltip.id) : 0}
          countLabel={countLabel}
          x={tooltip.x}
          y={tooltip.y}
          visible={tooltip.id !== null && activeSet.has(tooltip.id)}
        />
      </div>
      <DistrictPanel
        selectedId={selectedId}
        selectedName={selectedId ? nameById[selectedId] : null}
        projects={selectedProjects}
        nationwideCount={nationwideCount}
        strings={strings}
      />
    </div>
  );
}
```

- [ ] **Step 3: Write `ImpactMap.tsx` (server wrapper)**

```tsx
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { GrowthRule } from "@/components/ui/GrowthRule";
import type { Stat } from "@/lib/content";
import { DISTRICTS, type District } from "@/lib/districts";
import type { DistrictId } from "@/lib/bd-geo";
import {
  getActiveDistrictIds,
  getProjectsByDistrict,
  getNationwideProjects,
} from "@/lib/district-projects";
import { MapStats } from "./MapStats";
import { DistrictMapClient } from "./DistrictMapClient";

interface MapStrings {
  title: string;
  intro: string;
  nationwideLabel: string;
  projectsIn: string;
  ongoing: string;
  completed: string;
  defaultPrompt: string;
}

interface ImpactMapProps {
  heading: string;
  stats: readonly Stat[];
  lang: "en" | "bn";
  map: MapStrings;
}

export function ImpactMap({ heading, stats, lang, map }: ImpactMapProps) {
  const activeIds = [...getActiveDistrictIds()];
  const projectsByDistrict = getProjectsByDistrict();
  const nationwideCount = getNationwideProjects().length;

  const nameById = Object.fromEntries(
    DISTRICTS.map((d: District) => [d.id, lang === "bn" ? d.bn : d.en]),
  ) as Record<DistrictId, string>;

  return (
    <section className="bg-forest-deep py-16 md:py-20" aria-labelledby="impact-heading">
      <Container>
        <h2 id="impact-heading" className="font-headline-md text-inverse-on-surface">
          {heading}
        </h2>
        <GrowthRule className="mb-12 mt-6 opacity-60" />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-16">
          <Reveal>
            <MapStats stats={stats} />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mb-4 font-body-md text-inverse-on-surface/80">{map.intro}</p>
            <DistrictMapClient
              activeIds={activeIds}
              nameById={nameById}
              projectsByDistrict={projectsByDistrict}
              nationwideCount={nationwideCount}
              strings={{
                nationwideLabel: map.nationwideLabel,
                projectsIn: map.projectsIn,
                ongoing: map.ongoing,
                completed: map.completed,
                defaultPrompt: map.defaultPrompt,
                projectsCountOne: lang === "bn" ? "১টি প্রকল্প" : "1 project",
                projectsCountMany: lang === "bn" ? "{n}টি প্রকল্প" : "{n} projects",
              }}
            />
          </Reveal>
        </div>
        {/* Text alternative for assistive tech */}
        <ul className="sr-only">
          {activeIds.map((id) => (
            <li key={id}>
              {nameById[id]}: {projectsByDistrict[id]?.length ?? 0}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
```

- [ ] **Step 4: Swap the import and usage in `page.tsx`**

In `srcl-web/app/[lang]/page.tsx`:
- Replace line 4 `import { ImpactBand } from "@/components/impact/ImpactBand";` with:
  ```ts
  import { ImpactMap } from "@/components/impact/ImpactMap";
  ```
- Replace line 86 `<ImpactBand heading={dict.impact.heading} stats={stats} />` with:
  ```tsx
  <ImpactMap heading={dict.impact.heading} stats={stats} lang={lang} map={dict.impact.map} />
  ```
- Confirm `lang` is in scope in this component (the `[lang]` route param). If the param is read as `params.lang` / awaited, use that resolved value. Check how `isBn` is derived near line 48 and reuse the same source (`const lang = isBn ? "bn" : "en"` if not already present).

- [ ] **Step 5: Delete the superseded component**

Delete `srcl-web/components/impact/ImpactBand.tsx`. Do NOT delete `CountUp.tsx` (still used by `MapStats`).

- [ ] **Step 6: Build + lint**

Run: `npm run build`
Expected: compiles, type-checks, static-prerenders `/en` and `/bn` with no errors. If `next/dynamic` or client-boundary errors appear, consult `node_modules/next/dist/docs/`.

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 7: Run the data validator once more**

Run: `node scripts/validate-map-data.mjs`
Expected: `OK: 64 geo districts, 31 projects, NN active districts.`

- [ ] **Step 8: Visual + interaction verification via Playwright (dev server)**

Start dev: `npm run dev` (separately), then drive `http://localhost:3000/en`:
- Resize to 1440, 768, 375; scroll the impact section into view (Reveal uses `whileInView`).
- Screenshot the section at each width; confirm: stats column left, map right (stacked on mobile), highlighted districts in brand green, inactive districts dim.
- Hover an active district → tooltip with name + project count appears.
- Click an active district → panel below the map lists that district's projects with status badges.
- Repeat key checks on `/bn`; confirm district labels and panel UI render in Bangla.
- Check the browser console is free of errors.

- [ ] **Step 9: Keyboard + reduced-motion pass**

- Tab through the map: focus lands only on active districts with a visible focus ring; Enter/Space opens the panel.
- With OS "reduce motion" on, confirm the CountUp shows final values immediately and no entrance animation runs.

- [ ] **Step 10: Checkpoint**

All of the above green. Section complete.

---

## Self-Review

**Spec coverage:**
- Two-column layout (stats left, map right), panel below map — Task 7 (`ImpactMap` grid) + Task 6. ✓
- Active/inactive 2-state coloring with our palette — Task 5 (`fill` logic). ✓
- Hover tooltip + click detail panel — Tasks 5, 6, 7. ✓
- Curated `districts[]` with region-expansion + nationwide-not-flooded rule — Task 3 (mapping table + `getNationwideProjects`). ✓
- 64-district geometry, no deps — Task 1. ✓
- en/bn district names + panel strings — Tasks 2, 4, 7 (`nameById` by `lang`). ✓
- WCAG: focusable active districts, roles, focus ring, sr-only text alternative — Tasks 5, 7, 9. ✓
- `bg-forest-deep` band + `py-16 md:py-20` rhythm — Task 7. ✓
- Remove `ImpactBand`, keep `CountUp` — Task 7. ✓
- Verification via build/lint/validator/Playwright — Tasks 1-7. ✓

**Placeholder scan:** No "TBD"/"add error handling"-style gaps; all code blocks are complete. The `{district}`/`{n}` tokens are intentional runtime placeholders replaced in code.

**Type consistency:** `DistrictId` flows from `bd-geo.ts` through `districts.ts`, `projects.ts`, `district-projects.ts`, and all components. `getProjectsByDistrict` returns `Partial<Record<DistrictId, Project[]>>` and is consumed as such in `DistrictMapClient` (`?? []` guards). `strings` shape in `DistrictMapClient` is a superset (adds count strings) of `DistrictPanel`'s `strings`; `DistrictPanel` only reads its declared subset — compatible. `MapStrings` in `ImpactMap` matches the `dict.impact.map` shape defined in Task 4.

**Open verification-time confirmations (call out, don't guess):**
- `page.tsx` may expose the locale as `isBn` rather than `lang`; Step 4 instructs reusing the existing source. 
- The `Dict` type may enforce identical keys across locales; Task 4 Step 3 covers it.
- Geometry import ships ~ (rounded) path data to the client. Step 6/8 measures build output; if the impact-section chunk pushes the app-page JS budget, a follow-up can lazy-load `DistrictMapClient` via a thin client wrapper. Not done preemptively (YAGNI).
