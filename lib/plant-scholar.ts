// Structured content for the Plant Scholar flagship page. Locale-paired
// (En/Bn suffix) fields follow the pattern in lib/impact-programs.ts.
// Section headings, eyebrows, and labels live in dict.pages.plantScholar
// instead — this file is content, not chrome.

const A = "/assets/plant-scholar/";

export interface ProcessStep {
  n: number;
  icon: string;
  titleEn: string;
  titleBn: string;
  bodyEn: string;
  bodyBn: string;
}

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    n: 1,
    icon: "Users",
    titleEn: "Select Scholars",
    titleBn: "স্কলার নির্বাচন",
    bodyEn: "Students and youth are selected from schools, colleges, universities, districts and communities.",
    bodyBn: "স্কুল, কলেজ, বিশ্ববিদ্যালয়, জেলা ও কমিউনিটি থেকে শিক্ষার্থী ও তরুণদের নির্বাচন করা হয়।",
  },
  {
    n: 2,
    icon: "Sprout",
    titleEn: "Distribute Saplings",
    titleBn: "চারা বিতরণ",
    bodyEn: "Each scholar receives a suitable tree sapling with care instructions and guidelines.",
    bodyBn: "প্রতিটি স্কলার পরিচর্যার নির্দেশনাসহ একটি উপযুক্ত গাছের চারা পায়।",
  },
  {
    n: 3,
    icon: "MapPin",
    titleEn: "Plant & Geo-tag",
    titleBn: "রোপণ ও জিও-ট্যাগ",
    bodyEn: "Trees are planted and geo-tagged with location, species and scholar information.",
    bodyBn: "গাছ রোপণ করা হয় এবং অবস্থান, প্রজাতি ও স্কলারের তথ্যসহ জিও-ট্যাগ করা হয়।",
  },
  {
    n: 4,
    icon: "Smartphone",
    titleEn: "Care & Report",
    titleBn: "পরিচর্যা ও রিপোর্ট",
    bodyEn: "Scholars submit photo updates and care reports periodically through the mobile app.",
    bodyBn: "স্কলাররা মোবাইল অ্যাপের মাধ্যমে নিয়মিত ছবি ও পরিচর্যার প্রতিবেদন জমা দেয়।",
  },
  {
    n: 5,
    icon: "Satellite",
    titleEn: "Monitor Survival",
    titleBn: "টিকে থাকা পর্যবেক্ষণ",
    bodyEn: "SRCL and partners monitor survival, growth and care quality via GIS / SAT-MRV.",
    bodyBn: "SRCL ও অংশীদাররা GIS / SAT-MRV এর মাধ্যমে টিকে থাকা, বৃদ্ধি ও পরিচর্যার মান পর্যবেক্ষণ করে।",
  },
  {
    n: 6,
    icon: "GraduationCap",
    titleEn: "Award Scholarship",
    titleBn: "বৃত্তি প্রদান",
    bodyEn: "Successful care and survival are recognized through “বৃক্ষ বৃত্তি” or Plant Scholarship.",
    bodyBn: "সফল পরিচর্যা ও টিকে থাকা “বৃক্ষ বৃত্তি” বা প্ল্যান্ট স্কলারশিপের মাধ্যমে স্বীকৃত হয়।",
  },
  {
    n: 7,
    icon: "TrendingUp",
    titleEn: "Generate Impact Data",
    titleBn: "প্রভাব উপাত্ত তৈরি",
    bodyEn: "Supports ESG, CSR, carbon reporting and SDG contribution.",
    bodyBn: "ESG, CSR, কার্বন রিপোর্টিং ও SDG অবদানে সহায়তা করে।",
  },
] as const;

export interface WhyCard {
  icon: string;
  titleEn: string;
  titleBn: string;
  bodyEn: string;
  bodyBn: string;
}

export const WHY_CARDS: readonly WhyCard[] = [
  {
    icon: "AlertCircle",
    titleEn: "The Problem",
    titleBn: "সমস্যা",
    bodyEn: "Many plantation campaigns end on planting day. Without ownership and monitoring, many trees do not survive.",
    bodyBn: "অনেক বৃক্ষরোপণ কর্মসূচি রোপণের দিনেই শেষ হয়ে যায়। মালিকানা ও পর্যবেক্ষণ ছাড়া অনেক গাছ টিকে থাকে না।",
  },
  {
    icon: "Lightbulb",
    titleEn: "The Innovation",
    titleBn: "উদ্ভাবন",
    bodyEn: "Each selected youth becomes a Plant Scholar and takes responsibility for planting, caring, reporting and protecting trees.",
    bodyBn: "নির্বাচিত প্রতিটি তরুণ একজন প্ল্যান্ট স্কলার হয়ে ওঠে এবং গাছ রোপণ, পরিচর্যা, রিপোর্টিং ও সুরক্ষার দায়িত্ব নেয়।",
  },
  {
    icon: "Award",
    titleEn: "The Reward",
    titleBn: "পুরস্কার",
    bodyEn: "Successful care and survival are recognized through “বৃক্ষ বৃত্তি” or Plant Scholarship.",
    bodyBn: "সফল পরিচর্যা ও টিকে থাকা “বৃক্ষ বৃত্তি” বা প্ল্যান্ট স্কলারশিপের মাধ্যমে স্বীকৃত হয়।",
  },
] as const;

export interface TrackingItem {
  icon: string;
  labelEn: string;
  labelBn: string;
  bodyEn: string;
  bodyBn: string;
}

export const TRACKING_ITEMS: readonly TrackingItem[] = [
  { icon: "MapPin", labelEn: "Location", labelBn: "অবস্থান", bodyEn: "Exact GPS location of each tree.", bodyBn: "প্রতিটি গাছের সঠিক জিপিএস অবস্থান।" },
  { icon: "Leaf", labelEn: "Species", labelBn: "প্রজাতি", bodyEn: "Scientific and local names.", bodyBn: "বৈজ্ঞানিক ও স্থানীয় নাম।" },
  { icon: "ClipboardList", labelEn: "Care Reports", labelBn: "পরিচর্যা প্রতিবেদন", bodyEn: "Regular updates from scholars.", bodyBn: "স্কলারদের কাছ থেকে নিয়মিত হালনাগাদ।" },
  { icon: "Activity", labelEn: "Survival Status", labelBn: "টিকে থাকার অবস্থা", bodyEn: "Alive, at-risk or not surviving.", bodyBn: "জীবিত, ঝুঁকিপূর্ণ বা টিকে নেই।" },
  { icon: "Wind", labelEn: "Impact", labelBn: "প্রভাব", bodyEn: "CO₂ sequestration estimation.", bodyBn: "CO₂ শোষণের প্রাক্কলন।" },
] as const;

export interface Pillar {
  icon: string;
  titleEn: string;
  titleBn: string;
  bodyEn: string;
  bodyBn: string;
}

export const IMPACT_PILLARS: readonly Pillar[] = [
  { icon: "ShieldCheck", titleEn: "Tree Survival", titleBn: "গাছের টিকে থাকা", bodyEn: "Focus on care, growth and long-term protection.", bodyBn: "পরিচর্যা, বৃদ্ধি ও দীর্ঘমেয়াদি সুরক্ষার উপর গুরুত্ব।" },
  { icon: "Users", titleEn: "Youth Leadership", titleBn: "তরুণ নেতৃত্ব", bodyEn: "Builds a responsible, climate-aware youth network.", bodyBn: "একটি দায়িত্বশীল, জলবায়ু-সচেতন তরুণ নেটওয়ার্ক গড়ে তোলে।" },
  { icon: "Database", titleEn: "Climate Data", titleBn: "জলবায়ু উপাত্ত", bodyEn: "Supports carbon sequestration and environmental reporting.", bodyBn: "কার্বন শোষণ ও পরিবেশগত রিপোর্টিংয়ে সহায়তা করে।" },
  { icon: "Handshake", titleEn: "Partnership Value", titleBn: "অংশীদারিত্বের মূল্য", bodyEn: "Creates CSR, ESG and future carbon-credit-aligned opportunities.", bodyBn: "CSR, ESG এবং ভবিষ্যৎ কার্বন-ক্রেডিট সংশ্লিষ্ট সুযোগ তৈরি করে।" },
] as const;

export interface Sdg {
  number: number;
  colorClass: string;
  labelEn: string;
  labelBn: string;
}

/** Plain colored tiles (not the official UN SDG icon set, which is licensed). */
export const SDGS: readonly Sdg[] = [
  { number: 4, colorClass: "bg-[#C5192D]", labelEn: "Quality Education", labelBn: "মানসম্মত শিক্ষা" },
  { number: 13, colorClass: "bg-[#3F7E44]", labelEn: "Climate Action", labelBn: "জলবায়ু কর্মপরিকল্পনা" },
  { number: 15, colorClass: "bg-[#56C02B]", labelEn: "Life on Land", labelBn: "স্থলজ জীবন" },
  { number: 17, colorClass: "bg-[#19486A]", labelEn: "Partnerships for the Goals", labelBn: "লক্ষ্য অর্জনে অংশীদারিত্ব" },
] as const;

export interface PartnerType {
  icon: string;
  titleEn: string;
  titleBn: string;
}

export const PARTNER_TYPES: readonly PartnerType[] = [
  { icon: "Handshake", titleEn: "CSR Partnership", titleBn: "সিএসআর অংশীদারিত্ব" },
  { icon: "GraduationCap", titleEn: "School / University Partnership", titleBn: "স্কুল / বিশ্ববিদ্যালয় অংশীদারিত্ব" },
  { icon: "Satellite", titleEn: "GIS & Monitoring Partnership", titleBn: "জিআইএস ও পর্যবেক্ষণ অংশীদারিত্ব" },
  { icon: "Landmark", titleEn: "Climate Finance / Carbon Partnership", titleBn: "জলবায়ু অর্থায়ন / কার্বন অংশীদারিত্ব" },
] as const;

export interface Official {
  roleEn: string;
  roleBn: string;
  name: string;
  detailEn: string;
  detailBn: string;
}

export const LAUNCH_OFFICIALS: readonly Official[] = [
  {
    roleEn: "Chief Guest",
    roleBn: "প্রধান অতিথি",
    name: "Professor Dr. Abdus Salam",
    detailEn: "Pro-Vice Chancellor (Education), University of Dhaka",
    detailBn: "প্রো-ভাইস চ্যান্সেলর (শিক্ষা), ঢাকা বিশ্ববিদ্যালয়",
  },
  {
    roleEn: "Chair",
    roleBn: "সভাপতি",
    name: "Professor Dr. Ahmad Kamruzzaman Majumder",
    detailEn: "Dean, Faculty of Science, SUB · Founder-Chair, CAPS",
    detailBn: "ডিন, বিজ্ঞান অনুষদ, এসইউবি · প্রতিষ্ঠাতা-সভাপতি, ক্যাপস",
  },
  {
    roleEn: "Keynote Speaker",
    roleBn: "মূল বক্তা",
    name: "Abu Jubayer",
    detailEn: "Managing Director, SRCL",
    detailBn: "ব্যবস্থাপনা পরিচালক, এসআরসিএল",
  },
  {
    roleEn: "Partners",
    roleBn: "অংশীদার",
    name: "CAPS · Climate Frontiers · FLOWER",
    detailEn: "",
    detailBn: "",
  },
] as const;

export interface Organizer {
  name: string;
  logo: string;
}

export const ORGANIZER: Organizer = { name: "SRCL", logo: `${A}logo-srcl.png` };

export const CO_ORGANIZERS: readonly Organizer[] = [
  { name: "Climate Frontier", logo: `${A}logo-climate-frontier.png` },
  { name: "CAPS", logo: `${A}logo-caps.png` },
  { name: "FLOWER", logo: `${A}logo-flower.png` },
] as const;

export const HERO_IMAGES = {
  main: `${A}hero-1.jpg`,
  inset1: `${A}hero-2.jpg`,
  inset2: `${A}hero-3.jpg`,
} as const;

export interface GalleryPhoto {
  src: string;
  captionEn: string;
  captionBn: string;
}

export const LAUNCH_GALLERY: readonly GalleryPhoto[] = [
  { src: `${A}gallery-1.jpg`, captionEn: "Tree plantation ceremony", captionBn: "বৃক্ষরোপণ অনুষ্ঠান" },
  { src: `${A}gallery-2.jpg`, captionEn: "Launch session at Jatiya Press Club", captionBn: "জাতীয় প্রেসক্লাবে উদ্বোধনী অধিবেশন" },
  { src: `${A}gallery-3.jpg`, captionEn: "Plant distribution to young participants", captionBn: "তরুণ অংশগ্রহণকারীদের মাঝে চারা বিতরণ" },
  { src: `${A}gallery-4.jpg`, captionEn: "Keynote presentation by Abu Jubayer", captionBn: "আবু জুবায়েরের মূল বক্তব্য" },
  { src: `${A}gallery-5.jpg`, captionEn: "Group photo with participants", captionBn: "অংশগ্রহণকারীদের সাথে গ্রুপ ছবি" },
  { src: `${A}gallery-6.jpg`, captionEn: "Media presence and coverage", captionBn: "গণমাধ্যমের উপস্থিতি ও সংবাদ কভারেজ" },
] as const;

export type MediaType = "online" | "tv" | "social";

export const MEDIA_TYPES: readonly MediaType[] = ["online", "tv", "social"] as const;

export const MEDIA_TYPE_LABELS_EN: Record<MediaType, string> = {
  online: "Online News",
  tv: "TV / Video",
  social: "Social Media",
};

export const MEDIA_TYPE_LABELS_BN: Record<MediaType, string> = {
  online: "অনলাইন সংবাদ",
  tv: "টিভি / ভিডিও",
  social: "সোশ্যাল মিডিয়া",
};

export interface MediaCoverage {
  rank: number;
  outlet: string;
  logo?: string;
  title: string;
  url: string;
  type: MediaType;
}

/** Real published coverage, from section 7/Plant_Scholar_Media_Coverage_Table.xlsx. Titles are in their original publication language and are not translated per-locale. */
export const MEDIA_COVERAGE: readonly MediaCoverage[] = [
  { rank: 1, outlet: "Dhaka Mail", logo: `${A}media/dhaka-mail.webp`, title: "গাছ পরিচর্যায় দেওয়া হবে ‘বৃক্ষ বৃত্তি’", url: "https://dhakamail.com/national/312163", type: "online" },
  { rank: 2, outlet: "BVNews24", logo: `${A}media/bvnews24.webp`, title: "বৃক্ষরোপন ও পরিচর্যার করলে ‘বৃক্ষ বৃত্তি’ পাবে শিক্ষার্থীরা", url: "https://www.bvnews24.com/education/news/208287", type: "online" },
  { rank: 3, outlet: "Daily Sun", logo: `${A}media/daily-sun.svg`, title: "‘Plant Scholar’ launched to scale up tree plantation with tech support", url: "https://www.daily-sun.com/bangladesh/882376/plant-scholar-launched-to-scale-up-tree-plantation-with-tech-support", type: "online" },
  { rank: 4, outlet: "Daily Inqilab", logo: `${A}media/daily-inqilab.png`, title: "গাছ পরিচর্যায় দেওয়া হবে ‘বৃক্ষ বৃত্তি’", url: "https://dailyinqilab.com/bangladesh/news/909284", type: "online" },
  { rank: 5, outlet: "Dhaka Stream", logo: `${A}media/dhaka-stream.svg`, title: "First-ever ‘Plant Scholar’ initiative launched in Dhaka", url: "https://www.dhakastream.net/bangladesh/first-ever-plant-scholar-initiative-launched-dhaka-196321", type: "online" },
  { rank: 6, outlet: "VolunteerNews24.com", logo: `${A}media/volunteer-news24.png`, title: "বৃক্ষ রোপন ও পরিচর্যার জন্য বৃক্ষ বৃত্তি পাবে শিক্ষার্থীরা", url: "https://www.volunteernews24.com/archives/3877", type: "online" },
  { rank: 7, outlet: "সবুজ নিশান", logo: `${A}media/sobuj-nishan.png`, title: "গাছ লাগিয়ে ও পরিচর্যা করলেই মিলবে ‘বৃক্ষ বৃত্তি’, দেশে শুরু নতুন পরিবেশ শিক্ষা উদ্যোগ", url: "https://sobujnishan.com/news/education/22234/", type: "online" },
  { rank: 8, outlet: "News24bd", logo: `${A}media/news24bd.webp`, title: "সবুজ ভবিষ্যৎ গড়তে শুরু হচ্ছে প্রযুক্তিভিত্তিক ‘প্ল্যান্ট স্কলার’", url: "https://www.facebook.com/enews24bdonline/posts/122275963844077702/", type: "social" },
  { rank: 9, outlet: "Jamuna Television", logo: `${A}media/jamuna-tv.png`, title: "বৃক্ষ রোপণে তরুণদের উৎসাহিত করতে নতুন উদ্যোগ ‘প্ল্যান্ট স্কলার’", url: "https://www.youtube.com/watch?v=eMHbOb8qH_o", type: "tv" },
  { rank: 10, outlet: "Ekushey Television", logo: `${A}media/ekushey-tv.png`, title: "বৃক্ষ বৃত্তি বৃক্ষরোপণ কর্মসূচি উপলক্ষে সংবাদ সম্মেলন", url: "https://www.facebook.com/share/v/18qV84U8AT/", type: "online" },
  { rank: 11, outlet: "The Good Morning", logo: `${A}media/good-morning.png`, title: "‘Plant Scholar’ launched to scale up tree plantation with tech support", url: "https://thegoodmorning.net/archives/44443", type: "online" },
  { rank: 12, outlet: "The Prime TV", logo: `${A}media/prime-tv.png`, title: "শিক্ষা বৃত্তির মতো এবার বৃক্ষ রোপণ ও পরিচর্যার জন্য বৃক্ষ বৃত্তি পাবে শিক্ষার্থীরা", url: "https://theprimetv.com/news/national/2606257370?sfnsn=mo", type: "online" },
] as const;

export const LAUNCH_DATE_ISO = "2026-06-25";
