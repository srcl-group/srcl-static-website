import type { Metadata } from "next";
import { EventReportLink, PressReleaseVideoCard } from "@/components/impact/PressKit";
import { YouTubeEmbed } from "@/components/ui/YouTubeEmbed";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PlantScholarHero } from "@/components/impact/PlantScholarHero";
import { PlantScholarMediaStrip } from "@/components/impact/PlantScholarMediaStrip";
import { PlantScholarWhySection } from "@/components/impact/PlantScholarWhySection";
import { PlantScholarLaunchEvent } from "@/components/impact/PlantScholarLaunchEvent";
import { PlantScholarProcessSteps } from "@/components/impact/PlantScholarProcessSteps";
import { PlantScholarMonitoring } from "@/components/impact/PlantScholarMonitoring";
import { PlantScholarImpactModel } from "@/components/impact/PlantScholarImpactModel";
import { PlantScholarLaunchGallery } from "@/components/impact/PlantScholarLaunchGallery";
import { PlantScholarMediaCoverage } from "@/components/impact/PlantScholarMediaCoverage";
import { PlantScholarPartnerCta } from "@/components/impact/PlantScholarPartnerCta";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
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
    title: "Plant Scholar (Brikkho Britti)",
    description: "SRCL's flagship tree stewardship and climate action initiative.",
    path: `/${lang}/impact/plant-scholar`,
  });
}

export default async function PlantScholarPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.plantScholar;

  return (
    <main id="main" className="flex-1">
      {/* PlantScholarHero carries the visual H1/lead and the breadcrumb trail
          (with its JSON-LD) directly over its full-bleed photo, so PageHero
          isn't used here (it would duplicate that content in its own banner
          band). */}
      <PlantScholarHero
        lang={lang}
        dict={p}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.plantScholar },
        ]}
      />

      <PlantScholarMediaStrip heading={p.mediaStripHeading} />

      <section className="pt-16 pb-section">
        <Container>
          <Reveal className="relative aspect-video overflow-hidden rounded-lg sm:aspect-[21/9]">
            <YouTubeEmbed videoId="x41JK24972U" title={p.launchEventHeading} fill />
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <Reveal delay={0.05}>
              <PlantScholarWhySection lang={lang} heading={p.whyHeading} />
            </Reveal>
            <Reveal delay={0.1}>
              <PlantScholarLaunchEvent lang={lang} heading={p.launchEventHeading} body={p.launchEventBody} />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <Reveal>
            <PlantScholarProcessSteps lang={lang} heading={p.howItWorksHeading} />
          </Reveal>
          <Reveal delay={0.1} className="mt-16">
            <PlantScholarMonitoring
              lang={lang}
              heading={p.monitoringHeading}
              body={p.monitoringBody}
              trackingHeading={p.trackingHeading}
            />
          </Reveal>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <Reveal>
            <PlantScholarImpactModel
              lang={lang}
              impactHeading={p.impactModelHeading}
              sdgHeading={p.sdgHeading}
              sdgLead={p.sdgLead}
            />
          </Reveal>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <Reveal>
            <PlantScholarLaunchGallery lang={lang} heading={p.galleryHeading} />
          </Reveal>
        </Container>
      </section>

      <section id="media-coverage" className="py-section">
        <Container>
          <Reveal>
            <PlantScholarMediaCoverage
              lang={lang}
              strings={{
                heading: p.mediaCoverageHeading,
                filterAllLabel: p.mediaFilterAllLabel,
                readCoverageCta: p.readCoverageCta,
                watchVideoCta: p.watchVideoCta,
              }}
            />
          </Reveal>

          <Reveal delay={0.05} className="mt-12">
            <div className="rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-6">
              <h3 className="font-title-lg text-on-surface">{p.pressKitHeading}</h3>
              <div className="mt-4">
                <PressReleaseVideoCard label={p.pressReleaseVideoCta} />
              </div>
              <div className="mt-4 flex flex-wrap items-start gap-3">
                <EventReportLink label={p.eventReportCta} />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-section bg-canopy-gradient">
        <Container>
          <PlantScholarPartnerCta lang={lang} heading={p.partnerHeading} body={p.partnerBody} cta={p.partnerCta} />
        </Container>
      </section>
    </main>
  );
}
