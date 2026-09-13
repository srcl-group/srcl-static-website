"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { revealVariants, VIEWPORT_ONCE } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger offset in seconds for sequential reveals. */
  delay?: number;
  as?: "div" | "section" | "li" | "article";
}

/**
 * Scroll-triggered fade-and-rise. Respects prefers-reduced-motion:
 * when reduced, renders statically with no transform.
 */
export function Reveal({ children, className = "", delay = 0, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
