import type { Metadata } from "next";
import { ExternalLink, FileText } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { pageMeta } from "@/lib/seo";
import { PUBLICATIONS } from "@/lib/research";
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
    title: "Research Publication",
    description:
      "Peer-reviewed research and conference papers authored by SRCL specialists, covering WASH, climate adaptation, and rural development in Bangladesh.",
    path: `/${lang}/resources/research-publication`,
  });
}

export default async function ResearchPublicationPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.researchPublication;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: lang === "bn" ? "সম্পদ" : "Resources", href: `/${lang}/resources` },
          { label: lang === "bn" ? "গবেষণা প্রকাশনা" : "Research Publication" },
        ]}
      />

      <section className="py-section">
        <Container>
          <ul className="grid gap-6 lg:grid-cols-2">
            {PUBLICATIONS.map((pub) => (
              <li
                key={pub.title}
                className="flex flex-col rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-7"
              >
                <div className="flex items-center gap-2">
                  <span className="grid size-7 shrink-0 place-items-center rounded-md bg-canopy-gradient text-on-primary">
                    <FileText className="size-4" aria-hidden />
                  </span>
                  <p className="font-data-label text-primary">{pub.status}</p>
                </div>
                <h2 className="font-title-lg text-on-surface mt-4 text-balance">{pub.title}</h2>
                <p className="font-body-sm text-on-surface-variant mt-2">{pub.authors}</p>
                <p className="font-body-sm text-on-surface-variant/80 mt-1 italic">
                  {pub.publishedIn} · {pub.year}
                </p>
                <p className="font-body-md text-on-surface-variant mt-4 grow text-pretty">
                  {pub.description}
                </p>
                <p className="font-data-label text-on-surface-variant/70 mt-4">
                  {p.fieldLabel}: {pub.field}
                </p>
                {pub.doi && (
                  <a
                    href={pub.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 font-label-caps text-secondary hover:text-primary transition-colors"
                  >
                    {p.viewPublication} <ExternalLink className="size-3.5" aria-hidden />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
