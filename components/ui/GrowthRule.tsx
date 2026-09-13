"use client";

import { motion, useReducedMotion } from "motion/react";
import { VIEWPORT_ONCE, EASE_OUT } from "@/lib/motion";

interface GrowthRuleProps {
  className?: string;
}

/**
 * Canopy-gradient hairline that draws itself left-to-right when scrolled
 * into view. Threads the "growth" motif between sections. Static under
 * reduced motion.
 */
export function GrowthRule({ className = "" }: GrowthRuleProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <span aria-hidden className={`bg-canopy-gradient block h-px ${className}`} />;
  }

  return (
    <motion.span
      aria-hidden
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 1.2, ease: EASE_OUT }}
      className={`bg-canopy-gradient block h-px origin-left ${className}`}
    />
  );
}
