/**
 * One-off extraction of the 7 embedded base64 JPEGs from the YSC mockup
 * (docs/YSC page layout.html) into public/assets/ysc/, converted to WebP.
 *
 *   node scripts/extract-ysc-images.mjs
 */
import { readFile, mkdir, stat } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const MOCKUP_PATH = join(ROOT, "docs", "YSC page layout.html");
const OUT_DIR = join(ROOT, "public", "assets", "ysc");
const WEBP_QUALITY = 78;

// Document order: 3 hero collage photos, then 4 winner headshots
// (School, College, Idea Pitch, Research Proposal).
const OUTPUT_NAMES = [
  "hero-1.webp",
  "hero-2.webp",
  "hero-3.webp",
  "winner-school.webp",
  "winner-college.webp",
  "winner-idea-pitch.webp",
  "winner-research.webp",
];

async function run() {
  const html = await readFile(MOCKUP_PATH, "utf8");
  const matches = [...html.matchAll(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/g)];

  if (matches.length !== OUTPUT_NAMES.length) {
    throw new Error(
      `Expected ${OUTPUT_NAMES.length} embedded images, found ${matches.length}. ` +
        `Check docs/YSC page layout.html for structural changes before re-running.`
    );
  }

  await mkdir(OUT_DIR, { recursive: true });

  for (const [index, match] of matches.entries()) {
    const buffer = Buffer.from(match[1], "base64");
    const outPath = join(OUT_DIR, OUTPUT_NAMES[index]);
    await sharp(buffer).webp({ quality: WEBP_QUALITY }).toFile(outPath);
    const { size } = await stat(outPath);
    console.log(`  wrote ${OUTPUT_NAMES[index]} (${(size / 1024).toFixed(0)}KB)`);
  }

  console.log(`\nExtracted ${matches.length} image(s) to public/assets/ysc/`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
