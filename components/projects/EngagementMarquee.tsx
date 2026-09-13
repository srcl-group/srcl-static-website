import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { PROJECTS } from "@/lib/projects";
import { EngagementColumns, type EngagementItem } from "./EngagementColumns";

interface EngagementMarqueeProps {
  eyebrow: string;
  headline: string;
  highlightWord: string;
  lead: string;
  /** e.g. `/en/projects` — slug is appended per card. */
  hrefPrefix: string;
  statusLabels: { ongoing: string; completed: string };
}

/**
 * Scrolling ledger of the real project register. Sits between the curated
 * FeaturedProjects picks and the dark Sustainability band as a breadth signal.
 */
export function EngagementMarquee({
  eyebrow,
  headline,
  highlightWord,
  lead,
  hrefPrefix,
  statusLabels,
}: EngagementMarqueeProps) {
  const items: EngagementItem[] = PROJECTS.map((p) => ({
    slug: p.slug,
    title: p.title,
    client: p.client,
    location: p.location,
    status: p.status,
  }));

  return (
    <section className="py-section overflow-hidden">
      <Container>
        <Reveal className="mx-auto mb-14 max-w-xl text-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="font-headline-lg text-on-surface mt-4 text-balance">
            {headline} <span className="text-primary">{highlightWord}</span>
          </h2>
          <p className="font-body-lg text-on-surface-variant mt-5 text-pretty">{lead}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <EngagementColumns items={items} hrefPrefix={hrefPrefix} statusLabels={statusLabels} />
        </Reveal>
      </Container>
    </section>
  );
}
