import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { ArrowDownRight, MapPinned } from "lucide-react";
import { ProjectMapView } from "@/components/projects/ProjectMapView";
import { getProjectMapRows } from "@/lib/project-map-data";
import { isValidLocale, LOCALES } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string }>;
}
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  return pageMeta({
    title:
      lang === "bn"
        ? "প্রকল্পের মানচিত্র | সংখ্যায় SRCL"
        : "Project Map View | SRCL by the Numbers",
    description:
      lang === "bn"
        ? "বাংলাদেশের জেলাভিত্তিক মানচিত্রে PWD, RHD ও অন্যান্য কর্তৃপক্ষের SRCL প্রকল্প দেখুন।"
        : "Explore SRCL projects across Bangladesh by district, division, and authority category: PWD, RHD, and Others.",
    path: `/${lang}/projects/map-view`,
  });
}
export default async function MapViewPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const bn = lang === "bn";
  return (
    <main id="main" className="flex-1">
      <section className="relative overflow-hidden border-b border-outline-variant/60 bg-surface-container-low pt-28 pb-10 sm:pt-36 sm:pb-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-40 size-[34rem] rounded-full border border-primary/10 shadow-[0_0_0_70px_rgb(68_132_26/0.03),0_0_0_140px_rgb(68_132_26/0.025)]"
        />
        <div className="relative w-full px-4 sm:px-8 lg:px-12">
          <Breadcrumb
            items={[
              { label: bn ? "প্রকল্প" : "Projects", href: `/${lang}/projects` },
              { label: bn ? "মানচিত্র" : "Map View" },
            ]}
          />
          <div className="mt-8 flex items-end justify-between gap-8">
            <div className="max-w-3xl">
              <p className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                <MapPinned className="size-4" aria-hidden />
                {bn
                  ? "আমাদের প্রকল্পের বিস্তৃতি"
                  : "Our footprint across Bangladesh"}
              </p>
              <h1 className="text-4xl leading-tight font-bold tracking-tight text-on-surface sm:text-5xl lg:text-6xl">
                {bn ? (
                  "সংখ্যায় SRCL"
                ) : (
                  <>
                    SRCL{" "}
                    <span className="font-normal text-primary">
                      by the Numbers.
                    </span>
                  </>
                )}
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-on-surface-variant sm:text-base">
                {bn
                  ? "একটি মানচিত্রে আমাদের কাজের বিস্তৃতি। কর্তৃপক্ষ, বিভাগ ও জেলা অনুযায়ী প্রকল্পগুলো ঘুরে দেখুন।"
                  : "A nationwide perspective on our work. Explore the projects, places, and partnerships behind our footprint."}
              </p>
            </div>
            <ArrowDownRight
              className="hidden size-16 shrink-0 stroke-1 text-primary/40 lg:block"
              aria-hidden
            />
          </div>
        </div>
      </section>
      <ProjectMapView rows={getProjectMapRows()} lang={lang} />
    </main>
  );
}
