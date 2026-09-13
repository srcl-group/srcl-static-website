"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Cta } from "@/components/ui/cta";
import { ServiceCard } from "./ServiceCard";
import { staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";
import type { Service } from "@/lib/content";

function spanForIndex(i: number): string {
  if (i === 0) return "col-span-2 md:col-span-2 lg:col-span-6 lg:row-span-2";
  return "lg:col-span-3";
}

interface ServicesBentoProps {
  headline: string;
  lead: string;
  cta: string;
  expertiseHref: string;
  services: readonly Service[];
}

export function ServicesBento({ headline, lead, cta, expertiseHref, services }: ServicesBentoProps) {
  const reduce = useReducedMotion();

  const containerProps = reduce
    ? {}
    : {
        variants: staggerContainer,
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: VIEWPORT_ONCE,
      };

  return (
    <section id="services" className="py-section scroll-mt-24">
      <Container>
        <div className="max-w-2xl">
          <h2 className="font-headline-lg text-on-surface text-balance">{headline}</h2>
          <p className="font-body-lg text-on-surface-variant mt-5 text-pretty">{lead}</p>
        </div>

        <motion.div
          {...containerProps}
          className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:auto-rows-fr lg:gap-6"
        >
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} spanClass={spanForIndex(i)} />
          ))}
        </motion.div>

        <div className="mt-10">
          <Cta href={expertiseHref} variant="secondary">{cta}</Cta>
        </div>
      </Container>
    </section>
  );
}
