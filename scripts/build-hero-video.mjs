// Builds the hero background loop + poster from the SRCL hero-section clip.
// Idempotent: re-running overwrites outputs. Requires ffmpeg on PATH.
//
// Source is a finished 1280x720 / 30fps hero clip. We only optimize for the
// web: strip audio (the background is muted/decorative), re-encode to a
// web-optimized WebM (VP9) + MP4 (H.264, faststart), and grab a JPG poster
// for the LCP / mobile / reduced-motion fallback. No trim/crop/slow/loop
// transforms: the clip is already edited.
import { execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const SRC = "F:/Work Station/SRCL/public/assets/hero/srcl-hero-section.mp4";
const OUT_DIR = "public/assets/hero";

const run = (args) => {
  console.log("ffmpeg", args.join(" "));
  execFileSync("ffmpeg", args, { stdio: ["ignore", "inherit", "inherit"] });
};
const mb = (p) => (statSync(p).size / 1_048_576).toFixed(2) + " MB";

mkdirSync(OUT_DIR, { recursive: true });

// 1) WebM (VP9), 1280-wide, 30fps, audio stripped.
run([
  "-y", "-i", SRC,
  "-vf", "scale=1280:-2,fps=30",
  "-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0", "-row-mt", "1",
  "-an", "-pix_fmt", "yuv420p", join(OUT_DIR, "hero-skyline.webm"),
]);

// 2) MP4 (H.264, faststart for streaming).
run([
  "-y", "-i", SRC,
  "-vf", "scale=1280:-2,fps=30",
  "-c:v", "libx264", "-crf", "26", "-preset", "slow",
  "-an", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
  join(OUT_DIR, "hero-skyline.mp4"),
]);

// 3) Poster frame (t=1s, past any fade-in).
run([
  "-y", "-ss", "1", "-i", SRC, "-frames:v", "1", "-q:v", "3",
  "-vf", "scale=1280:-2",
  join(OUT_DIR, "hero-skyline-poster.jpg"),
]);

console.log("\nHero assets:");
for (const f of ["hero-skyline.webm", "hero-skyline.mp4", "hero-skyline-poster.jpg"]) {
  const p = join(OUT_DIR, f);
  console.log(`  ${f}: ${mb(p)}`);
}
console.log("\nBudget guard: if either video > ~3 MB, lower scale to 960 or raise CRF.");
