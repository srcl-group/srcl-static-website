/**
 * SRCL's Programs & Engagement activities (webinars, trainings, campaigns,
 * exhibitions, etc.). Static placeholder data for the front-end-only phase
 * (see docs/superpowers/specs/2026-07-01-impact-section-design.md §8).
 * Pure data (RSC-safe), JSX-free.
 */

export type ProgramType =
  | "Webinar"
  | "Training"
  | "Workshop"
  | "Exhibition"
  | "Seminar"
  | "Campaign"
  | "Conference"
  | "Field Program"
  | "Other Program";

export const PROGRAM_TYPES: readonly ProgramType[] = [
  "Webinar",
  "Training",
  "Workshop",
  "Exhibition",
  "Seminar",
  "Campaign",
  "Conference",
  "Field Program",
  "Other Program",
];

export const PROGRAM_TYPE_LABELS_BN: Record<ProgramType, string> = {
  Webinar: "ওয়েবিনার",
  Training: "প্রশিক্ষণ",
  Workshop: "কর্মশালা",
  Exhibition: "প্রদর্শনী",
  Seminar: "সেমিনার",
  Campaign: "প্রচারণা",
  Conference: "সম্মেলন",
  "Field Program": "মাঠ কর্মসূচি",
  "Other Program": "অন্যান্য কর্মসূচি",
};

export interface ImpactProgram {
  slug: string;
  titleEn: string;
  titleBn: string;
  type: ProgramType;
  dateVenueEn: string;
  dateVenueBn: string;
  objectiveEn: string;
  objectiveBn: string;
  participantsEn: string;
  participantsBn: string;
  highlightsEn: readonly string[];
  highlightsBn: readonly string[];
  mediaEn: string;
  mediaBn: string;
  impactEn: string;
  impactBn: string;
}

export const IMPACT_PROGRAMS: readonly ImpactProgram[] = [
  {
    slug: "climate-change-webinar",
    titleEn: "Climate Change Webinar",
    titleBn: "জলবায়ু পরিবর্তন ওয়েবিনার",
    type: "Webinar",
    dateVenueEn: "Online",
    dateVenueBn: "অনলাইন",
    objectiveEn: "Raise awareness of climate risks and adaptation approaches relevant to Bangladesh.",
    objectiveBn: "বাংলাদেশের জন্য প্রাসঙ্গিক জলবায়ু ঝুঁকি ও অভিযোজন পদ্ধতি সম্পর্কে সচেতনতা বৃদ্ধি।",
    participantsEn: "Students, young professionals, and the public",
    participantsBn: "শিক্ষার্থী, তরুণ পেশাদার ও সাধারণ জনগণ",
    highlightsEn: ["Expert panel discussion", "Live Q&A session"],
    highlightsBn: ["বিশেষজ্ঞ প্যানেল আলোচনা", "লাইভ প্রশ্নোত্তর সেশন"],
    mediaEn: "Session recording shared on SRCL's social channels.",
    mediaBn: "সেশনের রেকর্ডিং SRCL-এর সোশ্যাল মিডিয়া চ্যানেলে প্রকাশিত।",
    impactEn: "Broadened public understanding of climate adaptation in Bangladesh.",
    impactBn: "বাংলাদেশে জলবায়ু অভিযোজন সম্পর্কে জনসাধারণের বোঝাপড়া বৃদ্ধি।",
  },
  {
    slug: "gis-remote-sensing-training",
    titleEn: "GIS & Remote Sensing Training",
    titleBn: "জিআইএস ও রিমোট সেন্সিং প্রশিক্ষণ",
    type: "Training",
    dateVenueEn: "SRCL Office, Dhaka",
    dateVenueBn: "SRCL অফিস, ঢাকা",
    objectiveEn: "Build practical GIS and remote-sensing skills among students and early-career professionals.",
    objectiveBn: "শিক্ষার্থী ও নবীন পেশাদারদের মধ্যে ব্যবহারিক জিআইএস ও রিমোট সেন্সিং দক্ষতা তৈরি।",
    participantsEn: "University students and junior professionals",
    participantsBn: "বিশ্ববিদ্যালয়ের শিক্ষার্থী ও জুনিয়র পেশাদার",
    highlightsEn: ["Hands-on QGIS sessions", "Real project datasets"],
    highlightsBn: ["হাতে-কলমে QGIS সেশন", "বাস্তব প্রকল্পের তথ্যভাণ্ডার"],
    mediaEn: "Training photos published in SRCL's newsletter.",
    mediaBn: "প্রশিক্ষণের ছবি SRCL-এর নিউজলেটারে প্রকাশিত।",
    impactEn: "Strengthened the local pipeline of GIS-skilled graduates.",
    impactBn: "জিআইএস-দক্ষ স্নাতকদের স্থানীয় সরবরাহ শক্তিশালী করা।",
  },
  {
    slug: "tree-plantation-campaign",
    titleEn: "Tree Plantation Campaign",
    titleBn: "বৃক্ষরোপণ প্রচারণা",
    type: "Campaign",
    dateVenueEn: "Multiple sites, nationwide",
    dateVenueBn: "একাধিক স্থান, দেশব্যাপী",
    objectiveEn: "Engage local communities and youth volunteers in tree planting and stewardship.",
    objectiveBn: "গাছ লাগানো ও পরিচর্যায় স্থানীয় সম্প্রদায় ও তরুণ স্বেচ্ছাসেবকদের সম্পৃক্ত করা।",
    participantsEn: "Local communities and youth volunteers",
    participantsBn: "স্থানীয় সম্প্রদায় ও তরুণ স্বেচ্ছাসেবক",
    highlightsEn: ["Community sapling distribution", "Volunteer-led planting drives"],
    highlightsBn: ["সম্প্রদায়ে চারা বিতরণ", "স্বেচ্ছাসেবক-চালিত রোপণ কার্যক্রম"],
    mediaEn: "Field photos and volunteer video clips shared on social media.",
    mediaBn: "মাঠের ছবি ও স্বেচ্ছাসেবকদের ভিডিও ক্লিপ সোশ্যাল মিডিয়ায় প্রকাশিত।",
    impactEn: "Contributed to local green cover and community environmental ownership.",
    impactBn: "স্থানীয় সবুজায়ন ও সম্প্রদায়ের পরিবেশগত মালিকানায় অবদান।",
  },
  {
    slug: "green-innovation-showcase",
    titleEn: "Green Innovation Showcase",
    titleBn: "গ্রিন ইনোভেশন প্রদর্শনী",
    type: "Exhibition",
    dateVenueEn: "Dhaka",
    dateVenueBn: "ঢাকা",
    objectiveEn: "Showcase youth-led sustainability ideas and connect innovators with partners.",
    objectiveBn: "যুব-নেতৃত্বাধীন টেকসই ধারণা প্রদর্শন এবং উদ্ভাবকদের অংশীদারদের সাথে সংযুক্ত করা।",
    participantsEn: "Student innovators, sponsors, and the public",
    participantsBn: "শিক্ষার্থী উদ্ভাবক, স্পনসর ও সাধারণ জনগণ",
    highlightsEn: ["Exhibition booths", "Innovator pitch sessions"],
    highlightsBn: ["প্রদর্শনী বুথ", "উদ্ভাবক পিচ সেশন"],
    mediaEn: "Press coverage from local outlets and exhibition photo coverage.",
    mediaBn: "স্থানীয় গণমাধ্যমের প্রতিবেদন ও প্রদর্শনীর ছবি কভারেজ।",
    impactEn: "Gave youth-led sustainability projects visibility with potential partners.",
    impactBn: "যুব-নেতৃত্বাধীন টেকসই প্রকল্পগুলোকে সম্ভাব্য অংশীদারদের কাছে দৃশ্যমানতা প্রদান।",
  },
];
