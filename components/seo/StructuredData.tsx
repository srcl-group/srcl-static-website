import { CONTACT, SERVICES } from "@/lib/content";
import { FAQS } from "@/lib/faq";
import { SITE_URL } from "@/lib/seo";

/**
 * Serialize for inline <script>. Escapes `<` so a stray "</script>" in the
 * data can never close the tag early. Data here is all static (no user input).
 */
function ldJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * JSON-LD structured data for AI search and rich results. Emits three graphs:
 * a ProfessionalService (the organization), an ItemList of the services, and
 * a FAQPage mirroring the visible FAQ (both read from `lib/faq.ts`, so they
 * cannot drift). Rendered from a Server Component into the static HTML.
 */
export function StructuredData() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: "Sustainable Research and Consultancy Ltd.",
    alternateName: "SRCL",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/brand/srcl-main-logo.webp`,
    image: `${SITE_URL}/assets/hero/impact-assessment-1.jpg`,
    description:
      "SRCL is a Dhaka-based environmental research and engineering consultancy founded in 2014, delivering environmental impact assessment, river and natural resource management, geoinformatics, climate and disaster resilience, and infrastructure advisory across Bangladesh.",
    slogan: CONTACT.tagline,
    foundingDate: "2014",
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Al-Amin Millennium Tower, Suite A11, 75-76 Kakrail",
      addressLocality: "Dhaka",
      postalCode: "1217",
      addressCountry: "BD",
    },
    areaServed: {
      "@type": "Country",
      name: "Bangladesh",
    },
    founder: [
      { "@type": "Person", name: "Jubaida Akhter" },
      { "@type": "Person", name: "Abu Jubayer" },
    ],
    knowsAbout: SERVICES.map((s) => s.title),
  };

  const serviceList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SRCL services",
    itemListElement: SERVICES.map((service, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.blurb,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: "Bangladesh",
      },
    })),
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(serviceList) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(faqPage) }}
      />
    </>
  );
}
