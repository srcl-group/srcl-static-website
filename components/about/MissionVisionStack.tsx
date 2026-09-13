"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { EASE_OUT } from "@/lib/motion";

interface Panel {
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}

interface MissionVisionStackProps {
  mission: Panel;
  vision: Panel;
}

/**
 * Two full-viewport panels that pin and cross-fade as the user scrolls,
 * so mission gives way to vision like a page turning rather than two
 * cards sitting side by side.
 */
export function MissionVisionStack({ mission, vision }: MissionVisionStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const missionScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.94, 0.9]);
  const missionOpacity = useTransform(scrollYProgress, [0, 0.45, 0.6], [1, 1, 0.25]);
  const visionY = useTransform(scrollYProgress, [0.4, 0.65], ["100%", "0%"]);

  if (reduce) {
    return (
      <div className="flex flex-col gap-6">
        <StaticPanel panel={mission} />
        <StaticPanel panel={vision} />
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 flex min-h-[100dvh] items-center overflow-hidden">
        <motion.div
          style={{ scale: missionScale, opacity: missionOpacity }}
          className="absolute inset-0"
        >
          <Panel panel={mission} />
        </motion.div>
        <motion.div style={{ y: visionY }} className="absolute inset-0">
          <Panel panel={vision} />
        </motion.div>
      </div>
    </div>
  );
}

function Panel({ panel }: { panel: Panel }) {
  return (
    <div className="relative h-full w-full">
      <Image
        src={panel.image}
        alt={panel.imageAlt}
        fill
        sizes="100vw"
        className="object-cover"
        priority={false}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/95 via-inverse-surface/55 to-inverse-surface/15" />
      <div className="from-inverse-surface/70 absolute inset-0 bg-gradient-to-r to-transparent md:w-2/3" />
      <Container className="relative flex h-full items-end pb-20 md:items-center md:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="max-w-xl"
        >
          <h2 className="font-headline-lg text-inverse-on-surface text-balance">{panel.title}</h2>
          <p className="font-body-lg text-inverse-on-surface/85 mt-5 text-pretty">{panel.body}</p>
        </motion.div>
      </Container>
    </div>
  );
}

function StaticPanel({ panel }: { panel: Panel }) {
  return (
    <div className="relative min-h-[70vh] w-full overflow-hidden rounded-lg">
      <Image src={panel.image} alt={panel.imageAlt} fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/95 via-inverse-surface/55 to-inverse-surface/15" />
      <div className="from-inverse-surface/70 absolute inset-0 bg-gradient-to-r to-transparent md:w-2/3" />
      <Container className="relative flex h-full items-end py-16">
        <div className="max-w-xl">
          <h2 className="font-headline-lg text-inverse-on-surface text-balance">{panel.title}</h2>
          <p className="font-body-lg text-inverse-on-surface/85 mt-5 text-pretty">{panel.body}</p>
        </div>
      </Container>
    </div>
  );
}
