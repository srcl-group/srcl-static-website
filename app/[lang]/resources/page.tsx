import type { Metadata } from "next";
import Image from "next/image";
import { Crosshair, Satellite, Ruler, Plane, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { pageMeta } from "@/lib/seo";
import { SURVEY_EQUIPMENT } from "@/lib/resources";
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
    title: "Resources",
    description:
      "SRCL maintains an in-house fleet of survey and mapping equipment, including Sokkia and Kolida total stations, Emlid and CHCnav GNSS RTK receivers, automatic levels, and a survey drone.",
    path: `/${lang}/resources`,
  });
}

const ICONS: Record<string, LucideIcon> = { Crosshair, Satellite, Ruler, Plane };

export default async function ResourcesPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.resources;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ label: lang === "bn" ? "সম্পদ" : "Resources" }]}
      />

      <section className="py-section">
        <Container>
          <h2 className="font-headline-md text-on-surface">
            {lang === "bn" ? "জরিপ ও মাঠ সরঞ্জাম" : "Survey & field equipment"}
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SURVEY_EQUIPMENT.map((item) => {
              const Icon = ICONS[item.icon] ?? Crosshair;
              return (
                <li
                  key={item.model}
                  className="group flex flex-col overflow-hidden rounded-lg border border-outline-variant/60 bg-surface-container-lowest"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                      className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    {item.qty && item.qty > 1 && (
                      <span className="font-data-label text-on-surface-variant/80 absolute right-3 top-3 bg-surface/90 px-2.5 py-1 backdrop-blur-sm">
                        ×{item.qty}
                      </span>
                    )}
                  </div>
                  <div className="flex grow flex-col p-6">
                    <div className="flex items-center gap-2">
                      <span className="grid size-7 shrink-0 place-items-center rounded-md bg-canopy-gradient text-on-primary">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <p className="font-data-label text-primary">{item.type}</p>
                    </div>
                    <h3 className="font-title-lg text-on-surface mt-3">{item.model}</h3>
                    <p className="font-body-md text-on-surface-variant mt-2 grow text-pretty">
                      {item.use}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="font-body-md text-on-surface-variant/80 mt-10 max-w-2xl text-pretty">
            {lang === "bn"
              ? "মাঠ জরিপ যন্ত্রপাতির পাশাপাশি SRCL ডেটা প্রক্রিয়াকরণ, জিআইএস ও বিশ্লেষণের জন্য পরীক্ষার যন্ত্রপাতি ও কম্পিউটিং হার্ডওয়্যারও রক্ষণাবেক্ষণ করে।"
              : "Alongside field survey instruments, SRCL also maintains testing instruments and computing hardware that support data processing, GIS, and analysis."}
          </p>
        </Container>
      </section>
    </main>
  );
}
