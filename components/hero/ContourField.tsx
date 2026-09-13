"use client";

import { motion, useReducedMotion } from "motion/react";
import { drawVariants } from "@/lib/motion";

/**
 * River-contour line field behind the hero: GIS/terrain contour strokes that
 * draw themselves in on load, nodding to SRCL's geoinformatics and river
 * management work. Decorative only; static under reduced motion.
 */
const PATHS = [
  "M-40 470 C 140 410, 300 520, 470 455 C 640 390, 800 480, 980 430",
  "M-40 520 C 160 470, 320 570, 500 505 C 680 440, 820 540, 980 490",
  "M-40 570 C 180 530, 340 620, 520 560 C 700 500, 840 600, 980 550",
  "M-40 420 C 120 360, 280 460, 450 405 C 620 350, 780 430, 980 375",
  "M-40 620 C 200 590, 360 670, 540 615 C 720 560, 860 655, 980 610",
] as const;

export function ContourField({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      aria-hidden
      viewBox="0 0 940 700"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none text-primary ${className}`}
    >
      {PATHS.map((d, i) =>
        reduce ? (
          <path key={d} d={d} stroke="currentColor" strokeWidth="1.25" opacity="1" />
        ) : (
          <motion.path
            key={d}
            d={d}
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            custom={i}
            variants={drawVariants}
            initial="hidden"
            animate="visible"
          />
        )
      )}
    </svg>
  );
}
