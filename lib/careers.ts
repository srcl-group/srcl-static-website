/**
 * SRCL career job postings. Static placeholder data for the front-end-only
 * phase (see docs/superpowers/specs/2026-07-01-career-section-design.md §8) —
 * shaped to match the future Supabase `job_postings` table, so swapping the
 * data source later is a one-file change, not a UI rewrite.
 * Pure data (RSC-safe), JSX-free.
 */

export type JobDepartment =
  | "Research"
  | "GIS & Remote Sensing"
  | "Environment"
  | "Engineering"
  | "Survey"
  | "Business Development"
  | "Admin & Finance"
  | "Internship"
  | "Field Enumerator";

export const JOB_DEPARTMENTS: readonly JobDepartment[] = [
  "Research",
  "GIS & Remote Sensing",
  "Environment",
  "Engineering",
  "Survey",
  "Business Development",
  "Admin & Finance",
  "Internship",
  "Field Enumerator",
];

export const JOB_DEPARTMENT_LABELS_BN: Record<JobDepartment, string> = {
  Research: "গবেষণা",
  "GIS & Remote Sensing": "জিআইএস ও রিমোট সেন্সিং",
  Environment: "পরিবেশ",
  Engineering: "প্রকৌশল",
  Survey: "জরিপ",
  "Business Development": "ব্যবসা উন্নয়ন",
  "Admin & Finance": "প্রশাসন ও অর্থ",
  Internship: "ইন্টার্নশিপ",
  "Field Enumerator": "মাঠ গণনাকারী",
};

export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";

export const JOB_TYPE_LABELS_BN: Record<JobType, string> = {
  "Full-time": "পূর্ণকালীন",
  "Part-time": "খণ্ডকালীন",
  Contract: "চুক্তিভিত্তিক",
  Internship: "ইন্টার্নশিপ",
};

export interface JobPosting {
  slug: string;
  titleEn: string;
  titleBn: string;
  department: JobDepartment;
  jobType: JobType;
  location: string;
  deadline: string; // ISO date
  experienceRequired: string;
  jobContextEn: string;
  jobContextBn: string;
  responsibilitiesEn: readonly string[];
  responsibilitiesBn: readonly string[];
  requiredQualificationsEn: readonly string[];
  requiredQualificationsBn: readonly string[];
  requiredSkillsEn: readonly string[];
  requiredSkillsBn: readonly string[];
  preferredSkillsEn: readonly string[];
  preferredSkillsBn: readonly string[];
  documentsRequiredEn: readonly string[];
  documentsRequiredBn: readonly string[];
}

export const JOB_POSTINGS: readonly JobPosting[] = [
  {
    slug: "gis-specialist",
    titleEn: "GIS Specialist",
    titleBn: "জিআইএস স্পেশালিস্ট",
    department: "GIS & Remote Sensing",
    jobType: "Full-time",
    location: "Dhaka",
    deadline: "2026-09-30",
    experienceRequired: "2+ years in GIS, remote sensing, or spatial analysis",
    jobContextEn:
      "SRCL is looking for a GIS Specialist to support mapping, spatial analysis, and remote-sensing work across our environmental and infrastructure projects.",
    jobContextBn:
      "SRCL আমাদের পরিবেশগত ও অবকাঠামো প্রকল্পে ম্যাপিং, স্থানিক বিশ্লেষণ ও রিমোট সেন্সিং কাজে সহায়তার জন্য একজন জিআইএস স্পেশালিস্ট খুঁজছে।",
    responsibilitiesEn: [
      "Prepare and maintain spatial datasets for ongoing field projects",
      "Produce maps and spatial analysis for reports and client deliverables",
      "Support field teams with GPS data collection and processing",
    ],
    responsibilitiesBn: [
      "চলমান মাঠ প্রকল্পের জন্য স্থানিক ডেটাসেট প্রস্তুত ও রক্ষণাবেক্ষণ",
      "প্রতিবেদন ও ক্লায়েন্ট ডেলিভারেবলের জন্য মানচিত্র ও স্থানিক বিশ্লেষণ তৈরি",
      "জিপিএস তথ্য সংগ্রহ ও প্রক্রিয়াকরণে মাঠ দলকে সহায়তা",
    ],
    requiredQualificationsEn: [
      "Bachelor's degree in Geography, GIS, Surveying, or a related field",
      "Working knowledge of QGIS or ArcGIS",
    ],
    requiredQualificationsBn: [
      "ভূগোল, জিআইএস, সার্ভেয়িং বা সংশ্লিষ্ট বিষয়ে স্নাতক ডিগ্রি",
      "QGIS বা ArcGIS-এ কার্যকরী দক্ষতা",
    ],
    requiredSkillsEn: ["QGIS / ArcGIS", "Remote sensing basics", "GPS field data collection"],
    requiredSkillsBn: ["QGIS / ArcGIS", "রিমোট সেন্সিং-এর প্রাথমিক জ্ঞান", "জিপিএস মাঠ তথ্য সংগ্রহ"],
    preferredSkillsEn: ["Python or R for spatial data processing", "Drone survey experience"],
    preferredSkillsBn: ["স্থানিক তথ্য প্রক্রিয়াকরণে Python বা R", "ড্রোন জরিপের অভিজ্ঞতা"],
    documentsRequiredEn: ["CV", "Cover letter", "Portfolio of GIS work (if available)"],
    documentsRequiredBn: ["সিভি", "কভার লেটার", "জিআইএস কাজের পোর্টফোলিও (যদি থাকে)"],
  },
  {
    slug: "research-associate",
    titleEn: "Research Associate",
    titleBn: "রিসার্চ অ্যাসোসিয়েট",
    department: "Research",
    jobType: "Full-time",
    location: "Dhaka",
    deadline: "2026-08-31",
    experienceRequired: "1+ years in research, EIA, or socio-economic studies",
    jobContextEn:
      "SRCL is hiring a Research Associate to support literature review, data analysis, and report writing for environmental and feasibility studies.",
    jobContextBn:
      "SRCL পরিবেশগত ও সম্ভাব্যতা সমীক্ষার জন্য সাহিত্য পর্যালোচনা, তথ্য বিশ্লেষণ ও প্রতিবেদন লেখায় সহায়তার জন্য একজন রিসার্চ অ্যাসোসিয়েট নিয়োগ করছে।",
    responsibilitiesEn: [
      "Conduct literature reviews and data analysis for EIA/IEE and feasibility studies",
      "Draft technical sections of reports",
      "Support field data collection when required",
    ],
    responsibilitiesBn: [
      "EIA/IEE ও সম্ভাব্যতা সমীক্ষার জন্য সাহিত্য পর্যালোচনা ও তথ্য বিশ্লেষণ",
      "প্রতিবেদনের কারিগরি অংশ খসড়া করা",
      "প্রয়োজনে মাঠ তথ্য সংগ্রহে সহায়তা",
    ],
    requiredQualificationsEn: [
      "Bachelor's or Master's in Environmental Science, Development Studies, or a related field",
    ],
    requiredQualificationsBn: [
      "পরিবেশ বিজ্ঞান, ডেভেলপমেন্ট স্টাডিজ বা সংশ্লিষ্ট বিষয়ে স্নাতক বা স্নাতকোত্তর ডিগ্রি",
    ],
    requiredSkillsEn: ["Report writing", "Data analysis (Excel/SPSS)", "Fieldwork"],
    requiredSkillsBn: ["প্রতিবেদন লেখা", "তথ্য বিশ্লেষণ (Excel/SPSS)", "মাঠ কাজ"],
    preferredSkillsEn: ["Exposure to donor-funded projects", "Statistical software experience"],
    preferredSkillsBn: ["দাতা-অর্থায়িত প্রকল্পে কাজের অভিজ্ঞতা", "পরিসংখ্যান সফটওয়্যারে অভিজ্ঞতা"],
    documentsRequiredEn: ["CV", "Cover letter", "Writing sample"],
    documentsRequiredBn: ["সিভি", "কভার লেটার", "লেখার নমুনা"],
  },
  {
    slug: "field-survey-officer",
    titleEn: "Field Survey Officer",
    titleBn: "ফিল্ড সার্ভে অফিসার",
    department: "Survey",
    jobType: "Contract",
    location: "Field-based / project-based",
    deadline: "2026-08-15",
    experienceRequired: "1+ years in field surveys or data collection",
    jobContextEn:
      "SRCL needs a Field Survey Officer to lead household and infrastructure surveys across project sites, supervising enumerators and ensuring data quality.",
    jobContextBn:
      "SRCL-এর প্রকল্প এলাকাজুড়ে খানা ও অবকাঠামো জরিপ পরিচালনা, গণনাকারীদের তত্ত্বাবধান ও তথ্যের মান নিশ্চিত করতে একজন ফিল্ড সার্ভে অফিসার প্রয়োজন।",
    responsibilitiesEn: [
      "Conduct household and infrastructure surveys",
      "Supervise field enumerators",
      "Ensure survey data quality and completeness",
    ],
    responsibilitiesBn: [
      "খানা ও অবকাঠামো জরিপ পরিচালনা",
      "মাঠ গণনাকারীদের তত্ত্বাবধান",
      "জরিপ তথ্যের মান ও সম্পূর্ণতা নিশ্চিত করা",
    ],
    requiredQualificationsEn: [
      "Bachelor's degree in any discipline",
      "Prior field survey experience preferred",
    ],
    requiredQualificationsBn: ["যেকোনো বিষয়ে স্নাতক ডিগ্রি", "পূর্ববর্তী মাঠ জরিপের অভিজ্ঞতা অগ্রাধিকারযোগ্য"],
    requiredSkillsEn: ["Survey tools (KoboToolbox/ODK)", "Communication", "Teamwork"],
    requiredSkillsBn: ["জরিপ টুল (KoboToolbox/ODK)", "যোগাযোগ", "দলগত কাজ"],
    preferredSkillsEn: ["GPS device use", "Prior enumerator management"],
    preferredSkillsBn: ["জিপিএস যন্ত্র ব্যবহার", "পূর্ববর্তী গণনাকারী ব্যবস্থাপনার অভিজ্ঞতা"],
    documentsRequiredEn: ["CV", "Cover letter"],
    documentsRequiredBn: ["সিভি", "কভার লেটার"],
  },
];

/** Look up a posting by slug for the job-details page. */
export function getJobPosting(slug: string): JobPosting | undefined {
  return JOB_POSTINGS.find((job) => job.slug === slug);
}
