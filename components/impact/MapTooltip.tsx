"use client";

interface MapTooltipProps {
  name: string;
  count: number;
  countLabel: (n: number) => string;
  x: number;
  y: number;
  visible: boolean;
}

export function MapTooltip({ name, count, countLabel, x, y, visible }: MapTooltipProps) {
  if (!visible) return null;
  return (
    <div
      role="presentation"
      className="pointer-events-none fixed z-50 rounded-md bg-surface px-3 py-2 shadow-lg"
      style={{ left: x + 14, top: y + 14 }}
    >
      <p className="font-data-label text-on-surface">{name}</p>
      <p className="font-body-sm text-on-surface-variant">{countLabel(count)}</p>
    </div>
  );
}
