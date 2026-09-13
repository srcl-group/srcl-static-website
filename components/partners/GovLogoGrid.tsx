"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { staggerContainer, staggerItem, SPRING_HOVER, VIEWPORT_ONCE } from "@/lib/motion";
import type { Partner } from "@/lib/partners";

/** Static logo wall for the authority band. Staggers in on scroll and lifts on hover to draw the eye, no marquee motion. */
export function GovLogoGrid({ logos }: { logos: Partner[] }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <ul className="flex flex-wrap gap-3">
        {logos.map((partner) => (
          <li
            key={partner.logo}
            className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg border border-outline-variant/50 bg-white p-2.5 md:h-20 md:w-28"
          >
            <Image
              src={partner.logo!}
              alt={partner.name}
              width={100}
              height={100}
              style={{ width: "auto" }}
              className="h-full w-auto object-contain"
            />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <motion.ul
      className="flex flex-wrap gap-3"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      {logos.map((partner) => (
        <motion.li
          key={partner.logo}
          variants={staggerItem}
          whileHover={{ scale: 1.08, y: -4 }}
          transition={SPRING_HOVER}
          className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg border border-outline-variant/50 bg-white p-2.5 shadow-sm md:h-20 md:w-28"
        >
          <Image
            src={partner.logo!}
            alt={partner.name}
            width={100}
            height={100}
            style={{ width: "auto" }}
            className="h-full w-auto object-contain"
          />
        </motion.li>
      ))}
    </motion.ul>
  );
}
