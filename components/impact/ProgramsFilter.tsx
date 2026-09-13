"use client";

import { useMemo, useState } from "react";
import {
  PROGRAM_TYPES,
  PROGRAM_TYPE_LABELS_BN,
  type ImpactProgram,
  type ProgramType,
} from "@/lib/impact-programs";
import type { Locale } from "@/lib/i18n";

interface ProgramsFilterStrings {
  filterAllLabel: string;
  dateVenueLabel: string;
  objectiveLabel: string;
  participantsLabel: string;
  mediaLabel: string;
  impactLabel: string;
}

interface ProgramsFilterProps {
  programs: readonly ImpactProgram[];
  lang: Locale;
  strings: ProgramsFilterStrings;
}

type FilterValue = "All" | ProgramType;

export function ProgramsFilter({ programs, lang, strings }: ProgramsFilterProps) {
  const [active, setActive] = useState<FilterValue>("All");
  const isBn = lang === "bn";

  const filtered = useMemo(
    () => (active === "All" ? programs : programs.filter((p) => p.type === active)),
    [programs, active],
  );

  const filters: readonly FilterValue[] = ["All", ...PROGRAM_TYPES];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={strings.filterAllLabel}>
        {filters.map((f) => {
          const label = f === "All" ? strings.filterAllLabel : isBn ? PROGRAM_TYPE_LABELS_BN[f] : f;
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
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {filtered.map((program) => {
          const title = isBn ? program.titleBn : program.titleEn;
          const type = isBn ? PROGRAM_TYPE_LABELS_BN[program.type] : program.type;
          const highlights = isBn ? program.highlightsBn : program.highlightsEn;

          return (
            <article
              key={program.slug}
              className="flex flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-6"
            >
              <span className="font-label-caps text-secondary">{type}</span>
              <h3 className="font-title-lg text-on-surface mt-2">{title}</h3>
              <dl className="mt-4 space-y-2 font-body-sm text-on-surface-variant">
                <div>
                  <dt className="font-label-caps text-[11px]">{strings.dateVenueLabel}</dt>
                  <dd className="mt-0.5">{isBn ? program.dateVenueBn : program.dateVenueEn}</dd>
                </div>
                <div>
                  <dt className="font-label-caps text-[11px]">{strings.objectiveLabel}</dt>
                  <dd className="mt-0.5">{isBn ? program.objectiveBn : program.objectiveEn}</dd>
                </div>
                <div>
                  <dt className="font-label-caps text-[11px]">{strings.participantsLabel}</dt>
                  <dd className="mt-0.5">{isBn ? program.participantsBn : program.participantsEn}</dd>
                </div>
              </dl>
              <ul className="mt-3 list-disc space-y-1 pl-5 font-body-sm text-on-surface-variant">
                {highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="mt-4 border-t border-outline-variant/50 pt-3 font-body-sm text-on-surface-variant">
                <span className="font-label-caps text-[11px]">{strings.mediaLabel}: </span>
                {isBn ? program.mediaBn : program.mediaEn}
              </p>
              <p className="mt-2 font-body-sm text-on-surface-variant">
                <span className="font-label-caps text-[11px]">{strings.impactLabel}: </span>
                {isBn ? program.impactBn : program.impactEn}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
