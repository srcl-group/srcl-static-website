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
const BANNER_ASPECT = 16 / 9;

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

    // metadata() reflects the source file's own orientation-corrected
    // dimensions once EXIF is present; use rotate() on a probe instance
    // so width/height already account for phone-camera EXIF rotation.
    const meta = await sharp(src, { failOn: "none" }).rotate().metadata();
    const width = meta.width ?? MAX_WIDTH;
    const height = meta.height ?? Math.round(MAX_WIDTH / BANNER_ASPECT);
    const currentAspect = width / height;

    const pipeline = sharp(src, { failOn: "none" }).rotate();
    if (currentAspect < BANNER_ASPECT) {
      // Photo is taller than the 16:9 banner needs — crop to the most
      // visually interesting region instead of a blind center crop, then
      // cap the width. One resize call: fit:"cover" with an explicit
      // width+height performs the crop; withoutEnlargement guards upscaling.
      const targetHeight = Math.round(Math.min(width, MAX_WIDTH) / BANNER_ASPECT);
      pipeline.resize({
        width: MAX_WIDTH,
        height: targetHeight,
        fit: "cover",
        position: sharp.strategy.attention,
        withoutEnlargement: true,
      });
    } else {
      // Already at or wider than 16:9 — just cap the width, no crop needed.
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
