import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/impact/CountUp";
import { GovLogoGrid } from "@/components/partners/GovLogoGrid";
import { PARTNERS } from "@/lib/partners";
import type { Stat } from "@/lib/content";

interface AuthorityBandProps {
  eyebrow: string;
  headline: string;
  governmentLabel: string;
  partnersLabel: string;
  statLine: string;
  /** Headline trust metrics (projects, years, ongoing, departments). Count up on scroll-in. */
  stats: readonly Stat[];
  metricLabel: string;
}

/** Government agencies we hold clean logos for (placeholders excluded). */
const GOV_LOGOS = PARTNERS.filter(
  (p) => p.category === "government" && p.logo && p.name !== "Partner agency",
);

/** International development partners we hold clean logos for. */
const DEV_PARTNERS = PARTNERS.filter((p) => p.category === "international" && p.logo);

/**
 * Authority Proof band. Sits directly under the hero so the buyer's first
 * question, "who actually trusts you?", is answered before anything else.
 * Laid out as an editorial proof-bento: one dark tile anchors the eye with a
 * count-up of the headline metric, flanked by the government logo wall, a
 * named credential, and the development-partner roster.
 */
export function AuthorityBand({
  eyebrow,
  headline,
  governmentLabel,
  partnersLabel,
  statLine,
  stats,
  metricLabel,
}: AuthorityBandProps) {
  return (
    <section
      className="border-b border-outline-variant/60 bg-surface-bright py-16 md:py-20"
      aria-labelledby="authority-heading"
    >
      <Container>
        <Reveal>
          <p className="font-label-caps text-primary uppercase">{eyebrow}</p>
          <h2
            id="authority-heading"
            className="font-headline-md text-on-surface mt-4 max-w-3xl text-balance"
          >
            {headline}
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Metric tile: the focal point. Dark band echoes the impact stats. */}
          <Reveal
            as="div"
            delay={0.05}
            className="flex flex-col justify-between gap-8 rounded-xl bg-forest-deep p-8 lg:col-span-4"
          >
            <div>
              <CountUp
                value={stats[0].value}
                suffix={stats[0].suffix}
                pad={stats[0].pad}
                className="font-data-display text-primary-fixed-dim"
              />
              <p className="mt-2 font-data-label text-inverse-on-surface/80">{metricLabel}</p>
            </div>
            <dl className="grid grid-cols-3 gap-4 border-t border-inverse-on-surface/15 pt-6">
              {stats.slice(1).map((stat) => (
                <div key={stat.label}>
                  <dd>
                    <CountUp
                      value={stat.value}
                      suffix={stat.suffix}
                      pad={stat.pad}
                      className="font-title-lg text-primary-fixed-dim"
                    />
                  </dd>
                  <dt className="mt-1 font-data-label text-inverse-on-surface/70">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Government logo wall. */}
          <Reveal
            as="div"
            delay={0.1}
            className="flex min-w-0 flex-col justify-center rounded-xl border border-outline-variant/60 bg-surface p-8 lg:col-span-8"
          >
            <p className="font-data-label text-on-surface-variant">{governmentLabel}</p>
            <div className="mt-7 w-full" role="region" aria-label={governmentLabel}>
              <GovLogoGrid logos={GOV_LOGOS} />
            </div>
          </Reveal>

          {/* Named credential. */}
          <Reveal
            as="div"
            delay={0.15}
            className="flex items-center rounded-xl border border-outline-variant/60 bg-surface p-8 lg:col-span-4"
          >
            <p className="font-body-md text-on-surface border-l-2 border-primary pl-4 text-pretty">
              {statLine}
            </p>
          </Reveal>

          {/* Development partners. */}
          <Reveal
            as="div"
            delay={0.2}
            className="rounded-xl border border-outline-variant/60 bg-surface p-8 lg:col-span-8"
          >
            <p className="font-data-label text-on-surface-variant">{partnersLabel}</p>
            <div className="mt-6 w-full" role="region" aria-label={partnersLabel}>
              <GovLogoGrid logos={DEV_PARTNERS} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
