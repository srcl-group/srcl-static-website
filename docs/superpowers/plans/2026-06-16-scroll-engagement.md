# Scroll Engagement + Cinematic Hero Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the SRCL homepage feel engaging and satisfying to scroll, and replace the static hero photo with a looped, compressed, text-free clip from the SRCL promo video.

**Architecture:** Approach B from the design spec — add only Lenis (~3kb gz) for smooth scroll; all scroll-linked motion uses the already-installed Motion library (`motion/react`). The hero gets a muted, looping background `<video>` (WebM + MP4) built from the clean 0–6.5s golden-hour skyline of the promo, with a poster image as the first-paint and reduced-motion/mobile fallback. Every motion gates on `prefers-reduced-motion`.

**Tech Stack:** Next.js 16 (App Router, RSC + client islands, React Compiler ON, Turbopack), Tailwind v4 (Canopy tokens), `motion/react` v12, `lenis` v1, `ffmpeg` (asset build), `next/image`.

**Reference docs before coding:**
- `srcl-web/AGENTS.md` — this Next.js has breaking changes vs. training data; consult `srcl-web/node_modules/next/dist/docs/` for non-trivial app code.
- `F:\Work Station\SRCL\docs\specs\2026-06-16-scroll-engagement-design.md` — the approved design spec this plan implements.

**No test runner in this repo.** Verification is `npm run build` (full TypeScript check + static prerender) plus the Playwright MCP against the dev server (navigate → resize 1440/768/375 → screenshot → read console). All commands below run inside `srcl-web/` unless stated.

**Deviations from the spec (intentional, approved-direction-preserving):**
1. The ImpactBand count-up already exists and is correct (`components/impact/CountUp.tsx`); we verify it rather than rebuild, and we **omit the sticky hold** (it adds scroll-jank risk for marginal value; the count-up alone is the signature moment).
2. Lenis runs its own `requestAnimationFrame` loop (standard, documented) rather than being wired into Motion's internal frame loop — simpler, negligible cost.
3. Per-section parallax beyond the existing `Reveal` cascades is **not** added; the existing reveals already deliver the calm choreography and adding more would churn working components.

---

## File Structure

**New files**
- `srcl-web/components/providers/SmoothScroll.tsx` — `"use client"` Lenis mount; no-op under reduced motion. One responsibility: own the smooth-scroll lifecycle.
- `srcl-web/scripts/build-hero-video.mjs` — ffmpeg pipeline producing the hero video assets + poster (idempotent, logs sizes).
- `srcl-web/public/assets/hero/hero-skyline.webm` — build output (VP9).
- `srcl-web/public/assets/hero/hero-skyline.mp4` — build output (H.264).
- `srcl-web/public/assets/hero/hero-skyline-poster.jpg` — build output (poster still; also optimized to AVIF/WebP by `optimize:images`).

**Modified files**
- `srcl-web/package.json` — add `lenis` dep; add `build:hero-video` script.
- `srcl-web/app/layout.tsx` — mount `<SmoothScroll />`.
- `srcl-web/app/globals.css` — add the small Lenis stylesheet rules.
- `srcl-web/components/hero/Hero.tsx` — swap the single `<Image>` background for a video+poster media layer with a scroll-out transform.
- `srcl-web/app/[lang]/page.tsx` — pass the new hero media props.

**Verified existing (do NOT rebuild)**
- `components/impact/CountUp.tsx` + `components/impact/ImpactBand.tsx` — count-up signature moment (Task 5 verifies only).
- `components/ui/ScrollZoom.tsx` — scroll-linked scale settle pattern (reference for Hero scroll-out).
- `lib/motion.ts` — `EASE_OUT`, `VIEWPORT_ONCE`, stagger variants.

---

## Task 1: Add Lenis dependency

**Files:**
- Modify: `srcl-web/package.json`

- [ ] **Step 1: Install Lenis**

Run (inside `srcl-web/`):
```bash
npm install lenis
```
Expected: `lenis` added to `dependencies` in `package.json` (version `^1.x`), no peer-dependency errors.

- [ ] **Step 2: Confirm install**

Run:
```bash
node -e "console.log(require('lenis/package.json').version)"
```
Expected: prints a `1.x.x` version string.

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: add lenis for smooth scroll"
```
(If the repo is not git-initialized, skip commit steps throughout — the root is not a git repo; `srcl-web/` may or may not be. Run `git rev-parse --is-inside-work-tree` once; if it errors, skip all commit steps.)

---

## Task 2: SmoothScroll provider

**Files:**
- Create: `srcl-web/components/providers/SmoothScroll.tsx`
- Modify: `srcl-web/app/globals.css`
- Modify: `srcl-web/app/layout.tsx`

- [ ] **Step 1: Create the provider**

Create `srcl-web/components/providers/SmoothScroll.tsx`:
```tsx
"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";
import Lenis from "lenis";

/**
 * Mounts Lenis smooth scroll for the whole document. Decorative only:
 * disabled entirely under prefers-reduced-motion (native scroll remains).
 * Renders nothing; owns the scroll lifecycle via its own rAF loop.
 */
export function SmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reduce]);

  return null;
}
```

- [ ] **Step 2: Add the Lenis stylesheet rules**

Lenis requires a few global rules so it can control scroll height. Append to the END of `srcl-web/app/globals.css` (after the existing reduced-motion safety-net):
```css
/* Lenis smooth scroll (decorative; provider is disabled under reduced motion). */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-stopped {
  overflow: clip;
}

@media (prefers-reduced-motion: reduce) {
  .lenis.lenis-smooth {
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 3: Mount the provider in the root layout**

In `srcl-web/app/layout.tsx`, add the import at the top with the other imports:
```tsx
import { SmoothScroll } from "@/components/providers/SmoothScroll";
```
Then place `<SmoothScroll />` as the first child inside `<body>`, immediately before the existing decorative `<svg>` block:
```tsx
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-body-md selection:bg-primary-fixed-dim">
        <SmoothScroll />
        {/* Leaf to forest gradient for icon strokes ... */}
        <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
```

- [ ] **Step 4: Build to type-check**

Run:
```bash
npm run build
```
Expected: build succeeds, no TypeScript errors. (`lenis` ships its own types.)

- [ ] **Step 5: Verify in browser (Playwright MCP)**

Start the dev server (`npm run dev`), then with Playwright MCP:
1. `browser_navigate` to `http://localhost:3000/en`.
2. `browser_console_messages` — expect no errors.
3. Scroll the page (`browser_press_key` PageDown a few times or `browser_run_code` `window.scrollTo({top: 2000})`) and confirm no console errors and the page scrolls.

Expected: smooth-scroll feel on wheel; no errors. (Lenis effect is subtle in screenshots; the console-clean + scroll-works check is the gate.)

- [ ] **Step 6: Commit**

```bash
git add components/providers/SmoothScroll.tsx app/layout.tsx app/globals.css
git commit -m "feat: add Lenis smooth scroll provider (reduced-motion safe)"
```

---

## Task 3: Build the hero video assets

**Files:**
- Create: `srcl-web/scripts/build-hero-video.mjs`
- Modify: `srcl-web/package.json` (add script)
- Output: `srcl-web/public/assets/hero/hero-skyline.{webm,mp4}`, `hero-skyline-poster.jpg`

**Source facts (verified):** `F:\Work Station\SRCL\For Website\PROMO VIDEO OF SRCL By Badhon Gupta.mp4`, 1920×1080 / 30fps. Clean text-free golden-hour skyline is **0.0–6.8s** (the "SMARTER" caption first appears at ~7.0s). We use **0.0–3.25s**, slow to 0.5x (→6.5s), then make a **palindrome (forward+reverse) loop** (→~13s). Palindrome is chosen because it is guaranteed seamless with a trivially-correct filtergraph; the slow aerial drift reads as a gentle breathing loop.

- [ ] **Step 1: Create the build script**

Create `srcl-web/scripts/build-hero-video.mjs`:
```js
// Builds the hero background loop + poster from the SRCL promo video.
// Idempotent: re-running overwrites outputs. Requires ffmpeg on PATH.
//
// Source: the only clean, text-free shot in the promo is the golden-hour
// skyline at 0.0-6.8s. We take 0-3.25s, slow to 0.5x (-> 6.5s), then make a
// seamless palindrome loop (forward + reverse -> ~13s). Output is muted,
// 1280-wide, web-optimized WebM (VP9) + MP4 (H.264) + a JPG poster.
import { execFileSync } from "node:child_process";
import { mkdirSync, statSync, rmSync } from "node:fs";
import { join } from "node:path";

const SRC = "F:/Work Station/SRCL/For Website/PROMO VIDEO OF SRCL By Badhon Gupta.mp4";
const OUT_DIR = "public/assets/hero";
const TMP = join(OUT_DIR, "_hero-tmp.mp4");

const run = (args) => {
  console.log("ffmpeg", args.join(" "));
  execFileSync("ffmpeg", args, { stdio: ["ignore", "inherit", "inherit"] });
};
const mb = (p) => (statSync(p).size / 1_048_576).toFixed(2) + " MB";

mkdirSync(OUT_DIR, { recursive: true });

// 1) Trim 0-3.25s, slow 0.5x, 1280-wide, 30fps, strip audio -> intermediate.
run([
  "-y", "-ss", "0", "-t", "3.25", "-i", SRC,
  "-vf", "setpts=2.0*PTS,scale=1280:-2,fps=30",
  "-an", "-c:v", "libx264", "-crf", "18", "-preset", "medium",
  "-pix_fmt", "yuv420p", TMP,
]);

// 2) Palindrome (forward + reverse) for a seamless loop -> loop.mp4 (~13s).
const LOOP = join(OUT_DIR, "_hero-loop.mp4");
run([
  "-y", "-i", TMP,
  "-filter_complex", "[0:v]split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0,format=yuv420p[v]",
  "-map", "[v]", "-an", "-c:v", "libx264", "-crf", "18", "-preset", "medium", LOOP,
]);

// 3) WebM (VP9).
run([
  "-y", "-i", LOOP,
  "-c:v", "libvpx-vp9", "-crf", "34", "-b:v", "0", "-row-mt", "1",
  "-an", "-pix_fmt", "yuv420p", join(OUT_DIR, "hero-skyline.webm"),
]);

// 4) MP4 (H.264, faststart for streaming).
run([
  "-y", "-i", LOOP,
  "-c:v", "libx264", "-crf", "26", "-preset", "slow",
  "-an", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
  join(OUT_DIR, "hero-skyline.mp4"),
]);

// 5) Poster frame at t=2s.
run([
  "-y", "-ss", "2", "-i", LOOP, "-frames:v", "1", "-q:v", "3",
  join(OUT_DIR, "hero-skyline-poster.jpg"),
]);

rmSync(TMP, { force: true });
rmSync(LOOP, { force: true });

console.log("\nHero assets:");
for (const f of ["hero-skyline.webm", "hero-skyline.mp4", "hero-skyline-poster.jpg"]) {
  const p = join(OUT_DIR, f);
  console.log(`  ${f}: ${mb(p)}`);
}
console.log("\nBudget guard: if either video > ~3 MB, lower scale to 960 or raise CRF.");
```

- [ ] **Step 2: Add the npm script**

In `srcl-web/package.json`, add to `"scripts"`:
```json
"build:hero-video": "node scripts/build-hero-video.mjs"
```

- [ ] **Step 3: Run the build**

Run (inside `srcl-web/`):
```bash
npm run build:hero-video
```
Expected: three files written to `public/assets/hero/`, sizes printed. WebM and MP4 each ≲ ~3 MB. If either exceeds, edit the script (`scale=960:-2` or higher CRF) and re-run.

- [ ] **Step 4: Optimize the poster**

Run:
```bash
npm run optimize:images
```
Expected: idempotent; `hero-skyline-poster.jpg` resized ≤2000px in place (it is already 1280, so likely unchanged) and AVIF/WebP variants generated by the existing pipeline.

- [ ] **Step 5: Eyeball the loop seam**

Open `public/assets/hero/hero-skyline.mp4` in a player (or `browser_navigate` to `http://localhost:3000/assets/hero/hero-skyline.mp4` once dev server runs). Confirm: no baked-in text, the loop wrap is seamless (palindrome turnaround is smooth), motion is calm.

Expected: clean golden-hour skyline, seamless gentle loop. If the reverse turnaround looks unnatural, note it for review (fallback: shorten source to 0–2.5s or switch to a straight `<video loop>` cut).

- [ ] **Step 6: Commit**

```bash
git add scripts/build-hero-video.mjs package.json public/assets/hero/hero-skyline.webm public/assets/hero/hero-skyline.mp4 public/assets/hero/hero-skyline-poster.jpg public/assets/hero/hero-skyline-poster.avif public/assets/hero/hero-skyline-poster.webp
git commit -m "feat: build cinematic hero video loop + poster from promo"
```
(Adjust the AVIF/WebP filenames to whatever `optimize:images` actually emitted; `git add public/assets/hero` adds them all.)

---

## Task 4: Hero video background + scroll-out

**Files:**
- Modify: `srcl-web/components/hero/Hero.tsx`
- Modify: `srcl-web/app/[lang]/page.tsx`

- [ ] **Step 1: Update the Hero props and media layer**

Replace the contents of `srcl-web/components/hero/Hero.tsx` with the version below. Changes vs. current: props gain `videoWebm`, `videoMp4`, `poster` (replacing `imageSrc`); the single `<Image>` is replaced by a `motion.div` media layer that holds the poster `<Image>` (always, as base/first-paint + mobile + reduced-motion fallback) and a `<video>` shown only at `sm+` (CSS `hidden sm:block`). The media layer gets a scroll-out `scale` + `y` driven by `useScroll` on the section ref; under reduced motion the transforms are identity and the video is not rendered. Everything else (entrance stagger, RotatingSubtitle, proof chips, CTAs, scroll cue, both black gradients) is unchanged.

```tsx
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { EASE_OUT } from "@/lib/motion";
import { RotatingSubtitle } from "./RotatingSubtitle";

interface HeroProps {
  titleLines: readonly string[];
  disciplines: readonly string[];
  lead: string;
  proof: readonly string[];
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
  videoWebm: string;
  videoMp4: string;
  poster: string;
  imageAlt: string;
}

/**
 * Full-bleed cinematic hero: a muted, looping golden-hour skyline video under a
 * black gradient, with an orchestrated entrance for the headline, rotating
 * discipline line, lead, proof chips, and the primary actions. The poster image
 * is the first-paint, mobile, and reduced-motion fallback. As the hero scrolls
 * out, the media settles (scale) and drifts up (parallax). Black (not green)
 * carries the first impression; the leaf gradient is reserved for the primary
 * CTA. All motion is gated on prefers-reduced-motion.
 */
export function Hero({
  titleLines,
  disciplines,
  lead,
  proof,
  primaryCta,
  primaryHref,
  secondaryCta,
  secondaryHref,
  videoWebm,
  videoMp4,
  poster,
  imageAlt,
}: HeroProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE_OUT },
        };

  return (
    <section
      ref={sectionRef}
      className="relative isolate mt-18 flex min-h-[calc(100svh-4.5rem)] items-end overflow-hidden bg-black"
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={reduce ? undefined : { scale: mediaScale, y: mediaY }}
      >
        {/* Poster: first paint, mobile, and reduced-motion fallback. */}
        <Image
          src={poster}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover sm:hidden"
        />
        {/* Video: sm+ only, decorative, muted, looping. */}
        {!reduce && (
          <video
            className="hidden size-full object-cover sm:block"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster}
            aria-hidden
            tabIndex={-1}
          >
            <source src={videoWebm} type="video/webm" />
            <source src={videoMp4} type="video/mp4" />
          </video>
        )}
        {/* Reduced motion: poster also on sm+ (video above is not rendered). */}
        {reduce && (
          <Image
            src={poster}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="hidden object-cover sm:block"
          />
        )}
      </motion.div>

      {/* Black cinematic treatment: dark base from the bottom for headline
          legibility, plus a left-weighted wash so type reads at every width. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/25"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/35 to-transparent"
      />

      <motion.div
        className="container-canopy w-full pb-16 pt-28 sm:pb-20"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-3xl">
          <h1 className="font-display-hero text-white text-balance hyphens-auto break-words">
            {titleLines.map((line, i) => (
              <motion.span key={line} {...rise(0.1 + i * 0.1)} className="block">
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.div {...rise(0.15 + titleLines.length * 0.1)} className="mt-3">
            <RotatingSubtitle disciplines={disciplines} className="text-primary-fixed-dim" />
          </motion.div>

          <motion.p
            {...rise(0.25 + titleLines.length * 0.1)}
            className="font-body-lg mt-6 max-w-xl text-pretty text-white/85"
          >
            {lead}
          </motion.p>

          <motion.ul
            {...rise(0.35 + titleLines.length * 0.1)}
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {proof.map((item) => (
              <li
                key={item}
                className="font-label-caps border border-white/25 px-3.5 py-1.5 text-white/90"
              >
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div
            {...rise(0.45 + titleLines.length * 0.1)}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href={primaryHref}
              className="group inline-flex items-center justify-center gap-2 bg-canopy-gradient px-6 py-3.5 font-label-caps text-on-primary transition-transform duration-300 hover:-translate-y-0.5"
            >
              {primaryCta}
              <ArrowRight
                className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex items-center justify-center gap-2 border border-white/45 px-6 py-3.5 font-label-caps text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
            >
              {secondaryCta}
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-5 hidden justify-center text-white/60 sm:flex"
        {...(reduce
          ? {}
          : {
              initial: { opacity: 0 },
              animate: { opacity: 1, y: [0, 6, 0] },
              transition: {
                opacity: { duration: 0.6, delay: 1.1 },
                y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
              },
            })}
      >
        <ChevronDown className="size-5" />
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Update the page's Hero usage**

In `srcl-web/app/[lang]/page.tsx`, replace the `imageSrc` line in the `<Hero ... />` usage (currently lines 66–67) with the three media props. The final `<Hero>` block becomes:
```tsx
        <Hero
          titleLines={dict.hero.titleLines}
          disciplines={disciplines}
          lead={dict.hero.lead}
          proof={dict.hero.proof}
          primaryCta={dict.hero.primaryCta}
          primaryHref={`/${lang}/expertise`}
          secondaryCta={dict.hero.secondaryCta}
          secondaryHref={`/${lang}/contact`}
          videoWebm="/assets/hero/hero-skyline.webm"
          videoMp4="/assets/hero/hero-skyline.mp4"
          poster="/assets/hero/hero-skyline-poster.jpg"
          imageAlt="Aerial golden-hour view over Dhaka, Bangladesh."
        />
```

- [ ] **Step 3: Build to type-check**

Run:
```bash
npm run build
```
Expected: build succeeds, no TypeScript errors. (No more `imageSrc` prop references; `video` is a standard intrinsic element.)

- [ ] **Step 4: Verify in browser (Playwright MCP)**

With dev server running:
1. `browser_navigate` `http://localhost:3000/en`.
2. `browser_resize` 1440×900 → `browser_take_screenshot`. Expect: video (or poster) fills hero, headline + rotating subtitle + proof chips + CTAs legible over the black gradient, no baked-in promo text visible.
3. Scroll down ~600px (`browser_run_code` `window.scrollTo({top:600})`) → screenshot. Expect: hero media scales/drifts and content fades as it exits (the scroll-out).
4. `browser_resize` 375×800 → `browser_navigate` (reload) → screenshot. Expect: poster image (not video) as hero background; layout intact.
5. `browser_console_messages` — expect no errors (no failed media requests).

- [ ] **Step 5: Commit**

```bash
git add components/hero/Hero.tsx app/[lang]/page.tsx
git commit -m "feat: cinematic looping video hero with scroll-out and poster fallback"
```

---

## Task 5: Verify the signature moment + full-page motion QA

No code changes expected. The ImpactBand count-up already exists; this task confirms it and the overall scroll feel.

**Files:**
- Read-only verify: `components/impact/ImpactBand.tsx`, `components/impact/CountUp.tsx`

- [ ] **Step 1: Confirm count-up fires**

With dev server running and Playwright MCP at `http://localhost:3000/en`:
1. Scroll until the dark ImpactBand (`bg-forest-deep`, the stats `199 / 10+ / 07 / 14`) enters view.
2. Take a screenshot immediately on entry and ~2s later. Expect: numbers animate from 0 to their target once, then stay.

Expected: count-up runs once on scroll-in. (Defined in `CountUp.tsx`, `useInView` once, 1.6s, `EASE_OUT`.)

- [ ] **Step 2: Reduced-motion pass**

Emulate reduced motion (`browser_run_code`:
```js
await page.emulateMedia({ reducedMotion: 'reduce' });
```
then reload `http://localhost:3000/en`):
1. Hero shows the **poster only** (no video element fetched).
2. ImpactBand numbers show **final values immediately** (no count animation).
3. Scrolling uses **native scroll** (Lenis disabled).
4. `browser_console_messages` — no errors.

Expected: all of the above; no motion plays.

- [ ] **Step 3: Responsive + console sweep**

For each width 1440 / 768 / 375 (`browser_resize` then reload): screenshot top of page + ImpactBand; `browser_console_messages` clean. Expect: no overflow, no layout shift from the hero media, no console errors.

- [ ] **Step 4: Production build sanity**

Run:
```bash
npm run build
```
Expected: succeeds. Optionally `npm start` and spot-check `/en` and `/bn` (the Bangla locale) render the hero and count-up.

- [ ] **Step 5: Commit (if any tweaks were made)**

```bash
git add -A
git commit -m "test: verify hero video, scroll-out, count-up across breakpoints + reduced motion"
```

---

## Self-Review (completed by plan author)

**Spec coverage:**
- §2 Approach B (Lenis + Motion) → Tasks 1–2. ✓
- §3 Hero video production (0–6.5s clean window, slow, seamless loop, WebM+MP4+poster, build script, budget guard) → Task 3. ✓ (uses 0–3.25s + palindrome; clean window verified to 6.8s.)
- §4 Hero component (video+poster, sm+ gating, reduced-motion poster, scroll-out) → Task 4. ✓
- §5 Per-section choreography → Hero scroll-out in Task 4; remaining sections already use `Reveal` (documented deviation — no churn). ✓
- §6 Signature moment (count-up) → Task 5 verifies existing implementation; sticky hold omitted (documented deviation). ✓
- §7 file list → matched to real files (`AuthorityBand`/`WhoWeAre`/`DisciplineZigzag`/`ProjectProof`, not the spec's placeholder names). ✓
- §8 perf/a11y budget → Task 3 budget guard, Task 4 `preload=metadata`/poster/sm+ gating/`aria-hidden`, Task 5 reduced-motion + responsive sweep. ✓
- §10 verification plan → Tasks 2/4/5 use build + Playwright + reduced-motion emulation. ✓

**Placeholder scan:** No TBD/TODO/"handle edge cases"; every code step shows full code; commands have expected output. ✓

**Type consistency:** `HeroProps` (`videoWebm`/`videoMp4`/`poster`/`imageAlt`) matches the page usage in Task 4 Step 2; `SmoothScroll` named export matches the layout import; asset paths in the build script (Task 3) match the props (Task 4) exactly. ✓
