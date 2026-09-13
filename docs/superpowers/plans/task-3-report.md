# Task 3 Report: Add `districts` to projects + derived selectors

## Status

COMPLETE. All steps passed.

## Files Modified / Created

- **Modified:** `srcl-web/lib/projects.ts` — added `import type { DistrictId } from "./bd-geo"` at top; added `districts: DistrictId[]` field to `Project` interface; populated `districts` array on all 31 entries.
- **Created:** `srcl-web/lib/district-projects.ts` — verbatim from spec; exports `getActiveDistrictIds`, `getProjectsByDistrict`, `getNationwideProjects`.
- **Created:** `srcl-web/scripts/validate-map-data.mjs` — verbatim from spec.

## Verification Results

### Validator output (exact)

```
OK: 64 geo districts, 31 projects, 26 active districts.
```

Active district count: **26**

### TypeScript check

```
npx tsc --noEmit
```

No output = no errors. Clean.

## Districts mapping applied to all 31 projects

| # | slug (abbreviated) | location | districts assigned |
|---|---|---|---|
| 1 | environmental-assessment-water-agriculture-rural-development | All over Bangladesh | `[]` |
| 2 | cata-earth-planetary-health-education-feasibility | Coastal Region | `["khulna","shatkhira","bagerhat","patuakhali","borguna","bhola","pirojpur","coxs-bazar"]` |
| 3 | bangladesh-fisheries-survey-system-feasibility | All over Bangladesh | `[]` |
| 4 | reproductive-disease-control-crossbred-cattle-feasibility | All over Bangladesh | `[]` |
| 5 | calf-heifer-rearing-healthcare-management-feasibility | All over Bangladesh | `[]` |
| 6 | kurigram-central-jail-reconstruction-feasibility | Kurigram | `["kurigram"]` |
| 7 | thakurgaon-central-jail-reconstruction-feasibility | Thakurgaon | `["thakurgaon"]` |
| 8 | narcotics-control-divisional-offices-feasibility | Khulna, Mymensingh, Rangpur | `["khulna","mymensingh","rangpur"]` |
| 9 | bpsc-building-2-secure-printing-press-feasibility | Dhaka | `["dhaka"]` |
| 10 | dhaka-medical-college-facilities-reconstruction | Dhaka | `["dhaka"]` |
| 11 | pond-sand-filter-ro-groundwater-salinity-impact | Khulna, Satkhira, Bagerhat | `["khulna","shatkhira","bagerhat"]` |
| 12 | regional-highways-rangpur-phase-2 | Rangpur Zone | `["rangpur"]` |
| 13 | pond-water-bodies-renovation-mymensingh | Mymensingh Division | `["mymensingh","jamalpur","sherpur","netrokona"]` |
| 14 | heart-foundation-academic-building | Dhaka | `["dhaka"]` |
| 15 | chattogram-coxs-bazar-n1-4-lane | Chattogram to Cox's Bazar | `["chattogram","coxs-bazar"]` |
| 16 | berc-building-construction | Dhaka | `["dhaka"]` |
| 17 | union-wise-water-supply-technology-mapping-44-districts | 44 Districts, Bangladesh | `[]` |
| 18 | natural-capital-gis-mapping-forest-management | All Over Bangladesh | `[]` |
| 19 | haor-gender-mainstreaming-study | Haor Region districts | `["sunamganj","habiganj","netrokona","kishorganj","sylhet","brahmanbaria"]` |
| 20 | kachari-pukurs-jolmohals-renovation-feasibility | Mymensingh Division | `["mymensingh","jamalpur","sherpur","netrokona"]` |
| 21 | climate-change-capacity-building-training-module | All over Bangladesh | `[]` |
| 22 | inland-fisheries-ecosystem-stocktaking | Dhaka | `["dhaka"]` |
| 23 | good-aquaculture-practices-cluster-farming-stocktaking | Dhaka | `["dhaka"]` |
| 24 | climate-risk-fisheries-aquaculture-asean-bangladesh | Dhaka | `["dhaka"]` |
| 25 | saip-badc-southern-agricultural-improvement-feasibility | Southern Region | `["khulna","shatkhira","bagerhat","patuakhali","borguna","bhola","pirojpur","coxs-bazar"]` |
| 26 | hilip-calip-haor-infrastructure-livelihood | Haor Region | `["sunamganj","habiganj","netrokona","kishorganj","sylhet","brahmanbaria"]` |
| 27 | n6-belpukur-kathakhali-rajshahi-bypass-4-lane | Rajshahi and Chapainawabganj | `["rajshahi","chapainawabganj"]` |
| 28 | narayanganj-transport-master-plan-eqs | Narayanganj | `["narayanganj"]` |
| 29 | iga-women-training-phase-2 | 431 Upazilas, all over Bangladesh | `[]` |
| 30 | chattogram-tax-building-construction | Chattogram | `["chattogram"]` |
| 31 | redmin-industries-eia | Madhabdi, Narsingdi | `["narsingdi"]` |

## Concerns / Notes

- **Nationwide projects (8 entries):** Projects with "All over Bangladesh", "All Over Bangladesh", "44 Districts, Bangladesh", and "431 Upazilas, all over Bangladesh" locations all received `[]`. These are correctly identified as nationwide by `getNationwideProjects()`.
- **`netrokona` appears in both Mymensingh Division and Haor Region mappings** — this is correct per the spec's mapping table; netrokona is geographically in both.
- **"Dhaka" location for stocktaking reports:** Three fisheries stocktaking reports (entries 22-24) have `location: "Dhaka"` because these are desk studies commissioned in Dhaka. The spec maps "Dhaka" to `["dhaka"]`, which is applied. This is accurate per the spec but note these are not fieldwork projects in Dhaka.
- **26 active districts** is within the expected ~20-25 range from the spec (actual is 26, spec said "roughly 20-25" as an estimate).
