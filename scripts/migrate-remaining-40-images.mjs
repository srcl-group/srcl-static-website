/**
 * One-off migration: converts source JPGs from ../Remaining-40-Projects-details/<folder>/
 * into WebP files under public/assets/projects/<slug>/N.webp.
 * Not wired into npm scripts — run manually once.
 *
 *   node scripts/migrate-remaining-40-images.mjs
 */
import { readdir, mkdir } from "node:fs/promises";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_ROOT = join(ROOT, "..", "Remaining-40-Projects-details");
const DEST_ROOT = join(ROOT, "public", "assets", "projects");
const MAX_WIDTH = 2000;
const QUALITY = 80;
const BANNER_ASPECT = 16 / 9;

const PROJECT_FOLDERS = [
  { slug: "cgm-court-buildings-infrastructure", folder: "2.Final report CGM Court" },
  { slug: "mymensingh-govt-pwd-officers-quarters", folder: "22.10.24mymensingh staff quater" },
  { slug: "coast-guard-residential-buildings-mirpur", folder: "4. Final Draft Report Of Cost Guard" },
  { slug: "bcti-modern-campus-kalyanpur", folder: "BFDI Report 15-04-25 (English Full Report)" },
  { slug: "bishwo-shahitto-kendro-cultural-building", folder: "BSk-Report 21-12-23" },
  { slug: "chowki-court-buildings-judges-residences", folder: "Chowki Adaloth Final report 17.02.24" },
  { slug: "birchandra-public-library-cumilla-town-hall", folder: "Cumilla Library Report 25-2-24" },
  { slug: "drug-rehab-centers-seven-divisional-cities", folder: "DNC- Niromay Kendro Final 19.2.25" },
  { slug: "dnc-training-academy-kushtia", folder: "DNC- training Academy 24-1-24" },
  { slug: "lged-rural-bridge-techno-economic-feasibility", folder: "ECONOMIC_EFFS Report-LBSP 1-04" },
  { slug: "environmental-assessment-cbop-sia-projects", folder: "ENvironment Draft Final_Report" },
  { slug: "integrated-govt-office-buildings-five-districts", folder: "Final Intregated office Building Final Report - 24-03-2024" },
  { slug: "supreme-court-judges-complex-multipurpose-hall", folder: "Final Judge Complex Report (08.07.24)" },
  { slug: "narayanganj-mass-transit-environmental-survey", folder: "Final Report Environmental Survey Report of Narayanganj City Corporation" },
  { slug: "sirajganj-tax-building", folder: "Final Shirajgong NBR  24.8.24" },
  { slug: "fisheries-resources-survey-modernization", folder: "Fisheries Survey Final Report 21.9.25_Final" },
  { slug: "haor-wetlands-department-office-building", folder: "Haor Building Final Report 17.2.2025" },
  { slug: "iee-bridge-small-feni-river-lbsp", folder: "IEE Draft Report_Bridge 10_Final 21.05.2026" },
  { slug: "jamalpur-tax-building", folder: "Jamalpur  NBR  7.3.24" },
  { slug: "khagrachari-district-jail-reconstruction", folder: "Khagrachori Jail FInal Report 9.07.25" },
  { slug: "mymensingh-collector-building", folder: "Moymonsing Collector Building 31.07.23" },
  { slug: "mymensingh-tax-building", folder: "Mymensing NBR  15.11.25 -" },
  { slug: "tax-buildings-barishal-sylhet-rangpur", folder: "NBR-3 Division Report 18.2.26" },
  { slug: "nicvd-academic-building-sher-e-bangla-nagar", folder: "NICVD Report 23-01-25" },
  { slug: "nimc-dormitory-building-dhaka", folder: "NIMCO Draft Report  28-11-24" },
  { slug: "enhance-production-oil-crops-phase-2", folder: "Oil Crops Final Report_07.06.2026" },
  { slug: "pm-office-transport-pool-annex-building", folder: "PM Office Garage Final Report  (09-10-23)" },
  { slug: "kuakata-international-convention-centre", folder: "Potuyakhali Convension center 31.7.23" },
  { slug: "meherpur-mujibnagar-cultural-recreation-centre", folder: "Public Library  27-04-23" },
  { slug: "rajarbagh-govt-residential-buildings", folder: "Rajarbag Staff Quater Final Report 09-04-2025" },
  { slug: "rangamati-district-jail-reconstruction", folder: "Rangamati FInal Report 09-07-2025" },
  { slug: "rangpur-central-jail-reconstruction", folder: "Rangpur Jail Report  09-07-2025" },
  { slug: "record-rooms-deputy-commissioner-offices", folder: "Record Vaban 03-06-2024" },
  { slug: "mazar-mosque-supreme-court-premises", folder: "Report High Court Mazar 20.08.23" },
  { slug: "bcs-tax-academy-narayanganj", folder: "review Final Bcs kar Academy Naraynganj  English 12.08.2024" },
  { slug: "divisional-commissioner-office-sher-e-bangla-nagar", folder: "Shere Bangla Office complex building 16.11.25" },
  { slug: "registration-offices-infrastructure-development", folder: "Sub Registry Office Full Report 12.3.24" },
  { slug: "sunamganj-tax-building", folder: "Sunamganj NBR Final Report (15-01-2024)" },
  { slug: "survey-settlement-training-academy-savar", folder: "Survey Settlement 04.04.25" },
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

    const meta = await sharp(src, { failOn: "none" }).rotate().metadata();
    const width = meta.width ?? MAX_WIDTH;
    const height = meta.height ?? Math.round(MAX_WIDTH / BANNER_ASPECT);
    const currentAspect = width / height;

    const pipeline = sharp(src, { failOn: "none" }).rotate();
    if (currentAspect < BANNER_ASPECT) {
      const targetHeight = Math.round(Math.min(width, MAX_WIDTH) / BANNER_ASPECT);
      pipeline.resize({
        width: MAX_WIDTH,
        height: targetHeight,
        fit: "cover",
        position: sharp.strategy.attention,
        withoutEnlargement: true,
      });
    } else {
      pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
    }

    await pipeline.webp({ quality: QUALITY }).toFile(dest);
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
