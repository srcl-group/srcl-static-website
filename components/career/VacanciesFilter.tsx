"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  JOB_DEPARTMENTS,
  JOB_DEPARTMENT_LABELS_BN,
  JOB_TYPE_LABELS_BN,
  type JobDepartment,
  type JobPosting,
} from "@/lib/careers";
import type { Locale } from "@/lib/i18n";

interface VacanciesFilterStrings {
  filterAllLabel: string;
  viewDetails: string;
  jobTypeLabel: string;
  locationLabel: string;
  deadlineLabel: string;
}

interface VacanciesFilterProps {
  postings: readonly JobPosting[];
  lang: Locale;
  strings: VacanciesFilterStrings;
}

type FilterValue = "All" | JobDepartment;

export function VacanciesFilter({ postings, lang, strings }: VacanciesFilterProps) {
  const [active, setActive] = useState<FilterValue>("All");
  const isBn = lang === "bn";

  const filtered = useMemo(
    () => (active === "All" ? postings : postings.filter((job) => job.department === active)),
    [postings, active],
  );

  const filters: readonly FilterValue[] = ["All", ...JOB_DEPARTMENTS];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={strings.filterAllLabel}>
        {filters.map((f) => {
          const label = f === "All" ? strings.filterAllLabel : isBn ? JOB_DEPARTMENT_LABELS_BN[f] : f;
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

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((job) => (
          <Link
            key={job.slug}
            href={`/${lang}/career/vacancies/${job.slug}`}
            className="group flex flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-6 transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
          >
            <span className="font-label-caps text-secondary">
              {isBn ? JOB_DEPARTMENT_LABELS_BN[job.department] : job.department}
            </span>
            <h3 className="font-title-lg text-on-surface mt-2 group-hover:text-primary transition-colors">
              {isBn ? job.titleBn : job.titleEn}
            </h3>
            <dl className="mt-4 space-y-1.5 font-body-sm text-on-surface-variant">
              <div className="flex justify-between gap-4">
                <dt>{strings.jobTypeLabel}</dt>
                <dd>{isBn ? JOB_TYPE_LABELS_BN[job.jobType] : job.jobType}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>{strings.locationLabel}</dt>
                <dd>{job.location}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>{strings.deadlineLabel}</dt>
                <dd>{job.deadline}</dd>
              </div>
            </dl>
            <span className="mt-5 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
              {strings.viewDetails}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
