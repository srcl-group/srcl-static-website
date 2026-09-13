import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: ReactNode;
  /** Optional supporting line under the title. */
  dek?: string;
  /** Optional action link rendered on the right at desktop. */
  action?: { label: string; href: string };
  /** Render heading and bar in light treatment for dark sections. */
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Canopy section header: a brand-green vertical accent bar beside a bold
 * heading. The single section-header motif used across the homepage, adapted
 * from the ActionAid layout language. Not an eyebrow — no uppercase micro-label.
 */
export function SectionHeader({
  title,
  dek,
  action,
  tone = "dark",
  className = "",
}: SectionHeaderProps) {
  const isLight = tone === "light";
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-4 ${className}`}
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-4">
          <span
            aria-hidden
            className="h-10 w-1.5 shrink-0 rounded-full bg-primary sm:h-12"
          />
          <h2
            className={`font-display-md ${isLight ? "text-inverse-on-surface" : "text-on-surface"}`}
          >
            {title}
          </h2>
        </div>
        {dek ? (
          <p
            className={`font-body-md mt-4 max-w-prose ${isLight ? "text-inverse-on-surface/75" : "text-on-surface-variant"}`}
          >
            {dek}
          </p>
        ) : null}
      </div>
      {action ? (
        <a
          href={action.href}
          className={`font-label-caps inline-flex items-center gap-2 transition-colors duration-250 ${
            isLight
              ? "text-primary-fixed-dim hover:text-inverse-on-surface"
              : "text-primary hover:text-secondary"
          }`}
        >
          {action.label}
          <ArrowRight className="size-4" aria-hidden />
        </a>
      ) : null}
    </div>
  );
}
