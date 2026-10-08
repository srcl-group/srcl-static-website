/**
 * Pre-resize oversized source photos in public/assets so dev + builds stay fast
 * and next/image has lean originals to work from.
 *
 * Resizes JPGs wider than MAX_WIDTH down to MAX_WIDTH at QUALITY, in place.
 * Idempotent: images already within bounds are skipped.
 *
 *   node scripts/optimize-images.mjs
 */
import { readdir, stat, rename, unlink } from "node:fs/promises";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIRS = ["public/assets/projects", "public/assets/hero", "public/assets/leadership", "public/assets/plant-scholar", "public/assets/ysc", "public/assets/about", "public/assets/services", "public/assets/impact", "public/assets/resources"];
const MAX_WIDTH = 2000;
const QUALITY = 80;
const SIZE_THRESHOLD = 1_500_000; // only touch files > ~1.5MB

async function processFile(filePath) {
  const ext = extname(filePath).toLowerCase();
  if (![".jpg", ".jpeg", ".png"].includes(ext)) return null;

  const { size } = await stat(filePath);
  if (size < SIZE_THRESHOLD) return null;

  const image = sharp(filePath, { failOn: "none" });
  const meta = await image.metadata();
  const needsResize = (meta.width ?? 0) > MAX_WIDTH;

  const pipeline = image.rotate(); // respect EXIF orientation
  if (needsResize) pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });

  const tmp = `${filePath}.tmp`;
  if (ext === ".png") {
    await pipeline.png({ quality: QUALITY, compressionLevel: 9 }).toFile(tmp);
  } else {
    await pipeline.jpeg({ quality: QUALITY, mozjpeg: true }).toFile(tmp);
  }

  const after = (await stat(tmp)).size;
  if (after < size) {
    await unlink(filePath);
    await rename(tmp, filePath);
    return { filePath, before: size, after };
  }
  await unlink(tmp);
  return null;
}

async function run() {
  let saved = 0;
  let count = 0;
  for (const dir of DIRS) {
    const abs = join(ROOT, dir);
    let entries;
    try {
      entries = await readdir(abs);
    } catch {
      continue;
    }
    for (const name of entries) {
      const result = await processFile(join(abs, name));
      if (result) {
        const mb = (n) => (n / 1_048_576).toFixed(1);
        console.log(`  ${dir}/${name}: ${mb(result.before)}MB -> ${mb(result.after)}MB`);
        saved += result.before - result.after;
        count += 1;
      }
    }
  }
  console.log(`\nOptimized ${count} image(s), saved ${(saved / 1_048_576).toFixed(1)}MB.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
