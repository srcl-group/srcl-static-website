/**
 * Youth Sustainability Challenge (YSC) content: program-level info plus
 * YSC-2025 results (winners, jury, finalists, awards). Pure data (RSC-safe).
 * Asset paths resolve against /public.
 */
import type { Stat } from "./content";

export interface YscCategory {
  title: string;
  description: string;
}

export const YSC_CATEGORIES: readonly YscCategory[] = [
  { title: "School Category", description: "Creative sustainability ideas for young learners." },
  { title: "College Category", description: "Practical solutions on environment, climate and society." },
  { title: "Idea Pitch", description: "Feasible, innovative and impact-oriented solutions." },
  { title: "Research Proposal", description: "Research-based solutions for development challenges." },
];

export interface YscWhyCard {
  /** Emoji glyph, rendered directly (no icon-key mapping needed). */
  icon: string;
  title: string;
  description: string;
}

export const YSC_WHY_CARDS: readonly YscWhyCard[] = [
  {
    icon: "💡",
    title: "The Opportunity",
    description:
      "Young people have creative sustainability ideas, but often need a credible platform to present, refine and validate them.",
  },
  {
    icon: "🌱",
    title: "The Platform",
    description:
      "YSC invites students and early professionals to submit ideas, pitches, research proposals and photo stories online.",
  },
  {
    icon: "🏆",
    title: "The Recognition",
    description:
      "Selected participants receive expert review, finalist exposure, awards, certificates and future learning opportunities.",
  },
];

export interface YscProcessStep {
  step: number;
  title: string;
  description: string;
}

export const YSC_PROCESS_STEPS: readonly YscProcessStep[] = [
  { step: 1, title: "Register Online", description: "Submit within deadline" },
  { step: 2, title: "Submit Work", description: "Essay, pitch, proposal or story" },
  { step: 3, title: "Screen & Shortlist", description: "Relevance, originality, impact" },
  { step: 4, title: "Final Pitch", description: "Top finalists present to jury" },
  { step: 5, title: "Awards", description: "Winners receive recognition" },
];

/** News outlet names that covered YSC. Locale-invariant proper nouns. */
export const YSC_MEDIA_OUTLETS: readonly string[] = [
  "Dhaka Mail",
  "BVNEWS24",
  "Daily Sun",
  "Jamuna TV",
  "News24bd",
  "Daily Inqilab",
  "Prime TV",
];

export const YSC_2025_STATS: readonly Stat[] = [
  { value: 900, suffix: "+", label: "Submissions" },
  { value: 4, label: "Categories" },
  { value: 8, label: "Finalists" },
  { value: 4, label: "Winners" },
];

export interface YscWinner {
  category: string;
  name: string;
  institution: string;
  /** Path under /public. */
  photo: string;
}

export const YSC_2025_WINNERS: readonly YscWinner[] = [
  {
    category: "School",
    name: "Adib Nur",
    institution: "Birshrestha Noor Mohammad Public School & College",
    photo: "/assets/ysc/winner-school.webp",
  },
  {
    category: "College",
    name: "Sinthia Faruk Tonima",
    institution: "Adamjee Cantonment College",
    photo: "/assets/ysc/winner-college.webp",
  },
  {
    category: "Idea Pitch",
    name: "Sadia Afroz",
    institution: "Khulna University",
    photo: "/assets/ysc/winner-idea-pitch.webp",
  },
  {
    category: "Research Proposal",
    name: "Md. Abu Darda",
    institution: "Sylhet Agricultural University",
    photo: "/assets/ysc/winner-research.webp",
  },
];

export interface YscJuryMember {
  name: string;
  /** Two-letter avatar initials. */
  initials: string;
  bio: string;
}

export const YSC_2025_JURY: readonly YscJuryMember[] = [
  {
    name: "Prof. Dr. Ahmad Kamruzzaman Majumder",
    initials: "AK",
    bio: "Environmental scientist; Founder & Director, CAPS; Dean, Faculty of Science, Stamford University Bangladesh.",
  },
  {
    name: "Engr. Shahadat Hossain",
    initials: "SH",
    bio: "Water and sanitation expert, ADB; Founder & CEO, O.CREEDS Ltd.",
  },
  {
    name: "Mr. Sk Abu Jahid",
    initials: "AJ",
    bio: "Environmental academician and disaster policy specialist.",
  },
];

export interface YscFinalist {
  category: string;
  name: string;
  institution: string;
}

export const YSC_2025_FINALISTS: readonly YscFinalist[] = [
  { category: "School", name: "Adib Nur", institution: "Birshrestha Noor Mohammad Public College" },
  { category: "School", name: "Minhaj Abedin Jidan", institution: "Jatrabari Ideal School & College" },
  { category: "College", name: "S M Safwan Sanzari", institution: "Notre Dame College" },
  { category: "College", name: "Sinthia Faruk Tonima", institution: "Adamjee Cantonment College" },
  { category: "Idea Pitch", name: "Sadia Afroj", institution: "Khulna University" },
  { category: "Idea Pitch", name: "Samira Mostofa Maeesha", institution: "Khulna University" },
  { category: "Research Proposal", name: "Md. Abu Darda", institution: "Sylhet Agricultural University" },
  { category: "Research Proposal", name: "Saif Md. Rifat Ullah", institution: "Bangladesh Agricultural University" },
];

export interface YscAwardTier {
  title: string;
  description: string;
}

export const YSC_2025_AWARDS: readonly YscAwardTier[] = [
  { title: "Top 4 Winners", description: "Prize money, crest, certificate, T-shirt" },
  { title: "Top 8 Finalists", description: "Special recognition and finalist exposure" },
  { title: "Top 16", description: "Official certificate and SRCL recognition" },
  { title: "All Selected", description: "Future workshops and training access" },
];
