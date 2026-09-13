import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ApplicationForm } from "@/components/career/ApplicationForm";
import { pageMeta } from "@/lib/seo";
import { getJobPosting, JOB_POSTINGS, JOB_DEPARTMENT_LABELS_BN, JOB_TYPE_LABELS_BN } from "@/lib/careers";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";

interface Params {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => JOB_POSTINGS.map((job) => ({ lang, slug: job.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};

  const job = getJobPosting(slug);
  if (!job) return {};

  const title = lang === "bn" ? job.titleBn : job.titleEn;
  const description = lang === "bn" ? job.jobContextBn : job.jobContextEn;

  return pageMeta({
    title,
    description,
    path: `/${lang}/career/vacancies/${job.slug}`,
  });
}

export default async function JobDetailsPage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const job = getJobPosting(slug);
  if (!job) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.jobDetails;
  const isBn = lang === "bn";

  const title = isBn ? job.titleBn : job.titleEn;
  const jobContext = isBn ? job.jobContextBn : job.jobContextEn;
  const responsibilities = isBn ? job.responsibilitiesBn : job.responsibilitiesEn;
  const qualifications = isBn ? job.requiredQualificationsBn : job.requiredQualificationsEn;
  const requiredSkills = isBn ? job.requiredSkillsBn : job.requiredSkillsEn;
  const preferredSkills = isBn ? job.preferredSkillsBn : job.preferredSkillsEn;
  const documents = isBn ? job.documentsRequiredBn : job.documentsRequiredEn;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={isBn ? JOB_DEPARTMENT_LABELS_BN[job.department] : job.department}
        title={title}
        lead={jobContext}
        crumbs={[
          { label: dict.nav.career, href: `/${lang}/career` },
          { label: dict.nav.vacancies, href: `/${lang}/career/vacancies` },
          { label: title },
        ]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="max-w-2xl space-y-10">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-6 font-body-sm sm:grid-cols-4">
                <div>
                  <dt className="text-on-surface-variant">{p.departmentLabel}</dt>
                  <dd className="mt-1 text-on-surface">
                    {isBn ? JOB_DEPARTMENT_LABELS_BN[job.department] : job.department}
                  </dd>
                </div>
                <div>
                  <dt className="text-on-surface-variant">{p.jobTypeLabel}</dt>
                  <dd className="mt-1 text-on-surface">
                    {isBn ? JOB_TYPE_LABELS_BN[job.jobType] : job.jobType}
                  </dd>
                </div>
                <div>
                  <dt className="text-on-surface-variant">{p.locationLabel}</dt>
                  <dd className="mt-1 text-on-surface">{job.location}</dd>
                </div>
                <div>
                  <dt className="text-on-surface-variant">{p.deadlineLabel}</dt>
                  <dd className="mt-1 text-on-surface">{job.deadline}</dd>
                </div>
              </dl>

              <div>
                <h2 className="font-headline-md text-on-surface">{p.responsibilitiesHeading}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body-md text-on-surface-variant">
                  {responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-headline-md text-on-surface">{p.qualificationsHeading}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body-md text-on-surface-variant">
                  {qualifications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-3 font-body-sm text-on-surface-variant">
                  {p.experienceLabel}: {job.experienceRequired}
                </p>
              </div>

              <div>
                <h2 className="font-headline-md text-on-surface">{p.requiredSkillsHeading}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body-md text-on-surface-variant">
                  {requiredSkills.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-headline-md text-on-surface">{p.preferredSkillsHeading}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body-md text-on-surface-variant">
                  {preferredSkills.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-headline-md text-on-surface">{p.documentsHeading}</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 font-body-md text-on-surface-variant">
                  {documents.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                <Link
                  href={`/${lang}/career/vacancies`}
                  className="inline-flex items-center gap-2 text-primary hover:text-primary-container transition-colors"
                >
                  <ChevronLeft className="size-4" aria-hidden />
                  <span className="font-label-caps text-sm">{p.backToVacancies}</span>
                </Link>
              </div>
            </div>

            <aside>
              <h2 className="font-headline-md text-on-surface mb-6">{p.applyHeading}</h2>
              <ApplicationForm variant="job" jobTitle={title} strings={dict.pages.applicationForm} />
            </aside>
          </div>
        </Container>
      </section>
    </main>
  );
}
