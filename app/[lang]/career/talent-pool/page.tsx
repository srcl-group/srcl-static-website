import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ApplicationForm } from "@/components/career/ApplicationForm";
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
    title: "Talent Pool",
    description: "Submit your CV to SRCL's Talent Pool for future opportunities.",
    path: `/${lang}/career/talent-pool`,
  });
}

export default async function TalentPoolPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.talentPool;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.talentPool },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="max-w-2xl">
            <ApplicationForm variant="talent-pool" strings={dict.pages.applicationForm} />
          </div>
        </Container>
      </section>
    </main>
  );
}
