# Scroll Engagement + Cinematic Hero — Design Spec

**Date:** 2026-06-16
**Status:** Draft for review (brainstorming output; precedes writing-plans)
**Scope:** `srcl-web/` homepage. Make scrolling feel engaging and satisfying; replace the static hero photo with a looped, compressed clip from the SRCL promo video.

---

## 1. Goal & non-negotiable constraints

Make the homepage feel alive and intentional on scroll, with one signature moment, while staying faithful to the brand brief:

- **Audience/perf reality:** government / World-Bank-tier clients on constrained bandwidth and older devices. Trust over spectacle.
- **Landing JS budget ~150kb gz.** Motion is already installed; we add **only Lenis (~3kb gz)**.
- **Anti-slop:** no baked-in promo text in the hero, no scroll-jacking, no bounce/elastic, one signature moment only.
- **Accessibility (WCAG 2.1 AA):** every motion has a `prefers-reduced-motion` fallback; the hero video must never block content or trap focus; body contrast ≥4.5:1 over the video (guaranteed by the existing black gradient overlays).
- **No em-dashes in visible copy.** Green gradient on surfaces/buttons only, never gradient text.

---

## 2. Animation architecture — Approach B (chosen)

One animation library family, plus smooth scroll.

- **Lenis** smooth scroll, mounted once in a `"use client"` `SmoothScroll` provider wrapping the app body. Driven by Motion's existing rAF loop (no second loop). **Hard-disabled when `useReducedMotion()` is true** → native scroll.
- **All scroll-linked motion** uses Motion's `useScroll` + `useTransform` (already in deps). No GSAP, no ScrollTrigger, no second scrub engine.
- **Reuse existing primitives:** `EASE_OUT` `[0.16,1,0.3,1]`, `VIEWPORT_ONCE`, `Reveal.tsx`, `staggerContainer/Item` from `lib/motion.ts`. Durations stay on the 100/300/500 rule.

Rationale vs. GSAP (Approach A): +3kb instead of +35–40kb, one mental model, zero React-Compiler / Next 16 integration risk. The restrained-premium lane needs no SplitText/DrawSVG/pin engine. (Approach C, full GSAP migration, rejected — rewrites working code for no user-visible gain.)

---

## 3. Hero video production

### 3.1 Source reality
Source: `F:\Work Station\SRCL\For Website\PROMO VIDEO OF SRCL By Badhon Gupta.mp4`
(1920×1080, 30fps, ~104s, 127 MB, h264 + aac).

The promo has **no contiguous 20s of clean, text-free footage**: 8–88s is baked-in promo captions; 90–103s carries a center SRCL logo watermark. The only clean, premium, text-free shot is the **golden-hour aerial Dhaka skyline at 0–6.8s** (verified frame-by-frame; "SMARTER" caption first appears at ~7.0s).

### 3.2 Chosen treatment
**Slowed single shot, seamless ~12s loop.** Take the clean **0.0–6.5s** window, slow to ~0.5x, and crossfade-loop it. One coherent cinematic shot, no cuts, no text, no audio. Lands near ~12s (not a forced 20s) — accepted by the user.

### 3.3 Production recipe (build script, idempotent)
Add `scripts/build-hero-video.mjs` (or a documented ffmpeg invocation) that produces web-optimized, muted, loop-friendly assets into `srcl-web/public/assets/hero/`:

1. **Trim + slow + seamless loop**, scale to 1280-wide (hero is gradient-darkened; 1280 is ample and bandwidth-kind), strip audio:
   - clip `-ss 0 -t 6.5`, `setpts=2.0*PTS` (0.5x → ~13s), `fps=30`, `scale=1280:-2`
   - seamless loop via short crossfade of head/tail (xfade ~0.8s) so the wrap is not a hard cut.
2. **Encode two formats** for broad support + size:
   - `hero-skyline.webm` — VP9, `-crf 34 -b:v 0`, target ≲ 2.0 MB.
   - `hero-skyline.mp4` — H.264 high, `-crf 26 -movflags +faststart -pix_fmt yuv420p`, target ≲ 2.5 MB (Safari/iOS fallback).
3. **Poster frame** `hero-skyline-poster.jpg` from t≈2.0s, run through the existing `optimize:images` pipeline → AVIF/WebP. Doubles as the reduced-motion / mobile still.

Budget guard: if either encode exceeds ~3 MB, drop to 960-wide or raise CRF. Log final sizes.

### 3.4 Why not deliver the file inside the repo via git
Assets already live untracked in `public/assets/`; the repo has no test runner and isn't a git repo at root. The build script + committed output files follow the existing `optimize:images` convention.

---

## 4. Hero component changes (`components/hero/Hero.tsx`)

Swap the single `next/image` background for a layered media background; **keep everything else** (entrance stagger, RotatingSubtitle, proof chips, CTAs, scroll cue, both black gradient overlays).

- New props: `videoWebm`, `videoMp4`, `poster` (replacing / alongside `imageSrc`). `imageAlt` stays for the poster.
- Background element:
  - `reduce === true` **or** small viewport → render the **poster `next/image`** only (no video download). Decide small-viewport via CSS (`<video class="hidden sm:block">` + poster `<Image class="sm:hidden">`) so it is SSR-stable and needs no JS width check.
  - Otherwise render `<video autoPlay muted loop playsInline preload="metadata" poster={poster}>` with `<source webm>` then `<source mp4>`, `className="-z-20 size-full object-cover"`, `aria-hidden`, `tabIndex={-1}`.
- Poster is set on the `<video>` so first paint shows the still instantly (LCP-friendly) while the loop fetches.
- **Hero scroll-out** (Section 5) wraps the media layer in a `motion.div` whose `scale`/`y`/`opacity` are driven by `useScroll` on the hero ref; under reduced motion the transforms are identity.

`page.tsx`: replace `imageSrc="/assets/hero/impact-assessment-1.jpg"` with the three new hero asset paths.

---

## 5. Per-section scroll choreography

| Section | Motion | Mechanism | Reduced-motion |
|---|---|---|---|
| **Hero** | Bg media scale 1.06→1 + slow parallax up; content fades/lifts slightly ahead of media as it scrolls out | `useScroll({target: heroRef, offset:["start start","end start"]})` → `useTransform` on scale/y/opacity | identity transforms; static poster |
| **ImpactBand** | **Signature moment** (see §6): numbers count up once on enter, brief sticky hold | `useInView` triggers count-up; CSS `position: sticky` short hold | numbers render final value immediately, no sticky |
| **WhoWeAre** | Staggered text reveal; subtle image parallax | `Reveal` + light `useTransform` y | static |
| **ServicesBento** | Cards cascade-reveal on enter; hover lift retained | `staggerContainer/Item` | static, instant |
| **FeaturedProjects** | Gentle image scale-in / drift per card on enter | per-card `useScroll`/`useTransform` | static |
| **ClientsRow / SisterConcerns** | Quiet fade + stagger | `Reveal` | static |
| **Sustainability** | Slow background parallax behind text | `useTransform` y | static |
| **ContactCTA** | Final settle: lift onto gradient surface | `Reveal` | static |

Discipline rails: exactly one signature moment (the count-up). Everything else is calm reveal/parallax that clarifies flow, never fights the reader.

---

## 6. Signature moment — ImpactBand count-up

- On first scroll into view (`useInView`, once), each stat animates from 0 to its target using a Motion `animate`/`useMotionValue` + `useTransform` number, formatted to match `STATS` (e.g. `10+`, `199`, suffixes preserved).
- A brief `position: sticky` hold keeps the band in view long enough to read the count finish (no pin engine, no scroll-jack — page keeps scrolling normally; sticky just delays the band's exit slightly).
- Duration ~1.2s, `EASE_OUT`. Respects locale (en/bn) number formatting already used in `content.ts` / `content-bn.ts`.
- Reduced motion: render final values immediately, drop the sticky hold.

---

## 7. New / changed files

**New**
- `scripts/build-hero-video.mjs` — ffmpeg pipeline producing the three hero assets (idempotent, logs sizes).
- `srcl-web/components/providers/SmoothScroll.tsx` — `"use client"` Lenis provider; no-op under reduced motion.
- `srcl-web/public/assets/hero/hero-skyline.{webm,mp4}` + `hero-skyline-poster.{jpg→avif/webp}` (build output).
- `srcl-web/hooks/useCountUp.ts` (or inline in ImpactBand) — count-up on in-view.

**Changed**
- `components/hero/Hero.tsx` — video background + poster + hero scroll-out transforms.
- `app/[lang]/page.tsx` — pass hero video/poster props.
- `app/[lang]/layout.tsx` — wrap body in `<SmoothScroll>`.
- `components/impact/*` (ImpactBand) — count-up signature moment.
- `components/whoweare|services|projects|sustainability` sections — add scroll-linked transforms where the table specifies (most already use `Reveal`).
- `package.json` — add `lenis` dep; add `build:hero-video` script.

---

## 8. Performance & accessibility budget

- Hero video assets ≲ ~2.5 MB each, `preload="metadata"`, poster paints first → LCP stays on the poster image, not the video.
- Video only fetched on `sm+` viewports and when motion is allowed.
- Lenis adds ~3kb gz; lazy-import acceptable. Total landing JS stays within the ~150kb budget.
- Scroll-linked transforms animate compositor-friendly props only (`transform`, `opacity`); no layout-bound props.
- `useReducedMotion()` gates Lenis and every scroll effect; CSS safety-net at the bottom of `globals.css` remains.
- Video is `aria-hidden`, `tabIndex={-1}`, `muted`, `playsInline` — no autoplay-with-sound, no focus trap, decorative only.

---

## 9. Risks / open questions

1. **VP9/H.264 encode sizes** — must verify ≲3 MB after the slow+loop; mitigate via 960-wide / higher CRF (build script logs sizes).
2. **Crossfade-loop seam** — slowed aerial has consistent directional drift; an 0.8s xfade should hide the wrap. Verify visually; fall back to a straight loop if the xfade ghosts.
3. **iOS low-power mode** ignores `autoPlay` → poster remains; acceptable (graceful).
4. **Section components** — exact ImpactBand/section file names to be confirmed during planning (verified `components/hero/` exists; impact/services/etc. assumed by feature-folder convention).

---

## 10. Verification plan

No test runner. Verify by:
1. `npm run build` — type-check passes.
2. Run `build:hero-video`; confirm asset sizes logged ≲ budget; eyeball the loop seam.
3. Playwright MCP against dev server: 1440 / 768 / 375 → screenshot hero (poster + video), scroll through each section to fire reveals, watch the count-up, check console for errors.
4. Toggle reduced-motion (emulate) → confirm poster-only hero, instant counts, native scroll, no errors.
