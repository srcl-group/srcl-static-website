import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { getInitiative, INITIATIVES } from "@/lib/csr";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";

interface Params {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => INITIATIVES.map((init) => ({ lang, slug: init.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};

  const initiative = getInitiative(slug);
  if (!initiative) return {};

  const title = lang === "bn" ? initiative.titleBn : initiative.titleEn;
  const summary = lang === "bn" ? initiative.summaryBn : initiative.summaryEn;

  return pageMeta({
    title,
    description: summary,
    path: `/${lang}/impact/csr-esg-partnership/${initiative.slug}`,
  });
}

export default async function CsrInitiativePage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const initiative = getInitiative(slug);
  if (!initiative) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.csrEsgPartnership;

  const title = lang === "bn" ? initiative.titleBn : initiative.titleEn;
  const summary = lang === "bn" ? initiative.summaryBn : initiative.summaryEn;
  const description = lang === "bn" ? initiative.descriptionBn : initiative.descriptionEn;

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Thing",
    name: title,
    description: summary,
    url: `${SITE_URL}/${lang}/impact/csr-esg-partnership/${initiative.slug}`,
    image: initiative.image,
  }).replace(/</g, "\\u003c");

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={title}
        lead={summary}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.csrEsgPartnership, href: `/${lang}/impact/csr-esg-partnership` },
          { label: title },
        ]}
      />

      <section className="py-section">
        <Container>
          {initiative.image && (
            <div className="relative mb-12 aspect-[21/9] w-full overflow-hidden rounded-lg border border-outline-variant/50">
              <Image
                src={initiative.image}
                alt={initiative.imageAlt}
                fill
                sizes="(max-width: 1600px) 100vw, 1520px"
                priority
                className="object-cover"
              />
            </div>
          )}

          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="max-w-2xl">
              <div className="space-y-5">
                {description.split("\n\n").map((para, idx) => (
                  <p key={idx} className="font-body-lg text-on-surface-variant text-pretty">
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-outline-variant/50">
                <Link
                  href={`/${lang}/impact/csr-esg-partnership`}
                  className="inline-flex items-center gap-2 text-primary hover:text-primary-container transition-colors"
                >
                  <ChevronLeft className="size-4" aria-hidden />
                  <span className="font-label-caps text-sm">{p.backToHub}</span>
                </Link>
              </div>
            </div>

            <aside className="space-y-8">
              <div>
                <h3 className="font-label-caps text-xs text-on-surface-variant mb-2">
                  {lang === "bn" ? "বিভাগ" : "Category"}
                </h3>
                <p className="font-body-md text-on-surface">{initiative.category}</p>
              </div>
              <div>
                <h3 className="font-label-caps text-xs text-on-surface-variant mb-2">
                  {lang === "bn" ? "বছর" : "Year"}
                </h3>
                <p className="font-body-md text-on-surface">{initiative.year}</p>
              </div>
              <div className="text-xs text-on-surface-variant/60 italic">
                {lang === "bn" ? "ছবি: SRCL প্রকল্প সংরক্ষণাগার" : "Photo: SRCL project archive"}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </main>
  );
}
