"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

interface ScrollZoomProps {
  children: ReactNode;
  className?: string;
  /** Starting scale while the section is below the viewport. */
  from?: number;
}

/**
 * Scroll-linked settle: children start slightly zoomed and ease to rest as
 * the section travels through the viewport. Used on full-bleed background
 * photography. Static under reduced motion.
 */
export function ScrollZoom({ children, className = "", from = 1.12 }: ScrollZoomProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.6], [from, 1]);

  return (
    <motion.div
      ref={ref}
      style={reduce ? undefined : { scale }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
