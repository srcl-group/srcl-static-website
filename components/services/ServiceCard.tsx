"use client";

import Image from "next/image";
import {
  ClipboardCheck,
  ClipboardList,
  LineChart,
  Compass,
  Map,
  Leaf,
  CloudSun,
  ShieldAlert,
  Building2,
  Users,
  Home,
  TrendingUp,
  Flame,
  GraduationCap,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { staggerItem, SPRING_HOVER } from "@/lib/motion";
import type { Service } from "@/lib/content";

const ICONS: Record<string, LucideIcon> = {
  ClipboardCheck,
  ClipboardList,
  LineChart,
  Compass,
  Map,
  Leaf,
  CloudSun,
  ShieldAlert,
  Building2,
  Users,
  Home,
  TrendingUp,
  Flame,
  GraduationCap,
};

interface ServiceCardProps {
  service: Service;
  /** Grid sizing class set by the bento. */
  spanClass: string;
}

export function ServiceCard({ service, spanClass }: ServiceCardProps) {
  const reduce = useReducedMotion();
  const Icon = ICONS[service.icon] ?? Leaf;
  const isFeature = service.variant === "feature";
  const isDark = service.variant === "dark";

  const hover = reduce
    ? {}
    : { whileHover: { y: -5 }, transition: SPRING_HOVER };

  // Feature card: full-bleed photo + overlay.
  if (isFeature && service.image) {
    return (
      <motion.article
        variants={reduce ? undefined : staggerItem}
        {...hover}
        className={`group relative overflow-hidden rounded-lg border border-outline-variant/50 ${spanClass}`}
      >
        <Image
          src={service.image}
          alt={service.imageAlt ?? service.title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/30 to-transparent"
        />
        <div className="relative flex h-full min-h-72 flex-col justify-end p-7">
          <Icon
            className="mb-4 size-7 text-primary-fixed-dim transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
            aria-hidden
          />
          <h3 className="font-headline-md text-inverse-on-surface text-balance">
            {service.title}
          </h3>
          <p className="font-body-md text-inverse-on-surface/80 mt-2 max-w-md">
            {service.blurb}
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 font-label-caps text-primary-fixed-dim">
            Learn more <ArrowUpRight className="size-3.5" aria-hidden />
          </span>
        </div>
        <GradientRule />
      </motion.article>
    );
  }

  const hasPhoto = Boolean(service.image);

  return (
    <motion.article
      variants={reduce ? undefined : staggerItem}
      {...hover}
      className={`group relative flex flex-col overflow-hidden rounded-lg border transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)] ${
        isDark
          ? "bg-forest-deep border-transparent"
          : "bg-surface-container-lowest border-outline-variant/60"
      } ${hasPhoto ? "" : "p-7"} ${spanClass}`}
    >
      {hasPhoto && service.image && (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={service.image}
            alt={service.imageAlt ?? service.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
            loading="lazy"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden
            className={`absolute inset-0 ${
              isDark
                ? "bg-gradient-to-t from-forest-deep via-forest-deep/30 to-transparent"
                : "bg-gradient-to-t from-black/35 to-transparent"
            }`}
          />
          <Icon
            className="absolute left-5 top-5 size-7 text-white drop-shadow"
            aria-hidden
          />
        </div>
      )}
      <div className={`flex grow flex-col ${hasPhoto ? "p-7" : ""}`}>
      {!hasPhoto && (
        <Icon
          className={`size-7 transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:transform-none ${isDark ? "text-primary-fixed-dim" : "[stroke:url(#canopy-icon)]"}`}
          aria-hidden
        />
      )}
      <h3
        className={`font-title-lg ${hasPhoto ? "" : "mt-5"} ${
          isDark ? "text-inverse-on-surface" : "text-on-surface"
        }`}
      >
        {service.title}
      </h3>
      <p
        className={`font-body-md mt-2 grow text-pretty ${
          isDark ? "text-inverse-on-surface/75" : "text-on-surface-variant"
        }`}
      >
        {service.blurb}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
        Learn more <ArrowUpRight className="size-3.5" aria-hidden />
      </span>
      </div>
      <GradientRule />
    </motion.article>
  );
}

/** Thin canopy-gradient rule that wipes in along the top edge on hover. */
function GradientRule() {
  return (
    <span
      aria-hidden
      className="bg-canopy-gradient absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
    />
  );
}
