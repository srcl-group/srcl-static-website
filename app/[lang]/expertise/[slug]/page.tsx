import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Check, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Cta } from "@/components/ui/cta";
import { divisionIcon } from "@/components/expertise/divisionIcon";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { FLAGSHIP_DIVISIONS, getDivision } from "@/lib/divisions";
import { projectsByTheme } from "@/lib/projects";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";

interface Params {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    FLAGSHIP_DIVISIONS.map((d) => ({ lang, slug: d.slug }))
  );
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const division = getDivision(slug);
  if (!division) return {};
  return pageMeta({
    title: division.name,
    description: division.blurb,
    path: `/${lang}/expertise/${division.slug}`,
  });
}

export default async function DivisionPage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const division = getDivision(slug);
  if (!division || !division.flagship) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.expertiseSlug;

  const Icon = divisionIcon(division.icon);
  const related = division.theme ? projectsByTheme(division.theme, 3) : [];

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: division.name,
    description: division.blurb,
    url: `${SITE_URL}/${lang}/expertise/${division.slug}`,
    provider: { "@type": "Organization", name: "Sustainable Research and Consultancy Ltd." },
    areaServed: "Bangladesh",
    serviceType: division.capabilities ?? [],
  }).replace(/</g, "\\u003c");

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={lang === "bn" ? "বিশেষজ্ঞতা" : "Expertise"}
        title={division.name}
        lead={division.blurb}
        crumbs={[
          { label: lang === "bn" ? "বিশেষজ্ঞতা" : "Expertise", href: `/${lang}/expertise` },
          { label: division.name },
        ]}
        aside={
          <span className="hidden size-20 items-center justify-center rounded-2xl bg-canopy-gradient text-on-primary lg:inline-flex">
            <Icon className="size-9" aria-hidden />
          </span>
        }
      />

      <section className="py-section">
        <Container>
          {division.image && (
            <div className="relative mb-14 aspect-[21/9] w-full overflow-hidden rounded-lg border border-outline-variant/50">
              <Image
                src={division.image}
                alt={division.imageAlt ?? division.name}
                fill
                sizes="(max-width: 1600px) 100vw, 1520px"
                priority
                className="object-cover"
              />
            </div>
          )}

          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="max-w-2xl">
              {division.intro?.map((para) => (
                <p
                  key={para.slice(0, 24)}
                  className="font-body-lg text-on-surface-variant mt-5 first:mt-0 text-pretty"
                >
                  {para}
                </p>
              ))}
              <Cta href={`/${lang}/contact`} variant="primary" className="mt-10">
                {lang === "bn" ? "এই দলের সাথে কথা বলুন" : "Talk to this team"}
              </Cta>
            </div>

            {division.capabilities && (
              <aside className="h-fit rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-7">
                <h2 className="font-label-caps text-on-surface-variant/70">
                  {lang === "bn" ? "আমরা যা করি" : "What we do"}
                </h2>
                <ul className="mt-5 space-y-3">
                  {division.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      <span className="font-body-md text-on-surface">{c}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>

          {related.length > 0 && (
            <div className="mt-20 border-t border-outline-variant/40 pt-12">
              <h2 className="font-headline-md text-on-surface">{p.relatedTitle}</h2>
              <ul className="mt-8 grid gap-4 md:grid-cols-3">
                {related.map((proj) => (
                  <li key={proj.slug}>
                    <Link
                      href={`/${lang}/projects/${proj.slug}`}
                      className="group flex h-full flex-col rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-6 transition-shadow hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
                    >
                      <span className="font-label-caps text-on-surface-variant/60 capitalize">
                        {proj.status}
                      </span>
                      <h3 className="font-title-lg text-on-surface mt-3 text-balance group-hover:text-primary transition-colors">
                        {proj.title}
                      </h3>
                      <span className="mt-4 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
                        {p.viewAllLabel} <ArrowUpRight className="size-3.5" aria-hidden />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </main>
  );
}
