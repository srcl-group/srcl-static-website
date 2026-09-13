import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

interface FeatureCard {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
}

interface FeatureCardsProps {
  heading: string;
  cards: readonly FeatureCard[];
}

/** Three hairline-divided feature cards beneath a centered heading. */
export function FeatureCards({ heading, cards }: FeatureCardsProps) {
  return (
    <section className="py-section border-t border-outline-variant/60">
      <Container>
        <Reveal>
          <h2 className="font-headline-lg text-on-surface text-center">{heading}</h2>
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.08} className="flex">
              <a href={card.href} className="group flex flex-1 flex-col gap-5">
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-container">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <h3 className="font-title-lg text-on-surface">{card.title}</h3>
                  <p className="font-body-md text-on-surface-variant mt-2 flex-1 text-pretty">
                    {card.description}
                  </p>
                  <span className="arrow-btn mt-6 group-hover:border-primary group-hover:text-primary">
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
