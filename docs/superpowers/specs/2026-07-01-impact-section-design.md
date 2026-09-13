# Impact Section — Design Spec (Front-End Phase)

Source: `docs/SRCL_Impact_Section_Developer_Outline.docx` (repo root, outside version control).

Built second, after the Career section (per sequencing decision).

## 1. Objective

Add a new "Impact" main-menu section covering CSR, sustainability, youth engagement, Plant
Scholar, the Youth Sustainability Challenge, and general programs/events — without congesting
the main nav or duplicating the in-progress CSR work.

## 2. Scope: front-end only

Same front-only phase as Career: content, IA, and design now; no database, no admin
dashboard. Unlike Career, Impact has no file-upload forms — its one contact point (CSR & ESG
Partnership) is a plain inquiry form, so it can reuse the existing `ContactForm`
`mailto:`-based pattern and be fully functional today. Nothing here is blocked on the
deferred backend work described in the Career spec.

## 3. Naming collision (pre-existing, unrelated to this feature)

`dict.impact` already exists — it's the homepage "SRCL by the numbers" stats block + Bangladesh
district map (`components/impact/`), not CSR/sustainability content. Blast radius is 2 usages
(`app/[lang]/page.tsx`, `app/[lang]/about/page.tsx`), both passing `dict.impact.heading` /
`dict.impact.map` into `<ImpactMap>`. Rename this key (e.g. to `statsMap`) across
`lib/i18n/index.ts`, `en.ts`, `bn.ts`, and the 2 call sites, freeing `dict.impact` for this
feature's copy. Do this as the first step, isolated from everything else, so it's a clean,
reviewable rename with no functional change.

## 4. Folding in the existing CSR work

`app/[lang]/csr/`, `app/[lang]/csr/[slug]/`, and `lib/csr.ts` are uncommitted (`git status`
shows them as untracked) — this was never shipped or linked from a committed nav, so there is
no live URL or SEO value to preserve, no redirect needed. Move this work directly into the
Impact IA:

- `lib/csr.ts` → merges into the CSR & ESG Partnership page's data (§5.5 below), same 3
  initiatives, same bilingual shape.
- `app/[lang]/csr/page.tsx` → becomes `app/[lang]/impact/csr-esg-partnership/page.tsx`.
- `app/[lang]/csr/[slug]/page.tsx` → becomes `app/[lang]/impact/csr-esg-partnership/[slug]/page.tsx`.
- The uncommitted nav/footer/homepage references to `/csr` (in `layout.tsx`, `page.tsx`,
  `en.ts`, `bn.ts`) get updated to point at `/impact/csr-esg-partnership` instead, as part of
  the same change that builds out the rest of Impact's nav.

## 5. Routes

New main-menu item "Impact" between Projects and Resources:

`Home | About | Expertise | Projects | Impact | Resources | Career | Contact`

Dropdown children: Impact Overview, Plant Scholar, Youth Sustainability Challenge, Programs &
Engagement, CSR & ESG Partnership, Media & Events.

| Route | Content |
|---|---|
| `/impact` | Overview: intro, 4 pillars, "coming soon" stats, 4 cards to sub-pages |
| `/impact/plant-scholar` | Flagship page |
| `/impact/youth-sustainability-challenge` | Parent hub |
| `/impact/youth-sustainability-challenge/2026` | One placeholder year-instance page |
| `/impact/programs-engagement` | Filterable program cards |
| `/impact/csr-esg-partnership` (+ `/[slug]`) | Absorbs the 3 existing CSR initiatives + partnership content |
| `/impact/media-events` | Static media/press content |

## 6. Content integrity rule

Descriptive/aspirational copy (what a program is, why it matters) uses the doc's suggested
text as real copy, translated to Bangla. **Numeric or factual claims SRCL doesn't have data
for yet** (Plant Scholar's trees-planted/survival-rate dashboard, Youth Sustainability
Challenge's jury panel/finalists/winners/participant stats) get a visibly-labeled "coming
soon" treatment instead of invented numbers — publishing fabricated statistics as fact on a
real company site would be actively misleading, not just an engineering placeholder.

## 7. Page content plans

### 7.1 `/impact` (Overview)

Doc §5: title "Creating Measurable Impact for People, Planet, and Future Generations", intro
text, 4 pillars (Youth Leadership, Climate Action, Technology for Sustainability, CSR & ESG
Partnership) as an icon-card grid, optional impact numbers section rendered as "coming soon"
per §6, 4 cards linking to the sub-pages (mirrors the homepage's 4-card section, §7.8).

### 7.2 `/impact/plant-scholar`

Doc §6, all as static sections: Overview, Why Plant Scholar, How It Works, Technology-Based
Monitoring, Launch Event, Media Coverage, Photo Gallery (placeholder imagery, same caveat as
Career's Life at SRCL gallery), Impact Dashboard ("coming soon" numbers per §6), Become a
Partner (CTA linking to the CSR & ESG Partnership contact form, §7.5).

### 7.3 `/impact/youth-sustainability-challenge` (parent hub)

Doc §7.3: Overview, Objectives, How It Works, Previous Editions (one card, linking to the
placeholder `/2026` page), Application/Registration CTA, Partners/Sponsors, Media & Gallery.
Template designed so additional year pages can be added later without restructuring this hub.

### 7.4 `/impact/youth-sustainability-challenge/2026`

Doc §7.4 fields, with jury/finalists/winners/stats as "coming soon" per §6: Year Title, Theme,
Timeline, Statistics, Jury Panel, Finalists, Winners, Award Ceremony, Photo Gallery, Media
Coverage, Impact Summary.

### 7.5 `/impact/csr-esg-partnership`

Doc §9: Why Partner with SRCL, Partnership Areas, Plant Scholar Sponsorship (links to §7.2),
YSC Sponsorship (links to §7.3), Training Sponsorship, Impact Reporting, Media Visibility,
plus the 3 folded-in initiatives from `lib/csr.ts` (§4) as "Partnership Areas" / featured
programs with their own detail pages at `/impact/csr-esg-partnership/[slug]`. Contact for
Partnership is a real, functional form (reuses the existing `ContactForm` `mailto:` pattern —
no file upload needed here, so this isn't blocked on any deferred backend work).

### 7.6 `/impact/programs-engagement`

Doc §8: filter bar (All, Webinars, Training, Workshops, Exhibitions, Seminars, Campaigns,
Conferences, Field Programs, Other Programs), program cards with Title, Type, Date & Venue,
Objective, Participants, Key Highlights, Media & Photos, Impact. Client-side filter over a
static array, same pattern as Career's job filters.

Decision: no per-program detail pages. The doc doesn't request them (unlike jobs/CSR
initiatives, which explicitly get detail pages), and each card already carries enough content
inline. Skipping this avoids adding a route family nothing in the source doc asked for.

### 7.7 `/impact/media-events`

Doc §10: Press Releases, News Coverage, Photo Gallery, Video Gallery, Guest Speeches, Event
Reports, Social Media Highlights. All static content sections, placeholder imagery/links
until real assets are supplied.

### 7.8 Homepage section

New "Our Impact Initiatives" section (doc §4), placed between the existing `DisciplineZigzag`
(Expertise) and `ProjectProof` (Projects) sections in `app/[lang]/page.tsx`'s composition.
Heading "Our Impact Initiatives", intro text from doc §4.2, 4 cards (Plant Scholar, Youth
Sustainability Challenge, Programs & Engagement, CSR & ESG Partnership) linking to their
respective pages, button "Explore Impact" → `/impact`.

## 8. Data model (static, front-only)

- `lib/impact-programs.ts` — Programs & Engagement card data (title, type, date/venue,
  objective, participants, highlights, impact; bilingual fields), a handful of sample
  programs across a few of the doc's example types (Webinar, Training, Campaign, etc.).
- `lib/csr.ts` (existing, relocated per §4) — the 3 CSR/ESG partnership initiatives, unchanged
  shape.
- Everything else (Plant Scholar, YSC overview + year page, Media & Events) is fixed editorial
  content — no listing/filtering, so no separate data file needed; content lives directly in
  the dictionary like other static pages (e.g. `how-to-apply`, `about`).

## 9. i18n

Same requirement as Career: every new key needs both `en.ts` and `bn.ts` entries. Doc copy is
English-only source material, translated to Bangla following the existing tone in
`lib/i18n/bn.ts`.

## 10. Testing / validation

Same method as Career (no test runner in this repo): `npm run build` after each new route,
then a Playwright MCP pass per page — both locales, 1440/768/375 breakpoints, console check,
filter interaction on Programs & Engagement, and the CSR & ESG Partnership contact form's
validation + `mailto:` submit behavior.
