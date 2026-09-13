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
    title: "News & Events",
    description:
      "Announcements, project milestones, and events from across SRCL and its sister concerns.",
    path: `/${lang}/news`,
  });
}

export default async function NewsPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.news;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ label: dict.nav.news }]}
      />

      <section className="py-section">
        <Container>
          <div className="flex max-w-2xl flex-col items-start gap-3 rounded-xl border border-dashed border-outline-variant/70 bg-surface-container-lowest p-8 md:p-10">
            <p className="font-body-lg text-on-surface-variant text-pretty">{p.empty}</p>
          </div>
        </Container>
      </section>
    </main>
  );
}
