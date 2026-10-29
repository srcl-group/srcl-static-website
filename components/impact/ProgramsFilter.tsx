"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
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

          if (program.story) {
            const paragraphs = isBn ? program.story.paragraphsBn : program.story.paragraphsEn;

            return (
              <article
                key={program.slug}
                className="overflow-hidden rounded-xl border border-outline-variant/60 bg-surface-container-lowest sm:col-span-2"
              >
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-label-caps text-secondary">
                    <span>{type}</span>
                    <time dateTime={program.story.date} className="text-on-surface-variant">
                      {isBn ? program.dateVenueBn : program.dateVenueEn}
                    </time>
                  </div>
                  <h2 className="mt-3 font-title-lg text-on-surface">{title}</h2>
                  <div className="mt-5 space-y-4 font-body-md text-on-surface-variant">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
                <div
                  className="grid items-start gap-4 px-6 pb-6 sm:[grid-template-columns:var(--story-image-columns)] sm:px-8 sm:pb-8"
                  style={{
                    "--story-image-columns": program.story.images.map((image) => `${image.width / image.height}fr`).join(" "),
                  } as CSSProperties}
                >
                  {program.story.images.map((image) => (
                    <Image
                      key={image.src}
                      src={image.src}
                      alt={isBn ? image.altBn : image.altEn}
                      width={image.width}
                      height={image.height}
                      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 600px"
                      className="h-auto w-full rounded-lg"
                    />
                  ))}
                </div>
              </article>
            );
          }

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
