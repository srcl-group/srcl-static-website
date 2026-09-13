# Impact Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the front-end-only Impact section: a new "Impact" main-menu item with 6 pages (Overview, Plant Scholar, Youth Sustainability Challenge + one year page, Programs & Engagement, CSR & ESG Partnership, Media & Events) and a new homepage section, folding in the existing uncommitted CSR work rather than duplicating it.

**Architecture:** Static-generated Next.js pages under `app/[lang]/impact/`. Programs & Engagement gets a filterable list (same pattern as Career's job filters). Numeric/factual claims SRCL doesn't have data for yet render as a shared "coming soon" treatment instead of invented numbers. The CSR & ESG Partnership page reuses `lib/csr.ts`'s existing 3 initiatives and gets a real, functional contact form (no file upload involved, so — unlike Career — nothing here is blocked on a backend).

**Tech Stack:** Next.js 16 (App Router, async `params`, static generation), React 19, Tailwind v4 (Canopy design tokens), Motion (`motion/react`) for reveals, lucide-react icons.

Spec: `docs/superpowers/specs/2026-07-01-impact-section-design.md`
Builds on: `docs/superpowers/plans/2026-07-01-career-section.md` (same conventions; assumed already implemented for this plan's Playwright verification steps to reference a consistent header, though Impact's own tasks don't depend on Career's code).

## Global Constraints

- Front-end only: no database, no admin dashboard (spec §2). Unlike Career, the one form here (CSR & ESG Partnership contact) needs no file upload, so it's fully functional today via the `mailto:` pattern — not stubbed.
- `dict.impact` already exists pre-feature — it's the homepage stats/district-map block, unrelated to this feature. It must be renamed to `dict.statsMap` before anything else, freeing the `impact` name (spec §3).
- `app/[lang]/csr/`, `app/[lang]/csr/[slug]/`, and `lib/csr.ts` are uncommitted and never shipped — fold them directly into `/impact/csr-esg-partnership` rather than redirecting a "live" URL (spec §4).
- Numeric/factual claims without real data yet (Plant Scholar's dashboard, YSC's jury/finalists/winners/stats, Media & Events' press/news/video content) render as a shared "coming soon" treatment, never invented numbers or fabricated content (spec §6).
- Programs & Engagement has no per-program detail pages — not requested by the source doc (spec §7.6).
- Youth Sustainability Challenge gets its parent hub plus exactly one placeholder year page (`/2026`), not three (spec §7.4, brainstorming decision).
- Every new dictionary key needs entries in both `lib/i18n/en.ts` and `lib/i18n/bn.ts`.
- Program/initiative CONTENT (titles, descriptions) lives in `lib/impact-programs.ts` / `lib/csr.ts` with locale-suffixed fields, matching the existing `lib/csr.ts` / `lib/careers.ts` pattern — not duplicated into the `Dict` interface.
- `params` is async in every page component: `const { lang } = await params`.
- RSC-first: pages are Server Components. Only genuinely interactive pieces (`PartnershipForm`, `ProgramsFilter`) are `"use client"`.
- No test runner exists in this repo. Verification is `npm run build` plus a manual pass with the `playwright-cli` skill per new/changed page — both `/en` and `/bn`, at 1440/768/375 widths, checking the console for errors.

---

### Task 1: Rename the naming-collision dict key (`impact` → `statsMap`)

**Files:**
- Modify: `lib/i18n/index.ts:65-77`
- Modify: `lib/i18n/en.ts:106-123`
- Modify: `lib/i18n/bn.ts:105-122`
- Modify: `app/[lang]/page.tsx:86`
- Modify: `app/[lang]/about/page.tsx:95`

**Interfaces:**
- Consumes: nothing (first task).
- Produces: `dict.statsMap` (same shape as the old `dict.impact`: `{ heading: string; statLabels: readonly [string,string,string,string]; map: { title, intro, nationwideLabel, projectsIn, ongoing, completed, defaultPrompt: string } }`). No behavior change — this is a pure rename.

- [ ] **Step 1: Rename the key in the `Dict` interface**

In `lib/i18n/index.ts`, rename:

```ts
  impact: {
    heading: string;
    statLabels: readonly [string, string, string, string];
    map: {
      title: string;
      intro: string;
      nationwideLabel: string;
      projectsIn: string;
      ongoing: string;
      completed: string;
      defaultPrompt: string;
    };
  };
```

to:

```ts
  statsMap: {
    heading: string;
    statLabels: readonly [string, string, string, string];
    map: {
      title: string;
      intro: string;
      nationwideLabel: string;
      projectsIn: string;
      ongoing: string;
      completed: string;
      defaultPrompt: string;
    };
  };
```

- [ ] **Step 2: Rename the key in `lib/i18n/en.ts`**

Change `impact: {` to `statsMap: {` (the block content underneath is unchanged).

- [ ] **Step 3: Rename the key in `lib/i18n/bn.ts`**

Change `impact: {` to `statsMap: {` (the block content underneath is unchanged).

- [ ] **Step 4: Update the homepage call site**

In `app/[lang]/page.tsx`, change:

```tsx
        <ImpactMap heading={dict.impact.heading} stats={stats} lang={lang} map={dict.impact.map} />
```

to:

```tsx
        <ImpactMap heading={dict.statsMap.heading} stats={stats} lang={lang} map={dict.statsMap.map} />
```

- [ ] **Step 5: Update the About page call site**

In `app/[lang]/about/page.tsx`, change:

```tsx
      <ImpactMap heading={dict.impact.heading} stats={stats} lang={lang} map={dict.impact.map} />
```

to:

```tsx
      <ImpactMap heading={dict.statsMap.heading} stats={stats} lang={lang} map={dict.statsMap.map} />
```

- [ ] **Step 6: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, no type errors (a leftover `dict.impact` reference anywhere would fail to compile), `/en` and `/bn` home and about pages still prerender.

- [ ] **Step 7: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en`. Confirm the "SRCL by the numbers" stats section and the district map still render exactly as before (this is a pure rename, no visual change expected). Repeat at `/en/about` and both `/bn` equivalents.

- [ ] **Step 8: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/page.tsx" "app/[lang]/about/page.tsx"
git commit -m "refactor(i18n): rename dict.impact to dict.statsMap to free the name for the Impact section"
```

---

### Task 2: Programs & Engagement data model

**Files:**
- Create: `lib/impact-programs.ts`

**Interfaces:**
- Consumes: nothing.
- Produces:
  - `export type ProgramType` (9-value union: `"Webinar" | "Training" | "Workshop" | "Exhibition" | "Seminar" | "Campaign" | "Conference" | "Field Program" | "Other Program"`)
  - `export const PROGRAM_TYPES: readonly ProgramType[]`
  - `export const PROGRAM_TYPE_LABELS_BN: Record<ProgramType, string>`
  - `export interface ImpactProgram { slug, titleEn, titleBn, type, dateVenueEn, dateVenueBn, objectiveEn, objectiveBn, participantsEn, participantsBn, highlightsEn, highlightsBn, mediaEn, mediaBn, impactEn, impactBn }`
  - `export const IMPACT_PROGRAMS: readonly ImpactProgram[]` (4 samples)

- [ ] **Step 1: Write `lib/impact-programs.ts`**

```ts
/**
 * SRCL's Programs & Engagement activities (webinars, trainings, campaigns,
 * exhibitions, etc.). Static placeholder data for the front-end-only phase
 * (see docs/superpowers/specs/2026-07-01-impact-section-design.md §8).
 * Pure data (RSC-safe), JSX-free.
 */

export type ProgramType =
  | "Webinar"
  | "Training"
  | "Workshop"
  | "Exhibition"
  | "Seminar"
  | "Campaign"
  | "Conference"
  | "Field Program"
  | "Other Program";

export const PROGRAM_TYPES: readonly ProgramType[] = [
  "Webinar",
  "Training",
  "Workshop",
  "Exhibition",
  "Seminar",
  "Campaign",
  "Conference",
  "Field Program",
  "Other Program",
];

export const PROGRAM_TYPE_LABELS_BN: Record<ProgramType, string> = {
  Webinar: "ওয়েবিনার",
  Training: "প্রশিক্ষণ",
  Workshop: "কর্মশালা",
  Exhibition: "প্রদর্শনী",
  Seminar: "সেমিনার",
  Campaign: "প্রচারণা",
  Conference: "সম্মেলন",
  "Field Program": "মাঠ কর্মসূচি",
  "Other Program": "অন্যান্য কর্মসূচি",
};

export interface ImpactProgram {
  slug: string;
  titleEn: string;
  titleBn: string;
  type: ProgramType;
  dateVenueEn: string;
  dateVenueBn: string;
  objectiveEn: string;
  objectiveBn: string;
  participantsEn: string;
  participantsBn: string;
  highlightsEn: readonly string[];
  highlightsBn: readonly string[];
  mediaEn: string;
  mediaBn: string;
  impactEn: string;
  impactBn: string;
}

export const IMPACT_PROGRAMS: readonly ImpactProgram[] = [
  {
    slug: "climate-change-webinar",
    titleEn: "Climate Change Webinar",
    titleBn: "জলবায়ু পরিবর্তন ওয়েবিনার",
    type: "Webinar",
    dateVenueEn: "Online",
    dateVenueBn: "অনলাইন",
    objectiveEn: "Raise awareness of climate risks and adaptation approaches relevant to Bangladesh.",
    objectiveBn: "বাংলাদেশের জন্য প্রাসঙ্গিক জলবায়ু ঝুঁকি ও অভিযোজন পদ্ধতি সম্পর্কে সচেতনতা বৃদ্ধি।",
    participantsEn: "Students, young professionals, and the public",
    participantsBn: "শিক্ষার্থী, তরুণ পেশাদার ও সাধারণ জনগণ",
    highlightsEn: ["Expert panel discussion", "Live Q&A session"],
    highlightsBn: ["বিশেষজ্ঞ প্যানেল আলোচনা", "লাইভ প্রশ্নোত্তর সেশন"],
    mediaEn: "Session recording shared on SRCL's social channels.",
    mediaBn: "সেশনের রেকর্ডিং SRCL-এর সোশ্যাল মিডিয়া চ্যানেলে প্রকাশিত।",
    impactEn: "Broadened public understanding of climate adaptation in Bangladesh.",
    impactBn: "বাংলাদেশে জলবায়ু অভিযোজন সম্পর্কে জনসাধারণের বোঝাপড়া বৃদ্ধি।",
  },
  {
    slug: "gis-remote-sensing-training",
    titleEn: "GIS & Remote Sensing Training",
    titleBn: "জিআইএস ও রিমোট সেন্সিং প্রশিক্ষণ",
    type: "Training",
    dateVenueEn: "SRCL Office, Dhaka",
    dateVenueBn: "SRCL অফিস, ঢাকা",
    objectiveEn: "Build practical GIS and remote-sensing skills among students and early-career professionals.",
    objectiveBn: "শিক্ষার্থী ও নবীন পেশাদারদের মধ্যে ব্যবহারিক জিআইএস ও রিমোট সেন্সিং দক্ষতা তৈরি।",
    participantsEn: "University students and junior professionals",
    participantsBn: "বিশ্ববিদ্যালয়ের শিক্ষার্থী ও জুনিয়র পেশাদার",
    highlightsEn: ["Hands-on QGIS sessions", "Real project datasets"],
    highlightsBn: ["হাতে-কলমে QGIS সেশন", "বাস্তব প্রকল্পের তথ্যভাণ্ডার"],
    mediaEn: "Training photos published in SRCL's newsletter.",
    mediaBn: "প্রশিক্ষণের ছবি SRCL-এর নিউজলেটারে প্রকাশিত।",
    impactEn: "Strengthened the local pipeline of GIS-skilled graduates.",
    impactBn: "জিআইএস-দক্ষ স্নাতকদের স্থানীয় সরবরাহ শক্তিশালী করা।",
  },
  {
    slug: "tree-plantation-campaign",
    titleEn: "Tree Plantation Campaign",
    titleBn: "বৃক্ষরোপণ প্রচারণা",
    type: "Campaign",
    dateVenueEn: "Multiple sites, nationwide",
    dateVenueBn: "একাধিক স্থান, দেশব্যাপী",
    objectiveEn: "Engage local communities and youth volunteers in tree planting and stewardship.",
    objectiveBn: "গাছ লাগানো ও পরিচর্যায় স্থানীয় সম্প্রদায় ও তরুণ স্বেচ্ছাসেবকদের সম্পৃক্ত করা।",
    participantsEn: "Local communities and youth volunteers",
    participantsBn: "স্থানীয় সম্প্রদায় ও তরুণ স্বেচ্ছাসেবক",
    highlightsEn: ["Community sapling distribution", "Volunteer-led planting drives"],
    highlightsBn: ["সম্প্রদায়ে চারা বিতরণ", "স্বেচ্ছাসেবক-চালিত রোপণ কার্যক্রম"],
    mediaEn: "Field photos and volunteer video clips shared on social media.",
    mediaBn: "মাঠের ছবি ও স্বেচ্ছাসেবকদের ভিডিও ক্লিপ সোশ্যাল মিডিয়ায় প্রকাশিত।",
    impactEn: "Contributed to local green cover and community environmental ownership.",
    impactBn: "স্থানীয় সবুজায়ন ও সম্প্রদায়ের পরিবেশগত মালিকানায় অবদান।",
  },
  {
    slug: "green-innovation-showcase",
    titleEn: "Green Innovation Showcase",
    titleBn: "গ্রিন ইনোভেশন প্রদর্শনী",
    type: "Exhibition",
    dateVenueEn: "Dhaka",
    dateVenueBn: "ঢাকা",
    objectiveEn: "Showcase youth-led sustainability ideas and connect innovators with partners.",
    objectiveBn: "যুব-নেতৃত্বাধীন টেকসই ধারণা প্রদর্শন এবং উদ্ভাবকদের অংশীদারদের সাথে সংযুক্ত করা।",
    participantsEn: "Student innovators, sponsors, and the public",
    participantsBn: "শিক্ষার্থী উদ্ভাবক, স্পনসর ও সাধারণ জনগণ",
    highlightsEn: ["Exhibition booths", "Innovator pitch sessions"],
    highlightsBn: ["প্রদর্শনী বুথ", "উদ্ভাবক পিচ সেশন"],
    mediaEn: "Press coverage from local outlets and exhibition photo coverage.",
    mediaBn: "স্থানীয় গণমাধ্যমের প্রতিবেদন ও প্রদর্শনীর ছবি কভারেজ।",
    impactEn: "Gave youth-led sustainability projects visibility with potential partners.",
    impactBn: "যুব-নেতৃত্বাধীন টেকসই প্রকল্পগুলোকে সম্ভাব্য অংশীদারদের কাছে দৃশ্যমানতা প্রদান।",
  },
];
```

- [ ] **Step 2: Run `npm run build` to verify it compiles**

Run: `npm run build`
Expected: `✓ Compiled successfully`. No consumers yet.

- [ ] **Step 3: Commit**

```bash
git add lib/impact-programs.ts
git commit -m "feat(impact): add programs and engagement data model"
```

---

### Task 3: Fold CSR into the CSR & ESG Partnership page

**Files:**
- Delete: `app/[lang]/csr/page.tsx`
- Delete: `app/[lang]/csr/[slug]/page.tsx`
- Modify: `lib/i18n/index.ts` (rename+extend `pages.csr` → `pages.csrEsgPartnership`; add `nav.csrEsgPartnership`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `components/impact/PartnershipForm.tsx`
- Create: `app/[lang]/impact/csr-esg-partnership/page.tsx`
- Create: `app/[lang]/impact/csr-esg-partnership/[slug]/page.tsx`

**Interfaces:**
- Consumes: `INITIATIVES`, `getInitiative`, `CSRInitiative` from `lib/csr.ts` (existing, unchanged, file stays in place).
- Produces:
  - `export interface PartnershipFormStrings { nameLabel, organisationLabel, emailLabel, messageLabel, submitLabel, requiredError, emailError: string }`
  - `export function PartnershipForm({ strings }: { strings: PartnershipFormStrings }): JSX.Element`
  - `dict.nav.csrEsgPartnership: string`
  - `dict.nav.impact: string` (the top-level "Impact" menu label — defined here, in the first task that needs it for a breadcrumb, rather than in Task 9, so every task's own `npm run build` step succeeds in order without a forward-reference to an undefined key)
  - `dict.pages.csrEsgPartnership` (replaces `dict.pages.csr`)

- [ ] **Step 1: Delete the old CSR routes**

```bash
rm "app/[lang]/csr/page.tsx" "app/[lang]/csr/[slug]/page.tsx"
rmdir "app/[lang]/csr/[slug]" "app/[lang]/csr" 2>/dev/null || true
```

- [ ] **Step 2: Add `nav.csrEsgPartnership` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `nav`, remove `csr: string;` and add (in its place):

```ts
    csrEsgPartnership: string;
    impact: string;
```

- [ ] **Step 3: Replace `pages.csr` with `pages.csrEsgPartnership` in the `Dict` interface**

In `lib/i18n/index.ts`, change:

```ts
    csr: {
      eyebrow: string;
      title: string;
      lead: string;
      hubHeading: string;
      hubSubtitle: string;
      initiativeTitle: string;
      backToHub: string;
    };
```

to:

```ts
    csrEsgPartnership: {
      eyebrow: string;
      title: string;
      lead: string;
      whyPartnerHeading: string;
      whyPartnerBody: string;
      partnershipAreasHeading: string;
      partnershipAreasLead: string;
      initiativeTitle: string;
      plantScholarSponsorshipTitle: string;
      plantScholarSponsorshipBody: string;
      yscSponsorshipTitle: string;
      yscSponsorshipBody: string;
      trainingSponsorshipTitle: string;
      trainingSponsorshipBody: string;
      impactReportingTitle: string;
      impactReportingBody: string;
      mediaVisibilityTitle: string;
      mediaVisibilityBody: string;
      contactHeading: string;
      backToHub: string;
    };
```

- [ ] **Step 4: Add `pages.applicationForm`-style shared form dict — `pages.partnershipForm`**

In `lib/i18n/index.ts`, inside `pages`, after `csrEsgPartnership`, add:

```ts
    partnershipForm: {
      nameLabel: string;
      organisationLabel: string;
      emailLabel: string;
      messageLabel: string;
      submitLabel: string;
      requiredError: string;
      emailError: string;
    };
```

- [ ] **Step 5: Update `nav` and `pages` content in `lib/i18n/en.ts`**

Change `csr: "CSR",` in `nav` to:

```ts
    csrEsgPartnership: "CSR & ESG Partnership",
    impact: "Impact",
```

Replace the `csr` block in `pages` with:

```ts
    csrEsgPartnership: {
      eyebrow: "Partner with us",
      title: "CSR & ESG Partnership Opportunities.",
      lead: "Scientific, measurable, and technology-enabled impact for corporate partners who want their sustainability investment to show real results.",
      whyPartnerHeading: "Why Partner with SRCL",
      whyPartnerBody: "SRCL brings the same rigour it applies to consultancy work to its CSR partnerships: field-verified data, GIS-based monitoring, and transparent reporting, so partners can see exactly what their support achieves.",
      partnershipAreasHeading: "Partnership Areas",
      partnershipAreasLead: "SRCL's active CSR and sustainability initiatives, open to corporate co-funding and collaboration.",
      initiativeTitle: "Initiative",
      plantScholarSponsorshipTitle: "Plant Scholar Sponsorship",
      plantScholarSponsorshipBody: "Sponsor tree distribution, monitoring, and reporting under SRCL's flagship Plant Scholar programme.",
      yscSponsorshipTitle: "Youth Sustainability Challenge Sponsorship",
      yscSponsorshipBody: "Support awards, training, and youth innovation as a sponsor of the annual Youth Sustainability Challenge.",
      trainingSponsorshipTitle: "Training Sponsorship",
      trainingSponsorshipBody: "Fund capacity-building sessions for students and young professionals in GIS, environmental science, and sustainability.",
      impactReportingTitle: "Impact Reporting",
      impactReportingBody: "Partners receive a CSR report, an ESG-ready summary, and photo documentation for every supported initiative.",
      mediaVisibilityTitle: "Media Visibility",
      mediaVisibilityBody: "Logo placement, press coverage, and event branding for partner organisations.",
      contactHeading: "Contact for Partnership",
      backToHub: "Back to CSR & ESG Partnership",
    },
```

Add, after `csrEsgPartnership`:

```ts
    partnershipForm: {
      nameLabel: "Name",
      organisationLabel: "Organisation",
      emailLabel: "Email",
      messageLabel: "Message",
      submitLabel: "Send inquiry",
      requiredError: "This field is required.",
      emailError: "Please enter a valid email.",
    },
```

- [ ] **Step 6: Update `nav` and `pages` content in `lib/i18n/bn.ts`**

Change `csr: "সিএসআর",` in `nav` to:

```ts
    csrEsgPartnership: "সিএসআর ও ইএসজি অংশীদারিত্ব",
    impact: "ইমপ্যাক্ট",
```

Replace the `csr` block in `pages` with:

```ts
    csrEsgPartnership: {
      eyebrow: "আমাদের সাথে অংশীদার হোন",
      title: "সিএসআর ও ইএসজি অংশীদারিত্বের সুযোগ।",
      lead: "কর্পোরেট অংশীদারদের জন্য বৈজ্ঞানিক, পরিমাপযোগ্য ও প্রযুক্তি-সক্ষম প্রভাব, যারা চান তাদের টেকসই বিনিয়োগ প্রকৃত ফলাফল দেখাক।",
      whyPartnerHeading: "কেন SRCL-এর সাথে অংশীদার হবেন",
      whyPartnerBody: "SRCL তার পরামর্শ কাজে প্রয়োগ করা একই কঠোরতা তার সিএসআর অংশীদারিত্বেও প্রয়োগ করে: মাঠ-যাচাইকৃত তথ্য, জিআইএস-ভিত্তিক পর্যবেক্ষণ এবং স্বচ্ছ প্রতিবেদন, যাতে অংশীদাররা তাদের সহায়তা কী অর্জন করে তা স্পষ্টভাবে দেখতে পারেন।",
      partnershipAreasHeading: "অংশীদারিত্বের ক্ষেত্র",
      partnershipAreasLead: "SRCL-এর সক্রিয় সিএসআর ও টেকসই উদ্যোগসমূহ, কর্পোরেট সহ-অর্থায়ন ও সহযোগিতার জন্য উন্মুক্ত।",
      initiativeTitle: "উদ্যোগ",
      plantScholarSponsorshipTitle: "প্ল্যান্ট স্কলার স্পনসরশিপ",
      plantScholarSponsorshipBody: "SRCL-এর ফ্ল্যাগশিপ প্ল্যান্ট স্কলার কর্মসূচির অধীনে গাছ বিতরণ, পর্যবেক্ষণ ও প্রতিবেদন স্পনসর করুন।",
      yscSponsorshipTitle: "ইয়ুথ সাস্টেইনেবিলিটি চ্যালেঞ্জ স্পনসরশিপ",
      yscSponsorshipBody: "বার্ষিক ইয়ুথ সাস্টেইনেবিলিটি চ্যালেঞ্জের স্পনসর হিসেবে পুরস্কার, প্রশিক্ষণ ও যুব উদ্ভাবনে সহায়তা করুন।",
      trainingSponsorshipTitle: "প্রশিক্ষণ স্পনসরশিপ",
      trainingSponsorshipBody: "জিআইএস, পরিবেশ বিজ্ঞান ও টেকসইতায় শিক্ষার্থী ও তরুণ পেশাদারদের জন্য ক্ষমতায়ন সেশনে অর্থায়ন করুন।",
      impactReportingTitle: "প্রভাব প্রতিবেদন",
      impactReportingBody: "প্রতিটি সমর্থিত উদ্যোগের জন্য অংশীদাররা একটি সিএসআর প্রতিবেদন, একটি ইএসজি-প্রস্তুত সারসংক্ষেপ এবং ছবির ডকুমেন্টেশন পান।",
      mediaVisibilityTitle: "মিডিয়া দৃশ্যমানতা",
      mediaVisibilityBody: "অংশীদার প্রতিষ্ঠানের জন্য লোগো স্থাপন, প্রেস কভারেজ ও ইভেন্ট ব্র্যান্ডিং।",
      contactHeading: "অংশীদারিত্বের জন্য যোগাযোগ",
      backToHub: "সিএসআর ও ইএসজি অংশীদারিত্বে ফিরে যান",
    },
```

Add, after `csrEsgPartnership`:

```ts
    partnershipForm: {
      nameLabel: "নাম",
      organisationLabel: "প্রতিষ্ঠান",
      emailLabel: "ইমেইল",
      messageLabel: "বার্তা",
      submitLabel: "অনুরোধ পাঠান",
      requiredError: "এই ঘরটি পূরণ করা আবশ্যক।",
      emailError: "একটি সঠিক ইমেইল ঠিকানা দিন।",
    },
```

- [ ] **Step 7: Write `components/impact/PartnershipForm.tsx`**

```tsx
"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { CONTACT } from "@/lib/content";

export interface PartnershipFormStrings {
  nameLabel: string;
  organisationLabel: string;
  emailLabel: string;
  messageLabel: string;
  submitLabel: string;
  requiredError: string;
  emailError: string;
}

interface Fields {
  name: string;
  organisation: string;
  email: string;
  message: string;
}

const EMPTY: Fields = { name: "", organisation: "", email: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface PartnershipFormProps {
  strings: PartnershipFormStrings;
}

/**
 * CSR & ESG Partnership inquiry form. No file upload involved (unlike the
 * Career forms), so — like ContactForm — this composes a prefilled email
 * rather than needing a backend.
 */
export function PartnershipForm({ strings }: PartnershipFormProps) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});

  function validate(f: Fields): Partial<Record<keyof Fields, string>> {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (!f.name.trim()) e.name = strings.requiredError;
    if (!f.email.trim()) e.email = strings.requiredError;
    else if (!EMAIL_RE.test(f.email)) e.email = strings.emailError;
    if (!f.message.trim()) e.message = strings.requiredError;
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(fields);
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    const body = [
      `Name: ${fields.name}`,
      fields.organisation && `Organisation: ${fields.organisation}`,
      `Email: ${fields.email}`,
      "",
      fields.message,
    ]
      .filter(Boolean)
      .join("\n");

    const subject = `CSR & ESG Partnership inquiry from ${fields.name}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  function set<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field id="partner-name" label={strings.nameLabel} value={fields.name} onChange={(v) => set("name", v)} error={errors.name} required />
      <Field id="partner-org" label={strings.organisationLabel} value={fields.organisation} onChange={(v) => set("organisation", v)} />
      <Field id="partner-email" label={strings.emailLabel} type="email" value={fields.email} onChange={(v) => set("email", v)} error={errors.email} required />
      <div>
        <label htmlFor="partner-message" className="font-data-label text-on-surface">
          {strings.messageLabel} <span className="text-error">*</span>
        </label>
        <textarea
          id="partner-message"
          rows={5}
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          className="mt-2 w-full rounded-md border border-outline-variant/70 bg-surface-container-lowest px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/60 focus-visible:border-primary"
        />
        {errors.message && <p className="font-body-sm text-error mt-1.5">{errors.message}</p>}
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-canopy-gradient px-7 py-3.5 font-label-caps text-on-primary transition-transform duration-300 hover:-translate-y-0.5"
      >
        {strings.submitLabel} <Send className="size-4" aria-hidden />
      </button>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
  required?: boolean;
}

function Field({ id, label, value, onChange, type = "text", error, required }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="font-data-label text-on-surface">
        {label} {required && <span className="text-error">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        className="mt-2 w-full rounded-md border border-outline-variant/70 bg-surface-container-lowest px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/60 focus-visible:border-primary"
      />
      {error && <p className="font-body-sm text-error mt-1.5">{error}</p>}
    </div>
  );
}
```

- [ ] **Step 8: Write `app/[lang]/impact/csr-esg-partnership/page.tsx`**

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { PartnershipForm } from "@/components/impact/PartnershipForm";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { INITIATIVES } from "@/lib/csr";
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
  if (!isValidLocale(lang)) return {};

  const dict = await getDictionary(lang);
  const p = dict.pages.csrEsgPartnership;

  return pageMeta({
    title: p.title,
    description: p.lead,
    path: `/${lang}/impact/csr-esg-partnership`,
  });
}

export default async function CsrEsgPartnershipPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.csrEsgPartnership;
  const isBn = lang === "bn";

  const initiativeListJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SRCL CSR & ESG Partnership Areas",
    itemListElement: INITIATIVES.map((init, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Thing",
        name: isBn ? init.titleBn : init.titleEn,
        description: isBn ? init.summaryBn : init.summaryEn,
        url: `${SITE_URL}/${lang}/impact/csr-esg-partnership/${init.slug}`,
      },
    })),
  }).replace(/</g, "\\u003c");

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.csrEsgPartnership },
        ]}
      />

      <section className="py-section">
        <Container>
          <h2 className="font-headline-lg text-on-surface text-balance">{p.whyPartnerHeading}</h2>
          <p className="font-body-lg text-on-surface-variant mt-5 max-w-2xl text-pretty">{p.whyPartnerBody}</p>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <h2 className="font-headline-lg text-on-surface text-balance">{p.partnershipAreasHeading}</h2>
          <p className="font-body-lg text-on-surface-variant mt-5 max-w-2xl text-pretty">{p.partnershipAreasLead}</p>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {INITIATIVES.map((initiative) => {
              const title = isBn ? initiative.titleBn : initiative.titleEn;
              const summary = isBn ? initiative.summaryBn : initiative.summaryEn;

              return (
                <Reveal key={initiative.slug} as="article">
                  <Link
                    href={`/${lang}/impact/csr-esg-partnership/${initiative.slug}`}
                    className="group block h-full rounded-lg border border-outline-variant bg-surface p-6 transition-all hover:border-primary hover:shadow-md"
                  >
                    <div className="inline-block rounded bg-primary/10 px-3 py-1 mb-4">
                      <span className="text-xs font-label-caps text-primary">{initiative.category}</span>
                    </div>
                    <h3 className="font-headline-md mb-2 text-on-surface group-hover:text-primary transition-colors">
                      {title}
                    </h3>
                    <p className="text-xs text-on-surface-variant mb-3">
                      {isBn ? "বছর" : "Year"}: {initiative.year}
                    </p>
                    <p className="font-body-md text-on-surface-variant leading-relaxed">{summary}</p>
                    <div className="mt-4 text-primary font-label-caps text-xs group-hover:translate-x-1 transition-transform">
                      {isBn ? "আরও জানুন →" : "Learn more →"}
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-8">
              <h3 className="font-title-lg text-on-surface">{p.plantScholarSponsorshipTitle}</h3>
              <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{p.plantScholarSponsorshipBody}</p>
              <Link href={`/${lang}/impact/plant-scholar`} className="mt-4 inline-block font-label-caps text-primary text-sm">
                {isBn ? "প্ল্যান্ট স্কলার দেখুন →" : "View Plant Scholar →"}
              </Link>
            </article>
            <article className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-8">
              <h3 className="font-title-lg text-on-surface">{p.yscSponsorshipTitle}</h3>
              <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{p.yscSponsorshipBody}</p>
              <Link href={`/${lang}/impact/youth-sustainability-challenge`} className="mt-4 inline-block font-label-caps text-primary text-sm">
                {isBn ? "ইয়ুথ সাস্টেইনেবিলিটি চ্যালেঞ্জ দেখুন →" : "View Youth Sustainability Challenge →"}
              </Link>
            </article>
            <article className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-8">
              <h3 className="font-title-lg text-on-surface">{p.trainingSponsorshipTitle}</h3>
              <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{p.trainingSponsorshipBody}</p>
            </article>
            <article className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-8">
              <h3 className="font-title-lg text-on-surface">{p.impactReportingTitle}</h3>
              <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{p.impactReportingBody}</p>
            </article>
            <article className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-8 md:col-span-2">
              <h3 className="font-title-lg text-on-surface">{p.mediaVisibilityTitle}</h3>
              <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{p.mediaVisibilityBody}</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <h2 className="font-headline-md text-on-surface mb-6">{p.contactHeading}</h2>
          <div className="max-w-2xl">
            <PartnershipForm strings={dict.pages.partnershipForm} />
          </div>
        </Container>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: initiativeListJsonLd }} />
    </main>
  );
}
```

- [ ] **Step 9: Write `app/[lang]/impact/csr-esg-partnership/[slug]/page.tsx`**

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { getInitiative, INITIATIVES } from "@/lib/csr";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";

interface Params {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => INITIATIVES.map((init) => ({ lang, slug: init.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};

  const initiative = getInitiative(slug);
  if (!initiative) return {};

  const title = lang === "bn" ? initiative.titleBn : initiative.titleEn;
  const summary = lang === "bn" ? initiative.summaryBn : initiative.summaryEn;

  return pageMeta({
    title,
    description: summary,
    path: `/${lang}/impact/csr-esg-partnership/${initiative.slug}`,
  });
}

export default async function CsrInitiativePage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const initiative = getInitiative(slug);
  if (!initiative) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.csrEsgPartnership;

  const title = lang === "bn" ? initiative.titleBn : initiative.titleEn;
  const summary = lang === "bn" ? initiative.summaryBn : initiative.summaryEn;
  const description = lang === "bn" ? initiative.descriptionBn : initiative.descriptionEn;

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Thing",
    name: title,
    description: summary,
    url: `${SITE_URL}/${lang}/impact/csr-esg-partnership/${initiative.slug}`,
    image: initiative.image,
  }).replace(/</g, "\\u003c");

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={title}
        lead={summary}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.csrEsgPartnership, href: `/${lang}/impact/csr-esg-partnership` },
          { label: title },
        ]}
      />

      <section className="py-section">
        <Container>
          {initiative.image && (
            <div className="relative mb-12 aspect-[21/9] w-full overflow-hidden rounded-lg border border-outline-variant/50">
              <Image
                src={initiative.image}
                alt={initiative.imageAlt}
                fill
                sizes="(max-width: 1600px) 100vw, 1520px"
                priority
                className="object-cover"
              />
            </div>
          )}

          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="max-w-2xl">
              <div className="space-y-5">
                {description.split("\n\n").map((para, idx) => (
                  <p key={idx} className="font-body-lg text-on-surface-variant text-pretty">
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-outline-variant/50">
                <Link
                  href={`/${lang}/impact/csr-esg-partnership`}
                  className="inline-flex items-center gap-2 text-primary hover:text-primary-container transition-colors"
                >
                  <ChevronLeft className="size-4" aria-hidden />
                  <span className="font-label-caps text-sm">{p.backToHub}</span>
                </Link>
              </div>
            </div>

            <aside className="space-y-8">
              <div>
                <h3 className="font-label-caps text-xs text-on-surface-variant mb-2">
                  {lang === "bn" ? "বিভাগ" : "Category"}
                </h3>
                <p className="font-body-md text-on-surface">{initiative.category}</p>
              </div>
              <div>
                <h3 className="font-label-caps text-xs text-on-surface-variant mb-2">
                  {lang === "bn" ? "বছর" : "Year"}
                </h3>
                <p className="font-body-md text-on-surface">{initiative.year}</p>
              </div>
              <div className="text-xs text-on-surface-variant/60 italic">
                {lang === "bn" ? "ছবি: SRCL প্রকল্প সংরক্ষণাগার" : "Photo: SRCL project archive"}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </main>
  );
}
```

- [ ] **Step 10: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/impact/csr-esg-partnership` and its 3 initiative slugs prerender (both locales), and `/en/csr` no longer exists in the route list.

- [ ] **Step 11: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/impact/csr-esg-partnership`. Confirm Why Partner, Partnership Areas (3 initiative cards), the 4 sponsorship/reporting/visibility cards, and the contact form all render. Click an initiative card, confirm the detail page renders with image, description, category, year, and a working back link. Submit the partnership form with valid data and confirm it attempts to open a mail client (check the `href` was set correctly, e.g. via network/console inspection, since a real mail client won't open in the test environment). Repeat at `/bn/impact/csr-esg-partnership`.

- [ ] **Step 12: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts components/impact/PartnershipForm.tsx "app/[lang]/impact/csr-esg-partnership"
git rm "app/[lang]/csr/page.tsx" "app/[lang]/csr/[slug]/page.tsx" 2>/dev/null || true
git commit -m "feat(impact): fold CSR initiatives into the CSR and ESG Partnership page"
```

---

### Task 4: Programs & Engagement page

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.programsEngagement`, `nav.programsEngagement`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `components/impact/ProgramsFilter.tsx`
- Create: `app/[lang]/impact/programs-engagement/page.tsx`

**Interfaces:**
- Consumes: `IMPACT_PROGRAMS`, `PROGRAM_TYPES`, `PROGRAM_TYPE_LABELS_BN`, `ImpactProgram`, `ProgramType` from `lib/impact-programs.ts` (Task 2); `dict.nav.impact` (Task 3).
- Produces: `dict.nav.programsEngagement: string`; `dict.pages.programsEngagement: { eyebrow, title, lead, filterAllLabel, dateVenueLabel, objectiveLabel, participantsLabel, mediaLabel, impactLabel: string }`; `export function ProgramsFilter({ programs, lang, strings }: ProgramsFilterProps): JSX.Element`.

- [ ] **Step 1: Add `nav.programsEngagement` and `pages.programsEngagement` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `nav`, after `csrEsgPartnership`, add:

```ts
    programsEngagement: string;
```

Inside `pages`, after `partnershipForm`, add:

```ts
    programsEngagement: {
      eyebrow: string;
      title: string;
      lead: string;
      filterAllLabel: string;
      dateVenueLabel: string;
      objectiveLabel: string;
      participantsLabel: string;
      mediaLabel: string;
      impactLabel: string;
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

In `nav`, after `csrEsgPartnership: "CSR & ESG Partnership",`, add:

```ts
    programsEngagement: "Programs & Engagement",
```

In `pages`, after `partnershipForm`, add:

```ts
    programsEngagement: {
      eyebrow: "Ongoing activity",
      title: "Programs & Engagement.",
      lead: "Webinars, trainings, workshops, exhibitions, seminars, campaigns, conferences, and field programmes SRCL runs across Bangladesh.",
      filterAllLabel: "All",
      dateVenueLabel: "Date & Venue",
      objectiveLabel: "Objective",
      participantsLabel: "Participants",
      mediaLabel: "Media & Photos",
      impactLabel: "Impact",
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

In `nav`, after `csrEsgPartnership: "সিএসআর ও ইএসজি অংশীদারিত্ব",`, add:

```ts
    programsEngagement: "কর্মসূচি ও সম্পৃক্ততা",
```

In `pages`, after `partnershipForm`, add:

```ts
    programsEngagement: {
      eyebrow: "চলমান কার্যক্রম",
      title: "কর্মসূচি ও সম্পৃক্ততা।",
      lead: "বাংলাদেশ জুড়ে SRCL পরিচালিত ওয়েবিনার, প্রশিক্ষণ, কর্মশালা, প্রদর্শনী, সেমিনার, প্রচারণা, সম্মেলন ও মাঠ কর্মসূচি।",
      filterAllLabel: "সব",
      dateVenueLabel: "তারিখ ও স্থান",
      objectiveLabel: "উদ্দেশ্য",
      participantsLabel: "অংশগ্রহণকারী",
      mediaLabel: "মিডিয়া ও ছবি",
      impactLabel: "প্রভাব",
    },
```

- [ ] **Step 4: Write `components/impact/ProgramsFilter.tsx`**

```tsx
"use client";

import { useMemo, useState } from "react";
import {
  PROGRAM_TYPES,
  PROGRAM_TYPE_LABELS_BN,
  type ImpactProgram,
  type ProgramType,
} from "@/lib/impact-programs";
import type { Locale } from "@/lib/i18n";

interface ProgramsFilterStrings {
  filterAllLabel: string;
  dateVenueLabel: string;
  objectiveLabel: string;
  participantsLabel: string;
  mediaLabel: string;
  impactLabel: string;
}

interface ProgramsFilterProps {
  programs: readonly ImpactProgram[];
  lang: Locale;
  strings: ProgramsFilterStrings;
}

type FilterValue = "All" | ProgramType;

export function ProgramsFilter({ programs, lang, strings }: ProgramsFilterProps) {
  const [active, setActive] = useState<FilterValue>("All");
  const isBn = lang === "bn";

  const filtered = useMemo(
    () => (active === "All" ? programs : programs.filter((p) => p.type === active)),
    [programs, active],
  );

  const filters: readonly FilterValue[] = ["All", ...PROGRAM_TYPES];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={strings.filterAllLabel}>
        {filters.map((f) => {
          const label = f === "All" ? strings.filterAllLabel : isBn ? PROGRAM_TYPE_LABELS_BN[f] : f;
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
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {filtered.map((program) => {
          const title = isBn ? program.titleBn : program.titleEn;
          const type = isBn ? PROGRAM_TYPE_LABELS_BN[program.type] : program.type;
          const highlights = isBn ? program.highlightsBn : program.highlightsEn;

          return (
            <article
              key={program.slug}
              className="flex flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-6"
            >
              <span className="font-label-caps text-secondary">{type}</span>
              <h3 className="font-title-lg text-on-surface mt-2">{title}</h3>
              <dl className="mt-4 space-y-2 font-body-sm text-on-surface-variant">
                <div>
                  <dt className="font-label-caps text-[11px]">{strings.dateVenueLabel}</dt>
                  <dd className="mt-0.5">{isBn ? program.dateVenueBn : program.dateVenueEn}</dd>
                </div>
                <div>
                  <dt className="font-label-caps text-[11px]">{strings.objectiveLabel}</dt>
                  <dd className="mt-0.5">{isBn ? program.objectiveBn : program.objectiveEn}</dd>
                </div>
                <div>
                  <dt className="font-label-caps text-[11px]">{strings.participantsLabel}</dt>
                  <dd className="mt-0.5">{isBn ? program.participantsBn : program.participantsEn}</dd>
                </div>
              </dl>
              <ul className="mt-3 list-disc space-y-1 pl-5 font-body-sm text-on-surface-variant">
                {highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="mt-4 border-t border-outline-variant/50 pt-3 font-body-sm text-on-surface-variant">
                <span className="font-label-caps text-[11px]">{strings.mediaLabel}: </span>
                {isBn ? program.mediaBn : program.mediaEn}
              </p>
              <p className="mt-2 font-body-sm text-on-surface-variant">
                <span className="font-label-caps text-[11px]">{strings.impactLabel}: </span>
                {isBn ? program.impactBn : program.impactEn}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Write `app/[lang]/impact/programs-engagement/page.tsx`**

```tsx
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ProgramsFilter } from "@/components/impact/ProgramsFilter";
import { pageMeta } from "@/lib/seo";
import { IMPACT_PROGRAMS } from "@/lib/impact-programs";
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
    title: "Programs & Engagement",
    description: "Webinars, trainings, workshops, exhibitions, and campaigns SRCL runs across Bangladesh.",
    path: `/${lang}/impact/programs-engagement`,
  });
}

export default async function ProgramsEngagementPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.programsEngagement;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.programsEngagement },
        ]}
      />

      <section className="py-section">
        <Container>
          <ProgramsFilter
            programs={IMPACT_PROGRAMS}
            lang={lang}
            strings={{
              filterAllLabel: p.filterAllLabel,
              dateVenueLabel: p.dateVenueLabel,
              objectiveLabel: p.objectiveLabel,
              participantsLabel: p.participantsLabel,
              mediaLabel: p.mediaLabel,
              impactLabel: p.impactLabel,
            }}
          />
        </Container>
      </section>
    </main>
  );
}
```

- [ ] **Step 6: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/impact/programs-engagement` and `/bn/impact/programs-engagement` prerender.

- [ ] **Step 7: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/impact/programs-engagement`. Confirm the filter bar (All + 9 types) and 4 sample program cards render, filtering by "Training" shows only the GIS & Remote Sensing Training card. Repeat at `/bn/impact/programs-engagement`.

- [ ] **Step 8: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts components/impact/ProgramsFilter.tsx "app/[lang]/impact/programs-engagement"
git commit -m "feat(impact): add programs and engagement page"
```

---

### Task 5: Plant Scholar flagship page

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.plantScholar`, `pages.impactCommon`, `nav.plantScholar`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `components/impact/ComingSoon.tsx`
- Create: `app/[lang]/impact/plant-scholar/page.tsx`

**Interfaces:**
- Consumes: existing photography at `public/assets/hero/conservation-coxs-bazar.jpg`, `public/assets/hero/haor.jpg`.
- Produces:
  - `export function ComingSoon({ label }: { label: string }): JSX.Element`
  - `dict.pages.impactCommon: { comingSoonLabel: string }` (shared, reused by Task 7)
  - `dict.nav.plantScholar: string`
  - `dict.pages.plantScholar: { eyebrow, title, lead, overviewHeading, overviewBody, whyHeading, whyBody, howItWorksHeading, howItWorksBody, monitoringHeading, monitoringBody, launchEventHeading, launchEventBody, photoGalleryHeading, mediaCoverageHeading, dashboardHeading, becomePartnerHeading, becomePartnerBody, becomePartnerCta: string }`

- [ ] **Step 1: Add `nav.plantScholar`, `pages.impactCommon`, `pages.plantScholar` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `nav`, after `programsEngagement`, add:

```ts
    plantScholar: string;
```

Inside `pages`, after `programsEngagement`, add:

```ts
    impactCommon: {
      comingSoonLabel: string;
    };
    plantScholar: {
      eyebrow: string;
      title: string;
      lead: string;
      overviewHeading: string;
      overviewBody: string;
      whyHeading: string;
      whyBody: string;
      howItWorksHeading: string;
      howItWorksBody: string;
      monitoringHeading: string;
      monitoringBody: string;
      launchEventHeading: string;
      launchEventBody: string;
      photoGalleryHeading: string;
      mediaCoverageHeading: string;
      dashboardHeading: string;
      becomePartnerHeading: string;
      becomePartnerBody: string;
      becomePartnerCta: string;
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

In `nav`, after `programsEngagement: "Programs & Engagement",`, add:

```ts
    plantScholar: "Plant Scholar",
```

In `pages`, after `programsEngagement`, add:

```ts
    impactCommon: {
      comingSoonLabel: "Coming soon — figures will be published here once available.",
    },
    plantScholar: {
      eyebrow: "Flagship initiative",
      title: "Plant Scholar.",
      lead: "A tree stewardship and climate action initiative that pairs young scholars with saplings they plant, care for, and track over time.",
      overviewHeading: "Overview",
      overviewBody: "Plant Scholar gives students ownership of a tree from planting through years of growth, turning a one-day plantation event into a long-term climate commitment.",
      whyHeading: "Why Plant Scholar",
      whyBody: "Tree plantation campaigns often fail because no one is accountable for a tree after the ceremony ends. Plant Scholar addresses tree survival, youth ownership, and long-term climate action by assigning each sapling to a named scholar.",
      howItWorksHeading: "How It Works",
      howItWorksBody: "Scholars are selected from partner schools and universities, receive a sapling and basic care training, and commit to tending and reporting on their tree over the following growing seasons.",
      monitoringHeading: "Technology-Based Monitoring",
      monitoringBody: "Each tree is geo-tagged at planting. Scholars submit photo updates that feed a survival-tracking dashboard, so SRCL and partners can see real coverage and real survival rates, not just a planting-day headcount.",
      launchEventHeading: "Launch Event",
      launchEventBody: "Plant Scholar launches with a ceremony bringing together scholars, partner schools, and sponsors, with a chief guest and short speaker programme.",
      photoGalleryHeading: "Photo Gallery",
      mediaCoverageHeading: "Media Coverage",
      dashboardHeading: "Impact Dashboard",
      becomePartnerHeading: "Become a Partner",
      becomePartnerBody: "Corporate partners can sponsor sapling distribution, monitoring, and ESG reporting for a cohort of scholars.",
      becomePartnerCta: "Explore CSR & ESG Partnership",
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

In `nav`, after `programsEngagement: "কর্মসূচি ও সম্পৃক্ততা",`, add:

```ts
    plantScholar: "প্ল্যান্ট স্কলার",
```

In `pages`, after `programsEngagement`, add:

```ts
    impactCommon: {
      comingSoonLabel: "শীঘ্রই আসছে — তথ্য পাওয়ার পর এখানে প্রকাশ করা হবে।",
    },
    plantScholar: {
      eyebrow: "ফ্ল্যাগশিপ উদ্যোগ",
      title: "প্ল্যান্ট স্কলার।",
      lead: "একটি বৃক্ষ পরিচর্যা ও জলবায়ু কর্মসূচি যা তরুণ স্কলারদের তাদের রোপণ করা, পরিচর্যা করা ও সময়ের সাথে পর্যবেক্ষণ করা চারার সাথে যুক্ত করে।",
      overviewHeading: "সংক্ষিপ্ত বিবরণ",
      overviewBody: "প্ল্যান্ট স্কলার শিক্ষার্থীদের রোপণ থেকে শুরু করে বছরের পর বছর বৃদ্ধি পর্যন্ত একটি গাছের মালিকানা দেয়, একটি একদিনের রোপণ অনুষ্ঠানকে দীর্ঘমেয়াদী জলবায়ু প্রতিশ্রুতিতে রূপান্তরিত করে।",
      whyHeading: "কেন প্ল্যান্ট স্কলার",
      whyBody: "বৃক্ষরোপণ প্রচারণা প্রায়ই ব্যর্থ হয় কারণ অনুষ্ঠান শেষ হওয়ার পর গাছের জন্য কেউ দায়বদ্ধ থাকে না। প্ল্যান্ট স্কলার প্রতিটি চারাকে একজন নির্দিষ্ট স্কলারের সাথে যুক্ত করে গাছের বেঁচে থাকা, যুবদের মালিকানা ও দীর্ঘমেয়াদী জলবায়ু কর্মকাণ্ডের সমাধান করে।",
      howItWorksHeading: "এটি কীভাবে কাজ করে",
      howItWorksBody: "অংশীদার স্কুল ও বিশ্ববিদ্যালয় থেকে স্কলার নির্বাচিত হয়, একটি চারা ও প্রাথমিক পরিচর্যা প্রশিক্ষণ পায় এবং পরবর্তী মৌসুমগুলোতে তাদের গাছের যত্ন ও প্রতিবেদনে প্রতিশ্রুতিবদ্ধ হয়।",
      monitoringHeading: "প্রযুক্তি-ভিত্তিক পর্যবেক্ষণ",
      monitoringBody: "প্রতিটি গাছ রোপণের সময় জিও-ট্যাগ করা হয়। স্কলাররা ছবি আপডেট জমা দেয় যা একটি বেঁচে থাকা-ট্র্যাকিং ড্যাশবোর্ডে যুক্ত হয়, যাতে SRCL ও অংশীদাররা শুধু রোপণ-দিনের সংখ্যা নয়, প্রকৃত কভারেজ ও প্রকৃত বেঁচে থাকার হার দেখতে পারেন।",
      launchEventHeading: "উদ্বোধনী অনুষ্ঠান",
      launchEventBody: "প্ল্যান্ট স্কলার শুরু হয় স্কলার, অংশীদার স্কুল ও স্পনসরদের একত্রিত করে একটি অনুষ্ঠানের মাধ্যমে, একজন প্রধান অতিথি ও সংক্ষিপ্ত বক্তা অনুষ্ঠানসূচি সহ।",
      photoGalleryHeading: "ছবি গ্যালারি",
      mediaCoverageHeading: "মিডিয়া কভারেজ",
      dashboardHeading: "প্রভাব ড্যাশবোর্ড",
      becomePartnerHeading: "একজন অংশীদার হন",
      becomePartnerBody: "কর্পোরেট অংশীদাররা একদল স্কলারের জন্য চারা বিতরণ, পর্যবেক্ষণ ও ইএসজি প্রতিবেদনে স্পনসর করতে পারেন।",
      becomePartnerCta: "সিএসআর ও ইএসজি অংশীদারিত্ব দেখুন",
    },
```

- [ ] **Step 4: Write `components/impact/ComingSoon.tsx`**

```tsx
import { Clock } from "lucide-react";

interface ComingSoonProps {
  label: string;
}

/** Shared placeholder for numeric/factual content SRCL doesn't have real data for yet. */
export function ComingSoon({ label }: ComingSoonProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-dashed border-outline-variant/70 bg-surface-container-lowest px-5 py-4">
      <Clock className="size-5 shrink-0 text-on-surface-variant" aria-hidden />
      <p className="font-body-md text-on-surface-variant">{label}</p>
    </div>
  );
}
```

- [ ] **Step 5: Write `app/[lang]/impact/plant-scholar/page.tsx`**

```tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/ui/cta";
import { ComingSoon } from "@/components/impact/ComingSoon";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

const GALLERY = [
  { src: "/assets/hero/haor.jpg", alt: "Wetland landscape representative of SRCL's environmental fieldwork" },
  { src: "/assets/hero/fisheries.jpg", alt: "Inland waterway representative of SRCL's natural resource work" },
  { src: "/assets/hero/world-bank.jpg", alt: "SRCL team at a development programme site" },
] as const;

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
  const comingSoon = dict.pages.impactCommon.comingSoonLabel;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.plantScholar },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div className="space-y-10">
              <Reveal>
                <h2 className="font-headline-md text-on-surface">{p.overviewHeading}</h2>
                <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.overviewBody}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-headline-md text-on-surface">{p.whyHeading}</h2>
                <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.whyBody}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-headline-md text-on-surface">{p.howItWorksHeading}</h2>
                <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.howItWorksBody}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <h2 className="font-headline-md text-on-surface">{p.monitoringHeading}</h2>
                <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.monitoringBody}</p>
              </Reveal>
              <Reveal delay={0.2}>
                <h2 className="font-headline-md text-on-surface">{p.launchEventHeading}</h2>
                <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.launchEventBody}</p>
              </Reveal>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-outline-variant/50">
              <Image
                src="/assets/hero/conservation-coxs-bazar.jpg"
                alt="SRCL fieldwork at a conservation site, representative of Plant Scholar's tree stewardship work"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <h2 className="font-headline-md text-on-surface">{p.photoGalleryHeading}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {GALLERY.map((photo) => (
              <div key={photo.src} className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <h2 className="font-headline-md text-on-surface">{p.mediaCoverageHeading}</h2>
          <div className="mt-4">
            <ComingSoon label={comingSoon} />
          </div>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <h2 className="font-headline-md text-on-surface">{p.dashboardHeading}</h2>
          <div className="mt-4">
            <ComingSoon label={comingSoon} />
          </div>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <h2 className="font-headline-md text-on-surface">{p.becomePartnerHeading}</h2>
          <p className="font-body-lg text-on-surface-variant mt-3 max-w-2xl text-pretty">{p.becomePartnerBody}</p>
          <Cta href={`/${lang}/impact/csr-esg-partnership`} className="mt-6">
            {p.becomePartnerCta}
          </Cta>
        </Container>
      </section>
    </main>
  );
}
```

- [ ] **Step 6: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/impact/plant-scholar` and `/bn/impact/plant-scholar` prerender.

- [ ] **Step 7: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/impact/plant-scholar`. Confirm all 5 static sections, the photo, both "coming soon" boxes (Media Coverage, Impact Dashboard — confirm they show the coming-soon message, not fabricated numbers), and the "Become a Partner" CTA linking to `/en/impact/csr-esg-partnership`. Repeat at `/bn/impact/plant-scholar`.

- [ ] **Step 8: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts components/impact/ComingSoon.tsx "app/[lang]/impact/plant-scholar"
git commit -m "feat(impact): add Plant Scholar flagship page"
```

---

### Task 6: Youth Sustainability Challenge parent hub

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.youthSustainabilityChallenge`, `nav.youthSustainabilityChallenge`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `app/[lang]/impact/youth-sustainability-challenge/page.tsx`

**Interfaces:**
- Consumes: nothing new.
- Produces: `dict.nav.youthSustainabilityChallenge: string`; `dict.pages.youthSustainabilityChallenge: { eyebrow, title, lead, objectivesHeading, objectivesBody, howItWorksHeading, howItWorksBody, previousEditionsHeading, edition2026Title, edition2026Blurb, applicationHeading, applicationBody, partnersHeading, partnersBody, mediaHeading }`.

- [ ] **Step 1: Add `nav.youthSustainabilityChallenge` and `pages.youthSustainabilityChallenge` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `nav`, after `plantScholar`, add:

```ts
    youthSustainabilityChallenge: string;
```

Inside `pages`, after `plantScholar`, add:

```ts
    youthSustainabilityChallenge: {
      eyebrow: string;
      title: string;
      lead: string;
      objectivesHeading: string;
      objectivesBody: string;
      howItWorksHeading: string;
      howItWorksBody: string;
      previousEditionsHeading: string;
      edition2026Title: string;
      edition2026Blurb: string;
      applicationHeading: string;
      applicationBody: string;
      partnersHeading: string;
      partnersBody: string;
      mediaHeading: string;
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

In `nav`, after `plantScholar: "Plant Scholar",`, add:

```ts
    youthSustainabilityChallenge: "Youth Sustainability Challenge",
```

In `pages`, after `plantScholar`, add:

```ts
    youthSustainabilityChallenge: {
      eyebrow: "Annual programme",
      title: "Youth Sustainability Challenge.",
      lead: "An annual competition for young innovators with ideas for climate, environment, and sustainable development in Bangladesh.",
      objectivesHeading: "Objectives",
      objectivesBody: "The Challenge surfaces youth innovation, sustainability ideas, and green leadership, giving early-career innovators a platform and a path to mentorship.",
      howItWorksHeading: "How It Works",
      howItWorksBody: "Applications open each year, submissions are screened, a shortlist of finalists is selected, and a jury panel evaluates final pitches at a grand finale event.",
      previousEditionsHeading: "Previous Editions",
      edition2026Title: "Youth Sustainability Challenge 2026",
      edition2026Blurb: "The inaugural edition of the Challenge.",
      applicationHeading: "Application / Registration",
      applicationBody: "Registration for the current edition is announced through SRCL's channels and partner universities. Email info@srclgroup.com to be notified when applications open.",
      partnersHeading: "Partners / Sponsors",
      partnersBody: "Corporate and institutional partners support the Challenge through prize sponsorship, mentorship, and venue support. See CSR & ESG Partnership to get involved.",
      mediaHeading: "Media & Gallery",
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

In `nav`, after `plantScholar: "প্ল্যান্ট স্কলার",`, add:

```ts
    youthSustainabilityChallenge: "ইয়ুথ সাস্টেইনেবিলিটি চ্যালেঞ্জ",
```

In `pages`, after `plantScholar`, add:

```ts
    youthSustainabilityChallenge: {
      eyebrow: "বার্ষিক কর্মসূচি",
      title: "ইয়ুথ সাস্টেইনেবিলিটি চ্যালেঞ্জ।",
      lead: "বাংলাদেশে জলবায়ু, পরিবেশ ও টেকসই উন্নয়নের ধারণা নিয়ে তরুণ উদ্ভাবকদের জন্য একটি বার্ষিক প্রতিযোগিতা।",
      objectivesHeading: "উদ্দেশ্য",
      objectivesBody: "চ্যালেঞ্জটি যুব উদ্ভাবন, টেকসই ধারণা ও সবুজ নেতৃত্ব তুলে ধরে, নবীন উদ্ভাবকদের একটি মঞ্চ ও মেন্টরশিপের পথ প্রদান করে।",
      howItWorksHeading: "এটি কীভাবে কাজ করে",
      howItWorksBody: "প্রতি বছর আবেদন খোলা হয়, জমাগুলো যাচাই করা হয়, ফাইনালিস্টদের একটি সংক্ষিপ্ত তালিকা নির্বাচিত হয় এবং একটি গ্র্যান্ড ফিনালে অনুষ্ঠানে জুরি প্যানেল চূড়ান্ত উপস্থাপনা মূল্যায়ন করে।",
      previousEditionsHeading: "পূর্ববর্তী সংস্করণ",
      edition2026Title: "ইয়ুথ সাস্টেইনেবিলিটি চ্যালেঞ্জ ২০২৬",
      edition2026Blurb: "চ্যালেঞ্জের উদ্বোধনী সংস্করণ।",
      applicationHeading: "আবেদন / নিবন্ধন",
      applicationBody: "বর্তমান সংস্করণের নিবন্ধন SRCL-এর চ্যানেল ও অংশীদার বিশ্ববিদ্যালয়ের মাধ্যমে ঘোষণা করা হয়। আবেদন খোলার সময় জানতে info@srclgroup.com-এ ইমেইল করুন।",
      partnersHeading: "অংশীদার / স্পনসর",
      partnersBody: "কর্পোরেট ও প্রাতিষ্ঠানিক অংশীদাররা পুরস্কার স্পনসরশিপ, মেন্টরশিপ ও ভেন্যু সহায়তার মাধ্যমে চ্যালেঞ্জকে সমর্থন করেন। যুক্ত হতে সিএসআর ও ইএসজি অংশীদারিত্ব দেখুন।",
      mediaHeading: "মিডিয়া ও গ্যালারি",
    },
```

- [ ] **Step 4: Write `app/[lang]/impact/youth-sustainability-challenge/page.tsx`**

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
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
    title: "Youth Sustainability Challenge",
    description: "SRCL's annual youth innovation and sustainability competition.",
    path: `/${lang}/impact/youth-sustainability-challenge`,
  });
}

export default async function YouthSustainabilityChallengePage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.youthSustainabilityChallenge;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.youthSustainabilityChallenge },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal>
              <h2 className="font-headline-md text-on-surface">{p.objectivesHeading}</h2>
              <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.objectivesBody}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-headline-md text-on-surface">{p.howItWorksHeading}</h2>
              <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.howItWorksBody}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <h2 className="font-headline-md text-on-surface">{p.previousEditionsHeading}</h2>
          <div className="mt-6 max-w-md">
            <Link
              href={`/${lang}/impact/youth-sustainability-challenge/2026`}
              className="group block rounded-xl border border-outline-variant/60 bg-surface p-6 transition-shadow hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
            >
              <h3 className="font-title-lg text-on-surface group-hover:text-primary transition-colors">
                {p.edition2026Title}
              </h3>
              <p className="font-body-md text-on-surface-variant mt-2">{p.edition2026Blurb}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
                <ArrowUpRight className="size-3.5" aria-hidden />
              </span>
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal>
              <h2 className="font-headline-md text-on-surface">{p.applicationHeading}</h2>
              <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.applicationBody}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-headline-md text-on-surface">{p.partnersHeading}</h2>
              <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.partnersBody}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <h2 className="font-headline-md text-on-surface">{p.mediaHeading}</h2>
          <p className="font-body-md text-on-surface-variant mt-3">{dict.pages.impactCommon.comingSoonLabel}</p>
        </Container>
      </section>
    </main>
  );
}
```

- [ ] **Step 5: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/impact/youth-sustainability-challenge` and `/bn/impact/youth-sustainability-challenge` prerender.

- [ ] **Step 6: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/impact/youth-sustainability-challenge`. Confirm Objectives, How It Works, the one Previous Editions card linking to `/impact/youth-sustainability-challenge/2026`, Application/Registration, Partners, and Media sections render. Repeat at `/bn/impact/youth-sustainability-challenge`.

- [ ] **Step 7: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/impact/youth-sustainability-challenge/page.tsx"
git commit -m "feat(impact): add youth sustainability challenge hub page"
```

---

### Task 7: Youth Sustainability Challenge 2026 year page

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.yscYear2026`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `app/[lang]/impact/youth-sustainability-challenge/2026/page.tsx`

**Interfaces:**
- Consumes: `ComingSoon` from `components/impact/ComingSoon.tsx` (Task 5); `dict.pages.impactCommon.comingSoonLabel` (Task 5).
- Produces: `dict.pages.yscYear2026: { title, theme, timelineHeading, timelineBody, statsHeading, juryHeading, finalistsHeading, winnersHeading, awardCeremonyHeading, awardCeremonyBody, galleryHeading, mediaHeading, impactSummaryHeading }`.

- [ ] **Step 1: Add `pages.yscYear2026` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `pages`, after `youthSustainabilityChallenge`, add:

```ts
    yscYear2026: {
      title: string;
      theme: string;
      timelineHeading: string;
      timelineBody: string;
      statsHeading: string;
      juryHeading: string;
      finalistsHeading: string;
      winnersHeading: string;
      awardCeremonyHeading: string;
      awardCeremonyBody: string;
      galleryHeading: string;
      mediaHeading: string;
      impactSummaryHeading: string;
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

In `pages`, after `youthSustainabilityChallenge`, add:

```ts
    yscYear2026: {
      title: "Youth Sustainability Challenge 2026",
      theme: "Sustainability, climate, environment, and innovation",
      timelineHeading: "Timeline",
      timelineBody: "Registration, submission, evaluation, and grand finale dates for the 2026 edition will be announced through SRCL's channels.",
      statsHeading: "Statistics",
      juryHeading: "Jury Panel",
      finalistsHeading: "Finalists",
      winnersHeading: "Winners",
      awardCeremonyHeading: "Award Ceremony",
      awardCeremonyBody: "Winners receive prizes, certificates, and crests at a closing award ceremony.",
      galleryHeading: "Photo Gallery",
      mediaHeading: "Media Coverage",
      impactSummaryHeading: "Impact Summary",
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

In `pages`, after `youthSustainabilityChallenge`, add:

```ts
    yscYear2026: {
      title: "ইয়ুথ সাস্টেইনেবিলিটি চ্যালেঞ্জ ২০২৬",
      theme: "টেকসইতা, জলবায়ু, পরিবেশ ও উদ্ভাবন",
      timelineHeading: "সময়সূচি",
      timelineBody: "২০২৬ সংস্করণের নিবন্ধন, জমা, মূল্যায়ন ও গ্র্যান্ড ফিনালের তারিখ SRCL-এর চ্যানেলের মাধ্যমে ঘোষণা করা হবে।",
      statsHeading: "পরিসংখ্যান",
      juryHeading: "জুরি প্যানেল",
      finalistsHeading: "ফাইনালিস্ট",
      winnersHeading: "বিজয়ী",
      awardCeremonyHeading: "পুরস্কার বিতরণী অনুষ্ঠান",
      awardCeremonyBody: "সমাপনী পুরস্কার বিতরণী অনুষ্ঠানে বিজয়ীরা পুরস্কার, সার্টিফিকেট ও ক্রেস্ট পান।",
      galleryHeading: "ছবি গ্যালারি",
      mediaHeading: "মিডিয়া কভারেজ",
      impactSummaryHeading: "প্রভাব সারসংক্ষেপ",
    },
```

- [ ] **Step 4: Write `app/[lang]/impact/youth-sustainability-challenge/2026/page.tsx`**

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ComingSoon } from "@/components/impact/ComingSoon";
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
    title: "Youth Sustainability Challenge 2026",
    description: "The 2026 edition of SRCL's Youth Sustainability Challenge.",
    path: `/${lang}/impact/youth-sustainability-challenge/2026`,
  });
}

export default async function Ysc2026Page({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.yscYear2026;
  const comingSoon = dict.pages.impactCommon.comingSoonLabel;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.theme}
        title={p.title}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.youthSustainabilityChallenge, href: `/${lang}/impact/youth-sustainability-challenge` },
          { label: p.title },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="max-w-2xl space-y-10">
            <div>
              <h2 className="font-headline-md text-on-surface">{p.timelineHeading}</h2>
              <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.timelineBody}</p>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.statsHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.juryHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.finalistsHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.winnersHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.awardCeremonyHeading}</h2>
              <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.awardCeremonyBody}</p>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.galleryHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.mediaHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.impactSummaryHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div className="pt-4">
              <Link
                href={`/${lang}/impact/youth-sustainability-challenge`}
                className="inline-flex items-center gap-2 text-primary hover:text-primary-container transition-colors"
              >
                <ChevronLeft className="size-4" aria-hidden />
                <span className="font-label-caps text-sm">{dict.nav.youthSustainabilityChallenge}</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
```

- [ ] **Step 5: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/impact/youth-sustainability-challenge/2026` and the `/bn` equivalent prerender.

- [ ] **Step 6: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/impact/youth-sustainability-challenge/2026`. Confirm Timeline, Award Ceremony render as real copy, and Statistics/Jury/Finalists/Winners/Gallery/Media/Impact Summary all render the "coming soon" treatment (not fabricated data). Confirm the back link works. Repeat at `/bn/...`.

- [ ] **Step 7: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/impact/youth-sustainability-challenge/2026/page.tsx"
git commit -m "feat(impact): add youth sustainability challenge 2026 placeholder year page"
```

---

### Task 8: Media & Events page

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.mediaEvents`, `nav.mediaEvents`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `app/[lang]/impact/media-events/page.tsx`

**Interfaces:**
- Consumes: `ComingSoon` from `components/impact/ComingSoon.tsx` (Task 5); `dict.pages.impactCommon.comingSoonLabel` (Task 5).
- Produces: `dict.nav.mediaEvents: string`; `dict.pages.mediaEvents: { eyebrow, title, lead, pressReleasesHeading, newsCoverageHeading, photoGalleryHeading, videoGalleryHeading, guestSpeechesHeading, eventReportsHeading, socialMediaHeading }`.

- [ ] **Step 1: Add `nav.mediaEvents` and `pages.mediaEvents` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `nav`, after `youthSustainabilityChallenge`, add:

```ts
    mediaEvents: string;
```

Inside `pages`, after `yscYear2026`, add:

```ts
    mediaEvents: {
      eyebrow: string;
      title: string;
      lead: string;
      pressReleasesHeading: string;
      newsCoverageHeading: string;
      photoGalleryHeading: string;
      videoGalleryHeading: string;
      guestSpeechesHeading: string;
      eventReportsHeading: string;
      socialMediaHeading: string;
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

In `nav`, after `youthSustainabilityChallenge: "Youth Sustainability Challenge",`, add:

```ts
    mediaEvents: "Media & Events",
```

In `pages`, after `yscYear2026`, add:

```ts
    mediaEvents: {
      eyebrow: "Coverage",
      title: "Media & Events.",
      lead: "Press, news coverage, and event documentation from SRCL's Impact programmes.",
      pressReleasesHeading: "Press Releases",
      newsCoverageHeading: "News Coverage",
      photoGalleryHeading: "Photo Gallery",
      videoGalleryHeading: "Video Gallery",
      guestSpeechesHeading: "Guest Speeches",
      eventReportsHeading: "Event Reports",
      socialMediaHeading: "Social Media Highlights",
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

In `nav`, after `youthSustainabilityChallenge: "ইয়ুথ সাস্টেইনেবিলিটি চ্যালেঞ্জ",`, add:

```ts
    mediaEvents: "মিডিয়া ও ইভেন্ট",
```

In `pages`, after `yscYear2026`, add:

```ts
    mediaEvents: {
      eyebrow: "কভারেজ",
      title: "মিডিয়া ও ইভেন্ট।",
      lead: "SRCL-এর ইমপ্যাক্ট কর্মসূচি থেকে প্রেস, সংবাদ কভারেজ ও ইভেন্ট ডকুমেন্টেশন।",
      pressReleasesHeading: "প্রেস রিলিজ",
      newsCoverageHeading: "সংবাদ কভারেজ",
      photoGalleryHeading: "ছবি গ্যালারি",
      videoGalleryHeading: "ভিডিও গ্যালারি",
      guestSpeechesHeading: "অতিথি বক্তৃতা",
      eventReportsHeading: "ইভেন্ট রিপোর্ট",
      socialMediaHeading: "সোশ্যাল মিডিয়া হাইলাইটস",
    },
```

- [ ] **Step 4: Write `app/[lang]/impact/media-events/page.tsx`**

```tsx
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ComingSoon } from "@/components/impact/ComingSoon";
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
    title: "Media & Events",
    description: "Press, news coverage, and event documentation from SRCL's Impact programmes.",
    path: `/${lang}/impact/media-events`,
  });
}

export default async function MediaEventsPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.mediaEvents;
  const comingSoon = dict.pages.impactCommon.comingSoonLabel;

  const sections = [
    p.pressReleasesHeading,
    p.newsCoverageHeading,
    p.photoGalleryHeading,
    p.videoGalleryHeading,
    p.guestSpeechesHeading,
    p.eventReportsHeading,
    p.socialMediaHeading,
  ];

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.mediaEvents },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="max-w-2xl space-y-8">
            {sections.map((heading) => (
              <div key={heading}>
                <h2 className="font-headline-md text-on-surface">{heading}</h2>
                <div className="mt-3">
                  <ComingSoon label={comingSoon} />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
```

- [ ] **Step 5: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/impact/media-events` and `/bn/impact/media-events` prerender.

- [ ] **Step 6: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/impact/media-events`. Confirm all 7 sections render with the coming-soon treatment. Repeat at `/bn/impact/media-events`.

- [ ] **Step 7: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/impact/media-events/page.tsx"
git commit -m "feat(impact): add media and events page"
```

---

### Task 9: Impact Overview page

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.impactOverview`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `app/[lang]/impact/page.tsx`

**Interfaces:**
- Consumes: `ComingSoon` (Task 5); `dict.nav.impact` (defined in Task 3); links to `/impact/plant-scholar` (Task 5), `/impact/youth-sustainability-challenge` (Task 6), `/impact/programs-engagement` (Task 4), `/impact/csr-esg-partnership` (Task 3).
- Produces: `dict.pages.impactOverview: { title, lead, pillarsHeading, pillars: readonly {title,description}[], numbersHeading, cardsHeading, plantScholarCard, plantScholarCardLead, yscCard, yscCardLead, programsCard, programsCardLead, csrCard, csrCardLead: string }`.

- [ ] **Step 1: Add `pages.impactOverview` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `pages`, after `mediaEvents`, add:

```ts
    impactOverview: {
      title: string;
      lead: string;
      pillarsHeading: string;
      pillars: readonly { title: string; description: string }[];
      numbersHeading: string;
      cardsHeading: string;
      plantScholarCard: string;
      plantScholarCardLead: string;
      yscCard: string;
      yscCardLead: string;
      programsCard: string;
      programsCardLead: string;
      csrCard: string;
      csrCardLead: string;
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

In `pages`, after `mediaEvents`, add:

```ts
    impactOverview: {
      title: "Creating Measurable Impact for People, Planet, and Future Generations.",
      lead: "SRCL advances sustainability beyond consultancy services through youth-led innovation, climate action, tree stewardship, capacity building, and CSR-focused environmental initiatives. Our impact programmes connect science, technology, communities, and institutions to create measurable environmental and social value.",
      pillarsHeading: "Impact Pillars",
      pillars: [
        { title: "Youth Leadership", description: "Youth innovation, sustainability challenge, and student engagement." },
        { title: "Climate Action", description: "Tree plantation, carbon awareness, and nature-based solutions." },
        { title: "Technology for Sustainability", description: "GIS, GPS, digital monitoring, and remote sensing." },
        { title: "CSR & ESG Partnership", description: "Corporate CSR, ESG reporting, sponsorship, and impact documentation." },
      ],
      numbersHeading: "Impact Numbers",
      cardsHeading: "Explore Impact",
      plantScholarCard: "Plant Scholar",
      plantScholarCardLead: "Flagship tree stewardship and climate action initiative.",
      yscCard: "Youth Sustainability Challenge",
      yscCardLead: "Annual youth innovation and sustainability competition.",
      programsCard: "Programs & Engagement",
      programsCardLead: "Webinars, trainings, workshops, exhibitions, and seminars.",
      csrCard: "CSR & ESG Partnership",
      csrCardLead: "Corporate partnership and sustainability collaboration.",
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

In `pages`, after `mediaEvents`, add:

```ts
    impactOverview: {
      title: "মানুষ, গ্রহ ও ভবিষ্যৎ প্রজন্মের জন্য পরিমাপযোগ্য প্রভাব তৈরি করা।",
      lead: "SRCL যুব-নেতৃত্বাধীন উদ্ভাবন, জলবায়ু কর্মকাণ্ড, বৃক্ষ পরিচর্যা, ক্ষমতায়ন ও সিএসআর-কেন্দ্রিক পরিবেশগত উদ্যোগের মাধ্যমে পরামর্শ সেবার বাইরেও টেকসইতা এগিয়ে নেয়। আমাদের প্রভাব কর্মসূচি বিজ্ঞান, প্রযুক্তি, সম্প্রদায় ও প্রতিষ্ঠানকে সংযুক্ত করে পরিমাপযোগ্য পরিবেশগত ও সামাজিক মূল্য তৈরি করে।",
      pillarsHeading: "ইমপ্যাক্ট স্তম্ভ",
      pillars: [
        { title: "যুব নেতৃত্ব", description: "যুব উদ্ভাবন, টেকসইতা চ্যালেঞ্জ ও শিক্ষার্থী সম্পৃক্ততা।" },
        { title: "জলবায়ু কর্মকাণ্ড", description: "বৃক্ষরোপণ, কার্বন সচেতনতা ও প্রকৃতি-ভিত্তিক সমাধান।" },
        { title: "টেকসইতার জন্য প্রযুক্তি", description: "জিআইএস, জিপিএস, ডিজিটাল পর্যবেক্ষণ ও রিমোট সেন্সিং।" },
        { title: "সিএসআর ও ইএসজি অংশীদারিত্ব", description: "কর্পোরেট সিএসআর, ইএসজি প্রতিবেদন, স্পনসরশিপ ও প্রভাব ডকুমেন্টেশন।" },
      ],
      numbersHeading: "ইমপ্যাক্ট সংখ্যা",
      cardsHeading: "ইমপ্যাক্ট দেখুন",
      plantScholarCard: "প্ল্যান্ট স্কলার",
      plantScholarCardLead: "ফ্ল্যাগশিপ বৃক্ষ পরিচর্যা ও জলবায়ু কর্মকাণ্ড উদ্যোগ।",
      yscCard: "ইয়ুথ সাস্টেইনেবিলিটি চ্যালেঞ্জ",
      yscCardLead: "বার্ষিক যুব উদ্ভাবন ও টেকসইতা প্রতিযোগিতা।",
      programsCard: "কর্মসূচি ও সম্পৃক্ততা",
      programsCardLead: "ওয়েবিনার, প্রশিক্ষণ, কর্মশালা, প্রদর্শনী ও সেমিনার।",
      csrCard: "সিএসআর ও ইএসজি অংশীদারিত্ব",
      csrCardLead: "কর্পোরেট অংশীদারিত্ব ও টেকসইতা সহযোগিতা।",
    },
```

- [ ] **Step 4: Write `app/[lang]/impact/page.tsx`**

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Users, Leaf, Satellite, Handshake, ArrowUpRight, Sprout, Trophy, Calendar, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ComingSoon } from "@/components/impact/ComingSoon";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const PILLAR_ICONS: readonly LucideIcon[] = [Users, Leaf, Satellite, Handshake];

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return pageMeta({
    title: dict.nav.impact,
    description: dict.pages.impactOverview.lead,
    path: `/${lang}/impact`,
  });
}

export default async function ImpactOverviewPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.impactOverview;

  const cards = [
    { icon: Sprout, title: p.plantScholarCard, lead: p.plantScholarCardLead, href: `/${lang}/impact/plant-scholar` },
    { icon: Trophy, title: p.yscCard, lead: p.yscCardLead, href: `/${lang}/impact/youth-sustainability-challenge` },
    { icon: Calendar, title: p.programsCard, lead: p.programsCardLead, href: `/${lang}/impact/programs-engagement` },
    { icon: Handshake, title: p.csrCard, lead: p.csrCardLead, href: `/${lang}/impact/csr-esg-partnership` },
  ];

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={dict.nav.impact}
        title={p.title}
        lead={p.lead}
        crumbs={[{ label: dict.nav.impact }]}
      />

      <section className="py-section">
        <Container>
          <h2 className="font-headline-lg text-on-surface text-balance">{p.pillarsHeading}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {p.pillars.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i] ?? Leaf;
              return (
                <Reveal key={pillar.title} as="article" delay={i * 0.05}>
                  <div className="flex h-full flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-7">
                    <span className="grid size-11 place-items-center rounded-lg bg-canopy-gradient text-on-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="font-title-lg text-on-surface mt-5">{pillar.title}</h3>
                    <p className="font-body-md text-on-surface-variant mt-2 text-pretty">{pillar.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <h2 className="font-headline-md text-on-surface">{p.numbersHeading}</h2>
          <div className="mt-4">
            <ComingSoon label={dict.pages.impactCommon.comingSoonLabel} />
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <h2 className="font-headline-lg text-on-surface text-balance">{p.cardsHeading}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group flex flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-7 transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
              >
                <span className="grid size-11 place-items-center rounded-lg bg-canopy-gradient text-on-primary">
                  <c.icon className="size-5" aria-hidden />
                </span>
                <h3 className="font-title-lg text-on-surface mt-5 group-hover:text-primary transition-colors">
                  {c.title}
                </h3>
                <p className="font-body-md text-on-surface-variant mt-2 grow text-pretty">{c.lead}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
```

- [ ] **Step 5: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/impact` and `/bn/impact` prerender.

- [ ] **Step 6: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/impact`. Confirm the 4-pillar grid, the "coming soon" impact numbers box, and the 4 cards (linking to Plant Scholar, Youth Sustainability Challenge, Programs & Engagement, CSR & ESG Partnership) all render and link correctly. Repeat at `/bn/impact`. Also spot-check that `/en/impact/plant-scholar`'s breadcrumb now shows "Impact" correctly linking back to `/en/impact`.

- [ ] **Step 7: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/impact/page.tsx"
git commit -m "feat(impact): add impact overview page"
```

---

### Task 10: Homepage "Our Impact Initiatives" section

**Files:**
- Modify: `lib/i18n/index.ts` (add top-level `impactInitiatives` block, alongside `projects`/`services`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `components/impact/ImpactInitiatives.tsx`
- Modify: `app/[lang]/page.tsx`

**Interfaces:**
- Consumes: links to `/impact/plant-scholar`, `/impact/youth-sustainability-challenge`, `/impact/programs-engagement`, `/impact/csr-esg-partnership` (Tasks 3–6), `/impact` (Task 9).
- Produces: `export function ImpactInitiatives({ eyebrow, headline, lead, cta, lang }: ImpactInitiativesProps): JSX.Element`; `dict.impactInitiatives: { eyebrow, headline, lead, cta, plantScholarCard, plantScholarCardLead, yscCard, yscCardLead, programsCard, programsCardLead, csrCard, csrCardLead: string }`.

- [ ] **Step 1: Add `impactInitiatives` to the `Dict` interface**

In `lib/i18n/index.ts`, at the top level (alongside `projects`, `services`), add:

```ts
  impactInitiatives: {
    eyebrow: string;
    headline: string;
    lead: string;
    cta: string;
    plantScholarCard: string;
    plantScholarCardLead: string;
    yscCard: string;
    yscCardLead: string;
    programsCard: string;
    programsCardLead: string;
    csrCard: string;
    csrCardLead: string;
  };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

At the top level, after the `projects` block, add:

```ts
  impactInitiatives: {
    eyebrow: "Our impact",
    headline: "Our Impact Initiatives.",
    lead: "SRCL advances sustainability beyond consultancy through youth-led innovation, tree stewardship, climate action, capacity building, and CSR-driven environmental programmes.",
    cta: "Explore Impact",
    plantScholarCard: "Plant Scholar",
    plantScholarCardLead: "Flagship tree stewardship and climate action initiative.",
    yscCard: "Youth Sustainability Challenge",
    yscCardLead: "Annual youth innovation and sustainability competition.",
    programsCard: "Programs & Engagement",
    programsCardLead: "Webinars, trainings, workshops, and seminars.",
    csrCard: "CSR & ESG Partnership",
    csrCardLead: "Corporate partnership and sustainability collaboration.",
  },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

At the top level, after the `projects` block, add:

```ts
  impactInitiatives: {
    eyebrow: "আমাদের প্রভাব",
    headline: "আমাদের ইমপ্যাক্ট উদ্যোগসমূহ।",
    lead: "SRCL যুব-নেতৃত্বাধীন উদ্ভাবন, বৃক্ষ পরিচর্যা, জলবায়ু কর্মকাণ্ড, ক্ষমতায়ন ও সিএসআর-চালিত পরিবেশগত কর্মসূচির মাধ্যমে পরামর্শ সেবার বাইরেও টেকসইতা এগিয়ে নেয়।",
    cta: "ইমপ্যাক্ট দেখুন",
    plantScholarCard: "প্ল্যান্ট স্কলার",
    plantScholarCardLead: "ফ্ল্যাগশিপ বৃক্ষ পরিচর্যা ও জলবায়ু কর্মকাণ্ড উদ্যোগ।",
    yscCard: "ইয়ুথ সাস্টেইনেবিলিটি চ্যালেঞ্জ",
    yscCardLead: "বার্ষিক যুব উদ্ভাবন ও টেকসইতা প্রতিযোগিতা।",
    programsCard: "কর্মসূচি ও সম্পৃক্ততা",
    programsCardLead: "ওয়েবিনার, প্রশিক্ষণ, কর্মশালা ও সেমিনার।",
    csrCard: "সিএসআর ও ইএসজি অংশীদারিত্ব",
    csrCardLead: "কর্পোরেট অংশীদারিত্ব ও টেকসইতা সহযোগিতা।",
  },
```

- [ ] **Step 4: Write `components/impact/ImpactInitiatives.tsx`**

```tsx
import { ArrowRight, Sprout, Trophy, Calendar, Handshake, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/ui/cta";

interface ImpactInitiativesProps {
  eyebrow: string;
  headline: string;
  lead: string;
  cta: string;
  plantScholarCard: string;
  plantScholarCardLead: string;
  yscCard: string;
  yscCardLead: string;
  programsCard: string;
  programsCardLead: string;
  csrCard: string;
  csrCardLead: string;
  lang: string;
}

/** Homepage "Our Impact Initiatives" section: eyebrow/headline/lead/cta plus a 4-card grid, mirroring ProjectProof's layout. */
export function ImpactInitiatives({
  eyebrow,
  headline,
  lead,
  cta,
  plantScholarCard,
  plantScholarCardLead,
  yscCard,
  yscCardLead,
  programsCard,
  programsCardLead,
  csrCard,
  csrCardLead,
  lang,
}: ImpactInitiativesProps) {
  const cards: readonly { icon: LucideIcon; title: string; lead: string; href: string }[] = [
    { icon: Sprout, title: plantScholarCard, lead: plantScholarCardLead, href: `/${lang}/impact/plant-scholar` },
    { icon: Trophy, title: yscCard, lead: yscCardLead, href: `/${lang}/impact/youth-sustainability-challenge` },
    { icon: Calendar, title: programsCard, lead: programsCardLead, href: `/${lang}/impact/programs-engagement` },
    { icon: Handshake, title: csrCard, lead: csrCardLead, href: `/${lang}/impact/csr-esg-partnership` },
  ];

  return (
    <section className="py-section">
      <Container>
        <Reveal>
          <p className="font-label-caps text-primary uppercase">{eyebrow}</p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-headline-lg text-on-surface max-w-xl text-balance">{headline}</h2>
              <p className="font-body-lg text-on-surface-variant mt-5 max-w-2xl text-pretty">{lead}</p>
            </div>
            <Cta href={`/${lang}/impact`} variant="secondary" className="shrink-0">
              {cta}
              <ArrowRight className="size-4" aria-hidden />
            </Cta>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.href} delay={i * 0.06} as="article">
              <a
                href={c.href}
                className="group flex h-full flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-7 transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
              >
                <span className="grid size-11 place-items-center rounded-lg bg-canopy-gradient text-on-primary">
                  <c.icon className="size-5" aria-hidden />
                </span>
                <h3 className="font-title-lg text-on-surface mt-5 group-hover:text-primary transition-colors">
                  {c.title}
                </h3>
                <p className="font-body-md text-on-surface-variant mt-2 grow text-pretty">{c.lead}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 5: Insert the section into `app/[lang]/page.tsx`**

Add the import, after the `ProjectProof` import:

```tsx
import { ImpactInitiatives } from "@/components/impact/ImpactInitiatives";
```

Insert `<ImpactInitiatives />` between `<DisciplineZigzag ... />` and `<ProjectProof ... />`:

```tsx
        <DisciplineZigzag
          eyebrow={dict.highlights.eyebrow}
          cta={dict.highlights.cta}
          expertiseHref={`/${lang}/expertise`}
          services={services}
        />
        <ImpactInitiatives
          eyebrow={dict.impactInitiatives.eyebrow}
          headline={dict.impactInitiatives.headline}
          lead={dict.impactInitiatives.lead}
          cta={dict.impactInitiatives.cta}
          plantScholarCard={dict.impactInitiatives.plantScholarCard}
          plantScholarCardLead={dict.impactInitiatives.plantScholarCardLead}
          yscCard={dict.impactInitiatives.yscCard}
          yscCardLead={dict.impactInitiatives.yscCardLead}
          programsCard={dict.impactInitiatives.programsCard}
          programsCardLead={dict.impactInitiatives.programsCardLead}
          csrCard={dict.impactInitiatives.csrCard}
          csrCardLead={dict.impactInitiatives.csrCardLead}
          lang={lang}
        />
        <ProjectProof
          eyebrow={dict.projects.eyebrow}
          headline={dict.projects.headline}
          lead={dict.projects.lead}
          cta={dict.projects.cta}
          clientLabel={dict.pages.projectSlug.clientLabel}
          lang={lang}
        />
```

- [ ] **Step 6: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en` and `/bn` home pages still prerender with the new section included.

- [ ] **Step 7: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en`, scroll to the "Our Impact Initiatives" section between the disciplines section and the projects section. Confirm eyebrow/headline/lead/CTA and the 4 cards render and link correctly. Repeat at `/bn`. Resize to 1440/768/375.

- [ ] **Step 8: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts components/impact/ImpactInitiatives.tsx "app/[lang]/page.tsx"
git commit -m "feat(impact): add Our Impact Initiatives homepage section"
```

---

### Task 11: Wire up the Impact nav item and clean up CSR references

**Files:**
- Modify: `app/[lang]/layout.tsx` (add Impact `NavItem`, remove old `csr` footer link)
- Modify: `lib/i18n/index.ts` (add `megaMenu.featured.impact`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Modify: `app/[lang]/page.tsx:52` (repoint `quickLinkHrefs` CSR entry)

**Interfaces:**
- Consumes: `dict.nav.impact` (Task 3), `dict.nav.plantScholar` (Task 5), `dict.nav.youthSustainabilityChallenge` (Task 6), `dict.nav.programsEngagement` (Task 4), `dict.nav.csrEsgPartnership` (Task 3), `dict.nav.mediaEvents` (Task 8).
- Produces: nothing new — final IA wiring.

- [ ] **Step 1: Add `megaMenu.featured.impact` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `megaMenu.featured`, after `career`, add:

```ts
      impact: { blurb: string; cta: string };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

Inside `megaMenu.featured`, after `career`, add:

```ts
      impact: {
        blurb: "Youth-led innovation, tree stewardship, and CSR programmes across Bangladesh.",
        cta: "Explore Impact",
      },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

Inside `megaMenu.featured`, after `career`, add:

```ts
      impact: {
        blurb: "বাংলাদেশ জুড়ে যুব-নেতৃত্বাধীন উদ্ভাবন, বৃক্ষ পরিচর্যা ও সিএসআর কর্মসূচি।",
        cta: "ইমপ্যাক্ট দেখুন",
      },
```

- [ ] **Step 4: Add the Impact `NavItem` and clean up the footer's CSR link in `app/[lang]/layout.tsx`**

Change the footer `navLinks` array from:

```tsx
  const navLinks = [
    { label: dict.nav.about, href: `/${lang}/about` },
    { label: dict.nav.expertise, href: `/${lang}/expertise` },
    { label: dict.nav.projects, href: `/${lang}/projects` },
    { label: dict.nav.resources, href: `/${lang}/resources` },
    { label: dict.nav.csr, href: `/${lang}/csr` },
    { label: dict.nav.contact, href: `/${lang}/contact` },
  ] as const;
```

to:

```tsx
  const navLinks = [
    { label: dict.nav.about, href: `/${lang}/about` },
    { label: dict.nav.expertise, href: `/${lang}/expertise` },
    { label: dict.nav.projects, href: `/${lang}/projects` },
    { label: dict.nav.impact, href: `/${lang}/impact` },
    { label: dict.nav.resources, href: `/${lang}/resources` },
    { label: dict.nav.contact, href: `/${lang}/contact` },
  ] as const;
```

Insert a new `NavItem` for Impact into the `navTree` array, between the `projects` entry and the `resources` entry:

```tsx
    {
      label: dict.nav.impact,
      href: `/${lang}/impact`,
      children: [
        { label: dict.nav.impact, href: `/${lang}/impact` },
        { label: dict.nav.plantScholar, href: `/${lang}/impact/plant-scholar` },
        { label: dict.nav.youthSustainabilityChallenge, href: `/${lang}/impact/youth-sustainability-challenge` },
        { label: dict.nav.programsEngagement, href: `/${lang}/impact/programs-engagement` },
        { label: dict.nav.csrEsgPartnership, href: `/${lang}/impact/csr-esg-partnership` },
        { label: dict.nav.mediaEvents, href: `/${lang}/impact/media-events` },
      ],
      featured: {
        blurb: dict.megaMenu.featured.impact.blurb,
        cta: dict.megaMenu.featured.impact.cta,
        image: "/assets/hero/conservation-coxs-bazar.jpg",
        imageAlt: "SRCL fieldwork at a conservation site, representative of SRCL's Impact programmes.",
      },
    },
```

placed so the resulting order is: `home, about, expertise, projects, impact, resources, career, contact`.

- [ ] **Step 5: Repoint the homepage's CSR quick link**

In `app/[lang]/page.tsx`, change:

```tsx
  const quickLinkHrefs = [`/${lang}/csr`, `/${lang}/g-card`, `/${lang}/resources`];
```

to:

```tsx
  const quickLinkHrefs = [`/${lang}/impact/csr-esg-partnership`, `/${lang}/g-card`, `/${lang}/resources`];
```

- [ ] **Step 6: Run `npm run build` to verify it compiles**

Run: `npm run build`
Expected: `✓ Compiled successfully`, no type errors, no leftover references to `dict.nav.csr` or `/csr` anywhere in the codebase.

- [ ] **Step 7: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en`. Open the header mega-menu, confirm "Impact" appears between "Projects" and "Resources", with 6 dropdown children, all resolving (no 404s). Confirm the footer lists "Impact" (not "CSR"). Confirm the homepage's "Quick Links" section's CSR entry now points to `/en/impact/csr-esg-partnership`. Repeat at `/bn`, and at 375px width for the mobile nav.

- [ ] **Step 8: Commit**

```bash
git add "app/[lang]/layout.tsx" "app/[lang]/page.tsx" lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts
git commit -m "feat(impact): wire up impact nav item and retire standalone CSR links"
```

---

### Task 12: Full verification pass

**Files:** none (verification only).

**Interfaces:** none.

- [ ] **Step 1: Full production build**

Run: `npm run build`
Expected: `✓ Compiled successfully`, zero TypeScript errors, and the route list includes (for both `en` and `bn`): `/impact`, `/impact/plant-scholar`, `/impact/youth-sustainability-challenge`, `/impact/youth-sustainability-challenge/2026`, `/impact/programs-engagement`, `/impact/csr-esg-partnership`, `/impact/csr-esg-partnership/disaster-relief`, `/impact/csr-esg-partnership/environmental-stewardship`, `/impact/csr-esg-partnership/community-education`, `/impact/media-events`. Confirm `/csr` no longer appears anywhere in the route list.

- [ ] **Step 2: Lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Full Playwright pass with the playwright-cli skill**

Start the dev server (`npm run dev`). For both `/en` and `/bn`, and at widths 1440, 768, and 375:
- Walk the full Impact flow: homepage → "Our Impact Initiatives" section → each of the 4 cards → `/impact` → each of the 4 overview cards → Plant Scholar → CSR & ESG Partnership (submit the partnership form) → Programs & Engagement (filter by 2–3 types) → Youth Sustainability Challenge hub → the 2026 year page → Media & Events.
- Confirm every "coming soon" box shows the placeholder message, never fabricated numbers or content.
- Check the browser console for errors on every page.
- Confirm the header mega-menu's Impact dropdown lists all 6 children and every link resolves.
- Confirm no page or link anywhere still references `/csr` or `dict.nav.csr`.

- [ ] **Step 4: Fix any issues found, then final commit**

If Steps 1–3 surface issues, fix them in the relevant file(s) and re-run the affected verification step before committing. If everything passes cleanly, this task needs no commit (no files changed).

---

## Execution Handoff

Two ways to execute this plan:

**1. Subagent-Driven (recommended)** — a fresh subagent per task, with review between tasks and fast iteration if something's off.

**2. Inline Execution** — execute tasks in this session in order, with checkpoints for review.
