"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  CloudSun,
  Database,
  Droplets,
  GraduationCap,
  Leaf,
  Map,
  Recycle,
  Satellite,
  Sprout,
  Users,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { NavItem } from "./nav-types";

/** lucide icon keys referenced by division children. */
const ICONS: Record<string, LucideIcon> = {
  Droplets,
  Waves,
  CloudSun,
  Leaf,
  Map,
  Satellite,
  Users,
  Sprout,
  Zap,
  Database,
  GraduationCap,
  BadgeCheck,
  Briefcase,
  Building2,
  Recycle,
};

interface MegaPanelProps {
  item: NavItem;
  /** Close the menu after a navigation click. */
  onNavigate: () => void;
}

/**
 * Full-width mega-menu panel: a featured photo tile (black cinematic treatment,
 * links to the section hub) beside grouped link columns, AECOM-style.
 */
export function MegaPanel({ item, onNavigate }: MegaPanelProps) {
  const children = item.children ?? [];
  const hasIcons = children.some((c) => c.icon);

  return (
    <div className="container-canopy grid gap-x-10 gap-y-8 py-9 lg:grid-cols-[20rem_1fr]">
      {item.featured && (
        <Link
          href={item.href}
          onClick={onNavigate}
          className="group relative isolate flex min-h-[15rem] flex-col justify-end overflow-hidden p-6 lg:min-h-full"
        >
          <Image
            src={item.featured.image}
            alt={item.featured.imageAlt}
            fill
            sizes="20rem"
            className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-black/10"
          />
          <h3 className="font-headline-md text-white text-balance">{item.label}</h3>
          <p className="font-body-sm mt-2 max-w-xs text-pretty text-white/80">
            {item.featured.blurb}
          </p>
          <span className="font-label-caps mt-5 inline-flex w-fit items-center gap-1.5 text-primary-fixed-dim">
            {item.featured.cta}
            <ArrowUpRight className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </Link>
      )}

      <div className="flex flex-col">
        {item.columnTitle && (
          <p className="font-label-caps mb-4 text-on-surface-variant uppercase tracking-[0.12em]">
            {item.columnTitle}
          </p>
        )}
        <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
          {children.map((child) => {
            const Icon = child.icon ? ICONS[child.icon] : undefined;
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={onNavigate}
                  className="group flex items-center gap-3 py-2.5 transition-colors hover:text-primary"
                >
                  {Icon && (
                    <span className="grid size-9 shrink-0 place-items-center bg-secondary-container text-secondary transition-colors group-hover:bg-primary group-hover:text-on-primary">
                      <Icon className="size-4" aria-hidden />
                    </span>
                  )}
                  <span className="font-title-lg text-[0.95rem] font-semibold text-on-surface leading-snug text-pretty group-hover:text-primary">
                    {child.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {item.viewAll && (
          <Link
            href={item.viewAll.href}
            onClick={onNavigate}
            className="font-label-caps mt-5 inline-flex w-fit items-center gap-2 border-t border-outline-variant/60 pt-4 text-primary transition-colors hover:text-secondary"
          >
            {item.viewAll.label}
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        )}
      </div>
    </div>
  );
}
