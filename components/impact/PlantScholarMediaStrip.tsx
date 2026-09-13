"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { MEDIA_COVERAGE } from "@/lib/plant-scholar";

interface PlantScholarMediaStripProps {
  heading: string;
}

function Logo({ outlet, logo }: { outlet: string; logo?: string }) {
  return (
    <div className="relative h-14 w-32 shrink-0">
      {logo ? (
        <Image
          src={logo}
          alt={outlet}
          fill
          sizes="128px"
          className="object-contain grayscale transition-[filter] hover:grayscale-0"
        />
      ) : (
        <span className="font-body-sm text-on-surface-variant flex h-full w-full items-center justify-center text-center">
          {outlet}
        </span>
      )}
    </div>
  );
}

export function PlantScholarMediaStrip({ heading }: PlantScholarMediaStripProps) {
  const reduce = useReducedMotion();

  return (
    <section className="border-y border-outline-variant/40 bg-surface-container-lowest py-8">
      <Container>
        <p className="font-label-caps text-on-surface-variant text-center">{heading}</p>

        {reduce ? (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
            {MEDIA_COVERAGE.map((m) => (
              <Logo key={m.outlet} outlet={m.outlet} logo={m.logo} />
            ))}
          </div>
        ) : (
          <div className="marquee-group mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
            <div className="marquee-row" style={{ "--marquee-dur": "36s" } as CSSProperties}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 gap-6 pr-6" aria-hidden={copy > 0}>
                  {MEDIA_COVERAGE.map((m) => (
                    <Logo key={m.outlet} outlet={m.outlet} logo={m.logo} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
