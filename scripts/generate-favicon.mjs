// Regenerates app/favicon.ico, app/icon.png, and app/apple-icon.png from the
// brand symbol. Next.js picks these up automatically via file convention, no
// metadata wiring needed. Rerun manually if the brand symbol changes.
//   node scripts/generate-favicon.mjs
import { writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = join(ROOT, "public/assets/brand/srcl-favicon.webp");

const ICO_SIZES = [16, 32, 48];

function buildIco(pngBuffers, sizes) {
  const count = sizes.length;
  const headerSize = 6 + count * 16;
  let offset = headerSize;
  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(count, 4);

  sizes.forEach((size, i) => {
    const entryOffset = 6 + i * 16;
    const png = pngBuffers[i];
    header.writeUInt8(size === 256 ? 0 : size, entryOffset + 0); // width
    header.writeUInt8(size === 256 ? 0 : size, entryOffset + 1); // height
    header.writeUInt8(0, entryOffset + 2); // color count
    header.writeUInt8(0, entryOffset + 3); // reserved
    header.writeUInt16LE(1, entryOffset + 4); // planes
    header.writeUInt16LE(32, entryOffset + 6); // bit count
    header.writeUInt32LE(png.length, entryOffset + 8); // bytes in resource
    header.writeUInt32LE(offset, entryOffset + 12); // image offset
    offset += png.length;
  });

  return Buffer.concat([header, ...pngBuffers]);
}

const pngBuffers = await Promise.all(
  ICO_SIZES.map((size) =>
    sharp(SOURCE)
      .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer(),
  ),
);

await writeFile(join(ROOT, "app/favicon.ico"), buildIco(pngBuffers, ICO_SIZES));
console.log("Wrote app/favicon.ico");

await sharp(SOURCE)
  .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(join(ROOT, "app/icon.png"));
console.log("Wrote app/icon.png");

await sharp(SOURCE)
  .resize(180, 180, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(join(ROOT, "app/apple-icon.png"));
console.log("Wrote app/apple-icon.png");
