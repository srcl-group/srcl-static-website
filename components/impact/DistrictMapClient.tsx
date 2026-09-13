"use client";

import { useMemo, useState, useRef, useEffect } from "react";
import type { DistrictId } from "@/lib/bd-geo";
import type { Project } from "@/lib/projects";
import { DistrictMap } from "./DistrictMap";
import { MapTooltip } from "./MapTooltip";
import { DistrictPanel } from "./DistrictPanel";

interface DistrictMapClientProps {
  intro: string;
  activeIds: DistrictId[];
  nameById: Record<DistrictId, string>;
  projectsByDistrict: Partial<Record<DistrictId, Project[]>>;
  nationwideCount: number;
  strings: {
    nationwideLabel: string;
    projectsIn: string;
    ongoing: string;
    completed: string;
    defaultPrompt: string;
    projectsCountOne: string; // "1 project"
    projectsCountMany: string; // "{n} projects"
  };
}

export function DistrictMapClient({
  intro,
  activeIds,
  nameById,
  projectsByDistrict,
  nationwideCount,
  strings,
}: DistrictMapClientProps) {
  const activeSet = useMemo(() => new Set(activeIds), [activeIds]);
  const [selectedId, setSelectedId] = useState<DistrictId | null>(
    activeIds.includes("dhaka") ? "dhaka" : null,
  );
  const [tooltip, setTooltip] = useState<{ id: DistrictId | null; x: number; y: number }>({
    id: null,
    x: 0,
    y: 0,
  });

  const countFor = (id: DistrictId) => projectsByDistrict[id]?.length ?? 0;
  const countLabel = (n: number) =>
    n === 1 ? strings.projectsCountOne : strings.projectsCountMany.replace("{n}", String(n));

  const selectedProjects = selectedId ? projectsByDistrict[selectedId] ?? [] : [];

  const mapRef = useRef<HTMLDivElement | null>(null);
  const [mapHeight, setMapHeight] = useState<number | null>(null);

  // Measure map container height and update on resize
  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setMapHeight(el.getBoundingClientRect().height);
    });
    ro.observe(el);
    // initial
    setMapHeight(el.getBoundingClientRect().height);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] lg:gap-12">
      <div className="order-2 lg:order-1">
        <DistrictPanel
          selectedId={selectedId}
          selectedName={selectedId ? nameById[selectedId] : null}
          projects={selectedProjects}
          nationwideCount={nationwideCount}
          strings={strings}
          mapHeight={mapHeight ?? undefined}
        />
      </div>
      <div className="order-1 lg:order-2">
        <p className="mb-4 font-body-md text-on-surface-variant">{intro}</p>
        <div className="relative" ref={mapRef}>
          <DistrictMap
            activeIds={activeSet}
            selectedId={selectedId}
            nameById={nameById}
            onSelect={setSelectedId}
            onHover={(id, x, y) => setTooltip({ id, x, y })}
          />
          <MapTooltip
            name={tooltip.id ? nameById[tooltip.id] : ""}
            count={tooltip.id ? countFor(tooltip.id) : 0}
            countLabel={countLabel}
            x={tooltip.x}
            y={tooltip.y}
            visible={tooltip.id !== null && activeSet.has(tooltip.id)}
          />
        </div>
      </div>
    </div>
  );
}
