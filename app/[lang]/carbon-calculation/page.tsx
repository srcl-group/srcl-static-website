import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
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
    title: "Carbon Calculation",
    description:
      "An interactive tool to estimate the carbon footprint of projects and operations, grounded in SRCL's environmental assessment methods.",
    path: `/${lang}/carbon-calculation`,
  });
}

export default async function CarbonCalculationPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.carbon;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ label: dict.nav.carbon }]}
      />

      <section className="py-section">
        <Container>
          <div className="max-w-2xl rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-8 md:p-10">
            <span className="font-label-caps inline-flex bg-secondary-container/60 px-3 py-1 text-on-secondary-container">
              {lang === "bn" ? "শীঘ্রই আসছে" : "Coming soon"}
            </span>
            <p className="font-body-lg text-on-surface-variant mt-6 text-pretty">{p.body}</p>
          </div>
        </Container>
      </section>
    </main>
  );
}
