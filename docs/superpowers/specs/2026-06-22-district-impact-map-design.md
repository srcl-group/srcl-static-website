# Interactive District Impact Map — Design

**Date:** 2026-06-22
**Status:** Approved (pending spec review)
**Topic:** Replace the `ImpactBand` "impact in numbers" section with an interactive Bangladesh district map driven by SRCL's own projects, locations, and palette.

## Goal

Replace the dark-green `ImpactBand` band (section #5 on the homepage) with a two-column section:

- **Left column:** the four impact stats (199 Completed projects / 10+ Years of experience / 07 Ongoing projects / 14 Departments), stacked vertically.
- **Right column:** an interactive SVG map of Bangladesh's 64 districts. Districts where SRCL has worked are filled with the brand green; the rest are muted grey. Hover shows a tooltip; clicking a district opens a detail panel (below the map) listing that district's projects.

Reference: the ActionAid Bangladesh "Impact In Numbers" map (https://actionaidbd.org/). We reuse only the public administrative-boundary geometry; styling, data, and interaction are our own.

## Non-goals

- No external map/geo libraries (no d3, topojson, react-simple-maps, leaflet).
- No upazila-level detail. District level only.
- No new global state management. Selection state is local to the client island.
- No changes to other homepage sections.

## Architecture

RSC-first: server components compose the section, interactivity lives in client islands (the map island plus the pre-existing `CountUp`), matching the repo's existing pattern (`Reveal`, `CountUp`).

```
app/[lang]/page.tsx
  └─ ImpactMap (server)            // composes the band, reads dict + data
       ├─ MapStats (server)        // left column: 4 stats, reuses CountUp (client) per stat
       └─ DistrictMapClient ("use client")   // right column
            ├─ DistrictMap          // the SVG, hover/select handling
            ├─ MapTooltip           // floating district label on hover
            └─ DistrictPanel        // selected district's projects (below map)
```

### Data layer

**`lib/bd-geo.ts`** (new, generated)
- Exports `BD_VIEWBOX = "0 0 1200 1200"` and `BD_DISTRICT_GEO: Record<DistrictId, { paths: string[]; label: { x: number; y: number } }>`.
- Geometry derived from the extracted reference asset (`bd-districts-raw.json` at repo root, 64 groups + 64 labels). This file is large (~890 KB of path strings) and is the reason geometry is isolated from the readable district metadata.
- `DistrictId` is a stable kebab/standard key (e.g. `"coxs-bazar"`, `"chattogram"`). The raw region names from the reference are normalized to these ids during generation.

**`lib/districts.ts`** (new)
- `export interface District { id: DistrictId; en: string; bn: string }`
- `export const DISTRICTS: readonly District[]` — all 64, with English + Bangla names. Bangla is required because the `bn` route renders Bangla labels.
- Pure data, JSX-free, importable by Server Components.

**`lib/projects.ts`** (edit existing)
- Add `districts: DistrictId[]` to the `Project` interface and populate it for every project, curated from each project's `location` (and `description` where helpful).
- **Coverage rules:**
  - Explicitly named district → that district id.
  - Well-defined region/division → expanded to member district ids:
    - *Haor Region* → sunamganj, habiganj, netrokona, kishoreganj, sylhet, brahmanbaria
    - *Coastal Region / Southern Region* → khulna, satkhira, bagerhat, patuakhali, barguna, bhola, pirojpur, coxs-bazar
    - *Mymensingh Division* → mymensingh, jamalpur, sherpur, netrokona
    - *Rangpur Zone* → rangpur (zone HQ; not the whole division, to avoid over-painting)
    - *Chattogram to Cox's Bazar* → chattogram, coxs-bazar (corridor endpoints)
    - *Rajshahi and Chapainawabganj* → rajshahi, chapainawabganj
  - Truly nationwide (`"All over Bangladesh"`, `"44 Districts"`, `"431 Upazilas"`) → `districts: []`. These are NOT painted across the map (that would flood it and kill contrast). They are counted separately.

**`lib/district-projects.ts`** (new, derived)
- `getActiveDistrictIds(): Set<DistrictId>` — union of all `project.districts`.
- `getProjectsByDistrict(): Record<DistrictId, Project[]>`.
- `getNationwideProjects(): Project[]` — projects with empty `districts` (surfaced in the panel's default state and/or a small "nationwide programmes" note).

### Component layer

All under `components/impact/`.

- **`ImpactMap.tsx`** (server) — replaces `ImpactBand` in the section slot. Keeps `bg-forest-deep` band + `Container`. Two-column grid (`lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]` or similar): stats left, map right. Receives `heading` + `stats` (same data the old props carried) plus resolved district/project data. Passes serializable data (ids, names, project summaries — **strings only**, no functions/components) into the client island, per the repo's server→client boundary rule.
- **`MapStats.tsx`** (server) — left column. Vertical list of the 4 stats reusing the existing `CountUp` client component and `font-data-display` / `font-data-label` roles. Visual treatment consistent with current ImpactBand (dim-leaf numbers on forest-deep, light labels).
- **`DistrictMapClient.tsx`** (`"use client"`) — owns `selectedId` and `hoveredId` state and tooltip positioning; renders `DistrictMap` + `MapTooltip` + `DistrictPanel`.
- **`DistrictMap.tsx`** — the `<svg viewBox={BD_VIEWBOX}>`. Each district = a `<g>` containing its paths + a `<text>` label.
  - Active districts: `fill` brand green (`--color-primary` / on hover `--color-primary-fixed-dim`), `cursor-pointer`, focusable, `role="button"`, `aria-label` = district name + project count, keyboard `Enter`/`Space` selects.
  - Inactive districts: muted fill (`--color-surface-variant` or a dim forest tint that reads on the dark band), white hairline strokes, `cursor-default`, not focusable.
  - Selected district gets a distinct ring/stroke.
  - `motion` fade/scale-in on first in-view, with `useReducedMotion()` fallback to static.
- **`MapTooltip.tsx`** — floating label (district name + count) following the pointer on hover; hidden when reduced-motion off path is fine (it's instant, not animated).
- **`DistrictPanel.tsx`** — below the map (right column on desktop, stacked on mobile). Default state before any selection: a short prompt + the "nationwide programmes" summary. On selection: district name (en/bn) + list of its projects (`title`, `location`, `status` badge, `summary`). Links to project detail pages if routes exist; otherwise plain cards.

### Layout & responsive

- **≥ lg:** two-column grid. Left = stats (vertical). Right = map; panel sits beneath the map in the right column (or full-width beneath both columns — chosen during implementation based on height balance).
- **< lg:** single column — stats grid (2×2) on top, then map, then panel.
- Section keeps `py-16 md:py-20` rhythm and `bg-forest-deep`.

### i18n

- District names: `District.en` / `District.bn`, selected by `lang`.
- Panel UI strings ("Projects in {district}", "Nationwide programmes", "Ongoing"/"Completed", default prompt) added to the i18n dictionaries (`lib/i18n/en.ts`, `lib/i18n/bn.ts`).
- Project titles/summaries already resolve per-locale through existing content; the map consumes whatever the page already passes for the active locale.

### Accessibility (WCAG 2.1 AA)

- Active districts are keyboard-focusable with visible `:focus-visible`, `role="button"`, descriptive `aria-label`.
- Map has an `aria-label` / accessible name; a visually-hidden text alternative lists active districts + counts so the information is available without the SVG.
- Color is not the only signal: active districts carry the label text and are the only interactive ones; selected state adds a stroke ring.
- All motion gated by `useReducedMotion()`; global CSS safety-net already exists.
- No em-dashes in visible copy (brand rule). Bangla and English both checked.

## Error / edge handling

- A project listing a district id not present in `BD_DISTRICT_GEO` is a build-time type error (ids are a union), preventing silent drift.
- Districts with zero projects render inactive; clicking does nothing (not focusable).
- Empty selection renders the default panel, never a blank box.

## Verification

- `npm run build` — full TypeScript check + static prerender of both locales.
- `npm run lint`.
- Playwright drive of the dev server: navigate `/en` and `/bn`, resize 1440 / 768 / 375, screenshot the section, hover + click a district, confirm tooltip + panel update, check console is error-free. (Reveal uses `whileInView`, so scroll the section into view before screenshotting.)
- Manual keyboard pass: Tab to a district, Enter selects, panel updates.

## Files touched

New:
- `lib/bd-geo.ts` (generated geometry)
- `lib/districts.ts`
- `lib/district-projects.ts`
- `components/impact/ImpactMap.tsx`
- `components/impact/MapStats.tsx`
- `components/impact/DistrictMapClient.tsx`
- `components/impact/DistrictMap.tsx`
- `components/impact/MapTooltip.tsx`
- `components/impact/DistrictPanel.tsx`

Edited:
- `lib/projects.ts` (add `districts` field + populate)
- `lib/i18n/en.ts`, `lib/i18n/bn.ts` (panel/map strings)
- `app/[lang]/page.tsx` (swap `ImpactBand` import → `ImpactMap`)

Removed:
- `components/impact/ImpactBand.tsx` (superseded; `CountUp.tsx` is kept and reused).

Repo note: `F:\Work Station\SRCL` is not a git repository, so the design doc is written but not committed.
