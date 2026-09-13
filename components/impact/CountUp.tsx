"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  useInView,
  useReducedMotion,
} from "motion/react";

interface CountUpProps {
  value: number;
  suffix?: string;
  pad?: boolean;
  /** Override the default type role (e.g. oversized hero stat). */
  className?: string;
}

const format = (n: number, pad?: boolean): string => {
  const rounded = Math.round(n);
  return pad ? String(rounded).padStart(2, "0") : String(rounded);
};

/** Counts from 0 → value once when scrolled into view. Reduced-motion shows final value. */
export function CountUp({ value, suffix = "", pad, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? format(value, pad) : format(0, pad));

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(format(v, pad)),
    });
    return () => controls.stop();
  }, [inView, reduce, value, pad]);

  return (
    <span ref={ref} className={className ?? "font-data-display text-primary-fixed-dim"}>
      {display}
      {suffix}
    </span>
  );
}
