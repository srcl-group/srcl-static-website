import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/ui/cta";
import { getProject } from "@/lib/projects";
import type { Locale } from "@/lib/i18n";

const FEATURED_PROJECTS = [
  {
    slug: "bangladesh-china-friendship-hospital-nilphamari",
    image:
      "/assets/projects/bangladesh-china-friendship-hospital-nilphamari/1.webp",
    en: {
      title: "Bangladesh–China Friendship 1,000-Bed General Hospital",
      scope: "Nilphamari · Feasibility study",
      caption: "Project site visit · Nilphamari",
      alt: "Project team during a site visit for the Bangladesh–China Friendship hospital in Nilphamari",
      summary:
        "Completed feasibility study for a modern 1,000-bed general hospital in Nilphamari, covering site suitability, healthcare demand, infrastructure, accessibility, and environmental and social conditions.",
    },
    bn: {
      title: "বাংলাদেশ–চীন মৈত্রী ১,০০০ শয্যাবিশিষ্ট জেনারেল হাসপাতাল",
      scope: "নীলফামারী · সম্ভাব্যতা সমীক্ষা",
      caption: "প্রকল্পের সাইট পরিদর্শন · নীলফামারী",
      alt: "নীলফামারীতে বাংলাদেশ–চীন মৈত্রী হাসপাতাল প্রকল্পের সাইট পরিদর্শনে প্রকল্প দল",
      summary:
        "নীলফামারীতে আধুনিক ১,০০০ শয্যাবিশিষ্ট জেনারেল হাসপাতালের সম্ভাব্যতা সমীক্ষা। এতে সাইটের উপযুক্ততা, স্বাস্থ্যসেবার চাহিদা, অবকাঠামো, প্রবেশগম্যতা এবং পরিবেশ ও সামাজিক বিষয় পর্যালোচনা করা হয়েছে।",
    },
  },
  {
    slug: "narsingdi-medical-college-hospital",
    image:
      "/assets/projects/narsingdi-medical-college-hospital/academic-building-front.webp",
    en: {
      title: "Narsingdi Medical College",
      scope: "Narsingdi · Design & feasibility",
      caption: "Academic building · Design visualization",
      alt: "Front design visualization of the Narsingdi Medical College academic building",
      summary:
        "Design and feasibility studies for Narsingdi Medical College, considering academic requirements, site conditions, accessibility, and supporting infrastructure.",
    },
    bn: {
      title: "নরসিংদী মেডিকেল কলেজ",
      scope: "নরসিংদী · নকশা ও সম্ভাব্যতা সমীক্ষা",
      caption: "একাডেমিক ভবন · নকশা চিত্র",
      alt: "নরসিংদী মেডিকেল কলেজের একাডেমিক ভবনের সম্মুখভাগের নকশা চিত্র",
      summary:
        "নরসিংদী মেডিকেল কলেজের নকশা ও সম্ভাব্যতা সমীক্ষা। এতে একাডেমিক চাহিদা, সাইটের অবস্থা, প্রবেশগম্যতা এবং অবকাঠামো বিবেচনা করা হচ্ছে।",
    },
  },
] as const;

export function RecentFlagshipProjects({ lang }: { lang: Locale }) {
  const isBn = lang === "bn";
  return (
    <section aria-labelledby="flagship-projects-heading" className="py-section">
      <Container>
        <Reveal>
          <SectionHeader
            title={
              <span id="flagship-projects-heading">
                {isBn ? "উল্লেখযোগ্য প্রকল্পসমূহ" : "Featured Projects"}
              </span>
            }
            action={{
              label: isBn ? "সকল প্রকল্প দেখুন" : "View all projects",
              href: `/${lang}/projects`,
            }}
          />
        </Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((item, index) => {
            const project = getProject(item.slug);
            if (!project) return null;
            const c = item[lang];
            return (
              <Reveal
                key={item.slug}
                as="article"
                delay={index * 0.08}
                className="flex h-full flex-col overflow-hidden rounded-lg border border-outline-variant/60 bg-surface-container-lowest"
              >
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface-container-low">
                    <Image
                      src={item.image}
                      alt={c.alt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="font-body-sm border-b border-outline-variant/40 px-6 py-3 text-on-surface-variant/70">
                    {c.caption}
                  </figcaption>
                </figure>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-label-caps text-primary">{c.scope}</p>
                    <span className="font-label-caps rounded-full bg-primary/10 px-3 py-1 text-primary">
                      {project.status === "completed"
                        ? isBn
                          ? "সম্পন্ন"
                          : "Completed"
                        : isBn
                          ? "চলমান"
                          : "Ongoing"}
                    </span>
                  </div>
                  <h3 className="font-headline-md mt-4 text-balance text-on-surface">
                    {c.title}
                  </h3>
                  <p className="font-body-lg mt-4 flex-1 text-pretty text-on-surface-variant">
                    {c.summary}
                  </p>
                  <Cta
                    href={`/${lang}/projects/${item.slug}`}
                    variant="secondary"
                    className="mt-7 self-start"
                  >
                    {isBn ? "প্রকল্প সম্পর্কে জানুন" : "Explore the project"}
                    <ArrowRight className="size-4" aria-hidden />
                  </Cta>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
