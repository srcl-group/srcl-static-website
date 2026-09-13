"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import {
  Landmark,
  Globe2,
  Handshake,
  Building2,
  type LucideIcon,
} from "lucide-react";
import { PARTNERS, PARTNER_CATEGORIES, type Partner, type PartnerCategory } from "@/lib/partners";

const COLUMN_COUNT = 3;
const ROW_COUNT = 2;
const DURATIONS = ["18s", "14s", "22s"];
const ROW_DURATIONS = ["12s", "16s"];

/** lucide components keyed by the category icon string from the data layer. */
const CAT_ICON: Record<PartnerCategory, LucideIcon> = {
  government: Landmark,
  international: Globe2,
  collaborator: Handshake,
  private: Building2,
};

function toBuckets(items: readonly Partner[], n: number): Partner[][] {
  const buckets: Partner[][] = Array.from({ length: n }, () => []);
  items.forEach((p, i) => buckets[i % n].push(p));
  return buckets;
}

const COLUMNS = toBuckets(PARTNERS, COLUMN_COUNT);
const ROWS = toBuckets(PARTNERS, ROW_COUNT);

export function PartnersNetwork({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<PartnerCategory | null>(null);
  const dim = (c: PartnerCategory) => active !== null && active !== c;

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div>
        {children}
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {PARTNER_CATEGORIES.map((cat) => {
            const Icon = CAT_ICON[cat.key];
            return (
              <li key={cat.key}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(cat.key)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(cat.key)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive((a) => (a === cat.key ? null : cat.key))}
                  aria-pressed={active === cat.key}
                  className={`flex items-center gap-2 border px-4 py-2 font-label-caps transition-colors ${
                    active === cat.key
                      ? "border-primary bg-primary/8 text-primary"
                      : "border-outline-variant/60 text-on-surface-variant hover:text-primary"
                  }`}
                >
                  <Icon
                    className={`size-4 shrink-0 ${active === cat.key ? "text-primary" : "[stroke:url(#canopy-icon)]"}`}
                    aria-hidden
                  />
                  {cat.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {reduce ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {PARTNERS.map((p, i) => (
            <Tile key={i} partner={p} dimmed={dim(p.category)} />
          ))}
        </div>
      ) : (
        <>
          {/* Mobile: 2 horizontal rows, alternating scroll direction */}
          <div className="marquee-group flex flex-col gap-4 overflow-hidden lg:hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
            {ROWS.map((row, ri) => (
              <div
                key={ri}
                className={`marquee-row ${ri % 2 === 1 ? "is-right" : ""}`}
                style={{ "--marquee-dur": ROW_DURATIONS[ri] } as CSSProperties}
              >
                {[0, 1].map((copy) => (
                  <div key={copy} className="flex shrink-0 gap-4 pr-4">
                    {row.map((p, i) => (
                      <HorizontalTile
                        key={i}
                        partner={p}
                        dimmed={dim(p.category)}
                        ariaHidden={copy > 0}
                      />
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Desktop: 3 vertical columns, unchanged */}
          <div className="marquee-group hidden h-[460px] grid-cols-2 gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_7%,black_93%,transparent)] sm:h-[520px] lg:grid lg:h-[560px] lg:grid-cols-3">
            {COLUMNS.map((col, ci) => (
              <div key={ci} className={ci === 2 ? "hidden lg:block" : ""}>
                <div
                  className={`marquee-col ${ci % 2 === 1 ? "is-down" : ""}`}
                  style={{ "--marquee-dur": DURATIONS[ci] } as CSSProperties}
                >
                  {[0, 1].map((copy) => (
                    <div key={copy} className="flex flex-col gap-4 pb-4">
                      {col.map((p, i) => (
                        <Tile key={i} partner={p} dimmed={dim(p.category)} ariaHidden={copy > 0} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/**
 * Logo image that measures its own aspect ratio on load: square-ish logos fill
 * most of the tile, while landscape logos stay contained to avoid stretching.
 * `colorClass` carries the grayscale/hover behaviour from the parent tile.
 */
function PartnerLogo({
  src,
  alt,
  size,
  colorClass,
}: {
  src: string;
  alt: string;
  size: number;
  colorClass: string;
}) {
  const [square, setSquare] = useState(true);
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="eager"
      onLoad={(e) => {
        const img = e.currentTarget;
        const ratio = img.naturalWidth / img.naturalHeight;
        setSquare(ratio >= 0.75 && ratio <= 1.34);
      }}
      className={`w-auto object-contain ${
        square ? "max-h-[90%] max-w-[90%]" : "max-h-[62%] max-w-[88%]"
      } ${colorClass}`}
    />
  );
}

function CornerMark({ category }: { category: PartnerCategory }) {
  const Icon = CAT_ICON[category];
  return (
    <Icon
      className="absolute right-2.5 top-2.5 size-3.5 text-primary/40"
      aria-hidden
    />
  );
}

function Tile({ partner, dimmed, ariaHidden }: { partner: Partner; dimmed?: boolean; ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className={`group relative flex aspect-square w-full items-center justify-center rounded-xl border border-outline-variant/50 bg-white p-4 transition-opacity duration-300 ${dimmed ? "opacity-20" : "opacity-100"}`}
    >
      <CornerMark category={partner.category} />
      {partner.logo ? (
        <PartnerLogo
          src={partner.logo}
          alt={partner.name}
          size={220}
          colorClass="opacity-90 grayscale-0 transition-[filter] duration-300 lg:grayscale lg:group-hover:grayscale-0"
        />
      ) : (
        <span className="text-balance text-center font-title-lg text-on-surface-variant">{partner.name}</span>
      )}
    </div>
  );
}

function HorizontalTile({ partner, dimmed, ariaHidden }: { partner: Partner; dimmed?: boolean; ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className={`relative flex h-24 w-28 shrink-0 items-center justify-center rounded-xl border border-outline-variant/50 bg-white p-2.5 transition-opacity duration-300 ${dimmed ? "opacity-20" : "opacity-100"}`}
    >
      <CornerMark category={partner.category} />
      {partner.logo ? (
        <PartnerLogo src={partner.logo} alt={partner.name} size={120} colorClass="opacity-90" />
      ) : (
        <span className="text-balance text-center text-xs text-on-surface-variant">{partner.name}</span>
      )}
    </div>
  );
}
