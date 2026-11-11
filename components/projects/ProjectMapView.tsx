"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import {
  MapPin,
  Search,
  RotateCcw,
  Building2,
  Route,
  Layers3,
  ArrowUpRight,
  Compass,
  X,
  SlidersHorizontal,
  FolderOpen,
} from "lucide-react";
import { DISTRICTS } from "@/lib/districts";
import type { DistrictId } from "@/lib/bd-geo";
import type { ProjectMapRow } from "@/lib/project-map-data";
import type { Locale } from "@/lib/i18n";
import { MapTooltip } from "@/components/impact/MapTooltip";

const BangladeshMap = dynamic(
  () =>
    import("@/components/impact/DistrictMap").then(
      (module) => module.DistrictMap,
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-[70svh] min-h-96 items-center justify-center bg-surface-container-low"
        role="status"
      >
        <span className="size-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <span className="sr-only">Loading map</span>
      </div>
    ),
  },
);
const DIVISIONS_BN: Record<string, string> = {
  Barisal: "বরিশাল",
  Chattogram: "চট্টগ্রাম",
  Dhaka: "ঢাকা",
  Khulna: "খুলনা",
  Mymensingh: "ময়মনসিংহ",
  Rajshahi: "রাজশাহী",
  Rangpur: "রংপুর",
  Sylhet: "সিলেট",
};

export function ProjectMapView({
  rows,
  lang,
}: {
  rows: ProjectMapRow[];
  lang: Locale;
}) {
  const bn = lang === "bn";
  const [depth, setDepth] = useState(true);
  const [query, setQuery] = useState("");
  const [division, setDivision] = useState("");
  const [group, setGroup] = useState("");
  const [selected, setSelected] = useState<DistrictId | null>(null);
  const [tooltip, setTooltip] = useState<{
    id: DistrictId | null;
    x: number;
    y: number;
  }>({ id: null, x: 0, y: 0 });
  const number = (n: number) =>
    new Intl.NumberFormat(bn ? "bn-BD" : "en-US").format(n);
  const names = useMemo(
    () =>
      Object.fromEntries(
        DISTRICTS.map((d) => [d.id, bn ? d.bn : d.en]),
      ) as Record<DistrictId, string>,
    [bn],
  );
  const divisions = useMemo(
    () => [...new Set(rows.map((row) => row.division))].sort(),
    [rows],
  );

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return rows.filter(
      (row) =>
        (!division || row.division === division) &&
        (!group || row.authorityGroup === group) &&
        (!search ||
          `${row.title} ${row.authority} ${names[row.districtId]} ${row.division}`
            .toLowerCase()
            .includes(search)),
    );
  }, [rows, query, division, group, names]);
  const activeIds = useMemo(
    () => new Set(filtered.map((row) => row.districtId)),
    [filtered],
  );
  const districtCounts = useMemo(() => {
    const counts = new Map<DistrictId, number>();
    for (const row of filtered) {
      counts.set(row.districtId, (counts.get(row.districtId) ?? 0) + 1);
    }
    return counts;
  }, [filtered]);
  const selectedRows = selected
    ? filtered.filter((row) => row.districtId === selected)
    : filtered;
  const projectList = selectedRows
    .slice()
    .sort(
      (a, b) =>
        a.title.localeCompare(b.title) ||
        names[a.districtId].localeCompare(names[b.districtId]),
    );
  const changeFilters = () => {
    setSelected(null);
    setTooltip({ id: null, x: 0, y: 0 });
  };
  const reset = () => {
    setQuery("");
    setDivision("");
    setGroup("");
    changeFilters();
  };
  const categories = [
    {
      value: "",
      label: bn ? "সকল প্রকল্প" : "All projects",
      description: bn ? "দেশজুড়ে আমাদের কাজ" : "The complete picture",
      icon: Layers3,
    },
    {
      value: "PWD",
      label: "PWD",
      description: bn ? "গণপূর্ত অধিদপ্তর" : "Public Works Department",
      icon: Building2,
    },
    {
      value: "RHD",
      label: "RHD",
      description: bn ? "সড়ক ও জনপথ অধিদপ্তর" : "Roads & Highways Department",
      icon: Route,
    },
    {
      value: "Others",
      label: bn ? "অন্যান্য" : "Others",
      description: bn
        ? "অন্যান্য কর্তৃপক্ষ ও অংশীদার"
        : "Other authorities & partners",
      icon: FolderOpen,
    },
  ];
  const hasFilters = Boolean(query || division || group || selected);
  const fieldClass =
    "h-12 w-full border border-outline-variant/70 bg-white px-3 text-sm text-on-surface transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-primary";
  return (
    <section
      className="bg-surface py-7 sm:py-10"
      aria-label={bn ? "প্রকল্পের মানচিত্র ও তালিকা" : "Project map and list"}
    >
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div
          className="grid grid-cols-2 gap-2 sm:gap-4 xl:grid-cols-4"
          aria-label={bn ? "প্রধান প্রকল্পের বিভাগ" : "Main project categories"}
        >
          {categories.map(({ value, label, description, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={group === value}
              onClick={() => {
                setGroup(value);
                changeFilters();
              }}
              className={`group relative min-w-0 border p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-5 ${group === value ? "border-forest-deep bg-forest-deep text-white" : "border-outline-variant/70 bg-white text-on-surface hover:border-primary hover:bg-surface-container-low"}`}
            >
              <div className="flex items-center justify-between gap-3">
                <Icon
                  className={`size-5 stroke-[1.5] ${group === value ? "text-primary-fixed" : "text-primary"}`}
                  aria-hidden
                />
                <span
                  className={`text-2xl font-semibold tabular-nums sm:text-3xl ${group === value ? "text-white" : "text-primary"}`}
                >
                  {number(
                    value
                      ? rows.filter((row) => row.authorityGroup === value)
                          .length
                      : rows.length,
                  )}
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between gap-2">
                <span className="text-base font-semibold">{label}</span>
                <ArrowUpRight
                  className={`size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${group === value ? "text-primary-fixed" : "text-primary"}`}
                  aria-hidden
                />
              </div>
              <p
                className={`mt-1 text-[11px] leading-5 sm:text-xs ${group === value ? "text-white/70" : "text-on-surface-variant"}`}
              >
                {description}
              </p>
              {group === value && (
                <span
                  className="absolute inset-x-0 bottom-0 h-1 bg-primary-fixed"
                  aria-hidden
                />
              )}
            </button>
          ))}
        </div>

        <div className="mt-7 border border-outline-variant/70 bg-white shadow-[0_8px_36px_-24px_rgb(21_40_8/0.25)]">
          <div className="flex flex-col gap-3 border-b border-outline-variant/60 p-4 sm:p-5 xl:flex-row xl:items-center">
            <div className="mr-auto flex items-center gap-2 text-xs font-semibold tracking-wider text-on-surface uppercase">
              <SlidersHorizontal className="size-4 text-primary" aria-hidden />
              {bn ? "আপনার অনুসন্ধান" : "Explore the portfolio"}
            </div>
            <label className="relative w-full xl:max-w-sm">
              <span className="sr-only">
                {bn
                  ? "প্রকল্প বা কর্তৃপক্ষ খুঁজুন"
                  : "Search projects or authorities"}
              </span>
              <Search
                className="pointer-events-none absolute top-4 left-3 size-4 text-primary"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  changeFilters();
                }}
                placeholder={
                  bn
                    ? "প্রকল্প, কর্তৃপক্ষ বা জেলা খুঁজুন"
                    : "Search project, authority, or district"
                }
                className={`${fieldClass} pl-10`}
              />
            </label>
            <div className="grid w-full grid-cols-2 gap-3 xl:w-auto">
              <label>
                <span className="sr-only">{bn ? "বিভাগ" : "Division"}</span>
                <select
                  value={division}
                  onChange={(event) => {
                    setDivision(event.target.value);
                    changeFilters();
                  }}
                  className={`${fieldClass} xl:w-40`}
                >
                  <option value="">{bn ? "সকল বিভাগ" : "All divisions"}</option>
                  {divisions.map((value) => (
                    <option key={value} value={value}>
                      {bn ? (DIVISIONS_BN[value] ?? value) : value}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="sr-only">
                  {bn ? "জেলা নির্বাচন করুন" : "Choose district"}
                </span>
                <select
                  value={selected ?? ""}
                  onChange={(event) => {
                    setSelected(
                      (event.target.value || null) as DistrictId | null,
                    );
                    setTooltip({ id: null, x: 0, y: 0 });
                  }}
                  className={`${fieldClass} xl:w-44`}
                >
                  <option value="">{bn ? "সকল জেলা" : "All districts"}</option>
                  {DISTRICTS.filter((d) => activeIds.has(d.id))
                    .slice()
                    .sort((a, b) => a.en.localeCompare(b.en))
                    .map((d) => (
                      <option key={d.id} value={d.id}>
                        {names[d.id]} ({number(districtCounts.get(d.id) ?? 0)})
                      </option>
                    ))}
                </select>
              </label>
            </div>
            <button
              type="button"
              onClick={reset}
              disabled={!hasFilters}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 px-3 text-xs font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-default disabled:opacity-40"
            >
              <RotateCcw className="size-4" aria-hidden />
              {bn ? "রিসেট" : "Reset"}
            </button>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
            <div
              className="project-atlas relative isolate min-w-0 overflow-hidden bg-[#f0f5eb]"
              data-depth={depth}
            >
              <div
                className="atlas-world-grid pointer-events-none absolute inset-0 -z-10"
                aria-hidden
              />
              <div className="relative z-10 flex items-start justify-between gap-4 px-5 pt-6 sm:px-7">
                <div>
                  <p className="atlas-map-eyebrow text-[10px] font-semibold tracking-[0.2em] text-primary uppercase">
                    {bn ? "প্রকল্পের মানচিত্র" : "Geographic coverage"}
                  </p>
                  <h2 className="atlas-map-heading mt-1 text-lg font-semibold text-on-surface">
                    {bn ? "বাংলাদেশ" : "Bangladesh"}
                  </h2>
                  <p className="atlas-map-muted mt-1 max-w-72 text-xs leading-5 text-on-surface-variant">
                    {bn
                      ? "প্রকল্প দেখতে একটি জেলা নির্বাচন করুন।"
                      : "Select a district to explore our work."}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-4">
                  <div
                    className="atlas-view-toggle flex border border-primary/30 bg-white/70 p-1"
                    aria-label={bn ? "মানচিত্রের দৃশ্য" : "Map presentation"}
                  >
                    {[false, true].map((value) => (
                      <button
                        key={String(value)}
                        type="button"
                        aria-pressed={depth === value}
                        onClick={() => setDepth(value)}
                        className={`min-h-9 min-w-11 px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${depth === value ? "bg-primary text-white" : "text-primary hover:bg-primary/10"}`}
                      >
                        {value ? "3D" : "2D"}
                      </button>
                    ))}
                  </div>
                  <div
                    className="atlas-map-muted mr-2 flex flex-col items-center gap-1 text-primary/70"
                    aria-hidden
                  >
                    <span className="text-[10px] font-semibold">N</span>
                    <Compass className="size-7 stroke-1" />
                  </div>
                </div>
              </div>
              <div className="atlas-stage relative px-3 py-4 sm:px-7">
                <div className="atlas-orbit" aria-hidden />
                <div className="atlas-orbit atlas-orbit-outer" aria-hidden />
                <div className="atlas-floor" aria-hidden />
                <div className="atlas-terrain relative">
                  <BangladeshMap
                    activeIds={activeIds}
                    selectedId={selected}
                    nameById={names}
                    onSelect={(id) => {
                      setSelected(selected === id ? null : id);
                      setTooltip({ id: null, x: 0, y: 0 });
                    }}
                    onHover={(id, x, y) => setTooltip({ id, x, y })}
                    districtCounts={districtCounts}
                    showDistrictCallout
                    formatProjectCount={(count) =>
                      `${number(count)} ${bn ? "টি প্রকল্প" : count === 1 ? "project" : "projects"}`
                    }
                    className="atlas-map h-[55svh] min-h-[360px] w-full select-none sm:h-[62svh] lg:h-[65svh]"
                    ariaLabel={
                      bn
                        ? "বাংলাদেশের জেলাভিত্তিক প্রকল্পের মানচিত্র"
                        : "Project coverage across Bangladesh districts"
                    }
                  />
                </div>
                <div className="atlas-selection-card pointer-events-none absolute bottom-4 left-5 flex max-w-[calc(100%_-_2.5rem)] items-center gap-4 border border-primary/20 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:left-7">
                  <span className="flex size-9 shrink-0 items-center justify-center border border-primary/20 text-primary">
                    <MapPin className="size-4" aria-hidden />
                  </span>
                  <div>
                    <p className="atlas-map-heading text-xs font-semibold text-on-surface">
                      {selected
                        ? names[selected]
                        : bn
                          ? "বাংলাদেশজুড়ে"
                          : "Across Bangladesh"}
                    </p>
                    <p className="atlas-map-muted mt-1 text-[10px] text-on-surface-variant">
                      {selected
                        ? bn
                          ? "নির্বাচিত জেলা"
                          : "Selected district"
                        : bn
                          ? "একটি জেলা নির্বাচন করুন"
                          : "Choose a district to explore"}
                    </p>
                  </div>
                  <div className="ml-2 border-l border-primary/20 pl-4">
                    <p className="atlas-map-heading text-xl leading-none font-semibold tabular-nums text-primary">
                      {number(
                        selected
                          ? (districtCounts.get(selected) ?? 0)
                          : filtered.length,
                      )}
                    </p>
                    <p className="atlas-map-muted mt-1 text-[9px] text-on-surface-variant">
                      {bn ? "প্রকল্পের এন্ট্রি" : "project entries"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="atlas-map-legend relative z-10 mx-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-primary/15 py-5 sm:mx-7">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-on-surface-variant">
                  <span className="font-medium">
                    {bn ? "প্রতি জেলায় প্রকল্প" : "Projects per district"}
                  </span>
                  <span className="flex gap-3">
                    {[
                      { color: "#d9e9c4", label: `${number(1)}–${number(3)}` },
                      { color: "#a9ce81", label: `${number(4)}–${number(7)}` },
                      { color: "#71a548", label: `${number(8)}–${number(14)}` },
                      { color: "#356814", label: `${number(15)}+` },
                    ].map(({ color, label }) => (
                      <span key={color} className="flex items-center gap-1.5">
                        <span
                          className="size-2.5 border border-white/20"
                          style={{ backgroundColor: color }}
                          aria-hidden
                        />
                        {label}
                      </span>
                    ))}
                  </span>
                </div>
                <span className="flex items-center gap-2 text-[10px] text-on-surface-variant">
                  <span className="size-2.5 bg-[#c58b2a]" />
                  {bn ? "নির্বাচিত জেলা" : "Selected district"}
                </span>
              </div>
              <MapTooltip
                dark={depth}
                visible={tooltip.id !== null && activeIds.has(tooltip.id)}
                name={tooltip.id ? names[tooltip.id] : ""}
                count={tooltip.id ? (districtCounts.get(tooltip.id) ?? 0) : 0}
                countLabel={(n) =>
                  `${number(n)} ${bn ? "টি প্রকল্প" : "projects"}`
                }
                x={tooltip.x}
                y={tooltip.y}
              />
            </div>

            <aside
              className="flex min-w-0 flex-col border-t border-outline-variant/70 lg:border-t-0 lg:border-l"
              aria-label={bn ? "প্রকল্পের ফলাফল" : "Project results"}
            >
              <div className="border-b border-outline-variant/60 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
                      {bn ? "প্রকল্পের তালিকা" : "Project directory"}
                    </p>
                    <h2 className="mt-2 flex items-center gap-2 text-xl font-semibold text-on-surface">
                      <MapPin
                        className="size-5 shrink-0 text-primary"
                        aria-hidden
                      />
                      {selected
                        ? names[selected]
                        : bn
                          ? "দেশজুড়ে আমাদের কাজ"
                          : "Across the country"}
                    </h2>
                  </div>
                  {selected && (
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-label={
                        bn ? "জেলার নির্বাচন সরান" : "Clear district selection"
                      }
                      className="p-2 text-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <X className="size-4" aria-hidden />
                    </button>
                  )}
                </div>
                <p
                  aria-live="polite"
                  className="mt-3 text-xs text-on-surface-variant"
                >
                  <span className="font-semibold text-primary">
                    {number(projectList.length)}
                  </span>{" "}
                  {bn ? "টি প্রকল্পের এন্ট্রি" : "project entries"}
                  <span className="mx-2 text-outline">/</span>
                  {number(selected ? 1 : activeIds.size)}{" "}
                  {bn ? "টি জেলা" : "districts"}
                </p>
              </div>
              <div
                key={`${group}-${division}-${selected}-${query}`}
                data-lenis-prevent
                className="min-h-64 max-h-[65svh] flex-1 overflow-y-auto overscroll-contain [scrollbar-color:var(--color-outline-variant)_transparent] [scrollbar-width:thin] lg:max-h-[calc(65svh_+_38px)]"
                tabIndex={0}
                role="region"
                aria-label={
                  bn
                    ? "প্রকল্পের তালিকা স্ক্রল করুন"
                    : "Scrollable project list"
                }
              >
                {projectList.length === 0 ? (
                  <div className="flex flex-col items-center px-6 py-16 text-center">
                    <Search
                      className="mb-4 size-8 stroke-1 text-primary/50"
                      aria-hidden
                    />
                    <h3 className="text-base font-semibold">
                      {bn
                        ? "কোনো প্রকল্প পাওয়া যায়নি"
                        : "No matching projects"}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-on-surface-variant">
                      {bn
                        ? "অন্য নাম দিয়ে খুঁজুন অথবা ফিল্টার সরিয়ে দিন।"
                        : "Try another search or clear your filters to explore again."}
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-5 border-b border-primary py-1 text-xs font-semibold text-primary"
                    >
                      {bn ? "সকল প্রকল্প দেখুন" : "View all projects"}
                    </button>
                  </div>
                ) : (
                  <ul className="divide-y divide-outline-variant/50">
                    {projectList.map((project, index) => (
                      <li
                        key={`${project.districtId}-${index}`}
                        className="border-l-2 border-transparent p-5 transition-colors hover:border-primary hover:bg-surface-container-low sm:px-6"
                      >
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-primary">
                            <MapPin className="size-3" aria-hidden />
                            {names[project.districtId]}
                          </span>
                          <span className="bg-surface-container px-2 py-1 text-[9px] font-semibold tracking-wider text-secondary uppercase">
                            {bn && project.authorityGroup === "Others"
                              ? "অন্যান্য"
                              : project.authorityGroup}
                          </span>
                        </div>
                        <h3 className="text-[13px] leading-[1.7] font-semibold text-on-surface">
                          {project.title}
                        </h3>
                        <p className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-on-surface-variant">
                          <Building2
                            className="mt-1 size-3 shrink-0 text-primary/60"
                            aria-hidden
                          />
                          {project.authority}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex items-center gap-2 border-t border-outline-variant/60 bg-surface-container-low px-5 py-3 text-[10px] leading-5 text-on-surface-variant">
                <Layers3
                  className="size-3.5 shrink-0 text-primary"
                  aria-hidden
                />
                {bn
                  ? "প্রতিটি জেলার এন্ট্রি আলাদাভাবে দেখানো হয়েছে"
                  : "Each district entry is listed individually"}
              </div>
            </aside>
          </div>
          <dl className="grid grid-cols-2 border-t border-outline-variant/70 bg-forest-deep text-white sm:grid-cols-4">
            {[
              [
                bn ? "প্রকল্পের এন্ট্রি" : "Project entries",
                projectList.length,
              ],
              [
                bn ? "জেলা" : "Districts",
                new Set(selectedRows.map((row) => row.districtId)).size,
              ],
              [
                bn ? "বিভাগ" : "Divisions",
                new Set(selectedRows.map((row) => row.division)).size,
              ],
              [
                bn ? "কর্তৃপক্ষ" : "Authorities",
                new Set(selectedRows.map((row) => row.authority)).size,
              ],
            ].map(([label, value], index) => (
              <div
                key={label}
                className="border-r border-b border-white/10 px-5 py-5 last:border-r-0 sm:border-b-0 sm:px-7"
              >
                <dt className="flex items-center gap-2 text-[10px] tracking-wider text-white/65 uppercase">
                  <span className="text-primary-fixed/60">0{index + 1}</span>
                  {label}
                </dt>
                <dd className="mt-2 text-3xl font-semibold tracking-tight text-white tabular-nums">
                  {number(Number(value))}
                  <span className="ml-1 text-primary-fixed">.</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-5 max-w-4xl text-[11px] leading-6 text-on-surface-variant/80">
          {bn
            ? "একই প্রকল্প একাধিক জেলায় থাকলে প্রতিটি জেলার এন্ট্রি আলাদাভাবে গণনা করা হয়েছে। প্রকল্প ও কর্তৃপক্ষের নাম উৎসের তথ্য অনুযায়ী ইংরেজিতে দেখানো হয়েছে।"
            : "Projects spanning multiple districts are listed and counted in each district. Project and authority names follow the supplied source data."}
        </p>
      </div>
    </section>
  );
}
