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
    title: "How to Apply",
    description: "What SRCL looks for and how to send your application.",
    path: `/${lang}/career/how-to-apply`,
  });
}

export default async function HowToApplyPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.howToApply;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.howToApply },
        ]}
      />

      <section className="py-section">
        <Container>
          <ol className="max-w-2xl space-y-5">
            {p.steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-data-display grid size-11 shrink-0 place-items-center rounded-full bg-canopy-gradient text-2xl text-on-primary">
                  {lang === "bn" ? ["১", "২", "৩", "৪", "৫", "৬", "৭"][i] : i + 1}
                </span>
                <p className="font-body-lg text-on-surface-variant pt-1.5 text-pretty">{step}</p>
              </li>
            ))}
          </ol>

          <a
            href="mailto:career.srclgroup.bd@gmail.com"
            className="mt-10 inline-flex items-center gap-2 bg-canopy-gradient px-5 py-3 font-label-caps text-on-primary transition-transform duration-300 hover:-translate-y-0.5"
          >
            {p.cta}
          </a>
        </Container>
      </section>
    </main>
  );
}
