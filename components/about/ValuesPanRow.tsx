"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";

interface ValuesPanRowProps {
  heading: string;
  values: readonly string[];
}

/**
 * Values drift horizontally as the section scrolls past, so the list reads
 * as one long unbroken line instead of another card grid.
 */
export function ValuesPanRow({ heading, values }: ValuesPanRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-32%"]);

  return (
    <section ref={ref} className="bg-inverse-surface overflow-hidden py-section">
      <Container>
        <h2 className="font-label-caps text-inverse-on-surface/60">{heading}</h2>
      </Container>
      <div className="mt-10">
        <motion.ul
          style={reduce ? undefined : { x }}
          className={
            reduce
              ? "flex flex-wrap gap-4 px-6 md:px-20"
              : "flex w-max gap-4 px-6 whitespace-nowrap md:px-20"
          }
        >
          {values.map((value) => (
            <li
              key={value}
              className="border-inverse-on-surface/20 text-inverse-on-surface font-display-md shrink-0 border-y px-8 py-6 text-balance"
            >
              {value}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
