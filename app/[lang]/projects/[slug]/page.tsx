import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Building, MapPin, Tag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Cta } from "@/components/ui/cta";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { PROJECTS, getProject, projectsByTheme } from "@/lib/projects";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";

interface Params {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    PROJECTS.map((p) => ({ lang, slug: p.slug }))
  );
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMeta({
    title: project.title,
    description: project.summary,
    path: `/${lang}/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const project = getProject(slug);
  if (!project) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.projectSlug;

  const related = projectsByTheme(project.theme).filter((r) => r.slug !== project.slug);

  const statusLabel = project.status === "ongoing" ? p.statusOngoing : p.statusCompleted;

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    abstract: project.summary,
    url: `${SITE_URL}/${lang}/projects/${project.slug}`,
    creator: { "@type": "Organization", name: "Sustainable Research and Consultancy Ltd." },
    funder: { "@type": "Organization", name: project.client },
    locationCreated: { "@type": "Place", name: project.location },
  }).replace(/</g, "\\u003c");

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={statusLabel}
        title={project.title}
        crumbs={[
          { label: lang === "bn" ? "প্রকল্পসমূহ" : "Projects", href: `/${lang}/projects` },
          { label: project.title },
        ]}
      />

      <section className="py-section">
        <Container>
          <ProjectGallery images={project.images} title={project.title} />

          <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
            <div className="max-w-2xl">
              <p className="font-body-lg text-on-surface-variant text-pretty">
                {project.description ?? project.summary}
              </p>
              <Cta href={`/${lang}/contact`} variant="primary" className="mt-10">
                {lang === "bn" ? "একটি অনুরূপ প্রকল্প নিয়ে আলোচনা করুন" : "Discuss a similar project"}
              </Cta>
            </div>

            <aside className="h-fit rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-7">
              <h2 className="font-label-caps text-on-surface-variant/70">
                {lang === "bn" ? "প্রকল্পের বিবরণ" : "Project details"}
              </h2>
              <dl className="mt-5 space-y-5">
                <Detail icon={<Tag className="size-4" aria-hidden />} label={p.statusLabel}>
                  {statusLabel}
                </Detail>
                <Detail icon={<Building className="size-4" aria-hidden />} label={p.clientLabel}>
                  {project.client}
                </Detail>
                <Detail icon={<MapPin className="size-4" aria-hidden />} label={p.locationLabel}>
                  {project.location}
                </Detail>
              </dl>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-20 border-t border-outline-variant/40 pt-12">
              <h2 className="font-headline-md text-on-surface">{p.relatedTitle}</h2>
              <ul className="mt-8 grid gap-6 md:grid-cols-3">
                {related.map((rel) => (
                  <li key={rel.slug}>
                    <ProjectCard project={rel} href={`/${lang}/projects/${rel.slug}`} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </main>
  );
}

function Detail({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="flex items-center gap-2 font-data-label text-on-surface-variant/70">
        <span className="text-primary">{icon}</span>
        {label}
      </dt>
      <dd className="font-body-md text-on-surface mt-1.5">{children}</dd>
    </div>
  );
}
