import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { Hero } from "@/components/hero/Hero";
import { ImpactMap } from "@/components/impact/ImpactMap";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { RooftopSolarSection } from "@/components/services/RooftopSolarSection";
import { ServicesSlider } from "@/components/services/ServicesSlider";
import { ContactBand } from "@/components/contact/ContactBand";
import { LeadersMessage } from "@/components/about/LeadersMessage";
import { SisterConcerns } from "@/components/sisters/SisterConcerns";
import { FeatureCards } from "@/components/site/FeatureCards";
import { QuickLinks } from "@/components/site/QuickLinks";
import { AuthorityBand } from "@/components/partners/AuthorityBand";
import { RecentFlagshipProjects } from "@/components/projects/RecentFlagshipProjects";
import { ProjectProof } from "@/components/projects/ProjectProof";
import { ImpactInitiatives } from "@/components/impact/ImpactInitiatives";
import { StructuredData } from "@/components/seo/StructuredData";
import { DISCIPLINES, SERVICES, STATS } from "@/lib/content";
import { DISCIPLINES_BN, SERVICES_BN, STATS_BN } from "@/lib/content-bn";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

const FEATURE_IMAGES = [
  {
    image: "/assets/hero/police-staff-college.jpg",
    imageAlt: "Aerial render of a campus development SRCL assessed.",
  },
  {
    image: "/assets/hero/undp-sustainable.jpg",
    imageAlt: "SRCL team at a development programme event.",
  },
  {
    image: "/assets/hero/aerial-drone-survey-portrait.png",
    imageAlt: "SRCL field team at a project site in Bangladesh.",
  },
] as const;

export default async function HomePage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const isBn = lang === "bn";
  const allServices = isBn ? SERVICES_BN : SERVICES;
  const services = [
    ...allServices.slice(1, 2),
    ...allServices.slice(0, 1),
    ...allServices.slice(2),
  ];
  const stats = isBn ? STATS_BN : STATS;
  const disciplines = isBn ? DISCIPLINES_BN : DISCIPLINES;

  const featureHrefs = [
    `/${lang}/carbon-calculation`,
    `/${lang}/news`,
    `/${lang}/career`,
  ];
  const quickLinkHrefs = [
    `/${lang}/impact/csr-esg-partnership`,
    `/${lang}/g-card`,
    `/${lang}/resources`,
  ];

  return (
    <>
      <StructuredData />
      <main id="main" className="flex-1">
        <Hero
          titleLines={dict.hero.titleLines}
          disciplines={disciplines}
          lead={dict.hero.lead}
          proof={dict.hero.proof}
          primaryCta={dict.hero.primaryCta}
          primaryHref={`/${lang}/expertise`}
          secondaryCta={dict.hero.secondaryCta}
          secondaryHref={`/${lang}/contact`}
          videoWebm="/assets/hero/hero-skyline.webm"
          videoMp4="/assets/hero/hero-skyline.mp4"
          poster="/assets/hero/hero-skyline-poster.jpg"
          imageAlt="Aerial golden-hour view over Dhaka, Bangladesh."
        />
        <AuthorityBand
          eyebrow={dict.authority.eyebrow}
          headline={dict.authority.headline}
          governmentLabel={dict.authority.governmentLabel}
          partnersLabel={dict.authority.partnersLabel}
          statLine={dict.authority.statLine}
          stats={stats}
          metricLabel={dict.authority.metricLabel}
        />
        <RooftopSolarSection lang={lang} />
        <RecentFlagshipProjects lang={lang} />
        <WhoWeAre
          headline={dict.whoWeAre.headline}
          lead={dict.whoWeAre.lead}
          points={dict.whoWeAre.points}
        />
        <ImpactMap
          heading={dict.statsMap.heading}
          stats={stats}
          lang={lang}
          map={dict.statsMap.map}
        />
        <ServicesSlider
          eyebrow={dict.highlights.eyebrow}
          cta={dict.highlights.cta}
          expertiseHref={`/${lang}/expertise#services`}
          services={services}
          lang={lang}
        />
        <ImpactInitiatives
          eyebrow={dict.impactInitiatives.eyebrow}
          headline={dict.impactInitiatives.headline}
          lead={dict.impactInitiatives.lead}
          cta={dict.impactInitiatives.cta}
          plantScholarCard={dict.impactInitiatives.plantScholarCard}
          plantScholarCardLead={dict.impactInitiatives.plantScholarCardLead}
          yscCard={dict.impactInitiatives.yscCard}
          yscCardLead={dict.impactInitiatives.yscCardLead}
          programsCard={dict.impactInitiatives.programsCard}
          programsCardLead={dict.impactInitiatives.programsCardLead}
          csrCard={dict.impactInitiatives.csrCard}
          csrCardLead={dict.impactInitiatives.csrCardLead}
          lang={lang}
        />
        <ProjectProof
          eyebrow={dict.projects.eyebrow}
          headline={dict.projects.headline}
          lead={dict.projects.lead}
          cta={dict.projects.cta}
          clientLabel={dict.pages.projectSlug.clientLabel}
          lang={lang}
        />
        <LeadersMessage
          heading={dict.leaders.heading}
          quote={dict.leaders.quote}
          name={dict.leaders.name}
          role={dict.leaders.role}
          cta={dict.leaders.cta}
          aboutHref={`/${lang}/about`}
        />
        <SisterConcerns
          headline={dict.sisters.headline}
          lead={dict.sisters.lead}
        />
        <ContactBand
          eyebrow={dict.contactBand.eyebrow}
          headline={dict.contactBand.headline}
          lead={dict.contactBand.lead}
          emailCta={dict.contactBand.emailCta}
          whatsappCta={dict.contactBand.whatsappCta}
          responsePromise={dict.contactBand.responsePromise}
        />
        <FeatureCards
          heading={dict.features.heading}
          cards={dict.features.cards.map((card, i) => ({
            ...card,
            href: featureHrefs[i] ?? `/${lang}`,
            ...FEATURE_IMAGES[i],
          }))}
        />
        <QuickLinks
          heading={dict.quickLinks.heading}
          items={dict.quickLinks.items.map((item, i) => ({
            ...item,
            href: quickLinkHrefs[i] ?? `/${lang}`,
          }))}
        />
      </main>
    </>
  );
}
