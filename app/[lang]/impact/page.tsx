import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Handshake, ArrowUpRight, Sprout, Trophy, Calendar, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ComingSoon } from "@/components/impact/ComingSoon";
import { pageMeta } from "@/lib/seo";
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
  return pageMeta({
    title: dict.nav.impact,
    description: dict.pages.impactOverview.lead,
    path: `/${lang}/impact`,
  });
}

export default async function ImpactOverviewPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.impactOverview;

  const cards: readonly {
    icon: LucideIcon;
    title: string;
    lead: string;
    href: string;
    image?: string;
  }[] = [
    {
      icon: Sprout,
      title: p.plantScholarCard,
      lead: p.plantScholarCardLead,
      href: `/${lang}/impact/plant-scholar`,
      image: "/assets/plant-scholar/plant-scholar-banner.jpg",
    },
    {
      icon: Trophy,
      title: p.yscCard,
      lead: p.yscCardLead,
      href: `/${lang}/impact/youth-sustainability-challenge`,
      image: "/assets/impact/youth-sustainability-challenge.jpg",
    },
    {
      icon: Calendar,
      title: p.programsCard,
      lead: p.programsCardLead,
      href: `/${lang}/impact/programs-engagement`,
      image: "/assets/impact/programs-engagement.jpg",
    },
    {
      icon: Handshake,
      title: p.csrCard,
      lead: p.csrCardLead,
      href: `/${lang}/impact/csr-esg-partnership`,
      image: "/assets/CSR & ESG Partnership.jpg",
    },
  ];

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={dict.nav.impact}
        title={p.title}
        lead={p.lead}
        crumbs={[{ label: dict.nav.impact }]}
      />

      <section className="py-section">
        <Container>
          <h2 className="font-headline-lg text-on-surface text-balance">{p.cardsHeading}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group flex flex-col overflow-hidden rounded-xl border border-outline-variant/60 bg-surface-container-lowest transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
              >
                {c.image ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-lg bg-canopy-gradient text-on-primary shadow-md">
                      <c.icon className="size-5" aria-hidden />
                    </span>
                  </div>
                ) : (
                  <div className="p-7 pb-0">
                    <span className="grid size-11 place-items-center rounded-lg bg-canopy-gradient text-on-primary">
                      <c.icon className="size-5" aria-hidden />
                    </span>
                  </div>
                )}
                <div className="flex grow flex-col p-7 pt-5">
                  <h3 className="font-title-lg text-on-surface group-hover:text-primary transition-colors">
                    {c.title}
                  </h3>
                  <p className="font-body-md text-on-surface-variant mt-2 grow text-pretty">{c.lead}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-section bg-surface-container-low">
        <Container>
          <h2 className="font-headline-md text-on-surface">{p.numbersHeading}</h2>
          <div className="mt-4">
            <ComingSoon label={dict.pages.impactCommon.comingSoonLabel} />
          </div>
        </Container>
      </section>
    </main>
  );
}
