# Youth Sustainability Challenge (YSC) page redesign

**Date:** 2026-07-06
**Source:** `docs/YSC page layout.html` (static mockup with real YSC-2025 results data) + `public/assets/youth-sustainabilify-logo.jpeg` (logo asset)

## Context

The YSC hub page (`app/[lang]/impact/youth-sustainability-challenge/page.tsx`) currently renders generic, abstract copy pulled from the dictionary (objectives/how-it-works/application/partners), with no categories, process steps, or credibility content. The only "previous edition" link goes to `/2026`, which is itself entirely `ComingSoon` placeholders (stats, jury, finalists, winners, gallery, media, impact summary) because no 2026 data exists yet.

The supplied mockup is a **completed 2025 edition results page**: real winner names, jury bios, finalist list, award tiers, category descriptions, process steps, and a "featured in" media logo strip. This is not 2026 content — it's the first real edition data the site has ever had, and it belongs in a **new `/2025` route**, not folded into the still-empty `/2026` page.

## Scope

1. Redesign the **hub page** with real, evergreen program content (hero, categories, process, "why it matters", featured-in media strip, partner CTA), replacing today's sparse ComingSoon-adjacent copy.
2. Add a **new `/2025` results page** (mirrors the `/2026` page's section shape) populated with the mockup's real winners/jury/finalists/awards/stats, replacing what would otherwise be more ComingSoon stubs.
3. Leave `/2026` untouched — it remains the upcoming, not-yet-run edition.
4. Update the hub's "Previous Editions" list to link to both `2025` (results) and `2026` (upcoming).
5. Full bilingual support (en/bn) for all new copy, per repo convention.

## Content split

**Hub page** (general, evergreen — not tied to one year's results):
- Hero: logo mark, "Ideas for a greener future"-style headline, lead copy, two CTAs (explore categories / view latest winners). No "2025 winner" specific framing.
- Featured-in media strip ("Featured as a youth-led sustainability initiative"): 7 outlet names.
- "Why YSC Matters": 3 cards (Opportunity / Platform / Recognition).
- "How YSC Works": 5-step process.
- Categories: 4 category cards (School, College, Idea Pitch, Research Proposal).
- Previous Editions: links to `/2025` (results) and `/2026` (upcoming).
- Partner CTA: "Support youth-led sustainability innovation" → links to the existing contact/partnership page (not a dead `#` link).

**New `/2025` page** (year-specific, mirrors `/2026` page structure):
- Hero stat row: 900+ Submissions, 4 Categories, Top 16 Selected, final-round date.
- Winners: 4 cards, one per category, each with photo, name, institution.
- Jury Panel: 3 members with avatar initials, name, bio.
- Awards & Recognition: 4 tiers (Top 4 / Top 8 / Top 16 / All Selected).
- Finalists: grid of 8 (category, name, institution).
- Award ceremony blurb (reuse existing copy pattern from `yscYear2026`).
- Gallery: hero-collage-derived photos.
- Media coverage: same 7 outlet names as hub's strip.

`/2026` is not modified in this pass.

## Data layer

Following the `content.ts`/`content-bn.ts` convention (locale-paired, JSX-free arrays, no dict bloat for structured records):

- **New:** `lib/ysc.ts` (en) and `lib/ysc-bn.ts` (bn):
  - `YSC_CATEGORIES` (4: title + description)
  - `YSC_WHY_CARDS` (3: icon key + title + description)
  - `YSC_PROCESS_STEPS` (5: step number + title + description)
  - `YSC_MEDIA_OUTLETS` (7 names — locale-invariant proper nouns, single shared array, no bn duplicate needed)
  - `YSC_2025_STATS` (submissions/categories/selected/finalRoundDate)
  - `YSC_2025_WINNERS` (4: category, name, institution, photo path)
  - `YSC_2025_JURY` (3: name, initials, bio)
  - `YSC_2025_FINALISTS` (8: category, name, institution)
  - `YSC_2025_AWARDS` (4: tier title + description)

  Names, institutions, and photo paths are identical across locales; category labels, bios, and descriptions are translated in the `-bn` file.

- **Dict changes** (`lib/i18n/index.ts` interface + `en.ts` + `bn.ts`):
  - Extend `youthSustainabilityChallenge`: add `whyMattersHeading`, `categoriesHeading`, `mediaStripHeading`, `partnerCtaHeading`, `partnerCtaBody`, `partnerCtaLabel`, `edition2025Title`, `edition2025Blurb` (alongside existing `edition2026Title/Blurb`). Existing `objectivesHeading/Body`, `howItWorksHeading/Body`, `applicationHeading/Body`, `partnersHeading/Body`, `mediaHeading` are reused for their matching mockup sections rather than replaced outright (map: `howItWorksHeading/Body` → process intro copy, `partnersHeading/Body` → media strip intro, etc.) — reconcile exact key reuse vs. new keys during implementation, keep to the minimum new keys needed.
  - Add new `yscYear2025` dict block, same shape as `yscYear2026` (headings + short copy only; arrays live in `lib/ysc.ts`).
  - **Correction:** `edition2026Blurb` currently reads "The inaugural edition of the Challenge." in both locales. Since 2025 is now the first completed edition, this is factually wrong and must be changed (e.g. "The second edition of the Challenge, opening for registration." / a general upcoming-edition blurb) in both `en.ts` and `bn.ts`.

## Components

- **Reused as-is:** `PageHero` (stat row passed via its `aside` slot), `MapStats` + `CountUp` (stat row rendering), `Cta`, `Reveal`, `Container`.
- **New, shared (used twice — hub + /2025):** `components/impact/LogoStrip.tsx` — `{ names: string[] }`, renders a row of `font-label-caps` text chips. No logos are real image assets; text-only per mockup's plain-text media strip.
- **Everything else inline:** why-cards, process steps, category grid, winner cards, jury cards, finalist grid, award tiers are rendered as inline JSX `.map()` blocks directly in the two page files, styled with existing Canopy tokens (`font-headline-*`, `font-title-lg`, `font-body-*`, `bg-surface-container-low`, `border-outline-variant/60`, olive-green accents). No new one-off component files for single-use blocks.

## Images

- Decode the mockup's embedded base64 images (hero collage photos + 4 winner headshots) and save as files under `public/assets/impact/ysc/` (repo root `public/`, then copied into `srcl-web/public/assets/` per existing asset workflow).
- Run `npm run optimize:images` after adding them.
- Use `public/assets/youth-sustainabilify-logo.jpeg` (already provided) as the YSC logo mark in both hero sections.
- All images render via `next/image` with explicit dimensions; no `priority` except the hub hero's primary image if applicable (matches existing hero convention).

## Non-goals

- No backend/CMS for YSC data — this is static, hardcoded content in `lib/ysc.ts`/`lib/ysc-bn.ts`, consistent with how `projects.ts`/`divisions.ts` work today.
- No changes to `/2026` page content or structure.
- No new design tokens or one-off color palettes — everything maps onto existing Canopy `@theme` values.

## Verification

- `npm run build` (type-check + prerender all routes, both locales, including new `/2025` route).
- Playwright: view hub and `/2025` pages at 1440/768/375 in both `/en` and `/bn`, scroll to trigger `Reveal` animations, check console for errors, verify images load and no layout shift.
- Confirm hub's "Previous Editions" links to both `/2025` and `/2026` resolve correctly.
