"use client";

interface MapTooltipProps {
  name: string;
  count: number;
  countLabel: (n: number) => string;
  x: number;
  y: number;
  visible: boolean;
  dark?: boolean;
}

export function MapTooltip({
  name,
  count,
  countLabel,
  x,
  y,
  visible,
  dark = false,
}: MapTooltipProps) {
  if (!visible) return null;
  return (
    <div
      role="presentation"
      className={`pointer-events-none fixed z-50 w-[188px] border px-4 py-3 shadow-xl ${dark ? "border-primary-fixed/30 bg-[#102a1e] text-white" : "border-outline-variant bg-white text-on-surface"}`}
      style={{
        left: `clamp(12px, ${x + 16}px, calc(100vw - 200px))`,
        top: `clamp(12px, ${y + 16}px, calc(100dvh - 104px))`,
      }}
    >
      <p className="text-sm font-semibold leading-5">{name}</p>
      <p
        className={`mt-1 flex items-center gap-2 text-xs leading-5 ${dark ? "text-primary-fixed" : "text-primary"}`}
      >
        <span className="size-1.5 rounded-full bg-current" />
        {countLabel(count)}
      </p>
    </div>
  );
}
