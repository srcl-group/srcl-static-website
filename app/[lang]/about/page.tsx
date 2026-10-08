import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { ImpactMap } from "@/components/impact/ImpactMap";
import { Reveal } from "@/components/ui/Reveal";
import { MissionVisionStack } from "@/components/about/MissionVisionStack";
import { ValuesPanRow } from "@/components/about/ValuesPanRow";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { LEADERSHIP, CONTACT } from "@/lib/content";
import { ABOUT_BN, STATS_BN } from "@/lib/content-bn";
import { STATS } from "@/lib/content";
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
    title: "About",
    description:
      "SRCL (Sustainable Research and Consultancy Ltd.) is a Dhaka-based environmental research and engineering consultancy founded in 2014.",
    path: `/${lang}/about`,
  });
}

export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const isBn = lang === "bn";
  const about = isBn
    ? ABOUT_BN
    : {
        mission:
          "Our mission is to lead the consultancy sector by delivering innovative, sustainable, and client-focused solutions across diverse industries. We are committed to helping businesses achieve operational excellence, compliance, and long-term growth through integrity, quality, and sustainability.",
        vision:
          "Our vision is to become the most trusted consultancy firm in Bangladesh, recognized for exceeding client expectations with high-quality and efficient services. By fostering innovation and sustainability, we aim to empower businesses to thrive in both national and international markets.",
        values: [
          "Integrity",
          "Diversity",
          "Quality",
          "Commitment",
          "Sustainability",
          "Safety",
          "Environmental Consultancy",
          "Sustainable Development",
          "Engineering Solutions",
          "Research & Development",
          "Climate Resilience",
          "GIS & Remote Sensing",
        ] as const,
      };
  const stats = isBn ? STATS_BN : STATS;
  const p = dict.pages.about;

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/${lang}/about`,
    mainEntity: {
      "@type": "Organization",
      name: "Sustainable Research and Consultancy Ltd.",
      alternateName: "SRCL",
      foundingDate: "2014",
      url: SITE_URL,
      email: CONTACT.email,
      telephone: CONTACT.phone,
      employee: LEADERSHIP.map((l) => ({ "@type": "Person", name: l.name, jobTitle: l.role })),
    },
  }).replace(/</g, "\\u003c");

  return (
    <main id="main" className="flex-1">
      <section className="border-b border-outline-variant/40 pt-24">
        <Container>
          <Breadcrumb
            items={[{ label: lang === "bn" ? "আমাদের সম্পর্কে" : "About" }]}
          />
          <div className="mt-10 max-w-2xl pb-16 md:pb-24">
            <Reveal>
              <Eyebrow>{p.eyebrow}</Eyebrow>
              <h1 className="font-headline-lg text-on-surface mt-5 text-balance">{p.title}</h1>
              <p className="font-body-lg text-on-surface-variant mt-6 max-w-xl text-pretty">
                {p.lead}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-section">
        <Container>
          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-outline-variant/50 shadow-[0_24px_48px_-28px_rgba(28,42,30,0.4)]">
                  <Image
                    src="/assets/about/about-page-hero.webp"
                    alt="SRCL team members presenting, mentoring, and engaging with communities across field visits, training sessions, and public events."
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <h2 className="font-headline-lg text-on-surface text-balance">{p.orgTitle}</h2>
                <p className="font-body-lg text-on-surface-variant mt-6 text-pretty">{p.orgLead1}</p>
                <p className="font-body-lg text-on-surface-variant mt-4 text-pretty">{p.orgLead2}</p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <MissionVisionStack
        mission={{
          title: p.missionTitle,
          body: about.mission,
          image: "/assets/hero/impact-assessment-1.jpg",
          imageAlt: "SRCL field team conducting an environmental impact assessment in the field.",
        }}
        vision={{
          title: p.visionTitle,
          body: about.vision,
          image: "/assets/hero/our-vision.jpg",
          imageAlt: "SRCL's vision for sustainable engineering and consultancy in Bangladesh.",
        }}
      />

      <ValuesPanRow heading={p.valuesTitle} values={about.values} />

      <ImpactMap heading={dict.statsMap.heading} stats={stats} lang={lang} map={dict.statsMap.map} />

      <section className="bg-surface-container-low py-section">
        <Container>
          <h2 className="font-headline-lg text-on-surface text-balance">{p.leadershipTitle}</h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {LEADERSHIP.map((leader) => (
              <li
                key={leader.name}
                className="overflow-hidden rounded-lg border border-outline-variant/60 bg-surface-container-lowest"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role} of SRCL.`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-title-lg text-on-surface">{leader.name}</h3>
                  <p className="font-data-label text-on-surface-variant mt-1">{leader.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </main>
  );
}
