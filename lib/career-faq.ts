import type { FaqItem } from "./faq";

/**
 * Career-specific FAQ, kept separate from the global site FAQ dataset
 * (lib/faq.ts) so the two never mix on the wrong page.
 */
export const CAREER_FAQS: readonly FaqItem[] = [
  {
    question: "How can I apply?",
    answer: "Through the online form on this site, or by emailing your CV directly to our HR team.",
  },
  {
    question: "Can fresh graduates apply?",
    answer: "Yes, for internship and junior-level positions.",
  },
  {
    question: "Are field-based jobs available?",
    answer: "Yes, project-based field opportunities are regularly available, including enumerator and survey roles.",
  },
  {
    question: "Can I submit my CV without a specific vacancy being open?",
    answer: "Yes, through the Talent Pool section, which we keep on file for future openings.",
  },
  {
    question: "Does SRCL offer internships?",
    answer: "Yes, based on project need and availability, across GIS, environment, research, and field survey work.",
  },
];
