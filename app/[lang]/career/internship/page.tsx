import type { Metadata } from "next";
import { GraduationCap, Map, Leaf, FileText, ClipboardCheck, Building2, Megaphone, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const AREA_ICONS: readonly LucideIcon[] = [Map, Leaf, FileText, ClipboardCheck, Building2, Megaphone];

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    title: "Internship & Young Professionals Program",
    description: "A structured entry point for students and fresh graduates at SRCL.",
    path: `/${lang}/career/internship`,
  });
}

export default async function InternshipPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.internship;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.internship },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.areas.map((item, i) => {
              const Icon = AREA_ICONS[i] ?? GraduationCap;
              return (
                <Reveal key={item.area} as="article" delay={i * 0.05}>
                  <div className="flex h-full flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-7">
                    <span className="grid size-11 place-items-center rounded-lg bg-canopy-gradient text-on-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="font-title-lg text-on-surface mt-5">{item.area}</h3>
                    <p className="font-body-md text-on-surface-variant mt-2 text-pretty">{item.work}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
    </main>
  );
}
