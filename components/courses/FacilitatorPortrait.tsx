"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import styles from "./courses.module.css";

export function FacilitatorPortrait({
  src,
  name,
  lang,
}: {
  src: string;
  name: string;
  lang: Locale;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [expanded]);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={
          lang === "bn"
            ? `${name}-এর সম্পূর্ণ ছবি দেখুন`
            : `View full photo of ${name}`
        }
        onClick={() => {
          setExpanded(true);
          dialog.current?.showModal();
        }}
        className="group relative mb-5 block cursor-zoom-in rounded-full ring-4 ring-primary/10 transition-shadow hover:ring-primary/30 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary"
      >
        <Image
          src={src}
          alt={name}
          width={96}
          height={96}
          sizes="96px"
          className="size-24 rounded-full object-cover object-top"
        />
        <span
          aria-hidden
          className="absolute -bottom-1 -right-1 grid size-7 place-items-center rounded-full border border-slate-200 bg-white text-secondary shadow-sm"
        >
          <ZoomIn className="size-3.5" />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={name}
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        data-lenis-prevent
        className={`${styles.portraitDialog} m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-xl overflow-y-auto rounded-[24px] border border-slate-200 bg-white p-4 shadow-2xl sm:p-5`}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="font-semibold text-slate-900">{name}</p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={lang === "bn" ? "ছবি বন্ধ করুন" : "Close photo"}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        {expanded && (
          <Image
            src={src}
            alt={name}
            width={640}
            height={634}
            sizes="(max-width: 639px) 90vw, 536px"
            className="h-auto w-full rounded-[18px]"
          />
        )}
      </dialog>
    </>
  );
}
