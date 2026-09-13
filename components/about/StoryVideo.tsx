import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { YouTubeEmbed } from "@/components/ui/YouTubeEmbed";

interface StoryVideoProps {
  headline: string;
  lead: string;
}

export function StoryVideo({ headline, lead }: StoryVideoProps) {
  return (
    <section className="bg-surface py-section">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline-lg text-on-surface text-balance">{headline}</h2>
          <p className="font-body-lg text-on-surface-variant mt-4 text-pretty">{lead}</p>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-10 max-w-4xl">
          <YouTubeEmbed videoId="1ilYwUbC-jE" title={headline} />
        </Reveal>
      </Container>
    </section>
  );
}
