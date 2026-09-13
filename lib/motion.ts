import type { Variants, Transition } from "motion/react";

/** Gentle ease-out used across the site. */
export const EASE_OUT: Transition["ease"] = [0.16, 1, 0.3, 1];

/** Section / element fade-and-rise (short travel — restrained register). */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

/** Container that staggers its children in. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

/** Child item for staggered groups (hero entrance, card grids). */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

/** Cross-fade/slide for the rotating hero subtitle. */
export const rotatorVariants: Variants = {
  enter: { opacity: 0, y: 12 },
  center: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.4, ease: EASE_OUT } },
};

/** Shared viewport config so reveals fire once, slightly before fully in view. */
export const VIEWPORT_ONCE = { once: true, amount: 0.3, margin: "0px 0px -10% 0px" } as const;

/** Springy lift used on interactive cards (replaces flat tween hovers). */
export const SPRING_HOVER: Transition = { type: "spring", stiffness: 260, damping: 22 };

/** SVG stroke draw for the contour/growth motif. Index staggers successive lines. */
export const drawVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 2, delay: 0.3 + i * 0.22, ease: "easeInOut" },
      opacity: { duration: 0.4, delay: 0.3 + i * 0.22 },
    },
  }),
};
