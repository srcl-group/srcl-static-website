import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  GraduationCap,
  Layers3,
  Plus,
  Video,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { COURSES } from "@/lib/courses";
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
  return pageMeta({
    title: lang === "bn" ? "কোর্স ও প্রশিক্ষণ" : "Courses & Training",
    description:
      lang === "bn"
        ? "SRCL-এর প্রশিক্ষণ শাখা PTI-এর পেশাগত কোর্স ও ব্যবহারিক প্রশিক্ষণ সম্পর্কে জানুন।"
        : "Explore practical courses and professional training from PTI, the training wing of SRCL.",
    path: `/${lang}/resources/courses`,
  });
}

export default async function CoursesPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const isBn = lang === "bn";

  return (
    <main id="main" className="flex-1 bg-white text-slate-900">
      <Container className="pb-20 pt-9 sm:pb-28 sm:pt-12">
        <nav
          aria-label={isBn ? "ব্রেডক্রাম্ব" : "Breadcrumb"}
          className="flex items-center gap-2 text-xs font-medium text-slate-500"
        >
          <Link href={`/${lang}/resources`} className="hover:text-primary">
            {isBn ? "রিসোর্স" : "Resources"}
          </Link>
          <span aria-hidden>/</span>
          <span className="text-secondary">
            {isBn ? "কোর্সসমূহ" : "Courses"}
          </span>
        </nav>

        <header className="relative mt-20 overflow-hidden rounded-[24px] border border-primary/15 bg-[#fbfcf8] sm:mt-16 lg:mt-20">
          <div className="grid items-center gap-4 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-12 lg:py-10">
            <div className="relative z-10">
              <p className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-secondary">
                <span className="h-px w-7 bg-primary" aria-hidden />
                PTI · {isBn ? "পেশাগত প্রশিক্ষণ" : "Professional Training"}
              </p>
              <h1 className="text-balance text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#203b17] sm:text-5xl lg:text-6xl">
                {isBn ? "কোর্স ও প্রশিক্ষণ" : "Courses & Training"}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                {isBn
                  ? "অভিজ্ঞ প্রশিক্ষকের দিকনির্দেশনায় ব্যবহারিক দক্ষতা গড়ে তুলুন। পছন্দের কোর্সের বিষয়বস্তু, সময়সূচি ও নিবন্ধনের তথ্য দেখুন।"
                  : "Build practical skills with guidance from experienced professionals. Explore each course for its curriculum, schedule, and registration details."}
              </p>
              <p className="mt-6 flex items-center gap-2 text-xs text-slate-500">
                <GraduationCap className="size-4 text-primary" aria-hidden />
                Professionals Training Institute
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-xl">
              <Image
                src="/assets/courses/gis-city-banner.webp"
                alt={
                  isBn
                    ? "ভবন ও সড়ক নেটওয়ার্কের ত্রিমাত্রিক নগর মানচিত্র"
                    : "3D city map showing buildings and road networks"
                }
                width={1600}
                height={900}
                sizes="(max-width: 1023px) 85vw, 42vw"
                priority
                className="h-auto w-full rounded-[16px] object-cover ring-1 ring-primary/10"
              />
            </div>
          </div>
        </header>

        <section className="mt-10 sm:mt-12" aria-labelledby="courses-heading">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2
              id="courses-heading"
              className="text-lg font-semibold text-[#203b17]"
            >
              {isBn ? "আমাদের কোর্সসমূহ" : "Explore our courses"}
            </h2>
            <span className="text-xs text-slate-500">
              {isBn
                ? `${COURSES.length}টি কোর্স · আরও ২টি আসছে`
                : `${COURSES.length} course open · 2 coming soon`}
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {COURSES.map((course) => (
              <article
                key={course.slug}
                className="group relative flex flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white transition-[box-shadow,border-color] hover:border-primary/40 hover:shadow-[0_16px_40px_-16px_rgba(32,58,20,0.2)] focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-4"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#f2f6e9]">
                  <Image
                    src={course.cover}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                  />
                  <div className="absolute inset-0 bg-linear-to-r from-[#f2f6e9] via-[#f2f6e9]/75 to-transparent p-6">
                    <span className="inline-flex rounded-full border border-primary/15 bg-white/90 px-3 py-1 text-[10px] font-semibold text-secondary">
                      {isBn ? "নিবন্ধন চলছে" : "Registration open"}
                    </span>
                    <p className="absolute bottom-6 left-6 max-w-48 text-2xl font-bold leading-tight tracking-tight text-[#203b17]">
                      GIS & Remote
                      <br />
                      Sensing
                    </p>
                  </div>
                </div>
                <div className="flex grow flex-col p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                    {course.category[lang]}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold leading-7 tracking-tight text-[#203b17]">
                    <Link
                      href={`/${lang}/resources/courses/${course.slug}`}
                      className="after:absolute after:inset-0 focus:outline-none"
                    >
                      {course.title[lang]}
                    </Link>
                  </h3>
                  <p className="mt-3 grow text-sm leading-7 text-slate-600">
                    {course.summary[lang]}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-b border-slate-100 pb-5 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Clock3 className="size-3.5 text-primary" aria-hidden />
                      {course.duration[lang]}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Video className="size-3.5 text-primary" aria-hidden />
                      {isBn ? "অনলাইন" : "Online"}
                    </span>
                    <span className="flex w-full items-center gap-1.5">
                      <CalendarDays
                        className="size-3.5 text-primary"
                        aria-hidden
                      />
                      {course.startsOn[lang]}
                    </span>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <p className="text-xl font-bold tracking-tight text-[#203b17]">
                      {course.price[lang]}
                      <span className="mt-1 block text-[10px] font-normal tracking-normal text-slate-500">
                        {isBn
                          ? "শিক্ষার্থী · আর্লি বার্ড"
                          : "Student early bird fee"}
                      </span>
                    </p>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-secondary">
                      {isBn ? "বিস্তারিত দেখুন" : "View course"}
                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                        aria-hidden
                      />
                    </span>
                  </div>
                </div>
              </article>
            ))}

            {[2, 3].map((number) => (
              <article
                key={number}
                className="flex flex-col overflow-hidden rounded-[20px] border border-dashed border-slate-300 bg-slate-50/60"
              >
                <div className="relative grid aspect-[16/9] place-items-center overflow-hidden border-b border-dashed border-slate-200 bg-[#f6f8f2]">
                  <div
                    aria-hidden
                    className="absolute size-52 rounded-full border border-primary/10"
                  />
                  <div
                    aria-hidden
                    className="absolute size-36 rounded-full border border-primary/10"
                  />
                  {number === 2 ? (
                    <Layers3
                      className="size-10 stroke-[1.25] text-primary/45"
                      aria-hidden
                    />
                  ) : (
                    <GraduationCap
                      className="size-11 stroke-[1.25] text-primary/45"
                      aria-hidden
                    />
                  )}
                  <span className="absolute left-6 top-6 rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-medium text-slate-500">
                    {isBn ? "শীঘ্রই আসছে" : "Coming soon"}
                  </span>
                  <span className="absolute bottom-5 right-6 text-xs font-medium text-primary/40">
                    0{number}
                  </span>
                </div>
                <div className="flex grow flex-col p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                    PTI
                  </p>
                  <h3 className="mt-3 text-xl font-semibold leading-7 tracking-tight text-slate-600">
                    {isBn ? "নতুন কোর্স আসছে" : "New course coming soon"}
                  </h3>
                  <p className="mt-3 grow text-sm leading-7 text-slate-500">
                    {isBn
                      ? "নতুন প্রশিক্ষণের প্রস্তুতি চলছে। কোর্সের বিষয়, সময়সূচি ও নিবন্ধনের তথ্য এখানে ঘোষণা করা হবে।"
                      : "More professional training is on the way. Course topics, schedules, and registration details will be announced here."}
                  </p>
                  <p className="mt-6 flex items-center gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400">
                    <Plus className="size-3.5" aria-hidden />
                    {isBn
                      ? "বিস্তারিত শীঘ্রই জানানো হবে"
                      : "Details to be announced"}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
