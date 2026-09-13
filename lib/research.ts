/**
 * SRCL researchers' published journal articles and conference papers.
 * Source: internal research output list.
 */

export interface Publication {
  title: string;
  authors: string;
  publishedIn: string;
  year: number;
  field: string;
  status: string;
  description: string;
  doi?: string;
}

export const PUBLICATIONS: readonly Publication[] = [
  {
    title: "Chronological history and destruction pattern of tornados in Bangladesh",
    authors: "Hosen, M. S., & Jubayer, A.",
    publishedIn: "American Journal of Environmental Protection, 5(4), 71–81",
    year: 2016,
    field: "Disaster Risk Management, Environmental Hazards",
    status: "Published Research Article",
    description:
      "This study presents a chronological overview of tornado events in Bangladesh and analyzes their destruction patterns over time. It focuses on the frequency, spatial distribution, severity, and impacts of tornados on people, settlements, infrastructure, and the environment. The research is useful for understanding tornado-related disaster risks in Bangladesh and supports improved preparedness, early warning, and disaster management planning.",
  },
  {
    title:
      "Impact of cyclone Amphan on the water, sanitation, hygiene, and health (WASH) facilities of coastal Bangladesh",
    authors: "Rafa, N., Jubayer, A., & Uddin, S. M. N.",
    publishedIn: "Journal of Water, Sanitation and Hygiene for Development, 11(2), 304–313",
    year: 2021,
    field: "Water, Sanitation, Hygiene and Health (WASH)",
    status: "Published Research Article",
    description:
      "This study assesses the impact of Cyclone Amphan on water, sanitation, hygiene, and health facilities in coastal Bangladesh. It highlights how extreme climatic events damage WASH infrastructure, increase public health risks, and create additional vulnerabilities for coastal communities. The research provides useful evidence for disaster-resilient WASH planning, emergency response, and climate adaptation strategies in coastal areas.",
    doi: "https://doi.org/10.2166/washdev.2021.170",
  },
  {
    title:
      "A Multidimensional Baseline Framework for Climate-Resilient and Inclusive Rural Development in Northwestern Bangladesh",
    authors: "Jubayer, A., Kader, Z., & Suchi, J.",
    publishedIn:
      "International Conference on Soil, Water and Environmental Resilience in the Coastal Zone of Bangladesh Under a Changing Climate, Soil, Water and Environment Discipline, Khulna University, 17–18 April 2026",
    year: 2026,
    field: "Climate Change Adaptation, Rural Development, Sustainable Development",
    status: "Conference Paper (Presented at an International Conference)",
    description:
      "This conference paper proposes a multidimensional baseline framework for promoting climate-resilient and inclusive rural development in northwestern Bangladesh. The framework integrates environmental, socio-economic, infrastructure, governance, and climate vulnerability indicators to support evidence-based planning and policy formulation. It provides a practical foundation for identifying development priorities, strengthening community resilience, and advancing sustainable rural development under changing climate conditions.",
  },
];
