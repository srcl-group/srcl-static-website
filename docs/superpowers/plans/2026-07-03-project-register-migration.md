# Project Register Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace `lib/projects.ts`'s ~200-entry project register with 40 real projects sourced from `Projects-details/` at the repo root, convert their source JPGs to WebP, and give multi-photo projects an arrow-driven slider on their detail page banner.

**Architecture:** A one-off image-conversion script writes WebP files into `srcl-web/public/assets/projects/<slug>/`. `lib/projects.ts` is rewritten with a new `images: ProjectImage[]` field (replacing the old singular `image`/`imageAlt`) and a `coverImage()` helper. Three existing card/list components and the detail page adopt the new shape; a new `ProjectGallery` client component renders the slider (2+ images), a static image (1 image), or a gradient banner (0 images).

**Tech Stack:** Next.js 16 (App Router, RSC), TypeScript, `sharp` (already a devDependency via `optimize-images.mjs`), Motion (`motion/react`, already used throughout for `Reveal` etc.), Tailwind v4 Canopy design tokens.

## Global Constraints

- Source of truth for spec: `docs/superpowers/specs/2026-07-03-project-register-migration-design.md`.
- Exclude `Projects-details/ROW FILE (1-20)` and `ROW FILE (21-41)` — duplicate docx backups, not projects.
- The "256 projects completed" stat text (`lib/content.ts`, `lib/content-bn.ts`, `lib/faq.ts`, `lib/i18n/en.ts`) is out of scope — do not touch.
- No Bangla translation work for the new project copy — English text on both `/en` and `/bn`.
- No test runner in this repo. Verification = `npm run build` (type-checks + prerenders every route) + manual Playwright/dev-server check per `CLAUDE.md`.
- `params` is async in Next 16 — do not change that pattern in `[slug]/page.tsx`.
- Every animation needs a `prefers-reduced-motion` fallback (repo convention, see `components/ui/Reveal.tsx`).
- No em-dashes in visible copy (repo convention) — use periods, commas, or middots `·`.
- Filenames must be lowercase (Windows/Linux case-sensitivity gotcha noted in root `CLAUDE.md`).
- Run all commands from `srcl-web/` (that's the actual git repo root, not the parent `SRCL/` directory).

---

### Task 1: Convert source photos to WebP

**Files:**
- Create: `scripts/migrate-project-images.mjs`
- Output: `public/assets/projects/<slug>/1.webp`, `2.webp`, ... for each of the 40 projects that have source photos (32 of the 40; 8 have none)

**Interfaces:**
- Consumes: raw JPGs under `../Projects-details/<folder>/*.jpg|*.JPG` (relative to `srcl-web/`, i.e. the sibling root-level `Projects-details` directory)
- Produces: `public/assets/projects/<slug>/N.webp` files, referenced by `lib/projects.ts` in Task 2. The **slug→folder mapping** below is the single source of truth both this script and Task 2 must use verbatim.

**Slug → source folder mapping (order = image display order, use directory listing order matching each folder's files sorted alphabetically):**

```javascript
export const PROJECT_FOLDERS = [
  { slug: "women-development-complexes-khulna-rajshahi-chattogram-gopalganj", folder: "4 Div Mohila Final" },
  { slug: "women-affairs-district-complexes-phase-1", folder: "7 zilla final Report" },
  { slug: "acc-divisional-offices-khulna-rangpur-rajshahi-barishal-sylhet", folder: "ACC_final" },
  { slug: "azimpur-residential-buildings-zone-c", folder: "Azimpur zone-C" },
  { slug: "azimpur-residential-flats-zone-d", folder: "Azimpur zone-D" },
  { slug: "bpatc-12-storied-building-dhaka", folder: "BPATC" },
  { slug: "bpsc-secretariat-building-2-security-printing-press", folder: "BPSC Final Report" },
  { slug: "customs-complex-rangpur", folder: "Castoms House -Rangpur Report" },
  { slug: "dormitory-buildings-field-administration-phase-1", folder: "DB Full Report" },
  { slug: "dhaka-medical-college-reconstruction", folder: "DMC Report" },
  { slug: "karnaphuli-100-bed-upazila-health-complex", folder: "Feasibility Kornofuly 100 Bed Hospital" },
  { slug: "rajshahi-central-jail-reconstruction", folder: "Final Central Jail Rajshahi" },
  { slug: "dnc-divisional-offices-testing-laboratories", folder: "Final DNC- Testing Leboretory" },
  { slug: "narayanganj-dohs-flat-construction", folder: "Final Report - N-DOHS" },
  { slug: "sports-directorate-physical-education-college-mohammadpur", folder: "Final Report - Physical" },
  { slug: "national-museum-complex-shahbag", folder: "Final Report BNM" },
  { slug: "dnc-district-offices-phase-1", folder: "Final Report DNC" },
  { slug: "kachari-ponds-restoration-mymensingh-division", folder: "Final Report Jolmohal" },
  { slug: "chattogram-tax-building-nbr", folder: "Final Report NBR_CTG" },
  { slug: "central-human-resource-development-center-savar", folder: "Final Report_Human_" },
  { slug: "passport-personalization-complex-2-uttara", folder: "Final report passport office" },
  { slug: "employees-welfare-board-commercial-building-motijheel", folder: "Full Report_motijhil kormochari" },
  { slug: "hathazari-600-bed-general-hospital", folder: "Hathazari 600 Bed Hospital Draft Report" },
  { slug: "motijheel-ideal-zone-residential-buildings", folder: "Ideal Zone Final" },
  { slug: "khulna-customs-vat-infrastructure", folder: "KHULNA VAT  REPORT" },
  { slug: "karmasangsthan-bank-building", folder: "Kormoshongshtan Bank" },
  { slug: "kurigram-district-jail-reconstruction", folder: "Kurigram jail Report" },
  { slug: "mirpur-tolarbag-paikpara-residential-pwd-complex", folder: "Mirpur Paikpara" },
  { slug: "women-affairs-training-academy-auditorium-daycare", folder: "Mohila Building_SHOHAN" },
  { slug: "motijheel-al-helal-zone-residential-building", folder: "NEW Format Final (Al-Helal)" },
  { slug: "nioh-vertical-expansion-eye-hospital", folder: "NIOH" },
  { slug: "national-youth-development-institute-savar", folder: "National (Youth) Final Compile" },
  { slug: "nilphamari-bangladesh-china-friendship-hospital", folder: "Nilphamari 1000 Bed Hospital" },
  { slug: "new-pwd-building-segunbagicha", folder: "PWD Updated" },
  { slug: "rangpur-zone-district-highways-upgrade-phase-2", folder: "RANNGPUR Zilla Road Final Reprot" },
  { slug: "supreme-court-record-building", folder: "Report Supreme Court" },
  { slug: "thakurgaon-district-jail", folder: "Report Thakurgaon jail" },
  { slug: "barishal-divisional-commissioner-office", folder: "Review_Barisal Commissioner Building" },
  { slug: "berc-building-sher-e-bangla-nagar", folder: "UPDATE BERC Building Final Report" },
  { slug: "supreme-court-20-storey-administrative-building", folder: "supreme court Admin building" },
];
```

Note: `bpatc-12-storied-building-dhaka`, `narayanganj-dohs-flat-construction`, `national-museum-complex-shahbag`, `motijheel-ideal-zone-residential-buildings`, `mirpur-tolarbag-paikpara-residential-pwd-complex`, `women-affairs-training-academy-auditorium-daycare`, `motijheel-al-helal-zone-residential-building`, and `chattogram-tax-building-nbr` have **zero source photos** — the script must simply produce no output directory for these (no error).

- [ ] **Step 1: Write the migration script**

```javascript
// scripts/migrate-project-images.mjs
/**
 * One-off migration: converts source JPGs from ../Projects-details/<folder>/
 * into WebP files under public/assets/projects/<slug>/N.webp.
 * Not wired into npm scripts — run manually once.
 *
 *   node scripts/migrate-project-images.mjs
 */
import { readdir, mkdir } from "node:fs/promises";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_ROOT = join(ROOT, "..", "Projects-details");
const DEST_ROOT = join(ROOT, "public", "assets", "projects");
const MAX_WIDTH = 2000;
const QUALITY = 80;

const PROJECT_FOLDERS = [
  { slug: "women-development-complexes-khulna-rajshahi-chattogram-gopalganj", folder: "4 Div Mohila Final" },
  { slug: "women-affairs-district-complexes-phase-1", folder: "7 zilla final Report" },
  { slug: "acc-divisional-offices-khulna-rangpur-rajshahi-barishal-sylhet", folder: "ACC_final" },
  { slug: "azimpur-residential-buildings-zone-c", folder: "Azimpur zone-C" },
  { slug: "azimpur-residential-flats-zone-d", folder: "Azimpur zone-D" },
  { slug: "bpatc-12-storied-building-dhaka", folder: "BPATC" },
  { slug: "bpsc-secretariat-building-2-security-printing-press", folder: "BPSC Final Report" },
  { slug: "customs-complex-rangpur", folder: "Castoms House -Rangpur Report" },
  { slug: "dormitory-buildings-field-administration-phase-1", folder: "DB Full Report" },
  { slug: "dhaka-medical-college-reconstruction", folder: "DMC Report" },
  { slug: "karnaphuli-100-bed-upazila-health-complex", folder: "Feasibility Kornofuly 100 Bed Hospital" },
  { slug: "rajshahi-central-jail-reconstruction", folder: "Final Central Jail Rajshahi" },
  { slug: "dnc-divisional-offices-testing-laboratories", folder: "Final DNC- Testing Leboretory" },
  { slug: "narayanganj-dohs-flat-construction", folder: "Final Report - N-DOHS" },
  { slug: "sports-directorate-physical-education-college-mohammadpur", folder: "Final Report - Physical" },
  { slug: "national-museum-complex-shahbag", folder: "Final Report BNM" },
  { slug: "dnc-district-offices-phase-1", folder: "Final Report DNC" },
  { slug: "kachari-ponds-restoration-mymensingh-division", folder: "Final Report Jolmohal" },
  { slug: "chattogram-tax-building-nbr", folder: "Final Report NBR_CTG" },
  { slug: "central-human-resource-development-center-savar", folder: "Final Report_Human_" },
  { slug: "passport-personalization-complex-2-uttara", folder: "Final report passport office" },
  { slug: "employees-welfare-board-commercial-building-motijheel", folder: "Full Report_motijhil kormochari" },
  { slug: "hathazari-600-bed-general-hospital", folder: "Hathazari 600 Bed Hospital Draft Report" },
  { slug: "motijheel-ideal-zone-residential-buildings", folder: "Ideal Zone Final" },
  { slug: "khulna-customs-vat-infrastructure", folder: "KHULNA VAT  REPORT" },
  { slug: "karmasangsthan-bank-building", folder: "Kormoshongshtan Bank" },
  { slug: "kurigram-district-jail-reconstruction", folder: "Kurigram jail Report" },
  { slug: "mirpur-tolarbag-paikpara-residential-pwd-complex", folder: "Mirpur Paikpara" },
  { slug: "women-affairs-training-academy-auditorium-daycare", folder: "Mohila Building_SHOHAN" },
  { slug: "motijheel-al-helal-zone-residential-building", folder: "NEW Format Final (Al-Helal)" },
  { slug: "nioh-vertical-expansion-eye-hospital", folder: "NIOH" },
  { slug: "national-youth-development-institute-savar", folder: "National (Youth) Final Compile" },
  { slug: "nilphamari-bangladesh-china-friendship-hospital", folder: "Nilphamari 1000 Bed Hospital" },
  { slug: "new-pwd-building-segunbagicha", folder: "PWD Updated" },
  { slug: "rangpur-zone-district-highways-upgrade-phase-2", folder: "RANNGPUR Zilla Road Final Reprot" },
  { slug: "supreme-court-record-building", folder: "Report Supreme Court" },
  { slug: "thakurgaon-district-jail", folder: "Report Thakurgaon jail" },
  { slug: "barishal-divisional-commissioner-office", folder: "Review_Barisal Commissioner Building" },
  { slug: "berc-building-sher-e-bangla-nagar", folder: "UPDATE BERC Building Final Report" },
  { slug: "supreme-court-20-storey-administrative-building", folder: "supreme court Admin building" },
];

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png"]);

async function convertProject({ slug, folder }) {
  const srcDir = join(SOURCE_ROOT, folder);
  let entries;
  try {
    entries = await readdir(srcDir);
  } catch {
    console.warn(`skip (folder not found): ${folder}`);
    return;
  }

  const images = entries
    .filter((name) => IMAGE_EXTS.has(extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));

  if (images.length === 0) {
    console.log(`no photos: ${slug}`);
    return;
  }

  const destDir = join(DEST_ROOT, slug);
  await mkdir(destDir, { recursive: true });

  let i = 0;
  for (const name of images) {
    i += 1;
    const src = join(srcDir, name);
    const dest = join(destDir, `${i}.webp`);
    await sharp(src, { failOn: "none" })
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(dest);
    console.log(`  ${slug}/${i}.webp  <-  ${folder}/${name}`);
  }
}

async function main() {
  for (const entry of PROJECT_FOLDERS) {
    await convertProject(entry);
  }
  console.log("done");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

- [ ] **Step 2: Run the script**

Run: `node scripts/migrate-project-images.mjs`

Expected: console lines for each of the 32 projects with photos (`<slug>/1.webp <- <folder>/<file>`, etc.), and `no photos: <slug>` for the 8 without, ending in `done`. No errors.

- [ ] **Step 3: Verify output on disk**

Run: `ls public/assets/projects | wc -l`

Expected: `32` (one directory per project that had photos).

- [ ] **Step 4: Commit**

```bash
git add scripts/migrate-project-images.mjs public/assets/projects
git commit -m "chore: convert project photos to webp for new project register"
```

---

### Task 2: Rewrite `lib/projects.ts` with the new data model and 40 projects

**Files:**
- Modify: `lib/projects.ts` (full rewrite)

**Interfaces:**
- Produces: `export interface ProjectImage { src: string; alt: string }`, `export interface Project { slug, title, client, location, status, summary, description?, images: ProjectImage[], theme, districts }`, `export function coverImage(project: Project): ProjectImage | null`, `export const PROJECTS: readonly Project[]`, and the existing `getProject(slug)`, `projectsByTheme(theme)` helpers (signatures unchanged) — every downstream task (3-6) depends on these exact names.
- Consumes: WebP paths produced by Task 1 (`/assets/projects/<slug>/N.webp`), the slug→folder mapping from Task 1, and the district IDs defined in `lib/bd-geo.ts`'s `DistrictId` union (already imported today).

**Data table (folder → title / client / location / status / summary / description / theme / districts), cleaned of docx mojibake, ready to transcribe into the file:**

| # | slug | title | client | location | status | theme | districts |
|---|---|---|---|---|---|---|---|
| 1 | women-development-complexes-khulna-rajshahi-chattogram-gopalganj | Construction of Women Development Complexes in the Divisional District Towns of Khulna, Rajshahi and Chattogram, and in Gopalganj District | Department of Women Affairs, Ministry of Women and Children Affairs, Bangladesh | Khulna, Rajshahi, and Chattogram Divisional District Headquarters, and Gopalganj District | completed | infrastructure | [] |
| 2 | women-affairs-district-complexes-phase-1 | Construction of District-Level Complexes for the Department of Women Affairs (1st Phase) | Department of Women Affairs, Ministry of Women and Children Affairs, Bangladesh | Narail, Dinajpur, Thakurgaon, Manikganj, Feni, and Sirajganj districts | completed | infrastructure | [] |
| 3 | acc-divisional-offices-khulna-rangpur-rajshahi-barishal-sylhet | Construction of New Buildings for the Khulna, Rangpur, Rajshahi, Barishal and Sylhet Divisional Offices of the Anti-Corruption Commission, and Vertical Extension of the Mymensingh Divisional Office | Anti-Corruption Commission (ACC), Bangladesh | Khulna, Rangpur, Rajshahi, Barishal, Sylhet, and Mymensingh Divisions | completed | infrastructure | [] |
| 4 | azimpur-residential-buildings-zone-c | Construction of Multi-Storied Residential Buildings for Government Officers and Employees at Azimpur, Dhaka (Zone-C) | Public Works Department (PWD) | Azimpur, New Market, Dhaka, Bangladesh | completed | infrastructure | ["dhaka"] |
| 5 | azimpur-residential-flats-zone-d | Construction of Multi-Storied Residential Flats for Government Employees inside Azimpur Government Colony, Dhaka (Zone-D) | Public Works Department (PWD), Ministry of Housing and Public Works | Azimpur Government Colony, New Market, Dhaka, Bangladesh | completed | infrastructure | ["dhaka"] |
| 6 | bpatc-12-storied-building-dhaka | Construction of a 12-Storied Building for RPATC, Dhaka | Bangladesh Public Administration Training Centre (BPATC) & Public Works Department (PWD) | 49, New Eskaton, Dhaka, Bangladesh | completed | infrastructure | ["dhaka"] |
| 7 | bpsc-secretariat-building-2-security-printing-press | Construction of Bangladesh Public Service Commission Secretariat Building-2 and Establishment of Security Printing Press | Bangladesh Public Service Commission (BPSC) | Agargaon, Sher-e-Bangla Nagar, Dhaka-1207, Bangladesh | completed | infrastructure | ["dhaka"] |
| 8 | customs-complex-rangpur | Construction of Customs Complex including Administrative Building and Other Facilities for the Customs, Excise and VAT Commissionerate, Rangpur | Customs, Excise and VAT Commissionerate, Rangpur | Rangpur Sadar Upazila, Rangpur | completed | infrastructure | ["rangpur"] |
| 9 | dormitory-buildings-field-administration-phase-1 | Construction of Dormitory Buildings for Male and Female Officers Working in Field Administration (1st Phase) | Internal Resources Division (IRD), Ministry of Finance, Government of Bangladesh | Selected districts under Dhaka, Khulna, Barishal, Rajshahi, Rangpur, and Chattogram Divisions, Bangladesh | completed | infrastructure | [] |
| 10 | dhaka-medical-college-reconstruction | Replacement and Reconstruction of Unusable Structures of Dhaka Medical College | Directorate General of Medical Education (DGME) | Bakshibazar, Lalbagh, Dhaka South City Corporation, Dhaka, Bangladesh | completed | infrastructure | ["dhaka"] |
| 11 | karnaphuli-100-bed-upazila-health-complex | Construction of 100-Bed Upazila Health Complex Project at Karnaphuli, Chattogram | Directorate General of Health Services (DGHS), Health Services Division, Ministry of Health and Family Welfare | Karnaphuli Upazila, Chattogram District, Bangladesh | completed | infrastructure | ["chattogram"] |
| 12 | rajshahi-central-jail-reconstruction | Rajshahi Central Jail Reconstruction | Department of Prisons, Ministry of Home Affairs, Government of Bangladesh | Rajshahi Central Jail, Rajshahi District, Rajshahi Division, Bangladesh | completed | infrastructure | ["rajshahi"] |
| 13 | dnc-divisional-offices-testing-laboratories | Construction of Divisional Offices of the Department of Narcotics Control with Testing Laboratories in Three Divisions: Khulna, Rangpur and Mymensingh | Department of Narcotics Control (DNC), Security Services Division, Ministry of Home Affairs | Khulna, Rangpur, and Mymensingh Divisions | completed | infrastructure | [] |
| 14 | narayanganj-dohs-flat-construction | Feasibility Study for the Narayanganj DOHS Flat Construction | Bangladesh Foundry and Engineering Works Limited (BFEW) | Purba Isdair, Chashara, Narayanganj, Bangladesh | completed | infrastructure | ["narayanganj"] |
| 15 | sports-directorate-physical-education-college-mohammadpur | Construction of the Administrative Building of the Directorate of Sports, Academic Building of the Physical Education College, and Other Ancillary Buildings at the Government Physical Education College Campus in Mohammadpur | Department of Sports, Ministry of Youth and Sports | Government Physical Education College Campus, Mohammadpur, Dhaka | completed | infrastructure | ["dhaka"] |
| 16 | national-museum-complex-shahbag | Feasibility Study for Establishment of National Museum Complex at Dhaka | Bangladesh National Museum, Ministry of Cultural Affairs | Shahbag, Dhaka, Bangladesh | completed | infrastructure | ["dhaka"] |
| 17 | dnc-district-offices-phase-1 | Construction of District Offices of the Department of Narcotics Control (1st Phase) | Department of Narcotics Control (DNC), Ministry of Home Affairs, Government of Bangladesh | Faridpur, Cumilla, Barishal, Pabna, Naogaon, and Lalmonirhat Districts, Bangladesh | completed | infrastructure | [] |
| 18 | kachari-ponds-restoration-mymensingh-division | Renovation and Excavation of Kachari Ponds Adjacent to Upazila Land Offices and Union Land Offices, and Other Excavatable and Leasable Government Water Bodies in Mymensingh Division | Ministry of Land, Government of the People's Republic of Bangladesh | Mymensingh Division (Mymensingh, Netrokona, Jamalpur, Sherpur Districts), Bangladesh | completed | infrastructure | [] |
| 19 | chattogram-tax-building-nbr | Construction of Chattogram Tax Building | National Board of Revenue (NBR) | Agrabad, Chattogram, Bangladesh | completed | infrastructure | ["chattogram"] |
| 20 | central-human-resource-development-center-savar | Strengthening and Modernization of Central Human Resource Development Center | Department of Youth Development | Baroigram, Rajfulbaria, Savar, Dhaka | completed | infrastructure | ["dhaka"] |
| 21 | passport-personalization-complex-2-uttara | Construction of a Multi-Storied Building for Passport Personalization Complex-2 at Uttara | Security Services Division, Ministry of Home Affairs | Uttara (Sector 16), Dhaka North City Corporation, Dhaka | completed | infrastructure | ["dhaka"] |
| 22 | employees-welfare-board-commercial-building-motijheel | Construction Project of a 15-Storey Commercial Building with One Semi-Basement and Two Basements for the Bangladesh Employees Welfare Board | Bangladesh Employees Welfare Board | AGB Colony, Motijheel, Dhaka-1222, Bangladesh | completed | infrastructure | ["dhaka"] |
| 23 | hathazari-600-bed-general-hospital | Construction of a 600-Bed General Hospital, Nursing Institute and Regional Health Management Training Center at Hathazari, Chattogram | Directorate General of Health Services (DGHS), Ministry of Health and Family Welfare, Government of Bangladesh | Hathazari, Chattogram, Bangladesh | completed | infrastructure | ["chattogram"] |
| 24 | motijheel-ideal-zone-residential-buildings | Construction of Multi-Storey Residential Buildings for Government Employees at Motijheel Ideal Zone | Public Works Department (PWD) | Motijheel Government Colony, Ideal Zone, Motijheel, Dhaka, Bangladesh | completed | infrastructure | ["dhaka"] |
| 25 | khulna-customs-vat-infrastructure | Khulna Customs and VAT Infrastructure Development Project | Customs, Excise and VAT Commissionerate, Khulna | Khalishpur, Khulna, Bangladesh | completed | infrastructure | ["khulna"] |
| 26 | karmasangsthan-bank-building | Construction of the Employment Bank Building | Karmasangsthan Bank and Public Works Department | 01 RAJUK Avenue, Motijheel, Dhaka | completed | infrastructure | ["dhaka"] |
| 27 | kurigram-district-jail-reconstruction | Reconstruction of Kurigram District Jail | Security Services Division, Ministry of Home Affairs | Kurigram District, Rangpur Division, Bangladesh | completed | infrastructure | ["kurigram"] |
| 28 | mirpur-tolarbag-paikpara-residential-pwd-complex | Construction of Multi-Storied Residential Buildings for Government Officers and Employees and Public Works Office Complex cum Dormitory Building at Mirpur Tolarbag and Paikpara, Dhaka | Public Works Department (PWD) | Tolarbag and Paikpara, Mirpur, Dhaka | completed | infrastructure | ["dhaka"] |
| 29 | women-affairs-training-academy-auditorium-daycare | Construction of Permanent Buildings for the Training Academy, Auditorium, and Daycare Center of the Department of Women Affairs | Department of Women Affairs | Dhaka, Bangladesh | completed | infrastructure | ["dhaka"] |
| 30 | motijheel-al-helal-zone-residential-building | Construction of Multi-Storey Residential Building for Government Officials at Motijheel Al-Helal Zone | Ministry of Housing and Public Works / PWD | Motijheel Government Colony, Al-Helal Zone, Dhaka | completed | infrastructure | ["dhaka"] |
| 31 | nioh-vertical-expansion-eye-hospital | Vertical Expansion and Upgradation of the National Institute of Ophthalmology and Hospital to International Standard | Directorate General of Health Services (DGHS) | Sher-e-Bangla Nagar, Dhaka, Bangladesh | completed | infrastructure | ["dhaka"] |
| 32 | national-youth-development-institute-savar | Construction of National Youth Development Institute Building | Department of Youth Development | Rajfulbaria, Savar, Dhaka | completed | infrastructure | ["dhaka"] |
| 33 | nilphamari-bangladesh-china-friendship-hospital | Establishment of a 1000 Bed Bangladesh-China Friendship General Hospital to Provide Advanced Medical Services | Directorate General of Health Services (DGHS) | Nilphamari Sadar, Nilphamari, Rangpur Division, Bangladesh | completed | infrastructure | ["nilfamari"] |
| 34 | new-pwd-building-segunbagicha | Construction of New Public Works Building | Public Works Department (PWD) | Segunbagicha, Dhaka | completed | infrastructure | ["dhaka"] |
| 35 | rangpur-zone-district-highways-upgrade-phase-2 | Upgrading District Highways to Proper Standards and Width Project (Rangpur Zone) (2nd Phase) | Roads and Highways Department (RHD) | Rangpur and Rajshahi Divisions, Bangladesh | completed | infrastructure | [] |
| 36 | supreme-court-record-building | Construction of a Record Building for the Supreme Court of Bangladesh | Bangladesh Supreme Court | Ramna, Dhaka | completed | infrastructure | ["dhaka"] |
| 37 | thakurgaon-district-jail | Construction of Thakurgaon District Jail Project | Department of Prisons, Ministry of Home Affairs | Thakurgaon District, Rangpur Division, Bangladesh | completed | infrastructure | ["thakurgaon"] |
| 38 | barishal-divisional-commissioner-office | Construction of the Office of the Divisional Commissioner, Barishal | Ministry of Public Administration | Barishal Sadar, Barishal District, Bangladesh | completed | infrastructure | ["barishal"] |
| 39 | berc-building-sher-e-bangla-nagar | Construction of Bangladesh Energy Regulatory Commission (BERC) Building | Energy and Mineral Resources Division | Sher-e-Bangla Nagar, Dhaka | completed | infrastructure | ["dhaka"] |
| 40 | supreme-court-20-storey-administrative-building | Construction of a 20-Storey Administrative Building at the Supreme Court of Bangladesh | Bangladesh Supreme Court | Ramna, Dhaka | completed | infrastructure | ["dhaka"] |

**Summary/description text:** use each project's cleaned docx body paragraph verbatim (already given in full in the Task 1 discovery — the implementer should re-read `Projects-details/<folder>/OVERVIEW WRITE UP.docx` for the exact paragraph text, or use the already-extracted JSON at the path noted below) as the `description`; write a 1-sentence `summary` that restates the scope (client + core deliverable + location), matching the existing style in the current `lib/projects.ts` (e.g. `"Feasibility study for X to Y for the Z."`). Clean all `"..."`-mojibake (`�`) into proper `"`/`'`.

A pre-extracted JSON dump of all 40 projects' full paragraph text and image filenames is available at:
`C:\Users\DFIT\AppData\Local\Temp\claude\f--Work-Station-SRCL\0f14413d-79ee-4c4e-b43e-eddb84fec628\scratchpad\projects_raw.json`
(read this file to get exact докx paragraph text instead of re-parsing the docx files).

**`imageAlt`/`images[].alt` text:** write one descriptive alt per photo, e.g. `"Site photo from the <short project descriptor>, image N."` — avoid restating the full title verbatim (screen-reader repetition); keep under ~120 characters.

- [ ] **Step 1: Write the new `lib/projects.ts`**

Replace the entire file. Structure:

```typescript
/**
 * SRCL project register. Sourced from Projects-details/ overview write-ups
 * (name, client, location, status, description) — no fabricated facts.
 * `summary` restates the real scope for cards. `images` is empty for
 * projects with no source photography (renders a gradient banner instead).
 * Pure data (RSC-safe), JSX-free.
 */

import type { DistrictId } from "./bd-geo";

export type ProjectStatus = "ongoing" | "completed";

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
  /** Short factual restatement of scope for list cards. */
  summary: string;
  /** Full write-up body paragraph, where available. */
  description?: string;
  /** Photos converted from the source docx folder. Empty when none exist. */
  images: ProjectImage[];
  /** Theme key used to relate projects to expertise divisions. */
  theme:
    | "water"
    | "river"
    | "climate"
    | "ecology"
    | "agriculture"
    | "gis"
    | "remote-sensing"
    | "infrastructure"
    | "socio-economic";
  /** Districts this project touches. Empty for nationwide / multi-region programmes. */
  districts: DistrictId[];
}

function images(slug: string, count: number): ProjectImage[] {
  return Array.from({ length: count }, (_, i) => ({
    src: `/assets/projects/${slug}/${i + 1}.webp`,
    alt: `Site photo from the ${slug.replace(/-/g, " ")} project, image ${i + 1}.`,
  }));
}

export const PROJECTS: readonly Project[] = [
  {
    slug: "women-development-complexes-khulna-rajshahi-chattogram-gopalganj",
    title:
      "Construction of Women Development Complexes in the Divisional District Towns of Khulna, Rajshahi and Chattogram, and in Gopalganj District",
    client: "Department of Women Affairs, Ministry of Women and Children Affairs, Bangladesh",
    location: "Khulna, Rajshahi, and Chattogram Divisional District Headquarters, and Gopalganj District",
    status: "completed",
    summary:
      "Construction of modern women development complexes with vocational training and daycare facilities across Khulna, Rajshahi, Chattogram, and Gopalganj for the Department of Women Affairs.",
    description:
      "The \"Construction of Women Development Complexes\" project aims to accelerate gender equality and economic inclusion across key regions in Bangladesh. Implemented by the Department of Women Affairs, this initiative will establish modern facilities providing market-driven vocational training for disadvantaged and low-educated women. The complexes will also feature safe, integrated daycare centers to support working mothers entering the workforce. Budgeted at BDT 29,023.15 lakh, the project runs from July 2022 to June 2025.",
    images: images("women-development-complexes-khulna-rajshahi-chattogram-gopalganj", 2),
    theme: "infrastructure",
    districts: [],
  },
  // ... remaining 39 entries follow the same shape, one per row of the data
  // table above. Use `images("<slug>", N)` where N is the photo count from
  // Task 1's PROJECT_FOLDERS mapping (0 for the 8 photo-less projects, in
  // which case pass `images("<slug>", 0)` which returns `[]`).
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function projectsByTheme(theme: Project["theme"]): Project[] {
  return PROJECTS.filter((p) => p.theme === theme);
}

/** First image, or null when the project has no photography. */
export function coverImage(project: Project): ProjectImage | null {
  return project.images[0] ?? null;
}
```

Fill in all 40 entries per the data table above, each using real `description` text transcribed (mojibake-cleaned) from `projects_raw.json`, and `images("<slug>", N)` with N matching the verified photo count below (computed directly from each folder's file listing in `projects_raw.json`):

- **0 photos (8):** bpatc-12-storied-building-dhaka, narayanganj-dohs-flat-construction, national-museum-complex-shahbag, chattogram-tax-building-nbr, motijheel-ideal-zone-residential-buildings, mirpur-tolarbag-paikpara-residential-pwd-complex, women-affairs-training-academy-auditorium-daycare, motijheel-al-helal-zone-residential-building
- **1 photo (3):** azimpur-residential-buildings-zone-c, khulna-customs-vat-infrastructure, karmasangsthan-bank-building
- **2 photos (16):** women-development-complexes-khulna-rajshahi-chattogram-gopalganj, women-affairs-district-complexes-phase-1, azimpur-residential-flats-zone-d, bpsc-secretariat-building-2-security-printing-press, customs-complex-rangpur, karnaphuli-100-bed-upazila-health-complex, sports-directorate-physical-education-college-mohammadpur, dnc-district-offices-phase-1, passport-personalization-complex-2-uttara, employees-welfare-board-commercial-building-motijheel, kurigram-district-jail-reconstruction, nioh-vertical-expansion-eye-hospital, rangpur-zone-district-highways-upgrade-phase-2, barishal-divisional-commissioner-office, berc-building-sher-e-bangla-nagar, supreme-court-20-storey-administrative-building
- **3 photos (9):** acc-divisional-offices-khulna-rangpur-rajshahi-barishal-sylhet, dormitory-buildings-field-administration-phase-1, dhaka-medical-college-reconstruction, rajshahi-central-jail-reconstruction, central-human-resource-development-center-savar, national-youth-development-institute-savar, nilphamari-bangladesh-china-friendship-hospital, new-pwd-building-segunbagicha, thakurgaon-district-jail
- **4 photos (2):** hathazari-600-bed-general-hospital, supreme-court-record-building
- **5 photos (1):** dnc-divisional-offices-testing-laboratories
- **6 photos (1):** kachari-ponds-restoration-mymensingh-division

Total: 8 + 3 + 16 + 9 + 2 + 1 + 1 = 40. Every slug in the data table above appears in exactly one bucket; cross-check against Task 1's `PROJECT_FOLDERS` mapping if anything looks off — both derive from the same `projects_raw.json` file listing.

- [ ] **Step 2: Type-check in isolation**

Run: `npx tsc --noEmit -p tsconfig.json 2>&1 | grep -i "lib/projects.ts"`

Expected: no output (no errors referencing `lib/projects.ts`). Errors in *other* files (`ProjectCard.tsx` etc. still using `.image`) are expected at this point and get fixed in Tasks 3-5.

- [ ] **Step 3: Sanity-check slug uniqueness and count**

Run:
```bash
node -e "
const { PROJECTS } = require('./lib/projects.ts');
" 2>&1 || node --experimental-strip-types -e "
import('./lib/projects.ts').then(m => {
  console.log('count:', m.PROJECTS.length);
  console.log('unique slugs:', new Set(m.PROJECTS.map(p => p.slug)).size);
});
"
```

If neither runs directly (ESM/TS loader friction), instead grep-count as a simpler check:

Run: `grep -c "    slug:" lib/projects.ts`

Expected: `40`.

Run: `grep -o "slug: \"[a-z0-9-]*\"" lib/projects.ts | sort -u | wc -l`

Expected: `40` (confirms no duplicate slugs).

- [ ] **Step 4: Commit**

```bash
git add lib/projects.ts
git commit -m "feat: replace project register with 40 real SRCL projects"
```

---

### Task 3: Add the `ProjectGallery` client component

**Files:**
- Create: `components/projects/ProjectGallery.tsx`

**Interfaces:**
- Consumes: `ProjectImage[]` and `title: string` (from `lib/projects.ts`, Task 2).
- Produces: `export function ProjectGallery({ images, title }: { images: ProjectImage[]; title: string })` — a client component rendering (a) a gradient banner when `images.length === 0`, (b) a static `next/image` when `images.length === 1`, (c) an arrow-driven crossfade slider when `images.length >= 2`. Used by Task 6 (`[slug]/page.tsx`).

- [ ] **Step 1: Write the component**

```tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectImage } from "@/lib/projects";

interface ProjectGalleryProps {
  images: ProjectImage[];
  title: string;
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  if (images.length === 0) {
    return (
      <div className="relative mb-14 flex aspect-[21/9] w-full items-end overflow-hidden rounded-lg border border-outline-variant/50 bg-canopy-gradient p-8">
        <h2 className="font-headline-md text-on-primary text-balance">{title}</h2>
      </div>
    );
  }

  if (images.length === 1) {
    return (
      <div className="relative mb-14 aspect-[21/9] w-full overflow-hidden rounded-lg border border-outline-variant/50">
        <Image
          src={images[0].src}
          alt={images[0].alt}
          fill
          sizes="(max-width: 1600px) 100vw, 1520px"
          priority
          className="object-cover"
        />
      </div>
    );
  }

  const goTo = (next: number) => {
    setIndex(((next % images.length) + images.length) % images.length);
  };

  return (
    <div className="relative mb-14 aspect-[21/9] w-full overflow-hidden rounded-lg border border-outline-variant/50">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.4, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={images[index].src}
            alt={images[index].alt}
            fill
            sizes="(max-width: 1600px) 100vw, 1520px"
            priority={index === 0}
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <button
        type="button"
        aria-label="Previous photo"
        onClick={() => goTo(index - 1)}
        className="absolute left-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/80 text-on-surface backdrop-blur-md transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <ChevronLeft className="size-5" aria-hidden />
      </button>
      <button
        type="button"
        aria-label="Next photo"
        onClick={() => goTo(index + 1)}
        className="absolute right-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/80 text-on-surface backdrop-blur-md transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <ChevronRight className="size-5" aria-hidden />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            aria-label={`Go to photo ${i + 1}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
            className={`size-2 rounded-full transition-colors ${
              i === index ? "bg-surface" : "bg-surface/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Type-check**

Run: `npx tsc --noEmit -p tsconfig.json 2>&1 | grep -i "ProjectGallery"`

Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add components/projects/ProjectGallery.tsx
git commit -m "feat: add ProjectGallery slider component for multi-photo project banners"
```

---

### Task 4: Update `ProjectCard.tsx` and `ProjectRegister.tsx` to use `coverImage()`

**Files:**
- Modify: `components/projects/ProjectCard.tsx:22-36`
- Modify: `components/projects/ProjectRegister.tsx:129-137`

**Interfaces:**
- Consumes: `coverImage(project)` from `lib/projects.ts` (Task 2).

- [ ] **Step 1: Update `ProjectCard.tsx`**

Replace the image block (lines 22-36) to handle the null case:

```tsx
import Link from "next/link";
import Image from "next/image";
import { coverImage, type Project } from "@/lib/projects";

const THEME_LABELS: Record<Project["theme"], string> = {
  water: "Water",
  river: "River & Delta",
  climate: "Climate",
  ecology: "Ecology",
  agriculture: "Agriculture",
  gis: "GIS",
  "remote-sensing": "Remote Sensing",
  infrastructure: "Infrastructure",
  "socio-economic": "Socio-Economic",
};

interface ProjectCardProps {
  project: Project;
  href?: string;
}

export function ProjectCard({ project, href }: ProjectCardProps) {
  const cover = coverImage(project);

  const card = (
    <article className="group">
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-outline-variant/50">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-end bg-canopy-gradient p-4">
            <span className="font-label-caps text-on-primary/90">{project.client}</span>
          </div>
        )}
        <span className="absolute left-4 top-4 bg-surface/90 px-3 py-1 font-label-caps text-primary backdrop-blur-md">
          {THEME_LABELS[project.theme]}
        </span>
      </div>

      <h3 className="font-headline-md text-on-surface mt-5 text-balance">
        {project.title}
      </h3>

      <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-1">
        <div>
          <dt className="sr-only">Client</dt>
          <dd className="font-data-label text-on-surface-variant">
            <span className="text-on-surface-variant/60">CLIENT </span>
            {project.client}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Location</dt>
          <dd className="font-data-label text-on-surface-variant">
            <span className="text-on-surface-variant/60">LOCATION </span>
            {project.location}
          </dd>
        </div>
      </dl>
    </article>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {card}
      </Link>
    );
  }

  return card;
}
```

- [ ] **Step 2: Update `ProjectRegister.tsx`**

Find the `import` line for `Project`/`getProject` types near the top of `components/projects/ProjectRegister.tsx` and add `coverImage` to it. Then replace lines 129-137 (the `<Image src={p.image} alt={p.imageAlt} ... />` block):

```tsx
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                {(() => {
                  const cover = coverImage(p);
                  return cover ? (
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex size-full items-end bg-canopy-gradient p-4">
                      <span className="font-label-caps text-on-primary/90">{p.client}</span>
                    </div>
                  );
                })()}
                <span
                  className={`font-label-caps absolute left-4 top-4 px-2.5 py-1 backdrop-blur-sm ${
                    p.status === "ongoing"
                      ? "bg-secondary-container/90 text-on-secondary-container"
                      : "bg-surface/90 text-on-surface-variant"
                  }`}
                >
                  {p.status}
                </span>
              </div>
```

- [ ] **Step 3: Type-check both files**

Run: `npx tsc --noEmit -p tsconfig.json 2>&1 | grep -iE "ProjectCard|ProjectRegister"`

Expected: no output.

- [ ] **Step 4: Commit**

```bash
git add components/projects/ProjectCard.tsx components/projects/ProjectRegister.tsx
git commit -m "refactor: adopt coverImage() fallback in project card and register list"
```

---

### Task 5: Update `ProjectProof.tsx` (homepage proof section)

**Files:**
- Modify: `components/projects/ProjectProof.tsx`

**Interfaces:**
- Consumes: `coverImage()` (Task 2) and 3 real slugs from the new register (must exist in `PROJECTS` after Task 2).

- [ ] **Step 1: Replace `PROOF_SLUGS` with 3 real, photo-backed slugs**

Pick 3 diverse, visually strong projects that have photos (per Task 2's photo-count list): a hospital, a jail/justice building, and a PWD residential project read well as "concrete, verifiable work" per the component's existing doc comment.

In `components/projects/ProjectProof.tsx`, change:

```tsx
const PROOF_SLUGS = [
  "pond-sand-filter-ro-groundwater-salinity-impact",
  "chattogram-coxs-bazar-n1-4-lane",
  "hilip-calip-haor-infrastructure-livelihood",
] as const;
```

to:

```tsx
const PROOF_SLUGS = [
  "hathazari-600-bed-general-hospital",
  "rajshahi-central-jail-reconstruction",
  "supreme-court-record-building",
] as const;
```

- [ ] **Step 2: Update the image block to use `coverImage()`**

Change the import line:

```tsx
import { coverImage, getProject, type Project } from "@/lib/projects";
```

Replace the `<Image src={project.image} alt={project.imageAlt} ... />` block (originally around lines 64-71):

```tsx
                <div className="relative aspect-[16/10] overflow-hidden">
                  {(() => {
                    const cover = coverImage(project);
                    return cover ? (
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex size-full items-end bg-canopy-gradient p-4">
                        <span className="font-label-caps text-on-primary/90">{project.client}</span>
                      </div>
                    );
                  })()}
                </div>
```

Since all 3 chosen slugs have photos, this fallback branch won't actually render for this section today, but keeps the component correct if the curated slugs ever change to a photo-less project.

- [ ] **Step 3: Type-check**

Run: `npx tsc --noEmit -p tsconfig.json 2>&1 | grep -i "ProjectProof"`

Expected: no output.

- [ ] **Step 4: Commit**

```bash
git add components/projects/ProjectProof.tsx
git commit -m "fix: point homepage project proof section at real slugs from the new register"
```

---

### Task 6: Wire `ProjectGallery` into the project detail page

**Files:**
- Modify: `app/[lang]/projects/[slug]/page.tsx:72-81`

**Interfaces:**
- Consumes: `ProjectGallery` (Task 3), `project.images` (Task 2).

- [ ] **Step 1: Swap the banner block**

Add the import near the top (with the other component imports):

```tsx
import { ProjectGallery } from "@/components/projects/ProjectGallery";
```

Replace lines 72-81:

```tsx
          <div className="relative mb-14 aspect-[21/9] w-full overflow-hidden rounded-lg border border-outline-variant/50">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 1600px) 100vw, 1520px"
              priority
              className="object-cover"
            />
          </div>
```

with:

```tsx
          <ProjectGallery images={project.images} title={project.title} />
```

The `Image` import at the top of the file (`import Image from "next/image";`) becomes unused after this change — remove it, since nothing else in this file renders `<Image>`.

- [ ] **Step 2: Verify no other `Image` usage remains in the file**

Run: `grep -n "Image" "app/[lang]/projects/[slug]/page.tsx"`

Expected: only the `ProjectGallery` import/usage line; no leftover `import Image from "next/image"` or `<Image` JSX.

- [ ] **Step 3: Type-check**

Run: `npx tsc --noEmit -p tsconfig.json 2>&1 | grep -i "projects/\[slug\]"`

Expected: no output.

- [ ] **Step 4: Commit**

```bash
git add "app/[lang]/projects/[slug]/page.tsx"
git commit -m "feat: render ProjectGallery slider on the project detail page banner"
```

---

### Task 7: Full build verification and manual QA

**Files:** none (verification only)

**Interfaces:** none — this task validates the integration of Tasks 1-6.

- [ ] **Step 1: Full production build**

Run: `npm run build`

Expected: build succeeds with no TypeScript errors, and prerenders all 40 × 2 locale project detail routes plus the projects listing route. Watch for any residual reference to the old `Project.image`/`imageAlt` fields anywhere in the build output errors.

- [ ] **Step 2: Start dev server**

Run: `npm run dev` (background)

Expected: server starts on `http://localhost:3000`.

- [ ] **Step 3: Visual QA via Playwright — listing page**

Navigate to `http://localhost:3000/en/projects`. Confirm:
- 40 project cards render (search/filter counter shows "40 projects" with no query).
- Cards for photo-less projects (e.g. search "BPATC" equivalent — "12-Storied Building for RPATC") show the gradient fallback block instead of a broken image.
- Cards with photos show the first WebP image.

- [ ] **Step 4: Visual QA — photo-less detail page**

Navigate to `http://localhost:3000/en/projects/bpatc-12-storied-building-dhaka`. Confirm:
- Banner renders as a solid Canopy-gradient block with the project title overlaid, no broken image icon, no arrow buttons.
- Client/location/status detail panel and description render correctly.

- [ ] **Step 5: Visual QA — single-photo detail page**

Navigate to `http://localhost:3000/en/projects/azimpur-residential-buildings-zone-c`. Confirm:
- Banner shows the one static WebP photo, no arrows, no dot indicators.

- [ ] **Step 6: Visual QA — multi-photo detail page slider**

Navigate to `http://localhost:3000/en/projects/kachari-ponds-restoration-mymensingh-division` (6 photos). Confirm:
- Banner shows arrow buttons (left/right) and 6 dot indicators.
- Clicking the right arrow advances to the next photo with a crossfade transition; clicking left wraps back correctly at both ends.
- Clicking a dot jumps directly to that photo.
- Keyboard: Tab to the arrow buttons, press Enter/Space, confirm it advances.

- [ ] **Step 7: Visual QA — homepage proof section**

Navigate to `http://localhost:3000/en`. Scroll to the "Real, named engagements" project proof section. Confirm 3 cards render with real project titles/clients/photos, no broken images, no console errors.

- [ ] **Step 8: Bangla locale spot-check**

Navigate to `http://localhost:3000/bn/projects/kachari-ponds-restoration-mymensingh-division`. Confirm the page renders (English project title/description is expected per the design spec's out-of-scope note), slider still functions, no layout break from Bangla font swap on surrounding UI chrome.

- [ ] **Step 9: Responsive check**

Resize to 1440, 768, and 375 width on the listing page and one multi-photo detail page. Confirm no overflow, arrows remain tappable at 375px.

- [ ] **Step 10: Check browser console for errors**

On each page visited in Steps 3-9, confirm no console errors (missing image 404s, React warnings, hydration mismatches).

- [ ] **Step 11: Final commit (if any fixes were needed during QA)**

If Steps 1-10 required fixes, commit them:

```bash
git add -A
git commit -m "fix: address issues found during project register migration QA"
```

If no fixes were needed, this task ends at Step 10 with nothing to commit.
