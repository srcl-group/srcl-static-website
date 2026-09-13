# Career Section — Design Spec (Front-End Phase)

Source: `docs/SRCL_Career_Section_Developer_Outline (1).docx` (repo root, outside version control).

## 1. Objective

Expand the existing `/career` stub into the full Career section described in the developer
outline: current openings with filtering, a job-details page, an internship program, a
field-enumerator pool, a life-at-SRCL gallery, the recruitment process, a talent-pool
submission form, and career FAQs.

## 2. Scope: front-end only, backend deferred

This phase ships **content, IA, and UI only**. No database, no auth, no file uploads, no
admin dashboard. That work is fully designed in [§8 Deferred: future backend](#8-deferred-future-backend-phase)
so it can be picked up later without redesigning the front end.

Concretely, in this phase:

- Job postings render from a typed static data file (`lib/careers.ts`), shaped identically to
  the future database schema, so swapping the data source later is a one-file change, not a
  UI rewrite.
- The three forms (job application, talent pool, enumerator pool) are fully built — all
  fields, validation, layout — but the submit action is stubbed (shows a "applications open
  soon" / not-yet-wired state rather than actually sending anything). No `mailto:` fallback,
  since job applications need file attachments that `mailto:` can't carry.
- Sample job postings are clearly fictional/illustrative (e.g. "GIS Specialist", "Research
  Associate") — acceptable since they demonstrate the design, not a factual claim like the
  Impact section's numbers would be.

## 3. Routes

| Route | Status | Content |
|---|---|---|
| `/career` | expand existing | Hero, Why Join SRCL, link cards to sections below, FAQ accordion |
| `/career/vacancies` | expand existing | Current Openings: job cards + filters |
| `/career/vacancies/[slug]` | new | Job Details page |
| `/career/internship` | new | Internship & Young Professionals Program |
| `/career/enumerator-pool` | new | Field Survey & Enumerator Pool + stubbed join form |
| `/career/life-at-srcl` | new | Photo gallery |
| `/career/how-to-apply` | expand existing | Recruitment Process (3 steps → 7 steps) |
| `/career/talent-pool` | new | Stubbed CV submission form |

Deviation from the source doc: the doc's §7 suggests flat job-detail URLs like
`/career/gis-specialist`. That collides with existing sibling routes
(`/career/vacancies`, `/career/how-to-apply`), so job details live at
`/career/vacancies/[slug]` instead, matching the existing `/csr/[slug]` and
`/projects/[slug]` nesting convention.

Deviation: the doc's §14 lays out all of these as anchored sections of one long `/career`
page (like the homepage). Decision made in brainstorming: keep dedicated sub-pages instead,
matching this codebase's existing multi-page convention. `/career` stays a lighter hub with
link cards rather than becoming a single long-scroll page.

Nav: the "Career" mega-menu dropdown grows from its current 2 children (Vacancies, How to
Apply) to 6 (Vacancies, Internship, Enumerator Pool, Life at SRCL, How to Apply, Talent Pool).

## 4. Page content plans

### 4.1 `/career` (hub)

- **Hero**: heading "Join SRCL to Shape a Sustainable Future", intro paragraph (doc §4, used
  verbatim as real copy, translated to Bangla), two buttons: "View Open Positions" →
  `/career/vacancies`, "Submit Your CV" → `/career/talent-pool`.
- **Why Join SRCL**: 5 points from doc §5 (Multidisciplinary Work, Real Field Experience,
  Professional Growth, Development Impact, Technology-Driven Work) as an icon-card grid,
  matching the existing `ServiceCard`/discipline-card visual pattern.
- **Link cards** to Vacancies, Internship, Enumerator Pool, Life at SRCL, How to Apply,
  Talent Pool (same card component the current hub already uses for its 2 cards).
- **FAQ**: reuse `components/faq/Faq.tsx` with a new career-specific `FaqItem[]` array (doc
  §13, 5 Q&As), not mixed into the global site FAQ dataset.

### 4.2 `/career/vacancies` (Current Openings)

- Filter bar: All, Research, GIS & Remote Sensing, Environment, Engineering, Survey, Business
  Development, Admin & Finance, Internship, Field Enumerator (doc §6.1). Client-side filter
  over the static array — no server round-trip needed at this data size.
- Job card format (doc §6.2): Position Title, Department, Job Type, Location, Deadline,
  Experience, "View Details" button → `/career/vacancies/[slug]`.
- Empty state (no open postings) keeps today's existing copy + `mailto:info@srclgroup.com`
  fallback.

### 4.3 `/career/vacancies/[slug]` (Job Details)

Fields per doc §7.1: Position Title, Department, Job Location, Employment Type, Application
Deadline, Job Context, Responsibilities, Required Qualifications, Required Skills, Preferred
Skills, Documents Required, How to Apply, Apply button → opens the stubbed job-application
form (§4.7 below, or inline on this page).

### 4.4 `/career/internship`

Static content page, doc §8 table (Area → Example Work): GIS & Remote Sensing, Environmental
Studies, Research & Documentation, Field Survey, Business Development, Communication. No
data model — this is fixed editorial content, not a listing.

### 4.5 `/career/enumerator-pool`

Doc §9: intro copy on why the pool exists, list of roles (Field Enumerator, Survey Assistant,
Data Collector, Traffic Surveyor, Environmental Survey Assistant, Socio-economic Survey
Assistant, Local Field Coordinator), CTA "Join Our Enumerator Pool" opening the stubbed
enumerator-pool form.

### 4.6 `/career/life-at-srcl`

Doc §10: Team Culture, Fieldwork Experience, Training Sessions, Events, Photo Gallery.
Reuses existing photography from `public/assets/hero/` and `public/assets/projects/` as
placeholders (no new photography available yet) — same pattern the existing CSR initiatives
use for placeholder imagery. Flag captions as illustrative until real photos are supplied.

### 4.7 `/career/how-to-apply` (Recruitment Process)

Expand the existing 3-step list to the doc's 7 steps (§11): Application Submission, CV
Screening, Shortlisting, Written/Technical Assessment, Interview, Final Selection,
Appointment. Same numbered-step visual pattern already in use, just more steps.

### 4.8 `/career/talent-pool`

Doc §12 form fields: Full Name*, Email*, Phone*, Area of Interest*, Highest Degree*,
Experience Level*, Upload CV*, Portfolio/LinkedIn (optional), Message (optional). Fully built
form with client-side validation; submit button shows a stubbed "not yet accepting
submissions online — email info@srclgroup.com" state rather than posting anywhere.

### 4.9 Job application form

Same field set as Talent Pool minus Area of Interest/Highest Degree, plus implicit binding to
the specific job posting. Same stub-submit behavior. Rendered from the Job Details page
(§4.3).

### 4.10 Enumerator-pool form

Same shape as Talent Pool, tagged for the enumerator-pool "source" once a backend exists.
Same stub-submit behavior.

## 5. Data model (static, front-only)

`lib/careers.ts` — pure data, JSX-free, mirrors the future DB shape so a later swap to
Supabase changes only the fetch, not the components:

```ts
interface JobPosting {
  slug: string;
  titleEn: string; titleBn: string;
  department: string; // one of the doc §6.1 filter categories
  jobType: "full_time" | "part_time" | "contract" | "internship";
  location: string;
  deadline: string; // ISO date
  experienceRequired: string;
  jobContextEn: string; jobContextBn: string;
  responsibilitiesEn: string[]; responsibilitiesBn: string[];
  requiredQualificationsEn: string[]; requiredQualificationsBn: string[];
  requiredSkillsEn: string[]; requiredSkillsBn: string[];
  preferredSkillsEn: string[]; preferredSkillsBn: string[];
  documentsRequiredEn: string[]; documentsRequiredBn: string[];
  howToApplyEn: string; howToApplyBn: string;
}
```

3-5 sample postings across a few departments, enough to demonstrate filtering.

## 6. i18n

All new copy needs both `lib/i18n/en.ts` and `lib/i18n/bn.ts` entries (the `Dict` interface
is shared and the build fails if either locale is missing a key). The doc's suggested copy is
English-only — it will be used as the real English copy, translated to Bangla following the
site's existing tone (see `lib/i18n/bn.ts` for the pattern already used on other pages).

## 7. Testing / validation

- `npm run build` after each new route (type-checks + prerenders all locales).
- Playwright MCP pass per new page: navigate both `/en` and `/bn`, resize 1440/768/375,
  check console, verify filter interaction on Current Openings, verify form validation
  states (required fields, stubbed submit) on all three forms.
- No test runner exists in this repo; this is the established verification method
  (per `CLAUDE.md`).

## 8. Deferred: future backend phase

Captured here so the front-end data shapes and form fields already match what this needs,
and so this doesn't get re-litigated later.

- **Provider**: Supabase (Postgres + Auth + Storage in one dependency).
- **Schema**: `job_postings` table (admin-managed: draft/published/closed status, bilingual
  fields matching §5 above) + one unified `applications` table with a `source` enum
  (`job_application` | `talent_pool` | `enumerator_pool`), optional `job_id` FK, CV stored in
  a private Supabase Storage bucket accessed via signed URLs.
- **RLS**: public can `INSERT` into `applications` and `SELECT` published postings only.
  Only authenticated admins can read applications or manage postings.
- **Rendering**: public career pages stay statically generated (as they are today); admin
  mutations call `revalidatePath` so published changes appear without a full redeploy. Only
  `/admin` and its API routes are dynamic — this preserves the "static generation everywhere"
  convention for every public-facing route.
- **Admin dashboard** at `/admin` (English-only internal tool, outside the `[lang]` locale
  tree), protected by middleware + Supabase Auth:
  - Login page
  - Dashboard home (open-postings count, new-applications count)
  - Postings: list, create/edit, publish/close toggle
  - Applications: list filterable by source/status/job, CV view via signed URL, status
    update (new/reviewed/shortlisted/rejected/hired)
  - Users: invite-flow page for provisioning new admin accounts (Supabase invite email →
    admin sets their own password)
  - Explicitly out of scope until requested: CSV export, audit log, analytics.
