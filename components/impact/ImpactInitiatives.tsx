import Image from "next/image";
import { ArrowRight, Sprout, Trophy, Calendar, Handshake, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/ui/cta";

interface ImpactInitiativesProps {
  eyebrow: string;
  headline: string;
  lead: string;
  cta: string;
  plantScholarCard: string;
  plantScholarCardLead: string;
  yscCard: string;
  yscCardLead: string;
  programsCard: string;
  programsCardLead: string;
  csrCard: string;
  csrCardLead: string;
  lang: string;
}

/** Homepage "Our Impact Initiatives" section: eyebrow/headline/lead/cta plus a 4-card grid, mirroring ProjectProof's layout. */
export function ImpactInitiatives({
  eyebrow,
  headline,
  lead,
  cta,
  plantScholarCard,
  plantScholarCardLead,
  yscCard,
  yscCardLead,
  programsCard,
  programsCardLead,
  csrCard,
  csrCardLead,
  lang,
}: ImpactInitiativesProps) {
  const cards: readonly {
    icon: LucideIcon;
    title: string;
    lead: string;
    href: string;
    image?: string;
  }[] = [
    {
      icon: Sprout,
      title: plantScholarCard,
      lead: plantScholarCardLead,
      href: `/${lang}/impact/plant-scholar`,
      image: "/assets/plant-scholar/plant-scholar-banner.jpg",
    },
    {
      icon: Trophy,
      title: yscCard,
      lead: yscCardLead,
      href: `/${lang}/impact/youth-sustainability-challenge`,
      image: "/assets/impact/youth-sustainability-challenge.jpg",
    },
    {
      icon: Calendar,
      title: programsCard,
      lead: programsCardLead,
      href: `/${lang}/impact/programs-engagement`,
      image: "/assets/impact/programs-engagement.jpg",
    },
    {
      icon: Handshake,
      title: csrCard,
      lead: csrCardLead,
      href: `/${lang}/impact/csr-esg-partnership`,
      image: "/assets/CSR & ESG Partnership.jpg",
    },
  ];

  return (
    <section className="py-section">
      <Container>
        <Reveal>
          <p className="font-label-caps text-primary uppercase">{eyebrow}</p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-headline-lg text-on-surface max-w-xl text-balance">{headline}</h2>
              <p className="font-body-lg text-on-surface-variant mt-5 max-w-2xl text-pretty">{lead}</p>
            </div>
            <Cta href={`/${lang}/impact`} variant="secondary" className="shrink-0">
              {cta}
              <ArrowRight className="size-4" aria-hidden />
            </Cta>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.href} delay={i * 0.06} as="article">
              <a
                href={c.href}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-outline-variant/60 bg-surface-container-lowest transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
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
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
