import {
  GIS_TRAINING_COPY,
  GIS_TRAINING_STARTS_AT,
} from "@/lib/courses/gis-training";
import type { Locale } from "@/lib/i18n";

interface Course {
  slug: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  category: Record<Locale, string>;
  startsOn: Record<Locale, string>;
  startsAt: string;
  duration: Record<Locale, string>;
  price: Record<Locale, string>;
  cover: string;
  detail: "gis-training";
}

/** Published courses power the listing, detail routes, and sitemap together. */
export const COURSES: readonly Course[] = [
  {
    slug: "gis-remote-sensing-training",
    title: { en: GIS_TRAINING_COPY.en.title, bn: GIS_TRAINING_COPY.bn.title },
    summary: {
      en: "Learn ArcMap, spatial analysis, raster processing, and professional mapping through live sessions and a practical GIS project.",
      bn: "সরাসরি ক্লাস ও ব্যবহারিক প্রকল্পের মাধ্যমে ArcMap, স্থানিক বিশ্লেষণ, রাস্টার প্রক্রিয়াকরণ ও পেশাদার মানচিত্র তৈরি শিখুন।",
    },
    category: { en: "GIS & Remote Sensing", bn: "জিআইএস ও রিমোট সেন্সিং" },
    startsOn: { en: "Starts 28 Nov 2026", bn: "শুরু ২৮ নভেম্বর ২০২৬" },
    startsAt: GIS_TRAINING_STARTS_AT,
    duration: { en: "5 sessions · 10 hours", bn: "৫টি সেশন · ১০ ঘণ্টা" },
    price: { en: GIS_TRAINING_COPY.en.price, bn: GIS_TRAINING_COPY.bn.price },
    cover: "/assets/courses/gis-city-banner.webp",
    detail: "gis-training",
  },
];

export function getCourse(slug: string) {
  return COURSES.find((course) => course.slug === slug);
}
