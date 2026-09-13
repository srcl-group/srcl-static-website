# Plant Scholar Page Rebuild — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `app/[lang]/impact/plant-scholar/page.tsx` from a generic 5-block placeholder into the full 8-section page specified in `docs/Website page_ Plant Scholar/` (mockup PDF + `web page layout.png`), using the real copy, photos, and logos supplied in that folder.

**Architecture:** RSC-first, matching the rest of the site. One new locale-paired data file (`lib/plant-scholar.ts`, mirrors the existing `lib/impact-programs.ts` pattern) holds all structured content (steps, pillars, media coverage rows, gallery, officials). One new icon-key helper resolves lucide icons inside client components (mirrors `components/expertise/divisionIcon.tsx`). Eight new presentational components under `components/impact/`, each a Server Component except the media-coverage filter (client, mirrors `components/impact/ProgramsFilter.tsx`). `dict.pages.plantScholar` in `lib/i18n` is expanded to carry section headings/labels/eyebrows only — structured content lives in the data file, per the site's existing content/dict split.

**Tech Stack:** Next.js 16 (async `params`, static generation), React 19 + React Compiler, Tailwind v4 (`@theme` tokens, no ad-hoc colors), `motion/react` via the shared `Reveal` wrapper, `next/image`, lucide-react icons.

## Global Constraints

- **No test runner exists in this repo.** Every task's verification step is `npm run build` (type-checks + prerenders every route) run from `srcl-web/`, plus a final Playwright-MCP visual pass (Task 15). Do not introduce Jest/Vitest.
- All new/edited files live under `srcl-web/` (`srcl-web/` is the git repo root — see `srcl-web/CLAUDE.md`... actually the root `F:\Work Station\SRCL\CLAUDE.md`). Always run commands from `srcl-web/`.
- Locale comes from the URL only — no `middleware.ts`. Every string is rendered through `dict` (headings/labels) or a `*En`/`*Bn` field pair on a data object (structured content), never hardcoded per-locale JSX branches beyond `const isBn = lang === "bn"`.
- No em dashes in visible copy (use `·`, commas, or periods). Em dashes in code comments are fine.
- Every section wraps in `<Reveal>` (from `components/ui/Reveal.tsx`) for scroll-in motion; it already no-ops under `prefers-reduced-motion`.
- Server→Client boundary: any icon/component chosen by data must cross as a **string key**, resolved to a `lucide-react` component inside the client/leaf component. Follow `components/expertise/divisionIcon.tsx`.
- Typography via the `.font-*` component classes in `globals.css` (`.font-headline-md`, `.font-title-lg`, `.font-body-lg/md/sm`, `.font-label-caps`, etc.) — never raw Tailwind `text-*`/`font-*` size utilities for prose.
- Section rhythm: `<section className="py-section">` (or `bg-surface-container-low` alternating, matching the existing page and the mockup's alternating white/light-green bands), content wrapped in `<Container>`.
- Images: `next/image`, explicit `sizes`, `alt` text describing content (not filenames). Large sources get resized by `scripts/optimize-images.mjs` before use — see Task 1.
- `bg-canopy-gradient` / gradient never used as text fill (site rule).
- **Known content gaps — do not silently invent data for these:**
  1. The source doc lists the launch date as "25 June 2028" once (`section 4/How Plant Scholar Works.docx`... actually `section 3`) but every other source (hero mockup badge, media coverage sheet header) says **25 June 2026**. Treat 2026-06-25 as correct; 2028 is a typo in that one docx.
  2. The mockup's "Moments from the Launch" section shows 7 photo captions but `section 6/` contains only 6 photo files. Ship the 6 that exist; drop the 7th caption ("Press conference at Jatiya Press Club" — duplicates "Launch session at Jatiya Press Club" in spirit). Do not reuse a photo twice to fake a 7th slot.
  3. `section 1/images for section 1/2.jpg` and `3.jpg` are assumed to be the two small inset photos stacked top-right of the hero (matching the mockup); this wasn't independently confirmed image-by-image. If they turn out to be unrelated, swap the `src` values in Task 6 — the component structure doesn't change.

---

## File Structure

```
lib/plant-scholar.ts                          # NEW — all structured content, locale-paired
components/impact/plantScholarIcons.tsx        # NEW — icon-key → lucide component map
components/impact/PlantScholarHero.tsx         # NEW — section 1
components/impact/PlantScholarMediaStrip.tsx   # NEW — section 2 (logo strip)
components/impact/PlantScholarWhySection.tsx   # NEW — section 3 left column (Why Matters)
components/impact/PlantScholarLaunchEvent.tsx  # NEW — section 3 right column (Official Launch)
components/impact/PlantScholarProcessSteps.tsx # NEW — section 4 top (How It Works, 7 steps)
components/impact/PlantScholarMonitoring.tsx   # NEW — section 4 bottom (dashboard + tracking list)
components/impact/PlantScholarImpactModel.tsx  # NEW — section 5 (pillars + SDGs)
components/impact/PlantScholarLaunchGallery.tsx# NEW — section 6
components/impact/PlantScholarMediaCoverage.tsx# NEW — section 7 (client filter, mirrors ProgramsFilter.tsx)
components/impact/PlantScholarPartnerCta.tsx   # NEW — section 8
app/[lang]/impact/plant-scholar/page.tsx        # REWRITE — compose all 8 sections
lib/i18n/index.ts                               # MODIFY — expand Dict["pages"]["plantScholar"]
lib/i18n/en.ts                                  # MODIFY — real English section copy
lib/i18n/bn.ts                                  # MODIFY — real Bangla section copy
scripts/optimize-images.mjs                     # MODIFY — add public/assets/plant-scholar to DIRS
public/assets/plant-scholar/**                  # NEW — copied + optimized source assets
```

---

### Task 1: Copy and optimize image/logo assets

**Files:**
- Create: `public/assets/plant-scholar/hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`
- Create: `public/assets/plant-scholar/logo-plant-scholar.png`, `logo-srcl.png`, `logo-caps.png`, `logo-climate-frontier.png`, `logo-flower.png`
- Create: `public/assets/plant-scholar/launch-event.jpg`
- Create: `public/assets/plant-scholar/dashboard-mockup.png`
- Create: `public/assets/plant-scholar/gallery-1.jpg` … `gallery-6.jpg`
- Create: `public/assets/plant-scholar/media/dhaka-mail.png`, `bvnews24.webp`, `daily-sun.svg`, `daily-inqilab.png`, `dhaka-stream.svg`, `volunteer-news24.png`, `sobuj-nishan.png`, `news24bd.webp`, `jamuna-tv.png`, `ekushey-tv.png`, `good-morning.png`, `prime-tv.png`
- Modify: `scripts/optimize-images.mjs:17`

**Interfaces:**
- Produces: the exact asset paths every later task's `src` prop references. Copy with these exact destination names — later tasks assume them verbatim.

- [ ] **Step 1: Copy files from the docs source folder into `public/assets/plant-scholar/`**

Run from `srcl-web/`:

```bash
mkdir -p public/assets/plant-scholar/media
SRC="docs/Website page_ Plant Scholar"

cp "$SRC/section 1/images for section 1/1.jpg" public/assets/plant-scholar/hero-1.jpg
cp "$SRC/section 1/images for section 1/2.jpg" public/assets/plant-scholar/hero-2.jpg
cp "$SRC/section 1/images for section 1/3.jpg" public/assets/plant-scholar/hero-3.jpg

cp "$SRC/section 1/logos for section 1/Picture1.png" public/assets/plant-scholar/logo-plant-scholar.png
cp "$SRC/section 1/logos for section 1/Picture2.png" public/assets/plant-scholar/logo-srcl.png
cp "$SRC/section 1/logos for section 1/Picture3.png" public/assets/plant-scholar/logo-caps.png
cp "$SRC/section 1/logos for section 1/Picture4.png" public/assets/plant-scholar/logo-climate-frontier.png
cp "$SRC/section 1/logos for section 1/Picture6.jpg" public/assets/plant-scholar/logo-flower.png

cp "$SRC/section 3/Edit Photo-212.jpg" public/assets/plant-scholar/launch-event.jpg
cp "$SRC/section 4/Picture1.png" public/assets/plant-scholar/dashboard-mockup.png

cp "$SRC/section 6/Tree plantation ceremony.jpg" public/assets/plant-scholar/gallery-1.jpg
cp "$SRC/section 6/launch session at Jatiya Press Club.jpg" public/assets/plant-scholar/gallery-2.jpg
cp "$SRC/section 6/plant distribution to young participants.jpg" public/assets/plant-scholar/gallery-3.jpg
cp "$SRC/section 6/keynote presentation by Abu Jubayer.jpg" public/assets/plant-scholar/gallery-4.jpg
cp "$SRC/section 6/group photo with participants2.jpg" public/assets/plant-scholar/gallery-5.jpg
cp "$SRC/section 6/media presence and coverage.jpg" public/assets/plant-scholar/gallery-6.jpg

cp "$SRC/section 2/logoLight.webp" public/assets/plant-scholar/media/dhaka-mail.webp
cp "$SRC/section 2/newbvlogo.webp" public/assets/plant-scholar/media/bvnews24.webp
cp "$SRC/section 2/logo.svg" public/assets/plant-scholar/media/daily-sun.svg
cp "$SRC/section 2/logo1671282573.png" public/assets/plant-scholar/media/daily-inqilab.png
cp "$SRC/section 2/logo-dark.svg" public/assets/plant-scholar/media/dhaka-stream.svg
cp "$SRC/section 2/cropped-logo-vonatiar-1536x302.png" public/assets/plant-scholar/media/volunteer-news24.png
cp "$SRC/section 2/1000038905-removebg-preview.png" public/assets/plant-scholar/media/sobuj-nishan.png
cp "$SRC/section 2/logo.d7d42751.webp" public/assets/plant-scholar/media/news24bd.webp
cp "$SRC/section 2/1662487622-mdshamimislam.png" public/assets/plant-scholar/media/jamuna-tv.png
cp "$SRC/section 2/images.png" public/assets/plant-scholar/media/ekushey-tv.png
cp "$SRC/section 2/logo.png" public/assets/plant-scholar/media/good-morning.png
cp "$SRC/section 2/logo (1).png" public/assets/plant-scholar/media/prime-tv.png
```

- [ ] **Step 2: Register the new folder with the image optimizer**

In `scripts/optimize-images.mjs`, the `DIRS` constant currently reads:

```javascript
const DIRS = ["public/assets/projects", "public/assets/hero", "public/assets/leadership"];
```

Change to:

```javascript
const DIRS = ["public/assets/projects", "public/assets/hero", "public/assets/leadership", "public/assets/plant-scholar"];
```

- [ ] **Step 3: Run the optimizer** (the three hero source photos are 6-10MB each and will otherwise bloat the build)

```bash
npm run optimize:images
```

Expected: console output reports resizing `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg` (and possibly `launch-event.jpg`, `gallery-*.jpg` if any exceed 1.5MB) down to ≤2000px wide. Files under the 1.5MB threshold are skipped — that's fine.

- [ ] **Step 4: Verify no source files remain oversized**

```bash
find public/assets/plant-scholar -size +1500k
```

Expected: empty output (or only files the optimizer intentionally skips because they're PNG logos, which it also processes — confirm none of the `logo-*.png` / `media/*.png` shrank to the point of visible quality loss by spot-checking one in a file viewer).

- [ ] **Step 5: Commit**

```bash
git add public/assets/plant-scholar scripts/optimize-images.mjs
git commit -m "chore: add Plant Scholar page image and logo assets"
```

---

### Task 2: Data layer — `lib/plant-scholar.ts`

**Files:**
- Create: `lib/plant-scholar.ts`

**Interfaces:**
- Consumes: asset paths from Task 1 (`/assets/plant-scholar/...`).
- Produces: `PROCESS_STEPS`, `WHY_CARDS`, `TRACKING_ITEMS`, `IMPACT_PILLARS`, `SDGS`, `PARTNER_TYPES`, `LAUNCH_OFFICIALS`, `ORGANIZERS`, `CO_ORGANIZERS`, `LAUNCH_GALLERY`, `MEDIA_COVERAGE`, and types `MediaType`, `MediaCoverage` — every later component task imports from here by these exact names.

- [ ] **Step 1: Write the data file**

```typescript
// lib/plant-scholar.ts
/**
 * Structured content for the Plant Scholar flagship page. Locale-paired
 * (En/Bn suffix) fields follow the pattern in lib/impact-programs.ts.
 * Section headings, eyebrows, and labels live in dict.pages.plantScholar
 * instead — this file is content, not chrome.
 */

const A = "/assets/plant-scholar/";

export interface ProcessStep {
  n: number;
  icon: string;
  titleEn: string;
  titleBn: string;
  bodyEn: string;
  bodyBn: string;
}

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    n: 1,
    icon: "Users",
    titleEn: "Select Scholars",
    titleBn: "স্কলার নির্বাচন",
    bodyEn: "Students and youth are selected from schools, colleges, universities, districts and communities.",
    bodyBn: "স্কুল, কলেজ, বিশ্ববিদ্যালয়, জেলা ও কমিউনিটি থেকে শিক্ষার্থী ও তরুণদের নির্বাচন করা হয়।",
  },
  {
    n: 2,
    icon: "Sprout",
    titleEn: "Distribute Saplings",
    titleBn: "চারা বিতরণ",
    bodyEn: "Each scholar receives a suitable tree sapling with care instructions and guidelines.",
    bodyBn: "প্রতিটি স্কলার পরিচর্যার নির্দেশনাসহ একটি উপযুক্ত গাছের চারা পায়।",
  },
  {
    n: 3,
    icon: "MapPin",
    titleEn: "Plant & Geo-tag",
    titleBn: "রোপণ ও জিও-ট্যাগ",
    bodyEn: "Trees are planted and geo-tagged with location, species and scholar information.",
    bodyBn: "গাছ রোপণ করা হয় এবং অবস্থান, প্রজাতি ও স্কলারের তথ্যসহ জিও-ট্যাগ করা হয়।",
  },
  {
    n: 4,
    icon: "Smartphone",
    titleEn: "Care & Report",
    titleBn: "পরিচর্যা ও রিপোর্ট",
    bodyEn: "Scholars submit photo updates and care reports periodically through the mobile app.",
    bodyBn: "স্কলাররা মোবাইল অ্যাপের মাধ্যমে নিয়মিত ছবি ও পরিচর্যার প্রতিবেদন জমা দেয়।",
  },
  {
    n: 5,
    icon: "Satellite",
    titleEn: "Monitor Survival",
    titleBn: "টিকে থাকা পর্যবেক্ষণ",
    bodyEn: "SRCL and partners monitor survival, growth and care quality via GIS / SAT-MRV.",
    bodyBn: "SRCL ও অংশীদাররা GIS / SAT-MRV এর মাধ্যমে টিকে থাকা, বৃদ্ধি ও পরিচর্যার মান পর্যবেক্ষণ করে।",
  },
  {
    n: 6,
    icon: "GraduationCap",
    titleEn: "Award Scholarship",
    titleBn: "বৃত্তি প্রদান",
    bodyEn: "Successful care and survival are recognized through “বৃক্ষ বৃত্তি” or Plant Scholarship.",
    bodyBn: "সফল পরিচর্যা ও টিকে থাকা “বৃক্ষ বৃত্তি” বা প্ল্যান্ট স্কলারশিপের মাধ্যমে স্বীকৃত হয়।",
  },
  {
    n: 7,
    icon: "TrendingUp",
    titleEn: "Generate Impact Data",
    titleBn: "প্রভাব উপাত্ত তৈরি",
    bodyEn: "Supports ESG, CSR, carbon reporting and SDG contribution.",
    bodyBn: "ESG, CSR, কার্বন রিপোর্টিং ও SDG অবদানে সহায়তা করে।",
  },
] as const;

export interface WhyCard {
  icon: string;
  titleEn: string;
  titleBn: string;
  bodyEn: string;
  bodyBn: string;
}

export const WHY_CARDS: readonly WhyCard[] = [
  {
    icon: "AlertCircle",
    titleEn: "The Problem",
    titleBn: "সমস্যা",
    bodyEn: "Many plantation campaigns end on planting day. Without ownership and monitoring, many trees do not survive.",
    bodyBn: "অনেক বৃক্ষরোপণ কর্মসূচি রোপণের দিনেই শেষ হয়ে যায়। মালিকানা ও পর্যবেক্ষণ ছাড়া অনেক গাছ টিকে থাকে না।",
  },
  {
    icon: "Lightbulb",
    titleEn: "The Innovation",
    titleBn: "উদ্ভাবন",
    bodyEn: "Each selected youth becomes a Plant Scholar and takes responsibility for planting, caring, reporting and protecting trees.",
    bodyBn: "নির্বাচিত প্রতিটি তরুণ একজন প্ল্যান্ট স্কলার হয়ে ওঠে এবং গাছ রোপণ, পরিচর্যা, রিপোর্টিং ও সুরক্ষার দায়িত্ব নেয়।",
  },
  {
    icon: "Award",
    titleEn: "The Reward",
    titleBn: "পুরস্কার",
    bodyEn: "Successful care and survival are recognized through “বৃক্ষ বৃত্তি” or Plant Scholarship.",
    bodyBn: "সফল পরিচর্যা ও টিকে থাকা “বৃক্ষ বৃত্তি” বা প্ল্যান্ট স্কলারশিপের মাধ্যমে স্বীকৃত হয়।",
  },
] as const;

export interface TrackingItem {
  icon: string;
  labelEn: string;
  labelBn: string;
  bodyEn: string;
  bodyBn: string;
}

export const TRACKING_ITEMS: readonly TrackingItem[] = [
  { icon: "MapPin", labelEn: "Location", labelBn: "অবস্থান", bodyEn: "Exact GPS location of each tree.", bodyBn: "প্রতিটি গাছের সঠিক জিপিএস অবস্থান।" },
  { icon: "Leaf", labelEn: "Species", labelBn: "প্রজাতি", bodyEn: "Scientific and local names.", bodyBn: "বৈজ্ঞানিক ও স্থানীয় নাম।" },
  { icon: "ClipboardList", labelEn: "Care Reports", labelBn: "পরিচর্যা প্রতিবেদন", bodyEn: "Regular updates from scholars.", bodyBn: "স্কলারদের কাছ থেকে নিয়মিত হালনাগাদ।" },
  { icon: "Activity", labelEn: "Survival Status", labelBn: "টিকে থাকার অবস্থা", bodyEn: "Alive, at-risk or not surviving.", bodyBn: "জীবিত, ঝুঁকিপূর্ণ বা টিকে নেই।" },
  { icon: "Wind", labelEn: "Impact", labelBn: "প্রভাব", bodyEn: "CO₂ sequestration estimation.", bodyBn: "CO₂ শোষণের প্রাক্কলন।" },
] as const;

export interface Pillar {
  icon: string;
  titleEn: string;
  titleBn: string;
  bodyEn: string;
  bodyBn: string;
}

export const IMPACT_PILLARS: readonly Pillar[] = [
  { icon: "ShieldCheck", titleEn: "Tree Survival", titleBn: "গাছের টিকে থাকা", bodyEn: "Focus on care, growth and long-term protection.", bodyBn: "পরিচর্যা, বৃদ্ধি ও দীর্ঘমেয়াদি সুরক্ষার উপর গুরুত্ব।" },
  { icon: "Users", titleEn: "Youth Leadership", titleBn: "তরুণ নেতৃত্ব", bodyEn: "Builds a responsible, climate-aware youth network.", bodyBn: "একটি দায়িত্বশীল, জলবায়ু-সচেতন তরুণ নেটওয়ার্ক গড়ে তোলে।" },
  { icon: "Database", titleEn: "Climate Data", titleBn: "জলবায়ু উপাত্ত", bodyEn: "Supports carbon sequestration and environmental reporting.", bodyBn: "কার্বন শোষণ ও পরিবেশগত রিপোর্টিংয়ে সহায়তা করে।" },
  { icon: "Handshake", titleEn: "Partnership Value", titleBn: "অংশীদারিত্বের মূল্য", bodyEn: "Creates CSR, ESG and future carbon-credit-aligned opportunities.", bodyBn: "CSR, ESG এবং ভবিষ্যৎ কার্বন-ক্রেডিট সংশ্লিষ্ট সুযোগ তৈরি করে।" },
] as const;

export interface Sdg {
  number: number;
  colorClass: string;
  labelEn: string;
  labelBn: string;
}

/** Plain colored tiles (not the official UN SDG icon set, which is licensed). */
export const SDGS: readonly Sdg[] = [
  { number: 4, colorClass: "bg-[#C5192D]", labelEn: "Quality Education", labelBn: "মানসম্মত শিক্ষা" },
  { number: 13, colorClass: "bg-[#3F7E44]", labelEn: "Climate Action", labelBn: "জলবায়ু কর্মপরিকল্পনা" },
  { number: 15, colorClass: "bg-[#56C02B]", labelEn: "Life on Land", labelBn: "স্থলজ জীবন" },
  { number: 17, colorClass: "bg-[#19486A]", labelEn: "Partnerships for the Goals", labelBn: "লক্ষ্য অর্জনে অংশীদারিত্ব" },
] as const;

export interface PartnerType {
  icon: string;
  titleEn: string;
  titleBn: string;
}

export const PARTNER_TYPES: readonly PartnerType[] = [
  { icon: "Handshake", titleEn: "CSR Partnership", titleBn: "সিএসআর অংশীদারিত্ব" },
  { icon: "GraduationCap", titleEn: "School / University Partnership", titleBn: "স্কুল / বিশ্ববিদ্যালয় অংশীদারিত্ব" },
  { icon: "Satellite", titleEn: "GIS & Monitoring Partnership", titleBn: "জিআইএস ও পর্যবেক্ষণ অংশীদারিত্ব" },
  { icon: "Landmark", titleEn: "Climate Finance / Carbon Partnership", titleBn: "জলবায়ু অর্থায়ন / কার্বন অংশীদারিত্ব" },
] as const;

export interface Official {
  roleEn: string;
  roleBn: string;
  name: string;
  detailEn: string;
  detailBn: string;
}

export const LAUNCH_OFFICIALS: readonly Official[] = [
  {
    roleEn: "Chief Guest",
    roleBn: "প্রধান অতিথি",
    name: "Professor Dr. Abdus Salam",
    detailEn: "Pro-Vice Chancellor (Education), University of Dhaka",
    detailBn: "প্রো-ভাইস চ্যান্সেলর (শিক্ষা), ঢাকা বিশ্ববিদ্যালয়",
  },
  {
    roleEn: "Chair",
    roleBn: "সভাপতি",
    name: "Professor Dr. Ahmad Kamruzzaman Majumder",
    detailEn: "Dean, Faculty of Science, SUB · Founder-Chair, CAPS",
    detailBn: "ডিন, বিজ্ঞান অনুষদ, এসইউবি · প্রতিষ্ঠাতা-সভাপতি, ক্যাপস",
  },
  {
    roleEn: "Keynote Speaker",
    roleBn: "মূল বক্তা",
    name: "Abu Jubayer",
    detailEn: "Managing Director, SRCL",
    detailBn: "ব্যবস্থাপনা পরিচালক, এসআরসিএল",
  },
  {
    roleEn: "Partners",
    roleBn: "অংশীদার",
    name: "CAPS · Climate Frontiers · FLOWER",
    detailEn: "",
    detailBn: "",
  },
] as const;

export interface Organizer {
  name: string;
  logo: string;
}

export const ORGANIZER: Organizer = { name: "SRCL", logo: `${A}logo-srcl.png` };

export const CO_ORGANIZERS: readonly Organizer[] = [
  { name: "Climate Frontier", logo: `${A}logo-climate-frontier.png` },
  { name: "CAPS", logo: `${A}logo-caps.png` },
  { name: "FLOWER", logo: `${A}logo-flower.png` },
] as const;

export const HERO_IMAGES = {
  main: `${A}hero-1.jpg`,
  inset1: `${A}hero-2.jpg`,
  inset2: `${A}hero-3.jpg`,
} as const;

export interface GalleryPhoto {
  src: string;
  captionEn: string;
  captionBn: string;
}

export const LAUNCH_GALLERY: readonly GalleryPhoto[] = [
  { src: `${A}gallery-1.jpg`, captionEn: "Tree plantation ceremony", captionBn: "বৃক্ষরোপণ অনুষ্ঠান" },
  { src: `${A}gallery-2.jpg`, captionEn: "Launch session at Jatiya Press Club", captionBn: "জাতীয় প্রেসক্লাবে উদ্বোধনী অধিবেশন" },
  { src: `${A}gallery-3.jpg`, captionEn: "Plant distribution to young participants", captionBn: "তরুণ অংশগ্রহণকারীদের মাঝে চারা বিতরণ" },
  { src: `${A}gallery-4.jpg`, captionEn: "Keynote presentation by Abu Jubayer", captionBn: "আবু জুবায়েরের মূল বক্তব্য" },
  { src: `${A}gallery-5.jpg`, captionEn: "Group photo with participants", captionBn: "অংশগ্রহণকারীদের সাথে গ্রুপ ছবি" },
  { src: `${A}gallery-6.jpg`, captionEn: "Media presence and coverage", captionBn: "গণমাধ্যমের উপস্থিতি ও সংবাদ কভারেজ" },
] as const;

export type MediaType = "online" | "tv" | "social";

export const MEDIA_TYPES: readonly MediaType[] = ["online", "tv", "social"] as const;

export const MEDIA_TYPE_LABELS_EN: Record<MediaType, string> = {
  online: "Online News",
  tv: "TV / Video",
  social: "Social Media",
};

export const MEDIA_TYPE_LABELS_BN: Record<MediaType, string> = {
  online: "অনলাইন সংবাদ",
  tv: "টিভি / ভিডিও",
  social: "সোশ্যাল মিডিয়া",
};

export interface MediaCoverage {
  rank: number;
  outlet: string;
  logo?: string;
  title: string;
  url: string;
  type: MediaType;
}

/** Real published coverage, from section 7/Plant_Scholar_Media_Coverage_Table.xlsx. Titles are in their original publication language and are not translated per-locale. */
export const MEDIA_COVERAGE: readonly MediaCoverage[] = [
  { rank: 1, outlet: "Dhaka Mail", logo: `${A}media/dhaka-mail.webp`, title: "গাছ পরিচর্যায় দেওয়া হবে ‘বৃক্ষ বৃত্তি’", url: "https://dhakamail.com/national/312163", type: "online" },
  { rank: 2, outlet: "BVNews24", logo: `${A}media/bvnews24.webp`, title: "বৃক্ষরোপন ও পরিচর্যার করলে ‘বৃক্ষ বৃত্তি’ পাবে শিক্ষার্থীরা", url: "https://www.bvnews24.com/education/news/208287", type: "online" },
  { rank: 3, outlet: "Daily Sun", logo: `${A}media/daily-sun.svg`, title: "‘Plant Scholar’ launched to scale up tree plantation with tech support", url: "https://www.daily-sun.com/bangladesh/882376/plant-scholar-launched-to-scale-up-tree-plantation-with-tech-support", type: "online" },
  { rank: 4, outlet: "Daily Inqilab", logo: `${A}media/daily-inqilab.png`, title: "গাছ পরিচর্যায় দেওয়া হবে ‘বৃক্ষ বৃত্তি’", url: "https://dailyinqilab.com/bangladesh/news/909284", type: "online" },
  { rank: 5, outlet: "Dhaka Stream", logo: `${A}media/dhaka-stream.svg`, title: "First-ever ‘Plant Scholar’ initiative launched in Dhaka", url: "https://www.dhakastream.net/bangladesh/first-ever-plant-scholar-initiative-launched-dhaka-196321", type: "online" },
  { rank: 6, outlet: "VolunteerNews24.com", logo: `${A}media/volunteer-news24.png`, title: "বৃক্ষ রোপন ও পরিচর্যার জন্য বৃক্ষ বৃত্তি পাবে শিক্ষার্থীরা", url: "https://www.volunteernews24.com/archives/3877", type: "online" },
  { rank: 7, outlet: "সবুজ নিশান", logo: `${A}media/sobuj-nishan.png`, title: "গাছ লাগিয়ে ও পরিচর্যা করলেই মিলবে ‘বৃক্ষ বৃত্তি’, দেশে শুরু নতুন পরিবেশ শিক্ষা উদ্যোগ", url: "https://sobujnishan.com/news/education/22234/", type: "online" },
  { rank: 8, outlet: "News24bd", logo: `${A}media/news24bd.webp`, title: "সবুজ ভবিষ্যৎ গড়তে শুরু হচ্ছে প্রযুক্তিভিত্তিক ‘প্ল্যান্ট স্কলার’", url: "https://www.facebook.com/enews24bdonline/posts/122275963844077702/", type: "social" },
  { rank: 9, outlet: "Jamuna Television", logo: `${A}media/jamuna-tv.png`, title: "বৃক্ষ রোপণে তরুণদের উৎসাহিত করতে নতুন উদ্যোগ ‘প্ল্যান্ট স্কলার’", url: "https://www.youtube.com/watch?v=eMHbOb8qH_o", type: "tv" },
  { rank: 10, outlet: "Ekushey Television", logo: `${A}media/ekushey-tv.png`, title: "বৃক্ষ বৃত্তি বৃক্ষরোপণ কর্মসূচি উপলক্ষে সংবাদ সম্মেলন", url: "https://www.facebook.com/share/v/18qV84U8AT/", type: "online" },
  { rank: 11, outlet: "The Good Morning", logo: `${A}media/good-morning.png`, title: "‘Plant Scholar’ launched to scale up tree plantation with tech support", url: "https://thegoodmorning.net/archives/44443", type: "online" },
  { rank: 12, outlet: "The Prime TV", logo: `${A}media/prime-tv.png`, title: "শিক্ষা বৃত্তির মতো এবার বৃক্ষ রোপণ ও পরিচর্যার জন্য বৃক্ষ বৃত্তি পাবে শিক্ষার্থীরা", url: "https://theprimetv.com/news/national/2606257370?sfnsn=mo", type: "online" },
] as const;

export const LAUNCH_DATE_ISO = "2026-06-25";
```

> Note on the Bangla strings above: they're written as `\uXXXX` escapes here only because this plan document must round-trip through plain ASCII tooling. When you actually create `lib/plant-scholar.ts`, write the literal Bangla characters (copy them straight from `web page layout.png` / the `.docx` files you already extracted, or let your editor render the escapes and re-save as UTF-8 source) — do not ship literal `\u...` escape sequences in the file.

- [ ] **Step 2: Verify the file compiles**

```bash
npx tsc --noEmit --pretty false
```

Expected: no errors referencing `lib/plant-scholar.ts`.

- [ ] **Step 3: Commit**

```bash
git add lib/plant-scholar.ts
git commit -m "feat: add Plant Scholar structured content data layer"
```

---

### Task 3: Icon-key helper

**Files:**
- Create: `components/impact/plantScholarIcons.tsx`

**Interfaces:**
- Consumes: icon key strings from `lib/plant-scholar.ts` (`"Users"`, `"Sprout"`, `"MapPin"`, `"Smartphone"`, `"Satellite"`, `"GraduationCap"`, `"TrendingUp"`, `"AlertCircle"`, `"Lightbulb"`, `"Award"`, `"Leaf"`, `"ClipboardList"`, `"Activity"`, `"Wind"`, `"ShieldCheck"`, `"Database"`, `"Handshake"`, `"Landmark"`, `"Calendar"`, `"Newspaper"`).
- Produces: `plantScholarIcon(key: string): LucideIcon`, used by every section component.

- [ ] **Step 1: Write the helper**

```typescript
// components/impact/plantScholarIcons.tsx
import {
  Users,
  Sprout,
  MapPin,
  Smartphone,
  Satellite,
  GraduationCap,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  Award,
  Leaf,
  ClipboardList,
  Activity,
  Wind,
  ShieldCheck,
  Database,
  Handshake,
  Landmark,
  Calendar,
  Newspaper,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Users,
  Sprout,
  MapPin,
  Smartphone,
  Satellite,
  GraduationCap,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  Award,
  Leaf,
  ClipboardList,
  Activity,
  Wind,
  ShieldCheck,
  Database,
  Handshake,
  Landmark,
  Calendar,
  Newspaper,
};

/** Resolve a Plant Scholar data-layer icon key to a lucide icon component. */
export function plantScholarIcon(key: string): LucideIcon {
  return ICONS[key] ?? Leaf;
}
```

- [ ] **Step 2: Verify it compiles**

```bash
npx tsc --noEmit --pretty false
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/impact/plantScholarIcons.tsx
git commit -m "feat: add Plant Scholar icon-key resolver"
```

---

### Task 4: Expand the `dict.pages.plantScholar` schema and English copy

**Files:**
- Modify: `lib/i18n/index.ts:369-389` (the `plantScholar` block in the `Dict` interface)
- Modify: `lib/i18n/en.ts:476-496`

**Interfaces:**
- Produces: `dict.pages.plantScholar.*` fields every component in Tasks 6-13 reads via `p.<field>`.

- [ ] **Step 1: Replace the `plantScholar` interface block in `lib/i18n/index.ts`**

Replace the existing block (lines 369-389) with:

```typescript
    plantScholar: {
      eyebrow: string;
      title: string;
      titleBn: string;
      lead: string;
      badgeLaunched: string;
      badgeVenue: string;
      badgeMedia: string;
      organizedByLabel: string;
      coOrganizedByLabel: string;
      becomePartnerCta: string;
      viewMediaCoverageCta: string;
      mediaStripHeading: string;
      whyHeading: string;
      launchEventHeading: string;
      launchEventBody: string;
      howItWorksHeading: string;
      monitoringHeading: string;
      monitoringBody: string;
      monitoringCta: string;
      trackingHeading: string;
      impactModelHeading: string;
      sdgHeading: string;
      sdgLead: string;
      galleryHeading: string;
      mediaCoverageHeading: string;
      mediaFilterAllLabel: string;
      readCoverageCta: string;
      watchVideoCta: string;
      partnerHeading: string;
      partnerBody: string;
      partnerCta: string;
    };
```

- [ ] **Step 2: Replace the `plantScholar` block in `lib/i18n/en.ts`**

Replace the existing block (lines 476-496) with:

```typescript
    plantScholar: {
      eyebrow: "Flagship initiative",
      title: "Plant Scholar.",
      titleBn: "বৃক্ষ বৃত্তি",
      lead: "Plant Scholar turns students and young people into guardians of trees, combining plantation, long-term care, GIS-based monitoring, SAT-MRV tracking, and scholarship recognition.",
      badgeLaunched: "Launched on 25 June 2026",
      badgeVenue: "Jatiya Press Club, Dhaka",
      badgeMedia: "Media Outlets Covered",
      organizedByLabel: "Organized by",
      coOrganizedByLabel: "Co-organized by",
      becomePartnerCta: "Become a Partner",
      viewMediaCoverageCta: "View Media Coverage",
      mediaStripHeading: "Covered by national media and digital platforms",
      whyHeading: "Why Plant Scholar Matters",
      launchEventHeading: "Official Launch at Jatiya Press Club",
      launchEventBody: "Plant Scholar was officially launched on 25 June 2026 at Tofazzal Hossain Manik Mia Hall, Jatiya Press Club, Dhaka. The event brought together environmental experts, academics, journalists, youth organizations and partner institutions to introduce a technology-driven model for tree plantation and long-term care.",
      howItWorksHeading: "How Plant Scholar Works",
      monitoringHeading: "Technology-Based Monitoring for Real Survival",
      monitoringBody: "Plant Scholar uses GIS-based monitoring and SAT-MRV-supported observation to track real progress, not just plantation numbers.",
      monitoringCta: "Explore Monitoring Dashboard",
      trackingHeading: "Tracking What Matters",
      impactModelHeading: "Our Impact Model",
      sdgHeading: "Aligned with SDGs",
      sdgLead: "Plant Scholar contributes to Sustainable Development Goals.",
      galleryHeading: "Moments from the Launch",
      mediaCoverageHeading: "Media Coverage",
      mediaFilterAllLabel: "All",
      readCoverageCta: "Read Coverage",
      watchVideoCta: "Watch Video",
      partnerHeading: "Partner with Plant Scholar",
      partnerBody: "Corporate partners, development organizations and educational institutions can support sapling distribution, training, digital monitoring, youth engagement and ESG-aligned reporting through Plant Scholar.",
      partnerCta: "Explore CSR & ESG Partnership",
    },
```

- [ ] **Step 3: Verify**

```bash
npx tsc --noEmit --pretty false
```

Expected: errors only in `bn.ts` (not yet updated) and any page file still referencing removed fields — both resolved by Tasks 5 and 14. If `en.ts` alone has errors, fix them before proceeding.

- [ ] **Step 4: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts
git commit -m "feat: expand Plant Scholar dict schema with real English copy"
```

---

### Task 5: Bangla copy for `dict.pages.plantScholar`

**Files:**
- Modify: `lib/i18n/bn.ts:475-` (the existing `plantScholar` block)

**Interfaces:**
- Consumes: the interface shape from Task 4, Step 1.
- Produces: `bn.ts` satisfying `Dict`.

- [ ] **Step 1: Replace the `plantScholar` block in `lib/i18n/bn.ts`**

```typescript
    plantScholar: {
      eyebrow: "ফ্ল্যাগশিপ উদ্যোগ",
      title: "প্ল্যান্ট স্কলার",
      titleBn: "বৃক্ষ বৃত্তি",
      lead: "প্ল্যান্ট স্কলার শিক্ষার্থী ও তরুণদের গাছের রক্ষকে পরিণত করে, যা রোপণ, দীর্ঘমেয়াদী পরিচর্যা, GIS-ভিত্তিক পর্যবেক্ষণ, SAT-MRV ট্র্যাকিং এবং বৃত্তি স্বীকৃতিকে একত্রিত করে।",
      badgeLaunched: "উদ্বোধন হয়েছে ২৫ জুন ২০২৬",
      badgeVenue: "জাতীয় প্রেসক্লাব, ঢাকা",
      badgeMedia: "গণমাধ্যমে কভারেজ",
      organizedByLabel: "আয়োজনে",
      coOrganizedByLabel: "সহ-আয়োজনে",
      becomePartnerCta: "অংশীদার হন",
      viewMediaCoverageCta: "গণমাধ্যম কভারেজ দেখুন",
      mediaStripHeading: "জাতীয় গণমাধ্যম ও ডিজিটাল প্ল্যাটফর্মে কভারেজ",
      whyHeading: "প্ল্যান্ট স্কলার কেন গুরুত্বপূর্ণ",
      launchEventHeading: "জাতীয় প্রেসক্লাবে আনুষ্ঠানিক উদ্বোধন",
      launchEventBody: "প্ল্যান্ট স্কলার আনুষ্ঠানিকভাবে উদ্বোধন করা হয় ২৫ জুন ২০২৬ তারিখে, তোফাজ্জল হোসেন মানিক মিয়া হল, জাতীয় প্রেসক্লাব, ঢাকায়। এই আয়োজনে পরিবেশবিদ, অ্যাকাডেমিক, সাংবাদিক, তরুণ সংগঠন ও অংশীদার প্রতিষ্ঠান একত্রিত হয়, যা বৃক্ষরোপণ ও দীর্ঘমেয়াদী পরিচর্যার জন্য প্রযুক্তিনির্ভর একটি মডেল প্রবর্তন করে।",
      howItWorksHeading: "প্ল্যান্ট স্কলার কীভাবে কাজ করে",
      monitoringHeading: "প\u09cд্রকৃত টিকে থাকার জন্য প্রযুক্তি-ভিত্তিক পর্যবেক্ষণ",
      monitoringBody: "প্ল্যান্ট স্কলার প্রকৃত অগ্রগতি ট্র্যাক করতে GIS-ভিত্তিক পর্যবেক্ষণ এবং SAT-MRV সমর্থিত পর্যবেক্ষণ ব্যবহার করে, শুধু রোপণের সংখ্যা নয়।",
      monitoringCta: "পর্যবেক্ষণ ড্যাশবোর্ড দেখুন",
      trackingHeading: "যা পর্যবেক্ষণ করা হয়",
      impactModelHeading: "আমাদের প্রভাব মডেল",
      sdgHeading: "SDG এর সাথে সঙ্গতিপূর্ণ",
      sdgLead: "প্ল্যান্ট স্কলার টেকসিকেল উন্নয়ন লক্ষ্যমাত্রায় অবদান রাখে।",
      galleryHeading: "উদ্বোধনের মুহূর্ত",
      mediaCoverageHeading: "গণমাধ্যম কভারেজ",
      mediaFilterAllLabel: "সকল",
      readCoverageCta: "কভারেজ পড়ুন",
      watchVideoCta: "ভিডিও দেখুন",
      partnerHeading: "প্ল্যান্ট স্কলারের সাথে অংশীদার হন",
      partnerBody: "কর্পোরেট অংশীদার, উন্নয়ন সংস্থা এবং শিক্ষা প্রতিষ্ঠান প্ল্যান্ট স্কলারের মাধ্যমে চারা বিতরণ, প্রশিক্ষণ, ডিজিটাল পর্যবেক্ষণ, তরুণ সম্পৃক্ততা এবং ESG-সংশ্লিষ্ট রিপোর্টিংয় সহযোগিতা করতে পারে।",
      partnerCta: "CSR & ESG অংশীদারিত্ব দেখুন",
    },
```

> Same note as Task 2: write literal Bangla UTF-8 characters in the real file, not `\u` escapes. Cross-check the escapes above render correctly after paste (open the file and visually confirm Bangla glyphs, not mojibake) before committing.

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit --pretty false
```

Expected: no errors — `Dict` is now satisfied by both `en.ts` and `bn.ts`.

- [ ] **Step 3: Commit**

```bash
git add lib/i18n/bn.ts
git commit -m "feat: add Bangla copy for Plant Scholar page sections"
```

---

### Task 6: `PlantScholarHero.tsx` (section 1)

**Files:**
- Create: `components/impact/PlantScholarHero.tsx`

**Interfaces:**
- Consumes: `HERO_IMAGES`, `ORGANIZER`, `CO_ORGANIZERS`, `MEDIA_COVERAGE` (for `.length`), `LAUNCH_DATE_ISO` from `lib/plant-scholar.ts`; `dict.pages.plantScholar` fields `eyebrow, title, titleBn, lead, badgeLaunched, badgeVenue, badgeMedia, organizedByLabel, coOrganizedByLabel, becomePartnerCta, viewMediaCoverageCta`; `Locale` from `lib/i18n`.
- Produces: `<PlantScholarHero lang={lang} dict={p} />` rendered first in `page.tsx`.

- [ ] **Step 1: Write the component**

```tsx
// components/impact/PlantScholarHero.tsx
import Image from "next/image";
import { Calendar, MapPin, Newspaper } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Cta } from "@/components/ui/cta";
import { Reveal } from "@/components/ui/Reveal";
import { HERO_IMAGES, ORGANIZER, CO_ORGANIZERS, MEDIA_COVERAGE } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarHeroProps {
  lang: Locale;
  dict: {
    eyebrow: string;
    title: string;
    titleBn: string;
    lead: string;
    badgeLaunched: string;
    badgeVenue: string;
    badgeMedia: string;
    organizedByLabel: string;
    coOrganizedByLabel: string;
    becomePartnerCta: string;
    viewMediaCoverageCta: string;
  };
}

export function PlantScholarHero({ lang, dict: p }: PlantScholarHeroProps) {
  return (
    <section className="relative overflow-hidden bg-canopy-gradient py-section">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="font-label-caps text-on-primary/80">{p.eyebrow}</span>
            <h1 className="font-display-md text-on-primary mt-2">{p.title}</h1>
            <p className="font-headline-md text-on-primary/95 mt-1">{p.titleBn}</p>
            <p className="font-body-lg text-on-primary/85 mt-4 max-w-xl text-pretty">{p.lead}</p>

            <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <div className="flex items-center gap-2 text-on-primary/90">
                <Calendar className="size-4 shrink-0" aria-hidden />
                <span className="font-body-sm">{p.badgeLaunched}</span>
              </div>
              <div className="flex items-center gap-2 text-on-primary/90">
                <MapPin className="size-4 shrink-0" aria-hidden />
                <span className="font-body-sm">{p.badgeVenue}</span>
              </div>
              <div className="flex items-center gap-2 text-on-primary/90">
                <Newspaper className="size-4 shrink-0" aria-hidden />
                <span className="font-body-sm">
                  {MEDIA_COVERAGE.length}+ {p.badgeMedia}
                </span>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
              <div className="flex items-center gap-2">
                <span className="font-label-caps text-on-primary/70">{p.organizedByLabel}</span>
                <Image src={ORGANIZER.logo} alt={ORGANIZER.name} width={80} height={32} className="h-8 w-auto object-contain" />
              </div>
              <div className="flex items-center gap-3">
                <span className="font-label-caps text-on-primary/70">{p.coOrganizedByLabel}</span>
                {CO_ORGANIZERS.map((org) => (
                  <Image key={org.name} src={org.logo} alt={org.name} width={70} height={28} className="h-7 w-auto object-contain" />
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Cta href={`/${lang}/impact/csr-esg-partnership`}>{p.becomePartnerCta}</Cta>
              <Cta href="#media-coverage" variant="ghost-light">
                {p.viewMediaCoverageCta}
              </Cta>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3]">
              <div className="absolute inset-0 overflow-hidden rounded-xl">
                <Image src={HERO_IMAGES.main} alt="SRCL officials and guests planting a tree at the Plant Scholar launch" fill sizes="(max-width: 1024px) 100vw, 55vw" priority className="object-cover" />
              </div>
              <div className="absolute -bottom-6 right-4 aspect-[4/3] w-2/5 overflow-hidden rounded-lg border-4 border-surface shadow-lg sm:right-6">
                <Image src={HERO_IMAGES.inset1} alt="Panel discussion at the Plant Scholar launch event" fill sizes="220px" className="object-cover" />
              </div>
              <div className="absolute -top-6 right-10 aspect-[4/3] w-1/3 overflow-hidden rounded-lg border-4 border-surface shadow-lg sm:right-14">
                <Image src={HERO_IMAGES.inset2} alt="Speaker addressing attendees at the Plant Scholar launch" fill sizes="180px" className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
```

`Cta`'s real signature (`components/ui/cta.tsx`): `{ href, children, variant?: "primary" | "secondary" | "ghost-light" | "light", className? }`, defaulting to `variant="primary"` — so the first button above needs no `variant` prop at all, and `variant="ghost-light"` on the second is correct as written.

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit --pretty false
```

Expected: no errors in this file (page.tsx won't compile yet until Task 14 — ignore unrelated errors there for now).

- [ ] **Step 3: Commit**

```bash
git add components/impact/PlantScholarHero.tsx
git commit -m "feat: add Plant Scholar hero section"
```

---

### Task 7: `PlantScholarMediaStrip.tsx` (section 2)

**Files:**
- Create: `components/impact/PlantScholarMediaStrip.tsx`

**Interfaces:**
- Consumes: `MEDIA_COVERAGE` from `lib/plant-scholar.ts`; `dict.pages.plantScholar.mediaStripHeading`.
- Produces: `<PlantScholarMediaStrip heading={p.mediaStripHeading} />`.

- [ ] **Step 1: Write the component** (plain horizontal scroll strip, not the marquee — 12 logos don't need `PartnersNetwork`'s continuous-scroll machinery; a `snap`-scrolling row matches the mockup's `< >` arrow affordance without JS state)

```tsx
// components/impact/PlantScholarMediaStrip.tsx
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { MEDIA_COVERAGE } from "@/lib/plant-scholar";

interface PlantScholarMediaStripProps {
  heading: string;
}

export function PlantScholarMediaStrip({ heading }: PlantScholarMediaStripProps) {
  return (
    <section className="border-y border-outline-variant/40 bg-surface-container-lowest py-8">
      <Container>
        <p className="font-label-caps text-on-surface-variant text-center">{heading}</p>
        <div className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
          {MEDIA_COVERAGE.map((m) => (
            <div key={m.outlet} className="flex h-14 w-32 shrink-0 snap-start items-center justify-center">
              {m.logo ? (
                <Image src={m.logo} alt={m.outlet} width={128} height={56} className="max-h-full w-auto object-contain grayscale transition-[filter] hover:grayscale-0" />
              ) : (
                <span className="font-body-sm text-on-surface-variant text-center">{m.outlet}</span>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit --pretty false
```

- [ ] **Step 3: Commit**

```bash
git add components/impact/PlantScholarMediaStrip.tsx
git commit -m "feat: add Plant Scholar media logos strip"
```

---

### Task 8: `PlantScholarWhySection.tsx` + `PlantScholarLaunchEvent.tsx` (section 3)

**Files:**
- Create: `components/impact/PlantScholarWhySection.tsx`
- Create: `components/impact/PlantScholarLaunchEvent.tsx`

**Interfaces:**
- Consumes: `WHY_CARDS`, `LAUNCH_OFFICIALS` from `lib/plant-scholar.ts`; `plantScholarIcon` from `components/impact/plantScholarIcons.tsx`; dict fields `whyHeading, launchEventHeading, launchEventBody`.
- Produces: two components composed side-by-side in one `<section>` in `page.tsx` (left: Why, right: Launch Event — matches the mockup's two-column section 3).

- [ ] **Step 1: Write `PlantScholarWhySection.tsx`**

```tsx
// components/impact/PlantScholarWhySection.tsx
import { plantScholarIcon } from "@/components/impact/plantScholarIcons";
import { WHY_CARDS } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarWhySectionProps {
  lang: Locale;
  heading: string;
}

export function PlantScholarWhySection({ lang, heading }: PlantScholarWhySectionProps) {
  const isBn = lang === "bn";
  return (
    <div>
      <h2 className="font-headline-md text-on-surface">{heading}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {WHY_CARDS.map((card) => {
          const Icon = plantScholarIcon(card.icon);
          return (
            <div key={card.titleEn} className="rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-5">
              <Icon className="size-6 text-primary" aria-hidden />
              <h3 className="font-title-lg text-on-surface mt-3">{isBn ? card.titleBn : card.titleEn}</h3>
              <p className="font-body-sm text-on-surface-variant mt-2 text-pretty">{isBn ? card.bodyBn : card.bodyEn}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Write `PlantScholarLaunchEvent.tsx`**

```tsx
// components/impact/PlantScholarLaunchEvent.tsx
import Image from "next/image";
import { LAUNCH_OFFICIALS } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarLaunchEventProps {
  lang: Locale;
  heading: string;
  body: string;
}

export function PlantScholarLaunchEvent({ lang, heading, body }: PlantScholarLaunchEventProps) {
  const isBn = lang === "bn";
  return (
    <div>
      <h2 className="font-headline-md text-on-surface">{heading}</h2>
      <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{body}</p>

      <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
        {LAUNCH_OFFICIALS.map((o) => (
          <div key={o.roleEn}>
            <dt className="font-label-caps text-secondary">{isBn ? o.roleBn : o.roleEn}</dt>
            <dd className="font-body-sm text-on-surface mt-1">{o.name}</dd>
            {(isBn ? o.detailBn : o.detailEn) && (
              <dd className="font-body-sm text-on-surface-variant">{isBn ? o.detailBn : o.detailEn}</dd>
            )}
          </div>
        ))}
      </dl>

      <div className="relative mt-6 aspect-video overflow-hidden rounded-lg">
        <Image
          src="/assets/plant-scholar/launch-event.jpg"
          alt="Speaker addressing the audience at the Plant Scholar launch, Jatiya Press Club"
          fill
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Verify**

```bash
npx tsc --noEmit --pretty false
```

- [ ] **Step 4: Commit**

```bash
git add components/impact/PlantScholarWhySection.tsx components/impact/PlantScholarLaunchEvent.tsx
git commit -m "feat: add Plant Scholar Why Matters and Launch Event sections"
```

---

### Task 9: `PlantScholarProcessSteps.tsx` + `PlantScholarMonitoring.tsx` (section 4)

**Files:**
- Create: `components/impact/PlantScholarProcessSteps.tsx`
- Create: `components/impact/PlantScholarMonitoring.tsx`

**Interfaces:**
- Consumes: `PROCESS_STEPS`, `TRACKING_ITEMS` from `lib/plant-scholar.ts`; `plantScholarIcon`; dict fields `howItWorksHeading, monitoringHeading, monitoringBody, monitoringCta, trackingHeading`.

- [ ] **Step 1: Write `PlantScholarProcessSteps.tsx`** (7-step horizontal process, wraps to 2 rows on smaller screens since 7 columns won't fit)

```tsx
// components/impact/PlantScholarProcessSteps.tsx
import { plantScholarIcon } from "@/components/impact/plantScholarIcons";
import { PROCESS_STEPS } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarProcessStepsProps {
  lang: Locale;
  heading: string;
}

export function PlantScholarProcessSteps({ lang, heading }: PlantScholarProcessStepsProps) {
  const isBn = lang === "bn";
  return (
    <div>
      <h2 className="font-headline-md text-on-surface text-center">{heading}</h2>
      <ol className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-7 lg:gap-3">
        {PROCESS_STEPS.map((step) => {
          const Icon = plantScholarIcon(step.icon);
          return (
            <li key={step.n} className="flex flex-col items-center text-center">
              <div className="flex size-16 items-center justify-center rounded-full border border-primary/30 bg-primary/8">
                <Icon className="size-7 text-primary" aria-hidden />
              </div>
              <span className="font-label-caps text-secondary mt-2">{step.n}</span>
              <h3 className="font-title-lg text-on-surface mt-1 text-balance">{isBn ? step.titleBn : step.titleEn}</h3>
              <p className="font-body-sm text-on-surface-variant mt-1 text-pretty">{isBn ? step.bodyBn : step.bodyEn}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
```

- [ ] **Step 2: Write `PlantScholarMonitoring.tsx`**

```tsx
// components/impact/PlantScholarMonitoring.tsx
import Image from "next/image";
import { plantScholarIcon } from "@/components/impact/plantScholarIcons";
import { TRACKING_ITEMS } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarMonitoringProps {
  lang: Locale;
  heading: string;
  body: string;
  trackingHeading: string;
}

export function PlantScholarMonitoring({ lang, heading, body, trackingHeading }: PlantScholarMonitoringProps) {
  const isBn = lang === "bn";
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr_0.9fr] lg:items-center">
      <div>
        <h2 className="font-headline-md text-on-surface">{heading}</h2>
        <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{body}</p>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-outline-variant/50">
        <Image
          src="/assets/plant-scholar/dashboard-mockup.png"
          alt="Plant Scholar monitoring dashboard showing tree counts, survival rate, species distribution and growth status"
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-contain bg-surface-container-lowest"
        />
      </div>

      <div className="rounded-xl bg-secondary p-6">
        <h3 className="font-title-lg text-on-primary">{trackingHeading}</h3>
        <ul className="mt-4 space-y-4">
          {TRACKING_ITEMS.map((item) => {
            const Icon = plantScholarIcon(item.icon);
            return (
              <li key={item.labelEn} className="flex gap-3">
                <Icon className="size-5 shrink-0 text-on-primary/80" aria-hidden />
                <div>
                  <p className="font-label-caps text-on-primary/90">{isBn ? item.labelBn : item.labelEn}</p>
                  <p className="font-body-sm text-on-primary/70">{isBn ? item.bodyBn : item.bodyEn}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Verify**

```bash
npx tsc --noEmit --pretty false
```

- [ ] **Step 4: Commit**

```bash
git add components/impact/PlantScholarProcessSteps.tsx components/impact/PlantScholarMonitoring.tsx
git commit -m "feat: add Plant Scholar process steps and monitoring dashboard sections"
```

---

### Task 10: `PlantScholarImpactModel.tsx` (section 5)

**Files:**
- Create: `components/impact/PlantScholarImpactModel.tsx`

**Interfaces:**
- Consumes: `IMPACT_PILLARS`, `SDGS` from `lib/plant-scholar.ts`; `plantScholarIcon`; dict fields `impactModelHeading, sdgHeading, sdgLead`.

- [ ] **Step 1: Write the component**

```tsx
// components/impact/PlantScholarImpactModel.tsx
import { plantScholarIcon } from "@/components/impact/plantScholarIcons";
import { IMPACT_PILLARS, SDGS } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarImpactModelProps {
  lang: Locale;
  impactHeading: string;
  sdgHeading: string;
  sdgLead: string;
}

export function PlantScholarImpactModel({ lang, impactHeading, sdgHeading, sdgLead }: PlantScholarImpactModelProps) {
  const isBn = lang === "bn";
  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <h2 className="font-headline-md text-on-surface">{impactHeading}</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {IMPACT_PILLARS.map((pillar) => {
            const Icon = plantScholarIcon(pillar.icon);
            return (
              <div key={pillar.titleEn} className="rounded-xl bg-secondary p-5">
                <Icon className="size-6 text-primary-fixed-dim" aria-hidden />
                <h3 className="font-title-lg text-on-primary mt-3 text-balance">{isBn ? pillar.titleBn : pillar.titleEn}</h3>
                <p className="font-body-sm text-on-primary/75 mt-1 text-pretty">{isBn ? pillar.bodyBn : pillar.bodyEn}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="font-headline-md text-on-surface">{sdgHeading}</h2>
        <p className="font-body-sm text-on-surface-variant mt-2 text-pretty">{sdgLead}</p>
        <div className="mt-4 grid grid-cols-4 gap-3">
          {SDGS.map((sdg) => (
            <div
              key={sdg.number}
              className={`flex aspect-square flex-col items-center justify-center rounded-lg p-2 text-center text-white ${sdg.colorClass}`}
              title={isBn ? sdg.labelBn : sdg.labelEn}
            >
              <span className="font-display-md">{sdg.number}</span>
              <span className="font-label-caps mt-0.5 text-[9px] leading-tight">{isBn ? sdg.labelBn : sdg.labelEn}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit --pretty false
```

- [ ] **Step 3: Commit**

```bash
git add components/impact/PlantScholarImpactModel.tsx
git commit -m "feat: add Plant Scholar impact model and SDG alignment section"
```

---

### Task 11: `PlantScholarLaunchGallery.tsx` (section 6)

**Files:**
- Create: `components/impact/PlantScholarLaunchGallery.tsx`

**Interfaces:**
- Consumes: `LAUNCH_GALLERY` from `lib/plant-scholar.ts`; dict field `galleryHeading`.

- [ ] **Step 1: Write the component**

```tsx
// components/impact/PlantScholarLaunchGallery.tsx
import Image from "next/image";
import { LAUNCH_GALLERY } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarLaunchGalleryProps {
  lang: Locale;
  heading: string;
}

export function PlantScholarLaunchGallery({ lang, heading }: PlantScholarLaunchGalleryProps) {
  const isBn = lang === "bn";
  return (
    <div>
      <h2 className="font-headline-md text-on-surface">{heading}</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {LAUNCH_GALLERY.map((photo) => (
          <figure key={photo.src}>
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <Image
                src={photo.src}
                alt={isBn ? photo.captionBn : photo.captionEn}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <figcaption className="font-body-sm text-on-surface-variant mt-2 text-pretty">
              {isBn ? photo.captionBn : photo.captionEn}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit --pretty false
```

- [ ] **Step 3: Commit**

```bash
git add components/impact/PlantScholarLaunchGallery.tsx
git commit -m "feat: add Plant Scholar launch gallery section"
```

---

### Task 12: `PlantScholarMediaCoverage.tsx` (section 7, client filter)

**Files:**
- Create: `components/impact/PlantScholarMediaCoverage.tsx`

**Interfaces:**
- Consumes: `MEDIA_COVERAGE`, `MEDIA_TYPES`, `MEDIA_TYPE_LABELS_EN`, `MEDIA_TYPE_LABELS_BN`, type `MediaType` from `lib/plant-scholar.ts`; dict fields `mediaCoverageHeading, mediaFilterAllLabel, readCoverageCta, watchVideoCta`; `Locale` from `lib/i18n`. Mirrors `components/impact/ProgramsFilter.tsx`'s filter-state pattern exactly.
- Produces: `<PlantScholarMediaCoverage lang={lang} strings={{...}} />`, rendered inside a `<section id="media-coverage">` (the hero's "View Media Coverage" CTA anchors here).

- [ ] **Step 1: Write the component**

```tsx
// components/impact/PlantScholarMediaCoverage.tsx
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ExternalLink, PlayCircle } from "lucide-react";
import {
  MEDIA_COVERAGE,
  MEDIA_TYPES,
  MEDIA_TYPE_LABELS_EN,
  MEDIA_TYPE_LABELS_BN,
  type MediaType,
} from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface MediaCoverageStrings {
  heading: string;
  filterAllLabel: string;
  readCoverageCta: string;
  watchVideoCta: string;
}

interface PlantScholarMediaCoverageProps {
  lang: Locale;
  strings: MediaCoverageStrings;
}

type FilterValue = "All" | MediaType;

export function PlantScholarMediaCoverage({ lang, strings }: PlantScholarMediaCoverageProps) {
  const [active, setActive] = useState<FilterValue>("All");
  const isBn = lang === "bn";

  const filtered = useMemo(
    () => (active === "All" ? MEDIA_COVERAGE : MEDIA_COVERAGE.filter((m) => m.type === active)),
    [active],
  );

  const filters: readonly FilterValue[] = ["All", ...MEDIA_TYPES];
  const labelFor = (f: FilterValue) =>
    f === "All" ? strings.filterAllLabel : isBn ? MEDIA_TYPE_LABELS_BN[f] : MEDIA_TYPE_LABELS_EN[f];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-headline-md text-on-surface">{strings.heading}</h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label={strings.filterAllLabel}>
          {filters.map((f) => {
            const isActive = active === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 font-label-caps transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-on-primary"
                    : "border-outline-variant/70 text-on-surface-variant hover:border-primary hover:text-primary"
                }`}
              >
                {labelFor(f)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((m) => (
          <article key={m.rank} className="flex flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-5">
            <div className="flex items-center gap-2">
              {m.logo && (
                <Image src={m.logo} alt="" width={28} height={28} className="size-7 object-contain" aria-hidden />
              )}
              <span className="font-label-caps text-secondary">{m.outlet}</span>
            </div>
            <p className="font-body-md text-on-surface mt-3 flex-1 text-pretty">{m.title}</p>
            <a
              href={m.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full border border-outline-variant/70 px-4 py-1.5 font-label-caps text-primary transition-colors hover:border-primary"
            >
              {m.type === "tv" ? <PlayCircle className="size-4" aria-hidden /> : <ExternalLink className="size-4" aria-hidden />}
              {m.type === "tv" ? strings.watchVideoCta : strings.readCoverageCta}
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit --pretty false
```

- [ ] **Step 3: Commit**

```bash
git add components/impact/PlantScholarMediaCoverage.tsx
git commit -m "feat: add Plant Scholar filterable media coverage section"
```

---

### Task 13: `PlantScholarPartnerCta.tsx` (section 8)

**Files:**
- Create: `components/impact/PlantScholarPartnerCta.tsx`

**Interfaces:**
- Consumes: `PARTNER_TYPES` from `lib/plant-scholar.ts`; `plantScholarIcon`; dict fields `partnerHeading, partnerBody, partnerCta`; `Locale`.

- [ ] **Step 1: Write the component**

```tsx
// components/impact/PlantScholarPartnerCta.tsx
import { plantScholarIcon } from "@/components/impact/plantScholarIcons";
import { Cta } from "@/components/ui/cta";
import { PARTNER_TYPES } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarPartnerCtaProps {
  lang: Locale;
  heading: string;
  body: string;
  cta: string;
}

export function PlantScholarPartnerCta({ lang, heading, body, cta }: PlantScholarPartnerCtaProps) {
  const isBn = lang === "bn";
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
      <div>
        <h2 className="font-headline-md text-on-primary">{heading}</h2>
        <p className="font-body-md text-on-primary/80 mt-3 max-w-lg text-pretty">{body}</p>
        <Cta href={`/${lang}/impact/csr-esg-partnership`} className="mt-6">
          {cta}
        </Cta>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {PARTNER_TYPES.map((pt) => {
          const Icon = plantScholarIcon(pt.icon);
          return (
            <div key={pt.titleEn} className="rounded-lg border border-on-primary/20 bg-on-primary/5 p-4">
              <Icon className="size-5 text-primary-fixed-dim" aria-hidden />
              <p className="font-body-sm text-on-primary mt-2 text-pretty">{isBn ? pt.titleBn : pt.titleEn}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit --pretty false
```

- [ ] **Step 3: Commit**

```bash
git add components/impact/PlantScholarPartnerCta.tsx
git commit -m "feat: add Plant Scholar partner CTA section"
```

---

### Task 14: Rewrite `app/[lang]/impact/plant-scholar/page.tsx`

**Files:**
- Modify (full rewrite): `app/[lang]/impact/plant-scholar/page.tsx`

**Interfaces:**
- Consumes: every component from Tasks 6-13, `dict.pages.plantScholar` from Tasks 4-5.

- [ ] **Step 1: Replace the file contents**

```tsx
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Reveal } from "@/components/ui/Reveal";
import { PlantScholarHero } from "@/components/impact/PlantScholarHero";
import { PlantScholarMediaStrip } from "@/components/impact/PlantScholarMediaStrip";
import { PlantScholarWhySection } from "@/components/impact/PlantScholarWhySection";
import { PlantScholarLaunchEvent } from "@/components/impact/PlantScholarLaunchEvent";
import { PlantScholarProcessSteps } from "@/components/impact/PlantScholarProcessSteps";
import { PlantScholarMonitoring } from "@/components/impact/PlantScholarMonitoring";
import { PlantScholarImpactModel } from "@/components/impact/PlantScholarImpactModel";
import { PlantScholarLaunchGallery } from "@/components/impact/PlantScholarLaunchGallery";
import { PlantScholarMediaCoverage } from "@/components/impact/PlantScholarMediaCoverage";
import { PlantScholarPartnerCta } from "@/components/impact/PlantScholarPartnerCta";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    title: "Plant Scholar",
    description: "SRCL's flagship tree stewardship and climate action initiative.",
    path: `/${lang}/impact/plant-scholar`,
  });
}

export default async function PlantScholarPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.plantScholar;

  return (
    <main id="main" className="flex-1">
      {/* PlantScholarHero carries the visual H1/eyebrow/lead; PageHero isn't
          used here (it would duplicate that content in its own banner band).
          The breadcrumb trail (with its JSON-LD) is still rendered directly
          so navigation and SEO structure match every other page. */}
      <div className="bg-canopy-gradient pt-32 md:pt-36">
        <Container>
          <Breadcrumb
            tone="light"
            items={[
              { label: dict.nav.impact, href: `/${lang}/impact` },
              { label: dict.nav.plantScholar },
            ]}
          />
        </Container>
      </div>

      <PlantScholarHero lang={lang} dict={p} />

      <PlantScholarMediaStrip heading={p.mediaStripHeading} />

      <section className="py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <PlantScholarWhySection lang={lang} heading={p.whyHeading} />
            </Reveal>
            <Reveal delay={0.05}>
              <PlantScholarLaunchEvent lang={lang} heading={p.launchEventHeading} body={p.launchEventBody} />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <Reveal>
            <PlantScholarProcessSteps lang={lang} heading={p.howItWorksHeading} />
          </Reveal>
          <Reveal delay={0.1} className="mt-16">
            <PlantScholarMonitoring
              lang={lang}
              heading={p.monitoringHeading}
              body={p.monitoringBody}
              trackingHeading={p.trackingHeading}
            />
          </Reveal>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <Reveal>
            <PlantScholarImpactModel
              lang={lang}
              impactHeading={p.impactModelHeading}
              sdgHeading={p.sdgHeading}
              sdgLead={p.sdgLead}
            />
          </Reveal>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <Reveal>
            <PlantScholarLaunchGallery lang={lang} heading={p.galleryHeading} />
          </Reveal>
        </Container>
      </section>

      <section id="media-coverage" className="py-section">
        <Container>
          <Reveal>
            <PlantScholarMediaCoverage
              lang={lang}
              strings={{
                heading: p.mediaCoverageHeading,
                filterAllLabel: p.mediaFilterAllLabel,
                readCoverageCta: p.readCoverageCta,
                watchVideoCta: p.watchVideoCta,
              }}
            />
          </Reveal>
        </Container>
      </section>

      <section className="py-section bg-canopy-gradient">
        <Container>
          <PlantScholarPartnerCta lang={lang} heading={p.partnerHeading} body={p.partnerBody} cta={p.partnerCta} />
        </Container>
      </section>
    </main>
  );
}
```

`Reveal` accepts `className` (confirmed against `components/ui/Reveal.tsx`), so the `className="mt-16"` on the monitoring block's `Reveal` is valid as written. `PageHero` is intentionally not used on this page — see the comment in the JSX above for why.

- [ ] **Step 2: Full build**

```bash
npm run build
```

Expected: build succeeds, all locale routes for `/impact/plant-scholar` prerender with no type errors.

- [ ] **Step 3: Commit**

```bash
git add app/[lang]/impact/plant-scholar/page.tsx
git commit -m "feat: rebuild Plant Scholar page with full 8-section layout"
```

---

### Task 15: Visual verification pass

**Files:** none (verification only)

- [ ] **Step 1: Start the dev server**

```bash
npm run dev
```

- [ ] **Step 2: Navigate and screenshot both locales at three breakpoints using the Playwright MCP**

For each of `http://localhost:3000/en/impact/plant-scholar` and `http://localhost:3000/bn/impact/plant-scholar`:
- Resize to 1440x900, scroll through the full page (sections use `whileInView` reveals that only fire on real scroll — a single screenshot at the top will show later sections blank), screenshot each section.
- Resize to 768x1024, repeat.
- Resize to 375x812, repeat.
- Check the browser console for errors after each navigation.

- [ ] **Step 3: Confirm specific behaviors**
- Hero organizer logos render at readable size and don't overflow on 375px.
- Media logo strip scrolls horizontally on mobile without breaking page layout.
- The 7-step process wraps cleanly to 2 rows at `sm` and 4 rows at the smallest width, not overlapping.
- Media Coverage filter buttons actually filter the grid (click "TV / Video", confirm only Jamuna Television shows; click "Social Media", confirm only News24bd shows).
- All `next/image` images load (no broken-image icons) in both locales.
- Bangla (`bn`) route renders Noto Sans Bengali on all new copy (inspect computed `font-family` on a heading, or visually confirm glyph shapes match the rest of the Bangla site).

- [ ] **Step 4: Fix any issues found, re-run `npm run build`, and commit fixes**

```bash
git add -A
git commit -m "fix: address visual issues found in Plant Scholar page review"
```

(Only run this commit if fixes were actually needed — skip if Step 3 passed clean.)

---

## Self-Review Notes

- **Spec coverage:** all 8 mockup sections have a task (Hero→6, Media strip→7, Why+Launch→8, Steps+Monitoring→9, Impact Model+SDGs→10, Gallery→11, Media Coverage→12, Partner CTA→13), composed in Task 14. Assets (Task 1), data (Task 2), icons (Task 3), and copy (Tasks 4-5) precede them. Footer content visible in the mockup (Quick Links / Plant Scholar / Contact columns) is the site's existing global `SiteFooter`, already rendered by `app/[lang]/layout.tsx` — no new task needed for it.
- **Unresolved-by-design gaps carried into the plan** (see Global Constraints): the dropped 7th gallery caption, the assumed hero inset image order, and the 2026-vs-2028 date correction. These are flagged, not silently resolved with invented data.
- **`Cta`, `PageHero`, `Reveal`, and `Breadcrumb` prop signatures were read directly** (not guessed) before finalizing this plan: `Cta` defaults to `variant="primary"` and takes `className`; `Reveal` takes `className`; `PageHero` has no `className` escape hatch, so Task 14 doesn't use it at all (it would have duplicated `PlantScholarHero`'s H1/eyebrow/lead) and renders `Breadcrumb` directly instead, using its existing `tone="light"` variant for the dark hero band.
