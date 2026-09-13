import { plantScholarIcon } from "@/components/impact/plantScholarIcons";
import { Cta } from "@/components/ui/cta";
import { PARTNER_TYPES } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarPartnerCtaProps {
  lang: Locale;
  heading: string;
  body: string;
  cta: string;
}

export function PlantScholarPartnerCta({ lang, heading, body, cta }: PlantScholarPartnerCtaProps) {
  const isBn = lang === "bn";
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
      <div>
        <h2 className="font-headline-md text-on-primary">{heading}</h2>
        <p className="font-body-md text-on-primary/80 mt-3 max-w-lg text-pretty">{body}</p>
        <Cta href={`/${lang}/impact/csr-esg-partnership`} variant="light" className="mt-6">
          {cta}
        </Cta>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {PARTNER_TYPES.map((pt) => {
          const Icon = plantScholarIcon(pt.icon);
          return (
            <div key={pt.titleEn} className="rounded-lg border border-on-primary/20 bg-on-primary/5 p-4">
              <Icon className="size-5 text-primary-fixed-dim" aria-hidden />
              <p className="font-body-sm text-on-primary mt-2 text-pretty">{isBn ? pt.titleBn : pt.titleEn}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
