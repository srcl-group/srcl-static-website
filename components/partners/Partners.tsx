import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PartnersNetwork } from "./PartnersNetwork";

interface PartnersProps {
  eyebrow: string;
  headline: string;
  highlightWord: string;
  lead: string;
}

export function Partners({ eyebrow, headline, highlightWord, lead }: PartnersProps) {
  return (
    <section className="border-y border-outline-variant/40 bg-surface-container-low py-section">
      <Container>
        <PartnersNetwork>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="font-headline-lg text-on-surface mt-4 text-balance">
            {headline} <span className="text-primary">{highlightWord}</span>
          </h2>
          <p className="font-body-lg text-on-surface-variant mt-5 max-w-xl text-pretty">
            {lead}
          </p>
        </PartnersNetwork>
      </Container>
    </section>
  );
}
