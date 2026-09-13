import { plantScholarIcon } from "@/components/impact/plantScholarIcons";
import { WHY_CARDS } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarWhySectionProps {
  lang: Locale;
  heading: string;
}

export function PlantScholarWhySection({ lang, heading }: PlantScholarWhySectionProps) {
  const isBn = lang === "bn";
  return (
    <div>
      <h2 className="font-headline-md text-on-surface">{heading}</h2>
      <div className="mt-8 divide-y divide-outline-variant/50 border-t border-outline-variant/50">
        {WHY_CARDS.map((card) => {
          const Icon = plantScholarIcon(card.icon);
          return (
            <div key={card.titleEn} className="flex gap-4 py-6 first:pt-0">
              <span className="bg-primary-container/15 flex size-11 shrink-0 items-center justify-center rounded-full">
                <Icon className="size-5 text-primary" aria-hidden />
              </span>
              <div>
                <h3 className="font-title-lg text-on-surface">{isBn ? card.titleBn : card.titleEn}</h3>
                <p className="font-body-sm text-on-surface-variant mt-1.5 text-pretty">{isBn ? card.bodyBn : card.bodyEn}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
