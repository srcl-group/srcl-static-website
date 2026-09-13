import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectRegister } from "@/components/projects/ProjectRegister";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { PROJECTS } from "@/lib/projects";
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
    title: "Projects",
    description:
      "SRCL's project register: completed and ongoing environmental, GIS, water, and infrastructure projects for clients including UNDP, the World Bank, LGED, DPHE, and the Public Works Department.",
    path: `/${lang}/projects`,
  });
}

export default async function ProjectsPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.projects;

  const itemListJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SRCL projects",
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((proj, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/${lang}/projects/${proj.slug}`,
      name: proj.title,
    })),
  }).replace(/</g, "\\u003c");

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={`${p.lead}`}
        crumbs={[{ label: lang === "bn" ? "প্রকল্পসমূহ" : "Projects" }]}
      />

      <section className="py-section">
        <Container>
          <ProjectRegister
            projects={PROJECTS}
            projectSlugPrefix={`/${lang}/projects`}
            labels={{
              all: p.allLabel,
              ongoing: p.ongoingLabel,
              completed: p.completedLabel,
              searchPlaceholder: lang === "bn" ? "নাম, ক্লায়েন্ট বা অবস্থান দিয়ে খুঁজুন" : "Search by name, client, or location",
              noResults: lang === "bn" ? "কোনো প্রকল্প পাওয়া যায়নি। অন্য কিছু দিয়ে খুঁজুন।" : "No projects match your search. Try a different client or location.",
              previous: lang === "bn" ? "পূর্ববর্তী" : "Previous",
              next: lang === "bn" ? "পরবর্তী" : "Next",
              pageOf: lang === "bn" ? "{total} এর মধ্যে {page} পৃষ্ঠা" : "Page {page} of {total}",
            }}
          />
        </Container>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: itemListJsonLd }} />
    </main>
  );
}
