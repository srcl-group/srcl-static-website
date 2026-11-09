import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GisTrainingCourse } from "@/components/courses/GisTrainingCourse";
import { COURSES, getCourse } from "@/lib/courses";
import { isValidLocale, LOCALES } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    COURSES.map((course) => ({ lang, slug: course.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const course = getCourse(slug);
  if (!isValidLocale(lang) || !course) notFound();
  return pageMeta({
    title: course.title[lang],
    description: course.summary[lang],
    path: `/${lang}/resources/courses/${course.slug}`,
  });
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const course = getCourse(slug);
  if (!isValidLocale(lang) || !course) notFound();

  switch (course.detail) {
    case "gis-training":
      return <GisTrainingCourse lang={lang} />;
    default:
      notFound();
  }
}
