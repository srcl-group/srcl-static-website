import { CountUp } from "./CountUp";
import type { Stat } from "@/lib/content";

interface MapStatsProps {
  stats: readonly Stat[];
}

export function MapStats({ stats }: MapStatsProps) {
  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-6 lg:justify-end">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-1">
          <dd>
            <CountUp
              value={stat.value}
              suffix={stat.suffix}
              pad={stat.pad}
              className="font-data-display text-primary"
            />
          </dd>
          <dt className="font-data-label text-on-surface-variant">{stat.label}</dt>
        </div>
      ))}
    </dl>
  );
}
