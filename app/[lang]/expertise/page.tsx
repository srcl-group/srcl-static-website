import type { Metadata } from "next";
import { RooftopSolarSection } from "@/components/services/RooftopSolarSection";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HEALTH_SECTOR, HEALTH_PROJECT_IMAGE } from "@/lib/health-sector";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SERVICES } from "@/lib/content";
import { SERVICES_BN } from "@/lib/content-bn";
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

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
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
  const services = lang === "bn" ? SERVICES_BN : SERVICES;
  const health = HEALTH_SECTOR[lang];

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
        provider: {
          "@type": "Organization",
          name: "Sustainable Research and Consultancy Ltd.",
        },
        areaServed: "Bangladesh",
        ...(d.flagship
          ? { url: `${SITE_URL}/${lang}/expertise/${d.slug}` }
          : {}),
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

      <RooftopSolarSection lang={lang} />

      <section
        id="services"
        aria-labelledby="expertise-services-title"
        className="py-section scroll-mt-28"
      >
        <Container>
          <SectionHeader
            title={
              <span id="expertise-services-title">
                {lang === "bn" ? "আমাদের সেবাসমূহ" : "Our Services"}
              </span>
            }
            dek={
              lang === "bn"
                ? "পরিকল্পনা ও মূল্যায়ন থেকে জরিপ, প্রকৌশল এবং প্রশিক্ষণ—আমাদের সম্পূর্ণ সেবা তালিকা দেখুন।"
                : "Explore our full range of services, from planning and assessments to surveys, engineering, and training."
            }
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href={`/${lang}/expertise/health-sector-engineering`}
              className="group flex flex-col overflow-hidden rounded-[18px] border border-outline-variant/60 bg-surface-container-lowest transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-container-low">
                <Image
                  src={HEALTH_PROJECT_IMAGE}
                  alt={health.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="font-title-lg text-on-surface group-hover:text-primary">
                  {health.title}
                </h3>
                <p className="font-body-md mt-3 text-on-surface-variant">
                  {health.lead}
                </p>
                <span className="font-label-caps mt-5 inline-flex items-center gap-2 text-primary">
                  {lang === "bn" ? "আমাদের সেবা দেখুন" : "Explore our services"}
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
            </Link>
            {services.map((service) => (
              <article
                key={service.title}
                className="flex flex-col overflow-hidden rounded-[18px] border border-outline-variant/60 bg-surface-container-lowest"
              >
                {service.image && (
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.imageAlt ?? service.title}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-title-lg text-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body-md mt-3 text-on-surface-variant">
                    {service.blurb}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-section">
        <Container>
          <SectionHeader
            title={
              lang === "bn" ? "বিশেষজ্ঞ বিভাগসমূহ" : "Specialist Divisions"
            }
            className="mb-10"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DIVISIONS.map((d) => (
              <DivisionCard key={d.slug} division={d} lang={lang} />
            ))}
          </div>
          <p className="font-body-sm text-on-surface-variant/70 mt-8">
            {FLAGSHIP_DIVISIONS.length} flagship divisions have detailed pages.
            The rest support every engagement behind the scenes.
          </p>
        </Container>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceListJsonLd }}
      />
    </main>
  );
}
