/**
 * Single source of truth for the FAQ. Consumed by both the visible
 * `Faq` component and the `FAQPage` JSON-LD in `StructuredData`, so the
 * rendered accordion and the structured data can never drift apart.
 * Answer-first phrasing (direct factual sentence first) for AI-search extraction.
 */

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: readonly FaqItem[] = [
  {
    question: "What is SRCL?",
    answer:
      "SRCL (Sustainable Research and Consultancy Ltd.) is a Dhaka-based environmental research and engineering consultancy founded in 2014. It brings together environmental scientists, GIS specialists, and engineers to deliver impact assessments, river and natural resource management, geoinformatics, and infrastructure advisory across Bangladesh.",
  },
  {
    question: "What services does SRCL provide?",
    answer:
      "SRCL provides seven core services: Environmental Impact Assessment (EIA and IEE), river and natural resource management, geoinformatics and GIS, nature conservation, climate change adaptation, disaster risk management, and building and infrastructure advisory.",
  },
  {
    question: "Where is SRCL located?",
    answer:
      "SRCL is headquartered at Al-Amin Millennium Tower, Suite A11, 75-76 Kakrail, Dhaka-1217, Bangladesh. The firm works on projects nationwide across Bangladesh.",
  },
  {
    question: "Who are SRCL's clients?",
    answer:
      "SRCL works with government agencies including the Roads and Highways Department (RHD), Local Government Engineering Department (LGED), Public Works Department (PWD), and the Department of Public Health Engineering (DPHE), as well as international partners such as the World Bank and UNDP.",
  },
  {
    question: "What is an Environmental Impact Assessment and does SRCL conduct them?",
    answer:
      "An Environmental Impact Assessment (EIA) is a structured study of how a proposed project will affect the environment before it is built. SRCL conducts EIA and Initial Environmental Examination (IEE) studies grounded in field data, allowing major infrastructure and development to proceed responsibly.",
  },
  {
    question: "Does SRCL work with government and international development agencies?",
    answer:
      "Yes. SRCL regularly delivers projects for Bangladeshi government departments and for international funders and development agencies including the World Bank, UNDP, and IFAD, meeting their environmental and social safeguard requirements.",
  },
  {
    question: "How many projects has SRCL completed?",
    answer:
      "SRCL has completed 256 projects over more than a decade, with several more ongoing, spanning environmental assessment, geoinformatics, water and sanitation, natural resources, and national infrastructure.",
  },
  {
    question: "How do I contact SRCL?",
    answer:
      "You can contact SRCL by email at srcl.group.bd@gmail.com or by phone at +880 1711459532. The office is located at Al-Amin Millennium Tower, Suite A11, 75-76 Kakrail, Dhaka-1217, Bangladesh.",
  },
];
