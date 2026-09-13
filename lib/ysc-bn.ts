/**
 * Bangla versions of structured content arrays from lib/ysc.ts.
 * Only copy that appears in visible JSX is translated here.
 * Person names and institution names stay in English (see lib/content-bn.ts convention).
 */
import type {
  YscCategory,
  YscWhyCard,
  YscProcessStep,
  YscWinner,
  YscJuryMember,
  YscFinalist,
  YscAwardTier,
} from "./ysc";
import type { Stat } from "./content";

export const YSC_CATEGORIES_BN: readonly YscCategory[] = [
  { title: "স্কুল ক্যাটাগরি", description: "তরুণ শিক্ষার্থীদের জন্য সৃজনশীল টেকসই ধারণা।" },
  { title: "কলেজ ক্যাটাগরি", description: "পরিবেশ, জলবায়ু ও সমাজবিষয়ক বাস্তবসম্মত সমাধান।" },
  { title: "আইডিয়া পিচ", description: "সম্ভাব্য, উদ্ভাবনী ও প্রভাব-ভিত্তিক সমাধান।" },
  { title: "গবেষণা প্রস্তাব", description: "উন্নয়ন চ্যালেঞ্জের জন্য গবেষণাভিত্তিক সমাধান।" },
];

export const YSC_WHY_CARDS_BN: readonly YscWhyCard[] = [
  {
    icon: "💡",
    title: "সুযোগ",
    description:
      "তরুণদের সৃজনশীল টেকসই ধারণা থাকে, কিন্তু তা উপস্থাপন, পরিমার্জন ও যাচাইয়ের জন্য প্রায়ই একটি বিশ্বাসযোগ্য মঞ্চ প্রয়োজন।",
  },
  {
    icon: "🌱",
    title: "মঞ্চ",
    description:
      "YSC শিক্ষার্থী ও নবীন পেশাজীবীদের অনলাইনে ধারণা, পিচ, গবেষণা প্রস্তাব ও ফটো স্টোরি জমা দেওয়ার আমন্ত্রণ জানায়।",
  },
  {
    icon: "🏆",
    title: "স্বীকৃতি",
    description:
      "নির্বাচিত অংশগ্রহণকারীরা বিশেষজ্ঞ পর্যালোচনা, ফাইনালিস্ট এক্সপোজার, পুরস্কার, সার্টিফিকেট ও ভবিষ্যৎ শেখার সুযোগ পান।",
  },
];

export const YSC_PROCESS_STEPS_BN: readonly YscProcessStep[] = [
  { step: 1, title: "অনলাইনে নিবন্ধন", description: "নির্ধারিত সময়ের মধ্যে জমা দিন" },
  { step: 2, title: "কাজ জমা দিন", description: "প্রবন্ধ, পিচ, প্রস্তাব বা গল্প" },
  { step: 3, title: "যাচাই ও সংক্ষিপ্ত তালিকা", description: "প্রাসঙ্গিকতা, মৌলিকত্ব, প্রভাব" },
  { step: 4, title: "চূড়ান্ত পিচ", description: "শীর্ষ ফাইনালিস্টরা জুরির সামনে উপস্থাপন করে" },
  { step: 5, title: "পুরস্কার", description: "বিজয়ীরা স্বীকৃতি পান" },
];

export const YSC_2025_STATS_BN: readonly Stat[] = [
  { value: 900, suffix: "+", label: "জমা" },
  { value: 4, label: "ক্যাটাগরি" },
  { value: 8, label: "ফাইনালিস্ট" },
  { value: 4, label: "বিজয়ী" },
];

export const YSC_2025_WINNERS_BN: readonly YscWinner[] = [
  {
    category: "স্কুল",
    name: "Adib Nur",
    institution: "Birshrestha Noor Mohammad Public School & College",
    photo: "/assets/ysc/winner-school.webp",
  },
  {
    category: "কলেজ",
    name: "Sinthia Faruk Tonima",
    institution: "Adamjee Cantonment College",
    photo: "/assets/ysc/winner-college.webp",
  },
  {
    category: "আইডিয়া পিচ",
    name: "Sadia Afroz",
    institution: "Khulna University",
    photo: "/assets/ysc/winner-idea-pitch.webp",
  },
  {
    category: "গবেষণা প্রস্তাব",
    name: "Md. Abu Darda",
    institution: "Sylhet Agricultural University",
    photo: "/assets/ysc/winner-research.webp",
  },
];

export const YSC_2025_JURY_BN: readonly YscJuryMember[] = [
  {
    name: "Prof. Dr. Ahmad Kamruzzaman Majumder",
    initials: "AK",
    bio: "পরিবেশ বিজ্ঞানী; প্রতিষ্ঠাতা ও পরিচালক, CAPS; ডীন, বিজ্ঞান অনুষদ, স্ট্যামফোর্ড বিশ্ববিদ্যালয় বাংলাদেশ।",
  },
  {
    name: "Engr. Shahadat Hossain",
    initials: "SH",
    bio: "পানি ও স্যানিটেশন বিশেষজ্ঞ, ADB; প্রতিষ্ঠাতা ও সিইও, O.CREEDS Ltd.",
  },
  {
    name: "Mr. Sk Abu Jahid",
    initials: "AJ",
    bio: "পরিবেশ বিষয়ক শিক্ষাবিদ ও দুর্যোগ নীতি বিশেষজ্ঞ।",
  },
];

export const YSC_2025_FINALISTS_BN: readonly YscFinalist[] = [
  { category: "স্কুল", name: "Adib Nur", institution: "Birshrestha Noor Mohammad Public College" },
  { category: "স্কুল", name: "Minhaj Abedin Jidan", institution: "Jatrabari Ideal School & College" },
  { category: "কলেজ", name: "S M Safwan Sanzari", institution: "Notre Dame College" },
  { category: "কলেজ", name: "Sinthia Faruk Tonima", institution: "Adamjee Cantonment College" },
  { category: "আইডিয়া পিচ", name: "Sadia Afroj", institution: "Khulna University" },
  { category: "আইডিয়া পিচ", name: "Samira Mostofa Maeesha", institution: "Khulna University" },
  { category: "গবেষণা প্রস্তাব", name: "Md. Abu Darda", institution: "Sylhet Agricultural University" },
  { category: "গবেষণা প্রস্তাব", name: "Saif Md. Rifat Ullah", institution: "Bangladesh Agricultural University" },
];

export const YSC_2025_AWARDS_BN: readonly YscAwardTier[] = [
  { title: "শীর্ষ ৪ বিজয়ী", description: "পুরস্কারের অর্থ, ক্রেস্ট, সার্টিফিকেট, টি-শার্ট" },
  { title: "শীর্ষ ৮ ফাইনালিস্ট", description: "বিশেষ স্বীকৃতি ও ফাইনালিস্ট এক্সপোজার" },
  { title: "শীর্ষ ১৬", description: "সরকারি সার্টিফিকেট ও SRCL স্বীকৃতি" },
  { title: "সকল নির্বাচিত", description: "ভবিষ্যৎ কর্মশালা ও প্রশিক্ষণে প্রবেশাধিকার" },
];
