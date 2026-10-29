/**
 * SRCL's Programs & Engagement activities (webinars, trainings, campaigns,
 * exhibitions, etc.). Static content including sample programs for the front-end-only phase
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
  | "Sports & Sponsorship"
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
  "Sports & Sponsorship",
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
  "Sports & Sponsorship": "ক্রীড়া ও পৃষ্ঠপোষকতা",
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
  story?: {
    date: string;
    paragraphsEn: readonly string[];
    paragraphsBn: readonly string[];
    images: readonly {
      src: string;
      altEn: string;
      altBn: string;
      width: number;
      height: number;
    }[];
  };
}

export const IMPACT_PROGRAMS: readonly ImpactProgram[] = [
  {
    slug: "second-international-climate-camp-nepal",
    titleEn: "SRCL at the 2nd International Climate Camp, Nepal",
    titleBn: "নেপালের দ্বিতীয় আন্তর্জাতিক জলবায়ু ক্যাম্পে SRCL",
    type: "Conference",
    dateVenueEn: "7–11 July 2026 · Kathmandu & Pokhara, Nepal",
    dateVenueBn: "৭–১১ জুলাই ২০২৬ · কাঠমান্ডু ও পোখারা, নেপাল",
    objectiveEn: "Exchange knowledge and promote collaborative climate action through regional cooperation.",
    objectiveBn: "আঞ্চলিক সহযোগিতার মাধ্যমে জ্ঞান বিনিময় ও সম্মিলিত জলবায়ু উদ্যোগকে এগিয়ে নেওয়া।",
    participantsEn: "Climate leaders, researchers, development practitioners, and youth representatives from across the region",
    participantsBn: "অঞ্চলের জলবায়ু নেতৃত্ব, গবেষক, উন্নয়নকর্মী ও যুব প্রতিনিধিরা",
    highlightsEn: [
      "SRCL participated as an organizing partner, represented by Managing Director Mr. Abu Jubayer",
      "Shared Bangladesh's experiences in sustainability, climate resilience, and environmental research",
    ],
    highlightsBn: [
      "ব্যবস্থাপনা পরিচালক জনাব আবু জুবায়েরের প্রতিনিধিত্বে আয়োজক সহযোগী হিসেবে SRCL-এর অংশগ্রহণ",
      "টেকসই উন্নয়ন, জলবায়ু সহনশীলতা ও পরিবেশ গবেষণায় বাংলাদেশের অভিজ্ঞতা বিনিময়",
    ],
    mediaEn: "Photographs from the 2nd International Climate Camp in Nepal",
    mediaBn: "নেপালের দ্বিতীয় আন্তর্জাতিক জলবায়ু ক্যাম্পের আলোকচিত্র",
    impactEn: "Strengthening partnerships and international cooperation for science-based climate action and resilience.",
    impactBn: "বিজ্ঞানভিত্তিক জলবায়ু উদ্যোগ ও সহনশীলতার জন্য অংশীদারত্ব ও আন্তর্জাতিক সহযোগিতা জোরদার করা।",
    story: {
      date: "2026-07-07",
      paragraphsEn: [
        "Sustainable Research & Consultancy Limited (SRCL) proudly participated as an Organizing Partner of the 2nd International Climate Camp, Nepal, represented by our Managing Director, Mr. Abu Jubayer.",
        "The event brought together climate leaders, researchers, development practitioners, and youth representatives from across the region to exchange knowledge and promote collaborative climate action. As an organizing partner and active participant, SRCL contributed to supporting this important regional initiative while strengthening partnerships and sharing Bangladesh's experiences in sustainability, climate resilience, and environmental research.",
        "SRCL's involvement as an organizing partner reflects its continued commitment to advancing innovative, science-based solutions, empowering climate action, and fostering international cooperation for a more sustainable and climate-resilient future.",
      ],
      paragraphsBn: [
        "সাসটেইনেবল রিসার্চ অ্যান্ড কনসালটেন্সি লিমিটেড (SRCL) নেপালে অনুষ্ঠিত দ্বিতীয় আন্তর্জাতিক জলবায়ু ক্যাম্পে আয়োজক সহযোগী হিসেবে অংশগ্রহণ করে। প্রতিষ্ঠানের পক্ষে প্রতিনিধিত্ব করেন আমাদের ব্যবস্থাপনা পরিচালক জনাব আবু জুবায়ের।",
        "জ্ঞান বিনিময় ও সম্মিলিত জলবায়ু উদ্যোগকে এগিয়ে নিতে এই আয়োজনে অঞ্চলের জলবায়ু নেতৃত্ব, গবেষক, উন্নয়নকর্মী ও যুব প্রতিনিধিরা একত্রিত হন। আয়োজক সহযোগী ও সক্রিয় অংশগ্রহণকারী হিসেবে SRCL এই গুরুত্বপূর্ণ আঞ্চলিক উদ্যোগে সহায়তা করে। একই সঙ্গে অংশীদারত্ব জোরদার এবং টেকসই উন্নয়ন, জলবায়ু সহনশীলতা ও পরিবেশ গবেষণায় বাংলাদেশের অভিজ্ঞতা বিনিময়ে ভূমিকা রাখে।",
        "আয়োজক সহযোগী হিসেবে SRCL-এর এই সম্পৃক্ততা উদ্ভাবনী ও বিজ্ঞানভিত্তিক সমাধান এগিয়ে নেওয়া, জলবায়ু উদ্যোগকে শক্তিশালী করা এবং আরও টেকসই ও জলবায়ু সহনশীল ভবিষ্যতের জন্য আন্তর্জাতিক সহযোগিতা বৃদ্ধির প্রতি প্রতিষ্ঠানের অব্যাহত অঙ্গীকারকে তুলে ধরে।",
      ],
      images: [
        {
          src: "/assets/impact/nepal-climate-camp-speaker.jpeg",
          altEn: "A speaker at the podium of the 2nd International Climate Camp in Nepal",
          altBn: "নেপালের দ্বিতীয় আন্তর্জাতিক জলবায়ু ক্যাম্পের মঞ্চে বক্তব্যরত একজন বক্তা",
          width: 960,
          height: 1280,
        },
        {
          src: "/assets/impact/nepal-climate-camp-participants.jpeg",
          altEn: "Participants gathered for a group photograph at the 2nd International Climate Camp in Nepal",
          altBn: "নেপালের দ্বিতীয় আন্তর্জাতিক জলবায়ু ক্যাম্পে দলীয় আলোকচিত্রে অংশগ্রহণকারীরা",
          width: 1600,
          height: 900,
        },
      ],
    },
  },
  {
    slug: "legacy-of-es-football",
    titleEn: "SRCL Sponsors “Legacy of ES Football”",
    titleBn: "“লিগ্যাসি অব ইএস ফুটবল” কর্মসূচিতে SRCL-এর পৃষ্ঠপোষকতা",
    type: "Sports & Sponsorship",
    dateVenueEn: "18 August 2026",
    dateVenueBn: "১৮ আগস্ট ২০২৬",
    objectiveEn: "Support youth development, sportsmanship, professional networking, and institutional collaboration.",
    objectiveBn: "যুব উন্নয়ন, ক্রীড়াসুলভ মনোভাব, পেশাগত যোগাযোগ ও প্রাতিষ্ঠানিক সহযোগিতায় সহায়তা।",
    participantsEn: "Distinguished members, stakeholders, and representatives of the ES community",
    participantsBn: "ইএস কমিউনিটির বিশিষ্ট সদস্য, অংশীজন ও প্রতিনিধিবৃন্দ",
    highlightsEn: ["SRCL sponsorship of Legacy of ES Football", "Mr. Abu Jubayer elected Environmental Secretary of the upcoming ESDAA Executive Committee"],
    highlightsBn: ["লিগ্যাসি অব ইএস ফুটবলে SRCL-এর পৃষ্ঠপোষকতা", "আসন্ন ESDAA নির্বাহী কমিটির পরিবেশ সম্পাদক হিসেবে জনাব আবু জুবায়ের নির্বাচিত"],
    mediaEn: "Programme photographs",
    mediaBn: "কর্মসূচির আলোকচিত্র",
    impactEn: "Supporting environmental stewardship, social responsibility, youth engagement, and sustainable community development.",
    impactBn: "পরিবেশ সংরক্ষণ, সামাজিক দায়বদ্ধতা, যুব সম্পৃক্ততা ও টেকসই কমিউনিটি উন্নয়নে সহায়তা।",
    story: {
      date: "2026-08-18",
      paragraphsEn: [
        "On 18 August 2026, Sustainable Research & Consultancy Limited (SRCL) proudly sponsored the “Legacy of ES Football” programme, reaffirming its commitment to youth development, sportsmanship, professional networking, and institutional collaboration. The event brought together distinguished members, stakeholders, and representatives of the ES community to celebrate its legacy, shared values, and collective achievements.",
        "A significant highlight of the programme was the election of Mr. Abu Jubayer, Chairman and Managing Director of SRCL, as the Environmental Secretary of the upcoming ESDAA Executive Committee. His election reflects the confidence placed in his leadership, professional experience, and longstanding commitment to environmental sustainability and responsible development.",
        "SRCL extends its sincere congratulations to Mr. Abu Jubayer on this distinguished achievement and looks forward to his meaningful contribution to the committee. The company remains dedicated to supporting initiatives that promote environmental stewardship, social responsibility, youth engagement, and sustainable community development.",
      ],
      paragraphsBn: [
        "১৮ আগস্ট ২০২৬ তারিখে সাসটেইনেবল রিসার্চ অ্যান্ড কনসালটেন্সি লিমিটেড (SRCL) গর্বের সঙ্গে “লিগ্যাসি অব ইএস ফুটবল” কর্মসূচিতে পৃষ্ঠপোষকতা করে। এর মাধ্যমে যুব উন্নয়ন, ক্রীড়াসুলভ মনোভাব, পেশাগত যোগাযোগ ও প্রাতিষ্ঠানিক সহযোগিতার প্রতি প্রতিষ্ঠানটি তার অঙ্গীকার পুনর্ব্যক্ত করে। ইএস কমিউনিটির ঐতিহ্য, অভিন্ন মূল্যবোধ ও সম্মিলিত অর্জন উদ্‌যাপন করতে অনুষ্ঠানে বিশিষ্ট সদস্য, অংশীজন ও প্রতিনিধিরা একত্রিত হন।",
        "কর্মসূচির একটি উল্লেখযোগ্য দিক ছিল আসন্ন ESDAA নির্বাহী কমিটির পরিবেশ সম্পাদক হিসেবে SRCL-এর চেয়ারম্যান ও ব্যবস্থাপনা পরিচালক জনাব আবু জুবায়েরের নির্বাচিত হওয়া। তাঁর এই নির্বাচন তাঁর নেতৃত্ব, পেশাগত অভিজ্ঞতা এবং পরিবেশগত স্থায়িত্ব ও দায়িত্বশীল উন্নয়নের প্রতি দীর্ঘদিনের অঙ্গীকারের ওপর আস্থার প্রতিফলন।",
        "এই সম্মানজনক অর্জনের জন্য SRCL জনাব আবু জুবায়েরকে আন্তরিক অভিনন্দন জানায় এবং কমিটিতে তাঁর অর্থবহ অবদানের প্রত্যাশা করে। পরিবেশ সংরক্ষণ, সামাজিক দায়বদ্ধতা, যুব সম্পৃক্ততা ও টেকসই কমিউনিটি উন্নয়নকে এগিয়ে নেওয়ার উদ্যোগে সহায়তা করতে প্রতিষ্ঠানটি প্রতিশ্রুতিবদ্ধ।",
      ],
      images: [
        {
          src: "/assets/impact/legacy-of-es-football-community.jpeg",
          altEn: "ES community members gathered for a group photograph indoors",
          altBn: "ঘরের ভেতরে দলীয় আলোকচিত্রে ইএস কমিউনিটির সদস্যরা",
          width: 1600,
          height: 1200,
        },
        {
          src: "/assets/impact/legacy-of-es-football-team.jpeg",
          altEn: "Football players and ES community members with a trophy and Legacy Football banner on the field",
          altBn: "মাঠে ট্রফি ও লিগ্যাসি ফুটবলের ব্যানারসহ ফুটবল খেলোয়াড় ও ইএস কমিউনিটির সদস্যরা",
          width: 1600,
          height: 1200,
        },
      ],
    },
  },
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
