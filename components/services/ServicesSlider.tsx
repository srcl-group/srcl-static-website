"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Service } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import "swiper/css";
import "swiper/css/a11y";
import styles from "./services-slider.module.css";

interface ServicesSliderProps {
  eyebrow: string;
  cta: string;
  expertiseHref: string;
  services: readonly Service[];
  lang: Locale;
}

export function ServicesSlider({
  eyebrow,
  cta,
  expertiseHref,
  services,
  lang,
}: ServicesSliderProps) {
  const swiper = useRef<SwiperInstance | null>(null);
  const [active, setActive] = useState(0);
  const id = useId();
  const reduce = useReducedMotion();
  const isBn = lang === "bn";
  const controlClass =
    "grid size-11 shrink-0 place-items-center rounded-full border border-outline-variant bg-surface text-primary transition-colors hover:bg-surface-container disabled:cursor-default disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

  if (services.length === 0) return null;

  return (
    <section className="py-section" aria-label={eyebrow}>
      <div className="container-canopy">
        <SectionHeader
          title={eyebrow}
          action={{ label: cta, href: expertiseHref }}
        />
      </div>
      <Swiper
        id={id}
        className={`${styles.slider} mt-10 w-full min-w-0`}
        modules={[A11y, Keyboard]}
        slidesPerView={1}
        spaceBetween={24}
        speed={reduce ? 0 : 450}
        keyboard={{ enabled: true, onlyInViewport: true }}
        a11y={{
          containerRoleDescriptionMessage: isBn
            ? "সেবার স্লাইডার"
            : "Services carousel",
          slideLabelMessage: "{{index}} / {{slidesLength}}",
        }}
        onSwiper={(instance) => {
          swiper.current = instance;
        }}
        onSlideChange={(instance) => setActive(instance.activeIndex)}
      >
        {services.map((service, index) => (
          <SwiperSlide key={service.title}>
            {({ isActive }) => (
              <article className="grid h-full overflow-hidden border-y border-outline-variant/60 bg-surface-container-lowest lg:min-h-[65svh] lg:grid-cols-[3fr_2fr]">
                {service.image && (
                  <div className="relative min-h-[40svh] sm:min-h-[45svh] lg:min-h-0">
                    <Image
                      src={service.image}
                      alt={service.imageAlt ?? service.title}
                      fill
                      sizes="(max-width: 1023px) 100vw, 60vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-col justify-center px-6 py-8 sm:p-10 lg:p-12">
                  <span className="font-data-label text-primary">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(services.length).padStart(2, "0")}
                  </span>
                  <h3 className="font-headline-lg mt-4 text-balance text-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body-lg mt-4 text-pretty text-on-surface-variant">
                    {service.blurb}
                  </p>
                  <a
                    href={expertiseHref}
                    tabIndex={isActive ? 0 : -1}
                    className="font-label-caps mt-7 inline-flex items-center gap-2 self-start text-primary hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    {cta}
                    <ArrowRight className="size-4" aria-hidden />
                  </a>
                </div>
              </article>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="container-canopy mt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          className={controlClass}
          aria-label={isBn ? "আগের সেবা" : "Previous service"}
          aria-controls={id}
          disabled={active === 0}
          onClick={() => swiper.current?.slidePrev()}
        >
          <ArrowLeft className="size-5" aria-hidden />
        </button>
        <p
          className="text-sm tabular-nums text-on-surface-variant sm:hidden"
          aria-live="polite"
        >
          {active + 1} / {services.length}
        </p>
        <div
          className="hidden flex-wrap justify-center gap-2 sm:flex"
          aria-label={isBn ? "সেবা নির্বাচন করুন" : "Choose a service"}
        >
          {services.map((service, index) => (
            <button
              key={service.title}
              type="button"
              aria-label={service.title}
              aria-current={active === index ? "true" : undefined}
              aria-controls={id}
              onClick={() => swiper.current?.slideTo(index)}
              className="group grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span
                aria-hidden
                className={`h-2 rounded-full transition-[width,background-color] motion-reduce:transition-none ${active === index ? "w-7 bg-primary" : "w-2 bg-outline-variant group-hover:bg-primary/60"}`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          className={controlClass}
          aria-label={isBn ? "পরের সেবা" : "Next service"}
          aria-controls={id}
          disabled={active === services.length - 1}
          onClick={() => swiper.current?.slideNext()}
        >
          <ArrowRight className="size-5" aria-hidden />
        </button>
      </div>
    </section>
  );
}
