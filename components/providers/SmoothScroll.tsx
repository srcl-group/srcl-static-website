"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Scroll-feel tuning: glide length in seconds and an expo-out curve
// (decelerates hard near the end) so momentum settles smoothly.
const SCROLL_DURATION = 1.1;
const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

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
      duration: SCROLL_DURATION,
      easing: easeOutExpo,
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
