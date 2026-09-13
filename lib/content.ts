/**
 * Canonical SRCL homepage content. Pure data (RSC-safe) — no JSX.
 * Asset paths resolve against /public.
 */

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/expertise" },
  { label: "Projects", href: "/projects" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

/** Disciplines for the animated rotating hero subtitle. */
export const DISCIPLINES: readonly string[] = [
  "Environmental Impact Assessment",
  "River & Natural Resource Management",
  "Geoinformatics & GIS",
  "Climate & Disaster Resilience",
];

export interface Stat {
  value: number;
  /** Suffix rendered after the count-up, e.g. "+". */
  suffix?: string;
  /** Pad to 2 digits (e.g. 07). */
  pad?: boolean;
  label: string;
}

export const FOUNDING_YEAR = 2014;

/** Derived at build time so the years-of-experience stat cannot go stale. */
export const YEARS_OF_EXPERIENCE = new Date().getFullYear() - FOUNDING_YEAR;

export const STATS: readonly Stat[] = [
  { value: 256, label: "Completed projects" },
  { value: YEARS_OF_EXPERIENCE, suffix: "+", label: "Years of experience" },
  { value: 17, pad: true, label: "Ongoing projects" },
  { value: 14, label: "Departments" },
];

export interface Service {
  /** lucide-react icon key (mapped in ServicesBento). */
  icon: string;
  title: string;
  blurb: string;
  /** Present only on the feature card. */
  image?: string;
  imageAlt?: string;
  /** Visual treatment within the bento. */
  variant: "feature" | "light" | "dark";
}

export const SERVICES: readonly Service[] = [
  {
    icon: "ClipboardList",
    title: "Feasibility Study, DPP/RDPP Preparation & Project Planning",
    blurb:
      "Feasibility studies and Development/Revised Development Project Proposals that give public works a sound, fundable start.",
    image: "/assets/hero/Feasibility Study, DPP RDPP Preparation & Project Planning.jpg.jpeg",
    imageAlt:
      "SRCL specialists conducting a field assessment near a river in Bangladesh as part of project planning.",
    variant: "feature",
  },
  {
    icon: "ClipboardCheck",
    title: "IEE, EIA, ESIA, EMP & Environmental Monitoring",
    blurb:
      "Rigorous environmental assessment and monitoring that let major infrastructure and development proceed responsibly.",
    image: "/assets/hero/conservation-coxs-bazar.jpg",
    imageAlt: "Coastal conservation landscape near Cox's Bazar monitored under SRCL programmes.",
    variant: "light",
  },
  {
    icon: "LineChart",
    title: "Baseline, Midline, Endline & Evaluation Studies",
    blurb:
      "Evidence-based studies that track a project's outcomes from launch through completion.",
    image:
      "https://images.unsplash.com/photo-1737442528819-5526652236e8?w=1400&q=80&auto=format&fit=crop",
    imageAlt: "A specialist reviewing evaluation charts and trend data.",
    variant: "dark",
  },
  {
    icon: "Compass",
    title: "Traffic, Topographic, Drone, RTK & Total Station Survey",
    blurb:
      "Field and aerial survey work that gives designers accurate ground truth.",
    image:
      "https://images.unsplash.com/photo-1682663810771-89d21838530f?w=1400&q=80&auto=format&fit=crop",
    imageAlt: "Surveying tripod set up on a field site for topographic survey.",
    variant: "light",
  },
  {
    icon: "Building2",
    title: "Architectural, Civil, Structural & Electromechanical Design",
    blurb:
      "Design across disciplines for public works at national scale, from concept through construction-ready drawings.",
    image: "/assets/hero/rhd-infrastructure.jpg",
    imageAlt: "Road and bridge infrastructure works SRCL supervises for public agencies.",
    variant: "light",
  },
  {
    icon: "Map",
    title: "GIS Mapping, 3D Visualization & Geotechnical Investigation",
    blurb:
      "Remote sensing, spatial analysis, and subsurface investigation that turn terrain into decisions.",
    image: "/assets/hero/GIS Mapping, 3D Visualization & Geotechnical Investigation.jpeg",
    imageAlt: "GIS and remote-sensing forest mapping produced by SRCL's geoinformatics team.",
    variant: "dark",
  },
  {
    icon: "ShieldAlert",
    title: "Road Safety Audit, Road & Bridge Condition Assessment",
    blurb:
      "Hazard assessment and condition surveys that keep national infrastructure safe.",
    image: "/assets/Road Safety Audit, Road & Bridge Condition Assessment.jpg",
    imageAlt: "Aerial view of a highway crossing a bridge.",
    variant: "light",
  },
  {
    icon: "Users",
    title: "Environmental, Social & Socioeconomic Survey",
    blurb:
      "Field surveys that ground design and safeguards work in the realities of affected communities.",
    image: "/assets/hero/Environmental, Social & Socioeconomic Survey.jpeg",
    imageAlt: "Fishers on a Bangladesh river where SRCL conducts socioeconomic survey work.",
    variant: "light",
  },
  {
    icon: "CloudSun",
    title: "Meteorology, Hydrology & Morphology Study",
    blurb:
      "Climate, water, and river-morphology studies for a changing delta.",
    image: "/assets/hero/haor.jpg",
    imageAlt: "Haor wetland in Bangladesh, a focus of SRCL hydrology and morphology studies.",
    variant: "light",
  },
  {
    icon: "Home",
    title: "Land Acquisition, Resettlement Plan & Livelihood Restoration",
    blurb:
      "Resettlement action plans and livelihood restoration that keep land acquisition fair and accountable.",
    image: "/assets/hero/Land Acquisition, Resettlement Plan & Livelihood Restoration.jpg",
    imageAlt: "SRCL team with local government officials on a land acquisition and resettlement assignment.",
    variant: "dark",
  },
  {
    icon: "TrendingUp",
    title: "Economic, Financial & Cost-Benefit Analysis",
    blurb:
      "Financial and economic analysis that tests whether a project is worth building.",
    image:
      "https://images.unsplash.com/photo-1745270917449-c2e2c5806586?w=1400&q=80&auto=format&fit=crop",
    imageAlt: "A financial chart showing an upward growth trend.",
    variant: "light",
  },
  {
    icon: "Flame",
    title: "Factory Engineering Assessment, Structural, Electrical & Fire Safety Inspection",
    blurb:
      "Structural, electrical, and fire safety inspection that keeps industrial facilities compliant and safe.",
    image:
      "/assets/hero/Factory Engineering Assessment, Structural, Electrical & Fire Safety Inspection.jpeg",
    imageAlt: "A worker in protective equipment inspecting industrial machinery.",
    variant: "light",
  },
  {
    icon: "GraduationCap",
    title: "Capacity Building, Training & Knowledge Development",
    blurb:
      "Training and knowledge programmes that build lasting technical capacity within client institutions.",
    image: "/assets/hero/Capacity Building, Training & Knowledge Development.jpeg",
    imageAlt: "Participants engaged in a training and capacity-building session.",
    variant: "light",
  },
];

export interface Client {
  name: string;
  short: string;
}

export const CLIENTS: readonly Client[] = [
  { name: "Roads & Highways Department", short: "RHD" },
  { name: "Local Government Engineering Dept.", short: "LGED" },
  { name: "Public Works Department", short: "PWD" },
  { name: "Dept. of Public Health Engineering", short: "DPHE" },
  { name: "World Bank", short: "World Bank" },
  { name: "UNDP", short: "UNDP" },
  { name: "Bangladesh Railway", short: "Bangladesh Railway" },
];

export interface Sister {
  /** Short brand mark / abbreviation. */
  name: string;
  /** Full registered name (used as the accessible logo label). */
  fullName: string;
  tag: string;
  /** One-line service summary shown in the hover tooltip. */
  description: string;
  /** Transparent logo in /public/assets/sisters. */
  logo: string;
}

export const SISTERS: readonly Sister[] = [
  {
    name: "ROS-CON",
    fullName: "Rose Builders and Construction",
    tag: "Construction",
    description:
      "Civil construction and building contractor delivering roads, structures, and infrastructure works.",
    logo: "/assets/sisters/ros-con.png",
  },
  {
    name: "CRT",
    fullName: "Captain Rose Technologies",
    tag: "Technology",
    description:
      "Technology arm providing IT systems, software, and digital solutions for the group and its clients.",
    logo: "/assets/sisters/crt.png",
  },
  {
    name: "PTI",
    fullName: "Professional Training Institute",
    tag: "Training",
    description:
      "Vocational and professional skills training, building workforce capacity through certified courses.",
    logo: "/assets/sisters/pti.png",
  },
  {
    name: "CARP",
    fullName: "Community Advancement for Rural People",
    tag: "Rural development",
    description:
      "Rural development programs advancing livelihoods, community welfare, and social services in underserved areas.",
    logo: "/assets/sisters/carp.png",
  },
  {
    name: "Rose Export Import",
    fullName: "Rose Export Import",
    tag: "Trade",
    description:
      "Import and export trading of goods, connecting local supply with regional and global markets.",
    logo: "/assets/sisters/rose-export-import.png",
  },
  {
    name: "Rose Agro",
    fullName: "Rose Agro",
    tag: "Agriculture",
    description:
      "Agricultural production and agro services supporting modern, sustainable farming and supply.",
    logo: "/assets/sisters/rose-agro.png",
  },
  {
    name: "G-Card",
    fullName: "G-Card",
    tag: "Services",
    description:
      "Card and membership services delivering customer benefits, loyalty, and value-added programs.",
    logo: "/assets/sisters/g-card.png",
  },
];

export interface Leader {
  name: string;
  role: string;
  image: string;
}

export const LEADERSHIP: readonly Leader[] = [
  {
    name: "Jubaida Akhter",
    role: "Chairman",
    image: "/assets/leadership/chairman.png",
  },
  {
    name: "Abu Jubayer",
    role: "Managing Director",
    image: "/assets/leadership/MD-SRCL.jpg",
  },
];

export const ABOUT = {
  mission:
    "To lead in sustainable research and consultancy by pairing scientific rigour with on-the-ground delivery, helping clients move public works forward responsibly and manage natural resources for the long term.",
  vision:
    "To be Bangladesh's most trusted environmental and engineering consultancy, setting the benchmark for quality, integrity, and sustainable practice on national and international projects.",
  values: [
    "Integrity",
    "Diversity",
    "Quality",
    "Commitment",
    "Sustainability",
    "Safety",
  ],
} as const;

export const CONTACT = {
  email: "srcl.group.bd@gmail.com",
  whatsapp: "+880 1711459532",
  phone: "+880 1711459532",
  address: "Al-Amin Millennium Tower, Suite #A11, 75–76 Kakrail, Dhaka-1217, Bangladesh",
  tagline: "Sustainability for future.",
  founded: "EST. 2014 · DHAKA, BANGLADESH",
} as const;
