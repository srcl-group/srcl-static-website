import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SITE_URL } from "@/lib/seo";

export interface Crumb {
  label: string;
  /** Path beginning with "/". Omit on the current (last) page. */
  href?: string;
}

interface BreadcrumbProps {
  items: readonly Crumb[];
  /** Tone for light vs dark backgrounds. */
  tone?: "muted" | "light";
}

/**
 * Visible breadcrumb trail plus a matching BreadcrumbList JSON-LD graph.
 * "Home" is prepended automatically.
 */
export function Breadcrumb({ items, tone = "muted" }: BreadcrumbProps) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const color = tone === "light" ? "text-inverse-on-surface/70" : "text-on-surface-variant";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${SITE_URL}${c.href}` } : {}),
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={`font-data-label ${color}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 opacity-50" aria-hidden />}
            {c.href ? (
              <Link href={c.href} className="transition-colors hover:text-primary">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </nav>
  );
}
