import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/faq";

interface FaqProps {
  headline: string;
  faqs: readonly FaqItem[];
}

export function Faq({ headline, faqs }: FaqProps) {
  return (
    <section id="faq" className="py-section scroll-mt-24">
      <div className="container-narrow">
        <h2 className="font-headline-lg text-on-surface text-balance">{headline}</h2>

        <div className="mt-10 divide-y divide-outline-variant/60 border-y border-outline-variant/60">
          {faqs.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-on-surface">
                <h3 className="font-title-lg">{item.question}</h3>
                <Plus
                  className="size-5 shrink-0 [stroke:url(#canopy-icon)] transition-transform duration-300 group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="font-body-md text-on-surface-variant mt-3 max-w-2xl text-pretty">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
