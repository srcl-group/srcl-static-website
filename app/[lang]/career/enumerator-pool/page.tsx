import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ApplicationForm } from "@/components/career/ApplicationForm";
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
  return pageMeta({
    title: "Field Survey & Enumerator Pool",
    description: "Join SRCL's pool of project-based field survey and data collection resources.",
    path: `/${lang}/career/enumerator-pool`,
  });
}

export default async function EnumeratorPoolPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.enumeratorPool;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.enumeratorPool },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <ul className="space-y-3">
              {p.roles.map((role) => (
                <li key={role} className="flex items-center gap-3 font-body-lg text-on-surface">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" aria-hidden />
                  {role}
                </li>
              ))}
            </ul>

            <div>
              <h2 className="font-headline-md text-on-surface mb-6">{p.ctaHeading}</h2>
              <ApplicationForm variant="enumerator-pool" strings={dict.pages.applicationForm} />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
