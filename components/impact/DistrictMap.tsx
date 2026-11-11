"use client";

import { useState } from "react";
import { BD_VIEWBOX, BD_DISTRICT_GEO, type DistrictId } from "@/lib/bd-geo";

interface DistrictMapProps {
  className?: string;
  ariaLabel?: string;
  districtCounts?: ReadonlyMap<DistrictId, number>;
  showDistrictCallout?: boolean;
  formatProjectCount?: (count: number) => string;
  activeIds: Set<DistrictId>;
  selectedId: DistrictId | null;
  nameById: Record<DistrictId, string>;
  onSelect: (id: DistrictId) => void;
  onHover: (id: DistrictId | null, x: number, y: number) => void;
}

const ALL_IDS = Object.keys(BD_DISTRICT_GEO) as DistrictId[];
const HOVER_FILL = "#dc2626";
const INACTIVE_FILL = "#d4d4d4";

export function DistrictMap({
  activeIds,
  selectedId,
  nameById,
  onSelect,
  onHover,
  className = "h-auto w-full select-none",
  ariaLabel = "Map of Bangladesh districts where SRCL has worked",
  districtCounts,
  showDistrictCallout = false,
  formatProjectCount = (count) =>
    `${count} ${count === 1 ? "project" : "projects"}`,
}: DistrictMapProps) {
  const [hoveredId, setHoveredId] = useState<DistrictId | null>(null);
  const selectedGeo = selectedId ? BD_DISTRICT_GEO[selectedId] : null;
  const calloutLeft = selectedGeo ? selectedGeo.label.x < 600 : false;
  const calloutY = selectedGeo
    ? Math.max(70, Math.min(1130, selectedGeo.label.y - 90))
    : 0;

  return (
    <svg
      viewBox={showDistrictCallout ? "-320 -30 1840 1260" : BD_VIEWBOX}
      role="group"
      aria-label={ariaLabel}
      className={className}
    >
      {/* Pass 1: district polygons + interaction */}
      {ALL_IDS.map((id) => {
        const geo = BD_DISTRICT_GEO[id];
        const active = activeIds.has(id);
        const selected = selectedId === id;
        const hovered = active && hoveredId === id;
        const count = districtCounts?.get(id) ?? 0;
        const activityFill = districtCounts
          ? count >= 15
            ? "#356814"
            : count >= 8
              ? "#71a548"
              : count >= 4
                ? "#a9ce81"
                : "#d9e9c4"
          : "var(--color-primary)";
        const highlight = districtCounts ? "#c58b2a" : HOVER_FILL;
        const fill = hovered
          ? highlight
          : selected
            ? highlight
            : active
              ? activityFill
              : districtCounts
                ? "#e1e5dc"
                : INACTIVE_FILL;
        return (
          <g
            key={id}
            data-region={id}
            data-selected={selected}
            className="transition-[fill] duration-200"
            style={{
              cursor: active ? "pointer" : "default",
              filter:
                hovered && !districtCounts
                  ? "drop-shadow(0 0 6px rgba(220, 38, 38, 0.55))"
                  : undefined,
            }}
            tabIndex={active ? 0 : undefined}
            role={active ? "button" : undefined}
            aria-pressed={active ? selected : undefined}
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
                stroke={
                  hovered || selected
                    ? highlight
                    : districtCounts
                      ? "#ffffff"
                      : "var(--color-forest-deep)"
                }
                strokeWidth={hovered || selected ? 1.5 : 0.6}
              />
            ))}
          </g>
        );
      })}
      {/* Pass 2: labels, hover-only, painted above every polygon so they are never covered */}
      {ALL_IDS.map((id) => {
        if (!activeIds.has(id)) return null;
        if (showDistrictCallout && selectedId === id) return null;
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
            style={{
              fontSize: 18,
              fontWeight: 800,
              opacity: hovered || selected ? 1 : 0,
            }}
          >
            {nameById[id]}
          </text>
        );
      })}
      {showDistrictCallout && selectedId && selectedGeo && (
        <g
          className="atlas-district-callout pointer-events-none"
          aria-hidden="true"
        >
          <polyline
            points={`${selectedGeo.label.x},${selectedGeo.label.y} ${calloutLeft ? -10 : 1210},${calloutY} ${calloutLeft ? -35 : 1235},${calloutY}`}
            fill="none"
            stroke="#e6b759"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
          <circle
            cx={selectedGeo.label.x}
            cy={selectedGeo.label.y}
            r={22}
            fill="#e6b759"
            fillOpacity={0.15}
            stroke="#e6b759"
            strokeOpacity={0.6}
            strokeWidth={1}
          />
          <circle
            cx={selectedGeo.label.x}
            cy={selectedGeo.label.y}
            r={5}
            fill="#fff"
            stroke="#c58b2a"
            strokeWidth={2}
          />
          <rect
            x={calloutLeft ? -305 : 1235}
            y={calloutY - 51}
            width={270}
            height={102}
            fill="#152808"
            stroke="#e6b759"
            strokeWidth={1.5}
          />
          <text
            x={calloutLeft ? -170 : 1370}
            y={calloutY - 14}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#ffffff"
            fontSize={30}
            fontWeight={600}
            textLength={nameById[selectedId].length > 14 ? 240 : undefined}
            lengthAdjust="spacingAndGlyphs"
          >
            {nameById[selectedId]}
          </text>
          <text
            x={calloutLeft ? -170 : 1370}
            y={calloutY + 25}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={25}
            fontWeight={500}
          >
            {formatProjectCount(districtCounts?.get(selectedId) ?? 0)}
          </text>
        </g>
      )}
    </svg>
  );
}
