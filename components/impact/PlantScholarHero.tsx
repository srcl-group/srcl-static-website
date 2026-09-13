import Image from "next/image";
import { Calendar, MapPin, Newspaper } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Cta } from "@/components/ui/cta";
import { Reveal } from "@/components/ui/Reveal";
import { Breadcrumb, type Crumb } from "@/components/layout/Breadcrumb";
import { HERO_IMAGES, ORGANIZER, CO_ORGANIZERS, MEDIA_COVERAGE } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarHeroProps {
  lang: Locale;
  crumbs: readonly Crumb[];
  dict: {
    title: string;
    titleBn: string;
    heroHeadline: string;
    lead: string;
    badgeLaunched: string;
    badgeVenue: string;
    badgeMedia: string;
    organizedByLabel: string;
    coOrganizedByLabel: string;
    becomePartnerCta: string;
    viewMediaCoverageCta: string;
  };
}

export function PlantScholarHero({ lang, crumbs, dict: p }: PlantScholarHeroProps) {
  return (
    <section className="relative min-h-[640px] lg:min-h-[720px]">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={HERO_IMAGES.main}
          alt="SRCL officials and guests planting a tree at the Plant Scholar launch"
          fill
          sizes="100vw"
          priority
          className="object-cover object-[50%_65%]"
        />
        {/* Dark scrim: solid on mobile (text spans full width), a
            left-to-right fade on larger screens so the photo reads on the right
            while the text column stays legible on the left. */}
        <div className="absolute inset-0 bg-black/90 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/95 lg:from-0% lg:via-black/85 lg:via-38% lg:to-transparent lg:to-52%" />
      </div>

      <Container className="relative pt-28 pb-14 md:pt-32 md:pb-20">
        <Reveal>
          <Breadcrumb tone="light" items={crumbs} />
        </Reveal>

        <div className="mt-8 max-w-xl lg:max-w-2xl">
          <Reveal delay={0.05}>
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-[110px] shrink-0 rounded-md bg-surface p-1.5">
                <Image
                  src="/assets/brand/SRCL-plant-scholar-logo.png"
                  alt={p.title}
                  fill
                  sizes="110px"
                  className="object-contain"
                />
              </span>
              <p className="font-headline-md text-on-primary/90">{p.titleBn}</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="font-display-md text-on-primary mt-6 text-balance">{p.heroHeadline}</h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="font-body-lg text-on-primary/85 mt-4 max-w-lg text-pretty">{p.lead}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <div className="flex items-center gap-2 text-on-primary/90">
                <Calendar className="size-4 shrink-0" aria-hidden />
                <span className="font-body-sm">{p.badgeLaunched}</span>
              </div>
              <div className="flex items-center gap-2 text-on-primary/90">
                <MapPin className="size-4 shrink-0" aria-hidden />
                <span className="font-body-sm">{p.badgeVenue}</span>
              </div>
              <div className="flex items-center gap-2 text-on-primary/90">
                <Newspaper className="size-4 shrink-0" aria-hidden />
                <span className="font-body-sm">
                  {MEDIA_COVERAGE.length}+ {p.badgeMedia}
                </span>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
              <div className="flex items-center gap-2">
                <span className="font-label-caps text-on-primary/70">{p.organizedByLabel}</span>
                <div className="relative h-8 w-20 rounded bg-surface p-1">
                  <Image src={ORGANIZER.logo} alt={ORGANIZER.name} fill sizes="80px" className="object-contain object-left" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-label-caps text-on-primary/70">{p.coOrganizedByLabel}</span>
                {CO_ORGANIZERS.map((org) => (
                  <div key={org.name} className="relative h-7 w-[70px] rounded bg-surface p-1">
                    <Image src={org.logo} alt={org.name} fill sizes="70px" className="object-contain object-left" />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Cta href={`/${lang}/impact/csr-esg-partnership`}>{p.becomePartnerCta}</Cta>
              <Cta href="#media-coverage" variant="ghost-light">
                {p.viewMediaCoverageCta}
              </Cta>
            </div>
          </Reveal>
        </div>
      </Container>

      {/* Floating launch-event photos, stacked over the right side of the
          full-bleed photo. Hidden below lg: there isn't room for them once
          the scrim goes full-bleed and the text takes the full width. */}
      <Reveal delay={0.15} className="absolute top-[10%] right-[5%] hidden w-[24%] max-w-[260px] lg:block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border-4 border-surface shadow-xl">
          <Image src={HERO_IMAGES.inset1} alt="Panel discussion at the Plant Scholar launch event" fill sizes="260px" className="object-cover" />
        </div>
      </Reveal>
      <Reveal delay={0.2} className="absolute bottom-[8%] right-[5%] hidden w-[24%] max-w-[260px] lg:block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border-4 border-surface shadow-xl">
          <Image src={HERO_IMAGES.inset2} alt="Speaker addressing attendees at the Plant Scholar launch" fill sizes="260px" className="object-cover" />
        </div>
      </Reveal>
    </section>
  );
}
