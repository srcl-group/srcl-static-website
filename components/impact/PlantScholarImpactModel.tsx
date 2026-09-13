import { plantScholarIcon } from "@/components/impact/plantScholarIcons";
import { IMPACT_PILLARS, SDGS } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarImpactModelProps {
  lang: Locale;
  impactHeading: string;
  sdgHeading: string;
  sdgLead: string;
}

export function PlantScholarImpactModel({ lang, impactHeading, sdgHeading, sdgLead }: PlantScholarImpactModelProps) {
  const isBn = lang === "bn";
  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <h2 className="font-headline-md text-on-surface">{impactHeading}</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {IMPACT_PILLARS.map((pillar) => {
            const Icon = plantScholarIcon(pillar.icon);
            return (
              <div key={pillar.titleEn} className="rounded-xl bg-secondary p-5">
                <Icon className="size-6 text-primary-fixed-dim" aria-hidden />
                <h3 className="font-title-lg text-on-primary mt-3 text-balance">{isBn ? pillar.titleBn : pillar.titleEn}</h3>
                <p className="font-body-sm text-on-primary/75 mt-1 text-pretty">{isBn ? pillar.bodyBn : pillar.bodyEn}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="font-headline-md text-on-surface">{sdgHeading}</h2>
        <p className="font-body-sm text-on-surface-variant mt-2 text-pretty">{sdgLead}</p>
        <div className="mt-4 grid grid-cols-4 gap-3">
          {SDGS.map((sdg) => (
            <div
              key={sdg.number}
              className={`flex aspect-square flex-col items-center justify-center rounded-lg p-2 text-center text-white ${sdg.colorClass}`}
              title={isBn ? sdg.labelBn : sdg.labelEn}
            >
              <span className="font-display-md">{sdg.number}</span>
              <span className="font-label-caps mt-0.5 text-[9px] leading-tight">{isBn ? sdg.labelBn : sdg.labelEn}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
