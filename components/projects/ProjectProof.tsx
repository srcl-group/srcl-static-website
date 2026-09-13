import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/ui/cta";
import { coverImage, getProject, type Project } from "@/lib/projects";

interface ProjectProofProps {
  eyebrow: string;
  headline: string;
  lead: string;
  cta: string;
  clientLabel: string;
  lang: string;
}

/**
 * Three real, named engagements pulled straight from the project register.
 * Marquee clients (UNDP, RHD, LGED + IFAD) lead each card so "is this real or
 * just marketing?" is answered with concrete, verifiable work, not adjectives.
 */
const PROOF_SLUGS = [
  "hathazari-600-bed-general-hospital",
  "rajshahi-central-jail-reconstruction",
  "supreme-court-record-building",
] as const;

export function ProjectProof({
  eyebrow,
  headline,
  lead,
  cta,
  clientLabel,
  lang,
}: ProjectProofProps) {
  const projects = PROOF_SLUGS.map(getProject).filter(Boolean) as Project[];

  return (
    <section className="bg-surface-container-low py-section">
      <Container>
        <Reveal>
          <p className="font-label-caps text-primary uppercase">{eyebrow}</p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-headline-lg text-on-surface max-w-xl text-balance">{headline}</h2>
              <p className="font-body-lg text-on-surface-variant mt-5 max-w-2xl text-pretty">
                {lead}
              </p>
            </div>
            <Cta href={`/${lang}/projects`} variant="secondary" className="shrink-0">
              {cta}
              <ArrowRight className="size-4" aria-hidden />
            </Cta>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08} className="flex">
              <a
                href={`/${lang}/projects/${project.slug}`}
                className="group flex flex-1 flex-col overflow-hidden rounded-xl border border-outline-variant/60 bg-surface shadow-[0_18px_40px_-30px_rgba(28,42,30,0.45)] transition-shadow duration-300 hover:shadow-[0_24px_50px_-26px_rgba(28,42,30,0.5)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {(() => {
                    const cover = coverImage(project);
                    return cover ? (
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-[center_25%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex size-full items-end bg-canopy-gradient p-4">
                        <span className="font-label-caps text-on-primary/90">{project.client}</span>
                      </div>
                    );
                  })()}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-label-caps text-primary text-[11px]">{clientLabel}</p>
                  <h3 className="font-title-lg text-on-surface mt-1.5 text-balance">
                    {project.client}
                  </h3>
                  <p className="font-body-md text-on-surface-variant mt-3 line-clamp-3 flex-1 text-pretty">
                    {project.summary}
                  </p>
                  <span className="arrow-btn mt-6 self-start group-hover:border-primary group-hover:text-primary">
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
