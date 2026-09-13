import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { MapStats } from "@/components/impact/MapStats";
import { LogoStrip } from "@/components/impact/LogoStrip";
import { ComingSoon } from "@/components/impact/ComingSoon";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import {
  YSC_2025_STATS,
  YSC_2025_WINNERS,
  YSC_2025_JURY,
  YSC_2025_FINALISTS,
  YSC_2025_AWARDS,
  YSC_MEDIA_OUTLETS,
} from "@/lib/ysc";
import {
  YSC_2025_STATS_BN,
  YSC_2025_WINNERS_BN,
  YSC_2025_JURY_BN,
  YSC_2025_FINALISTS_BN,
  YSC_2025_AWARDS_BN,
} from "@/lib/ysc-bn";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    title: "Youth Sustainability Challenge 2025",
    description: "Results of the 2025 edition of SRCL's Youth Sustainability Challenge: winners, jury, and finalists.",
    path: `/${lang}/impact/youth-sustainability-challenge/2025`,
  });
}

export default async function Ysc2025Page({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.yscYear2025;
  const comingSoon = dict.pages.impactCommon.comingSoonLabel;
  const isBn = lang === "bn";
  const stats = isBn ? YSC_2025_STATS_BN : YSC_2025_STATS;
  const winners = isBn ? YSC_2025_WINNERS_BN : YSC_2025_WINNERS;
  const jury = isBn ? YSC_2025_JURY_BN : YSC_2025_JURY;
  const finalists = isBn ? YSC_2025_FINALISTS_BN : YSC_2025_FINALISTS;
  const awards = isBn ? YSC_2025_AWARDS_BN : YSC_2025_AWARDS;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.theme}
        title={p.title}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.youthSustainabilityChallenge, href: `/${lang}/impact/youth-sustainability-challenge` },
          { label: p.title },
        ]}
        aside={<MapStats stats={stats} />}
      />

      <section className="py-section">
        <Container>
          <div className="space-y-10">
            <div className="max-w-3xl">
              <h2 className="font-headline-md text-on-surface">{p.timelineHeading}</h2>
              <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.timelineBody}</p>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.winnersHeading}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {winners.map((winner) => (
                  <Reveal key={winner.category} as="article">
                    <div className="overflow-hidden rounded-xl border border-outline-variant/60 bg-surface">
                      <div className="relative aspect-square">
                        <Image
                          src={winner.photo}
                          alt={`${winner.name}, ${winner.category} category winner`}
                          fill
                          className="object-cover"
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        />
                      </div>
                      <div className="p-4">
                        <span className="font-label-caps text-secondary">{winner.category}</span>
                        <h3 className="font-title-lg text-on-surface mt-1">{winner.name}</h3>
                        <p className="font-body-sm text-on-surface-variant mt-1">{winner.institution}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.juryHeading}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {jury.map((member) => (
                  <Reveal key={member.name}>
                    <div className="rounded-xl border border-outline-variant/60 bg-surface p-6">
                      <div className="bg-canopy-gradient text-on-primary font-title-lg flex size-12 items-center justify-center rounded-full">
                        {member.initials}
                      </div>
                      <h3 className="font-title-lg text-on-surface mt-4">{member.name}</h3>
                      <p className="font-body-sm text-on-surface-variant mt-2">{member.bio}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.awardsHeading}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {awards.map((tier) => (
                  <Reveal key={tier.title}>
                    <div className="rounded-xl border border-outline-variant/60 bg-surface-container-low p-5">
                      <h3 className="font-title-lg text-on-surface">{tier.title}</h3>
                      <p className="font-body-sm text-on-surface-variant mt-1">{tier.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.finalistsHeading}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {finalists.map((finalist) => (
                  <Reveal key={`${finalist.category}-${finalist.name}`}>
                    <div className="rounded-xl border border-outline-variant/60 bg-surface p-4">
                      <span className="font-label-caps text-secondary">{finalist.category}</span>
                      <h3 className="font-title-lg text-on-surface mt-1">{finalist.name}</h3>
                      <p className="font-body-sm text-on-surface-variant mt-1">{finalist.institution}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="max-w-3xl">
              <h2 className="font-headline-md text-on-surface">{p.awardCeremonyHeading}</h2>
              <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.awardCeremonyBody}</p>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.galleryHeading}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {["hero-1.webp", "hero-2.webp", "hero-3.webp"].map((file) => (
                  <div key={file} className="relative aspect-video overflow-hidden rounded-xl">
                    <Image
                      src={`/assets/ysc/${file}`}
                      alt="Youth Sustainability Challenge 2025 event photo"
                      fill
                      className="object-cover"
                      sizes="(min-width: 640px) 33vw, 100vw"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.mediaHeading}</h2>
              <div className="mt-3">
                <LogoStrip names={YSC_MEDIA_OUTLETS} />
              </div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.impactSummaryHeading}</h2>
              <div className="mt-3 max-w-xl">
                <ComingSoon label={comingSoon} />
              </div>
            </div>

            <div className="pt-4">
              <Link
                href={`/${lang}/impact/youth-sustainability-challenge`}
                className="inline-flex items-center gap-2 text-primary hover:text-primary-container transition-colors"
              >
                <ChevronLeft className="size-4" aria-hidden />
                <span className="font-label-caps text-sm">{dict.nav.youthSustainabilityChallenge}</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
