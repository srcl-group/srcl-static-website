import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

interface WhoWeAreProps {
  headline: string;
  lead: string;
  points: readonly [string, string, string];
}

export function WhoWeAre({ headline, lead, points }: WhoWeAreProps) {
  return (
    <section id="about" className="bg-surface-container-low py-section scroll-mt-24">
      <Container>
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:order-2">
            <Reveal>
              <h2 className="font-headline-lg text-on-surface max-w-2xl text-balance">
                {headline}
              </h2>
              <p className="font-body-lg text-on-surface-variant mt-6 max-w-2xl text-pretty">
                {lead}
              </p>
              <ul className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-8">
                {points.map((point) => (
                  <li
                    key={point}
                    className="font-data-label text-on-surface border-l-2 border-primary pl-3"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:order-1">
            <Reveal delay={0.1} className="h-full">
              <div className="relative overflow-hidden rounded-lg border border-outline-variant/50 shadow-[0_24px_48px_-28px_rgba(28,42,30,0.4)]">
                <Image
                  src="/assets/about/multidisciplinary-team.webp"
                  alt="SRCL's multidisciplinary team: noise and water sampling in the field, riverbank survey work, and a project review meeting in the Dhaka office."
                  width={1536}
                  height={1024}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
