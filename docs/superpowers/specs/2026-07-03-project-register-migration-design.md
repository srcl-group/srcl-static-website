# Project register migration — design

## Goal

Replace the current ~200-entry project register (`lib/projects.ts`) with ~40 real projects sourced from `Projects-details/` at the repo root. Convert the oversized source photos to WebP. Give multi-photo projects a clickable-arrow slider on their detail page banner.

## Source data

`Projects-details/` has 42 folders. 2 are `ROW FILE (1-20)` / `ROW FILE (21-41)` — raw docx backups duplicating the other 40 folders' write-ups, not distinct projects. Excluded.

Each real project folder contains:
- `OVERVIEW WRITE UP.docx` — consistent structure: `Project Name:` / body paragraph / `Client Name:` (or `Client:`) / `Project Area:` / `Project Status:`.
- 0–6 JPG photos (8 folders have zero photos: BPATC, Final Report - N-DOHS, Ideal Zone Final, Mirpur Paikpara, Mohila Building_SHOHAN, NEW Format Final (Al-Helal), Final Report BNM, Final Report NBR_CTG).
- Source JPGs are large (2–11MB each, ~3.2GB total across all folders).

Docx text has mojibake (`�`) in place of curly quotes — cleaned to proper `"`/`'` when extracting titles/copy.

## Out of scope

- The hardcoded "256 projects completed" stat text (in `content.ts`, `content-bn.ts`, `faq.ts`, `en.ts`) is unrelated marketing copy and stays as-is. SRCL has completed 256 projects total; this migration only organizes data for 40 of them.
- Bangla translations for the new project copy — English-only for now on both `/en` and `/bn`, matching the source docx.
- No test runner in this repo; verification is `npm run build` + manual Playwright check per `CLAUDE.md`.

## Data model change

`Project.image: string` + `imageAlt: string` (singular) becomes:

```typescript
export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  location: string;
  status: ProjectStatus;
  summary: string;
  description?: string;
  images: ProjectImage[]; // 0, 1, or many
  theme: /* existing union, unchanged */;
  districts: DistrictId[];
}
```

`images` can be empty (8 projects), have one entry, or have several. A helper `coverImage(project): ProjectImage | null` returns `images[0] ?? null`, used by every card/list component so the "no photo" fallback rule lives in one place.

Theme defaults to `"infrastructure"` for all 40 (they're PWD/building/hospital/jail feasibility studies) unless a project's content obviously fits another existing theme. `districts` stays `[]` unless the "Project Area" text names a specific district.

## Image pipeline

New one-off script `scripts/migrate-project-images.mjs`:
- For each real project folder, converts every JPG to WebP via `sharp` (resize to 2000px max width, quality 80 — same params as the existing `optimize-images.mjs`).
- Writes to `srcl-web/public/assets/projects/<slug>/1.webp`, `2.webp`, ... in source-listing order.
- Run once manually (`node scripts/migrate-project-images.mjs`), not wired into `npm run` — same pattern as `generate-map-geo.mjs`.

Docx parsing to extract title/body/client/area/status is done directly (Read + regex/paragraph extraction), not via a new project dependency — this is a one-time content migration, not app code.

## Components touched

- **`lib/projects.ts`** — full rewrite: new type, `coverImage()` helper, 40 `Project` entries.
- **`lib/district-projects.ts`** — no code change needed (already iterates `project.districts`, agnostic to image shape).
- **`components/projects/ProjectCard.tsx`** — use `coverImage(project)`; render a Canopy-gradient block with title text (no `<Image>`) when null.
- **`components/projects/ProjectProof.tsx`** (homepage) — same `coverImage()` fallback; also update the hardcoded `PROOF_SLUGS` array to 3 real slugs from the new register (prefer ones with photos, since this is a visual proof section).
- **`components/projects/ProjectRegister.tsx`** (listing page cards) — same `coverImage()` fallback.
- **`components/projects/ProjectGallery.tsx`** (new, client component) — replaces the static banner `<Image>` in the detail page:
  - 0 images → gradient banner with title overlay, no arrows.
  - 1 image → static `<Image>`, no arrows.
  - 2+ images → crossfade slider (Motion), left/right arrow buttons with `aria-label`, keyboard-operable, disables the transition (shows a hard cut) under `prefers-reduced-motion` per repo convention.
- **`app/[lang]/projects/[slug]/page.tsx`** — swap the hardcoded banner `<Image>` block for `<ProjectGallery images={project.images} title={project.title} />`.

## Verification

1. `npm run build` — type-checks the new `Project` shape across all consumers and prerenders all 40 × 2 locale detail routes.
2. Dev server + Playwright: visit `/en/projects` (register/listing), a photo-less project detail page (gradient banner, no arrows), a single-photo project (static image, no arrows), and a multi-photo project (arrows work, keyboard accessible). Check homepage `ProjectProof` section renders 3 valid cards. Resize to 1440/768/375.
