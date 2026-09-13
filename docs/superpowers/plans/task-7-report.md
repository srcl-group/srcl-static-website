# Task 7 Report: Client island + server wrapper + page swap

## Files Created / Modified / Deleted

### Created
- `srcl-web/components/impact/MapStats.tsx` — server component, left-column stat list using `CountUp`
- `srcl-web/components/impact/DistrictMapClient.tsx` — client island with hover/select state, wires `DistrictMap`, `MapTooltip`, `DistrictPanel`
- `srcl-web/components/impact/ImpactMap.tsx` — server wrapper: fetches active districts, builds `nameById`, renders two-column grid

### Modified
- `srcl-web/app/[lang]/page.tsx` — swapped `ImpactBand` import/usage to `ImpactMap`
- `srcl-web/app/[lang]/about/page.tsx` — same swap (this file also imported `ImpactBand`; discovered during build; fixed)

### Deleted
- `srcl-web/components/impact/ImpactBand.tsx`

---

## How `lang` was resolved in page.tsx

`lang` was already in scope at the top of `HomePage`:

```ts
const { lang } = await params;
if (!isValidLocale(lang)) notFound();
```

After the `notFound()` guard, TypeScript narrows `lang` to `Locale` (`"en" | "bn"`). No extra variable was needed. The usage added:

```tsx
<ImpactMap heading={dict.impact.heading} stats={stats} lang={lang} map={dict.impact.map} />
```

Same pattern applied to `app/[lang]/about/page.tsx` where `lang` was identically in scope.

---

## npm run build

```
▲ Next.js 16.2.7 (Turbopack)
✓ Compiled successfully in 3.7s
  Running TypeScript ... Finished in 5.4s
✓ Generating static pages using 15 workers (103/103) in 3.7s
```

Routes prerendered:
- `/en` and `/bn` (homepage)
- `/en/about` and `/bn/about`
- All other 99 routes — success

No build errors or TypeScript errors.

---

## npm run lint

8 pre-existing issues (5 errors, 3 warnings) — all in files untouched by this task:

| File | Issue |
|---|---|
| `app/[lang]/expertise/[slug]/page.tsx` | `react-hooks/static-components` (pre-existing) |
| `components/expertise/DivisionCard.tsx` | `react-hooks/static-components` (pre-existing) |
| `components/hero/Hero.tsx` | `react-hooks/set-state-in-effect` (pre-existing) |
| `components/projects/ProjectRegister.tsx` | `react-hooks/set-state-in-effect` (pre-existing) |
| `components/site/SiteHeader.tsx` | `react-hooks/set-state-in-effect` (pre-existing) |
| `app/[lang]/projects/page.tsx` | unused imports warning (pre-existing) |
| `components/site/MegaPanel.tsx` | unused variable warning (pre-existing) |

None of the new files introduced lint issues.

---

## Validator

```
OK: 64 geo districts, 31 projects, 26 active districts.
```

---

## Concerns

1. **about/page.tsx also used ImpactBand** — the plan only mentioned swapping `app/[lang]/page.tsx`. The about page imported `ImpactBand` too; build failed until it was swapped. Fixed with the same `ImpactMap` substitution. Both pages now show the interactive map in the impact section.

2. **Lint errors are pre-existing** — 5 lint errors exist across the codebase but none are from this task's code. They were present before this task.

3. **No bundle-size measurement** — the build output does not show per-chunk sizes for the app route in Turbopack mode. The `BD_DISTRICT_GEO` geometry (64 districts of rounded-integer path data) will contribute to the client bundle for any page that includes the map. If this becomes a concern a follow-up can lazy-load `DistrictMapClient` via `next/dynamic`.

---

## Fix: Path Rounding Bug

**Root Cause:** `roundPath` function used regex `/-?\d+\.\d+/g` which consumed the leading minus sign when rounding decimals. Consecutive negatives like `-0.12-0.18` became `00` (the minus acted as separator).

**Exact Edit:**
1. Removed lines 12–13 (roundPath function definition).
2. Changed line 21 from `const paths = g.paths.map(roundPath);` to `const paths = g.paths;`.

**Command Outputs:**

```
node scripts/generate-map-geo.mjs
Wrote F:\Work Station\SRCL\srcl-web\lib\bd-geo.ts with 64 districts.

node scripts/validate-map-data.mjs
OK: 64 geo districts, 31 projects, 26 active districts.

npx tsc --noEmit
(no output — success)

Collapse check: false
Size: 886 kb
Sample path: "M630.42" (decimals preserved)
```

**Status:** DONE. Validator ✓, TypeScript ✓, decimals restored (was losing 195 console errors). New bd-geo.ts is 886 kb (path data now contains full precision floats).

---

## Fix wave: focus ring + aria + hover

Applied three surgical fixes to accessibility and performance:

### 1. `srcl-web/components/impact/DistrictMap.tsx` – aria-label simplification (line 40)

**Before:**
```tsx
aria-label={active ? `${nameById[id]}, ${activeIds.has(id) ? "view projects" : ""}` : undefined}
```

**After:**
```tsx
aria-label={active ? nameById[id] : undefined}
```

**Rationale:** Removed hardcoded English "view projects" text (breaks Bangla locale) and redundant condition. The `role="button"` already conveys interactivity to assistive tech.

### 2. `srcl-web/components/impact/DistrictMap.tsx` – hover handlers gated to active districts only (lines 52–53)

**Before:**
```tsx
onMouseMove={(e) => onHover(id, e.clientX, e.clientY)}
onMouseLeave={() => onHover(null, 0, 0)}
```

**After:**
```tsx
onMouseMove={active ? (e) => onHover(id, e.clientX, e.clientY) : undefined}
onMouseLeave={active ? () => onHover(null, 0, 0) : undefined}
```

**Rationale:** Avoids needless event handler churn on ~38 inactive districts (each re-renders when pointer moves). Only 26 active districts now listen.

### 3. `srcl-web/app/globals.css` – keyboard focus ring for SVG map districts (after line 239)

**Added:**
```css
/* Interactive map districts: visible keyboard focus (SVG <g> outlines are unreliable, so ring the path) */
svg g[role="button"] {
  outline: none;
}
svg g[role="button"]:focus-visible path {
  stroke: var(--color-primary-fixed-dim);
  stroke-width: 3;
}
```

**Rationale:** SVG `<g>` elements don't paint outlines reliably; instead, style the child `<path>` stroke on focus. Uses Canopy leaf color (`--color-primary-fixed-dim`) for consistency.

### Verification

```
npx tsc --noEmit
(no errors)

npm run lint
✓ No new lint errors in modified files
  (8 pre-existing issues in other files — unchanged)
```

**Status:** DONE. All three fixes applied, TypeScript green, lint clean on edited files.
