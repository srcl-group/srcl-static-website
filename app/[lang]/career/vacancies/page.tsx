import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { VacanciesFilter } from "@/components/career/VacanciesFilter";
import { pageMeta } from "@/lib/seo";
import { JOB_POSTINGS } from "@/lib/careers";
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
    title: "Vacancies",
    description: "Open positions across SRCL's research, engineering, and field teams.",
    path: `/${lang}/career/vacancies`,
  });
}

export default async function VacanciesPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.vacancies;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.vacancies },
        ]}
      />

      <section className="py-section">
        <Container>
          {JOB_POSTINGS.length > 0 ? (
            <VacanciesFilter
              postings={JOB_POSTINGS}
              lang={lang}
              strings={{
                filterAllLabel: p.filterAllLabel,
                viewDetails: p.viewDetails,
                jobTypeLabel: p.jobTypeLabel,
                locationLabel: p.locationLabel,
                deadlineLabel: p.deadlineLabel,
              }}
            />
          ) : (
            <div className="flex max-w-2xl flex-col items-start gap-4 rounded-xl border border-dashed border-outline-variant/70 bg-surface-container-lowest p-8 md:p-10">
              <p className="font-body-lg text-on-surface-variant text-pretty">{p.empty}</p>
              <a
                href="mailto:career.srclgroup.bd@gmail.com"
                className="inline-flex items-center gap-2 bg-canopy-gradient px-5 py-2.5 font-label-caps text-on-primary transition-transform duration-300 hover:-translate-y-0.5"
              >
                career.srclgroup.bd@gmail.com
              </a>
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
