"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { EASE_OUT } from "@/lib/motion";
import { RotatingSubtitle } from "./RotatingSubtitle";

interface HeroProps {
  titleLines: readonly string[];
  disciplines: readonly string[];
  lead: string;
  proof: readonly string[];
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
  videoWebm: string;
  videoMp4: string;
  poster: string;
  imageAlt: string;
}

const subscribeToMount = () => () => {};
const clientMounted = () => true;
const serverMounted = () => false;

/**
 * Full-bleed cinematic hero: a muted, looping golden-hour skyline video under a
 * black gradient, with an orchestrated entrance for the headline, rotating
 * discipline line, lead, proof chips, and the primary actions. The poster image
 * is the first-paint, mobile, and reduced-motion fallback. As the hero scrolls
 * out, the media settles (scale) and drifts up (parallax). Black (not green)
 * carries the first impression; the leaf gradient is reserved for the primary
 * CTA. All motion is gated on prefers-reduced-motion.
 */
export function Hero({
  titleLines,
  disciplines,
  lead,
  proof,
  primaryCta,
  primaryHref,
  secondaryCta,
  secondaryHref,
  videoWebm,
  videoMp4,
  poster,
  imageAlt,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  // Keep server and hydration markup identical before applying motion preferences.
  const mounted = useSyncExternalStore(subscribeToMount, clientMounted, serverMounted);
  const [playVideo, setPlayVideo] = useState(false);
  const reduce = mounted && prefersReducedMotion;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 640px) and (prefers-reduced-motion: no-preference)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (!media.matches || connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "")) return;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => { timer = setTimeout(() => setPlayVideo(media.matches), 1500); };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => { window.removeEventListener("load", schedule); clearTimeout(timer); };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: false as const,
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE_OUT },
        };

  return (
    <section
      ref={sectionRef}
      className="relative isolate mt-28 flex min-h-[calc(100svh-7rem)] items-end overflow-hidden bg-black"
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={reduce ? undefined : { scale: mediaScale, y: mediaY }}
      >
        {/* Poster: the LCP / first-paint layer. Sits behind the video on sm+,
            and is the sole background on mobile and under reduced motion.
            Next 16: `preload` replaces the deprecated `priority`. */}
        <Image
          src={poster}
          alt={imageAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        {/* Load the decorative video after the page, on desktop connections only. */}
        {playVideo && !reduce && (
          <video
            className="absolute inset-0 hidden size-full object-cover sm:block"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            tabIndex={-1}
          >
            <source src={videoWebm} type="video/webm" />
            <source src={videoMp4} type="video/mp4" />
          </video>
        )}
      </motion.div>

      {/* Black cinematic treatment: dark base from the bottom for headline
          legibility, plus a left-weighted wash so type reads at every width. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/25"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/35 to-transparent"
      />

      <motion.div
        className="container-canopy w-full pb-16 pt-28 sm:pb-20"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-3xl">
          <h1 className="font-display-hero text-white text-balance hyphens-auto break-words">
            {titleLines.map((line, i) => (
              <motion.span key={line} {...rise(0.1 + i * 0.1)} className="block">
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.div {...rise(0.15 + titleLines.length * 0.1)} className="mt-3">
            <RotatingSubtitle disciplines={disciplines} className="text-primary-fixed-dim" />
          </motion.div>

          <motion.p
            {...rise(0.25 + titleLines.length * 0.1)}
            className="font-body-lg mt-6 max-w-xl text-pretty text-white/85"
          >
            {lead}
          </motion.p>

          <motion.ul
            {...rise(0.35 + titleLines.length * 0.1)}
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {proof.map((item) => (
              <li
                key={item}
                className="font-label-caps border border-white/25 px-3.5 py-1.5 text-white/90"
              >
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div
            {...rise(0.45 + titleLines.length * 0.1)}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href={primaryHref}
              className="group inline-flex items-center justify-center gap-2 bg-canopy-gradient px-6 py-3.5 font-label-caps text-on-primary transition-transform duration-300 hover:-translate-y-0.5"
            >
              {primaryCta}
              <ArrowRight
                className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex items-center justify-center gap-2 border border-white/45 px-6 py-3.5 font-label-caps text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
            >
              {secondaryCta}
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-5 hidden justify-center text-white/60 sm:flex"
        {...(reduce
          ? {}
          : {
              initial: { opacity: 0 },
              animate: { opacity: 1, y: [0, 6, 0] },
              transition: {
                opacity: { duration: 0.6, delay: 1.1 },
                y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
              },
            })}
      >
        <ChevronDown className="size-5" />
      </motion.div>
    </section>
  );
}
