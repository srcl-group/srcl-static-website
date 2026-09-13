import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

const GALLERY = [
  { src: "/assets/hero/who-we-are-team.jpg", alt: "The SRCL team at the Dhaka office" },
  { src: "/assets/hero/aerial-drone-survey.jpg", alt: "SRCL field team conducting a drone survey" },
  { src: "/assets/hero/iga.jpg", alt: "SRCL training session in the field" },
  { src: "/assets/hero/conservation-coxs-bazar.jpg", alt: "SRCL fieldwork at a conservation site in Cox's Bazar" },
] as const;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    title: "Life at SRCL",
    description: "Team culture, fieldwork, training, and events at SRCL.",
    path: `/${lang}/career/life-at-srcl`,
  });
}

export default async function LifeAtSrclPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.lifeAtSrcl;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.lifeAtSrcl },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2">
            {p.sections.map((section, i) => (
              <Reveal key={section.title} as="article" delay={i * 0.05}>
                <div className="h-full rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-7">
                  <h3 className="font-title-lg text-on-surface">{section.title}</h3>
                  <p className="font-body-md text-on-surface-variant mt-2 text-pretty">{section.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY.map((photo) => (
              <div key={photo.src} className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  loading="lazy"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
