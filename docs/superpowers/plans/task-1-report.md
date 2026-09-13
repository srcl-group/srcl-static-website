# Task 1: Generate District Geometry — Report

**Date:** 2026-06-22  
**Status:** DONE

## Files Created

- `F:\Work Station\SRCL\srcl-web\scripts\generate-map-geo.mjs` — Generator script
- `F:\Work Station\SRCL\srcl-web\lib\bd-geo.ts` — Generated output (64 districts with geometry)

## Execution Summary

### Step 1: Write the generator script
✓ Created `scripts/generate-map-geo.mjs` with:
- Slug rule: lowercase, strip apostrophes, replace non-alphanumerics with `-`, trim
- Path rounding: SVG path numbers rounded to integers for size reduction
- 64-district validation
- TypeScript union type generation
- Output written to `lib/bd-geo.ts`

### Step 2: Run the generator
**Command:** `node scripts/generate-map-geo.mjs`

**Output:**
```
Wrote F:\Work Station\SRCL\srcl-web\lib\bd-geo.ts with 64 districts.
```

### Step 3: Sanity-check the output
**Command:** `node -e "const t=require('fs').readFileSync('lib/bd-geo.ts','utf8'); const keys=[...t.matchAll(/\"([a-z0-9-]+)\":\s*\{ paths:/g)].map(m=>m[1]); console.log('keys',keys.length); console.log('has coxs-bazar', keys.includes('coxs-bazar'));"`

**Output:**
```
keys 64
has coxs-bazar true
```

Verification:
- ✓ 64 district keys present
- ✓ `coxs-bazar` correctly slugified from `Cox's Bazar`

### Step 4: Checkpoint — TypeScript type-check
**Command:** `npx tsc --noEmit -p tsconfig.json`

**Output:**
```
(no errors)
```

✓ Generated file type-checks cleanly
✓ `BD_VIEWBOX`, `DistrictId` union, `DistrictGeo` interface, and `BD_DISTRICT_GEO` constant all properly typed

## Generated File Structure

`lib/bd-geo.ts` contains:
- `BD_VIEWBOX: string` — SVG viewBox attribute from reference asset
- `type DistrictId = "dhaka" | "naogaon" | … | "coxs-bazar"` — 64-member union of lowercase slugs
- `interface DistrictGeo { paths: string[]; label: { x: number; y: number } }` — district polygon + label position
- `BD_DISTRICT_GEO: Record<DistrictId, DistrictGeo>` — lookup table for all 64 districts

## Verification Checklist

- [x] Generator script reads from `../../bd-districts-raw.json` (repo root)
- [x] Slug function correctly handles apostrophes and special characters
- [x] Path data rounded to integers (no decimals)
- [x] Output file has exactly 64 districts
- [x] TypeScript definitions generated correctly
- [x] `coxs-bazar` entry validates correct slugification
- [x] File type-checks with `npx tsc`
- [x] No TypeScript errors

## Concerns

None. Task 1 complete and verified.
