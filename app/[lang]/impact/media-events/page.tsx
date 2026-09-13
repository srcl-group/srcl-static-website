import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { MediaCoverageGrid } from "@/components/impact/MediaCoverageGrid";
import { PressReleaseVideoCard, EventReportLink } from "@/components/impact/PressKit";
import { PlantScholarLaunchGallery } from "@/components/impact/PlantScholarLaunchGallery";
import { ALL_MEDIA_COVERAGE } from "@/lib/media-events";
import { LAUNCH_OFFICIALS } from "@/lib/plant-scholar";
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
    title: "Media & Events",
    description: "Press, news coverage, and event documentation from SRCL's Impact programmes.",
    path: `/${lang}/impact/media-events`,
  });
}

export default async function MediaEventsPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.mediaEvents;
  const ps = dict.pages.plantScholar;
  const isBn = lang === "bn";

  const newsCoverage = ALL_MEDIA_COVERAGE.filter((m) => m.type === "online");
  const videoCoverage = ALL_MEDIA_COVERAGE.filter((m) => m.type === "tv");
  const socialCoverage = ALL_MEDIA_COVERAGE.filter((m) => m.type === "social");

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.mediaEvents },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="space-y-16">
            <div>
              <h2 className="font-headline-md text-on-surface">{p.pressReleasesHeading}</h2>
              <div className="mt-6">
                <PressReleaseVideoCard label={ps.pressReleaseVideoCta} />
              </div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.newsCoverageHeading}</h2>
              <div className="mt-6">
                <MediaCoverageGrid items={newsCoverage} readCoverageCta={ps.readCoverageCta} watchVideoCta={ps.watchVideoCta} />
              </div>
            </div>

            <PlantScholarLaunchGallery lang={lang} heading={p.photoGalleryHeading} />

            <div>
              <h2 className="font-headline-md text-on-surface">{p.videoGalleryHeading}</h2>
              <div className="mt-6">
                <MediaCoverageGrid items={videoCoverage} readCoverageCta={ps.readCoverageCta} watchVideoCta={ps.watchVideoCta} />
              </div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.guestSpeechesHeading}</h2>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                {LAUNCH_OFFICIALS.map((o) => (
                  <div key={o.roleEn}>
                    <dt className="font-label-caps text-secondary">{isBn ? o.roleBn : o.roleEn}</dt>
                    <dd className="font-body-sm text-on-surface mt-1">{o.name}</dd>
                    {(isBn ? o.detailBn : o.detailEn) && (
                      <dd className="font-body-sm text-on-surface-variant">{isBn ? o.detailBn : o.detailEn}</dd>
                    )}
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.eventReportsHeading}</h2>
              <div className="mt-6">
                <EventReportLink label={ps.eventReportCta} />
              </div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.socialMediaHeading}</h2>
              <div className="mt-6">
                <MediaCoverageGrid items={socialCoverage} readCoverageCta={ps.readCoverageCta} watchVideoCta={ps.watchVideoCta} />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
