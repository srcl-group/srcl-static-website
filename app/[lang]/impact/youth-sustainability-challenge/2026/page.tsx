import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ComingSoon } from "@/components/impact/ComingSoon";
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
    title: "Youth Sustainability Challenge 2026",
    description: "The 2026 edition of SRCL's Youth Sustainability Challenge.",
    path: `/${lang}/impact/youth-sustainability-challenge/2026`,
  });
}

export default async function Ysc2026Page({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.yscYear2026;
  const comingSoon = dict.pages.impactCommon.comingSoonLabel;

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
      />

      <section className="py-section">
        <Container>
          <div className="max-w-2xl space-y-10">
            <div>
              <h2 className="font-headline-md text-on-surface">{p.timelineHeading}</h2>
              <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.timelineBody}</p>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.statsHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.juryHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.finalistsHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.winnersHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.awardCeremonyHeading}</h2>
              <p className="font-body-lg text-on-surface-variant mt-3 text-pretty">{p.awardCeremonyBody}</p>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.galleryHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.mediaHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
            </div>

            <div>
              <h2 className="font-headline-md text-on-surface">{p.impactSummaryHeading}</h2>
              <div className="mt-3"><ComingSoon label={comingSoon} /></div>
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
