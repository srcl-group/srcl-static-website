import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

interface QuickLink {
  label: string;
  meta: string;
  href: string;
}

interface QuickLinksProps {
  heading: string;
  items: readonly QuickLink[];
}

/** Big heading left, hairline-ruled link rows right. */
export function QuickLinks({ heading, items }: QuickLinksProps) {
  return (
    <section className="pb-section">
      <Container>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display-md text-on-surface">{heading}</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <ul className="border-t border-outline-variant/70">
              {items.map((item) => (
                <li key={item.label} className="border-b border-outline-variant/70">
                  <a
                    href={item.href}
                    className="group flex items-center justify-between gap-6 py-6"
                  >
                    <span className="font-title-lg text-primary transition-colors duration-250 group-hover:text-on-primary-container">
                      {item.label}
                    </span>
                    <span className="flex items-center gap-5">
                      <span className="font-body-sm text-on-surface-variant">{item.meta}</span>
                      <span className="arrow-btn group-hover:border-primary group-hover:text-primary">
                        <ArrowRight className="size-4" aria-hidden />
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
