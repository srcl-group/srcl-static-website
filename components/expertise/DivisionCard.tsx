import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Leaf } from "lucide-react";
import { DIVISION_ICONS } from "./divisionIcon";
import type { Division } from "@/lib/divisions";
import type { Locale } from "@/lib/i18n";

/** Hub card. Flagship divisions link to their page; others are static. */
export function DivisionCard({
  division,
  lang,
}: {
  division: Division;
  lang: Locale;
}) {
  const Icon = DIVISION_ICONS[division.icon] ?? Leaf;

  const inner = (
    <>
      {division.image && (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={division.image}
            alt={division.imageAlt ?? division.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent"
          />
          <Icon
            className="absolute left-5 top-5 size-7 text-white drop-shadow"
            aria-hidden
          />
        </div>
      )}
      <div className="flex grow flex-col p-7">
        {!division.image && (
          <Icon className="size-7 [stroke:url(#canopy-icon)]" aria-hidden />
        )}
        <h3
          className={`font-title-lg text-on-surface group-hover:text-primary transition-colors ${division.image ? "" : "mt-5"}`}
        >
          {division.name}
        </h3>
        <p className="font-body-md text-on-surface-variant mt-2 grow text-pretty">
          {division.blurb}
        </p>
        {division.flagship && (
          <span className="mt-5 inline-flex items-center gap-1.5 font-label-caps text-secondary group-hover:text-primary">
            Explore <ArrowUpRight className="size-3.5" aria-hidden />
          </span>
        )}
      </div>
    </>
  );

  const cls =
    "group flex h-full flex-col overflow-hidden rounded-lg border border-outline-variant/60 bg-surface-container-lowest transition-shadow duration-300";

  if (division.flagship) {
    return (
      <Link
        href={`/${lang}/expertise/${division.slug}`}
        className={`${cls} hover:shadow-[0_18px_36px_-22px_rgba(28,42,30,0.45)]`}
      >
        {inner}
      </Link>
    );
  }
  return <div className={cls}>{inner}</div>;
}
