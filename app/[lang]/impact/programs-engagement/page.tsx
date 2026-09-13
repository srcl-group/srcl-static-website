import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ProgramsFilter } from "@/components/impact/ProgramsFilter";
import { pageMeta } from "@/lib/seo";
import { IMPACT_PROGRAMS } from "@/lib/impact-programs";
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
    title: "Programs & Engagement",
    description: "Webinars, trainings, workshops, exhibitions, and campaigns SRCL runs across Bangladesh.",
    path: `/${lang}/impact/programs-engagement`,
  });
}

export default async function ProgramsEngagementPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.programsEngagement;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.programsEngagement },
        ]}
      />

      <section className="py-section">
        <Container>
          <ProgramsFilter
            programs={IMPACT_PROGRAMS}
            lang={lang}
            strings={{
              filterAllLabel: p.filterAllLabel,
              dateVenueLabel: p.dateVenueLabel,
              objectiveLabel: p.objectiveLabel,
              participantsLabel: p.participantsLabel,
              mediaLabel: p.mediaLabel,
              impactLabel: p.impactLabel,
            }}
          />
        </Container>
      </section>
    </main>
  );
}
