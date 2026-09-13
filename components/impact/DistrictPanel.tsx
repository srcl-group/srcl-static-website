"use client";

import React, { useRef, useCallback } from "react";
import { coverImage, type Project } from "@/lib/projects";
import type { DistrictId } from "@/lib/bd-geo";
import Image from "next/image";

interface DistrictPanelProps {
  selectedId: DistrictId | null;
  selectedName: string | null;
  projects: Project[];
  nationwideCount: number;
  strings: {
    nationwideLabel: string;
    projectsIn: string;
    ongoing: string;
    completed: string;
    defaultPrompt: string;
  };
  mapHeight?: number;
}

export function DistrictPanel({ selectedName, projects, nationwideCount, strings, mapHeight }: DistrictPanelProps) {
  const listRef = useRef<HTMLUListElement | null>(null);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    const el = listRef.current;
    if (!el) return;
    const delta = e.deltaY;
    const atTop = el.scrollTop === 0;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;

    // Prevent page scroll only when we can scroll in the direction of the wheel
    if ((delta > 0 && !atBottom) || (delta < 0 && !atTop)) {
      e.preventDefault();
      e.stopPropagation();
      // Let browser's native scroll handle the actual scrolling (more performant)
    }
  }, []);
  if (!selectedName) {
    return (
      <div
        className="flex flex-col min-h-0 h-full rounded-lg border border-on-surface/15 p-6"
        style={mapHeight ? { height: `${mapHeight}px` } : undefined}
      >
        <p className="font-body-md text-on-surface-variant">{strings.defaultPrompt}</p>
        <p className="mt-3 font-data-label text-on-surface-variant/80">
          {nationwideCount} {strings.nationwideLabel}
        </p>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col min-h-0 h-full rounded-lg border border-on-surface/15 p-6"
      style={mapHeight ? { height: `${mapHeight}px` } : undefined}
    >
      <h3 className="font-title-lg text-on-surface">
        {strings.projectsIn.replace("{district}", selectedName)}
      </h3>
      <ul
        ref={listRef}
        onWheel={handleWheel}
        className="mt-4 flex flex-col gap-4 overflow-y-auto pr-2 flex-1"
      >
        {projects.map((p) => {
          const cover = coverImage(p);
          return (
          <li key={p.slug} className="border-l-2 border-primary-fixed-dim pl-4">
            <div className="w-full rounded-md overflow-hidden bg-on-surface/5">
              {cover ? (
                <Image
                  src={cover.src}
                  alt={cover.alt || p.title}
                  width={760}
                  height={300}
                  sizes="(max-width:640px) 100vw, 400px"
                  className="object-cover object-top w-full h-auto"
                  loading="lazy"
                />
              ) : (
                <div className="flex aspect-[19/7.5] w-full items-end bg-canopy-gradient p-3">
                  <span className="font-label-caps text-on-primary/90">{p.client}</span>
                </div>
              )}
            </div>
            <div className="mt-3">
              <p className="font-body-md text-on-surface">{p.title}</p>
              <p className="mt-1 font-body-sm text-on-surface-variant">{p.location}</p>
              <span className="mt-2 inline-block font-data-label text-primary">
                {p.status === "ongoing" ? strings.ongoing : strings.completed}
              </span>
            </div>
          </li>
          );
        })}
      </ul>
    </div>
  );
}
