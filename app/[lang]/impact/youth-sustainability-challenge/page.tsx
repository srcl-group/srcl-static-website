import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Cta } from "@/components/ui/cta";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { LogoStrip } from "@/components/impact/LogoStrip";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { YSC_CATEGORIES, YSC_WHY_CARDS, YSC_PROCESS_STEPS, YSC_MEDIA_OUTLETS } from "@/lib/ysc";
import { YSC_CATEGORIES_BN, YSC_WHY_CARDS_BN, YSC_PROCESS_STEPS_BN } from "@/lib/ysc-bn";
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
    title: "Youth Sustainability Challenge",
    description: "SRCL's annual youth innovation and sustainability competition.",
    path: `/${lang}/impact/youth-sustainability-challenge`,
  });
}

export default async function YouthSustainabilityChallengePage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.youthSustainabilityChallenge;
  const isBn = lang === "bn";
  const categories = isBn ? YSC_CATEGORIES_BN : YSC_CATEGORIES;
  const whyCards = isBn ? YSC_WHY_CARDS_BN : YSC_WHY_CARDS;
  const steps = isBn ? YSC_PROCESS_STEPS_BN : YSC_PROCESS_STEPS;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.impact, href: `/${lang}/impact` },
          { label: dict.nav.youthSustainabilityChallenge },
        ]}
        aside={
          <div className="flex flex-wrap gap-3">
            <Cta href="#categories" variant="primary">
              {p.heroExploreCategoriesLabel}
            </Cta>
            <Cta href={`/${lang}/impact/youth-sustainability-challenge/2025`} variant="secondary">
              {p.heroViewWinnersLabel}
            </Cta>
          </div>
        }
      />

      <section className="py-section">
        <Container>
          <Reveal>
            <p className="font-label-caps text-on-surface-variant mb-4 text-center">
              {p.mediaStripHeading}
            </p>
          </Reveal>
          <Reveal delay={0.05} className="flex justify-center">
            <LogoStrip names={YSC_MEDIA_OUTLETS} />
          </Reveal>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <Reveal>
            <h2 className="font-headline-md text-on-surface">{p.whyMattersHeading}</h2>
            <p className="font-body-lg text-on-surface-variant mt-3 max-w-2xl text-pretty">
              {p.objectivesBody}
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {whyCards.map((card) => (
              <Reveal key={card.title} as="article">
                <div className="h-full rounded-xl border border-outline-variant/60 bg-surface p-6">
                  <span className="text-3xl" aria-hidden>
                    {card.icon}
                  </span>
                  <h3 className="font-title-lg text-on-surface mt-4">{card.title}</h3>
                  <p className="font-body-md text-on-surface-variant mt-2">{card.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <Reveal>
            <h2 className="font-headline-md text-on-surface">{p.howItWorksHeading}</h2>
            <p className="font-body-lg text-on-surface-variant mt-3 max-w-2xl text-pretty">
              {p.howItWorksBody}
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step) => (
              <Reveal key={step.step} delay={step.step * 0.03}>
                <div className="flex flex-col gap-2">
                  <span className="font-data-display text-primary-fixed-dim">
                    {String(step.step).padStart(2, "0")}
                  </span>
                  <h3 className="font-title-lg text-on-surface">{step.title}</h3>
                  <p className="font-body-sm text-on-surface-variant">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-10 max-w-2xl rounded-xl border border-outline-variant/60 bg-surface-container-low p-6">
            <h3 className="font-title-lg text-on-surface">{p.applicationHeading}</h3>
            <p className="font-body-md text-on-surface-variant mt-2">{p.applicationBody}</p>
          </Reveal>
        </Container>
      </section>

      <section id="categories" className="py-section bg-surface-container-low scroll-mt-24">
        <Container>
          <Reveal>
            <h2 className="font-headline-md text-on-surface">{p.categoriesHeading}</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Reveal key={category.title} as="article">
                <div className="h-full rounded-xl border border-outline-variant/60 bg-surface p-6">
                  <h3 className="font-title-lg text-on-surface">{category.title}</h3>
                  <p className="font-body-md text-on-surface-variant mt-2">{category.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <h2 className="font-headline-md text-on-surface">{p.previousEditionsHeading}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 max-w-3xl">
            <Link
              href={`/${lang}/impact/youth-sustainability-challenge/2025`}
              className="group block rounded-xl border border-outline-variant/60 bg-surface p-6 transition-shadow hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
            >
              <h3 className="font-title-lg text-on-surface group-hover:text-primary transition-colors">
                {p.edition2025Title}
              </h3>
              <p className="font-body-md text-on-surface-variant mt-2">{p.edition2025Blurb}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
                <ArrowUpRight className="size-3.5" aria-hidden />
              </span>
            </Link>
            <Link
              href={`/${lang}/impact/youth-sustainability-challenge/2026`}
              className="group block rounded-xl border border-outline-variant/60 bg-surface p-6 transition-shadow hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
            >
              <h3 className="font-title-lg text-on-surface group-hover:text-primary transition-colors">
                {p.edition2026Title}
              </h3>
              <p className="font-body-md text-on-surface-variant mt-2">{p.edition2026Blurb}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
                <ArrowUpRight className="size-3.5" aria-hidden />
              </span>
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-section bg-canopy-gradient">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-headline-md text-on-primary">{p.partnersHeading}</h2>
            <p className="font-body-lg text-on-primary/85 mt-3 max-w-xl text-pretty">{p.partnersBody}</p>
          </div>
          <Cta href={`/${lang}/impact/csr-esg-partnership`} variant="light">
            {p.partnerCtaLabel}
          </Cta>
        </Container>
      </section>
    </main>
  );
}
