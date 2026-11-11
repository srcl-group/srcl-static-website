import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Cta } from "@/components/ui/cta";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ROOFTOP_SOLAR, ROOFTOP_SOLAR_IMAGES } from "@/lib/rooftop-solar";
import type { Locale } from "@/lib/i18n";

export function RooftopSolarSection({ lang }: { lang: Locale }) {
  const c = ROOFTOP_SOLAR[lang];
  return (
    <section
      aria-labelledby="rooftop-solar-heading"
      className="bg-surface-container-low py-section"
    >
      <Container>
        <Reveal>
          <SectionHeader
            title={<span id="rooftop-solar-heading">{c.title}</span>}
          />
        </Reveal>
        <div className="mt-12 grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <figure>
              <div className="relative aspect-[3/2] overflow-hidden rounded-lg border border-outline-variant/50 shadow-[0_24px_48px_-28px_rgba(28,42,30,0.4)]">
                <Image
                  src={ROOFTOP_SOLAR_IMAGES.rooftop.src}
                  alt={ROOFTOP_SOLAR_IMAGES.rooftop[lang]}
                  fill
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </figure>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="font-label-caps text-primary">{c.eyebrow}</p>
            <h3 className="font-headline-lg mt-4 max-w-xl text-balance text-on-surface">
              {c.headline}
            </h3>
            <p className="font-body-lg mt-5 max-w-2xl text-pretty text-on-surface-variant">
              {c.lead}
            </p>
            <ul className="mt-8 grid gap-4">
              {c.services.slice(0, 3).map((service) => (
                <li
                  key={service.title}
                  className="font-data-label border-l-2 border-primary pl-3 text-on-surface"
                >
                  {service.title}
                </li>
              ))}
            </ul>
            <Cta href={`/${lang}/expertise/rooftop-solar`} className="mt-8">
              {c.cta}
              <ArrowRight className="size-4" aria-hidden />
            </Cta>
            <Link
              href={`/${lang}/contact`}
              className="font-body-sm mt-5 block w-fit text-secondary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {c.contact}
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
