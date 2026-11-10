"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X, ZoomIn } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import styles from "./courses.module.css";

const PHOTOS = [
  {
    src: "/assets/courses/prev/1.jpeg",
    en: "Instructor guiding participants through a GIS exercise on a laptop",
    bn: "ল্যাপটপে জিআইএস অনুশীলনে অংশগ্রহণকারীদের নির্দেশনা দিচ্ছেন প্রশিক্ষক",
  },
  {
    src: "/assets/courses/prev/2.jpeg",
    en: "Participant working with GIS maps alongside an instructor",
    bn: "প্রশিক্ষকের সঙ্গে জিআইএস মানচিত্র নিয়ে কাজ করছেন একজন অংশগ্রহণকারী",
  },
  {
    src: "/assets/courses/prev/3.jpeg",
    en: "Group learning GIS through a practical mapping demonstration",
    bn: "ব্যবহারিক মানচিত্র প্রদর্শনের মাধ্যমে দলগতভাবে জিআইএস শেখা",
  },
  {
    src: "/assets/courses/prev/4.jpeg",
    en: "Instructor explaining a GIS map to participants gathered around a monitor",
    bn: "মনিটরের সামনে অংশগ্রহণকারীদের জিআইএস মানচিত্র ব্যাখ্যা করছেন প্রশিক্ষক",
  },
];

export function PreviousTrainingGallery({ lang }: { lang: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const isOpen = selected !== null;
  const photo = selected === null ? null : PHOTOS[selected];

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const move = (direction: number) =>
    setSelected((index) =>
      index === null
        ? null
        : (index + direction + PHOTOS.length) % PHOTOS.length,
    );

  return (
    <>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {PHOTOS.map((item, index) => (
          <button
            key={item.src}
            type="button"
            aria-haspopup="dialog"
            aria-label={
              lang === "bn"
                ? `ছবি ${index + 1} বড় করে দেখুন: ${item.bn}`
                : `Enlarge photo ${index + 1}: ${item.en}`
            }
            onClick={() => {
              setSelected(index);
              dialog.current?.showModal();
            }}
            className="group relative aspect-video cursor-zoom-in overflow-hidden rounded-[18px] border border-primary/15 bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <Image
              src={item.src}
              alt={item[lang]}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
            />
            <span
              aria-hidden
              className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-white/95 text-secondary shadow-sm"
            >
              <ZoomIn className="size-4" />
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={
          lang === "bn"
            ? "পূর্ববর্তী প্রশিক্ষণের ছবি"
            : "Previous training photos"
        }
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        data-lenis-prevent
        className={`${styles.portraitDialog} m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-5xl overflow-y-auto rounded-[24px] bg-white p-4 shadow-2xl sm:p-5`}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold text-slate-900">
            {lang === "bn"
              ? "পূর্ববর্তী প্রশিক্ষণ সেশন"
              : "Previous Training Sessions"}
          </p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={lang === "bn" ? "ছবি বন্ধ করুন" : "Close photo"}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        {photo && (
          <Image
            src={photo.src}
            alt={photo[lang]}
            width={1280}
            height={720}
            sizes="(max-width: 1023px) 95vw, 984px"
            className="max-h-[65dvh] w-full rounded-[16px] object-contain"
          />
        )}
        <div className="mt-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={lang === "bn" ? "আগের ছবি" : "Previous photo"}
            className="grid size-10 place-items-center rounded-full border border-slate-200 text-secondary hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <ArrowLeft className="size-4" aria-hidden />
          </button>
          <p aria-live="polite" className="text-xs text-slate-500">
            {selected === null ? "" : `${selected + 1} / ${PHOTOS.length}`}
          </p>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={lang === "bn" ? "পরের ছবি" : "Next photo"}
            className="grid size-10 place-items-center rounded-full border border-slate-200 text-secondary hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </dialog>
    </>
  );
}
