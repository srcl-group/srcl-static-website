import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import type { Service } from "@/lib/content";

interface DisciplineZigzagProps {
  eyebrow: string;
  cta: string;
  expertiseHref: string;
  services: readonly Service[];
}

/**
 * Full-bleed alternating image/text rows, adapted from the ActionAid programme
 * layout. Replaces the disciplines filmstrip: each discipline gets a full-width
 * band, image and copy swapping sides row to row. Static (RSC) markup; each row
 * fades in on scroll via Reveal.
 */
export function DisciplineZigzag({ eyebrow, cta, expertiseHref, services }: DisciplineZigzagProps) {
  const rows = services.filter((s) => s.image);
  if (rows.length === 0) return null;

  return (
    <section className="py-section">
      <div className="container-canopy">
        <SectionHeader title={eyebrow} action={{ label: cta, href: expertiseHref }} />
      </div>

      <div className="mt-14 flex flex-col">
        {rows.map((s, i) => {
          const imageRight = i % 2 === 1;
          const tint = i % 2 === 1 ? "bg-surface-container" : "bg-surface";
          // Image side is wider than the text side; column ratio flips with the
          // image so the photo stays the larger column on both alternating rows.
          const cols = imageRight ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]";
          return (
            <Reveal as="article" key={s.title}>
              <div className={`grid items-stretch ${cols}`}>
                <div
                  className={`relative min-h-[22rem] sm:min-h-[26rem] lg:min-h-[38rem] ${imageRight ? "lg:order-2" : ""}`}
                >
                  <Image
                    src={s.image!}
                    alt={s.imageAlt ?? s.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className={`flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-16 lg:py-16 ${tint} ${imageRight ? "lg:order-1" : ""}`}
                >
                  <div className="max-w-lg">
                    <span className="font-data-label text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-headline-lg text-on-surface mt-3 text-balance">{s.title}</h3>
                    <p className="font-body-lg text-on-surface-variant mt-4 text-pretty">{s.blurb}</p>
                    <a
                      href={expertiseHref}
                      className="font-label-caps mt-7 inline-flex items-center gap-2 text-primary transition-colors duration-250 hover:text-secondary"
                    >
                      {cta}
                      <ArrowRight className="size-4" aria-hidden />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
