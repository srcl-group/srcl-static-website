import { plantScholarIcon } from "@/components/impact/plantScholarIcons";
import { PROCESS_STEPS } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarProcessStepsProps {
  lang: Locale;
  heading: string;
}

export function PlantScholarProcessSteps({ lang, heading }: PlantScholarProcessStepsProps) {
  const isBn = lang === "bn";
  return (
    <div>
      <h2 className="font-headline-md text-on-surface text-center">{heading}</h2>
      <ol className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-7 lg:gap-3">
        {PROCESS_STEPS.map((step) => {
          const Icon = plantScholarIcon(step.icon);
          return (
            <li key={step.n} className="flex flex-col items-center text-center">
              <div className="flex size-16 items-center justify-center rounded-full border border-primary/30 bg-primary/8">
                <Icon className="size-7 text-primary" aria-hidden />
              </div>
              <span className="font-label-caps text-secondary mt-2">{step.n}</span>
              <h3 className="font-title-lg text-on-surface mt-1 text-balance">{isBn ? step.titleBn : step.titleEn}</h3>
              <p className="font-body-sm text-on-surface-variant mt-1 text-pretty">{isBn ? step.bodyBn : step.bodyEn}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
