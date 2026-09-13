/**
 * Make the white background of the partner marquee logos transparent.
 *
 * Many partner logos were scraped as PNGs with a solid white background. On the
 * white tiles that mostly blends, but off-white halos and bordered emblems show
 * as visible boxes. This keys out the white background using a flood fill from
 * the image borders, so white *inside* a seal/emblem is preserved while the
 * surrounding white is removed. A light luminance-based feather softens edges.
 *
 * Originals are backed up to public/assets/partners/_raw/ on first run, so this
 * is reversible and idempotent (it always re-processes from the backup).
 *
 *   node scripts/transparent-logos.mjs
 */
import { readdir, mkdir, copyFile, access } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIR = join(ROOT, "public/assets/partners");
const RAW = join(DIR, "_raw");

// A pixel counts as "white background" if every channel is at least this bright
// and it is near-neutral (low saturation), so off-white/cream backgrounds key out
// without eating saturated brand colours.
const WHITE = 223;
const MAX_SAT = 16; // max channel spread to still count as neutral white
// Edge feather: near-white pixels touching the removed region fade by luminance.
const FEATHER_LO = 205;

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function processFile(name) {
  const src = join(RAW, name); // always read from the pristine backup
  const out = join(DIR, name);

  const { data, info } = await sharp(src, { failOn: "none" })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h, channels } = info;
  const idx = (x, y) => (y * w + x) * channels;
  const isWhite = (i) => {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (r < WHITE || g < WHITE || b < WHITE) return false;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    return max - min <= MAX_SAT;
  };

  // BFS flood fill from every border pixel through connected white background.
  const bg = new Uint8Array(w * h);
  const stack = [];
  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const p = y * w + x;
    if (bg[p]) return;
    if (!isWhite(idx(x, y))) return;
    bg[p] = 1;
    stack.push(x, y);
  };
  for (let x = 0; x < w; x++) {
    push(x, 0);
    push(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    push(0, y);
    push(w - 1, y);
  }
  while (stack.length) {
    const y = stack.pop();
    const x = stack.pop();
    push(x + 1, y);
    push(x - 1, y);
    push(x, y + 1);
    push(x, y - 1);
  }

  // Apply: removed background -> alpha 0; near-white pixels adjacent to the
  // removed region -> partial alpha (feather) to avoid a hard white halo.
  let cleared = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x;
      const i = idx(x, y);
      if (bg[p]) {
        data[i + 3] = 0;
        cleared++;
        continue;
      }
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      if (lum <= FEATHER_LO) continue;
      // touches a removed pixel?
      const near =
        (x > 0 && bg[p - 1]) ||
        (x < w - 1 && bg[p + 1]) ||
        (y > 0 && bg[p - w]) ||
        (y < h - 1 && bg[p + w]);
      if (!near) continue;
      const a = Math.round(((255 - lum) / (255 - FEATHER_LO)) * 255);
      data[i + 3] = Math.min(data[i + 3], Math.max(0, a));
    }
  }

  await sharp(data, { raw: { width: w, height: h, channels } })
    .png({ compressionLevel: 9 })
    .toFile(out);

  return { name, cleared, total: w * h };
}

async function run() {
  await mkdir(RAW, { recursive: true });
  const names = (await readdir(DIR)).filter((n) => n.toLowerCase().endsWith(".png"));

  // Back up pristine originals once.
  for (const name of names) {
    const backup = join(RAW, name);
    if (!(await exists(backup))) await copyFile(join(DIR, name), backup);
  }

  let done = 0;
  for (const name of names) {
    try {
      const r = await processFile(name);
      const pct = ((r.cleared / r.total) * 100).toFixed(0);
      console.log(`  ${name}: cleared ${pct}% background`);
      done++;
    } catch (err) {
      console.error(`  ${name}: FAILED -`, err.message);
    }
  }
  console.log(`\nProcessed ${done}/${names.length} logos. Originals in ${RAW}.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
