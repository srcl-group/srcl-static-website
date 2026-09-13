import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Breadcrumb, type Crumb } from "@/components/layout/Breadcrumb";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  /** Answer-first lead sentence under the H1. */
  lead?: string;
  crumbs: readonly Crumb[];
  /** Optional right-aligned content (CTA, stat, etc.). */
  aside?: ReactNode;
}

/**
 * Standard inner-page banner. Clears the fixed header with top padding and
 * provides the single H1 + breadcrumb trail (with BreadcrumbList JSON-LD).
 */
export function PageHero({ eyebrow, title, lead, crumbs, aside }: PageHeroProps) {
  return (
    <section className="bg-surface-container-low border-b border-outline-variant/40 pt-32 pb-14 md:pt-36 md:pb-16">
      <Container>
        <Breadcrumb items={crumbs} />
        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="font-display-md text-on-surface mt-4 text-balance">{title}</h1>
            {lead && (
              <p className="font-body-lg text-on-surface-variant mt-5 max-w-2xl text-pretty">
                {lead}
              </p>
            )}
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
