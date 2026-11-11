import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  Check,
  Download,
  Layers3,
  GraduationCap,
  MapPinned,
  Video,
} from "lucide-react";
import styles from "./courses.module.css";
import {
  MODULES,
  TRAINING_EMAIL,
  REGISTRATION_URL,
  FACILITATORS,
  GIS_TRAINING_COPY,
  GIS_TRAINING_STARTS_AT,
} from "@/lib/courses/gis-training";
import { CourseCountdown } from "./CourseCountdown";
import { FacilitatorPortrait } from "./FacilitatorPortrait";
import { PreviousTrainingGallery } from "./PreviousTrainingGallery";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/lib/i18n";

export function GisTrainingCourse({ lang }: { lang: Locale }) {
  const c = GIS_TRAINING_COPY[lang];

  return (
    <main id="main" className={`${styles.page} flex-1 bg-white text-slate-900`}>
      <Container className="mt-6 pb-16 pt-9 sm:mt-0 sm:pb-24 sm:pt-12">
        <nav
          aria-label={lang === "bn" ? "ব্রেডক্রাম্ব" : "Breadcrumb"}
          className="mb-14 flex min-w-0 items-center gap-2 text-xs font-medium text-slate-500 sm:mb-16 lg:mb-20"
        >
          <Link
            href={`/${lang}/resources`}
            className="shrink-0 transition-colors hover:text-primary"
          >
            {lang === "bn" ? "রিসোর্স" : "Resources"}
          </Link>
          <span aria-hidden>/</span>
          <Link
            href={`/${lang}/resources/courses`}
            className="shrink-0 text-secondary hover:underline"
          >
            {c.crumbCourses}
          </Link>
          <span aria-hidden>/</span>
          <span aria-current="page" className="truncate">
            {c.title}
          </span>
        </nav>

        <div className="grid items-start gap-x-10 gap-y-10 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-x-16">
          <section
            className="relative isolate min-w-0 overflow-hidden rounded-[22px] border border-primary/10 bg-[#f2faf2] px-6 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:col-start-1 lg:row-start-1"
            aria-labelledby="course-title"
          >
            <Image
              src="/assets/courses/gis-background-template.webp"
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 65vw"
              preload
              className="-z-20 object-cover object-bottom"
              aria-hidden
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-linear-to-b from-white/60 via-white/40 to-transparent"
            />
            <p className="mb-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-secondary">
              <span className="h-px w-7 bg-primary" aria-hidden />
              PTI ·{" "}
              {lang === "bn" ? "পেশাগত প্রশিক্ষণ" : "Professional Training"}
            </p>
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-secondary">
                <span
                  className="size-1.5 rounded-full bg-primary"
                  aria-hidden
                />
                {c.batch}
              </span>
              <span className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600">
                {c.level}
              </span>
            </div>
            <h1
              id="course-title"
              className="max-w-3xl text-balance text-4xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-5xl xl:text-[3.25rem]"
            >
              {lang === "bn" ? (
                <>
                  জিআইএস ও<br />
                  <span className="text-secondary">রিমোট সেন্সিং</span>{" "}
                  প্রশিক্ষণ
                </>
              ) : (
                <>
                  GIS & Remote
                  <br />
                  <span className="text-secondary">Sensing Training.</span>
                </>
              )}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              {c.intro}
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm text-slate-600">
              <GraduationCap
                className="size-5 shrink-0 text-primary"
                aria-hidden
              />
              <span>
                {c.instructor}{" "}
                <strong className="font-semibold text-slate-900">
                  {c.faculty}
                </strong>
              </span>
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-3 rounded-[14px] border border-white/80 bg-white/85 p-4 shadow-sm sm:gap-6 sm:p-5">
              {[
                {
                  icon: Layers3,
                  label: lang === "bn" ? "মডিউল" : "Modules",
                  value:
                    lang === "bn"
                      ? "৫টি ব্যবহারিক মডিউল"
                      : "5 practical modules",
                },
                {
                  icon: Clock3,
                  label: c.duration,
                  value: lang === "bn" ? "১০ ঘণ্টা" : "10 hours",
                },
                {
                  icon: Video,
                  label: lang === "bn" ? "ক্লাসের ধরন" : "Learning format",
                  value: lang === "bn" ? "সরাসরি · Zoom" : "Live · Zoom",
                },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <dt className="mb-2 flex items-center gap-1.5 text-[11px] text-slate-500 sm:text-xs">
                    <Icon
                      className="size-3.5 shrink-0 text-primary"
                      aria-hidden
                    />
                    {label}
                  </dt>
                  <dd className="text-xs font-semibold leading-5 sm:text-sm">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <aside
            aria-label={
              lang === "bn" ? "কোর্সে নিবন্ধন" : "Course registration"
            }
            className="lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_16px_48px_-16px_rgba(32,58,20,0.18)] lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
              <div className="relative isolate min-h-44 overflow-hidden bg-[#f2f6e9] px-6 py-7">
                <Image
                  src="/assets/courses/gis-city-banner.webp"
                  alt=""
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 360px"
                  className="-z-20 object-cover"
                  aria-hidden
                />
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-linear-to-r from-[#f2f6e9] via-[#f2f6e9]/75 to-transparent"
                />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">
                  PTI · {lang === "bn" ? "জিআইএস প্রশিক্ষণ" : "GIS Training"}
                </p>
                <p className="mt-5 max-w-48 text-2xl font-bold leading-tight tracking-tight text-[#203b17]">
                  GIS & Remote
                  <br />
                  Sensing
                </p>
                <p className="mt-2 text-xs font-medium text-secondary">
                  ArcGIS (ArcMap)
                </p>
                <span className="absolute bottom-5 right-5 rounded-full border border-primary/20 bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-secondary">
                  2026 / ONLINE
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-3xl font-bold tracking-tight">{c.price}</p>
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-800">
                    {lang === "bn" ? "আর্লি বার্ড" : "Early bird"}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  {lang === "bn"
                    ? "শিক্ষার্থীদের আর্লি বার্ড ফি · ১৮ নভেম্বর পর্যন্ত"
                    : "Student early bird fee · until 18 November"}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-secondary">
                  <a href="#fees" className="underline underline-offset-4">
                    {lang === "bn" ? "সব ফি দেখুন" : "View all fees"}
                  </a>
                  <a href="#payment" className="underline underline-offset-4">
                    {lang === "bn" ? "বিকাশে পেমেন্ট" : "bKash payment"}
                  </a>
                </div>
                <div className="mt-5">
                  <CourseCountdown
                    startsAt={GIS_TRAINING_STARTS_AT}
                    lang={lang}
                  />
                </div>
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 flex min-h-12 items-center justify-center gap-3 rounded-[10px] bg-primary px-4 text-center text-sm font-semibold text-white transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  {c.enroll}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                    aria-hidden
                  />
                </a>
                <a
                  href="/assets/courses/gis-training-module-2026-11-10.pdf"
                  download
                  className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-slate-200 bg-white px-4 text-center text-sm font-semibold text-secondary transition-colors hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <Download className="size-4 shrink-0" aria-hidden />
                  {lang === "bn"
                    ? "কোর্সের বিস্তারিত ডাউনলোড করুন"
                    : "Download course details"}
                  <span className="text-[10px] font-normal text-slate-500">
                    PDF
                  </span>
                </a>
                <div className="mt-5 flex items-center gap-3 rounded-[14px] border border-dashed border-slate-300 bg-slate-50/70 p-3 sm:gap-4">
                  <a
                    href={REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-[8px] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Image
                      src="/assets/courses/gis-registration-qr.svg"
                      width={112}
                      height={112}
                      alt={
                        lang === "bn"
                          ? "জিআইএস প্রশিক্ষণের নিবন্ধন ফরম খুলতে কিউআর কোড স্ক্যান করুন"
                          : "Scan this QR code to open the GIS training registration form"
                      }
                      className="size-24 sm:size-28"
                    />
                  </a>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">
                      {lang === "bn"
                        ? "স্ক্যান করে নিবন্ধন করুন"
                        : "Scan to register"}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      {lang === "bn"
                        ? "ফোনের ক্যামেরা দিয়ে নিবন্ধন ফরম খুলুন।"
                        : "Open your phone camera to access the registration form."}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex items-start gap-3 border-b border-slate-200 pb-5">
                  <CalendarDays
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm font-semibold">{c.schedule}</p>
                    <p className="mt-1.5 text-xs leading-5 text-slate-600">
                      {c.dates}
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-xs font-semibold text-slate-900">
                  {c.includes}
                </p>
                <ul className="mt-3 space-y-2.5 text-xs leading-5 text-slate-600">
                  {[
                    lang === "bn"
                      ? "৫টি সরাসরি অনলাইন সেশন"
                      : "5 instructor-led online sessions",
                    lang === "bn"
                      ? "ব্যবহারিক অনুশীলন ও চূড়ান্ত প্রকল্প"
                      : "Practical exercises and a final project",
                    lang === "bn"
                      ? "প্রশিক্ষকের মূল্যায়ন ও পরামর্শ"
                      : "Assessment and facilitator feedback",
                    lang === "bn"
                      ? "PTI–SRCL থেকে কোর্স সমাপ্তির সনদ"
                      : "Certificate of Completion from PTI–SRCL",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 size-3.5 shrink-0 text-primary"
                        aria-hidden
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-4 text-center text-[11px] leading-5 text-slate-500">
              {lang === "bn"
                ? "Professionals Training Institute · SRCL-এর প্রশিক্ষণ শাখা"
                : "Professionals Training Institute · A training wing of SRCL"}
            </p>
          </aside>

          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <nav
              aria-label={
                lang === "bn" ? "কোর্সের বিভাগসমূহ" : "Course sections"
              }
              className="mb-10 flex flex-wrap gap-2 rounded-[14px] border border-slate-200 bg-slate-50/70 p-2 text-xs font-semibold sm:text-sm"
            >
              {[
                ["curriculum", c.content],
                ["about", c.aboutTitle],
                [
                  "previous-training",
                  lang === "bn" ? "পূর্ববর্তী প্রশিক্ষণ" : "Previous sessions",
                ],
                ["facilitators", lang === "bn" ? "প্রশিক্ষক" : "Facilitators"],
                ["schedule", lang === "bn" ? "সময়সূচি" : "Schedule"],
                ["fees", lang === "bn" ? "ফি" : "Fees"],
                ["payment", lang === "bn" ? "পেমেন্ট" : "Payment"],
                ["registration", lang === "bn" ? "নিবন্ধন" : "Registration"],
              ].map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="rounded-[8px] px-3 py-2.5 text-slate-600 transition-colors hover:bg-white hover:text-secondary focus-visible:bg-white focus-visible:text-secondary"
                >
                  {label}
                </a>
              ))}
            </nav>
            <section
              id="curriculum"
              className="scroll-mt-32"
              aria-labelledby="curriculum-title"
            >
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                01 /{" "}
                {lang === "bn" ? "প্রশিক্ষণের রূপরেখা" : "The learning path"}
              </p>
              <h2
                id="curriculum-title"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {c.content}
              </h2>
              <p className="mt-3 text-sm text-slate-500">{c.contentCount}</p>
              <div className="mt-7 space-y-3">
                {MODULES.map((module, i) => (
                  <details
                    key={module.title}
                    className="group overflow-hidden rounded-[14px] border border-slate-200 bg-white transition-colors open:border-primary/30"
                    open={i === 0}
                  >
                    <summary className="flex cursor-pointer list-none items-start gap-4 p-5 marker:hidden transition-colors hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[9px] bg-slate-100 text-sm font-semibold text-slate-500 group-open:bg-primary/10 group-open:text-secondary">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-6 text-slate-900">
                          {module.title}
                        </span>
                        <span className="mt-1 flex flex-wrap gap-x-3 text-[11px] leading-5 text-slate-500">
                          <span>{module.date}</span>
                          <span>
                            {lang === "bn"
                              ? "২ ঘণ্টা · সরাসরি"
                              : "2 hours · Live session"}
                          </span>
                        </span>
                      </span>
                      <ChevronDown
                        className="mt-3 size-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                        aria-hidden
                      />
                    </summary>
                    <div className="border-t border-slate-100 px-5 pb-5 sm:pl-[76px]">
                      <ul className="divide-y divide-slate-100">
                        {module.lessons.map((lesson) => (
                          <li
                            key={lesson}
                            className="flex items-start gap-3 py-3 text-sm leading-6 text-slate-600"
                          >
                            <Check
                              className="mt-1 size-3.5 shrink-0 text-primary"
                              aria-hidden
                            />
                            {lesson}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 rounded-[10px] bg-primary/5 p-4 text-xs leading-6 text-slate-600">
                        <strong className="mb-1 flex items-center gap-2 text-secondary">
                          <MapPinned className="size-4" aria-hidden />
                          {lang === "bn"
                            ? "ব্যবহারিক অনুশীলন"
                            : "Put it into practice"}
                        </strong>
                        {module.practical}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
              <p className="mt-5 text-xs leading-6 text-slate-500">
                {c.footer}
              </p>
            </section>

            <section
              id="about"
              className="mt-12 scroll-mt-32 border-t border-slate-200 pt-10 sm:mt-16 sm:pt-12"
            >
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                02 /{" "}
                {lang === "bn"
                  ? "কোর্স সম্পর্কে জানুন"
                  : "Built for practical skills"}
              </p>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {c.aboutTitle}
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                {c.aboutBody}
              </p>
              <h3 className="mt-8 text-lg font-semibold">{c.outcomesTitle}</h3>
              <ul className="mt-5 grid gap-4 text-sm leading-6 text-slate-700 sm:grid-cols-2">
                {c.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3">
                    <Check
                      className="mt-1 size-4 shrink-0 text-primary"
                      aria-hidden
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 text-lg font-semibold">
                {lang === "bn" ? "কারা অংশ নিতে পারবেন" : "Who should attend?"}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {lang === "bn"
                  ? "জিআইএস ও রিমোট সেন্সিংয়ে আগ্রহী স্নাতক ও স্নাতকোত্তর শিক্ষার্থী, সদ্য স্নাতক, গবেষক এবং পরিবেশবিজ্ঞান, ভূগোল, নগর ও অঞ্চল পরিকল্পনা, প্রকৌশল ও উন্নয়ন খাতে কর্মরত পেশাজীবীদের জন্য এই প্রশিক্ষণ।"
                  : "Undergraduate and postgraduate students, recent graduates, researchers, and early-career professionals in environmental science, geography, urban and regional planning, engineering, and development are welcome. The programme also suits anyone seeking foundational GIS knowledge and practical mapping experience."}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                <strong>
                  {lang === "bn" ? "পূর্বপ্রস্তুতি: " : "Prerequisites: "}
                </strong>
                {lang === "bn"
                  ? "কম্পিউটার ব্যবহারের প্রাথমিক দক্ষতা থাকা ভালো। জিআইএসে পূর্ব পেশাগত অভিজ্ঞতা প্রয়োজন নেই।"
                  : "Basic computer literacy is recommended. Prior professional GIS experience is not required."}
              </p>

              <h3 className="mt-8 text-lg font-semibold">
                {lang === "bn" ? "আয়োজক সম্পর্কে" : "About the organizers"}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {lang === "bn"
                  ? "২০১৫ সালে প্রতিষ্ঠিত SRCL বাংলাদেশে গবেষণা, পরামর্শ, পরিবেশ ও সামাজিক মূল্যায়ন, অবকাঠামো পরিকল্পনা, জিআইএস, রিমোট সেন্সিং এবং ভূস্থানিক জরিপে কাজ করে। এর প্রশিক্ষণ শাখা PTI শিক্ষার্থী ও পেশাজীবীদের জন্য শিল্পখাতের চাহিদাভিত্তিক ব্যবহারিক প্রশিক্ষণ পরিচালনা করে, যেখানে SRCL-এর প্রকল্প অভিজ্ঞতার আলোকে কারিগরি ও বিশ্লেষণী দক্ষতা গড়ে তোলা হয়।"
                  : "Established in 2015, SRCL provides multidisciplinary research, consultancy, environmental and social assessments, infrastructure planning, GIS, remote sensing, and geospatial survey services in Bangladesh. Its training wing, PTI, connects academic knowledge with industry requirements through practical, application-oriented training that draws on SRCL’s technical expertise and project experience."}
              </p>
            </section>
            <section
              id="previous-training"
              aria-labelledby="previous-training-title"
              className="mt-12 scroll-mt-32 border-t border-slate-200 pt-10 sm:mt-16 sm:pt-12"
            >
              <h2
                id="previous-training-title"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {lang === "bn"
                  ? "পূর্ববর্তী প্রশিক্ষণ সেশন"
                  : "Previous Training Sessions"}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                {lang === "bn"
                  ? "প্রশিক্ষকের দিকনির্দেশনা ও ব্যবহারিক অনুশীলনে জিআইএস শেখার কিছু মুহূর্ত।"
                  : "A look at hands-on GIS learning through practical exercises and instructor-led demonstrations."}
              </p>
              <PreviousTrainingGallery lang={lang} />
            </section>
            <div className={styles.details}>
              <div id="facilitators" className="scroll-mt-32">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {lang === "bn" ? "প্রশিক্ষকবৃন্দ" : "Training facilitators"}
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {FACILITATORS.map((facilitator) => (
                    <article
                      key={facilitator.name}
                      className="relative flex flex-col overflow-hidden rounded-[20px] border border-primary/15 bg-linear-to-b from-[#f7faf4] to-white p-6 transition-[border-color,box-shadow] hover:border-primary/30 hover:shadow-[0_12px_32px_-20px_rgba(32,58,20,0.3)]"
                    >
                      {facilitator.image ? (
                        <FacilitatorPortrait
                          src={facilitator.image}
                          name={facilitator.name}
                          lang={lang}
                        />
                      ) : (
                        <span
                          aria-hidden
                          className="mb-5 grid size-24 place-items-center rounded-full bg-primary/10 text-xl font-bold text-secondary"
                        >
                          {facilitator.name
                            .split(" ")
                            .map((word) => word[0])
                            .join("")}
                        </span>
                      )}
                      <h3 className="text-lg font-semibold leading-6 tracking-tight">
                        {facilitator.name}
                      </h3>
                      <p className="mt-2 text-xs leading-5 text-slate-500 sm:min-h-10">
                        {facilitator.qualification}
                      </p>
                      {facilitator.role && (
                        <p className="mt-3 self-start rounded-[8px] border border-primary/10 bg-primary/5 px-3 py-1.5 text-xs font-semibold leading-5 text-secondary">
                          {facilitator.role}
                        </p>
                      )}
                      <p className="mt-5 border-t border-primary/10 pt-4 text-sm leading-7 text-slate-600">
                        {facilitator.experience}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div id="schedule" className="scroll-mt-32">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {lang === "bn" ? "প্রশিক্ষণের সময়সূচি" : "Training schedule"}
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {lang === "bn"
                    ? "২৮ নভেম্বর থেকে ২৬ ডিসেম্বর ২০২৬ পর্যন্ত টানা পাঁচ শনিবার Zoom-এ অনলাইন ক্লাস হবে। প্রতিটি ক্লাস বাংলাদেশ সময় বিকাল ৪টা থেকে ৬টা; মোট ৫টি সেশনে ১০ ঘণ্টা প্রশিক্ষণ। প্রতিটি সেশনের আগে নিবন্ধিত অংশগ্রহণকারীদের Zoom লিংক ও যোগদানের তথ্য পাঠানো হবে।"
                    : "Five consecutive Saturday sessions run online via Zoom from 28 November to 26 December 2026. Classes meet from 4:00 PM to 6:00 PM Bangladesh Standard Time, for 10 training hours in total. Registered participants will receive Zoom links and access details before each session."}
                </p>
              </div>

              <div id="fees" className="scroll-mt-32">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {lang === "bn" ? "নিবন্ধন ফি" : "Registration fees"}
                </h2>
                <div className="mt-5 overflow-x-auto rounded-[16px] border border-slate-200">
                  <table className="w-full min-w-[380px] text-left text-sm">
                    <caption className="sr-only">
                      {lang === "bn"
                        ? "অংশগ্রহণকারীর ধরন অনুযায়ী নিবন্ধন ফি, বাংলাদেশি টাকায়"
                        : "Registration fees by participant category in Bangladeshi taka"}
                    </caption>
                    <thead className="bg-slate-50">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {lang === "bn"
                            ? "অংশগ্রহণকারী"
                            : "Participant category"}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {lang === "bn" ? "নিয়মিত ফি" : "Regular fee"}
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 font-semibold text-secondary"
                        >
                          {lang === "bn" ? "আর্লি বার্ড ফি" : "Early bird fee"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <th scope="row" className="px-4 py-4 font-medium">
                          {lang === "bn" ? "শিক্ষার্থী" : "Students"}
                        </th>
                        <td className="px-4 py-4">৳700</td>
                        <td className="px-4 py-4 font-semibold text-secondary">
                          ৳500
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" className="px-4 py-4 font-medium">
                          {lang === "bn"
                            ? "কর্মজীবনের প্রাথমিক পর্যায়ের পেশাজীবী"
                            : "Early-career professionals"}
                        </th>
                        <td className="px-4 py-4">৳1,500</td>
                        <td className="px-4 py-4 font-semibold text-secondary">
                          ৳1,000
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {lang === "bn"
                    ? "আর্লি বার্ড ফি পেতে ১৮ নভেম্বর ২০২৬-এর মধ্যে নিবন্ধন ও পেমেন্ট সম্পন্ন করতে হবে। ১৯–২২ নভেম্বর নিয়মিত ফি প্রযোজ্য হবে। তথ্য ও পেমেন্ট যাচাইয়ের পর নিবন্ধন নিশ্চিত করা হবে।"
                    : "Complete registration and payment by 18 November 2026 to qualify for the early bird fee. Regular fees apply from 19–22 November. Registration is confirmed after your details and payment are verified."}
                </p>
              </div>

              <section
                id="payment"
                className="scroll-mt-32 rounded-[18px] border border-pink-200 bg-pink-50/70 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold">
                    {lang === "bn" ? "পেমেন্ট পদ্ধতি" : "Payment method"}
                  </h2>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-pink-700 ring-1 ring-pink-200">
                    bKash · Send Money
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {lang === "bn"
                    ? "এই কোর্সের পেমেন্টের জন্য শুধু বিকাশ Send Money গ্রহণ করা হয়।"
                    : "bKash Send Money is the only supported payment method for this course."}
                </p>
                <dl className="mt-5 space-y-3 rounded-[14px] border border-pink-200 bg-white p-4 text-sm">
                  {[
                    [
                      lang === "bn" ? "বিকাশ নম্বর" : "bKash number",
                      "+8801621544425",
                    ],
                    [
                      lang === "bn" ? "অ্যাকাউন্টের ধরন" : "Account type",
                      lang === "bn" ? "পার্সোনাল" : "Personal",
                    ],
                    [
                      lang === "bn" ? "পেমেন্ট রেফারেন্স" : "Payment reference",
                      lang === "bn"
                        ? "অংশগ্রহণকারীর পূর্ণ নাম"
                        : "Participant’s full name",
                    ],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex flex-wrap justify-between gap-x-4 gap-y-1"
                    >
                      <dt className="text-slate-500">{label}</dt>
                      <dd className="font-semibold text-slate-900">{value}</dd>
                    </div>
                  ))}
                </dl>
                <ol className="mt-5 space-y-4">
                  {(lang === "bn"
                    ? [
                        "বিকাশ অ্যাপের Send Money অপশন থেকে +8801621544425 পার্সোনাল নম্বরটি লিখুন।",
                        "আপনার অংশগ্রহণকারীর ধরন ও নিবন্ধনের তারিখ অনুযায়ী প্রযোজ্য ফি লিখুন।",
                        "রেফারেন্স দেওয়ার সুযোগ থাকলে আপনার পূর্ণ নাম লিখুন।",
                        "পেমেন্ট সম্পন্ন করে ট্রানজ্যাকশন আইডি (TrxID) সংরক্ষণ করুন এবং নিবন্ধন ফরমে জমা দিন।",
                      ]
                    : [
                        "Open bKash, select Send Money, and enter the Personal number +8801621544425.",
                        "Enter the applicable fee for your participant category and registration date.",
                        "Enter your full name in the reference field, where supported.",
                        "Complete payment, save your transaction ID (TrxID), and submit it in the registration form.",
                      ]
                  ).map((step, index) => (
                    <li
                      key={step}
                      className="flex gap-3 text-sm leading-6 text-slate-700"
                    >
                      <span
                        className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-pink-700 ring-1 ring-pink-200"
                        aria-hidden
                      >
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
                <p className="mt-5 text-xs leading-6 text-slate-600">
                  {lang === "bn"
                    ? "নিবন্ধন ফরম জমা দেওয়ার আগে পেমেন্ট সম্পন্ন করুন। আয়োজক দল পেমেন্টের তথ্য যাচাইয়ের পর নিবন্ধন নিশ্চিত করবে।"
                    : "Complete payment before submitting the registration form. The organizing team will confirm registration after verifying your payment information."}
                </p>
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pink-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-700"
                >
                  {lang === "bn"
                    ? "পেমেন্টের তথ্য ও নিবন্ধন ফরম"
                    : "Payment details & registration form"}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </section>

              <div className="scroll-mt-32">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {lang === "bn" ? "গুরুত্বপূর্ণ তারিখ" : "Important dates"}
                </h2>
                <dl className="mt-5 divide-y divide-slate-200 text-sm">
                  {[
                    [
                      lang === "bn"
                        ? "আর্লি বার্ড নিবন্ধনের শেষ তারিখ"
                        : "Early bird registration deadline",
                      lang === "bn"
                        ? "১৮ নভেম্বর ২০২৬, বুধবার"
                        : "Wednesday, 18 November 2026",
                    ],
                    [
                      lang === "bn"
                        ? "নিবন্ধনের শেষ তারিখ"
                        : "Final registration deadline",
                      lang === "bn"
                        ? "২২ নভেম্বর ২০২৬, রবিবার"
                        : "Sunday, 22 November 2026",
                    ],
                    [
                      lang === "bn"
                        ? "প্রশিক্ষণ শুরু"
                        : "Training commencement",
                      lang === "bn"
                        ? "২৮ নভেম্বর ২০২৬, শনিবার"
                        : "Saturday, 28 November 2026",
                    ],
                    [
                      lang === "bn"
                        ? "চূড়ান্ত মূল্যায়ন ও কোর্স সমাপ্তি"
                        : "Final assessment and course completion",
                      lang === "bn"
                        ? "২৬ ডিসেম্বর ২০২৬, শনিবার"
                        : "Saturday, 26 December 2026",
                    ],
                  ].map(([label, date]) => (
                    <div
                      key={label}
                      className="flex flex-wrap justify-between gap-2 py-4"
                    >
                      <dt className="font-medium">{label}</dt>
                      <dd className="text-slate-600">{date}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div id="registration" className="scroll-mt-32">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {lang === "bn" ? "নিবন্ধন প্রক্রিয়া" : "How to register"}
                </h2>
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-secondary underline underline-offset-4"
                >
                  {lang === "bn"
                    ? "নিবন্ধন ফরম খুলুন"
                    : "Open the registration form"}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
                <ol className="mt-6 list-decimal space-y-4 pl-5 text-sm leading-7 text-slate-600 marker:font-semibold marker:text-primary">
                  {(lang === "bn"
                    ? [
                        "উপরের লিংক বা কিউআর কোড ব্যবহার করে অফিশিয়াল নিবন্ধন ফরম খুলুন।",
                        "অংশগ্রহণকারীর ধরনসহ ব্যক্তিগত, শিক্ষাগত ও পেশাগত তথ্য দিয়ে ফরম পূরণ করুন।",
                        "অফিশিয়াল নির্দেশনা অনুসারে প্রযোজ্য নিবন্ধন ফি পরিশোধ করুন।",
                        "পেমেন্টের তথ্য বা ট্রানজ্যাকশন রেফারেন্সসহ নিবন্ধন জমা দিন।",
                        "আয়োজক দল তথ্য যাচাই করার পর নিবন্ধনের নিশ্চিতকরণ পাঠাবে।",
                      ]
                    : [
                        "Open the official registration form using the link above or the QR code.",
                        "Complete the form with your personal, educational, and professional details and participant category.",
                        "Pay the applicable fee according to the official payment instructions.",
                        "Submit your registration with the required payment information or transaction reference.",
                        "The organizing team will verify your details and send registration confirmation.",
                      ]
                  ).map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="rounded-[18px] border border-primary/15 bg-primary/5 p-6 sm:p-8">
                <h2 className="text-xl font-semibold">
                  {lang === "bn"
                    ? "তথ্য ও যোগাযোগ"
                    : "Further information & contact"}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {lang === "bn"
                    ? "নিবন্ধন সহায়তা ও পেমেন্ট নির্দেশনার জন্য SRCL-এর সঙ্গে যোগাযোগ করুন।"
                    : "Contact SRCL for registration assistance and payment guidance."}
                </p>
                <p className="mt-3 break-all text-sm">
                  <a
                    href={`mailto:${TRAINING_EMAIL}`}
                    className="text-secondary underline underline-offset-4"
                  >
                    {TRAINING_EMAIL}
                  </a>
                </p>
                <p className="mt-3 text-sm">
                  <a
                    href="tel:+8801621544425"
                    className="text-secondary underline underline-offset-4"
                  >
                    01621544425
                  </a>
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Al-Amin Millennium Tower, Suite #A11, 75–76 Kakrail,
                  Dhaka-1217, Bangladesh.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
