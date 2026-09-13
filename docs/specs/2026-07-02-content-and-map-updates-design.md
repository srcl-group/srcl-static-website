# Content and Map Updates — Design

Date: 2026-07-02

## Scope

Nine independent content/UX changes to the SRCL site, batched into one design because they're small and unrelated enough to ship together. Each item lists exact files touched.

## 1. Project count: 199 → 256

Update everywhere the number appears, in both locales:

- `lib/content.ts:37` — `STATS[0].value` 199 → 256
- `lib/content-bn.ts:110` — `STATS_BN[0].value` 199 → 256
- `lib/i18n/en.ts` — lines 37, 50, 117, 155, 240 (prose mentioning "199 projects" / "199 completed" / "199+")
- `lib/i18n/bn.ts` — parallel keys to the above (same structural positions)
- `lib/faq.ts:47,52` — FAQ answer prose
- `lib/faq-bn.ts` — parallel Bangla FAQ prose

All occurrences become 256 (or its Bangla numeral/word equivalent where the surrounding text is in Bangla).

## 2. District map interactivity (`components/impact/`)

Three changes to `DistrictMap.tsx` (and its parent `DistrictMapClient.tsx` if size lives there):

- **Base size**: increase the map's rendered size by 5–10% (e.g. bump the SVG container's max-width or viewBox scale). This is a permanent size increase, not hover-triggered.
- **Hover color**: the hovered district's `fill` transitions smoothly to a red/accent tone (new hover-specific fill, distinct from the existing `selected`/`active` fill logic in `DistrictMap.tsx:28-32`). Add a subtle glow/stroke (e.g. `filter: drop-shadow(...)` or increased `strokeWidth` with a lighter stroke color) on hover for depth.
- **Labels hover-only**: district `<text>` labels (`DistrictMap.tsx:68-86`, currently always rendered when `activeIds.has(id)`) become hidden by default and fade in (opacity transition) only for the currently-hovered district. The existing floating `MapTooltip` stays as-is (it's a separate always-hover-gated element).

Hover state needs to be tracked per-district (already partially wired via `onMouseMove`/`onMouseLeave` → parent `tooltip` state) — extend so the hovered district id drives both the fill/glow and the label opacity.

## 3. Contact email replacement

Replace `info@srclgroup.com` → `srcl.group.bd@gmail.com` in:

- `lib/content.ts:283`
- `lib/faq.ts:52`
- `lib/faq-bn.ts:42`
- `lib/i18n/en.ts:500,556`
- `lib/i18n/bn.ts:499,555`
- `app/[lang]/contact/page.tsx:24`

(Documentation/spec files and `.playwright-cli` snapshots are excluded — not live source.)

## 4. About Us content update

Source: `docs/About Us SRCL.docx` (extracted text below).

> **About Us**: SRCL is a government-approved consultancy firm in Bangladesh, dedicated to providing sustainable and efficient business solutions for various industries and corporate sectors. Licensed by the Register of Joint Stock (RJSC), Dhaka North City Corporation (DNCC), and the National Board of Revenue (NBR), SRCL specializes in professional consultancy services in engineering, environment, research, and project management and other business sectors. With a commitment to integrity, quality, and sustainability, SRCL helps businesses navigate regulatory processes, secure authorizations, and expand their reach in national and international markets. Through a participatory approach, SRCL ensures development efforts are inclusive, environmentally responsible, and impactful for all stakeholders.
>
> **Mission**: Our mission is to lead the consultancy sector by delivering innovative, sustainable, and client-focused solutions across diverse industries. We are committed to helping businesses achieve operational excellence, compliance, and long-term growth through integrity, quality, and sustainability.
>
> **Vision**: Our vision is to become the most trusted consultancy firm in Bangladesh, recognized for exceeding client expectations with high-quality and efficient services. By fostering innovation and sustainability, we aim to empower businesses to thrive in both national and international markets.

Apply to:
- `app/[lang]/about/page.tsx:39` — replace the inline English `mission`/`vision` object with the doc's text (org intro paragraph goes into the existing org-intro section at lines 68-93; mission/vision into the mission/vision cards at lines 97-110).
- `lib/content-bn.ts` `ABOUT_BN` — Bangla translation of the same three pieces (intro, mission, vision), written fresh since the source doc is English-only.

`values` array (Integrity, Diversity, Quality, Commitment, Sustainability, Safety) is unrelated to this doc and stays as-is except for the SEO keyword addition in item 6.

## 5. Leadership section photo layout

`app/[lang]/about/page.tsx:131-152`:
- Replace circular `size-20` (`rounded-full`) portraits with large rectangular/card-style photos (e.g. `aspect-[4/5]` or `aspect-[3/4]`, `rounded-lg`, full-width within its grid cell).
- Remove the `lg:max-w-2xl` cap on the `<ul>` grid so the `sm:grid-cols-2` layout uses the full available content width on large screens.
- Card layout changes from horizontal (`flex items-center gap-5`) to vertical (photo on top, name/role below) to suit the larger rectangular image.

## 6. "What We Value" SEO keywords + hover interaction

Append additional keyword pills reflecting SRCL's actual service lines to the existing 6 values, in both locales:

- English (`about/page.tsx:39` values array): add e.g. `"Environmental Consultancy"`, `"Sustainable Development"`, `"Engineering Solutions"`, `"Research & Development"`, `"Climate Resilience"`, `"GIS & Remote Sensing"`.
- Bangla (`ABOUT_BN.values` in `lib/content-bn.ts:121`): Bangla translations of the same additions.

Final keyword selection stays grounded in the actual `DIVISIONS`/`SERVICES` data so it's not generic SEO stuffing.

**Hover interaction**: the pill list (`about/page.tsx:114-122`, currently static `border`/`bg-surface-container-lowest` styling) gets a hover state that shifts text/border color to the brand green (`--color-primary` or `--color-primary-container`), with a `transition-colors` for a smooth change. Pure CSS (`hover:` Tailwind utilities), no JS state needed — applies to all pills (original 6 + new SEO additions) since they share one `<li>` render.

## 7. Carbon Credit — new flagship expertise division

New entry in `lib/divisions.ts` `DIVISIONS` array, `flagship: true`:

```ts
{
  slug: "carbon-credit",
  name: "Carbon Credit", // bn: "কার্বন ক্রেডিট" or similar in content-bn equivalent if divisions have bn variants — confirm during implementation by checking how existing division names are localized
  icon: "<lucide-icon-key>", // pick an appropriate icon (e.g. "Leaf" or "TrendingUp"), register in MegaPanel.tsx ICONS map if not already present
  blurb: "<short one-line description>",
  flagship: true,
  image: "<existing asset path>", // placeholder chosen from public/assets during implementation
  imageAlt: "<descriptive alt text>",
  theme: "climate", // reuse existing theme value; no new Project theme needed since this is a service line, not a project category
  intro: [
    "<paragraph on carbon credit generation, verification/certification, and trading advisory>",
    "<paragraph on offset project consultancy and market access>",
  ],
  capabilities: [
    "Carbon credit project development and certification support",
    "MRV (Measurement, Reporting, Verification) advisory",
    "Carbon market access and trading consultancy",
    "Offset project design and feasibility",
  ],
}
```

This is a distinct service from the existing `carbon-calculation` page (a footprint calculator tool) and from the existing "Climate Change and Disaster Management" flagship division (climate risk/adaptation, not carbon markets). No cross-linking required.

Appears automatically in the mega menu via `FLAGSHIP_DIVISIONS` filter in `app/[lang]/layout.tsx:39-55`. Detail page renders automatically via the existing `app/[lang]/expertise/[slug]/page.tsx` dynamic route — needs `generateStaticParams` to pick up the new slug (should be automatic if it iterates `DIVISIONS`/`FLAGSHIP_DIVISIONS`; confirm during implementation).

## 8. Plant Scholar → "প্ল্যান্ট স্কলার (বৃক্ষবৃত্তি)"

Add the Bangla suffix "(বৃক্ষবৃত্তি)" everywhere Plant Scholar is labeled in `lib/i18n/bn.ts`:

- `bn.ts:468` — page title: `"প্ল্যান্ট স্কলার।"` → `"প্ল্যান্ট স্কলার (বৃক্ষবৃত্তি)।"`
- `bn.ts:19` — nav label: `"প্ল্যান্ট স্কলার"` → `"প্ল্যান্ট স্কলার (বৃক্ষবৃত্তি)"`
- `bn.ts:162-163` — impact hub card title
- `bn.ts:543-544` — impact hub card lead (only if it repeats the name, not if it's just body copy)
- `bn.ts:430` — sponsorship title

English (`en.ts`) is unaffected — this is a Bangla-only addition per the user's request.

## 9. Research Publication page

**Data**: two publications from `docs/Resaerch work_Jubayer Sir (1).docx`:

1. **Journal article**: Rafa, N., Jubayer, A., & Uddin, S. M. N. (2021). *Impact of cyclone Amphan on the water, sanitation, hygiene, and health (WASH) facilities of coastal Bangladesh.* Journal of Water, Sanitation and Hygiene for Development, 11(2), 304–313. DOI: https://doi.org/10.2166/washdev.2021.170
   - Field: Water, Sanitation, Hygiene and Health (WASH)
   - Status: Published Research Article
   - Description: assesses cyclone Amphan's impact on WASH facilities in coastal Bangladesh; evidence for disaster-resilient WASH planning and climate adaptation.

2. **Conference paper**: Abu Jubayer, Zarjes Kader, Jimia Suchi (2026). *A Multidimensional Baseline Framework for Climate-Resilient and Inclusive Rural Development in Northwestern Bangladesh.* International Conference on Soil, Water and Environmental Resilience in the Coastal Zone of Bangladesh Under a Changing Climate, Soil, Water and Environment Discipline, Khulna University, 17–18 April 2026.
   - Field: Climate Change Adaptation; Rural Development; Sustainable Development
   - Status: Conference Paper (Presented at an International Conference)
   - Description: proposes a multidimensional baseline framework integrating environmental, socio-economic, infrastructure, governance, and climate-vulnerability indicators for rural development planning.

**New data file**: `lib/research.ts` (+ `lib/research-bn.ts` or inline bn strings, following the `resources.ts` pattern) with a typed array: `{ title, authors, publishedIn, year, field, status, description, doi? }`.

**New route**: `app/[lang]/resources/research-publication/page.tsx`, following the `resources/page.tsx` template — `PageHero`, then a card list/grid (per user preference: simple list/card view, not grouped by type) showing each publication's title, authors, venue, year, field, status badge, description, and a DOI link/button where present.

**Nav**: add a 4th child to the Resources mega-menu in `app/[lang]/layout.tsx:89-103`:
```ts
{ label: dict.nav.researchPublication, href: `/${lang}/resources/research-publication` }
```
Requires new `researchPublication` key in the `Dict` interface (`lib/i18n/index.ts`) and both `en.ts`/`bn.ts`.

## Out of scope / notes

- No backend/CMS — all content is static, matching the existing front-end-only pattern for Impact/Career sections.
- Carbon Credit's exact icon and placeholder image are implementation-time choices (no strict requirement given), constrained to: reuse an existing lucide icon already imported elsewhere if possible, and reuse an existing photo asset under `public/assets/` rather than sourcing a new one.
- Bangla translations for About Us content and SEO keywords are written fresh (no Bangla source doc provided) — should be reviewed by the user after implementation for tone/accuracy.
