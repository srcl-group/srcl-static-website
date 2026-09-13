"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ExternalLink, PlayCircle } from "lucide-react";
import {
  MEDIA_COVERAGE,
  MEDIA_TYPES,
  MEDIA_TYPE_LABELS_EN,
  MEDIA_TYPE_LABELS_BN,
  type MediaType,
} from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface MediaCoverageStrings {
  heading: string;
  filterAllLabel: string;
  readCoverageCta: string;
  watchVideoCta: string;
}

interface PlantScholarMediaCoverageProps {
  lang: Locale;
  strings: MediaCoverageStrings;
}

type FilterValue = "All" | MediaType;

export function PlantScholarMediaCoverage({ lang, strings }: PlantScholarMediaCoverageProps) {
  const [active, setActive] = useState<FilterValue>("All");
  const isBn = lang === "bn";

  const filtered = useMemo(
    () => (active === "All" ? MEDIA_COVERAGE : MEDIA_COVERAGE.filter((m) => m.type === active)),
    [active],
  );

  const filters: readonly FilterValue[] = ["All", ...MEDIA_TYPES];
  const labelFor = (f: FilterValue) =>
    f === "All" ? strings.filterAllLabel : isBn ? MEDIA_TYPE_LABELS_BN[f] : MEDIA_TYPE_LABELS_EN[f];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-headline-md text-on-surface">{strings.heading}</h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label={strings.filterAllLabel}>
          {filters.map((f) => {
            const isActive = active === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 font-label-caps transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-on-primary"
                    : "border-outline-variant/70 text-on-surface-variant hover:border-primary hover:text-primary"
                }`}
              >
                {labelFor(f)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((m) => (
          <article key={m.rank} className="flex flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-5">
            <div className="flex items-center gap-2">
              {m.logo && (
                <Image src={m.logo} alt="" width={28} height={28} className="size-7 object-contain" aria-hidden />
              )}
              <span className="font-label-caps text-secondary">{m.outlet}</span>
            </div>
            <p className="font-body-md text-on-surface mt-3 flex-1 text-pretty">{m.title}</p>
            <a
              href={m.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full border border-outline-variant/70 px-4 py-1.5 font-label-caps text-primary transition-colors hover:border-primary"
            >
              {m.type === "tv" ? <PlayCircle className="size-4" aria-hidden /> : <ExternalLink className="size-4" aria-hidden />}
              {m.type === "tv" ? strings.watchVideoCta : strings.readCoverageCta}
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
