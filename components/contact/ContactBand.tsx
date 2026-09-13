import Image from "next/image";
import { Mail, MessageCircle, ArrowRight, Clock, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CONTACT } from "@/lib/content";

interface ContactBandProps {
  eyebrow: string;
  headline: string;
  lead: string;
  emailCta: string;
  whatsappCta: string;
  responsePromise: string;
}

/** Strip everything but digits so the wa.me deep link is well-formed. */
const whatsappHref = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`;

/**
 * Full-bleed engagement band adapted from the ActionAid second section: a
 * photographic field backdrop with a floating action card. SRCL has no
 * donations, so the card drives project enquiries via email and WhatsApp.
 */
export function ContactBand({
  eyebrow,
  headline,
  lead,
  emailCta,
  whatsappCta,
  responsePromise,
}: ContactBandProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/assets/projects/iga-women-training.jpg"
        alt="SRCL field team working with a community in Bangladesh."
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      {/* Base scrim: keeps text legible, photo whispers through on the right. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep/95 via-forest-deep/80 to-forest-deep/45"
      />
      {/* Top scrim: resolves the seam with the photographic hero above into a
          clean deep-forest band, then fades into the image. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-2/5 bg-gradient-to-b from-forest-deep to-transparent"
      />
      {/* Leaf seam marker: the Canopy accent draws a crisp, intentional boundary. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-canopy-gradient" />

      <div className="container-canopy py-section">
        <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-2">
          <Reveal>
            <p className="font-label-caps text-primary-fixed-dim uppercase">{eyebrow}</p>
            <h2 className="font-display-md text-white mt-5 max-w-xl text-balance">{headline}</h2>
            <p className="font-body-lg text-inverse-on-surface/85 mt-5 max-w-xl text-pretty">{lead}</p>
          </Reveal>

          <Reveal delay={0.1} className="lg:justify-self-end">
            <div className="w-full max-w-md rounded-2xl bg-surface p-8 shadow-xl ring-1 ring-black/5 sm:p-9">
              <p className="font-title-lg text-on-surface">{CONTACT.tagline}</p>
              <p className="font-body-sm text-on-surface-variant mt-2">{CONTACT.email}</p>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="group inline-flex items-center justify-between gap-3 rounded-xl bg-primary px-5 py-3.5 text-on-primary transition-colors duration-250 hover:bg-secondary"
                >
                  <span className="inline-flex items-center gap-3 font-label-caps">
                    <Mail className="size-5 shrink-0" aria-hidden />
                    {emailCta}
                  </span>
                  <ArrowRight className="size-4 shrink-0 transition-transform duration-250 group-hover:translate-x-1" aria-hidden />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between gap-3 rounded-xl border border-outline px-5 py-3.5 text-on-surface transition-colors duration-250 hover:border-primary hover:text-primary"
                >
                  <span className="inline-flex items-center gap-3 font-label-caps">
                    <MessageCircle className="size-5 shrink-0" aria-hidden />
                    {whatsappCta}
                  </span>
                  <ArrowRight className="size-4 shrink-0 transition-transform duration-250 group-hover:translate-x-1" aria-hidden />
                </a>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 border-t border-outline-variant/60 pt-5">
                <p className="font-body-sm text-on-surface inline-flex items-center gap-2.5">
                  <Clock className="size-4 shrink-0 text-primary" aria-hidden />
                  {responsePromise}
                </p>
                <p className="font-body-sm text-on-surface-variant inline-flex items-start gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-on-surface-variant/70" aria-hidden />
                  <span className="leading-relaxed">{CONTACT.address}</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
