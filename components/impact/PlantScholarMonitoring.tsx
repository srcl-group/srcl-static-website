import Image from "next/image";
import { plantScholarIcon } from "@/components/impact/plantScholarIcons";
import { TRACKING_ITEMS } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarMonitoringProps {
  lang: Locale;
  heading: string;
  body: string;
  trackingHeading: string;
}

export function PlantScholarMonitoring({ lang, heading, body, trackingHeading }: PlantScholarMonitoringProps) {
  const isBn = lang === "bn";
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr_0.9fr] lg:items-center">
      <div>
        <h2 className="font-headline-md text-on-surface">{heading}</h2>
        <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{body}</p>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-outline-variant/50">
        <Image
          src="/assets/plant-scholar/dashboard-mockup.png"
          alt="Plant Scholar monitoring dashboard showing tree counts, survival rate, species distribution and growth status"
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-contain bg-surface-container-lowest"
        />
      </div>

      <div className="rounded-xl bg-secondary p-6">
        <h3 className="font-title-lg text-on-primary">{trackingHeading}</h3>
        <ul className="mt-4 space-y-4">
          {TRACKING_ITEMS.map((item) => {
            const Icon = plantScholarIcon(item.icon);
            return (
              <li key={item.labelEn} className="flex gap-3">
                <Icon className="size-5 shrink-0 text-on-primary/80" aria-hidden />
                <div>
                  <p className="font-label-caps text-on-primary/90">{isBn ? item.labelBn : item.labelEn}</p>
                  <p className="font-body-sm text-on-primary/70">{isBn ? item.bodyBn : item.bodyEn}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
