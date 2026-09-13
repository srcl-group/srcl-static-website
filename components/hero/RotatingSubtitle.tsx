"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { rotatorVariants } from "@/lib/motion";

const INTERVAL_MS = 2800;

interface RotatingSubtitleProps {
  disciplines: readonly string[];
  /** Override the text color (defaults to brand primary). */
  className?: string;
}

export function RotatingSubtitle({ disciplines, className = "text-primary" }: RotatingSubtitleProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % disciplines.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [reduce, disciplines.length]);

  return (
    <span className={`block font-headline-md ${className}`}>
      <span className="sr-only">
        SRCL disciplines: {disciplines.join(", ")}.
      </span>

      <span
        aria-hidden
        className="relative inline-grid min-h-[1.4em] align-top"
      >
        {reduce ? (
          disciplines[0]
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={index}
              variants={rotatorVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="col-start-1 row-start-1"
            >
              {disciplines[index]}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </span>
  );
}
