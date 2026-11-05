import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Clock3,
  Globe,
  Languages,
  LockKeyhole,
  Video,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/seo";
import { CONTACT } from "@/lib/content";
import { isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const isBn = lang === "bn";
  return pageMeta({
    title: isBn ? "কোর্স ও প্রশিক্ষণ" : "Courses & Training",
    description: isBn
      ? "SRCL-এর GIS, রিমোট সেন্সিং, জরিপ ও পরিবেশ পর্যবেক্ষণ প্রশিক্ষণ সম্পর্কে জানুন।"
      : "Explore SRCL training in GIS, remote sensing, surveying, and environmental monitoring.",
    path: `/${lang}/resources/courses`,
  });
}

const MODULES = [
  {
    title: "Introduction to GIS & Remote Sensing",
    lessons: ["Basics of GIS and remote sensing", "GIS applications across sectors", "Raster and vector data"],
  },
  {
    title: "ArcGIS Installation & Setup",
    lessons: ["Software overview and setup", "Working with the ArcGIS interface"],
  },
  {
    title: "Quantitative Map",
    lessons: ["Map elements and layout", "Scale and map units", "Legend and north arrow", "Labels and symbology", "Exporting a map for sharing"],
  },
  {
    title: "Coordinate Systems & Georeferencing",
    lessons: ["Coordinate systems and projections", "Adding coordinates to a map", "Georeferencing a scanned map", "Checking map alignment"],
  },
  {
    title: "Spatial Data & Geoprocessing",
    lessons: ["Organising spatial data", "Buffer and overlay tools", "Basic spatial analysis", "Reviewing analysis results"],
  },
  {
    title: "Remote Sensing & Google Earth Pro",
    lessons: ["Satellite imagery basics", "Working with Google Earth Pro", "Viewing imagery in a GIS workflow", "Preparing imagery for a map"],
  },
  {
    title: "Practical Mapping Project",
    lessons: ["Prepare project data", "Build a final map", "Review your map", "Present your work"],
  },
];

const COPY = {
  en: {
    crumbCourses: "Courses",
    crumbGis: "GIS",
    batch: "Upcoming batch · starts 10 Nov 2026",
    level: "Beginner",
    title: "ArcGIS Desktop 10.8 (ArcMap) – Basic to Intermediate",
    intro:
      "Build a strong foundation in GIS and remote sensing with ArcGIS 10.8. Learn spatial data, map creation, georeferencing, projections, buffering, overlay analysis, and Google Earth Pro.",
    instructor: "Instructor",
    faculty: "SRCL GIS Team",
    lessons: "Lessons",
    duration: "Duration",
    hours: "--",
    language: "Language",
    bangla: "Bangla",
    content: "Course content",
    contentCount: "7 modules · 26 lessons · 13h total",
    expand: "Select a module to view lessons",
    module: "MODULE",
    price: "৳1,500",
    enroll: "Enquire about enrollment",
    schedule: "Batch schedule",
    dates: "10 Nov 2026 · Contact us to confirm availability",
    includes: "This course includes",
    videos: "Video lessons",
    certificate: "Certificate of completion",
    selfPaced: "Learn at your own pace",
    footer: "Ask us about the next batch, course format, and enrollment.",
    aboutTitle: "About this course",
    aboutBody: "This beginner-friendly course introduces the core ideas and practical workflows used in GIS and remote sensing with ArcGIS Desktop 10.8 (ArcMap). It moves from spatial data basics and map setup to georeferencing, common analysis tools, and preparing a finished map.",
    outcomesTitle: "What you’ll learn",
    outcomes: ["Understand common spatial data types and coordinate systems.", "Create and format maps using ArcGIS Desktop tools.", "Apply introductory geoprocessing workflows and present map results."],
  },
  bn: {
    crumbCourses: "কোর্সসমূহ",
    crumbGis: "জিআইএস",
    batch: "আসন্ন ব্যাচ · শুরু ১০ নভেম্বর ২০২৬",
    level: "প্রাথমিক",
    title: "ArcGIS Desktop 10.8 (ArcMap) – বেসিক থেকে ইন্টারমিডিয়েট",
    intro:
      "ArcGIS 10.8 ব্যবহার করে জিআইএস ও রিমোট সেন্সিংয়ে শক্ত ভিত্তি তৈরি করুন। স্থানিক ডেটা, মানচিত্র তৈরি, জিওরেফারেন্সিং, প্রজেকশন, বাফার, ওভারলে বিশ্লেষণ এবং Google Earth Pro শিখুন।",
    instructor: "প্রশিক্ষক",
    faculty: "SRCL GIS Team",
    lessons: "পাঠ",
    duration: "সময়কাল",
    hours: "--",
    language: "ভাষা",
    bangla: "বাংলা",
    content: "কোর্সের বিষয়বস্তু",
    contentCount: "৭টি মডিউল · ২৬টি পাঠ · মোট ১৩ ঘণ্টা",
    expand: "পাঠ দেখতে একটি মডিউল নির্বাচন করুন",
    module: "মডিউল",
    price: "৳১,৫০০",
    enroll: "ভর্তির বিষয়ে জানতে যোগাযোগ করুন",
    schedule: "ব্যাচের সময়সূচি",
    dates: "১০ নভেম্বর ২০২৬ · আসন নিশ্চিত করতে যোগাযোগ করুন",
    includes: "এই কোর্সে রয়েছে",
    videos: "ভিডিও পাঠ",
    certificate: "কোর্স সমাপ্তির সনদ",
    selfPaced: "নিজের সুবিধামতো শিখুন",
    footer: "পরবর্তী ব্যাচ, কোর্সের ধরন ও ভর্তি সম্পর্কে জানতে যোগাযোগ করুন।",
    aboutTitle: "এই কোর্স সম্পর্কে",
    aboutBody: "এই প্রাথমিক পর্যায়ের কোর্সে ArcGIS Desktop 10.8 (ArcMap) ব্যবহার করে জিআইএস ও রিমোট সেন্সিংয়ের মূল ধারণা এবং ব্যবহারিক কাজ শেখানো হয়। স্থানিক ডেটা ও মানচিত্র সেটআপ থেকে শুরু করে জিওরেফারেন্সিং, সাধারণ বিশ্লেষণ টুল এবং চূড়ান্ত মানচিত্র প্রস্তুত করা পর্যন্ত ধাপে ধাপে আলোচনা করা হবে।",
    outcomesTitle: "যা শিখবেন",
    outcomes: ["স্থানিক ডেটার ধরন ও কোঅর্ডিনেট সিস্টেম সম্পর্কে ধারণা পাবেন।", "ArcGIS Desktop টুল দিয়ে মানচিত্র তৈরি ও বিন্যাস করতে পারবেন।", "প্রাথমিক জিওপ্রসেসিং কাজ করে মানচিত্রের ফলাফল উপস্থাপন করতে পারবেন।"],
  },
} as const;

export default async function CoursesPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const c = COPY[lang];

  return (
    <main id="main" className="flex-1 bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-white py-20 sm:py-10">
        <Container>
          <nav aria-label={lang === "bn" ? "ব্রেডক্রাম্ব" : "Breadcrumb"} className="mb-6 flex items-center gap-2 text-sm text-slate-500">
            <Link href={`/${lang}/resources/courses`} className="hover:text-teal-700">{c.crumbCourses}</Link>
            <span aria-hidden>›</span>
            <span className="text-slate-700">{c.crumbGis}</span>
          </nav>

          <div className="relative grid gap-9 lg:grid-cols-[minmax(0,1fr)_352px] lg:items-start lg:gap-12 lg:mt-24">
            <div>
              <div className="mb-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white">
                  <CalendarDays className="size-3.5" aria-hidden />{c.batch}
                </span>
                <span className="rounded-md border border-teal-800 px-3 py-1.5 text-xs font-medium text-teal-300">{c.level}</span>
              </div>
              <h1 className="max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{c.title}</h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">{c.intro}</p>
              <dl className="mt-7 flex flex-wrap gap-x-7 gap-y-4 text-sm">
                <div className="flex items-center gap-2"><Globe className="size-4 text-teal-700" aria-hidden /><dt className="text-slate-500">{c.instructor}</dt><dd className="font-medium">{c.faculty}</dd></div>
                <div className="flex items-center gap-2"><BarChart3 className="size-4 text-teal-700" aria-hidden /><dt className="text-slate-500">{c.level}</dt></div>
                <div className="flex items-center gap-2"><BookOpen className="size-4 text-teal-700" aria-hidden /><dt className="text-slate-500">{c.lessons}</dt><dd>26</dd></div>
                <div className="flex items-center gap-2"><Clock3 className="size-4 text-teal-700" aria-hidden /><dt className="text-slate-500">{c.duration}</dt><dd>{c.hours}</dd></div>
                <div className="flex items-center gap-2"><Languages className="size-4 text-teal-700" aria-hidden /><dt className="text-slate-500">{c.language}</dt><dd>{c.bangla}</dd></div>
              </dl>
            </div>

            <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 lg:absolute lg:right-0 lg:top-8 lg:z-10 lg:w-[352px]">
              <div className="relative flex min-h-48 items-center overflow-hidden bg-[#fff7e8] px-7 py-6 text-slate-950">
                <div className="absolute -right-8 -top-20 size-52 rounded-full bg-amber-500" aria-hidden />
                <div className="absolute -bottom-20 right-20 size-36 rounded-full bg-teal-700" aria-hidden />
                <div className="relative z-10 max-w-56">
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-teal-800">SRCL · GIS COURSE</p>
                  <p className="mt-3 text-2xl font-black leading-tight">ArcGIS Desktop <span className="text-teal-800">ArcMap 10.8</span></p>
                  <p className="mt-2 text-xs font-semibold text-slate-700">Level 01 · Basic to Intermediate</p>
                </div>
                <div className="absolute right-7 top-7 grid size-12 place-items-center rounded-full border border-white/70 text-slate-900"><Award className="size-6" aria-hidden /></div>
              </div>
              <div className="p-6">
                <p className="text-3xl font-bold">{c.price}</p>
                <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("ArcGIS Desktop course enrollment")}`} className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 text-center text-sm font-semibold text-white transition-colors hover:bg-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300">
                  {c.enroll}<ArrowRight className="size-4" aria-hidden />
                </a>
                <div className="mt-5 rounded-lg border border-slate-200 p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold"><CalendarDays className="size-4 text-teal-700" aria-hidden />{c.schedule}</p>
                  <p className="mt-2 text-sm leading-5 text-slate-600">{c.dates}</p>
                </div>
                <p className="mt-5 text-sm font-semibold">{c.includes}</p>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2"><BookOpen className="size-4 text-slate-500" aria-hidden />26 lessons · 13h</li>
                  <li className="flex items-center gap-2"><Video className="size-4 text-slate-500" aria-hidden />{c.videos}</li>
                  <li className="flex items-center gap-2"><Clock3 className="size-4 text-slate-500" aria-hidden />{c.hours}</li>
                  <li className="flex items-center gap-2"><Award className="size-4 text-slate-500" aria-hidden />{c.certificate}</li>
                  <li className="flex items-center gap-2"><LockKeyhole className="size-4 text-slate-500" aria-hidden />{c.selfPaced}</li>
                </ul>
              </div>
            </aside>

          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-12">
        <Container>
          <div className="max-w-3xl">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">{c.content}</h2>
                <p className="mt-1 text-sm text-slate-500">{c.contentCount}</p>
              </div>
              <span className="hidden items-center gap-1 text-sm text-teal-700 sm:flex"><ChevronDown className="size-4" aria-hidden />{c.expand}</span>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              {MODULES.map((module, i) => (
                <details key={module.title} className="group border-b border-slate-200 last:border-b-0" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-white px-5 py-4 marker:hidden hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
                    <span className="flex min-w-0 items-start gap-4">
                      <ChevronDown className="mt-1 size-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" aria-hidden />
                      <span>
                        <span className="block text-[11px] font-medium tracking-wide text-slate-500">{c.module} {i + 1}</span>
                        <span className="mt-0.5 block text-sm font-semibold sm:text-base">{module.title}</span>
                      </span>
                    </span>
                    <span className="shrink-0 text-xs text-slate-500">{module.lessons.length} lessons</span>
                  </summary>
                  <ul className="space-y-0 bg-slate-50 px-5 py-1 sm:pl-14">
                    {module.lessons.map((lesson) => (
                      <li key={lesson} className="flex items-center gap-3 border-t border-slate-200 py-3 text-sm text-slate-700">
                        <Video className="size-4 shrink-0 text-blue-600" aria-hidden />{lesson}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
            <p className="mt-6 text-sm leading-6 text-slate-500">{c.footer}</p>
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-10 sm:py-14">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-2xl font-semibold tracking-tight">{c.aboutTitle}</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">{c.aboutBody}</p>
            <h3 className="mt-8 text-lg font-semibold">{c.outcomesTitle}</h3>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-700">
              {c.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-700" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </main>
  );
}
