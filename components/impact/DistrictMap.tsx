"use client";

import { useState } from "react";
import { BD_VIEWBOX, BD_DISTRICT_GEO, type DistrictId } from "@/lib/bd-geo";

interface DistrictMapProps {
  activeIds: Set<DistrictId>;
  selectedId: DistrictId | null;
  nameById: Record<DistrictId, string>;
  onSelect: (id: DistrictId) => void;
  onHover: (id: DistrictId | null, x: number, y: number) => void;
}

const ALL_IDS = Object.keys(BD_DISTRICT_GEO) as DistrictId[];
const HOVER_FILL = "#dc2626";
const INACTIVE_FILL = "#d4d4d4";

export function DistrictMap({ activeIds, selectedId, nameById, onSelect, onHover }: DistrictMapProps) {
  const [hoveredId, setHoveredId] = useState<DistrictId | null>(null);

  return (
    <svg
      viewBox={BD_VIEWBOX}
      role="group"
      aria-label="Map of Bangladesh districts where SRCL has worked"
      className="h-auto w-full select-none"
    >
      {/* Pass 1: district polygons + interaction */}
      {ALL_IDS.map((id) => {
        const geo = BD_DISTRICT_GEO[id];
        const active = activeIds.has(id);
        const selected = selectedId === id;
        const hovered = active && hoveredId === id;
        const fill = hovered
          ? HOVER_FILL
          : selected
            ? HOVER_FILL
            : active
              ? "var(--color-primary)"
              : INACTIVE_FILL;
        return (
          <g
            key={id}
            data-region={id}
            className="transition-[fill] duration-200"
            style={{
              cursor: active ? "pointer" : "default",
              filter: hovered ? "drop-shadow(0 0 6px rgba(220, 38, 38, 0.55))" : undefined,
            }}
            tabIndex={active ? 0 : undefined}
            role={active ? "button" : undefined}
            aria-label={active ? nameById[id] : undefined}
            onClick={active ? () => onSelect(id) : undefined}
            onKeyDown={
              active
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(id);
                    }
                  }
                : undefined
            }
            onMouseMove={
              active
                ? (e) => {
                    setHoveredId(id);
                    onHover(id, e.clientX, e.clientY);
                  }
                : undefined
            }
            onMouseLeave={
              active
                ? () => {
                    setHoveredId(null);
                    onHover(null, 0, 0);
                  }
                : undefined
            }
          >
            {geo.paths.map((d, i) => (
              <path
                key={i}
                d={d}
                fill={fill}
                stroke={hovered || selected ? HOVER_FILL : "var(--color-forest-deep)"}
                strokeWidth={hovered || selected ? 1.5 : 0.6}
              />
            ))}
          </g>
        );
      })}
      {/* Pass 2: labels, hover-only, painted above every polygon so they are never covered */}
      {ALL_IDS.map((id) => {
        if (!activeIds.has(id)) return null;
        const geo = BD_DISTRICT_GEO[id];
        const hovered = hoveredId === id;
        const selected = selectedId === id;
        return (
          <text
            key={`${id}-label`}
            x={geo.label.x}
            y={geo.label.y}
            textAnchor="middle"
            className="pointer-events-none font-data-label transition-opacity duration-200"
            fill="var(--color-on-surface)"
            style={{ fontSize: 18, fontWeight: 800, opacity: hovered || selected ? 1 : 0 }}
          >
            {nameById[id]}
          </text>
        );
      })}
    </svg>
  );
}
