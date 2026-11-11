import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Sun } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Cta } from "@/components/ui/cta";
import { ROOFTOP_SOLAR, ROOFTOP_SOLAR_IMAGES } from "@/lib/rooftop-solar";
import { isValidLocale, LOCALES } from "@/lib/i18n";
import { pageMeta, SITE_URL } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string }>;
}
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const c = ROOFTOP_SOLAR[lang];
  return pageMeta({
    title: c.title,
    description: c.lead,
    path: `/${lang}/expertise/rooftop-solar`,
  });
}
export default async function RooftopSolarPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const c = ROOFTOP_SOLAR[lang];
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.title,
    description: c.lead,
    url: `${SITE_URL}/${lang}/expertise/rooftop-solar`,
    provider: {
      "@type": "Organization",
      name: "Sustainable Research & Consultancy Limited",
    },
    serviceType: c.services.map((item) => item.title),
  }).replace(/</g, "\\u003c");
  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={lang === "bn" ? "বিশেষজ্ঞতা" : "Expertise"}
        title={c.title}
        lead={c.lead}
        crumbs={[
          {
            label: lang === "bn" ? "বিশেষজ্ঞতা" : "Expertise",
            href: `/${lang}/expertise`,
          },
          { label: c.title },
        ]}
        aside={<Sun className="size-16 text-primary" aria-hidden />}
      />
      <section className="py-section">
        <Container>
          <figure className="mb-12">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] bg-surface-container-low">
              <Image
                src={ROOFTOP_SOLAR_IMAGES.rooftop.src}
                alt={ROOFTOP_SOLAR_IMAGES.rooftop[lang]}
                fill
                sizes="(max-width: 1599px) 100vw, 1520px"
                className="object-cover"
              />
            </div>
          </figure>
          <div className="mb-12 grid gap-6 sm:grid-cols-2">
            {[ROOFTOP_SOLAR_IMAGES.survey, ROOFTOP_SOLAR_IMAGES.design].map(
              (image, index) => (
                <figure
                  key={image.src}
                  className="overflow-hidden rounded-[20px] border border-primary/15 bg-surface-container-lowest"
                >
                  <div className="relative aspect-[3/2]">
                    <Image
                      src={image.src}
                      alt={image[lang]}
                      fill
                      sizes="(max-width: 639px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="p-5 text-sm font-semibold text-on-surface">
                    {index === 0
                      ? c.services[0].title
                      : lang === "bn"
                        ? "সম্ভাব্যতা সমীক্ষা ও সিস্টেম ডিজাইন"
                        : "Feasibility studies & system design"}
                  </figcaption>
                </figure>
              ),
            )}
          </div>
          <h2 className="font-headline-lg text-on-surface">
            {c.servicesTitle}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {c.services.map((service, index) => (
              <article
                key={service.title}
                className="rounded-[20px] border border-primary/15 bg-surface-container-lowest p-7 sm:p-9"
              >
                <span className="font-data-label text-primary">
                  0{index + 1}
                </span>
                <h3 className="font-title-lg mt-4 text-on-surface">
                  {service.title}
                </h3>
                <p className="font-body-lg mt-3 text-on-surface-variant">
                  {service.text}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-12 rounded-[24px] border border-primary/15 bg-[#f1f6eb] p-7 sm:p-10">
            <h2 className="font-headline-md text-on-surface">{c.nextTitle}</h2>
            <p className="font-body-lg mt-4 max-w-3xl text-on-surface-variant">
              {c.nextText}
            </p>
            <Cta href={`/${lang}/contact`} className="mt-7 rounded-[10px]">
              {c.assessmentCta}
              <ArrowRight className="size-4" aria-hidden />
            </Cta>
          </div>
        </Container>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
    </main>
  );
}
