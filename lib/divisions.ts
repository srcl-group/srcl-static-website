/**
 * SRCL's 14 specialist divisions. Six "flagship" divisions get their own page
 * with long-form copy; the rest appear as cards on the /expertise hub.
 *
 * NOTE: long-form copy here is written in SRCL's own voice. The live site's
 * division text was partly copied from a competitor (CEGIS); none of that
 * wording is reproduced. `theme` links a division to its real projects.
 */

import type { Project } from "./projects";

export interface Division {
  slug: string;
  name: string;
  /** lucide-react icon key (mapped in expertise components). */
  icon: string;
  /** One-line summary for hub cards. */
  blurb: string;
  flagship: boolean;
  /** Banner photo for the division page (flagship pages only). */
  image?: string;
  imageAlt?: string;
  /** Links related projects from the register (flagship pages only). */
  theme?: Project["theme"];
  /** Long-form intro paragraphs (flagship pages only). */
  intro?: readonly string[];
  /** What the division does (flagship pages only). */
  capabilities?: readonly string[];
}

export const DIVISIONS: readonly Division[] = [
  {
    slug: "water-resources-management",
    name: "Water Resources Management",
    icon: "Droplets",
    blurb:
      "Planning and assessment for surface and groundwater, irrigation, drainage, and water supply.",
    flagship: true,
    image: "/assets/hero/fisheries.jpg",
    imageAlt: "Rural water supply and sanitation infrastructure in Bangladesh.",
    theme: "water",
    intro: [
      "The Water Resources Management Division plans and assesses surface-water and groundwater systems, irrigation and drainage networks, and rural and municipal water supply. Its work supports government and development clients in using scarce water resources efficiently and equitably.",
      "Assignments range from sectoral water assessments and technology mapping to feasibility studies for excavation, renovation, and salinity management across Bangladesh's districts and coastal belt.",
    ],
    capabilities: [
      "Surface-water and groundwater assessment",
      "Water supply technology mapping",
      "Irrigation, drainage, and salinity studies",
      "Feasibility studies for water infrastructure",
    ],
  },
  {
    slug: "river-delta-coastal-morphology",
    name: "River, Delta and Coastal Morphology",
    icon: "Waves",
    blurb:
      "Morphological study of rivers, the delta, and the coast: erosion, accretion, and dredging.",
    flagship: true,
    image: "/assets/hero/river-delta-morphology.jpeg",
    imageAlt: "River and waterway in Bangladesh's deltaic landscape.",
    theme: "river",
    intro: [
      "The River, Delta and Coastal Morphology Division studies the behaviour of Bangladesh's rivers, its delta, and its coastline. It analyses erosion and accretion, channel migration, sediment transport, and the morphological response to engineering interventions.",
      "Findings inform dredging plans, bank protection, and resilient design for infrastructure built on and along the country's dynamic river systems.",
    ],
    capabilities: [
      "River morphology and channel analysis",
      "Erosion and accretion assessment",
      "Sediment transport and dredging studies",
      "Coastal and delta change detection",
    ],
  },
  {
    slug: "climate-change-disaster-management",
    name: "Climate Change and Disaster Management",
    icon: "CloudSun",
    blurb:
      "Climate-risk assessment, adaptation strategy, and disaster risk reduction for a changing delta.",
    flagship: true,
    image: "/assets/hero/haor.jpg",
    imageAlt: "Flood-prone haor wetland in Bangladesh, exposed to climate risk.",
    theme: "climate",
    intro: [
      "The Climate Change and Disaster Management Division provides climate-risk assessments, adaptation strategies, and disaster-management planning. Using statistical analysis and modelling tools, it studies hydrological systems and supports the design of resilient infrastructure.",
      "Core areas include climate science, risk and vulnerability assessment, disaster risk reduction, and early-warning systems, with resilience strategies for water, agriculture, infrastructure, ecosystems, and livelihoods.",
    ],
    capabilities: [
      "Climate risk and vulnerability assessment",
      "Adaptation and mitigation strategy",
      "Disaster risk reduction and early warning",
      "Capacity building and training modules",
    ],
  },
  {
    slug: "ecology-forestry-biodiversity",
    name: "Ecology, Forestry & Biodiversity",
    icon: "Leaf",
    blurb:
      "Ecosystem, forest, and biodiversity studies that protect what development touches.",
    flagship: true,
    image: "/assets/hero/conservation-coxs-bazar.jpg",
    imageAlt: "Coastal conservation landscape near Cox's Bazar, Bangladesh.",
    theme: "ecology",
    intro: [
      "The Ecology, Forestry & Biodiversity Division assesses ecosystems, forests, and biodiversity, and designs management plans that protect natural capital while development proceeds.",
      "Its work spans land-cover and natural-capital mapping, collaborative forest management planning, and ecological assessment that feeds directly into environmental safeguards.",
    ],
    capabilities: [
      "Biodiversity and ecological assessment",
      "Forest and natural-capital mapping",
      "Collaborative forest management plans",
      "Ecosystem services and conservation planning",
    ],
  },
  {
    slug: "geoinformatics-gis",
    name: "Geographic Information System (GIS)",
    icon: "Map",
    blurb:
      "Spatial analysis, mapping, and field-survey systems that turn terrain into decisions.",
    flagship: true,
    image: "/assets/hero/GIS Mapping, 3D Visualization & Geotechnical Investigation.jpeg",
    imageAlt: "GIS forest-mapping output from the SUFAL programme.",
    theme: "gis",
    intro: [
      "The GIS Division builds spatial datasets and analysis that turn terrain and field observations into decisions. It runs field surveys, manages geospatial databases, and produces the maps that underpin planning, assessment, and infrastructure design.",
      "Recent assignments include national land-cover and natural-capital mapping and large-scale field surveys for government and development partners.",
    ],
    capabilities: [
      "GIS field survey and data collection",
      "Spatial analysis and modelling",
      "Thematic and natural-capital mapping",
      "Geospatial database management",
    ],
  },
  {
    slug: "remote-sensing",
    name: "Remote Sensing",
    icon: "Satellite",
    blurb:
      "Satellite and aerial sensing for land cover, change detection, and resource mapping.",
    flagship: true,
    image: "/assets/hero/aerial-drone-survey.jpg",
    imageAlt: "Aerial drone survey of a project corridor by SRCL's team.",
    theme: "remote-sensing",
    intro: [
      "The Remote Sensing Division produces land-cover and land-use data, natural-resource maps, and change-detection studies such as erosion-accretion mapping, flood-inundation mapping, and agricultural crop mapping.",
      "It also delivers environmental-impact-assessment mapping and generates clutter data for wireless telecommunication network planning, using current satellite and aerial sensing technologies.",
    ],
    capabilities: [
      "Land cover and land use mapping",
      "Erosion-accretion, flood, and crop mapping",
      "Change-detection analysis",
      "EIA mapping and telecom clutter data",
    ],
  },
  {
    slug: "carbon-credit",
    name: "Carbon Credit",
    icon: "Recycle",
    blurb:
      "Carbon credit project development, certification support, and market access advisory.",
    flagship: true,
    image: "/assets/hero/carbon-credit.jpeg",
    imageAlt: "Environmental site assessment representative of SRCL's carbon credit advisory work.",
    theme: "climate",
    intro: [
      "The Carbon Credit Division advises clients on generating, verifying, and trading carbon credits from qualifying emission-reduction and offset projects. It supports project design, measurement, reporting, and verification (MRV) processes aligned with recognized carbon standards.",
      "This is a distinct service line from SRCL's climate-risk and disaster-management work: it focuses on carbon market access and offset project commercialization, helping clients turn emission reductions into a tradable, certified asset.",
    ],
    capabilities: [
      "Carbon credit project development and certification support",
      "MRV (Measurement, Reporting, Verification) advisory",
      "Carbon market access and trading consultancy",
      "Offset project design and feasibility",
    ],
  },

  // ── Non-flagship divisions (hub cards only) ──
  {
    slug: "socio-economic-institutional",
    name: "Socio-Economic & Institutional",
    icon: "Users",
    blurb:
      "Socio-economic surveys, gender mainstreaming, and institutional assessment.",
    flagship: false,
    image: "/assets/hero/Environmental, Social & Socioeconomic Survey.jpeg",
    imageAlt: "Stakeholders gathered for a socio-economic and institutional consultation.",
  },
  {
    slug: "agriculture-fisheries-livestock",
    name: "Agriculture, Fisheries & Livestock",
    icon: "Sprout",
    blurb:
      "Feasibility and stocktaking studies across agriculture, fisheries, and livestock.",
    flagship: false,
    image:
      "https://images.unsplash.com/photo-1677142710790-c8d4dfe9e504?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Farmers working a rice paddy field.",
  },
  {
    slug: "power-energy-mineral-resources",
    name: "Power, Energy & Mineral Resources",
    icon: "Zap",
    blurb: "Studies and advisory across the power, energy, and mineral-resource sectors.",
    flagship: false,
    image:
      "https://images.unsplash.com/photo-1677273459827-e212995b079d?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Aerial view of a solar power installation.",
  },
  {
    slug: "database-ict-system-management",
    name: "Database, ICT & System Management",
    icon: "Database",
    blurb: "Data systems, ICT infrastructure, and system management for projects.",
    flagship: false,
    image:
      "https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Server racks in a data centre.",
  },
  {
    slug: "research-development-training",
    name: "Research, Development & Training",
    icon: "GraduationCap",
    blurb: "Applied research, methodology development, and capacity-building programmes.",
    flagship: false,
    image:
      "https://images.unsplash.com/photo-1758685848587-7bc7487b6e85?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Researchers working in a laboratory.",
  },
  {
    slug: "quality-management-publication",
    name: "Quality Management & Publication",
    icon: "BadgeCheck",
    blurb: "Quality assurance, reporting standards, and publication of project outputs.",
    flagship: false,
    image:
      "https://images.unsplash.com/photo-1642188537432-41c8a331ebdb?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "A clipboard with a quality checklist.",
  },
  {
    slug: "human-resources-business-development",
    name: "Human Resources & Business Development",
    icon: "Briefcase",
    blurb: "Talent, partnerships, and business development across the group.",
    flagship: false,
    image:
      "https://images.unsplash.com/photo-1521790797524-b2497295b8a0?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Two professionals shaking hands.",
  },
  {
    slug: "administration-finance",
    name: "Administration & Finance",
    icon: "Building2",
    blurb: "Administration, finance, and operational support for every engagement.",
    flagship: false,
    image:
      "https://images.unsplash.com/photo-1625225233840-695456021cde?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "A calculator and pen on a desk for administrative bookkeeping.",
  },
];

export const FLAGSHIP_DIVISIONS = DIVISIONS.filter((d) => d.flagship);

export function getDivision(slug: string): Division | undefined {
  return DIVISIONS.find((d) => d.slug === slug);
}
