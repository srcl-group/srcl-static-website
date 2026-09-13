/**
 * SRCL's Corporate Social Responsibility (CSR) initiatives.
 * Each initiative is a static page generated at build time via generateStaticParams.
 * Add new initiatives to this array to automatically create /[lang]/csr/[slug] routes.
 *
 * Pure data (RSC-safe), JSX-free.
 */

export interface CSRInitiative {
  slug: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  descriptionEn: string;
  descriptionBn: string;
  category: string;
  image: string;
  imageAlt: string;
  year: number;
}

export const INITIATIVES: readonly CSRInitiative[] = [
  {
    slug: "disaster-relief",
    titleEn: "Disaster Relief & Resilience",
    titleBn: "দুর্যোগ ত্রাণ এবং স্থিতিস্থাপকতা",
    summaryEn:
      "Supporting communities affected by cyclones, floods, and earthquakes through rapid assessment and recovery planning.",
    summaryBn:
      "ঘূর্ণিঝড়, বন্যা এবং ভূকম্পনে ক্ষতিগ্রস্ত সম্প্রদায়কে দ্রুত মূল্যায়ন এবং পুনরুদ্ধার পরিকল্পনার মাধ্যমে সহায়তা করা।",
    descriptionEn:
      "SRCL's Disaster Relief initiative responds to natural disasters across Bangladesh by providing rapid geo-spatial assessment, damage mapping, and infrastructure recovery planning. Our multidisciplinary teams deploy quickly to affected areas, working with local communities and government agencies to prioritize relief efforts and build long-term resilience against future disasters.",
    descriptionBn:
      "SRCL-এর দুর্যোগ ত্রাণ উদ্যোগ বাংলাদেশজুড়ে প্রাকৃতিক দুর্যোগের প্রতিক্রিয়া জানায় দ্রুত ভূ-স্থানিক মূল্যায়ন, ক্ষতি ম্যাপিং এবং অবকাঠামো পুনরুদ্ধার পরিকল্পনা প্রদান করে। আমাদের বহুশৃঙ্খলাবদ্ধ দল দ্রুত ক্ষতিগ্রস্ত এলাকায় মোতায়েন করা হয়, স্থানীয় সম্প্রদায় এবং সরকারী সংস্থাগুলির সাথে কাজ করে ত্রাণ প্রচেষ্টার অগ্রাধিকার নির্ধারণ এবং ভবিষ্যতের দুর্যোগের বিরুদ্ধে দীর্ঘমেয়াদী স্থিতিস্থাপকতা তৈরি করে।",
    category: "Resilience",
    image: "/assets/misc/placeholder-csr-disaster.jpg",
    imageAlt: "Disaster relief operations in coastal Bangladesh",
    year: 2020,
  },
  {
    slug: "environmental-stewardship",
    titleEn: "Environmental Stewardship",
    titleBn: "পরিবেশ সংরক্ষণ",
    summaryEn:
      "Forest protection, wetland restoration, and biodiversity conservation across Bangladesh's ecologically sensitive regions.",
    summaryBn:
      "বাংলাদেশের পরিবেশগতভাবে সংবেদনশীল অঞ্চলে বনায়ন সুরক্ষা, আর্দ্রভূমি পুনরুদ্ধার এবং জীববৈচিত্র্য সংরক্ষণ।",
    descriptionEn:
      "SRCL is committed to protecting Bangladesh's natural heritage through environmental stewardship programmes. We collaborate with local communities, government forestry departments, and international NGOs to restore wetlands, protect mangrove forests, and monitor biodiversity. Our work includes participatory land management, species protection, and ecosystem health monitoring using advanced remote-sensing techniques.",
    descriptionBn:
      "SRCL পরিবেশগত দায়বদ্ধতা কর্মসূচির মাধ্যমে বাংলাদেশের প্রাকৃতিক ঐতিহ্য রক্ষায় প্রতিশ্রুতিবদ্ধ। আমরা স্থানীয় সম্প্রদায়, সরকারী বনবিভাগ এবং আন্তর্জাতিক এনজিও-গুলির সাথে সহযোগিতা করি আর্দ্রভূমি পুনরুদ্ধার, ম্যানগ্রোভ বন সুরক্ষা এবং জীববৈচিত্র্য পর্যবেক্ষণের জন্য। আমাদের কাজে অংশগ্রহণমূলক ভূমি ব্যবস্থাপনা, প্রজাতি সুরক্ষা এবং উন্নত দূর-সংবেদন কৌশল ব্যবহার করে ইকোসিস্টেম স্বাস্থ্য পর্যবেক্ষণ অন্তর্ভুক্ত।",
    category: "Environment",
    image: "/assets/misc/placeholder-csr-environment.jpg",
    imageAlt: "Mangrove forest restoration project in the Sundarbans",
    year: 2019,
  },
  {
    slug: "community-education",
    titleEn: "Community Education & Capacity Building",
    titleBn: "সম্প্রদায় শিক্ষা এবং ক্ষমতায়ন",
    summaryEn:
      "Training and skill development for youth and communities in GIS, surveying, environmental monitoring, and sustainable agriculture.",
    summaryBn:
      "জিআইএস, সার্ভেয়িং, পরিবেশ পর্যবেক্ষণ এবং টেকসই কৃষিতে যুবক এবং সম্প্রদায়ের জন্য প্রশিক্ষণ ও দক্ষতা উন্নয়ন।",
    descriptionEn:
      "SRCL believes in empowering communities through knowledge transfer and skills training. We run capacity-building programmes in partnership with schools, universities, and local organisations, focusing on geospatial technologies, environmental science, and sustainable development. Our trainers work directly with students and practitioners to build human capital in Bangladesh's environmental and development sectors.",
    descriptionBn:
      "SRCL জ্ঞান হস্তান্তর এবং দক্ষতা প্রশিক্ষণের মাধ্যমে সম্প্রদায়কে ক্ষমতায়নে বিশ্বাস করে। আমরা স্কুল, বিশ্ববিদ্যালয় এবং স্থানীয় সংস্থাগুলির সাথে অংশীদারিত্বে ক্ষমতায়ন কর্মসূচি পরিচালনা করি, ভূ-স্থানিক প্রযুক্তি, পরিবেশগত বিজ্ঞান এবং টেকসই উন্নয়নে ফোকাস করে। আমাদের প্রশিক্ষকরা শিক্ষার্থী এবং অনুশীলনকারীদের সাথে সরাসরি কাজ করে বাংলাদেশের পরিবেশগত ও উন্নয়ন খাতে মানব সম্পদ তৈরি করে।",
    category: "Education",
    image: "/assets/misc/placeholder-csr-education.jpg",
    imageAlt: "Community workshop on GIS and mapping technologies",
    year: 2021,
  },
];

/**
 * Fetch a CSR initiative by slug.
 * @param slug - The initiative slug to look up
 * @returns The initiative object, or undefined if not found
 */
export function getInitiative(slug: string): CSRInitiative | undefined {
  return INITIATIVES.find((initiative) => initiative.slug === slug);
}
