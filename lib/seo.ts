import type { Metadata } from "next";

export const SITE_URL = "https://srclgroup.com";

interface PageMetaInput {
  title: string;
  description: string;
  /** Absolute path beginning with "/", used for canonical + OG url. */
  path: string;
}

/**
 * Build per-page Metadata with a canonical URL and matching OpenGraph.
 * Title is left bare; the root layout's title.template appends " · SRCL".
 */
export function pageMeta({ title, description, path }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · SRCL`,
      description,
      url: path,
      type: "website",
      locale: "en_US",
    },
  };
}
