import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { DivisionCard } from "@/components/expertise/DivisionCard";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { DIVISIONS, FLAGSHIP_DIVISIONS } from "@/lib/divisions";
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
    title: "Expertise",
    description:
      "SRCL works through 14 specialist divisions spanning water resources, river and coastal morphology, climate and disaster management, ecology and forestry, GIS, and remote sensing.",
    path: `/${lang}/expertise`,
  });
}

export default async function ExpertisePage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.expertise;

  const serviceListJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SRCL areas of expertise",
    itemListElement: DIVISIONS.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: d.name,
        description: d.blurb,
        provider: { "@type": "Organization", name: "Sustainable Research and Consultancy Ltd." },
        areaServed: "Bangladesh",
        ...(d.flagship ? { url: `${SITE_URL}/${lang}/expertise/${d.slug}` } : {}),
      },
    })),
  }).replace(/</g, "\\u003c");

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ label: lang === "bn" ? "বিশেষজ্ঞতা" : "Expertise" }]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DIVISIONS.map((d) => (
              <DivisionCard key={d.slug} division={d} />
            ))}
          </div>
          <p className="font-body-sm text-on-surface-variant/70 mt-8">
            {FLAGSHIP_DIVISIONS.length} flagship divisions have detailed pages. The rest support
            every engagement behind the scenes.
          </p>
        </Container>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serviceListJsonLd }} />
    </main>
  );
}
