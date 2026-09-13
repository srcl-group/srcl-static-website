"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search, MapPin, Building } from "lucide-react";
import { coverImage, type Project, type ProjectStatus } from "@/lib/projects";

interface ProjectRegisterProps {
  projects: readonly Project[];
  /** Base href for project detail links, e.g. "/en/projects" */
  projectSlugPrefix: string;
  labels?: {
    all: string;
    ongoing: string;
    completed: string;
    searchPlaceholder: string;
    noResults: string;
    previous?: string;
    next?: string;
    pageOf?: string; // "Page {page} of {total}"
  };
}

type Filter = "all" | ProjectStatus;

const PAGE_SIZE = 12;

const DEFAULT_LABELS = {
  all: "All",
  ongoing: "Ongoing",
  completed: "Completed",
  searchPlaceholder: "Search by name, client, or location",
  noResults: "No projects match your search. Try a different client or location.",
  previous: "Previous",
  next: "Next",
  pageOf: "Page {page} of {total}",
};

/** Filterable, searchable project register. */
export function ProjectRegister({ projects, projectSlugPrefix, labels }: ProjectRegisterProps) {
  const L = { ...DEFAULT_LABELS, ...labels };
  const FILTERS: readonly { key: Filter; label: string }[] = [
    { key: "all", label: L.all },
    { key: "ongoing", label: L.ongoing },
    { key: "completed", label: L.completed },
  ];
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const listTopRef = useRef<HTMLDivElement | null>(null);

  // Allow deep-links from the header dropdown: /projects#ongoing, #completed.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "ongoing" || hash === "completed") setFilter(hash);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = projects.filter((p) => {
      if (filter !== "all" && p.status !== filter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q)
      );
    });
    // ponytail: stable partition, not a sort, so equal-priority order is unaffected
    const withImage = filtered.filter((p) => coverImage(p));
    const withoutImage = filtered.filter((p) => !coverImage(p));
    return [...withImage, ...withoutImage];
  }, [projects, filter, query]);

  useEffect(() => {
    setPage(1);
  }, [filter, query]);

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const pagedResults = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function goToPage(next: number) {
    setPage(next);
    listTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter projects" className="inline-flex gap-1 border border-outline-variant/60 p-1">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-1.5 font-label-caps transition-colors ${
                filter === f.key
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <label className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 size-4 text-on-surface-variant" aria-hidden />
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={L.searchPlaceholder}
            className="w-full border border-outline-variant/60 bg-surface-container-lowest py-2 pl-9 pr-4 font-body-sm text-on-surface placeholder:text-on-surface-variant/70 focus-visible:border-primary sm:w-80"
          />
        </label>
      </div>

      <p ref={listTopRef} className="font-data-label text-on-surface-variant/70 mt-5 scroll-mt-24" aria-live="polite">
        {results.length} {results.length === 1 ? "project" : "projects"}
      </p>

      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {pagedResults.map((p) => (
          <li key={p.slug}>
            <Link
              href={`${projectSlugPrefix}/${p.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-lg border border-outline-variant/60 bg-surface-container-lowest transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                {(() => {
                  const cover = coverImage(p);
                  return cover ? (
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      loading="lazy"
                      className="object-cover object-[center_25%] transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex size-full items-end bg-canopy-gradient p-4">
                      <span className="font-label-caps text-on-primary/90">{p.client}</span>
                    </div>
                  );
                })()}
                <span
                  className={`font-label-caps absolute left-4 top-4 px-2.5 py-1 backdrop-blur-sm ${
                    p.status === "ongoing"
                      ? "bg-secondary-container/90 text-on-secondary-container"
                      : "bg-surface/90 text-on-surface-variant"
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <div className="flex grow flex-col p-6">
                <h3 className="font-title-lg text-on-surface text-balance group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <dl className="mt-4 space-y-1.5 font-body-sm text-on-surface-variant">
                  <div className="flex items-start gap-2">
                    <Building className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <dd>{p.client}</dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    <dd>{p.location}</dd>
                  </div>
                </dl>
                <span className="mt-5 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
                  View project <ArrowUpRight className="size-3.5" aria-hidden />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {results.length === 0 && (
        <p className="font-body-md text-on-surface-variant mt-8">{L.noResults}</p>
      )}

      {pageCount > 1 && (
        <nav aria-label="Project pages" className="mt-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
            className="font-label-caps px-4 py-2 border border-outline-variant/60 text-on-surface-variant hover:text-primary disabled:opacity-40 disabled:hover:text-on-surface-variant"
          >
            {L.previous}
          </button>
          <span className="font-data-label text-on-surface-variant/70">
            {L.pageOf.replace("{page}", String(page)).replace("{total}", String(pageCount))}
          </span>
          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page === pageCount}
            className="font-label-caps px-4 py-2 border border-outline-variant/60 text-on-surface-variant hover:text-primary disabled:opacity-40 disabled:hover:text-on-surface-variant"
          >
            {L.next}
          </button>
        </nav>
      )}
    </div>
  );
}
