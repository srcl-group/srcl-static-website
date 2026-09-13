# Progress Ledger — District Impact Map

Plan: docs/superpowers/plans/2026-06-22-district-impact-map.md
(No git in this repo; "complete" = implemented + reviewer-approved.)

- [x] Task 1: Generate district geometry (lib/bd-geo.ts) — review clean
- [x] Task 2: District metadata (lib/districts.ts) — review clean
- [x] Task 3: Add districts[] to projects + selectors + validator — review clean (26 active)
- [x] Task 4: i18n map strings — review clean (also updated Dict interface in index.ts)
- [x] Task 5: Presentational SVG map + tooltip — review clean (2 spec-originated minors, see below)
- [x] Task 6: Detail panel — review clean (LOW: unused selectedId prop, below)
- [x] Task 7: Client island + server wrapper + page swap + verification — review clean; build 103 routes; Playwright /en+/bn, desktop+mobile, hover/click/keyboard all verified. Fixed CRITICAL path-rounding bug mid-task.

## Minor findings (for final review)
- Task 1: generate-map-geo.mjs:21 — silent `{x:0,y:0}` fallback for unmatched label slugs; a console.warn would surface future data drift. All 64 matched now, non-blocking.
- Task 5: DistrictMap.tsx aria-label — inner ternary `activeIds.has(id) ? "view projects" : ""` is always truthy (outer guard is `active`); dead branch, always "<name>, view projects". Simplify.
- Task 5: DistrictMap.tsx — onMouseMove/onMouseLeave wired on ALL districts incl. inactive; parent re-renders on every mousemove over 40+ inactive districts (tooltip visually gated, so no artifact). Cheap fix: only wire hover on active districts.
- Task 6: DistrictPanel.tsx:18 — `selectedId` prop destructured but unused (selectedName covers it). Could drop from interface if Task 7 confirms panel never reads the id. (Confirmed unused in Task 7.)
- Task 7 (a11y): focus-visible ring on SVG `<g>` is unreliable across browsers (outlineStyle computed "none"). Keyboard focus + Enter WORK, but the visible focus indicator should be hardened (e.g. style `g:focus-visible path { stroke }` or move focus to a `<path>`/wrapping element). WCAG 2.4.7 concern.
- Task 7 (perf): lib/bd-geo.ts is 886 KB and imported into the client island (`DistrictMapClient`) → ships in the app-page JS bundle. Exceeds web JS budget guidance. Follow-up: lazy-load the map island via next/dynamic, or render SVG server-side + thin client wrapper.
- Product decision (NOT a bug): about/page.tsx now also renders the full interactive ImpactMap (it was a second ImpactBand consumer). User must confirm whether the about page should keep the full map or get a lighter treatment.
