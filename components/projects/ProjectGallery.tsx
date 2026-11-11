"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectImage } from "@/lib/projects";

interface ProjectGalleryProps {
  images: ProjectImage[];
  title: string;
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 0]);
  const reducedMotion = useReducedMotion();

  if (images.length === 0) {
    return (
      <div className="relative mb-14 flex aspect-video w-full items-end overflow-hidden rounded-lg border border-outline-variant/50 bg-canopy-gradient p-8">
        <h2 className="font-headline-md text-on-primary text-balance">{title}</h2>
      </div>
    );
  }

  if (images.length === 1) {
    return (
      <div className="relative mb-14 aspect-video w-full overflow-hidden rounded-lg border border-outline-variant/50">
        <Image
          src={images[0].src}
          alt={images[0].alt}
          fill
          sizes="(max-width: 1600px) 100vw, 1520px"
          priority
          className={images[0].fit === "contain" ? "object-contain" : "object-cover object-top"}
        />
      </div>
    );
  }

  const goTo = (next: number, dir: number) => {
    setSlide([((next % images.length) + images.length) % images.length, dir]);
  };

  return (
    <div className="relative mb-14 aspect-video w-full overflow-hidden rounded-lg border border-outline-variant/50">
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          initial={reducedMotion ? false : { x: direction >= 0 ? "100%" : "-100%" }}
          animate={{ x: 0 }}
          exit={reducedMotion ? undefined : { x: direction >= 0 ? "-100%" : "100%" }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.45, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={images[index].src}
            alt={images[index].alt}
            fill
            sizes="(max-width: 1600px) 100vw, 1520px"
            priority={index === 0}
            className={images[index].fit === "contain" ? "object-contain" : "object-cover object-top"}
          />
        </motion.div>
      </AnimatePresence>

      <button
        type="button"
        aria-label="Previous photo"
        onClick={() => goTo(index - 1, -1)}
        className="absolute left-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/80 text-on-surface backdrop-blur-md transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <ChevronLeft className="size-5" aria-hidden />
      </button>
      <button
        type="button"
        aria-label="Next photo"
        onClick={() => goTo(index + 1, 1)}
        className="absolute right-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/80 text-on-surface backdrop-blur-md transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <ChevronRight className="size-5" aria-hidden />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            aria-label={`Go to photo ${i + 1}`}
            aria-current={i === index}
            onClick={() => goTo(i, i > index ? 1 : -1)}
            className={`size-2 rounded-full transition-colors ${
              i === index ? "bg-surface" : "bg-surface/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
