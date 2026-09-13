import type { Metadata } from "next";
import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { CONTACT } from "@/lib/content";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    title: "Contact",
    description:
      "Contact SRCL (Sustainable Research and Consultancy Ltd.) in Kakrail, Dhaka. Email srcl.group.bd@gmail.com or call +880 1711459532.",
    path: `/${lang}/contact`,
  });
}

export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.contact;

  const mapQuery = encodeURIComponent(CONTACT.address);

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Sustainable Research and Consultancy Ltd.",
    url: SITE_URL,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Al-Amin Millennium Tower, Suite A11, 75-76 Kakrail",
      addressLocality: "Dhaka",
      postalCode: "1217",
      addressCountry: "BD",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT.email,
      telephone: CONTACT.phone,
      areaServed: "BD",
    },
  }).replace(/</g, "\\u003c");

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[{ label: lang === "bn" ? "যোগাযোগ" : "Contact" }]}
      />

      <section className="py-section">
        <Container>
          <div className="grid gap-x-12 gap-y-14 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="font-headline-md text-on-surface">
                {lang === "bn" ? "আমাদের বার্তা পাঠান" : "Send us a message"}
              </h2>
              <div className="mt-8 max-w-xl">
                <ContactForm />
              </div>
            </div>

            <aside className="space-y-8">
              <div>
                <h2 className="font-label-caps text-on-surface-variant/70">
                  {lang === "bn" ? "সরাসরি যোগাযোগ করুন" : "Reach us directly"}
                </h2>
                <ul className="mt-5 space-y-4">
                  <ContactRow icon={<Mail className="size-5" aria-hidden />} href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                  </ContactRow>
                  <ContactRow icon={<Phone className="size-5" aria-hidden />} href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>
                    {CONTACT.phone}
                  </ContactRow>
                  <ContactRow icon={<MessageCircle className="size-5" aria-hidden />} href={`https://wa.me/${CONTACT.whatsapp.replace(/[^\d]/g, "")}`}>
                    WhatsApp · {CONTACT.whatsapp}
                  </ContactRow>
                  <li className="flex items-start gap-4">
                    <span className="mt-0.5 text-primary">
                      <MapPin className="size-5" aria-hidden />
                    </span>
                    <span className="font-body-md text-on-surface">{CONTACT.address}</span>
                  </li>
                </ul>
              </div>

              <div className="overflow-hidden rounded-lg border border-outline-variant/50">
                <iframe
                  title="SRCL office location on the map"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0"
                />
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </main>
  );
}

function ContactRow({
  icon,
  href,
  children,
}: {
  icon: React.ReactNode;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a href={href} className="flex items-center gap-4 text-on-surface transition-colors hover:text-primary">
        <span className="text-primary">{icon}</span>
        <span className="font-body-md">{children}</span>
      </a>
    </li>
  );
}
