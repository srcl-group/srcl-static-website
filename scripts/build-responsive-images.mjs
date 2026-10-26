import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const assets = join(root, "public/assets");
const widths = [128, 256, 480, 768, 1200, 1920];
const manifest = {};
const files = [];

async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (["optimized", "_raw"].includes(entry.name)) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await collect(path);
    else if (/\.(jpe?g|png|webp)$/i.test(extname(path))) files.push(path);
  }
}

await collect(assets);
await mkdir(join(assets, "optimized"), { recursive: true });
let generated = 0;
async function worker() {
  while (files.length) {
    const path = files.pop();
    const input = await readFile(path);
    const hash = createHash("sha256").update("webp-v1-76").update(input).digest("hex").slice(0, 20);
    manifest[`/assets/${path.slice(assets.length + 1).split("\\").join("/")}`] = hash;
    for (const width of widths) {
      const output = join(assets, "optimized", `${hash}-${width}.webp`);
      try { await stat(output); continue; } catch {}
      await sharp(input).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 76, effort: 4 }).toFile(output);
      generated++;
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
const target = join(root, "lib/image-manifest.json");
await mkdir(dirname(target), { recursive: true });
await writeFile(target, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort())) + "\n");
console.log(`Responsive images: ${Object.keys(manifest).length} sources, ${generated} new variants.`);
