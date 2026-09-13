# SRCL — Canopy Web

Production homepage for **Sustainable Research and Consultancy Ltd.**, built on the
**Canopy** design system (see `../DESIGN.md`). Next.js + Tailwind v4 + Motion.

## Run

```bash
npm run dev             # dev server → http://localhost:3000
npm run build           # production build (static prerender)
npm start               # serve the build
npm run optimize:images # re-shrink any oversized source photos (sharp)
```

## Stack

- **Next.js 16** (App Router, RSC) + **React 19** + TypeScript
- **Tailwind v4** — Canopy tokens live in `app/globals.css` (`@theme` + role classes + `bg-canopy-gradient`)
- **Motion** (`motion/react`) — animation, isolated to client islands
- **next/font** — Hanken Grotesk (display/body) + Geist Mono (numbers/labels)
- **lucide-react** — icons

## Structure

- `app/` — `layout.tsx` (fonts, metadata, skip-link), `page.tsx` (section composition), `globals.css` (tokens)
- `components/` — feature folders: `hero/` (signature animated section), `site/`, `impact/`, `about/`, `services/`, `projects/`, `clients/`, `sustainability/`, `sisters/`, `contact/`, `ui/`
- `lib/content.ts` — all copy + asset paths (typed, RSC-safe)
- `lib/motion.ts` — shared Motion variants + reduced-motion-aware reveal config
- `scripts/optimize-images.mjs` — sharp pre-resize for `public/assets/{projects,hero,leadership}`

## Motion

All animation is gated by Motion's `useReducedMotion()` and a CSS safety-net in
`globals.css`. The **Hero** is the showpiece: staggered entrance, `AnimatePresence`
rotating discipline subtitle (width-stable, no layout shift), scroll parallax +
restrained pointer-tilt on the field photo, and a canopy-gradient glow. Other
sections use scroll-reveal, count-up stats, and hover lift + gradient top-rule on cards.
