import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { ImageWatermark } from "@/components/projects/ImageWatermark";
import { isValidLocale, LOCALES } from "@/lib/i18n";
import { GALLERY_PROJECTS } from "@/lib/project-gallery";
import { pageMeta } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    title: lang === "bn" ? "প্রকল্প গ্যালারি" : "Project gallery",
    description:
      lang === "bn"
        ? "এসআরসিএল-এর ছয়টি প্রকল্পের ছবি ও বিস্তারিত দেখুন।"
        : "Explore six SRCL projects through photos and links to their details.",
    path: `/${lang}/project-gallery`,
  });
}

export default async function ProjectGalleryPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const isBn = lang === "bn";
  const title = isBn ? "প্রকল্প গ্যালারি" : "Project gallery";

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={isBn ? "আমাদের কাজ" : "Our work"}
        title={title}
        lead={
          isBn
            ? "নির্বাচিত ছয়টি প্রকল্প। বিস্তারিত জানতে যেকোনো ছবিতে ক্লিক করুন।"
            : "Six selected projects. Select an image to explore the project."
        }
        crumbs={[{ label: title }]}
      />
      <section className="py-section" aria-label={title}>
        <Container>
          <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_PROJECTS.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/${lang}/project-gallery/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-outline-variant/50 bg-surface transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.images[0].src}
                      alt={project.images[0].alt}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover object-[center_25%] transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                    <ImageWatermark />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-data-label text-on-surface-variant">{project.location}</p>
                    <h2 className="font-headline-md mt-3 text-balance text-on-surface">
                      {project.title}
                    </h2>
                    <span className="mt-auto flex items-center gap-2 pt-6 font-label-caps text-primary">
                      {isBn ? "প্রকল্প দেখুন" : "View project"}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={`/${lang}/projects`}
            className="mt-10 inline-flex font-label-caps text-primary underline underline-offset-4"
          >
            {isBn ? "সব প্রকল্প দেখুন" : "Browse all projects"}
          </Link>
        </Container>
      </section>
    </main>
  );
}
