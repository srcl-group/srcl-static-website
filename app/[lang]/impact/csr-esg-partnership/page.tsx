import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { PartnershipForm } from "@/components/impact/PartnershipForm";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { INITIATIVES } from "@/lib/csr";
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
  if (!isValidLocale(lang)) return {};

  const dict = await getDictionary(lang);
  const p = dict.pages.csrEsgPartnership;

  return pageMeta({
    title: p.title,
    description: p.lead,
    path: `/${lang}/impact/csr-esg-partnership`,
  });
}

export default async function CsrEsgPartnershipPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.csrEsgPartnership;
  const isBn = lang === "bn";

  const initiativeListJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SRCL CSR & ESG Partnership Areas",
    itemListElement: INITIATIVES.map((init, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Thing",
        name: isBn ? init.titleBn : init.titleEn,
        description: isBn ? init.summaryBn : init.summaryEn,
        url: `${SITE_URL}/${lang}/impact/csr-esg-partnership/${init.slug}`,
      },
    })),
  }).replace(/</g, "\\u003c");

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.csrEsgPartnership },
        ]}
      />

      <section className="py-section">
        <Container>
          <h2 className="font-headline-lg text-on-surface text-balance">{p.whyPartnerHeading}</h2>
          <p className="font-body-lg text-on-surface-variant mt-5 max-w-2xl text-pretty">{p.whyPartnerBody}</p>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <h2 className="font-headline-lg text-on-surface text-balance">{p.partnershipAreasHeading}</h2>
          <p className="font-body-lg text-on-surface-variant mt-5 max-w-2xl text-pretty">{p.partnershipAreasLead}</p>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {INITIATIVES.map((initiative) => {
              const title = isBn ? initiative.titleBn : initiative.titleEn;
              const summary = isBn ? initiative.summaryBn : initiative.summaryEn;

              return (
                <Reveal key={initiative.slug} as="article">
                  <Link
                    href={`/${lang}/impact/csr-esg-partnership/${initiative.slug}`}
                    className="group block h-full rounded-lg border border-outline-variant bg-surface p-6 transition-all hover:border-primary hover:shadow-md"
                  >
                    <div className="inline-block rounded bg-primary/10 px-3 py-1 mb-4">
                      <span className="text-xs font-label-caps text-primary">{initiative.category}</span>
                    </div>
                    <h3 className="font-headline-md mb-2 text-on-surface group-hover:text-primary transition-colors">
                      {title}
                    </h3>
                    <p className="text-xs text-on-surface-variant mb-3">
                      {isBn ? "বছর" : "Year"}: {initiative.year}
                    </p>
                    <p className="font-body-md text-on-surface-variant leading-relaxed">{summary}</p>
                    <div className="mt-4 text-primary font-label-caps text-xs group-hover:translate-x-1 transition-transform">
                      {isBn ? "আরও জানুন →" : "Learn more →"}
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-8">
              <h3 className="font-title-lg text-on-surface">{p.plantScholarSponsorshipTitle}</h3>
              <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{p.plantScholarSponsorshipBody}</p>
              <Link href={`/${lang}/impact/plant-scholar`} className="mt-4 inline-block font-label-caps text-primary text-sm">
                {isBn ? "প্ল্যান্ট স্কলার (বৃক্ষবৃত্তি) দেখুন →" : "View Plant Scholar (Brikkho Britti) →"}
              </Link>
            </article>
            <article className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-8">
              <h3 className="font-title-lg text-on-surface">{p.yscSponsorshipTitle}</h3>
              <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{p.yscSponsorshipBody}</p>
              <Link href={`/${lang}/impact/youth-sustainability-challenge`} className="mt-4 inline-block font-label-caps text-primary text-sm">
                {isBn ? "ইয়ুথ সাস্টেইনেবিলিটি চ্যালেঞ্জ দেখুন →" : "View Youth Sustainability Challenge →"}
              </Link>
            </article>
            <article className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-8">
              <h3 className="font-title-lg text-on-surface">{p.trainingSponsorshipTitle}</h3>
              <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{p.trainingSponsorshipBody}</p>
            </article>
            <article className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-8">
              <h3 className="font-title-lg text-on-surface">{p.impactReportingTitle}</h3>
              <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{p.impactReportingBody}</p>
            </article>
            <article className="rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-8 md:col-span-2">
              <h3 className="font-title-lg text-on-surface">{p.mediaVisibilityTitle}</h3>
              <p className="font-body-md text-on-surface-variant mt-3 text-pretty">{p.mediaVisibilityBody}</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <h2 className="font-headline-md text-on-surface mb-6">{p.contactHeading}</h2>
          <div className="max-w-2xl">
            <PartnershipForm strings={dict.pages.partnershipForm} />
          </div>
        </Container>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: initiativeListJsonLd }} />
    </main>
  );
}
