import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site/SiteHeader";
import type { NavItem } from "@/components/site/nav-types";
import { SiteFooter } from "@/components/site/SiteFooter";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { FLAGSHIP_DIVISIONS } from "@/lib/divisions";

interface LangLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: LangLayoutProps) {
  const { lang } = await params;

  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  // Flat top-level links for the footer (unchanged contract).
  const navLinks = [
    { label: dict.nav.about, href: `/${lang}/about` },
    { label: dict.nav.expertise, href: `/${lang}/expertise` },
    { label: dict.nav.projects, href: `/${lang}/projects` },
    { label: dict.nav.impact, href: `/${lang}/impact` },
    { label: dict.nav.resources, href: `/${lang}/resources` },
    { label: dict.nav.career, href: `/${lang}/career` },
    { label: dict.nav.news, href: `/${lang}/news` },
    { label: dict.nav.contact, href: `/${lang}/contact` },
  ] as const;

  // Impact sub-pages surfaced in the footer for deeper internal linking.
  const footerImpactLinks = [
    { label: dict.nav.plantScholar, href: `/${lang}/impact/plant-scholar` },
    {
      label: dict.nav.youthSustainabilityChallenge,
      href: `/${lang}/impact/youth-sustainability-challenge`,
    },
    {
      label: dict.nav.programsEngagement,
      href: `/${lang}/impact/programs-engagement`,
    },
    {
      label: dict.nav.csrEsgPartnership,
      href: `/${lang}/impact/csr-esg-partnership`,
    },
    { label: dict.nav.mediaEvents, href: `/${lang}/impact/media-events` },
    { label: dict.nav.gcard, href: `/${lang}/g-card` },
    { label: dict.nav.carbon, href: `/${lang}/carbon-calculation` },
  ] as const;

  // Richer nav tree (AECOM-style mega menu) for the header.
  const navTree: readonly NavItem[] = [
    { label: dict.nav.home, href: `/${lang}` },
    { label: dict.nav.about, href: `/${lang}/about` },
    {
      label: dict.nav.expertise,
      href: `/${lang}/expertise`,
      columnTitle: dict.pages.expertise.flagshipTitle,
      children: [
        {
          label:
            lang === "bn"
              ? "স্বাস্থ্য খাত প্রকৌশল"
              : "Health Sector Engineering",
          href: `/${lang}/expertise/health-sector-engineering`,
          icon: "Building2",
        },
        {
          label: lang === "bn" ? "রুফটপ সোলার" : "Rooftop Solar",
          href: `/${lang}/expertise/rooftop-solar`,
          icon: "Zap",
        },
        ...FLAGSHIP_DIVISIONS.map((d) => ({
          label: d.name,
          href: `/${lang}/expertise/${d.slug}`,
          icon: d.icon,
        })),
      ],
      viewAll: { label: dict.nav.viewAllDivisions, href: `/${lang}/expertise` },
      featured: {
        blurb: dict.megaMenu.featured.expertise.blurb,
        cta: dict.megaMenu.featured.expertise.cta,
        image: "/assets/projects/gis-sufal-forest.jpg",
        imageAlt:
          "GIS and remote-sensing forest mapping by SRCL's geoinformatics team.",
      },
    },
    {
      label: dict.nav.projects,
      href: `/${lang}/projects`,
      children: [
        { label: dict.nav.allProjects, href: `/${lang}/projects` },
        {
          label: lang === "bn" ? "মানচিত্র" : "Map View",
          href: `/${lang}/projects/map-view`,
          icon: "Map",
        },
        {
          label: dict.pages.projects.ongoingLabel,
          href: `/${lang}/projects#ongoing`,
        },
        {
          label: dict.pages.projects.completedLabel,
          href: `/${lang}/projects#completed`,
        },
      ],
      featured: {
        blurb: dict.megaMenu.featured.projects.blurb,
        cta: dict.megaMenu.featured.projects.cta,
        image: "/assets/hero/police-staff-college.jpg",
        imageAlt: "Aerial render of a campus development SRCL assessed.",
      },
    },
    {
      label: dict.nav.impact,
      href: `/${lang}/impact`,
      children: [
        { label: dict.nav.plantScholar, href: `/${lang}/impact/plant-scholar` },
        {
          label: dict.nav.youthSustainabilityChallenge,
          href: `/${lang}/impact/youth-sustainability-challenge`,
        },
        {
          label: dict.nav.programsEngagement,
          href: `/${lang}/impact/programs-engagement`,
        },
        {
          label: dict.nav.csrEsgPartnership,
          href: `/${lang}/impact/csr-esg-partnership`,
        },
        { label: dict.nav.mediaEvents, href: `/${lang}/impact/media-events` },
      ],
      viewAll: { label: dict.nav.viewAllImpact, href: `/${lang}/impact` },
      featured: {
        blurb: dict.megaMenu.featured.impact.blurb,
        cta: dict.megaMenu.featured.impact.cta,
        image: "/assets/hero/conservation-coxs-bazar.jpg",
        imageAlt:
          "SRCL fieldwork at a conservation site, representative of SRCL's Impact programmes.",
      },
    },
    {
      label: dict.nav.resources,
      href: `/${lang}/resources`,
      children: [
        { label: dict.nav.surveyEquipment, href: `/${lang}/resources` },
        { label: dict.nav.courses, href: `/${lang}/resources/courses` },
        { label: dict.nav.carbon, href: `/${lang}/carbon-calculation` },
        { label: dict.nav.gcard, href: `/${lang}/g-card` },
        {
          label: dict.nav.researchPublication,
          href: `/${lang}/resources/research-publication`,
        },
      ],
      featured: {
        blurb: dict.megaMenu.featured.resources.blurb,
        cta: dict.megaMenu.featured.resources.cta,
        image: "/assets/hero/aerial-drone-survey.jpg",
        imageAlt: "Aerial drone survey of a project corridor by SRCL's team.",
      },
    },
    {
      label: dict.nav.career,
      href: `/${lang}/career`,
      children: [
        { label: dict.nav.vacancies, href: `/${lang}/career/vacancies` },
        { label: dict.nav.internship, href: `/${lang}/career/internship` },
        {
          label: dict.nav.enumeratorPool,
          href: `/${lang}/career/enumerator-pool`,
        },
        { label: dict.nav.lifeAtSrcl, href: `/${lang}/career/life-at-srcl` },
        { label: dict.nav.howToApply, href: `/${lang}/career/how-to-apply` },
        { label: dict.nav.talentPool, href: `/${lang}/career/talent-pool` },
      ],
      featured: {
        blurb: dict.megaMenu.featured.career.blurb,
        cta: dict.megaMenu.featured.career.cta,
        image: "/assets/hero/iga.jpg",
        imageAlt:
          "SRCL income-generating-activity training session in the field.",
      },
    },
    { label: dict.nav.contact, href: `/${lang}/contact` },
  ];

  return (
    <div lang={lang} className="flex min-h-full flex-col">
      <SiteHeader
        navTree={navTree}
        contactHref={`/${lang}/contact`}
        contactLabel={dict.nav.cta}
        lang={lang}
      />
      {children}
      <SiteFooter
        lang={lang}
        navLinks={navLinks}
        impactLinks={footerImpactLinks}
        navigateLabel={dict.footer.navigate}
        expertiseLabel={dict.footer.expertise}
        impactLabel={dict.footer.impact}
        sistersLabel={dict.footer.sisters}
        copyright={dict.footer.copyright}
        allDivisionsLabel={dict.nav.viewAllDivisions}
      />
    </div>
  );
}
