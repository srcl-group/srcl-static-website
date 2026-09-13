import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SISTERS } from "@/lib/content";

interface SisterConcernsProps {
  headline: string;
  lead: string;
}

export function SisterConcerns({ headline, lead }: SisterConcernsProps) {
  return (
    <section id="sisters" className="py-section scroll-mt-24">
      <Container>
        <Reveal>
          <h2 className="font-headline-lg text-on-surface max-w-2xl text-balance">
            {headline}
          </h2>
          <p className="font-body-lg text-on-surface-variant mt-5 max-w-2xl text-pretty">
            {lead}
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {SISTERS.map((sister, i) => (
            <Reveal as="li" key={sister.name} delay={i * 0.05}>
              <div
                tabIndex={0}
                aria-label={`${sister.fullName}. ${sister.description}`}
                className="group relative flex h-full cursor-default flex-col items-center gap-4 rounded-lg border border-outline-variant/60 bg-surface-bright p-5 text-center transition-colors duration-300 hover:border-primary/50 focus-visible:border-primary/50 focus:outline-none"
              >
                <div className="relative h-14 w-full">
                  <Image
                    src={sister.logo}
                    alt={sister.fullName}
                    fill
                    sizes="160px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-title-lg text-on-surface group-hover:text-primary group-focus-visible:text-primary transition-colors">
                    {sister.name}
                  </h3>
                  <p className="font-data-label text-on-surface-variant mt-1">
                    {sister.tag}
                  </p>
                </div>

                {/* Hover/focus tooltip. CSS-only: no client island needed. */}
                <div
                  role="tooltip"
                  className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 w-56 max-w-[80vw] -translate-x-1/2 translate-y-1 rounded-lg bg-on-surface px-4 py-3 text-left opacity-0 shadow-lg transition-[opacity,transform] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  <span className="font-data-label text-surface-bright/70 block">
                    {sister.fullName}
                  </span>
                  <span className="font-body-sm text-surface-bright mt-1 block text-pretty">
                    {sister.description}
                  </span>
                  <span className="absolute left-1/2 top-full size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-on-surface" />
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
