import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

interface LeadersMessageProps {
  heading: string;
  quote: string;
  name: string;
  role: string;
  cta: string;
  aboutHref: string;
}

/** Oversized opening quotation mark, filled with the canopy gradient as a surface
 *  (never gradient text). Sits behind the pull-quote as an editorial accent. */
function QuoteMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden className={className}>
      <defs>
        <linearGradient id="md-quote-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5fa524" />
          <stop offset="60%" stopColor="#44841a" />
          <stop offset="100%" stopColor="#356814" />
        </linearGradient>
      </defs>
      <g fill="url(#md-quote-grad)">
        <path d="M2 88 V44 C2 20 20 2 46 2 V24 C32 24 26 32 26 44 H50 V88 Z" />
        <path d="M70 88 V44 C70 20 88 2 114 2 V24 C100 24 94 32 94 44 H118 V88 Z" />
      </g>
    </svg>
  );
}

/** Leadership message: editorial pull-quote (display scale) with a giant gradient
 *  quotation mark bleeding behind it; portrait offset to the right. */
export function LeadersMessage({ heading, quote, name, role, cta, aboutHref }: LeadersMessageProps) {
  return (
    <section className="overflow-hidden py-section">
      <Container>
        <Reveal>
          <p className="font-label-caps text-primary uppercase">{heading}</p>
        </Reveal>

        <div className="relative mt-8 grid gap-x-16 gap-y-12 lg:mt-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="relative order-2 lg:order-1 lg:col-span-7">
            {/* Opening quote mark, sitting behind the first line of the quote (clear of the eyebrow). */}
            <QuoteMark className="pointer-events-none absolute -left-2 -top-3 -z-10 h-16 w-24 opacity-90 sm:-top-4 sm:h-20 sm:w-28 lg:-left-6" />

            <blockquote className="font-display-md font-normal text-balance text-on-surface">
              {quote}
            </blockquote>

            <div className="mt-9 flex items-center gap-4">
              <span aria-hidden className="bg-canopy-gradient h-10 w-1 rounded-full" />
              <div>
                <p className="font-title-lg text-on-surface">{name}</p>
                <p className="font-label-caps text-on-surface-variant uppercase">{role}</p>
              </div>
            </div>

            <a
              href={aboutHref}
              className="group font-label-caps mt-8 inline-flex items-center gap-2 border border-outline px-4 py-2.5 text-on-surface uppercase transition-colors duration-250 hover:border-primary hover:text-primary"
            >
              {cta}
              <ArrowRight
                className="size-3.5 transition-transform duration-250 group-hover:translate-x-1"
                aria-hidden
              />
            </a>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-5">
            <div className="bg-canopy-gradient relative mx-auto aspect-[3/4] max-w-sm overflow-hidden rounded-xl shadow-[0_30px_60px_-30px_rgba(21,40,8,0.55)]">
              {/* Dappled "canopy light" — blurred leaf-toned orbs drifting behind the figure. */}
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <span className="md-orb md-orb-1" />
                <span className="md-orb md-orb-2" />
                <span className="md-orb md-orb-3" />
              </div>
              {/* Foliage silhouette rising from the base. */}
              <svg
                aria-hidden
                viewBox="0 0 400 140"
                preserveAspectRatio="none"
                className="md-leaves absolute inset-x-0 bottom-0 h-1/3 w-full text-forest-deep"
              >
                <path
                  d="M0,140 L0,86 Q46,52 96,72 Q150,96 206,66 Q262,38 316,70 Q360,96 400,62 L400,140 Z"
                  fill="currentColor"
                  opacity="0.32"
                />
                <path
                  d="M0,140 L0,104 Q60,80 120,98 Q186,118 250,92 Q318,66 400,98 L400,140 Z"
                  fill="currentColor"
                  opacity="0.5"
                />
              </svg>
              {/* Soft halo behind the head. */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(115% 65% at 50% 6%, rgba(204,232,168,0.5), transparent 55%)",
                }}
              />
              <Image
                src="/assets/leadership/MD-SRCL.jpg"
                alt={`${name}, ${role} of SRCL.`}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="relative object-cover object-top drop-shadow-[0_14px_28px_rgba(21,40,8,0.45)]"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
