# Career Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand the existing `/career` stub into the full front-end-only Career section: current openings with filters, job detail pages, an internship program page, a field-enumerator-pool page, a life-at-SRCL gallery, a 7-step recruitment process, a talent-pool page, and a career FAQ.

**Architecture:** Static-generated Next.js pages under `app/[lang]/career/`, reading from a new typed data file (`lib/careers.ts`) shaped to match the future Supabase schema. Three near-identical forms (job application, talent pool, enumerator pool) share one client component with stubbed submission. No backend, no database, no file upload actually happens in this phase.

**Tech Stack:** Next.js 16 (App Router, async `params`, static generation), React 19, Tailwind v4 (Canopy design tokens), Motion (`motion/react`) for reveals, lucide-react icons.

Spec: `docs/superpowers/specs/2026-07-01-career-section-design.md`

## Global Constraints

- Front-end only: no database, no auth, no real file upload, no admin dashboard (spec §2, §8 — deferred to a future phase).
- Job postings render from `lib/careers.ts`, shaped to mirror the future DB schema so swapping the data source later is a one-file change (spec §5).
- All three forms (job application, talent pool, enumerator pool) are fully built and validated, but submission is stubbed — no `mailto:` fallback, since these need a CV file attachment that `mailto:` can't carry (spec §2).
- Job detail route is `/career/vacancies/[slug]`, not the source doc's flat `/career/[slug]` — avoids colliding with sibling routes (spec §3).
- `/career` stays a lighter hub with link cards; it does NOT collapse into one long anchored-section page (spec §3, explicit brainstorming decision).
- Every new dictionary key needs entries in both `lib/i18n/en.ts` and `lib/i18n/bn.ts` — the `Dict` interface is shared and the build fails if either locale is missing a key.
- Job/program CONTENT (titles, descriptions, department names) lives in `lib/careers.ts` with locale-suffixed fields (`titleEn`/`titleBn`) or label maps, matching the existing `lib/csr.ts` pattern — NOT duplicated into the `Dict` interface. Only UI-chrome strings (labels, headings) go in the dictionary.
- `params` is async in every page component: `const { lang } = await params`.
- RSC-first: pages are Server Components. Only genuinely interactive pieces (`ApplicationForm`, `VacanciesFilter`) are `"use client"`.
- No test runner exists in this repo. Verification is `npm run build` (type-checks + prerenders every route) plus a manual pass with the `playwright-cli` skill per new/changed page — both `/en` and `/bn`, at 1440/768/375 widths, checking the console for errors.

---

### Task 1: Career data model

**Files:**
- Create: `lib/careers.ts`

**Interfaces:**
- Consumes: nothing (first task).
- Produces:
  - `export type JobDepartment` (9-value union)
  - `export type JobType` (`"Full-time" | "Part-time" | "Contract" | "Internship"`)
  - `export interface JobPosting { slug, titleEn, titleBn, department, jobType, location, deadline, experienceRequired, jobContextEn, jobContextBn, responsibilitiesEn, responsibilitiesBn, requiredQualificationsEn, requiredQualificationsBn, requiredSkillsEn, requiredSkillsBn, preferredSkillsEn, preferredSkillsBn, documentsRequiredEn, documentsRequiredBn }`
  - `export const JOB_DEPARTMENTS: readonly JobDepartment[]`
  - `export const JOB_DEPARTMENT_LABELS_BN: Record<JobDepartment, string>`
  - `export const JOB_TYPE_LABELS_BN: Record<JobType, string>`
  - `export const JOB_POSTINGS: readonly JobPosting[]` (3 sample postings)
  - `export function getJobPosting(slug: string): JobPosting | undefined`

- [ ] **Step 1: Write `lib/careers.ts`**

```ts
/**
 * SRCL career job postings. Static placeholder data for the front-end-only
 * phase (see docs/superpowers/specs/2026-07-01-career-section-design.md §8) —
 * shaped to match the future Supabase `job_postings` table, so swapping the
 * data source later is a one-file change, not a UI rewrite.
 * Pure data (RSC-safe), JSX-free.
 */

export type JobDepartment =
  | "Research"
  | "GIS & Remote Sensing"
  | "Environment"
  | "Engineering"
  | "Survey"
  | "Business Development"
  | "Admin & Finance"
  | "Internship"
  | "Field Enumerator";

export const JOB_DEPARTMENTS: readonly JobDepartment[] = [
  "Research",
  "GIS & Remote Sensing",
  "Environment",
  "Engineering",
  "Survey",
  "Business Development",
  "Admin & Finance",
  "Internship",
  "Field Enumerator",
];

export const JOB_DEPARTMENT_LABELS_BN: Record<JobDepartment, string> = {
  Research: "গবেষণা",
  "GIS & Remote Sensing": "জিআইএস ও রিমোট সেন্সিং",
  Environment: "পরিবেশ",
  Engineering: "প্রকৌশল",
  Survey: "জরিপ",
  "Business Development": "ব্যবসা উন্নয়ন",
  "Admin & Finance": "প্রশাসন ও অর্থ",
  Internship: "ইন্টার্নশিপ",
  "Field Enumerator": "মাঠ গণনাকারী",
};

export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";

export const JOB_TYPE_LABELS_BN: Record<JobType, string> = {
  "Full-time": "পূর্ণকালীন",
  "Part-time": "খণ্ডকালীন",
  Contract: "চুক্তিভিত্তিক",
  Internship: "ইন্টার্নশিপ",
};

export interface JobPosting {
  slug: string;
  titleEn: string;
  titleBn: string;
  department: JobDepartment;
  jobType: JobType;
  location: string;
  deadline: string; // ISO date
  experienceRequired: string;
  jobContextEn: string;
  jobContextBn: string;
  responsibilitiesEn: readonly string[];
  responsibilitiesBn: readonly string[];
  requiredQualificationsEn: readonly string[];
  requiredQualificationsBn: readonly string[];
  requiredSkillsEn: readonly string[];
  requiredSkillsBn: readonly string[];
  preferredSkillsEn: readonly string[];
  preferredSkillsBn: readonly string[];
  documentsRequiredEn: readonly string[];
  documentsRequiredBn: readonly string[];
}

export const JOB_POSTINGS: readonly JobPosting[] = [
  {
    slug: "gis-specialist",
    titleEn: "GIS Specialist",
    titleBn: "জিআইএস স্পেশালিস্ট",
    department: "GIS & Remote Sensing",
    jobType: "Full-time",
    location: "Dhaka",
    deadline: "2026-09-30",
    experienceRequired: "2+ years in GIS, remote sensing, or spatial analysis",
    jobContextEn:
      "SRCL is looking for a GIS Specialist to support mapping, spatial analysis, and remote-sensing work across our environmental and infrastructure projects.",
    jobContextBn:
      "SRCL আমাদের পরিবেশগত ও অবকাঠামো প্রকল্পে ম্যাপিং, স্থানিক বিশ্লেষণ ও রিমোট সেন্সিং কাজে সহায়তার জন্য একজন জিআইএস স্পেশালিস্ট খুঁজছে।",
    responsibilitiesEn: [
      "Prepare and maintain spatial datasets for ongoing field projects",
      "Produce maps and spatial analysis for reports and client deliverables",
      "Support field teams with GPS data collection and processing",
    ],
    responsibilitiesBn: [
      "চলমান মাঠ প্রকল্পের জন্য স্থানিক ডেটাসেট প্রস্তুত ও রক্ষণাবেক্ষণ",
      "প্রতিবেদন ও ক্লায়েন্ট ডেলিভারেবলের জন্য মানচিত্র ও স্থানিক বিশ্লেষণ তৈরি",
      "জিপিএস তথ্য সংগ্রহ ও প্রক্রিয়াকরণে মাঠ দলকে সহায়তা",
    ],
    requiredQualificationsEn: [
      "Bachelor's degree in Geography, GIS, Surveying, or a related field",
      "Working knowledge of QGIS or ArcGIS",
    ],
    requiredQualificationsBn: [
      "ভূগোল, জিআইএস, সার্ভেয়িং বা সংশ্লিষ্ট বিষয়ে স্নাতক ডিগ্রি",
      "QGIS বা ArcGIS-এ কার্যকরী দক্ষতা",
    ],
    requiredSkillsEn: ["QGIS / ArcGIS", "Remote sensing basics", "GPS field data collection"],
    requiredSkillsBn: ["QGIS / ArcGIS", "রিমোট সেন্সিং-এর প্রাথমিক জ্ঞান", "জিপিএস মাঠ তথ্য সংগ্রহ"],
    preferredSkillsEn: ["Python or R for spatial data processing", "Drone survey experience"],
    preferredSkillsBn: ["স্থানিক তথ্য প্রক্রিয়াকরণে Python বা R", "ড্রোন জরিপের অভিজ্ঞতা"],
    documentsRequiredEn: ["CV", "Cover letter", "Portfolio of GIS work (if available)"],
    documentsRequiredBn: ["সিভি", "কভার লেটার", "জিআইএস কাজের পোর্টফোলিও (যদি থাকে)"],
  },
  {
    slug: "research-associate",
    titleEn: "Research Associate",
    titleBn: "রিসার্চ অ্যাসোসিয়েট",
    department: "Research",
    jobType: "Full-time",
    location: "Dhaka",
    deadline: "2026-08-31",
    experienceRequired: "1+ years in research, EIA, or socio-economic studies",
    jobContextEn:
      "SRCL is hiring a Research Associate to support literature review, data analysis, and report writing for environmental and feasibility studies.",
    jobContextBn:
      "SRCL পরিবেশগত ও সম্ভাব্যতা সমীক্ষার জন্য সাহিত্য পর্যালোচনা, তথ্য বিশ্লেষণ ও প্রতিবেদন লেখায় সহায়তার জন্য একজন রিসার্চ অ্যাসোসিয়েট নিয়োগ করছে।",
    responsibilitiesEn: [
      "Conduct literature reviews and data analysis for EIA/IEE and feasibility studies",
      "Draft technical sections of reports",
      "Support field data collection when required",
    ],
    responsibilitiesBn: [
      "EIA/IEE ও সম্ভাব্যতা সমীক্ষার জন্য সাহিত্য পর্যালোচনা ও তথ্য বিশ্লেষণ",
      "প্রতিবেদনের কারিগরি অংশ খসড়া করা",
      "প্রয়োজনে মাঠ তথ্য সংগ্রহে সহায়তা",
    ],
    requiredQualificationsEn: [
      "Bachelor's or Master's in Environmental Science, Development Studies, or a related field",
    ],
    requiredQualificationsBn: [
      "পরিবেশ বিজ্ঞান, ডেভেলপমেন্ট স্টাডিজ বা সংশ্লিষ্ট বিষয়ে স্নাতক বা স্নাতকোত্তর ডিগ্রি",
    ],
    requiredSkillsEn: ["Report writing", "Data analysis (Excel/SPSS)", "Fieldwork"],
    requiredSkillsBn: ["প্রতিবেদন লেখা", "তথ্য বিশ্লেষণ (Excel/SPSS)", "মাঠ কাজ"],
    preferredSkillsEn: ["Exposure to donor-funded projects", "Statistical software experience"],
    preferredSkillsBn: ["দাতা-অর্থায়িত প্রকল্পে কাজের অভিজ্ঞতা", "পরিসংখ্যান সফটওয়্যারে অভিজ্ঞতা"],
    documentsRequiredEn: ["CV", "Cover letter", "Writing sample"],
    documentsRequiredBn: ["সিভি", "কভার লেটার", "লেখার নমুনা"],
  },
  {
    slug: "field-survey-officer",
    titleEn: "Field Survey Officer",
    titleBn: "ফিল্ড সার্ভে অফিসার",
    department: "Survey",
    jobType: "Contract",
    location: "Field-based / project-based",
    deadline: "2026-08-15",
    experienceRequired: "1+ years in field surveys or data collection",
    jobContextEn:
      "SRCL needs a Field Survey Officer to lead household and infrastructure surveys across project sites, supervising enumerators and ensuring data quality.",
    jobContextBn:
      "SRCL-এর প্রকল্প এলাকাজুড়ে খানা ও অবকাঠামো জরিপ পরিচালনা, গণনাকারীদের তত্ত্বাবধান ও তথ্যের মান নিশ্চিত করতে একজন ফিল্ড সার্ভে অফিসার প্রয়োজন।",
    responsibilitiesEn: [
      "Conduct household and infrastructure surveys",
      "Supervise field enumerators",
      "Ensure survey data quality and completeness",
    ],
    responsibilitiesBn: [
      "খানা ও অবকাঠামো জরিপ পরিচালনা",
      "মাঠ গণনাকারীদের তত্ত্বাবধান",
      "জরিপ তথ্যের মান ও সম্পূর্ণতা নিশ্চিত করা",
    ],
    requiredQualificationsEn: [
      "Bachelor's degree in any discipline",
      "Prior field survey experience preferred",
    ],
    requiredQualificationsBn: ["যেকোনো বিষয়ে স্নাতক ডিগ্রি", "পূর্ববর্তী মাঠ জরিপের অভিজ্ঞতা অগ্রাধিকারযোগ্য"],
    requiredSkillsEn: ["Survey tools (KoboToolbox/ODK)", "Communication", "Teamwork"],
    requiredSkillsBn: ["জরিপ টুল (KoboToolbox/ODK)", "যোগাযোগ", "দলগত কাজ"],
    preferredSkillsEn: ["GPS device use", "Prior enumerator management"],
    preferredSkillsBn: ["জিপিএস যন্ত্র ব্যবহার", "পূর্ববর্তী গণনাকারী ব্যবস্থাপনার অভিজ্ঞতা"],
    documentsRequiredEn: ["CV", "Cover letter"],
    documentsRequiredBn: ["সিভি", "কভার লেটার"],
  },
];

/** Look up a posting by slug for the job-details page. */
export function getJobPosting(slug: string): JobPosting | undefined {
  return JOB_POSTINGS.find((job) => job.slug === slug);
}
```

- [ ] **Step 2: Run `npm run build` to verify it compiles**

Run: `npm run build` (from `srcl-web/`)
Expected: `✓ Compiled successfully`. This file has no consumers yet, so it only needs to type-check — no new routes appear yet.

- [ ] **Step 3: Commit**

```bash
git add lib/careers.ts
git commit -m "feat(career): add job postings data model"
```

---

### Task 2: Career FAQ data

**Files:**
- Create: `lib/career-faq.ts`
- Create: `lib/career-faq-bn.ts`

**Interfaces:**
- Consumes: `FaqItem` type from `lib/faq.ts` (existing: `interface FaqItem { question: string; answer: string }`).
- Produces:
  - `lib/career-faq.ts`: `export const CAREER_FAQS: readonly FaqItem[]`
  - `lib/career-faq-bn.ts`: `export const CAREER_FAQS: readonly FaqItem[]`

- [ ] **Step 1: Write `lib/career-faq.ts`**

```ts
import type { FaqItem } from "./faq";

/**
 * Career-specific FAQ, kept separate from the global site FAQ dataset
 * (lib/faq.ts) so the two never mix on the wrong page.
 */
export const CAREER_FAQS: readonly FaqItem[] = [
  {
    question: "How can I apply?",
    answer: "Through the online form on this site, or by emailing your CV directly to our HR team.",
  },
  {
    question: "Can fresh graduates apply?",
    answer: "Yes, for internship and junior-level positions.",
  },
  {
    question: "Are field-based jobs available?",
    answer: "Yes, project-based field opportunities are regularly available, including enumerator and survey roles.",
  },
  {
    question: "Can I submit my CV without a specific vacancy being open?",
    answer: "Yes, through the Talent Pool section, which we keep on file for future openings.",
  },
  {
    question: "Does SRCL offer internships?",
    answer: "Yes, based on project need and availability, across GIS, environment, research, and field survey work.",
  },
];
```

- [ ] **Step 2: Write `lib/career-faq-bn.ts`**

```ts
import type { FaqItem } from "./faq";

export const CAREER_FAQS: readonly FaqItem[] = [
  {
    question: "আমি কীভাবে আবেদন করতে পারি?",
    answer: "এই ওয়েবসাইটের অনলাইন ফর্মের মাধ্যমে, অথবা সরাসরি আমাদের এইচআর টিমের কাছে সিভি ইমেইল করে।",
  },
  {
    question: "নতুন স্নাতকরা কি আবেদন করতে পারবেন?",
    answer: "হ্যাঁ, ইন্টার্নশিপ ও জুনিয়র পর্যায়ের পদের জন্য।",
  },
  {
    question: "মাঠ-ভিত্তিক চাকরি কি পাওয়া যায়?",
    answer: "হ্যাঁ, গণনাকারী ও জরিপ পদসহ প্রকল্প-ভিত্তিক মাঠ সুযোগ নিয়মিত পাওয়া যায়।",
  },
  {
    question: "কোনো নির্দিষ্ট শূন্যপদ ছাড়াই কি আমি সিভি জমা দিতে পারি?",
    answer: "হ্যাঁ, ট্যালেন্ট পুল বিভাগের মাধ্যমে, যা আমরা ভবিষ্যতের শূন্যপদের জন্য সংরক্ষণ করি।",
  },
  {
    question: "SRCL কি ইন্টার্নশিপ দেয়?",
    answer: "হ্যাঁ, প্রকল্পের প্রয়োজন ও প্রাপ্যতা অনুযায়ী, জিআইএস, পরিবেশ, গবেষণা ও মাঠ জরিপ কাজে।",
  },
];
```

- [ ] **Step 3: Run `npm run build` to verify it compiles**

Run: `npm run build`
Expected: `✓ Compiled successfully`. No consumers yet.

- [ ] **Step 4: Commit**

```bash
git add lib/career-faq.ts lib/career-faq-bn.ts
git commit -m "feat(career): add career FAQ data"
```

---

### Task 3: Shared application form component

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.applicationForm` to the `Dict` interface)
- Modify: `lib/i18n/en.ts` (add `pages.applicationForm` content)
- Modify: `lib/i18n/bn.ts` (add `pages.applicationForm` content)
- Create: `components/career/ApplicationForm.tsx`

**Interfaces:**
- Consumes: nothing besides React/lucide-react.
- Produces:
  - `export type ApplicationFormVariant = "job" | "talent-pool" | "enumerator-pool"`
  - `export interface ApplicationFormStrings { fullNameLabel, emailLabel, phoneLabel, areaOfInterestLabel, highestDegreeLabel, experienceLevelLabel, cvLabel, portfolioLabel, messageLabel, submitLabel, stubbedNotice, requiredError, emailError: string }`
  - `export function ApplicationForm({ variant, strings, jobTitle }: { variant: ApplicationFormVariant; strings: ApplicationFormStrings; jobTitle?: string }): JSX.Element`
  - `dict.pages.applicationForm` (matches `ApplicationFormStrings` shape) — consumed by Tasks 6, 8, 9.

- [ ] **Step 1: Add `pages.applicationForm` to the `Dict` interface**

In `lib/i18n/index.ts`, inside the `pages` block, after the `csr` entry (before `contact`), add:

```ts
    applicationForm: {
      fullNameLabel: string;
      emailLabel: string;
      phoneLabel: string;
      areaOfInterestLabel: string;
      highestDegreeLabel: string;
      experienceLevelLabel: string;
      cvLabel: string;
      portfolioLabel: string;
      messageLabel: string;
      submitLabel: string;
      stubbedNotice: string;
      requiredError: string;
      emailError: string;
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

Inside `pages`, after the `csr` block, add:

```ts
    applicationForm: {
      fullNameLabel: "Full Name",
      emailLabel: "Email",
      phoneLabel: "Phone",
      areaOfInterestLabel: "Area of Interest",
      highestDegreeLabel: "Highest Degree",
      experienceLevelLabel: "Experience Level",
      cvLabel: "Upload CV",
      portfolioLabel: "Portfolio / LinkedIn (optional)",
      messageLabel: "Message (optional)",
      submitLabel: "Submit Application",
      stubbedNotice:
        "Online applications aren't open yet. Please email your CV to info@srclgroup.com and we'll get back to you.",
      requiredError: "This field is required.",
      emailError: "Please enter a valid email.",
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

Inside `pages`, after the `csr` block, add:

```ts
    applicationForm: {
      fullNameLabel: "পূর্ণ নাম",
      emailLabel: "ইমেইল",
      phoneLabel: "ফোন",
      areaOfInterestLabel: "আগ্রহের ক্ষেত্র",
      highestDegreeLabel: "সর্বোচ্চ ডিগ্রি",
      experienceLevelLabel: "অভিজ্ঞতার স্তর",
      cvLabel: "সিভি আপলোড করুন",
      portfolioLabel: "পোর্টফোলিও / লিংকডইন (ঐচ্ছিক)",
      messageLabel: "বার্তা (ঐচ্ছিক)",
      submitLabel: "আবেদন জমা দিন",
      stubbedNotice:
        "অনলাইন আবেদন এখনো চালু হয়নি। অনুগ্রহ করে info@srclgroup.com-এ আপনার সিভি ইমেইল করুন, আমরা যোগাযোগ করব।",
      requiredError: "এই ঘরটি পূরণ করা আবশ্যক।",
      emailError: "একটি সঠিক ইমেইল ঠিকানা দিন।",
    },
```

- [ ] **Step 4: Write `components/career/ApplicationForm.tsx`**

```tsx
"use client";

import { useState, type FormEvent } from "react";
import { Upload } from "lucide-react";

export type ApplicationFormVariant = "job" | "talent-pool" | "enumerator-pool";

export interface ApplicationFormStrings {
  fullNameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  areaOfInterestLabel: string;
  highestDegreeLabel: string;
  experienceLevelLabel: string;
  cvLabel: string;
  portfolioLabel: string;
  messageLabel: string;
  submitLabel: string;
  stubbedNotice: string;
  requiredError: string;
  emailError: string;
}

interface Fields {
  fullName: string;
  email: string;
  phone: string;
  areaOfInterest: string;
  highestDegree: string;
  experienceLevel: string;
  portfolioUrl: string;
  message: string;
}

const EMPTY: Fields = {
  fullName: "",
  email: "",
  phone: "",
  areaOfInterest: "",
  highestDegree: "",
  experienceLevel: "",
  portfolioUrl: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ApplicationFormProps {
  variant: ApplicationFormVariant;
  strings: ApplicationFormStrings;
  /** Job title this application is for, shown as read-only context (variant "job" only). */
  jobTitle?: string;
}

/**
 * Shared form for job applications, the Talent Pool, and the Enumerator
 * Pool. Front-end-only phase: fully built and validated, but submission is
 * stubbed — no backend exists yet (see docs/superpowers/specs/
 * 2026-07-01-career-section-design.md §8). Doesn't use the mailto: pattern
 * like ContactForm, since these submissions need a CV file attachment,
 * which mailto: links can't carry.
 */
export function ApplicationForm({ variant, strings, jobTitle }: ApplicationFormProps) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [cvError, setCvError] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);

  const showAreaAndDegree = variant !== "job";

  function validate(f: Fields): Partial<Record<keyof Fields, string>> {
    const e: Partial<Record<keyof Fields, string>> = {};
    if (!f.fullName.trim()) e.fullName = strings.requiredError;
    if (!f.email.trim()) e.email = strings.requiredError;
    else if (!EMAIL_RE.test(f.email)) e.email = strings.emailError;
    if (!f.phone.trim()) e.phone = strings.requiredError;
    if (showAreaAndDegree) {
      if (!f.areaOfInterest.trim()) e.areaOfInterest = strings.requiredError;
      if (!f.highestDegree.trim()) e.highestDegree = strings.requiredError;
      if (!f.experienceLevel.trim()) e.experienceLevel = strings.requiredError;
    }
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(fields);
    setErrors(e);
    const missingCv = !cvFile;
    setCvError(missingCv ? strings.requiredError : undefined);
    if (Object.keys(e).length > 0 || missingCv) return;
    setSubmitted(true);
  }

  function set<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-8">
        <p className="font-body-lg text-on-surface text-pretty">{strings.stubbedNotice}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {jobTitle && (
        <p className="font-data-label text-on-surface-variant">{jobTitle}</p>
      )}
      <Field
        id={`${variant}-fullName`}
        label={strings.fullNameLabel}
        value={fields.fullName}
        onChange={(v) => set("fullName", v)}
        error={errors.fullName}
        required
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={`${variant}-email`}
          label={strings.emailLabel}
          type="email"
          value={fields.email}
          onChange={(v) => set("email", v)}
          error={errors.email}
          required
        />
        <Field
          id={`${variant}-phone`}
          label={strings.phoneLabel}
          type="tel"
          value={fields.phone}
          onChange={(v) => set("phone", v)}
          error={errors.phone}
          required
        />
      </div>
      {showAreaAndDegree && (
        <div className="grid gap-5 sm:grid-cols-3">
          <Field
            id={`${variant}-area`}
            label={strings.areaOfInterestLabel}
            value={fields.areaOfInterest}
            onChange={(v) => set("areaOfInterest", v)}
            error={errors.areaOfInterest}
            required
          />
          <Field
            id={`${variant}-degree`}
            label={strings.highestDegreeLabel}
            value={fields.highestDegree}
            onChange={(v) => set("highestDegree", v)}
            error={errors.highestDegree}
            required
          />
          <Field
            id={`${variant}-experience`}
            label={strings.experienceLevelLabel}
            value={fields.experienceLevel}
            onChange={(v) => set("experienceLevel", v)}
            error={errors.experienceLevel}
            required
          />
        </div>
      )}
      <div>
        <label htmlFor={`${variant}-cv`} className="font-data-label text-on-surface">
          {strings.cvLabel} <span className="text-error">*</span>
        </label>
        <label
          htmlFor={`${variant}-cv`}
          className="mt-2 flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-outline-variant/70 bg-surface-container-lowest px-4 py-3 font-body-md text-on-surface-variant hover:border-primary"
        >
          <Upload className="size-5 shrink-0" aria-hidden />
          {cvFile ? cvFile.name : strings.cvLabel}
        </label>
        <input
          id={`${variant}-cv`}
          type="file"
          accept=".pdf,.doc,.docx"
          className="sr-only"
          onChange={(e) => setCvFile(e.target.files?.[0] ?? null)}
        />
        {cvError && <p className="font-body-sm text-error mt-1.5">{cvError}</p>}
      </div>
      <Field
        id={`${variant}-portfolio`}
        label={strings.portfolioLabel}
        value={fields.portfolioUrl}
        onChange={(v) => set("portfolioUrl", v)}
      />
      <div>
        <label htmlFor={`${variant}-message`} className="font-data-label text-on-surface">
          {strings.messageLabel}
        </label>
        <textarea
          id={`${variant}-message`}
          rows={4}
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          className="mt-2 w-full rounded-md border border-outline-variant/70 bg-surface-container-lowest px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/60 focus-visible:border-primary"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-canopy-gradient px-7 py-3.5 font-label-caps text-on-primary transition-transform duration-300 hover:-translate-y-0.5"
      >
        {strings.submitLabel}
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
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 w-full rounded-md border border-outline-variant/70 bg-surface-container-lowest px-4 py-3 font-body-md text-on-surface placeholder:text-on-surface-variant/60 focus-visible:border-primary"
      />
      {error && (
        <p id={`${id}-error`} className="font-body-sm text-error mt-1.5">
          {error}
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 5: Run `npm run build` to verify it compiles**

Run: `npm run build`
Expected: `✓ Compiled successfully`, no type errors. `ApplicationForm` has no page consumer yet, so no new route appears.

- [ ] **Step 6: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts components/career/ApplicationForm.tsx
git commit -m "feat(career): add shared stubbed application form"
```

---

### Task 4: Expand How to Apply into the 7-step Recruitment Process

**Files:**
- Modify: `lib/i18n/index.ts:207-213` (widen `howToApply.steps` type)
- Modify: `lib/i18n/en.ts:249-259` (expand to 7 steps)
- Modify: `lib/i18n/bn.ts:248-258` (expand to 7 steps)
- Modify: `app/[lang]/career/how-to-apply/page.tsx`

**Interfaces:**
- Consumes: existing `dict.pages.howToApply` block.
- Produces: `dict.pages.howToApply.steps: readonly string[]` (widened from a 3-tuple; length is now 7). No new exports.

- [ ] **Step 1: Widen the `steps` type in `lib/i18n/index.ts`**

Change:

```ts
    howToApply: {
      eyebrow: string;
      title: string;
      lead: string;
      steps: readonly [string, string, string];
      cta: string;
    };
```

to:

```ts
    howToApply: {
      eyebrow: string;
      title: string;
      lead: string;
      steps: readonly string[];
      cta: string;
    };
```

- [ ] **Step 2: Expand the English steps in `lib/i18n/en.ts`**

Replace the `howToApply.steps` array (3 items) with:

```ts
      steps: [
        "Application Submission: send your CV and a short cover note to info@srclgroup.com, with the role title in the subject line.",
        "CV Screening: our HR team reviews every application against the role's requirements.",
        "Shortlisting: candidates who best match the role are shortlisted and contacted.",
        "Written / Technical Assessment: shortlisted candidates may be asked to complete a short written or technical task relevant to the role.",
        "Interview: shortlisted candidates are invited for an interview, in person at our Dhaka office or online.",
        "Final Selection: the hiring team selects the successful candidate.",
        "Appointment: an offer is made and onboarding is arranged.",
      ],
```

- [ ] **Step 3: Expand the Bangla steps in `lib/i18n/bn.ts`**

Replace the `howToApply.steps` array (3 items) with:

```ts
      steps: [
        "আবেদন জমাদান: আপনার সিভি ও একটি সংক্ষিপ্ত কভার নোট info@srclgroup.com ঠিকানায় ইমেইল করুন, বিষয়ে পদের নাম উল্লেখ করুন।",
        "সিভি যাচাই: আমাদের এইচআর দল পদের প্রয়োজনীয়তা অনুযায়ী প্রতিটি আবেদন যাচাই করে।",
        "বাছাই: পদের সাথে সবচেয়ে উপযুক্ত প্রার্থীদের বাছাই করে যোগাযোগ করা হয়।",
        "লিখিত / কারিগরি মূল্যায়ন: বাছাইকৃত প্রার্থীদের পদের সাথে সম্পর্কিত একটি সংক্ষিপ্ত লিখিত বা কারিগরি কাজ করতে বলা হতে পারে।",
        "সাক্ষাৎকার: বাছাইকৃত প্রার্থীদের সাক্ষাৎকারে আমন্ত্রণ জানানো হয়, ঢাকা অফিসে সশরীরে অথবা অনলাইনে।",
        "চূড়ান্ত নির্বাচন: নিয়োগ দল সফল প্রার্থী নির্বাচন করে।",
        "নিয়োগ: প্রস্তাব দেওয়া হয় এবং কর্মে যোগদানের ব্যবস্থা করা হয়।",
      ],
```

- [ ] **Step 4: Extend the Bangla numeral list in the page**

In `app/[lang]/career/how-to-apply/page.tsx`, change:

```tsx
                  {lang === "bn" ? ["১", "২", "৩"][i] : i + 1}
```

to:

```tsx
                  {lang === "bn" ? ["১", "২", "৩", "৪", "৫", "৬", "৭"][i] : i + 1}
```

- [ ] **Step 5: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/career/how-to-apply` and `/bn/career/how-to-apply` still prerender, no type errors.

- [ ] **Step 6: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/career/how-to-apply` (run `npm run dev` first if not already running). Confirm 7 numbered steps render. Repeat at `/bn/career/how-to-apply` and confirm Bangla numerals ১–৭ render in order. Check the browser console for errors.

- [ ] **Step 7: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/career/how-to-apply/page.tsx"
git commit -m "feat(career): expand How to Apply into the 7-step recruitment process"
```

---

### Task 5: Current Openings — filters and job cards

**Files:**
- Modify: `lib/i18n/index.ts:201-206` (add fields to `pages.vacancies`)
- Modify: `lib/i18n/en.ts:243-248`
- Modify: `lib/i18n/bn.ts:242-247`
- Create: `components/career/VacanciesFilter.tsx`
- Modify: `app/[lang]/career/vacancies/page.tsx`

**Interfaces:**
- Consumes: `JOB_POSTINGS`, `JOB_DEPARTMENTS`, `JOB_DEPARTMENT_LABELS_BN`, `JOB_TYPE_LABELS_BN`, `JobPosting`, `JobDepartment` from `lib/careers.ts` (Task 1); `Locale` from `lib/i18n`.
- Produces:
  - `dict.pages.vacancies` gains `filterAllLabel`, `viewDetails`, `jobTypeLabel`, `locationLabel`, `deadlineLabel: string`
  - `export function VacanciesFilter({ postings, lang, strings }: VacanciesFilterProps): JSX.Element` with `interface VacanciesFilterProps { postings: readonly JobPosting[]; lang: Locale; strings: { filterAllLabel: string; viewDetails: string; jobTypeLabel: string; locationLabel: string; deadlineLabel: string } }`

- [ ] **Step 1: Extend `pages.vacancies` in `lib/i18n/index.ts`**

Change:

```ts
    vacancies: {
      eyebrow: string;
      title: string;
      lead: string;
      empty: string;
    };
```

to:

```ts
    vacancies: {
      eyebrow: string;
      title: string;
      lead: string;
      empty: string;
      filterAllLabel: string;
      viewDetails: string;
      jobTypeLabel: string;
      locationLabel: string;
      deadlineLabel: string;
    };
```

- [ ] **Step 2: Extend English content in `lib/i18n/en.ts`**

Add to the `vacancies` block (after `empty`):

```ts
      filterAllLabel: "All",
      viewDetails: "View Details",
      jobTypeLabel: "Job Type",
      locationLabel: "Location",
      deadlineLabel: "Deadline",
```

- [ ] **Step 3: Extend Bangla content in `lib/i18n/bn.ts`**

Add to the `vacancies` block (after `empty`):

```ts
      filterAllLabel: "সব",
      viewDetails: "বিস্তারিত দেখুন",
      jobTypeLabel: "চাকরির ধরন",
      locationLabel: "অবস্থান",
      deadlineLabel: "শেষ তারিখ",
```

- [ ] **Step 4: Write `components/career/VacanciesFilter.tsx`**

```tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  JOB_DEPARTMENTS,
  JOB_DEPARTMENT_LABELS_BN,
  JOB_TYPE_LABELS_BN,
  type JobDepartment,
  type JobPosting,
} from "@/lib/careers";
import type { Locale } from "@/lib/i18n";

interface VacanciesFilterStrings {
  filterAllLabel: string;
  viewDetails: string;
  jobTypeLabel: string;
  locationLabel: string;
  deadlineLabel: string;
}

interface VacanciesFilterProps {
  postings: readonly JobPosting[];
  lang: Locale;
  strings: VacanciesFilterStrings;
}

type FilterValue = "All" | JobDepartment;

export function VacanciesFilter({ postings, lang, strings }: VacanciesFilterProps) {
  const [active, setActive] = useState<FilterValue>("All");
  const isBn = lang === "bn";

  const filtered = useMemo(
    () => (active === "All" ? postings : postings.filter((job) => job.department === active)),
    [postings, active],
  );

  const filters: readonly FilterValue[] = ["All", ...JOB_DEPARTMENTS];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={strings.filterAllLabel}>
        {filters.map((f) => {
          const label = f === "All" ? strings.filterAllLabel : isBn ? JOB_DEPARTMENT_LABELS_BN[f] : f;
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

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((job) => (
          <Link
            key={job.slug}
            href={`/${lang}/career/vacancies/${job.slug}`}
            className="group flex flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-6 transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
          >
            <span className="font-label-caps text-secondary">
              {isBn ? JOB_DEPARTMENT_LABELS_BN[job.department] : job.department}
            </span>
            <h3 className="font-title-lg text-on-surface mt-2 group-hover:text-primary transition-colors">
              {isBn ? job.titleBn : job.titleEn}
            </h3>
            <dl className="mt-4 space-y-1.5 font-body-sm text-on-surface-variant">
              <div className="flex justify-between gap-4">
                <dt>{strings.jobTypeLabel}</dt>
                <dd>{isBn ? JOB_TYPE_LABELS_BN[job.jobType] : job.jobType}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>{strings.locationLabel}</dt>
                <dd>{job.location}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>{strings.deadlineLabel}</dt>
                <dd>{job.deadline}</dd>
              </div>
            </dl>
            <span className="mt-5 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
              {strings.viewDetails}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Rewrite `app/[lang]/career/vacancies/page.tsx`**

```tsx
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { VacanciesFilter } from "@/components/career/VacanciesFilter";
import { pageMeta } from "@/lib/seo";
import { JOB_POSTINGS } from "@/lib/careers";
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
    title: "Vacancies",
    description: "Open positions across SRCL's research, engineering, and field teams.",
    path: `/${lang}/career/vacancies`,
  });
}

export default async function VacanciesPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.vacancies;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.vacancies },
        ]}
      />

      <section className="py-section">
        <Container>
          {JOB_POSTINGS.length > 0 ? (
            <VacanciesFilter
              postings={JOB_POSTINGS}
              lang={lang}
              strings={{
                filterAllLabel: p.filterAllLabel,
                viewDetails: p.viewDetails,
                jobTypeLabel: p.jobTypeLabel,
                locationLabel: p.locationLabel,
                deadlineLabel: p.deadlineLabel,
              }}
            />
          ) : (
            <div className="flex max-w-2xl flex-col items-start gap-4 rounded-xl border border-dashed border-outline-variant/70 bg-surface-container-lowest p-8 md:p-10">
              <p className="font-body-lg text-on-surface-variant text-pretty">{p.empty}</p>
              <a
                href="mailto:info@srclgroup.com"
                className="inline-flex items-center gap-2 bg-canopy-gradient px-5 py-2.5 font-label-caps text-on-primary transition-transform duration-300 hover:-translate-y-0.5"
              >
                info@srclgroup.com
              </a>
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
```

- [ ] **Step 6: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/career/vacancies` and `/bn/career/vacancies` prerender, no type errors.

- [ ] **Step 7: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/career/vacancies`. Confirm the filter bar renders with "All" plus 9 departments, clicking a department filters the 3 sample jobs correctly (e.g. clicking "Survey" shows only "Field Survey Officer"), and each card links to `/en/career/vacancies/<slug>`. Repeat at `/bn/career/vacancies`, confirming department labels and job titles render in Bangla. Check the console for errors. Resize to 1440/768/375.

- [ ] **Step 8: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts components/career/VacanciesFilter.tsx "app/[lang]/career/vacancies/page.tsx"
git commit -m "feat(career): add filterable current openings list"
```

---

### Task 6: Job Details page

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.jobDetails`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `app/[lang]/career/vacancies/[slug]/page.tsx`

**Interfaces:**
- Consumes: `getJobPosting`, `JOB_POSTINGS`, `JOB_DEPARTMENT_LABELS_BN`, `JOB_TYPE_LABELS_BN` from `lib/careers.ts` (Task 1); `ApplicationForm`, `ApplicationFormStrings` from `components/career/ApplicationForm.tsx` (Task 3); `dict.pages.applicationForm` (Task 3).
- Produces: `dict.pages.jobDetails` block. No new exports besides the page itself.

- [ ] **Step 1: Add `pages.jobDetails` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `pages`, after `vacancies`, add:

```ts
    jobDetails: {
      departmentLabel: string;
      locationLabel: string;
      jobTypeLabel: string;
      deadlineLabel: string;
      experienceLabel: string;
      responsibilitiesHeading: string;
      qualificationsHeading: string;
      requiredSkillsHeading: string;
      preferredSkillsHeading: string;
      documentsHeading: string;
      applyHeading: string;
      backToVacancies: string;
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

Inside `pages`, after `vacancies`, add:

```ts
    jobDetails: {
      departmentLabel: "Department",
      locationLabel: "Location",
      jobTypeLabel: "Job Type",
      deadlineLabel: "Application Deadline",
      experienceLabel: "Experience",
      responsibilitiesHeading: "Responsibilities",
      qualificationsHeading: "Required Qualifications",
      requiredSkillsHeading: "Required Skills",
      preferredSkillsHeading: "Preferred Skills",
      documentsHeading: "Documents Required",
      applyHeading: "Apply for this role",
      backToVacancies: "Back to Vacancies",
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

Inside `pages`, after `vacancies`, add:

```ts
    jobDetails: {
      departmentLabel: "বিভাগ",
      locationLabel: "অবস্থান",
      jobTypeLabel: "চাকরির ধরন",
      deadlineLabel: "আবেদনের শেষ তারিখ",
      experienceLabel: "অভিজ্ঞতা",
      responsibilitiesHeading: "দায়িত্ব",
      qualificationsHeading: "প্রয়োজনীয় যোগ্যতা",
      requiredSkillsHeading: "প্রয়োজনীয় দক্ষতা",
      preferredSkillsHeading: "পছন্দনীয় দক্ষতা",
      documentsHeading: "প্রয়োজনীয় কাগজপত্র",
      applyHeading: "এই পদের জন্য আবেদন করুন",
      backToVacancies: "শূন্যপদে ফিরে যান",
    },
```

- [ ] **Step 4: Write `app/[lang]/career/vacancies/[slug]/page.tsx`**

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ApplicationForm } from "@/components/career/ApplicationForm";
import { pageMeta } from "@/lib/seo";
import { getJobPosting, JOB_POSTINGS, JOB_DEPARTMENT_LABELS_BN, JOB_TYPE_LABELS_BN } from "@/lib/careers";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";

interface Params {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => JOB_POSTINGS.map((job) => ({ lang, slug: job.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};

  const job = getJobPosting(slug);
  if (!job) return {};

  const title = lang === "bn" ? job.titleBn : job.titleEn;
  const description = lang === "bn" ? job.jobContextBn : job.jobContextEn;

  return pageMeta({
    title,
    description,
    path: `/${lang}/career/vacancies/${job.slug}`,
  });
}

export default async function JobDetailsPage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const job = getJobPosting(slug);
  if (!job) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.jobDetails;
  const isBn = lang === "bn";

  const title = isBn ? job.titleBn : job.titleEn;
  const jobContext = isBn ? job.jobContextBn : job.jobContextEn;
  const responsibilities = isBn ? job.responsibilitiesBn : job.responsibilitiesEn;
  const qualifications = isBn ? job.requiredQualificationsBn : job.requiredQualificationsEn;
  const requiredSkills = isBn ? job.requiredSkillsBn : job.requiredSkillsEn;
  const preferredSkills = isBn ? job.preferredSkillsBn : job.preferredSkillsEn;
  const documents = isBn ? job.documentsRequiredBn : job.documentsRequiredEn;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={isBn ? JOB_DEPARTMENT_LABELS_BN[job.department] : job.department}
        title={title}
        lead={jobContext}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.vacancies, href: `/${lang}/career/vacancies` },
          { label: title },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="max-w-2xl space-y-10">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-6 font-body-sm sm:grid-cols-4">
                <div>
                  <dt className="text-on-surface-variant">{p.departmentLabel}</dt>
                  <dd className="mt-1 text-on-surface">
                    {isBn ? JOB_DEPARTMENT_LABELS_BN[job.department] : job.department}
                  </dd>
                </div>
                <div>
                  <dt className="text-on-surface-variant">{p.jobTypeLabel}</dt>
                  <dd className="mt-1 text-on-surface">
                    {isBn ? JOB_TYPE_LABELS_BN[job.jobType] : job.jobType}
                  </dd>
                </div>
                <div>
                  <dt className="text-on-surface-variant">{p.locationLabel}</dt>
                  <dd className="mt-1 text-on-surface">{job.location}</dd>
                </div>
                <div>
                  <dt className="text-on-surface-variant">{p.deadlineLabel}</dt>
                  <dd className="mt-1 text-on-surface">{job.deadline}</dd>
                </div>
              </dl>

              <div>
                <h2 className="font-headline-md text-on-surface">{p.responsibilitiesHeading}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body-md text-on-surface-variant">
                  {responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-headline-md text-on-surface">{p.qualificationsHeading}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body-md text-on-surface-variant">
                  {qualifications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-3 font-body-sm text-on-surface-variant">
                  {p.experienceLabel}: {job.experienceRequired}
                </p>
              </div>

              <div>
                <h2 className="font-headline-md text-on-surface">{p.requiredSkillsHeading}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body-md text-on-surface-variant">
                  {requiredSkills.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-headline-md text-on-surface">{p.preferredSkillsHeading}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body-md text-on-surface-variant">
                  {preferredSkills.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-headline-md text-on-surface">{p.documentsHeading}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body-md text-on-surface-variant">
                  {documents.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                <Link
                  href={`/${lang}/career/vacancies`}
                  className="inline-flex items-center gap-2 text-primary hover:text-primary-container transition-colors"
                >
                  <ChevronLeft className="size-4" aria-hidden />
                  <span className="font-label-caps text-sm">{p.backToVacancies}</span>
                </Link>
              </div>
            </div>

            <aside>
              <h2 className="font-headline-md text-on-surface mb-6">{p.applyHeading}</h2>
              <ApplicationForm variant="job" jobTitle={title} strings={dict.pages.applicationForm} />
            </aside>
          </div>
        </Container>
      </section>
    </main>
  );
}
```

- [ ] **Step 5: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, and the prerendered route list includes `/en/career/vacancies/gis-specialist`, `/en/career/vacancies/research-associate`, `/en/career/vacancies/field-survey-officer`, and the same 3 under `/bn/career/vacancies/...`.

- [ ] **Step 6: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/career/vacancies/gis-specialist`. Confirm the department/type/location/deadline grid, responsibilities/qualifications/skills/documents lists, and the application form (with Area of Interest/Highest Degree/Experience Level fields since variant is `"job"` — verify these do NOT appear, since `showAreaAndDegree` is false for the job variant) all render. Try submitting the form with no CV attached — confirm the CV error appears and the form does not show the stubbed-success message. Attach a CV, fill required fields, submit — confirm the stubbed notice replaces the form. Repeat at `/bn/career/vacancies/gis-specialist`.

- [ ] **Step 7: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/career/vacancies/[slug]/page.tsx"
git commit -m "feat(career): add job details page"
```

---

### Task 7: Internship & Young Professionals page

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.internship`, `nav.internship`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `app/[lang]/career/internship/page.tsx`

**Interfaces:**
- Consumes: nothing new besides standard page patterns.
- Produces: `dict.nav.internship: string`, `dict.pages.internship: { eyebrow, title, lead: string; areas: readonly { area: string; work: string }[] }` — consumed by Task 11 (hub cards) and Task 12 (nav).

- [ ] **Step 1: Add `nav.internship` and `pages.internship` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `nav`, after `howToApply`, add:

```ts
    internship: string;
```

Inside `pages`, after `jobDetails`, add:

```ts
    internship: {
      eyebrow: string;
      title: string;
      lead: string;
      areas: readonly { area: string; work: string }[];
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

In `nav`, after `howToApply: "How to Apply",`, add:

```ts
    internship: "Internship",
```

In `pages`, after `jobDetails`, add:

```ts
    internship: {
      eyebrow: "For students & graduates",
      title: "Internship & Young Professionals Program.",
      lead: "A structured entry point for students and fresh graduates to work alongside SRCL's specialists on real projects.",
      areas: [
        { area: "GIS & Remote Sensing", work: "Mapping, spatial analysis, data preparation" },
        { area: "Environmental Studies", work: "EIA, baseline survey, report support" },
        { area: "Research & Documentation", work: "Literature review, data entry, report formatting" },
        { area: "Field Survey", work: "Data collection, questionnaire survey" },
        { area: "Business Development", work: "Proposal support, project profile preparation" },
        { area: "Communication", work: "Website content, social media, event documentation" },
      ],
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

In `nav`, after `howToApply: "আবেদনের নিয়ম",`, add:

```ts
    internship: "ইন্টার্নশিপ",
```

In `pages`, after `jobDetails`, add:

```ts
    internship: {
      eyebrow: "শিক্ষার্থী ও স্নাতকদের জন্য",
      title: "ইন্টার্নশিপ ও তরুণ পেশাদার কর্মসূচি।",
      lead: "শিক্ষার্থী ও নতুন স্নাতকদের জন্য SRCL-এর বিশেষজ্ঞদের সাথে বাস্তব প্রকল্পে কাজ করার একটি কাঠামোবদ্ধ সুযোগ।",
      areas: [
        { area: "জিআইএস ও রিমোট সেন্সিং", work: "ম্যাপিং, স্থানিক বিশ্লেষণ, তথ্য প্রস্তুতি" },
        { area: "পরিবেশগত গবেষণা", work: "EIA, বেসলাইন জরিপ, প্রতিবেদন সহায়তা" },
        { area: "গবেষণা ও ডকুমেন্টেশন", work: "সাহিত্য পর্যালোচনা, তথ্য এন্ট্রি, প্রতিবেদন গঠন" },
        { area: "মাঠ জরিপ", work: "তথ্য সংগ্রহ, প্রশ্নপত্র জরিপ" },
        { area: "ব্যবসা উন্নয়ন", work: "প্রস্তাব সহায়তা, প্রকল্প প্রোফাইল প্রস্তুতি" },
        { area: "যোগাযোগ", work: "ওয়েবসাইট কনটেন্ট, সোশ্যাল মিডিয়া, ইভেন্ট ডকুমেন্টেশন" },
      ],
    },
```

- [ ] **Step 4: Write `app/[lang]/career/internship/page.tsx`**

```tsx
import type { Metadata } from "next";
import { GraduationCap, Map, Leaf, FileText, ClipboardCheck, Building2, Megaphone, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const AREA_ICONS: readonly LucideIcon[] = [Map, Leaf, FileText, ClipboardCheck, Building2, Megaphone];

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    title: "Internship & Young Professionals Program",
    description: "A structured entry point for students and fresh graduates at SRCL.",
    path: `/${lang}/career/internship`,
  });
}

export default async function InternshipPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.internship;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.internship },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.areas.map((item, i) => {
              const Icon = AREA_ICONS[i] ?? GraduationCap;
              return (
                <Reveal key={item.area} as="article" delay={i * 0.05}>
                  <div className="flex h-full flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-7">
                    <span className="grid size-11 place-items-center rounded-lg bg-canopy-gradient text-on-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="font-title-lg text-on-surface mt-5">{item.area}</h3>
                    <p className="font-body-md text-on-surface-variant mt-2 text-pretty">{item.work}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </main>
  );
}
```

- [ ] **Step 5: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/career/internship` and `/bn/career/internship` prerender.

- [ ] **Step 6: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/career/internship`. Confirm 6 area cards render with icons, titles, and work descriptions. Repeat at `/bn/career/internship`, confirming Bangla content. Check console for errors.

- [ ] **Step 7: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/career/internship/page.tsx"
git commit -m "feat(career): add internship and young professionals page"
```

---

### Task 8: Field Survey & Enumerator Pool page

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.enumeratorPool`, `nav.enumeratorPool`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `app/[lang]/career/enumerator-pool/page.tsx`

**Interfaces:**
- Consumes: `ApplicationForm` (Task 3), `dict.pages.applicationForm` (Task 3).
- Produces: `dict.nav.enumeratorPool: string`, `dict.pages.enumeratorPool: { eyebrow, title, lead, ctaHeading: string; roles: readonly string[] }` — consumed by Task 11, Task 12.

- [ ] **Step 1: Add `nav.enumeratorPool` and `pages.enumeratorPool` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `nav`, after `internship`, add:

```ts
    enumeratorPool: string;
```

Inside `pages`, after `internship`, add:

```ts
    enumeratorPool: {
      eyebrow: string;
      title: string;
      lead: string;
      roles: readonly string[];
      ctaHeading: string;
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

In `nav`, after `internship: "Internship",`, add:

```ts
    enumeratorPool: "Enumerator Pool",
```

In `pages`, after `internship`, add:

```ts
    enumeratorPool: {
      eyebrow: "Field resources",
      title: "Field Survey & Enumerator Pool.",
      lead: "SRCL works on feasibility studies, surveys, EIAs, and socio-economic assessments across Bangladesh. We maintain a pool of project-based field resources for these assignments.",
      roles: [
        "Field Enumerator",
        "Survey Assistant",
        "Data Collector",
        "Traffic Surveyor",
        "Environmental Survey Assistant",
        "Socio-economic Survey Assistant",
        "Local Field Coordinator",
      ],
      ctaHeading: "Join Our Enumerator Pool",
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

In `nav`, after `internship: "ইন্টার্নশিপ",`, add:

```ts
    enumeratorPool: "গণনাকারী পুল",
```

In `pages`, after `internship`, add:

```ts
    enumeratorPool: {
      eyebrow: "মাঠ সম্পদ",
      title: "মাঠ জরিপ ও গণনাকারী পুল।",
      lead: "SRCL বাংলাদেশ জুড়ে সম্ভাব্যতা সমীক্ষা, জরিপ, EIA ও আর্থ-সামাজিক মূল্যায়নে কাজ করে। এসব কাজের জন্য আমরা প্রকল্প-ভিত্তিক মাঠ সম্পদের একটি পুল রক্ষণাবেক্ষণ করি।",
      roles: [
        "ফিল্ড এনুমারেটর",
        "সার্ভে অ্যাসিস্ট্যান্ট",
        "ডেটা কালেক্টর",
        "ট্রাফিক সার্ভেয়ার",
        "এনভায়রনমেন্টাল সার্ভে অ্যাসিস্ট্যান্ট",
        "সোশ্যো-ইকোনমিক সার্ভে অ্যাসিস্ট্যান্ট",
        "লোকাল ফিল্ড কোঅর্ডিনেটর",
      ],
      ctaHeading: "আমাদের গণনাকারী পুলে যোগ দিন",
    },
```

- [ ] **Step 4: Write `app/[lang]/career/enumerator-pool/page.tsx`**

```tsx
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ApplicationForm } from "@/components/career/ApplicationForm";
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
    title: "Field Survey & Enumerator Pool",
    description: "Join SRCL's pool of project-based field survey and data collection resources.",
    path: `/${lang}/career/enumerator-pool`,
  });
}

export default async function EnumeratorPoolPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.enumeratorPool;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.enumeratorPool },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <ul className="space-y-3">
              {p.roles.map((role) => (
                <li key={role} className="flex items-center gap-3 font-body-lg text-on-surface">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" aria-hidden />
                  {role}
                </li>
              ))}
            </ul>

            <div>
              <h2 className="font-headline-md text-on-surface mb-6">{p.ctaHeading}</h2>
              <ApplicationForm variant="enumerator-pool" strings={dict.pages.applicationForm} />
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
Expected: `✓ Compiled successfully`, `/en/career/enumerator-pool` and `/bn/career/enumerator-pool` prerender.

- [ ] **Step 6: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/career/enumerator-pool`. Confirm the 7 roles list and the application form render (with Area of Interest/Highest Degree/Experience Level fields visible, since variant is `"enumerator-pool"`, not `"job"`). Repeat at `/bn/career/enumerator-pool`.

- [ ] **Step 7: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/career/enumerator-pool/page.tsx"
git commit -m "feat(career): add field survey and enumerator pool page"
```

---

### Task 9: Talent Pool page

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.talentPool`, `nav.talentPool`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `app/[lang]/career/talent-pool/page.tsx`

**Interfaces:**
- Consumes: `ApplicationForm` (Task 3), `dict.pages.applicationForm` (Task 3).
- Produces: `dict.nav.talentPool: string`, `dict.pages.talentPool: { eyebrow, title, lead: string }` — consumed by Task 11, Task 12.

- [ ] **Step 1: Add `nav.talentPool` and `pages.talentPool` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `nav`, after `enumeratorPool`, add:

```ts
    talentPool: string;
```

Inside `pages`, after `enumeratorPool`, add:

```ts
    talentPool: {
      eyebrow: string;
      title: string;
      lead: string;
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

In `nav`, after `enumeratorPool: "Enumerator Pool",`, add:

```ts
    talentPool: "Talent Pool",
```

In `pages`, after `enumeratorPool`, add:

```ts
    talentPool: {
      eyebrow: "No vacancy? Apply anyway",
      title: "Submit your CV to our Talent Pool.",
      lead: "Even when no specific vacancy is open, we welcome speculative applications. Join our Talent Pool so we can reach you for future roles, internships, and field assignments.",
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

In `nav`, after `enumeratorPool: "গণনাকারী পুল",`, add:

```ts
    talentPool: "ট্যালেন্ট পুল",
```

In `pages`, after `enumeratorPool`, add:

```ts
    talentPool: {
      eyebrow: "কোনো শূন্যপদ নেই? তবুও আবেদন করুন",
      title: "আমাদের ট্যালেন্ট পুলে আপনার সিভি জমা দিন।",
      lead: "কোনো নির্দিষ্ট শূন্যপদ না থাকলেও আমরা স্বতঃপ্রণোদিত আবেদন স্বাগত জানাই। ভবিষ্যতের পদ, ইন্টার্নশিপ ও মাঠ কাজের জন্য আমাদের ট্যালেন্ট পুলে যোগ দিন।",
    },
```

- [ ] **Step 4: Write `app/[lang]/career/talent-pool/page.tsx`**

```tsx
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ApplicationForm } from "@/components/career/ApplicationForm";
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
    title: "Talent Pool",
    description: "Submit your CV to SRCL's Talent Pool for future opportunities.",
    path: `/${lang}/career/talent-pool`,
  });
}

export default async function TalentPoolPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.talentPool;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.talentPool },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="max-w-2xl">
            <ApplicationForm variant="talent-pool" strings={dict.pages.applicationForm} />
          </div>
        </Container>
      </section>
    </main>
  );
}
```

- [ ] **Step 5: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/career/talent-pool` and `/bn/career/talent-pool` prerender.

- [ ] **Step 6: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/career/talent-pool`. Confirm the form renders with Area of Interest/Highest Degree/Experience Level fields (variant `"talent-pool"`). Submit with all fields + a CV file, confirm the stubbed notice appears. Repeat at `/bn/career/talent-pool`.

- [ ] **Step 7: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/career/talent-pool/page.tsx"
git commit -m "feat(career): add talent pool page"
```

---

### Task 10: Life at SRCL gallery page

**Files:**
- Modify: `lib/i18n/index.ts` (add `pages.lifeAtSrcl`, `nav.lifeAtSrcl`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Create: `app/[lang]/career/life-at-srcl/page.tsx`

**Interfaces:**
- Consumes: existing photography at `public/assets/hero/who-we-are-team.jpg`, `aerial-drone-survey.jpg`, `iga.jpg`, `conservation-coxs-bazar.jpg`.
- Produces: `dict.nav.lifeAtSrcl: string`, `dict.pages.lifeAtSrcl: { eyebrow, title, lead: string; sections: readonly { title: string; body: string }[] }` — consumed by Task 11, Task 12.

- [ ] **Step 1: Add `nav.lifeAtSrcl` and `pages.lifeAtSrcl` to the `Dict` interface**

In `lib/i18n/index.ts`, inside `nav`, after `talentPool`, add:

```ts
    lifeAtSrcl: string;
```

Inside `pages`, after `talentPool`, add:

```ts
    lifeAtSrcl: {
      eyebrow: string;
      title: string;
      lead: string;
      sections: readonly { title: string; body: string }[];
    };
```

- [ ] **Step 2: Add English content to `lib/i18n/en.ts`**

In `nav`, after `talentPool: "Talent Pool",`, add:

```ts
    lifeAtSrcl: "Life at SRCL",
```

In `pages`, after `talentPool`, add:

```ts
    lifeAtSrcl: {
      eyebrow: "Our team",
      title: "Life at SRCL.",
      lead: "A look at the culture, fieldwork, and people behind SRCL's projects across Bangladesh.",
      sections: [
        {
          title: "Team Culture",
          body: "A collaborative, learning-focused environment where researchers, engineers, and field staff work as one team on every project.",
        },
        {
          title: "Fieldwork Experience",
          body: "Practical exposure across Bangladesh, from coastal surveys to inland infrastructure sites.",
        },
        {
          title: "Training Sessions",
          body: "Internal learning and technical sessions that keep the team current on tools, methods, and standards.",
        },
        {
          title: "Events",
          body: "CSR activities, sustainability campaigns, and youth and professional development programmes.",
        },
      ],
    },
```

- [ ] **Step 3: Add Bangla content to `lib/i18n/bn.ts`**

In `nav`, after `talentPool: "ট্যালেন্ট পুল",`, add:

```ts
    lifeAtSrcl: "SRCL-তে জীবন",
```

In `pages`, after `talentPool`, add:

```ts
    lifeAtSrcl: {
      eyebrow: "আমাদের দল",
      title: "SRCL-তে জীবন।",
      lead: "বাংলাদেশ জুড়ে SRCL-এর প্রকল্পের পেছনের সংস্কৃতি, মাঠ কাজ ও মানুষদের একটি ঝলক।",
      sections: [
        {
          title: "দলগত সংস্কৃতি",
          body: "একটি সহযোগিতামূলক, শেখার-কেন্দ্রিক পরিবেশ যেখানে গবেষক, প্রকৌশলী ও মাঠকর্মীরা প্রতিটি প্রকল্পে একটি দল হিসেবে কাজ করেন।",
        },
        {
          title: "মাঠ কাজের অভিজ্ঞতা",
          body: "উপকূলীয় জরিপ থেকে অভ্যন্তরীণ অবকাঠামো এলাকা পর্যন্ত বাংলাদেশ জুড়ে ব্যবহারিক অভিজ্ঞতা।",
        },
        {
          title: "প্রশিক্ষণ সেশন",
          body: "অভ্যন্তরীণ শেখা ও কারিগরি সেশন যা দলকে টুল, পদ্ধতি ও মান সম্পর্কে হালনাগাদ রাখে।",
        },
        {
          title: "ইভেন্ট",
          body: "সিএসআর কার্যক্রম, টেকসই উদ্যোগ প্রচারণা এবং যুব ও পেশাগত উন্নয়ন কর্মসূচি।",
        },
      ],
    },
```

- [ ] **Step 4: Write `app/[lang]/career/life-at-srcl/page.tsx`**

```tsx
import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const GALLERY = [
  { src: "/assets/hero/who-we-are-team.jpg", alt: "The SRCL team at the Dhaka office" },
  { src: "/assets/hero/aerial-drone-survey.jpg", alt: "SRCL field team conducting a drone survey" },
  { src: "/assets/hero/iga.jpg", alt: "SRCL training session in the field" },
  { src: "/assets/hero/conservation-coxs-bazar.jpg", alt: "SRCL fieldwork at a conservation site in Cox's Bazar" },
] as const;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    title: "Life at SRCL",
    description: "Team culture, fieldwork, training, and events at SRCL.",
    path: `/${lang}/career/life-at-srcl`,
  });
}

export default async function LifeAtSrclPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.lifeAtSrcl;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.lifeAtSrcl },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2">
            {p.sections.map((section, i) => (
              <Reveal key={section.title} as="article" delay={i * 0.05}>
                <div className="h-full rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-7">
                  <h3 className="font-title-lg text-on-surface">{section.title}</h3>
                  <p className="font-body-md text-on-surface-variant mt-2 text-pretty">{section.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map((photo) => (
              <div key={photo.src} className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  loading="lazy"
                  className="object-cover"
                />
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
Expected: `✓ Compiled successfully`, `/en/career/life-at-srcl` and `/bn/career/life-at-srcl` prerender.

- [ ] **Step 6: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/career/life-at-srcl`. Confirm 4 content cards and a 4-photo gallery grid render, all images load (no broken images). Repeat at `/bn/career/life-at-srcl`.

- [ ] **Step 7: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/career/life-at-srcl/page.tsx"
git commit -m "feat(career): add life at SRCL gallery page"
```

---

### Task 11: Expand the Career hub — Why Join SRCL, 6 link cards, FAQ

**Files:**
- Modify: `lib/i18n/index.ts` (extend `pages.career`)
- Modify: `lib/i18n/en.ts`
- Modify: `lib/i18n/bn.ts`
- Modify: `app/[lang]/career/page.tsx`

**Interfaces:**
- Consumes: `CAREER_FAQS` from `lib/career-faq.ts` / `lib/career-faq-bn.ts` (Task 2); `Faq` component from `components/faq/Faq.tsx` (existing: `{ headline: string; faqs: readonly FaqItem[] }`); `dict.nav.internship`, `dict.nav.enumeratorPool`, `dict.nav.lifeAtSrcl`, `dict.nav.talentPool` (Tasks 7–10).
- Produces: extended `dict.pages.career` (no new top-level exports).

- [ ] **Step 1: Extend `pages.career` in the `Dict` interface**

In `lib/i18n/index.ts`, change:

```ts
    career: {
      eyebrow: string;
      title: string;
      lead: string;
      vacanciesCard: string;
      vacanciesCardLead: string;
      howToApplyCard: string;
      howToApplyCardLead: string;
    };
```

to:

```ts
    career: {
      eyebrow: string;
      title: string;
      lead: string;
      whyJoinHeading: string;
      whyJoinPoints: readonly { title: string; description: string }[];
      vacanciesCard: string;
      vacanciesCardLead: string;
      internshipCard: string;
      internshipCardLead: string;
      enumeratorCard: string;
      enumeratorCardLead: string;
      lifeCard: string;
      lifeCardLead: string;
      howToApplyCard: string;
      howToApplyCardLead: string;
      talentPoolCard: string;
      talentPoolCardLead: string;
      faqHeading: string;
    };
```

- [ ] **Step 2: Extend English content in `lib/i18n/en.ts`**

Replace the `career` block with:

```ts
    career: {
      eyebrow: "Join us",
      title: "Build a career in environmental science and engineering.",
      lead: "SRCL brings together specialists across 14 divisions. We hire researchers, engineers, GIS analysts, and field surveyors who want their work to leave the land and water better prepared for what comes next.",
      whyJoinHeading: "Why Join SRCL",
      whyJoinPoints: [
        {
          title: "Multidisciplinary Work",
          description: "Opportunity to work across environment, GIS, engineering, survey, research, and feasibility study projects.",
        },
        {
          title: "Real Field Experience",
          description: "Exposure to field survey, stakeholder consultation, data collection, and project implementation.",
        },
        {
          title: "Professional Growth",
          description: "Project-based learning, internal mentoring, technical exposure, and skill development.",
        },
        {
          title: "Development Impact",
          description: "Opportunity to contribute to government, donor, sustainability, and infrastructure-related assignments.",
        },
        {
          title: "Technology-Driven Work",
          description: "Use of GIS, remote sensing, data analysis, digital tools, and field-based monitoring systems.",
        },
      ],
      vacanciesCard: "Vacancies",
      vacanciesCardLead: "See current openings across our divisions.",
      internshipCard: "Internship & Young Professionals",
      internshipCardLead: "A structured entry point for students and fresh graduates.",
      enumeratorCard: "Field Survey & Enumerator Pool",
      enumeratorCardLead: "Join our project-based field survey and data collection resources.",
      lifeCard: "Life at SRCL",
      lifeCardLead: "Team culture, fieldwork, training, and events.",
      howToApplyCard: "How to Apply",
      howToApplyCardLead: "Learn what we look for and how to send your application.",
      talentPoolCard: "Talent Pool",
      talentPoolCardLead: "Submit your CV even if no vacancy is open right now.",
      faqHeading: "Career FAQ",
    },
```

- [ ] **Step 3: Extend Bangla content in `lib/i18n/bn.ts`**

Replace the `career` block with:

```ts
    career: {
      eyebrow: "আমাদের সাথে যুক্ত হন",
      title: "পরিবেশ বিজ্ঞান ও প্রকৌশলে ক্যারিয়ার গড়ুন।",
      lead: "SRCL ১৪টি বিভাগে বিশেষজ্ঞদের একত্রিত করে। আমরা এমন গবেষক, প্রকৌশলী, জিআইএস বিশ্লেষক ও মাঠ জরিপকারী নিয়োগ করি যারা চান তাদের কাজ জমি ও পানিকে ভবিষ্যতের জন্য আরও প্রস্তুত রাখুক।",
      whyJoinHeading: "কেন SRCL-এ যোগ দেবেন",
      whyJoinPoints: [
        {
          title: "বহুমুখী কাজ",
          description: "পরিবেশ, জিআইএস, প্রকৌশল, জরিপ, গবেষণা ও সম্ভাব্যতা সমীক্ষা প্রকল্পে কাজ করার সুযোগ।",
        },
        {
          title: "প্রকৃত মাঠ অভিজ্ঞতা",
          description: "মাঠ জরিপ, স্টেকহোল্ডার পরামর্শ, তথ্য সংগ্রহ ও প্রকল্প বাস্তবায়নের অভিজ্ঞতা।",
        },
        {
          title: "পেশাগত উন্নয়ন",
          description: "প্রকল্প-ভিত্তিক শিক্ষা, অভ্যন্তরীণ মেন্টরিং, কারিগরি অভিজ্ঞতা ও দক্ষতা উন্নয়ন।",
        },
        {
          title: "উন্নয়ন প্রভাব",
          description: "সরকার, দাতা, টেকসইতা ও অবকাঠামো-সংক্রান্ত কাজে অবদান রাখার সুযোগ।",
        },
        {
          title: "প্রযুক্তি-চালিত কাজ",
          description: "জিআইএস, রিমোট সেন্সিং, তথ্য বিশ্লেষণ, ডিজিটাল টুল ও মাঠ-ভিত্তিক পর্যবেক্ষণ ব্যবস্থার ব্যবহার।",
        },
      ],
      vacanciesCard: "শূন্যপদ",
      vacanciesCardLead: "আমাদের বিভাগগুলোর বর্তমান শূন্যপদ দেখুন।",
      internshipCard: "ইন্টার্নশিপ ও তরুণ পেশাদার",
      internshipCardLead: "শিক্ষার্থী ও নতুন স্নাতকদের জন্য একটি কাঠামোবদ্ধ সুযোগ।",
      enumeratorCard: "মাঠ জরিপ ও গণনাকারী পুল",
      enumeratorCardLead: "আমাদের প্রকল্প-ভিত্তিক মাঠ জরিপ ও তথ্য সংগ্রহ সম্পদে যোগ দিন।",
      lifeCard: "SRCL-তে জীবন",
      lifeCardLead: "দলগত সংস্কৃতি, মাঠ কাজ, প্রশিক্ষণ ও ইভেন্ট।",
      howToApplyCard: "আবেদনের নিয়ম",
      howToApplyCardLead: "আমরা কী খুঁজি এবং কীভাবে আবেদন পাঠাবেন তা জানুন।",
      talentPoolCard: "ট্যালেন্ট পুল",
      talentPoolCardLead: "এখন কোনো শূন্যপদ না থাকলেও আপনার সিভি জমা দিন।",
      faqHeading: "ক্যারিয়ার প্রশ্নোত্তর",
    },
```

- [ ] **Step 4: Rewrite `app/[lang]/career/page.tsx`**

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Briefcase, FileText, GraduationCap, Users, Compass, TrendingUp, Sprout, Satellite, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/faq/Faq";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const WHY_JOIN_ICONS: readonly LucideIcon[] = [Users, Compass, TrendingUp, Sprout, Satellite];

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    title: "Career",
    description:
      "Build a career in environmental science and engineering at SRCL. See current vacancies and how to apply.",
    path: `/${lang}/career`,
  });
}

export default async function CareerPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.career;

  const { CAREER_FAQS } = lang === "bn" ? await import("@/lib/career-faq-bn") : await import("@/lib/career-faq");

  const cards = [
    {
      icon: Briefcase,
      title: p.vacanciesCard,
      lead: p.vacanciesCardLead,
      href: `/${lang}/career/vacancies`,
    },
    {
      icon: GraduationCap,
      title: p.internshipCard,
      lead: p.internshipCardLead,
      href: `/${lang}/career/internship`,
    },
    {
      icon: Users,
      title: p.enumeratorCard,
      lead: p.enumeratorCardLead,
      href: `/${lang}/career/enumerator-pool`,
    },
    {
      icon: Compass,
      title: p.lifeCard,
      lead: p.lifeCardLead,
      href: `/${lang}/career/life-at-srcl`,
    },
    {
      icon: FileText,
      title: p.howToApplyCard,
      lead: p.howToApplyCardLead,
      href: `/${lang}/career/how-to-apply`,
    },
    {
      icon: Sprout,
      title: p.talentPoolCard,
      lead: p.talentPoolCardLead,
      href: `/${lang}/career/talent-pool`,
    },
  ];

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ label: dict.nav.career }]}
      />

      <section className="py-section">
        <Container>
          <h2 className="font-headline-lg text-on-surface text-balance">{p.whyJoinHeading}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.whyJoinPoints.map((point, i) => {
              const Icon = WHY_JOIN_ICONS[i] ?? Sprout;
              return (
                <Reveal key={point.title} as="article" delay={i * 0.05}>
                  <div className="flex h-full flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-7">
                    <span className="grid size-11 place-items-center rounded-lg bg-canopy-gradient text-on-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="font-title-lg text-on-surface mt-5">{point.title}</h3>
                    <p className="font-body-md text-on-surface-variant mt-2 text-pretty">{point.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group flex flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-8 transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
              >
                <span className="grid size-11 place-items-center rounded-lg bg-canopy-gradient text-on-primary">
                  <c.icon className="size-5" aria-hidden />
                </span>
                <h2 className="font-title-lg text-on-surface mt-5 group-hover:text-primary transition-colors">
                  {c.title}
                </h2>
                <p className="font-body-md text-on-surface-variant mt-2 grow text-pretty">
                  {c.lead}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
                  {dict.pages.expertise.learnMore}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Faq headline={p.faqHeading} faqs={CAREER_FAQS} />
    </main>
  );
}
```

- [ ] **Step 5: Run `npm run build` to verify it compiles and prerenders**

Run: `npm run build`
Expected: `✓ Compiled successfully`, `/en/career` and `/bn/career` prerender.

- [ ] **Step 6: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en/career`. Confirm the "Why Join SRCL" 5-card grid, the 6 link cards (Vacancies, Internship, Enumerator Pool, Life at SRCL, How to Apply, Talent Pool — each linking to its real page), and the FAQ accordion at the bottom (5 questions, expand/collapse works) all render. Repeat at `/bn/career`.

- [ ] **Step 7: Commit**

```bash
git add lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/career/page.tsx"
git commit -m "feat(career): expand hub with Why Join SRCL, 6 link cards, and FAQ"
```

---

### Task 12: Update the Career mega-menu dropdown

**Files:**
- Modify: `app/[lang]/layout.tsx:86-99`

**Interfaces:**
- Consumes: `dict.nav.vacancies`, `dict.nav.internship`, `dict.nav.enumeratorPool`, `dict.nav.lifeAtSrcl`, `dict.nav.howToApply`, `dict.nav.talentPool` (all defined in Tasks 5, 7, 8, 9, 10, and the pre-existing `vacancies`/`howToApply` keys).
- Produces: nothing new — this is the final IA wiring.

- [ ] **Step 1: Expand the Career nav children in `app/[lang]/layout.tsx`**

Change:

```tsx
    {
      label: dict.nav.career,
      href: `/${lang}/career`,
      children: [
        { label: dict.nav.vacancies, href: `/${lang}/career/vacancies` },
        { label: dict.nav.howToApply, href: `/${lang}/career/how-to-apply` },
      ],
      featured: {
        blurb: dict.megaMenu.featured.career.blurb,
        cta: dict.megaMenu.featured.career.cta,
        image: "/assets/hero/iga.jpg",
        imageAlt: "SRCL income-generating-activity training session in the field.",
      },
    },
```

to:

```tsx
    {
      label: dict.nav.career,
      href: `/${lang}/career`,
      children: [
        { label: dict.nav.vacancies, href: `/${lang}/career/vacancies` },
        { label: dict.nav.internship, href: `/${lang}/career/internship` },
        { label: dict.nav.enumeratorPool, href: `/${lang}/career/enumerator-pool` },
        { label: dict.nav.lifeAtSrcl, href: `/${lang}/career/life-at-srcl` },
        { label: dict.nav.howToApply, href: `/${lang}/career/how-to-apply` },
        { label: dict.nav.talentPool, href: `/${lang}/career/talent-pool` },
      ],
      featured: {
        blurb: dict.megaMenu.featured.career.blurb,
        cta: dict.megaMenu.featured.career.cta,
        image: "/assets/hero/iga.jpg",
        imageAlt: "SRCL income-generating-activity training session in the field.",
      },
    },
```

- [ ] **Step 2: Run `npm run build` to verify it compiles**

Run: `npm run build`
Expected: `✓ Compiled successfully`, no type errors, all routes still prerender.

- [ ] **Step 3: Verify with the playwright-cli skill**

Navigate to `http://localhost:3000/en`. Open the Career mega-menu item in the header and confirm all 6 children appear with correct labels and links. Repeat at `/bn`, confirming Bangla labels. Check both desktop (1440) and mobile (375) nav rendering.

- [ ] **Step 4: Commit**

```bash
git add "app/[lang]/layout.tsx"
git commit -m "feat(career): wire up expanded career nav dropdown"
```

---

### Task 13: Full verification pass

**Files:** none (verification only).

**Interfaces:** none.

- [ ] **Step 1: Full production build**

Run: `npm run build`
Expected: `✓ Compiled successfully`, zero TypeScript errors, and the route list includes (for both `en` and `bn`): `/career`, `/career/vacancies`, `/career/vacancies/gis-specialist`, `/career/vacancies/research-associate`, `/career/vacancies/field-survey-officer`, `/career/internship`, `/career/enumerator-pool`, `/career/life-at-srcl`, `/career/how-to-apply`, `/career/talent-pool`.

- [ ] **Step 2: Lint**

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 3: Full Playwright pass with the playwright-cli skill**

Start the dev server (`npm run dev`). For both `/en` and `/bn`, and at widths 1440, 768, and 375:
- Walk the full Career flow: `/career` → click each of the 6 link cards → back → open a job from Vacancies → submit its application form (with and without a CV, confirming validation) → back to Vacancies → filter by each department.
- Check the browser console for errors on every page.
- Confirm the header mega-menu's Career dropdown lists all 6 children and every link resolves (no 404s).

- [ ] **Step 4: Fix any issues found, then final commit**

If Steps 1–3 surface issues, fix them in the relevant file(s) and re-run the affected verification step before committing. If everything passes cleanly, this task needs no commit (no files changed).

---

## Execution Handoff

Two ways to execute this plan:

**1. Subagent-Driven (recommended)** — a fresh subagent per task, with review between tasks and fast iteration if something's off.

**2. Inline Execution** — execute tasks in this session in order, with checkpoints for review.
