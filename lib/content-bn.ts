/**
 * Bangla versions of structured content arrays from lib/content.ts.
 * Only copy/service data that appears in visible JSX is translated here.
 * Technical terms (division slugs, project slugs, client names) stay in English.
 */

import { YEARS_OF_EXPERIENCE, type Service, type Stat } from "./content";

export const DISCIPLINES_BN: readonly string[] = [
  "পরিবেশগত প্রভাব মূল্যায়ন",
  "নদী ও প্রাকৃতিক সম্পদ ব্যবস্থাপনা",
  "জিওইনফরম্যাটিক্স ও জিআইএস",
  "জলবায়ু ও দুর্যোগ সহনশীলতা",
];

export const SERVICES_BN: readonly Service[] = [
  {
    icon: "ClipboardList",
    title: "সম্ভাব্যতা সমীক্ষা, ডিপিপি/আরডিপিপি প্রণয়ন ও প্রকল্প পরিকল্পনা",
    blurb: "সম্ভাব্যতা সমীক্ষা ও উন্নয়ন প্রকল্প প্রস্তাবনা (ডিপিপি/আরডিপিপি) যা সরকারি কাজকে সঠিক ও অর্থায়নযোগ্য সূচনা দেয়।",
    image: "/assets/hero/Feasibility Study, DPP RDPP Preparation & Project Planning.jpg.jpeg",
    imageAlt: "SRCL বিশেষজ্ঞরা প্রকল্প পরিকল্পনার অংশ হিসেবে বাংলাদেশের একটি নদীর কাছে মাঠ মূল্যায়ন পরিচালনা করছেন।",
    variant: "feature",
  },
  {
    icon: "ClipboardCheck",
    title: "আইইই, ইআইএ, ইএসআইএ, ইএমপি ও পরিবেশগত পর্যবেক্ষণ",
    blurb: "কঠোর পরিবেশগত মূল্যায়ন ও পর্যবেক্ষণ যা বড় অবকাঠামো ও উন্নয়ন কাজকে দায়িত্বশীলভাবে এগিয়ে নিতে সাহায্য করে।",
    image: "/assets/hero/conservation-coxs-bazar.jpg",
    imageAlt: "SRCL কর্মসূচির অধীনে পর্যবেক্ষিত কক্সবাজারের কাছে উপকূলীয় সংরক্ষণ ল্যান্ডস্কেপ।",
    variant: "light",
  },
  {
    icon: "LineChart",
    title: "বেসলাইন, মিডলাইন, এন্ডলাইন ও মূল্যায়ন সমীক্ষা",
    blurb: "প্রমাণ-ভিত্তিক সমীক্ষা যা একটি প্রকল্পের ফলাফল শুরু থেকে সমাপ্তি পর্যন্ত পর্যবেক্ষণ করে।",
    image:
      "https://images.unsplash.com/photo-1737442528819-5526652236e8?w=1400&q=80&auto=format&fit=crop",
    imageAlt: "একজন বিশেষজ্ঞ মূল্যায়ন চার্ট ও ট্রেন্ড ডেটা পর্যালোচনা করছেন।",
    variant: "dark",
  },
  {
    icon: "Compass",
    title: "ট্রাফিক, টপোগ্রাফিক, ড্রোন, আরটিকে ও টোটাল স্টেশন জরিপ",
    blurb: "মাঠ ও আকাশপথের জরিপ কাজ যা ডিজাইনারদের নির্ভুল ভূমি তথ্য দেয়।",
    image:
      "https://images.unsplash.com/photo-1682663810771-89d21838530f?w=1400&q=80&auto=format&fit=crop",
    imageAlt: "টপোগ্রাফিক জরিপের জন্য মাঠে স্থাপিত সার্ভেয়িং ট্রাইপড।",
    variant: "light",
  },
  {
    icon: "Building2",
    title: "স্থাপত্য, সিভিল, স্ট্রাকচারাল ও ইলেক্ট্রোমেকানিক্যাল ডিজাইন",
    blurb: "জাতীয় পর্যায়ে সরকারি কাজের জন্য ধারণা থেকে নির্মাণ-প্রস্তুত নকশা পর্যন্ত বহু-বিভাগীয় ডিজাইন।",
    image: "/assets/hero/rhd-infrastructure.jpg",
    imageAlt: "সরকারি সংস্থার জন্য SRCL তত্ত্বাবধানে সড়ক ও সেতু অবকাঠামো কাজ।",
    variant: "light",
  },
  {
    icon: "Map",
    title: "জিআইএস ম্যাপিং, থ্রিডি ভিজ্যুয়ালাইজেশন ও জিওটেকনিক্যাল ইনভেস্টিগেশন",
    blurb: "রিমোট সেন্সিং, স্থানিক বিশ্লেষণ ও ভূ-প্রযুক্তিগত অনুসন্ধান যা ভূখণ্ডকে সিদ্ধান্তে রূপান্তরিত করে।",
    image: "/assets/hero/GIS Mapping, 3D Visualization & Geotechnical Investigation.jpeg",
    imageAlt: "SRCL-এর জিওইনফরম্যাটিক্স দল দ্বারা তৈরি জিআইএস ও রিমোট সেন্সিং বন মানচিত্র।",
    variant: "dark",
  },
  {
    icon: "ShieldAlert",
    title: "রোড সেফটি অডিট, সড়ক ও সেতু অবস্থা মূল্যায়ন",
    blurb: "জাতীয় অবকাঠামো নিরাপদ রাখতে বিপদ মূল্যায়ন ও অবস্থা জরিপ।",
    image: "/assets/Road Safety Audit, Road & Bridge Condition Assessment.jpg",
    imageAlt: "একটি সেতু অতিক্রমকারী মহাসড়কের আকাশ থেকে দৃশ্য।",
    variant: "light",
  },
  {
    icon: "Users",
    title: "পরিবেশগত, সামাজিক ও আর্থ-সামাজিক জরিপ",
    blurb: "মাঠ জরিপ যা ডিজাইন ও সুরক্ষা কার্যক্রমকে ক্ষতিগ্রস্ত জনগোষ্ঠীর বাস্তবতার সাথে সংযুক্ত করে।",
    image: "/assets/hero/Environmental, Social & Socioeconomic Survey.jpeg",
    imageAlt: "বাংলাদেশের একটি নদীতে জেলে, যেখানে SRCL আর্থ-সামাজিক জরিপ কাজ পরিচালনা করে।",
    variant: "light",
  },
  {
    icon: "CloudSun",
    title: "আবহাওয়া, জলবিদ্যা ও রূপবিদ্যা সমীক্ষা",
    blurb: "পরিবর্তনশীল বদ্বীপের জন্য জলবায়ু, পানি ও নদী-রূপবিদ্যা সমীক্ষা।",
    image: "/assets/hero/haor.jpg",
    imageAlt: "বাংলাদেশের হাওর জলাভূমি, SRCL জলবিদ্যা ও রূপবিদ্যা সমীক্ষার একটি কেন্দ্রবিন্দু।",
    variant: "light",
  },
  {
    icon: "Home",
    title: "ভূমি অধিগ্রহণ, পুনর্বাসন পরিকল্পনা ও জীবিকা পুনরুদ্ধার",
    blurb: "পুনর্বাসন কর্মপরিকল্পনা ও জীবিকা পুনরুদ্ধার যা ভূমি অধিগ্রহণকে ন্যায্য ও জবাবদিহিমূলক রাখে।",
    image: "/assets/hero/Land Acquisition, Resettlement Plan & Livelihood Restoration.jpg",
    imageAlt: "ভূমি অধিগ্রহণ ও পুনর্বাসন কার্যক্রমে স্থানীয় সরকার কর্মকর্তাদের সাথে SRCL দল।",
    variant: "dark",
  },
  {
    icon: "TrendingUp",
    title: "অর্থনৈতিক, আর্থিক ও ব্যয়-লাভ বিশ্লেষণ",
    blurb: "আর্থিক ও অর্থনৈতিক বিশ্লেষণ যা একটি প্রকল্প নির্মাণযোগ্য কিনা তা যাচাই করে।",
    image:
      "https://images.unsplash.com/photo-1745270917449-c2e2c5806586?w=1400&q=80&auto=format&fit=crop",
    imageAlt: "ঊর্ধ্বমুখী প্রবণতা দেখাচ্ছে এমন একটি আর্থিক চার্ট।",
    variant: "light",
  },
  {
    icon: "Flame",
    title: "কারখানা প্রকৌশল মূল্যায়ন, স্ট্রাকচারাল, বৈদ্যুতিক ও অগ্নি নিরাপত্তা পরিদর্শন",
    blurb: "স্ট্রাকচারাল, বৈদ্যুতিক ও অগ্নি নিরাপত্তা পরিদর্শন যা শিল্প স্থাপনাকে নিয়মমাফিক ও নিরাপদ রাখে।",
    image:
      "/assets/hero/Factory Engineering Assessment, Structural, Electrical & Fire Safety Inspection.jpeg",
    imageAlt: "সুরক্ষা সরঞ্জাম পরিহিত একজন কর্মী শিল্প যন্ত্রপাতি পরিদর্শন করছেন।",
    variant: "light",
  },
  {
    icon: "GraduationCap",
    title: "সক্ষমতা বৃদ্ধি, প্রশিক্ষণ ও জ্ঞান উন্নয়ন",
    blurb: "প্রশিক্ষণ ও জ্ঞানমূলক কর্মসূচি যা ক্লায়েন্ট প্রতিষ্ঠানের মধ্যে দীর্ঘস্থায়ী কারিগরি সক্ষমতা গড়ে তোলে।",
    image: "/assets/hero/Capacity Building, Training & Knowledge Development.jpeg",
    imageAlt: "একটি প্রশিক্ষণ ও সক্ষমতা বৃদ্ধি অধিবেশনে অংশগ্রহণকারীরা।",
    variant: "light",
  },
];

export const STATS_BN: readonly Stat[] = [
  { value: 256, label: "সম্পন্ন প্রকল্প" },
  { value: YEARS_OF_EXPERIENCE, suffix: "+", label: "বছরের অভিজ্ঞতা" },
  { value: 17, pad: true, label: "চলমান প্রকল্প" },
  { value: 14, label: "বিভাগ" },
];

export const ABOUT_BN = {
  mission:
    "আমাদের লক্ষ্য বিভিন্ন শিল্পখাত জুড়ে উদ্ভাবনী, টেকসই ও ক্লায়েন্ট-কেন্দ্রিক সমাধান প্রদানের মাধ্যমে পরামর্শ খাতে নেতৃত্ব দেওয়া। আমরা সততা, গুণমান ও টেকসইতার মাধ্যমে ব্যবসাগুলোকে কার্যক্রমগত উৎকর্ষতা, সম্মতি ও দীর্ঘমেয়াদি প্রবৃদ্ধি অর্জনে সহায়তা করতে প্রতিশ্রুতিবদ্ধ।",
  vision:
    "আমাদের দৃষ্টিভঙ্গি বাংলাদেশের সবচেয়ে বিশ্বস্ত পরামর্শক প্রতিষ্ঠান হয়ে ওঠা, উচ্চমানের ও কার্যকর সেবার মাধ্যমে ক্লায়েন্টদের প্রত্যাশা ছাড়িয়ে যাওয়ার জন্য স্বীকৃত হওয়া। উদ্ভাবন ও টেকসইতাকে উৎসাহিত করে আমরা ব্যবসাগুলোকে জাতীয় ও আন্তর্জাতিক বাজারে সমৃদ্ধ হতে সক্ষম করতে চাই।",
  values: [
    "সততা",
    "বৈচিত্র্য",
    "গুণমান",
    "প্রতিশ্রুতি",
    "টেকসইতা",
    "নিরাপত্তা",
    "পরিবেশগত পরামর্শ",
    "টেকসই উন্নয়ন",
    "প্রকৌশল সমাধান",
    "গবেষণা ও উন্নয়ন",
    "জলবায়ু সহনশীলতা",
    "জিআইএস ও রিমোট সেন্সিং",
  ] as const,
} as const;
