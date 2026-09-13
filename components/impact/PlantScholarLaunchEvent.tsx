import { LAUNCH_OFFICIALS } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarLaunchEventProps {
  lang: Locale;
  heading: string;
  body: string;
}

export function PlantScholarLaunchEvent({ lang, heading, body }: PlantScholarLaunchEventProps) {
  const isBn = lang === "bn";
  return (
    <div>
      <h2 className="font-headline-md text-on-surface">{heading}</h2>
      <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{body}</p>

      <dl className="mt-8 divide-y divide-outline-variant/50 border-t border-outline-variant/50">
        {LAUNCH_OFFICIALS.map((o) => (
          <div key={o.roleEn} className="grid grid-cols-[9rem_1fr] gap-4 py-4 first:pt-0">
            <dt className="font-label-caps text-secondary">{isBn ? o.roleBn : o.roleEn}</dt>
            <div>
              <dd className="font-body-sm text-on-surface">{o.name}</dd>
              {(isBn ? o.detailBn : o.detailEn) && (
                <dd className="font-body-sm text-on-surface-variant mt-0.5">{isBn ? o.detailBn : o.detailEn}</dd>
              )}
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
