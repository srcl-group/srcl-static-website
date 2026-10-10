import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Briefcase, FileText, GraduationCap, Users, Compass, TrendingUp, Sprout, Satellite, Mail, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/faq/Faq";
import { CAREER_EMAIL } from "@/lib/career-contact";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const WHY_JOIN_ICONS: readonly LucideIcon[] = [Users, Compass, TrendingUp, Sprout, Satellite];

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    title: "Career",
    description:
      "Build a career in environmental science and engineering at SRCL. See current vacancies and how to apply.",
    path: `/${lang}/career`,
  });
}

export default async function CareerPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.career;

  const { CAREER_FAQS } = lang === "bn" ? await import("@/lib/career-faq-bn") : await import("@/lib/career-faq");

  const cards = [
    {
      icon: Briefcase,
      title: p.vacanciesCard,
      lead: p.vacanciesCardLead,
      href: `/${lang}/career/vacancies`,
    },
    {
      icon: GraduationCap,
      title: p.internshipCard,
      lead: p.internshipCardLead,
      href: `/${lang}/career/internship`,
    },
    {
      icon: Users,
      title: p.enumeratorCard,
      lead: p.enumeratorCardLead,
      href: `/${lang}/career/enumerator-pool`,
    },
    {
      icon: Compass,
      title: p.lifeCard,
      lead: p.lifeCardLead,
      href: `/${lang}/career/life-at-srcl`,
    },
    {
      icon: FileText,
      title: p.howToApplyCard,
      lead: p.howToApplyCardLead,
      href: `/${lang}/career/how-to-apply`,
    },
    {
      icon: Sprout,
      title: p.talentPoolCard,
      lead: p.talentPoolCardLead,
      href: `/${lang}/career/talent-pool`,
    },
  ];

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ label: dict.nav.career }]}
      />

      <section className="border-b border-outline-variant/40 bg-surface-container-low py-10" aria-labelledby="career-cv-heading">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 id="career-cv-heading" className="font-headline-md text-on-surface">
                {lang === "bn" ? "আপনার সিভি পাঠান" : "Send us your CV"}
              </h2>
              <p className="mt-3 font-body-md text-on-surface-variant">
                {lang === "bn"
                  ? "চাকরির সুযোগের জন্য আপনার সিভি ও একটি সংক্ষিপ্ত পরিচিতি আমাদের এইচআর টিমকে ইমেইল করুন।"
                  : "Email your CV and a short introduction to our HR team for career opportunities."}
              </p>
            </div>
            <a
              href={`mailto:${CAREER_EMAIL}?subject=CV%20Submission%20-%20SRCL`}
              className="inline-flex items-center gap-3 self-start rounded-md bg-canopy-gradient px-5 py-3 font-body-md font-semibold text-on-primary md:self-auto"
            >
              <Mail className="size-5 shrink-0" aria-hidden />
              <span className="break-all">{CAREER_EMAIL}</span>
            </a>
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <h2 className="font-headline-lg text-on-surface text-balance">{p.whyJoinHeading}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.whyJoinPoints.map((point, i) => {
              const Icon = WHY_JOIN_ICONS[i] ?? Sprout;
              return (
                <Reveal key={point.title} as="article" delay={i * 0.05}>
                  <div className="flex h-full flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-7">
                    <span className="grid size-11 place-items-center rounded-lg bg-canopy-gradient text-on-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="font-title-lg text-on-surface mt-5">{point.title}</h3>
                    <p className="font-body-md text-on-surface-variant mt-2 text-pretty">{point.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group flex flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-8 transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]"
              >
                <span className="grid size-11 place-items-center rounded-lg bg-canopy-gradient text-on-primary">
                  <c.icon className="size-5" aria-hidden />
                </span>
                <h2 className="font-title-lg text-on-surface mt-5 group-hover:text-primary transition-colors">
                  {c.title}
                </h2>
                <p className="font-body-md text-on-surface-variant mt-2 grow text-pretty">
                  {c.lead}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
                  {dict.pages.expertise.learnMore}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Faq headline={p.faqHeading} faqs={CAREER_FAQS} />
    </main>
  );
}
