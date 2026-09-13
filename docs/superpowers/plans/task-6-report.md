# Task 6: Detail Panel — Report

**Status:** COMPLETE

**File Created:**
- `srcl-web/components/impact/DistrictPanel.tsx` (71 lines)

**Verification:**
- `npx tsc --noEmit`: No errors.

**Implementation Notes:**
- Server component (no `"use client"` directive, as spec).
- Receives `selectedName` (derived at call-site), `projects` (array for selected district), `nationwideCount`, and `strings` (label overrides).
- Renders default prompt when `selectedName` is `null`; otherwise renders district projects list.
- Uses Canopy tokens (`font-title-lg`, `font-body-md`, `font-data-label`, `text-inverse-on-surface`, `border-primary-fixed-dim`).
- Status badge reads `strings.ongoing` / `strings.completed` based on `p.status` value.
- Left-border accent + gap spacing for list items.
- No concerns; code is ready for Task 7 integration.

**Next Step:** Task 7 (DistrictMapClient composition and ImpactMap server wrapper).
