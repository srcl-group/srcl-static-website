import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { ImageWatermark } from "@/components/projects/ImageWatermark";
import { isValidLocale, LOCALES } from "@/lib/i18n";
import { GALLERY_PROJECTS, getGalleryProject } from "@/lib/project-gallery";
import { pageMeta } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    GALLERY_PROJECTS.map((project) => ({ lang, slug: project.slug }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getGalleryProject(slug);
  if (!isValidLocale(lang) || !project) notFound();

  return pageMeta({
    title: project.title,
    description: project.summary,
    path: `/${lang}/project-gallery/${slug}`,
  });
}

export default async function GalleryProjectPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const project = getGalleryProject(slug);
  if (!isValidLocale(lang) || !project) notFound();

  const isBn = lang === "bn";
  const galleryTitle = isBn ? "প্রকল্প গ্যালারি" : "Project gallery";

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={galleryTitle}
        title={project.title}
        lead={project.summary}
        crumbs={[
          { label: galleryTitle, href: `/${lang}/project-gallery` },
          { label: project.title },
        ]}
      />
      <section className="py-section" aria-label={isBn ? "প্রকল্পের ছবি" : "Project photos"}>
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.images.map((photo, index) => (
              <figure key={photo.src}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-outline-variant/50 bg-surface-container-low">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-contain"
                  />
                  <ImageWatermark />
                </div>
                <figcaption className="mt-3 font-data-label text-on-surface-variant">
                  {isBn ? `ছবি ${index + 1}` : `Photo ${index + 1}`}
                </figcaption>
              </figure>
            ))}
          </div>
          <Link
            href={`/${lang}/project-gallery`}
            className="mt-10 inline-flex font-label-caps text-primary underline underline-offset-4"
          >
            {isBn ? "গ্যালারিতে ফিরে যান" : "Back to project gallery"}
          </Link>
        </Container>
      </section>
    </main>
  );
}
