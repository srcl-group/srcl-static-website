import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  ClipboardList,
  Recycle,
  Users,
  HeartPulse,
  Map,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Cta } from "@/components/ui/cta";
import { HEALTH_SECTOR, HEALTH_PROJECT_IMAGE } from "@/lib/health-sector";
import { isValidLocale, LOCALES } from "@/lib/i18n";
import { pageMeta, SITE_URL } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string }>;
}
const ICONS = [ClipboardList, Recycle, Users, HeartPulse, Map];
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const c = HEALTH_SECTOR[lang];
  return pageMeta({
    title: c.title,
    description: c.lead,
    path: `/${lang}/expertise/health-sector-engineering`,
  });
}
export default async function HealthSectorPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const c = HEALTH_SECTOR[lang];
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.title,
    description: c.lead,
    url: `${SITE_URL}/${lang}/expertise/health-sector-engineering`,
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
        aside={<Building2 className="size-16 text-primary" aria-hidden />}
      />
      <section aria-labelledby="health-services-heading" className="py-section">
        <Container>
          <h2
            id="health-services-heading"
            className="font-headline-lg text-on-surface"
          >
            {c.servicesTitle}
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {c.services.map((service, index) => {
              const Icon = ICONS[index];
              return (
                <article
                  key={service.title}
                  className={`rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-7 sm:p-9 ${index === c.services.length - 1 ? "sm:col-span-2" : ""}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="size-7 text-primary" aria-hidden />
                    <span className="font-data-label text-on-surface-variant/60">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-title-lg mt-5 text-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body-lg mt-3 max-w-3xl text-on-surface-variant">
                    {service.text}
                  </p>
                </article>
              );
            })}
          </div>
          <div className="mt-16 grid overflow-hidden rounded-lg border border-outline-variant/60 bg-surface-container-low lg:grid-cols-2">
            <div className="relative min-h-64 lg:min-h-80">
              <Image
                src={HEALTH_PROJECT_IMAGE}
                alt={c.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
            <div className="p-7 sm:p-10">
              <p className="font-label-caps text-primary">{c.projectLabel}</p>
              <h2 className="font-headline-md mt-4 text-on-surface">
                {c.projectTitle}
              </h2>
              <p className="font-body-lg mt-4 text-on-surface-variant">
                {c.projectText}
              </p>
              <Cta
                href={`/${lang}/projects/narsingdi-medical-college-hospital`}
                variant="secondary"
                className="mt-6"
              >
                {c.projectCta}
                <ArrowRight className="size-4" aria-hidden />
              </Cta>
            </div>
          </div>
          <div className="mt-16 border-t border-outline-variant/50 pt-10">
            <h2 className="font-headline-md text-on-surface">
              {c.contactTitle}
            </h2>
            <p className="font-body-lg mt-4 max-w-2xl text-on-surface-variant">
              {c.contactText}
            </p>
            <Cta href={`/${lang}/contact`} className="mt-7">
              {c.contactCta}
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
