import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollZoom } from "@/components/ui/ScrollZoom";
import { CONTACT } from "@/lib/content";

interface SustainabilityProps {
  eyebrow: string;
  headline: string;
}

export function Sustainability({ eyebrow, headline }: SustainabilityProps) {
  return (
    <section
      id="sustainability"
      className="bg-forest-deep relative overflow-hidden py-section scroll-mt-24"
    >
      <ScrollZoom className="pointer-events-none absolute inset-0">
        <Image
          src="/assets/hero/conservation-coxs-bazar.jpg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover opacity-[0.12]"
        />
      </ScrollZoom>
      <div aria-hidden className="bg-forest-deep/40 pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="bg-canopy-soft pointer-events-none absolute -left-32 bottom-[-12rem] h-[36rem] w-[36rem] rounded-full opacity-[0.14] blur-[130px]"
      />
      <Container className="relative">
        <Reveal>
          <p className="font-label-caps text-primary-fixed-dim">{eyebrow}</p>
          <h2 className="font-display-md text-inverse-on-surface mt-4 max-w-4xl text-balance">
            {headline}
          </h2>
          <p className="font-headline-md text-primary-fixed-dim mt-10">
            {CONTACT.tagline}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
