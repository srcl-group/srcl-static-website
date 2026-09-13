import Image from "next/image";
import { LAUNCH_GALLERY } from "@/lib/plant-scholar";
import type { Locale } from "@/lib/i18n";

interface PlantScholarLaunchGalleryProps {
  lang: Locale;
  heading: string;
}

export function PlantScholarLaunchGallery({ lang, heading }: PlantScholarLaunchGalleryProps) {
  const isBn = lang === "bn";
  return (
    <div>
      <h2 className="font-headline-md text-on-surface">{heading}</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {LAUNCH_GALLERY.map((photo) => (
          <figure key={photo.src}>
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <Image
                src={photo.src}
                alt={isBn ? photo.captionBn : photo.captionEn}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <figcaption className="font-body-sm text-on-surface-variant mt-2 text-pretty">
              {isBn ? photo.captionBn : photo.captionEn}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
