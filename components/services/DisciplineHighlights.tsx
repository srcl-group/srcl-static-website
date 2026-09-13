"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EASE_OUT } from "@/lib/motion";
import type { Service } from "@/lib/content";

interface DisciplineHighlightsProps {
  eyebrow: string;
  cta: string;
  prevLabel: string;
  nextLabel: string;
  expertiseHref: string;
  services: readonly Service[];
}

/** Percentage of the track width each slide occupies. < 100 leaves the
 *  next slide peeking in at the right edge (filmstrip look). */
const SLIDE_BASIS = 66;

/**
 * Highlights carousel: a horizontal filmstrip on the right whose track slides
 * on the x-axis, leaving the next slide(s) peeking at the edge. The left column
 * cross-fades the active discipline's heading + blurb to stay in sync.
 * Manual prev/next navigation; no autoplay.
 */
export function DisciplineHighlights({
  eyebrow,
  cta,
  prevLabel,
  nextLabel,
  expertiseHref,
  services,
}: DisciplineHighlightsProps) {
  const reduce = useReducedMotion();
  const slides = services.filter((s) => s.image);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = slides[index];
  if (!current) return null;

  const lastIndex = slides.length - 1;
  const atStart = index === 0;
  const atEnd = index === lastIndex;

  const select = (next: number) => {
    const clamped = Math.min(Math.max(next, 0), lastIndex);
    setDirection(clamped >= index ? 1 : -1);
    setIndex(clamped);
  };

  const textVariants = {
    enter: (dir: number) => (reduce ? { opacity: 1 } : { opacity: 0, y: dir * 18 }),
    center: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
    exit: (dir: number) =>
      reduce ? { opacity: 0 } : { opacity: 0, y: dir * -18, transition: { duration: 0.3, ease: EASE_OUT } },
  };

  return (
    <section className="py-section border-y border-outline-variant/60">
      <Container>
        <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
          {/* Left: eyebrow + swapping heading/description */}
          <div className="lg:col-span-4">
            <p className="font-label-caps text-on-surface-variant uppercase">{eyebrow}</p>
            <div className="relative mt-4 min-h-[12rem]">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={current.title}
                  custom={direction}
                  variants={textVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <h2 className="font-headline-lg text-secondary text-balance">{current.title}</h2>
                  <p className="font-body-md text-on-surface-variant mt-4 text-pretty">
                    {current.blurb}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <a
              href={expertiseHref}
              className="font-label-caps mt-6 inline-flex items-center gap-2 border border-outline px-4 py-2.5 text-on-surface transition-colors duration-250 hover:border-primary hover:text-primary"
            >
              {cta}
              <ArrowRight className="size-3.5" aria-hidden />
            </a>
          </div>

          {/* Right: horizontal peek filmstrip */}
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden">
              <motion.div
                className="flex"
                animate={{ x: `-${index * SLIDE_BASIS}%` }}
                transition={reduce ? { duration: 0 } : { duration: 0.6, ease: EASE_OUT }}
              >
                {slides.map((s, i) => (
                  <div
                    key={s.title}
                    style={{ flex: `0 0 ${SLIDE_BASIS}%` }}
                    className="pr-4"
                    aria-hidden={i === index ? undefined : true}
                  >
                    <button
                      type="button"
                      onClick={() => select(i)}
                      aria-label={s.title}
                      aria-current={i === index}
                      className="group relative block aspect-[16/9] w-full overflow-hidden bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <Image
                        src={s.image!}
                        alt={s.imageAlt ?? s.title}
                        fill
                        sizes="(max-width: 1024px) 85vw, 45vw"
                        className={`object-cover transition-[transform,opacity] duration-500 group-hover:scale-[1.03] ${
                          i === index ? "opacity-100" : "opacity-70 group-hover:opacity-100"
                        }`}
                      />
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4 pt-10">
                        <span className="font-title-lg text-white">{s.title}</span>
                      </span>
                    </button>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="mt-5 flex items-center justify-end">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => select(index - 1)}
                  aria-label={prevLabel}
                  disabled={atStart}
                  className="arrow-btn disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => select(index + 1)}
                  aria-label={nextLabel}
                  disabled={atEnd}
                  className="arrow-btn disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowRight className="size-4" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
