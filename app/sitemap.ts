import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { PROJECTS } from "@/lib/projects";
import { GALLERY_PROJECTS } from "@/lib/project-gallery";
import { COURSES } from "@/lib/courses";
import { FLAGSHIP_DIVISIONS } from "@/lib/divisions";
import { INITIATIVES } from "@/lib/csr";
import { LOCALES, type Locale } from "@/lib/i18n";

export const dynamic = "force-static";

interface RouteEntry {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}

const STATIC_ROUTES: readonly RouteEntry[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  {
    path: "/expertise/rooftop-solar",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/expertise/health-sector-engineering",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  { path: "/expertise", changeFrequency: "monthly", priority: 0.8 },
  { path: "/projects/map-view", changeFrequency: "monthly", priority: 0.8 },
  { path: "/projects", changeFrequency: "weekly", priority: 0.8 },
  { path: "/project-gallery", changeFrequency: "monthly", priority: 0.6 },
  { path: "/impact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/impact/plant-scholar", changeFrequency: "monthly", priority: 0.6 },
  {
    path: "/impact/youth-sustainability-challenge",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/impact/youth-sustainability-challenge/2025",
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    path: "/impact/youth-sustainability-challenge/2026",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/impact/programs-engagement",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/impact/csr-esg-partnership",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  { path: "/impact/media-events", changeFrequency: "monthly", priority: 0.6 },
  { path: "/resources", changeFrequency: "monthly", priority: 0.7 },
  { path: "/resources/courses", changeFrequency: "monthly", priority: 0.6 },
  {
    path: "/resources/research-publication",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  { path: "/career", changeFrequency: "weekly", priority: 0.7 },
  { path: "/career/vacancies", changeFrequency: "weekly", priority: 0.7 },
  { path: "/career/how-to-apply", changeFrequency: "monthly", priority: 0.5 },
  { path: "/career/internship", changeFrequency: "monthly", priority: 0.5 },
  {
    path: "/career/enumerator-pool",
    changeFrequency: "monthly",
    priority: 0.5,
  },
  { path: "/career/life-at-srcl", changeFrequency: "monthly", priority: 0.5 },
  { path: "/career/talent-pool", changeFrequency: "monthly", priority: 0.5 },
  { path: "/news", changeFrequency: "weekly", priority: 0.6 },
  { path: "/carbon-calculation", changeFrequency: "monthly", priority: 0.5 },
  { path: "/g-card", changeFrequency: "monthly", priority: 0.5 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
];

/** Builds one sitemap entry per locale for `path`, each cross-linked via hreflang alternates. */
function localizedEntries(
  path: string,
  changeFrequency: RouteEntry["changeFrequency"],
  priority: number,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    LOCALES.map((locale: Locale) => [locale, `${SITE_URL}/${locale}${path}`]),
  );

  return LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}${path}`,
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_ROUTES.flatMap((route) =>
    localizedEntries(route.path, route.changeFrequency, route.priority),
  );

  const divisionEntries = FLAGSHIP_DIVISIONS.flatMap((d) =>
    localizedEntries(`/expertise/${d.slug}`, "monthly", 0.6),
  );

  const csrEntries = INITIATIVES.flatMap((init) =>
    localizedEntries(
      `/impact/csr-esg-partnership/${init.slug}`,
      "monthly",
      0.5,
    ),
  );

  const projectEntries = PROJECTS.flatMap((p) =>
    localizedEntries(`/projects/${p.slug}`, "yearly", 0.5),
  );

  const galleryEntries = GALLERY_PROJECTS.flatMap((project) =>
    localizedEntries(`/project-gallery/${project.slug}`, "monthly", 0.5),
  );

  const courseEntries = COURSES.flatMap((course) =>
    localizedEntries(`/resources/courses/${course.slug}`, "monthly", 0.6),
  );

  return [
    ...staticEntries,
    ...divisionEntries,
    ...csrEntries,
    ...projectEntries,
    ...galleryEntries,
    ...courseEntries,
  ];
}
