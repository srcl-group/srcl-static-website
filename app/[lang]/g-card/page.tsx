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
    title: "G-Card Brochure",
    description:
      "An overview of SRCL's group, divisions, and capabilities in a single downloadable brochure.",
    path: `/${lang}/g-card`,
  });
}

export default async function GCardPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.gcard;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ label: dict.nav.gcard }]}
      />

      <section className="py-section">
        <Container>
          <div className="max-w-2xl rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-8 md:p-10">
            <p className="font-body-lg text-on-surface-variant text-pretty">{p.body}</p>
          </div>
        </Container>
      </section>
    </main>
  );
}
