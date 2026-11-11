/**
 * SRCL project register. Sourced from Projects-details/ overview write-ups
 * (name, client, location, status, description) — no fabricated facts.
 * `summary` restates the real scope for cards. `images` is empty for
 * projects with no source photography (renders a gradient banner instead).
 * Pure data (RSC-safe), JSX-free.
 */

import type { DistrictId } from "./bd-geo";

export type ProjectStatus = "ongoing" | "completed";

export interface ProjectImage {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  location: string;
  status: ProjectStatus;
  /** Short factual restatement of scope for list cards. */
  summary: string;
  /** Full write-up body paragraph, where available. */
  description?: string;
  /** Photos converted from the source docx folder. Empty when none exist. */
  images: ProjectImage[];
  /** Theme key used to relate projects to expertise divisions. */
  theme:
    | "water"
    | "river"
    | "climate"
    | "ecology"
    | "agriculture"
    | "gis"
    | "remote-sensing"
    | "infrastructure"
    | "socio-economic";
  /** Districts this project touches. Empty for nationwide / multi-region programmes. */
  districts: DistrictId[];
}

function images(slug: string, count: number): ProjectImage[] {
  return Array.from({ length: count }, (_, i) => ({
    src: `/assets/projects/${slug}/${i + 1}.webp`,
    alt: `Site photo from the ${slug.replace(/-/g, " ")} project, image ${i + 1}.`,
  }));
}

export const PROJECTS: readonly Project[] = [
  {
    slug: "women-development-complexes-khulna-rajshahi-chattogram-gopalganj",
    title:
      "Construction of Women Development Complexes in the Divisional District Towns of Khulna, Rajshahi and Chattogram, and in Gopalganj District",
    client: "Department of Women Affairs, Ministry of Women and Children Affairs, Bangladesh",
    location:
      "Khulna, Rajshahi, and Chattogram Divisional District Headquarters, and Gopalganj District",
    status: "completed",
    summary:
      "Construction of modern women development complexes with vocational training and daycare facilities across Khulna, Rajshahi, Chattogram, and Gopalganj for the Department of Women Affairs.",
    description:
      "The “Construction of Women Development Complexes” project aims to accelerate gender equality and economic inclusion across key regions in Bangladesh. Implemented by the Department of Women Affairs, this initiative will establish modern facilities providing market-driven vocational training for disadvantaged and low-educated women. The complexes will also feature safe, integrated daycare centers to support working mothers entering the workforce. Budgeted at BDT 29,023.15 lakh, the project runs from July 2022 to June 2025.",
    images: images(
      "women-development-complexes-khulna-rajshahi-chattogram-gopalganj",
      2,
    ),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "women-affairs-district-complexes-phase-1",
    title:
      "Construction of District-Level Complexes for the Department of Women Affairs (1st Phase)",
    client: "Department of Women Affairs, Ministry of Women and Children Affairs, Bangladesh",
    location: "Narail, Dinajpur, Thakurgaon, Manikganj, Feni, and Sirajganj districts",
    status: "completed",
    summary:
      "Feasibility study for six-storey, women- and child-friendly district complexes with hostel and daycare facilities across six districts for the Department of Women Affairs.",
    description:
      "The Feasibility Study for the “Construction of Women Affairs Department Complexes at District Level (1st Phase)” aims to accelerate field-level women's development across Bangladesh. With an estimated budget of BDT 21,046.42 lakh, the project involves constructing six-storey modern, women- and child-friendly complexes. Each facility will feature administrative offices, training rooms for entrepreneurs, a 50-bed working women's hostel, and a 50-child daycare center. Additional amenities like legal aid cells, product exhibition spaces, and digital labs will be integrated to drive socio-economic empowerment. Implemented from July 2022 to June 2025, this initiative establishes a safe and supportive ecosystem for underprivileged and working women.",
    images: images("women-affairs-district-complexes-phase-1", 2),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "acc-divisional-offices-khulna-rangpur-rajshahi-barishal-sylhet",
    title:
      "Construction of New Buildings for the Khulna, Rangpur, Rajshahi, Barishal and Sylhet Divisional Offices of the Anti-Corruption Commission, and Vertical Extension of the Mymensingh Divisional Office",
    client: "Anti-Corruption Commission (ACC), Bangladesh",
    location: "Khulna, Rangpur, Rajshahi, Barishal, Sylhet, and Mymensingh Divisions",
    status: "completed",
    summary:
      "Feasibility study for five new Anti-Corruption Commission divisional offices and a vertical extension of the Mymensingh office, jointly implemented with the Public Works Department.",
    description:
      "This feasibility study marks a major step toward modernizing infrastructure for the Anti-Corruption Commission (ACC), jointly implemented with the Public Works Department. With an estimated budget of BDT 13,387.02 lakh, the project focuses on constructing five new divisional offices and vertically expanding the Mymensingh office. The initiative aims to provide an improved working environment for ACC officials while significantly reinforcing the security and confidentiality of sensitive case evidence and documents. Classified under the Orange: B environmental category, the project ensures sustainable development across all sites. Spanning six major divisions from January 2023 to June 2026, this structural transformation will greatly enhance the ACC's regional operational efficiency and administrative capacity.",
    images: images(
      "acc-divisional-offices-khulna-rangpur-rajshahi-barishal-sylhet",
      3,
    ),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "azimpur-residential-buildings-zone-c",
    title:
      "Construction of Multi-Storied Residential Buildings for Government Officers and Employees at Azimpur, Dhaka (Zone-C)",
    client: "Public Works Department (PWD)",
    location: "Azimpur, New Market, Dhaka, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for multi-storied residential buildings for government officers and employees at Azimpur, Dhaka, for the Public Works Department.",
    description:
      "This Feasibility Study for the “Construction of Multi-Storied Residential Buildings for Government Officers and Employees at Azimpur, Dhaka (Zone–C)” Project was conducted for the Public Works Department (PWD) under the Ministry of Housing and Public Works. The project aims to address the housing shortage of government officials and employees by developing modern, healthy, and sustainable residential facilities. Located in Azimpur, New Market, Dhaka, the initiative will also ensure efficient utilization of government land and support revenue generation. The proposed project has an estimated cost of BDT 77,459.12 million and is planned for implementation from July 2022 to June 2025.",
    images: images("azimpur-residential-buildings-zone-c", 1),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "azimpur-residential-flats-zone-d",
    title:
      "Construction of Multi-Storied Residential Flats for Government Employees inside Azimpur Government Colony, Dhaka (Zone-D)",
    client: "Public Works Department (PWD), Ministry of Housing and Public Works",
    location: "Azimpur Government Colony, New Market, Dhaka, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for multi-storied residential flats for government employees inside Azimpur Government Colony, Dhaka, for the Public Works Department.",
    description:
      "This feasibility study for the “Construction of Multi-Storied Residential Apartments for Government Employees within Azimpur Government Colony, Dhaka (Zone-D)” aims to eliminate the current housing shortage by providing modern, high-quality living facilities. Running from July 2025 to June 2028, this initiative optimizes underutilized government land to increase revenue while boosting employee efficiency through healthy, standard accommodations. Classified as an 'Orange Category' project under the Environment Conservation Rules 2023, it has an estimated budget of BDT 63,724.66 Lakh. This strategic development directly aligns with the national target of securing standard housing for 40% of public servants.",
    images: images("azimpur-residential-flats-zone-d", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "bpatc-12-storied-building-dhaka",
    title: "Construction of a 12-Storied Building for RPATC, Dhaka",
    client: "Bangladesh Public Administration Training Centre (BPATC) & Public Works Department (PWD)",
    location: "49, New Eskaton, Dhaka, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a modern 12-storey training building replacing an ageing six-storey structure at Dhaka RPATC, jointly implemented by BPATC and the Public Works Department.",
    description:
      "The Feasibility Study for the Construction of a 12-Storey Building at Dhaka RPATC has been initiated to significantly upgrade training infrastructure for public sector management. Implemented by BPATC and PWD under the Ministry of Public Administration, this Orange-B category project replaces an old 6-storey structure with a modern 12-storey facility featuring advanced classrooms, computer labs, and trainee accommodation. With an estimated budget of BDT 109.33 crore, the initiative directly supports Vision 2041 and SDGs 2030 by enhancing the efficiency, transparency, and accountability of public servants. The development is scheduled for implementation from July 2023 to June 2026 to ensure a highly capable and citizen-centric public administration.",
    images: images("bpatc-12-storied-building-dhaka", 1),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "bpsc-secretariat-building-2-security-printing-press",
    title:
      "Construction of Bangladesh Public Service Commission Secretariat Building-2 and Establishment of Security Printing Press",
    client: "Bangladesh Public Service Commission (BPSC)",
    location: "Agargaon, Sher-e-Bangla Nagar, Dhaka-1207, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a new BPSC secretariat building, a secure security printing press, and a 2,000-seat examination hall at Agargaon, Dhaka.",
    description:
      "The project evaluated the technical, financial, environmental, and institutional feasibility of developing a modern administrative facility, a secure security printing press, and a dedicated examination hall with a seating capacity of approximately 2,000 candidates. The proposed project is designed to strengthen the operational efficiency of the Bangladesh Public Service Commission, enhance the security and integrity of examination processes, and reduce dependency on external printing and examination facilities. Through comprehensive field investigations, stakeholder consultations, GIS-based spatial analysis, and cost–benefit assessments, the study confirms that the project holds strong potential to improve efficiency, transparency, and overall service delivery within Bangladesh's public recruitment system.",
    images: images("bpsc-secretariat-building-2-security-printing-press", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "customs-complex-rangpur",
    title:
      "Construction of Customs Complex including Administrative Building and Other Facilities for the Customs, Excise and VAT Commissionerate, Rangpur",
    client: "Customs, Excise and VAT Commissionerate, Rangpur",
    location: "Rangpur Sadar Upazila, Rangpur",
    status: "completed",
    summary:
      "Feasibility study for a modern customs complex with administrative building and support facilities at Rangpur Sadar Upazila for the Customs, Excise and VAT Commissionerate.",
    description:
      "The feasibility study for the proposed “Construction of Customs Complex including Administrative Building and Other Facilities for the Customs, Excise and VAT Commissionerate, Rangpur” assessed the technical, financial, environmental, and institutional viability of developing a modern customs complex in Rangpur Sadar Upazila. With an estimated cost of BDT 165.17 crore and implementation planned from July 2025 to June 2028, the project aims to enhance revenue administration through improved infrastructure, improved workplace facilities, and efficient service delivery. The study confirmed the project's potential to strengthen institutional capacity and support sustainable revenue management.",
    images: images("customs-complex-rangpur", 2),
    theme: "infrastructure",
    districts: ["rangpur"],
  },
  {
    slug: "dormitory-buildings-field-administration-phase-1",
    title:
      "Construction of Dormitory Buildings for Male and Female Officers Working in Field Administration (1st Phase)",
    client: "Internal Resources Division (IRD), Ministry of Finance, Government of Bangladesh",
    location:
      "Selected districts under Dhaka, Khulna, Barishal, Rajshahi, Rangpur, and Chattogram Divisions, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for modern four-storey dormitory buildings for male and female field administration officers across six divisions for the Internal Resources Division.",
    description:
      "The proposed “Construction of Dormitory Buildings for Male and Female Officers Working in Field Administration (1st Phase)” project is being undertaken by the Internal Resources Division, Ministry of Finance, and implemented by the Public Works Department. The project aims to construct modern four-stored dormitory buildings to provide improved residential facilities for field-level government officials. It is expected to enhance living conditions, operational efficiency, and service delivery in public administration. The project has an estimated cost of BDT 53,170.03 lakh and is scheduled for implementation from July 2023 to June 2026. The project area covers selected districts across the Dhaka, Khulna, Barishal, Rajshahi, Rangpur, and Chattogram Divisions of Bangladesh.",
    images: images("dormitory-buildings-field-administration-phase-1", 3),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "dhaka-medical-college-reconstruction",
    title: "Replacement and Reconstruction of Unusable Structures of Dhaka Medical College",
    client: "Directorate General of Medical Education (DGME)",
    location: "Bakshibazar, Lalbagh, Dhaka South City Corporation, Dhaka, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study to replace unserviceable structures at Dhaka Medical College with new academic, residential, and support infrastructure for the Directorate General of Medical Education.",
    description:
      "The feasibility study for the proposed “Replacement and Reconstruction of Unserviceable Structures of Dhaka Medical College” project has been successfully completed. Located at Bakshibazar, Lalbagh, Dhaka, the project aims to modernize and replace vulnerable existing facilities with safe, sustainable, and state-of-the-art academic, residential, and support infrastructure. Key components include a new academic building, student hostel, residential quarters, mosque, service facilities, and associated green infrastructure. The project will enhance the quality of medical education, strengthen institutional capacity, and improve accommodation and campus services for students and staff.",
    images: images("dhaka-medical-college-reconstruction", 3),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "karnaphuli-100-bed-upazila-health-complex",
    title: "Construction of 100-Bed Upazila Health Complex Project at Karnaphuli, Chattogram",
    client:
      "Directorate General of Health Services (DGHS), Health Services Division, Ministry of Health and Family Welfare",
    location: "Karnaphuli Upazila, Chattogram District, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a 100-bed upazila health complex serving approximately 2.4 million people in southern Chattogram for the Directorate General of Health Services.",
    description:
      "The proposed “Construction of a 100-Bed Upazila Health Complex at Karnaphuli, Chattogram” aims to establish a modern healthcare facility to improve access to quality medical services in southern Chattogram. Implemented under the Directorate General of Health Services, the project will provide specialized treatment, emergency care, and advanced diagnostic facilities while reducing pressure on major urban hospitals. The hospital is expected to serve approximately 2.4 million people from Karnaphuli and surrounding areas. With an estimated cost of BDT 294.96 crore, the project is scheduled for implementation from April 2026 to March 2029.",
    images: images("karnaphuli-100-bed-upazila-health-complex", 2),
    theme: "infrastructure",
    districts: ["chattogram"],
  },
  {
    slug: "rajshahi-central-jail-reconstruction",
    title: "Rajshahi Central Jail Reconstruction",
    client: "Department of Prisons, Ministry of Home Affairs, Government of Bangladesh",
    location: "Rajshahi Central Jail, Rajshahi District, Rajshahi Division, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study to modernize and expand Rajshahi Central Jail's inmate capacity and operational facilities for the Department of Prisons.",
    description:
      "The proposed “Reconstruction of Rajshahi Central Jail” project aims to modernize and expand the existing correctional facility by increasing inmate capacity and improving living and operational facilities. The project is being implemented by the Department of Prisons and the Public Works Department (PWD) under the Ministry of Home Affairs, Government of Bangladesh. Located in Rajshahi District, Rajshahi Division, the project will support improved prison management, security, and institutional services through upgraded infrastructure. The estimated project cost is BDT 501.53 crore, with implementation scheduled from July 2024 to June 2027.",
    images: images("rajshahi-central-jail-reconstruction", 3),
    theme: "infrastructure",
    districts: ["rajshahi"],
  },
  {
    slug: "dnc-divisional-offices-testing-laboratories",
    title:
      "Construction of Divisional Offices of the Department of Narcotics Control with Testing Laboratories in Three Divisions: Khulna, Rangpur and Mymensingh",
    client: "Department of Narcotics Control (DNC), Security Services Division, Ministry of Home Affairs",
    location: "Khulna, Rangpur, and Mymensingh Divisions",
    status: "completed",
    summary:
      "Feasibility study for divisional offices and chemical testing laboratories across Khulna, Rangpur, and Mymensingh for the Department of Narcotics Control.",
    description:
      "The project, titled “Construction of Divisional Offices of the Department of Narcotics Control with Testing Laboratories in Khulna, Rangpur, and Mymensingh Divisions,” aims to modernize infrastructure to boost anti-drug initiatives across Bangladesh. It involves establishing state-of-the-art divisional offices and advanced chemical testing laboratories to create a secure work environment and ensure the rapid, accurate testing of seized narcotics for speedier judicial outcomes. Ultimately, this initiative seeks to protect the youth from substance abuse, reduce addiction rates, and support the nation's socio-economic development. Implemented between January 2026 and December 2028, the project has an estimated budget of BDT 15,215.78 lakh.",
    images: images("dnc-divisional-offices-testing-laboratories", 5),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "narayanganj-dohs-flat-construction",
    title: "Feasibility Study for the Narayanganj DOHS Flat Construction",
    client: "Bangladesh Foundry and Engineering Works Limited (BFEW)",
    location: "Purba Isdair, Chashara, Narayanganj, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a modern residential complex at Purba Isdair, Narayanganj, for the Bangladesh Foundry and Engineering Works Limited.",
    description:
      "The Feasibility Study for the Narayanganj DOHS Apartment Construction Project has been undertaken by Bangladesh Foundry and Engineering Works Limited (BFEW) to assess the development of a modern residential complex at Purba Isdair, Chashara, Narayanganj. The project aims to provide high-quality housing facilities for both government and private sector residents while incorporating modern amenities suitable for military personnel and the general public. It is also expected to contribute to sustainable urban development in line with the Sustainable Development Goals (SDGs) 2030 and promote efficient utilization of underused land resources. Classified as an Orange-B Category project under the Environmental Conservation Rules, 1997, the proposed development emphasizes planned and environmentally responsible urban housing. The implementation period is scheduled from June 2023 to December 2026.",
    images: images("narayanganj-dohs-flat-construction", 1),
    theme: "infrastructure",
    districts: ["narayanganj"],
  },
  {
    slug: "sports-directorate-physical-education-college-mohammadpur",
    title:
      "Construction of the Administrative Building of the Directorate of Sports, Academic Building of the Physical Education College, and Other Ancillary Buildings at the Government Physical Education College Campus in Mohammadpur",
    client: "Department of Sports, Ministry of Youth and Sports",
    location: "Government Physical Education College Campus, Mohammadpur, Dhaka",
    status: "completed",
    summary:
      "Feasibility study for administrative, academic, and ancillary buildings at the Government Physical Education College campus in Mohammadpur for the Department of Sports.",
    description:
      "The Feasibility Study for the Construction of the Department of Sports Administrative Building, Academic Building of the Government Physical Education College, and Ancillary Facilities is being undertaken for the Department of Sports, Ministry of Youth and Sports. Located at the Government Physical Education College Campus, Mohammadpur, Dhaka, the project aims to develop modern administrative, academic, and residential facilities to enhance sports administration and educational activities. The estimated project cost is BDT 381.77 crore, with implementation scheduled from July 2024 to June 2027. The project is classified under the Orange Category as per the Environment Conservation Rules, 2023.",
    images: images(
      "sports-directorate-physical-education-college-mohammadpur",
      2,
    ),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "national-museum-complex-shahbag",
    title: "Feasibility Study for Establishment of National Museum Complex at Dhaka",
    client: "Bangladesh National Museum, Ministry of Cultural Affairs",
    location: "Shahbag, Dhaka, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a modern, internationally standard national museum complex at Shahbag, Dhaka, for the Bangladesh National Museum.",
    description:
      "The Feasibility Study for the Establishment of the National Museum Complex at Shahbag, Dhaka, was conducted to assess the development of a modern and internationally standard museum facility. The project was undertaken for the Bangladesh National Museum under the Ministry of Cultural Affairs. The proposed development aims to expand exhibition spaces, improve collection preservation through modern technologies, and strengthen institutional capacity. Located in Shahbag, Dhaka South City Corporation, the project has an estimated cost of BDT 374.37 crore and is classified under the Green Category. The study was completed during January 2020 – June 2023.",
    images: images("national-museum-complex-shahbag", 1),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "dnc-district-offices-phase-1",
    title: "Construction of District Offices of the Department of Narcotics Control (1st Phase)",
    client: "Department of Narcotics Control (DNC), Ministry of Home Affairs, Government of Bangladesh",
    location: "Faridpur, Cumilla, Barishal, Pabna, Naogaon, and Lalmonirhat Districts, Bangladesh",
    status: "completed",
    summary:
      "Construction of six district-level offices to decentralize and strengthen narcotics control operations for the Department of Narcotics Control.",
    description:
      "The “Construction of District Offices of the Department of Narcotics Control (1st Phase)” project aims to establish six district-level offices to strengthen narcotics control activities and improve public service delivery through decentralized operations. Implemented by the Department of Narcotics Control (DNC) under the Ministry of Home Affairs, the project will provide modern administrative facilities and an improved working environment for officials. The project has an estimated cost of BDT 120.27 crore and is scheduled for implementation from July 2025 to June 2028.",
    images: images("dnc-district-offices-phase-1", 2),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "kachari-ponds-restoration-mymensingh-division",
    title:
      "Renovation and Excavation of Kachari Ponds Adjacent to Upazila Land Offices and Union Land Offices, and Other Excavatable and Leasable Government Water Bodies in Mymensingh Division",
    client: "Ministry of Land, Government of the People's Republic of Bangladesh",
    location: "Mymensingh Division (Mymensingh, Netrokona, Jamalpur, Sherpur Districts), Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for restoring and excavating kachari ponds and other government water bodies across Mymensingh Division for the Ministry of Land.",
    description:
      "This feasibility study project titled “Restoration and Excavation of Kachari Ponds adjacent to Upazila and Union Land Offices and other Government Water Bodies in Mymensingh Division” is an initiative of the Ministry of Land, Government of the People's Republic of Bangladesh. The project will be implemented by the Land Reform Board under the guidance of the Planning Commission's Physical Infrastructure Division. It aims to ensure sustainable restoration, excavation, and management of government-owned water bodies to enhance revenue generation, fish production, water availability, employment opportunities, and environmental balance. The total estimated project cost is BDT 30,896.89 lakh, with an implementation period from July 2025 to June 2028.",
    images: images(
      "kachari-ponds-restoration-mymensingh-division",
      6,
    ),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "chattogram-tax-building-nbr",
    title: "Construction of Chattogram Tax Building",
    client: "National Board of Revenue (NBR)",
    location: "Agrabad, Chattogram, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a 20-storey tax office complex with a data center and one-stop taxpayer services at Agrabad, Chattogram, for the National Board of Revenue.",
    description:
      "The Feasibility Study for the Construction of the Chattogram Tax Building has been undertaken for the National Board of Revenue at Agrabad, Chattogram. The project, with an estimated cost of BDT 437.07 crore, is scheduled for implementation from January 2025 to December 2028. It proposes the construction of a 20-storey tax office complex with three basement levels and a total floor area of approximately 46,744 sq. m. The development will include a data center, one-stop taxpayer service facilities, and supporting infrastructure such as parking, roads, drainage, and utility services. The project aims to strengthen tax administration, improve service delivery, and enhance revenue collection efficiency.",
    images: images("chattogram-tax-building-nbr", 1),
    theme: "infrastructure",
    districts: ["chattogram"],
  },
  {
    slug: "central-human-resource-development-center-savar",
    title: "Strengthening and Modernization of Central Human Resource Development Center",
    client: "Department of Youth Development",
    location: "Baroigram, Rajfulbaria, Savar, Dhaka",
    status: "completed",
    summary:
      "Feasibility study to expand and modernize training infrastructure at the Central Human Resource Development Center in Savar for the Department of Youth Development.",
    description:
      "The feasibility study for the “Strengthening and Modernization of the Central Human Resource Development Center” project was conducted to assess the expansion and modernization of training facilities in Savar, Dhaka. The project, under the Ministry of Youth and Sports, aims to enhance infrastructure, introduce modern training equipment, and improve support facilities for skill development. With an estimated cost of Tk. 20,778.11 lakh, the project seeks to develop internationally competitive human resources and strengthen youth training capacity. The project is classified as Orange-B Category and is scheduled for implementation from January 2023 to December 2025.",
    images: images(
      "central-human-resource-development-center-savar",
      3,
    ),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "passport-personalization-complex-2-uttara",
    title: "Construction of a Multi-Storied Building for Passport Personalization Complex-2 at Uttara",
    client: "Security Services Division, Ministry of Home Affairs",
    location: "Uttara (Sector 16), Dhaka North City Corporation, Dhaka",
    status: "completed",
    summary:
      "Feasibility study for a multi-storied Passport Personalization Complex-2 at Uttara to deliver modern e-passport services for the Security Services Division.",
    description:
      "The project “Passport Personalization Complex-2 (Multi-storey Building) at Uttara” is a government initiative to upgrade Bangladesh's immigration infrastructure with modern e-passport facilities and advanced technical training. Jointly implemented by the Department of Immigration and Passports and the Public Works Department (PWD), it aims to deliver international-standard services through highly skilled personnel. Classified under the environmental 'Orange' category, the project has an estimated budget of BDT 11,856.10 lakh and an implementation timeline from January 2026 to December 2028.",
    images: images("passport-personalization-complex-2-uttara", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "employees-welfare-board-commercial-building-motijheel",
    title:
      "Construction Project of a 15-Storey Commercial Building with One Semi-Basement and Two Basements for the Bangladesh Employees Welfare Board",
    client: "Bangladesh Employees Welfare Board",
    location: "AGB Colony, Motijheel, Dhaka-1222, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a 15-storey commercial building with semi-basement and two basements at AGB Colony, Motijheel, for the Bangladesh Employees Welfare Board.",
    description:
      "The feasibility Study for the Construction of a 15-Storey Commercial Building with One Semi-Basement and Two Basements for the Bangladesh Employees Welfare Board was conducted to assess the viability of the proposed development at AGB Colony, Motijheel, Dhaka-1222. The project is being implemented by the Public Works Department (PWD) under the Ministry of Public Administration and the Ministry of Housing and Public Works. With an estimated cost of BDT 171.73 crore, the project aims to optimize government land use, increase revenue generation, and meet the growing demand for commercial space in Motijheel. The study also evaluates technical, financial, environmental, and regulatory aspects to ensure sustainable project implementation.",
    images: images(
      "employees-welfare-board-commercial-building-motijheel",
      2,
    ),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "hathazari-600-bed-general-hospital",
    title:
      "Construction of a 600-Bed General Hospital, Nursing Institute and Regional Health Management Training Center at Hathazari, Chattogram",
    client:
      "Directorate General of Health Services (DGHS), Ministry of Health and Family Welfare, Government of Bangladesh",
    location: "Hathazari, Chattogram, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a 600-bed general hospital, nursing institute, and regional health management training center at Hathazari serving greater Chattogram for the Directorate General of Health Services.",
    description:
      "The “Construction of a 600-Bed General Hospital, Nursing Institute, and Regional Health Management Training Center at Hathazari, Chattogram” is a healthcare infrastructure project undertaken by the Health Services Division, Ministry of Health and Family Welfare, with the Directorate General of Health Services (DGHS) as the implementing agency. The project will be implemented in Hathazari, Chattogram from April 2026 to March 2030 at an estimated cost of BDT 1,497.51 crore. It aims to provide modern specialized healthcare, nursing education, and health management training services for the greater Chattogram region and adjoining hill districts. The project is expected to improve healthcare accessibility, reduce pressure on existing tertiary hospitals, and strengthen regional health services.",
    images: images("hathazari-600-bed-general-hospital", 4),
    theme: "infrastructure",
    districts: ["chattogram"],
  },
  {
    slug: "motijheel-ideal-zone-residential-buildings",
    title:
      "Construction of Multi-Storey Residential Buildings for Government Employees at Motijheel Ideal Zone",
    client: "Public Works Department (PWD)",
    location: "Motijheel Government Colony, Ideal Zone, Motijheel, Dhaka, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for multi-storied residential buildings for government employees at Motijheel Government Colony's Ideal Zone for the Public Works Department.",
    description:
      "The “Construction of Multi-storied Residential Buildings for Government Employees at the Motijheel Ideal Zone” project is being implemented by the Public Works Department (PWD) under the Ministry of Housing and Public Works, Government of Bangladesh. The project aims to develop modern residential facilities for government employees through the construction of high-rise apartment buildings and supporting infrastructure. The project is located at Motijheel Government Colony, Ideal Zone, Motijheel, Dhaka, with an implementation period from July 2025 to June 2029.",
    images: images("motijheel-ideal-zone-residential-buildings", 3),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "khulna-customs-vat-infrastructure",
    title: "Khulna Customs and VAT Infrastructure Development Project",
    client: "Customs, Excise and VAT Commissionerate, Khulna",
    location: "Khalishpur, Khulna, Bangladesh",
    status: "completed",
    summary:
      "Development of a modern office complex to improve operational efficiency and revenue administration for the Customs, Excise and VAT Commissionerate, Khulna.",
    description:
      "The Khulna Customs and VAT Infrastructure Development Project aims to develop a modern office complex for the Customs, Excise and VAT Commissionerate, Khulna to enhance operational efficiency, staff facilities, and revenue administration services. The project is being implemented under the Ministry of Finance (Internal Resources Division) through the Public Works Department (PWD). Located in Khalishpur, Khulna, the project is classified as an Orange Category development under the Environmental Conservation Rules, 1997, with an implementation period from July 2024 to June 2027.",
    images: images("khulna-customs-vat-infrastructure", 1),
    theme: "infrastructure",
    districts: ["khulna"],
  },
  {
    slug: "karmasangsthan-bank-building",
    title: "Construction of the Employment Bank Building",
    client: "Karmasangsthan Bank and Public Works Department",
    location: "01 RAJUK Avenue, Motijheel, Dhaka",
    status: "completed",
    summary:
      "Feasibility study for a 25-storey office building for Karmasangsthan Bank and three other specialized banks at RAJUK Avenue, Motijheel.",
    description:
      "The feasibility study for the “Construction of Karmasangsthan Bank Building” project aims to develop a modern office facility for Karmasangsthan Bank and three other specialized banks: Ansar-VDP Unnayan Bank, Probashi Kallyan Bank, and Palli Sanchay Bank. The project will be implemented by Karmasangsthan Bank and the Public Works Department (PWD) under the Financial Institutions Division, Ministry of Finance. It includes a 25-storey office building with 4 basement levels at 01 RAJUK Avenue, Motijheel, Dhaka, along with essential utility and support facilities. The estimated cost is BDT 28,281.94 lakh, fully financed by the Government of Bangladesh. Scheduled for implementation from January 2026 to December 2029, the project is expected to strengthen institutional capacity, improve banking operations, and support better administrative coordination.",
    images: images("karmasangsthan-bank-building", 1),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "kurigram-district-jail-reconstruction",
    title: "Reconstruction of Kurigram District Jail",
    client: "Security Services Division, Ministry of Home Affairs",
    location: "Kurigram District, Rangpur Division, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a modern, secure correctional facility to improve inmate welfare and rehabilitation services in Kurigram District for the Security Services Division.",
    description:
      "The “Reconstruction of Kurigram District Jail” Project aims to establish a modern, secure, and sustainable correctional facility in Kurigram District, Rangpur Division, Bangladesh. The project is sponsored by the Security Services Division, Ministry of Home Affairs and implemented by the Department of Prisons and the Public Works Department (PWD). With an estimated cost of BDT 325.39 crore, the project will be implemented from October 2025 to October 2028. The initiative focuses on improving inmate welfare, rehabilitation services, prison management efficiency, and overall correctional infrastructure.",
    images: images("kurigram-district-jail-reconstruction", 2),
    theme: "infrastructure",
    districts: ["kurigram"],
  },
  {
    slug: "mirpur-tolarbag-paikpara-residential-pwd-complex",
    title:
      "Construction of Multi-Storied Residential Buildings for Government Officers and Employees and Public Works Office Complex cum Dormitory Building at Mirpur Tolarbag and Paikpara, Dhaka",
    client: "Public Works Department (PWD)",
    location: "Tolarbag and Paikpara, Mirpur, Dhaka",
    status: "completed",
    summary:
      "Feasibility study for residential buildings and a PWD office complex cum dormitory at Tolarbag and Paikpara, Mirpur, Dhaka, for the Public Works Department.",
    description:
      "The project involves a feasibility study for constructing multi-storied residential buildings and a PWD office complex cum dormitory at Tolarbag and Paikpara, Mirpur, Dhaka. It is initiated by the Ministry of Housing and Public Works and implemented by the Public Works Department (PWD). The project aims to reduce housing shortages for government officers and employees by providing modern, safe, and healthy accommodation. It will also ensure proper use of government land and improve employee productivity. The estimated project cost is BDT 169,863.30 crore, and the project is classified as Orange Category under environmental regulations.",
    images: images(
      "mirpur-tolarbag-paikpara-residential-pwd-complex",
      1,
    ),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "women-affairs-training-academy-auditorium-daycare",
    title:
      "Construction of Permanent Buildings for the Training Academy, Auditorium, and Daycare Center of the Department of Women Affairs",
    client: "Department of Women Affairs",
    location: "Dhaka, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a 20-storey building housing a training academy, auditorium, and daycare center for the Department of Women Affairs in Dhaka.",
    description:
      "The feasibility study was conducted for the Construction of Permanent Building for the Department of Women Affairs Training Academy, Auditorium and Day Care Centre. The project is initiated by the Ministry of Women and Children Affairs and implemented by the Department of Women Affairs. It aims to construct a 20-storey building at 37/3, Eskaton Garden Road, Dhaka, including a training academy, auditorium, day care centre, dormitory, office spaces and parking facilities. The estimated project cost is BDT 15,000.00 lakh, and it falls under the Orange-B environmental category. The implementation period is July 2022 to June 2025.",
    images: images(
      "women-affairs-training-academy-auditorium-daycare",
      1,
    ),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "motijheel-al-helal-zone-residential-building",
    title: "Construction of Multi-Storey Residential Building for Government Officials at Motijheel Al-Helal Zone",
    client: "Ministry of Housing and Public Works / PWD",
    location: "Motijheel Government Colony, Al-Helal Zone, Dhaka",
    status: "completed",
    summary:
      "Feasibility study for a multi-storied residential building for government officials at Motijheel Government Colony's Al-Helal Zone for the Ministry of Housing and Public Works.",
    description:
      "The project “Construction of Multi-Storied Residential Building for Government Officials at Motijheel Al-Helal Zone” aims to provide modern housing facilities for government officials and ensure proper use of government land. It is initiated by the Ministry of Housing and Public Works and implemented by PWD and the Department of Architecture. The estimated cost is BDT 176,543.03 lakh, and the implementation period is July 2023 to June 2026.",
    images: images("motijheel-al-helal-zone-residential-building", 1),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "nioh-vertical-expansion-eye-hospital",
    title:
      "Vertical Expansion and Upgradation of the National Institute of Ophthalmology and Hospital to International Standard",
    client: "Directorate General of Health Services (DGHS)",
    location: "Sher-e-Bangla Nagar, Dhaka, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study to expand the National Institute of Ophthalmology and Hospital from 250 to 500 beds with modernized facilities for the Directorate General of Health Services.",
    description:
      "The “Vertical Expansion and Upgradation of the National Institute of Ophthalmology & Hospital to International Standards” project aims to transform the existing 250-bed facility into a modern 500-bed specialized eye hospital in Sher-e-Bangla Nagar, Dhaka. Implemented by the Directorate General of Health Services (DGHS) under the Health Services Division, the project includes vertical expansion, facility modernization, advanced medical equipment procurement, and professional training for healthcare staff. With an estimated cost of BDT 378.01 crore, the project will be implemented from October 2025 to June 2028 to strengthen the quality and accessibility of eye care services in Bangladesh.",
    images: images("nioh-vertical-expansion-eye-hospital", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "national-youth-development-institute-savar",
    title: "Construction of National Youth Development Institute Building",
    client: "Department of Youth Development",
    location: "Rajfulbaria, Savar, Dhaka",
    status: "completed",
    summary:
      "Construction of a National Youth Development Institute building at Rajfulbaria, Savar, to train around 2,500 youth annually for the Department of Youth Development.",
    description:
      "The “National Youth Development Institute Building Construction Project” aims to expand youth training infrastructure at Rajfulbaria, Savar, Dhaka. Implemented by the Department of Youth Development under the Ministry of Youth and Sports, the project will improve training, accommodation, modern equipment, and recreational facilities. It targets training about 2,500 youth annually through around 50 courses/workshops.",
    images: images("national-youth-development-institute-savar", 3),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "nilphamari-bangladesh-china-friendship-hospital",
    title:
      "Establishment of a 1000 Bed Bangladesh-China Friendship General Hospital to Provide Advanced Medical Services",
    client: "Directorate General of Health Services (DGHS)",
    location: "Nilphamari Sadar, Nilphamari, Rangpur Division, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a 1,000-bed tertiary hospital at Nilphamari Sadar to strengthen healthcare access across northern Bangladesh for the Directorate General of Health Services.",
    description:
      "The “Establishment of a 1000-Bed Bangladesh-China Friendship General Hospital to Provide Advanced Medical Services” project aims to develop a modern tertiary healthcare facility in Nilphamari Sadar, Rangpur Division. Implemented by the Directorate General of Health Services (DGHS), the hospital will provide advanced medical, diagnostic, and emergency healthcare services for the greater northern region of Bangladesh. With an estimated cost of BDT 245,934.97 lakh, the project is expected to improve healthcare accessibility and strengthen regional health infrastructure. The implementation period is January 2026 to December 2029.",
    images: images(
      "nilphamari-bangladesh-china-friendship-hospital",
      3,
    ),
    theme: "infrastructure",
    districts: ["nilfamari"],
  },
  {
    slug: "new-pwd-building-segunbagicha",
    title: "Construction of New Public Works Building",
    client: "Public Works Department (PWD)",
    location: "Segunbagicha, Dhaka",
    status: "completed",
    summary:
      "Feasibility study for a modern Public Works Department office building at Segunbagicha, Dhaka, to improve working conditions and records security.",
    description:
      "The “Construction of New PWD Bhaban” feasibility study focuses on developing a modern office building at Segunbagicha, Dhaka for the Public Works Department. The project aims to improve the working environment for PWD officials and strengthen the security of official records. It is sponsored by the Ministry of Housing and Public Works and implemented by Public Works Department (PWD). The estimated cost is BDT 106,958.13 lakh, with an implementation period from July 2022 to June 2025.",
    images: images("new-pwd-building-segunbagicha", 3),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "rangpur-zone-district-highways-upgrade-phase-2",
    title: "Upgrading District Highways to Proper Standards and Width Project (Rangpur Zone) (2nd Phase)",
    client: "Roads and Highways Department (RHD)",
    location: "Rangpur and Rajshahi Divisions, Bangladesh",
    status: "completed",
    summary:
      "Rehabilitation and widening of district highways across 10 districts of the Rangpur and Rajshahi Divisions for the Roads and Highways Department.",
    description:
      "The “Upgradation of District Highways to Appropriate Standards and Width (Rangpur Zone) – Phase II” project is being implemented by the Roads and Highways Department (RHD) under the Ministry of Road Transport and Bridges. The project aims to rehabilitate and widen district highways to improve road safety, connectivity, and transportation efficiency across the Rangpur Zone. Key works include highway reconstruction, road widening, and rigid pavement construction to support regional economic growth, agriculture, and tourism. The project has an estimated cost of BDT 2,609.83 crore and will be implemented from July 2024 to June 2027. The project area covers 10 districts of Rangpur and Rajshahi Divisions, Bangladesh.",
    images: images(
      "rangpur-zone-district-highways-upgrade-phase-2",
      2,
    ),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "supreme-court-record-building",
    title: "Construction of a Record Building for the Supreme Court of Bangladesh",
    client: "Bangladesh Supreme Court",
    location: "Ramna, Dhaka",
    status: "completed",
    summary:
      "Feasibility study for a dedicated record building to secure and preserve case records for the Bangladesh Supreme Court at Ramna, Dhaka.",
    description:
      "The “Construction of Record Building for the Bangladesh Supreme Court” project aims to ensure safe preservation, security, and management of important case records and official documents. The project is initiated by the Ministry of Law, Justice and Parliamentary Affairs and implemented by the Law and Justice Division and PWD. It will improve document confidentiality and support a better working environment for judges and court staff. The estimated cost is BDT 26,873.26 lakh, with implementation from January 2023 to June 2025.",
    images: images("supreme-court-record-building", 4),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "thakurgaon-district-jail",
    title: "Construction of Thakurgaon District Jail Project",
    client: "Department of Prisons, Ministry of Home Affairs",
    location: "Thakurgaon District, Rangpur Division, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a modern, technology-enabled correctional facility to strengthen security and inmate rehabilitation in Thakurgaon District for the Department of Prisons.",
    description:
      "The “Construction of Thakurgaon District Jail Project” aims to establish a modern, secure, and technology-enabled correctional facility in Thakurgaon District under Rangpur Division, Bangladesh. The project is being implemented by the Department of Prisons and the Public Works Department under the Ministry of Home Affairs, with an estimated cost of BDT 250.32 crore. Key objectives include strengthening prison security, improving staff accommodation, and supporting inmate rehabilitation through modern correctional facilities and training programs. The project is classified as a Red Category project under the Environment Conservation Rules, 2023 and is scheduled for implementation from July 2025 to June 2026.",
    images: images("thakurgaon-district-jail", 3),
    theme: "infrastructure",
    districts: ["thakurgaon"],
  },
  {
    slug: "barishal-divisional-commissioner-office",
    title: "Construction of the Office of the Divisional Commissioner, Barishal",
    client: "Ministry of Public Administration",
    location: "Barishal Sadar, Barishal District, Bangladesh",
    status: "completed",
    summary:
      "Feasibility study for a 10-storey Barishal Divisional Commissioner's office complex with a multipurpose hall for the Ministry of Public Administration.",
    description:
      "The “Construction of Barishal Divisional Commissioner's Office” project is being implemented by the Public Works Department (PWD) under the Ministry of Public Administration in Barishal Sadar, Barishal District. The project aims to enhance administrative efficiency through the development of a modern divisional office complex and supporting infrastructure. Key components include a 10-storey office building with a basement, a multipurpose hall, roads, drainage, lifts, generators, and utility facilities. With an estimated cost of BDT 179.25 crore, the project is scheduled for implementation from July 2024 to June 2027.",
    images: images("barishal-divisional-commissioner-office", 2),
    theme: "infrastructure",
    districts: ["barishal"],
  },
  {
    slug: "berc-building-sher-e-bangla-nagar",
    title: "Construction of Bangladesh Energy Regulatory Commission (BERC) Building",
    client: "Energy and Mineral Resources Division",
    location: "Sher-e-Bangla Nagar, Dhaka",
    status: "completed",
    summary:
      "Feasibility study for a 10-storey BERC office complex at Sher-e-Bangla Nagar to improve regulatory operations for the Energy and Mineral Resources Division.",
    description:
      "The Construction of Bangladesh Energy Regulatory Commission (BERC) Building Project aims to develop a modern office complex for efficient regulatory operations and improved public service delivery. Implemented by the Department of Public Works Engineering on behalf of the Energy and Mineral Resources Division, the project is located at Sher-e-Bangla Nagar, Dhaka. It includes the construction of a 10-storey building with two basements and one semi-basement, covering a total floor area of 8,294.73 sq. m. The project has an estimated cost of BDT 111.90 crore and will be implemented from July 2025 to June 2028.",
    images: images("berc-building-sher-e-bangla-nagar", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "supreme-court-20-storey-administrative-building",
    title: "Construction of a 20-Storey Administrative Building at the Supreme Court of Bangladesh",
    client: "Bangladesh Supreme Court",
    location: "Ramna, Dhaka",
    status: "completed",
    summary:
      "Feasibility study for a 20-storey administrative building to modernize office space and the working environment for the Bangladesh Supreme Court.",
    description:
      "The “Construction of a 20-Storey Administrative Building at the Bangladesh Supreme Court” project is being implemented by the Public Works Department (PWD) under the Ministry of Housing and Public Works. Located in Ramna, Dhaka, the project aims to provide modern administrative office space and improve the working environment of the Bangladesh Supreme Court. The project has an estimated cost of BDT 32,158.72 lakh and is scheduled for implementation from July 2024 to June 2027.",
    images: images(
      "supreme-court-20-storey-administrative-building",
      2,
    ),
    theme: "infrastructure",
    districts: ["dhaka"],
  },

  // ───────────── Remaining 40 projects (Remaining-40-Projects-details) ─────────────
  {
    slug: "cgm-court-buildings-infrastructure",
    title: "Feasibility Study for the Construction of Infrastructure and Ancillary Facilities for Chief Judicial Magistrate Court Buildings",
    client: "Ministry of Law, Justice and Parliamentary Affairs, Law and Justice Division, and Public Works Department",
    location: "25 districts across Bangladesh, including Gazipur, Rajbari, Shariatpur, Madaripur, Narsingdi, Netrokona, Sherpur, Khagrachhari, Bandarban, Feni, Chandpur, Cox's Bazar, Natore, Naogaon, Narail, Chuadanga, Meherpur, Bagerhat, Thakurgaon, Nilphamari, Gaibandha, Lalmonirhat, Barguna, Bhola, and Patuakhali",
    status: "completed",
    summary: "Feasibility study for 23 new Chief Judicial Magistrate Court buildings and vertical expansion in 2 districts, providing modern courtrooms and judicial facilities across 25 districts.",
    description: "This project focuses on the construction and vertical expansion of Chief Judicial Magistrate Court Buildings in selected districts of Bangladesh. It aims to provide modern courtrooms, judges’ chambers, offices, and supporting facilities for judicial officers and staff. The project covers 23 new court buildings and vertical expansion in 2 districts, with a total proposed floor area of approximately 514,289.31 square meters. With an estimated cost of BDT 354,110.08 lakh, the project will improve judicial infrastructure, service delivery, and institutional working conditions. The project is categorized as an ‘Orange’ category project under the Environmental Conservation Rules, 2023.",
    images: images("cgm-court-buildings-infrastructure", 1),
    theme: "infrastructure",
    districts: ["gazipur", "rajbari", "shariatpur", "madaripur", "narsingdi", "netrokona", "sherpur", "khagrachari", "bandarban", "feni", "chandpur", "coxs-bazar", "nator", "naogaon", "narail", "chuadanga", "meherpur", "bagerhat", "thakurgaon", "nilfamari", "gaibandha", "lalmonirhat", "borguna", "bhola", "patuakhali"],
  },
  {
    slug: "mymensingh-govt-pwd-officers-quarters",
    title: "Construction of Quarters for Government Officers/Employees and PWD Officers/Employees in Mymensingh District",
    client: "Ministry of Housing and Public Works / Public Works Department",
    location: "Mymensingh District, Bangladesh",
    status: "completed",
    summary: "Planned housing for roughly 10,722 government employees and 91 PWD officers/employees in Mymensingh District, for the Public Works Department.",
    description: "The project aims to provide planned and affordable housing facilities for government officers/employees and PWD personnel working in Mymensingh District. It will support the accommodation needs of approximately 10,722 government employees and 91 PWD officers/employees. The initiative promotes quality living, efficient land use, and planned urban infrastructure development. With an estimated cost of BDT 25,685.789 lakh, the project will be implemented from July 2024 to June 2027. The project is categorized as Orange under the Environmental Conservation Rules, 2023.",
    images: images("mymensingh-govt-pwd-officers-quarters", 1),
    theme: "infrastructure",
    districts: ["mymensingh"],
  },
  {
    slug: "coast-guard-residential-buildings-mirpur",
    title: "Construction of Residential Buildings and Ancillary Infrastructure for Bangladesh Coast Guard Headquarters and Support Unit",
    client: "Bangladesh Coast Guard and Public Works Department",
    location: "Baunia, Mirpur Pallabi, Dhaka North City Corporation, Dhaka",
    status: "completed",
    summary: "Modern residential complex and ancillary facilities for Bangladesh Coast Guard Headquarters and Support Unit personnel at Baunia, Mirpur Pallabi, Dhaka.",
    description: "The project aims to construct a modern residential complex with ancillary facilities for the personnel of Bangladesh Coast Guard Headquarters and Support Unit at Baunia, Mirpur Pallabi, Dhaka. It will provide improved accommodation, institutional facilities, and a better working environment for Coast Guard personnel. The development will contribute to strengthening the operational capacity and modernization of the Bangladesh Coast Guard. It will also support the force’s role in maritime security, coastal protection, law enforcement, fisheries conservation, and prevention of illegal activities at sea. The estimated project cost is BDT 70,071.46 lakh, with an implementation period from 2023 to 2025.",
    images: images("coast-guard-residential-buildings-mirpur", 1),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "bcti-modern-campus-kalyanpur",
    title: "Feasibility Study on Construction of Modern Campus and Training Facilities for Bangladesh Cinema and Television Institute (BCTI)",
    client: "Ministry of Information and Broadcasting / Public Works Department",
    location: "Kalyanpur, Dhaka, Bangladesh",
    status: "completed",
    summary: "Feasibility study for a modern BCTI campus at Kalyanpur, Dhaka, developing advanced training infrastructure for film and television education.",
    description: "The project focuses on assessing the feasibility of establishing a modern BCTI campus at Kalyanpur, Dhaka. It aims to develop advanced training infrastructure and equipment facilities for film and television education. The project will help produce skilled filmmakers, program makers, and technicians while promoting quality media production in Bangladesh. With an estimated cost of BDT 58,497.33 lakh, the project is planned for implementation from June 2025 to July 2028. It is categorized as an Orange Category project.",
    images: images("bcti-modern-campus-kalyanpur", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "bishwo-shahitto-kendro-cultural-building",
    title: "Feasibility Study on Construction of Bishwo Shahitto Kendro Cultural Building",
    client: "Ministry of Cultural Affairs",
    location: "Gendaria, Dhaka, Bangladesh",
    status: "completed",
    summary: "Feasibility study for a 10-storey cultural building for Bishwo Shahitto Kendro at Gendaria, Dhaka, serving as a hub for cultural and knowledge-based programs.",
    description: "The project focuses on assessing the feasibility of constructing a 10-storey cultural building for Bishwo Shahitto Kendro at Gendaria, Dhaka. It aims to create modern facilities for cultural, creative, and intellectual activities, especially for the people of southern Dhaka. The building will serve as a central hub for BSK’s cultural and knowledge-based programs. With an estimated cost of BDT 8,811.68 lakh, the project is planned for implementation from July 2023 to June 2026 and is categorized as an Orange Category project.",
    images: images("bishwo-shahitto-kendro-cultural-building", 1),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "chowki-court-buildings-judges-residences",
    title: "Construction of Chowki Court Buildings and Residential Facilities for Concerned Judges",
    client: "Ministry of Law, Justice and Parliamentary Affairs / Law and Justice Division / Public Works Department",
    location: "Selected districts of Bangladesh, including Mymensingh, Netrokona, Shariatpur, Faridpur, Madaripur, Kishoreganj, Patuakhali, Barguna, Bhola, Pirojpur, Bandarban, Chattogram, Cox's Bazar, Brahmanbaria, Noakhali, Sylhet, Sunamganj, Moulvibazar, Habiganj, Kushtia, Khulna, Jhenaidah, Sirajganj, and Gaibandha",
    status: "completed",
    summary: "Chowki Court buildings and judges' residential facilities across 24 districts to improve judicial infrastructure and working conditions.",
    description: "The project aims to improve judicial infrastructure by constructing Chowki Court buildings and residential facilities for judges working in Chowki Courts. It focuses on enhancing court facilities, ensuring a better working environment, and providing suitable accommodation for judicial officers. The project includes the construction of court buildings with different capacities and residential buildings for judges across selected districts. With an estimated cost of BDT 126,511.69 lakh, the project is planned for implementation from August 2023 to June 2026. It is categorized as an Orange Category project under the Environmental Conservation Rules, 2023.",
    images: images("chowki-court-buildings-judges-residences", 1),
    theme: "infrastructure",
    districts: ["mymensingh", "netrokona", "shariatpur", "faridpur", "madaripur", "kishorganj", "patuakhali", "borguna", "bhola", "pirojpur", "bandarban", "chattogram", "coxs-bazar", "brahmanbaria", "noakhali", "sylhet", "sunamganj", "maulvibazar", "habiganj", "kushtia", "khulna", "jhinaidaha", "sirajganj", "gaibandha"],
  },
  {
    slug: "birchandra-public-library-cumilla-town-hall",
    title: "Feasibility Study on Construction of Birchandra Public Library and City Auditorium (Cumilla Town Hall), Cumilla",
    client: "Ministry of Cultural Affairs / Public Works Department",
    location: "Kandirpar, Cumilla Adarsha Sadar, Cumilla, Bangladesh",
    status: "completed",
    summary: "Feasibility study to preserve and modernize the Birchandra Public Library and City Auditorium (Cumilla Town Hall) at Kandirpar, Cumilla.",
    description: "The project aims to assess the feasibility of constructing the Birchandra Public Library and City Auditorium, known as Cumilla Town Hall, at Kandirpar, Cumilla. It focuses on preserving the historical and cultural significance of the institution while promoting reading habits, intellectual development, and cultural research. The project will support the conservation and promotion of Cumilla’s heritage, arts, and cultural identity. With an estimated cost of BDT 12,510.49 lakh, the project is planned for implementation from July 2023 to June 2026. It is categorized as an Orange Category project under the Environmental Conservation Rules, 2023.",
    images: images("birchandra-public-library-cumilla-town-hall", 1),
    theme: "infrastructure",
    districts: ["cumilla"],
  },
  {
    slug: "drug-rehab-centers-seven-divisional-cities",
    title: "Construction of 200-Bed Drug Addiction Treatment and Rehabilitation Centers in 07 Divisional Cities",
    client: "Security Services Division, Ministry of Home Affairs / Department of Narcotics Control",
    location: "Khulna, Rajshahi, Barishal, Sylhet, Mymensingh, Rangpur, and Chattogram, Bangladesh",
    status: "completed",
    summary: "Seven 200-bed drug addiction treatment and rehabilitation centers across Bangladesh's divisional cities, expected to serve 10,000-12,000 patients annually.",
    description: "The project aims to establish 200-bed drug addiction treatment and rehabilitation centers in seven divisional cities of Bangladesh. It will provide decentralized treatment, counselling, vocational training, and rehabilitation support for drug-addicted patients. The project is expected to serve around 10,000–12,000 patients annually and help them reintegrate into society. With an estimated cost of BDT 141,315.44 lakh, the project will be implemented from July 2024 to June 2027.",
    images: images("drug-rehab-centers-seven-divisional-cities", 1),
    theme: "infrastructure",
    districts: ["khulna", "rajshahi", "barishal", "sylhet", "mymensingh", "rangpur", "chattogram"],
  },
  {
    slug: "dnc-training-academy-kushtia",
    title: "Construction of Training Academy for the Department of Narcotics Control",
    client: "Security Services Division, Ministry of Home Affairs / Department of Narcotics Control / Public Works Department",
    location: "Kushtia Sadar, Kushtia, Bangladesh",
    status: "completed",
    summary: "Modern training academy at Kushtia Sadar to strengthen the professional skills and enforcement capacity of Department of Narcotics Control officers and staff.",
    description: "The “Construction of Training Academy for the Department of Narcotics Control” project aims to establish a modern institutional training facility at Kushtia Sadar, Kushtia. The proposed academy will enhance the professional skills, operational efficiency, enforcement capacity, and legal knowledge of officers and staff of the Department of Narcotics Control. It will also support improved public awareness activities, preventive measures, and rehabilitation-related initiatives to strengthen the national response against drug abuse. The project is planned for implementation from January 2024 to December 2026. Considering its environmental and operational characteristics, the project has been categorized as an Orange Category project.",
    images: images("dnc-training-academy-kushtia", 1),
    theme: "infrastructure",
    districts: ["kushtia"],
  },
  {
    slug: "lged-rural-bridge-techno-economic-feasibility",
    title: "Techno-Economic Feasibility Study for Rural Bridge Construction",
    client: "Local Government Engineering Department (LGED)",
    location: "Rural areas of Bangladesh",
    status: "completed",
    summary: "Techno-economic feasibility study assessing rural bridge construction to improve connectivity, market access, and rural income generation for LGED.",
    description: "The project involves a techno-economic feasibility study for rural bridge construction under LGED. It aims to improve rural connectivity by assessing the technical, economic, social, and environmental feasibility of bridge construction. As Bangladesh is crisscrossed by numerous rivers and canals, bridges and culverts are essential for efficient road transportation. The project will support easier movement of people, agricultural products, and goods, while improving access to markets and growth centers. Overall, it will contribute to rural income generation and socio-economic development.",
    images: images("lged-rural-bridge-techno-economic-feasibility", 1),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "environmental-assessment-cbop-sia-projects",
    title: "Environmental Assessment of Selected Projects under CBOP & SIA Initiative",
    client: "Planning Commission, Government of Bangladesh",
    location: "Selected project locations in Bangladesh",
    status: "completed",
    summary: "Environmental and social safeguard assessment of selected water resources, agriculture, and rural development projects under the CBOP & SIA initiative.",
    description: "The project focuses on conducting environmental assessment of selected ongoing and completed projects under the CBOP & SIA initiative. It covers key sectors including Water Resources, Agriculture, and Rural Development. The study evaluates environmental and social safeguard compliance, project impacts, and climate resilience aspects. It includes document review, field assessment, environmental monitoring, laboratory analysis, and stakeholder consultation. The findings will help improve future project planning, implementation, and sustainable development practices.",
    images: images("environmental-assessment-cbop-sia-projects", 1),
    theme: "ecology",
    districts: [],
  },
  {
    slug: "integrated-govt-office-buildings-five-districts",
    title: "Feasibility Study for the Construction of Integrated Government Office Buildings in Five Districts",
    client: "Ministry of Housing and Public Works / Public Works Department (PWD)",
    location: "Bogura, Pabna, Patuakhali, Brahmanbaria, and Tangail, Bangladesh",
    status: "completed",
    summary: "Feasibility study for integrated government office buildings bringing multiple offices under one roof across Bogura, Pabna, Patuakhali, Brahmanbaria, and Tangail.",
    description: "The project aims to construct integrated government office buildings in Bogura, Pabna, Patuakhali, Brahmanbaria, and Tangail districts. It is designed to bring multiple government offices under one modern facility to improve administrative coordination, service delivery, and workplace efficiency. The proposed buildings will provide a healthy, spacious, and functional office environment for government officials and employees. The estimated project cost is BDT 109,377.23 lakh, with an implementation period from July 2023 to June 2026. The project falls under the ‘Orange’ category as per the Environmental Conservation Rules, 1997.",
    images: images("integrated-govt-office-buildings-five-districts", 2),
    theme: "infrastructure",
    districts: ["bogura", "pabna", "patuakhali", "brahmanbaria", "tangail"],
  },
  {
    slug: "supreme-court-judges-complex-multipurpose-hall",
    title: "Feasibility Study for the Construction of Multipurpose Hall, Guest House and Other Facilities at Judges' Complex, Bangladesh Supreme Court",
    client: "Ministry of Housing and Public Works / Public Works Department (PWD)",
    location: "Kakrail, Dhaka South City Corporation, Dhaka, Bangladesh",
    status: "completed",
    summary: "Feasibility study for a multipurpose hall, guest house, and supporting facilities at the Judges' Complex, Kakrail, for the Bangladesh Supreme Court.",
    description: "The project aims to develop modern accommodation and hospitality facilities at the Judges’ Complex in Kakrail, Dhaka for Hon’ble Judges and guests of the Bangladesh Supreme Court. Major components include a multipurpose hall, Supreme Court guest house, service building, drainage system, boundary wall, RCC road, STP and other utilities. The project will ensure effective use of government land and improve functional, healthy and quality facilities within the complex. The estimated cost is BDT 28,532.24 lakh, with an implementation period from July 2024 to June 2027.",
    images: images("supreme-court-judges-complex-multipurpose-hall", 1),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "narayanganj-mass-transit-environmental-survey",
    title: "Environmental Quality Survey for the Proposed Mass Transit Network and Multimodal Hub in Narayanganj City Corporation",
    client: "Dhaka Transport Coordination Authority (DTCA)",
    location: "Narayanganj City Corporation, Bangladesh",
    status: "completed",
    summary: "Environmental quality survey covering air, noise, water, and soil for the proposed Mass Transit Network and Multimodal Hub in Narayanganj City Corporation.",
    description: "The project assessed environmental quality for the proposed Mass Transit Network and Multimodal Hub in Narayanganj City Corporation. The survey covered air, noise, surface water, groundwater, and soil quality to identify key environmental risks. Findings showed issues such as elevated lead in air, high noise levels, low dissolved oxygen in surface water, groundwater contamination, and arsenic in soil. The study recommends continuous monitoring and mitigation measures to support safe, compliant, and sustainable urban transport development.",
    images: images("narayanganj-mass-transit-environmental-survey", 1),
    theme: "ecology",
    districts: ["narayanganj"],
  },
  {
    slug: "sirajganj-tax-building",
    title: "Construction of Sirajganj Tax Building",
    client: "Internal Resources Division, Ministry of Finance; National Board of Revenue (NBR); Public Works Department",
    location: "Sirajganj Sadar, Sirajganj, Rajshahi, Bangladesh",
    status: "completed",
    summary: "Modern 7-storey tax office building in Sirajganj Sadar to improve taxpayer services and revenue administration for the NBR.",
    description: "The “Construction of Sirajganj Tax Building” project aims to construct a modern 7-storey tax office building in Sirajganj Sadar to improve taxpayer services and strengthen revenue administration. The project includes a 2,536.23 sq.m office building with supporting facilities such as sub-station, generator, lift, internal road, boundary wall, drainage, rainwater harvesting, and septic tank. It will create a better working environment for tax officials and support efficient revenue collection. The estimated cost is BDT 3,559.32 lakh, with an implementation period from July 2024 to June 2027.",
    images: images("sirajganj-tax-building", 1),
    theme: "infrastructure",
    districts: ["sirajganj"],
  },
  {
    slug: "fisheries-resources-survey-modernization",
    title: "Feasibility Study for Bangladesh Fisheries Resources Survey Project",
    client: "Ministry of Fisheries and Livestock; Department of Fisheries, Bangladesh",
    location: "Entire Bangladesh",
    status: "completed",
    summary: "Feasibility study to modernize fisheries resource assessment nationwide through a digital MIS, geospatial database, and mobile app-based data collection.",
    description: "The “Bangladesh Fisheries Resources Survey Project” aims to modernize fisheries resource assessment across Bangladesh through a digital MIS and geospatial database. The project will update existing survey methods, introduce mobile app-based data collection, and identify new fisheries resource areas. It will support better planning, monitoring, and management of aquatic resources nationwide. The estimated cost is BDT 3,600.00 lakh, with an implementation period from July 2025 to June 2028.",
    images: images("fisheries-resources-survey-modernization", 2),
    theme: "agriculture",
    districts: [],
  },
  {
    slug: "haor-wetlands-department-office-building",
    title: "Construction of Multistoried Office Building for the Department of Bangladesh Haor and Wetlands Development",
    client: "Ministry of Water Resources; Department of Bangladesh Haor and Wetlands Development; Public Works Department",
    location: "Green Road, Dhaka North City Corporation, Dhaka, Bangladesh",
    status: "completed",
    summary: "13-storey office building providing office space for the Department of Bangladesh Haor and Wetlands Development and the Joint Rivers Commission.",
    description: "The project aims to construct a modern 13-storey office building with a basement for the Department of Bangladesh Haor and Wetlands Development. It will provide adequate office space for the Department and the Joint Rivers Commission, improving institutional capacity and administrative operations. The building will have a total floor area of 26,957.45 sq.m. The estimated cost is BDT 25,391.29 lakh, with an implementation period from July 2025 to June 2028.",
    images: images("haor-wetlands-department-office-building", 1),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "iee-bridge-small-feni-river-lbsp",
    title: "Initial Environmental Examination for Construction of Bridge over the Small Feni River under LBSP-I",
    client: "Local Government Engineering Department (LGED)",
    location: "Sonagazi Upazila, Feni District, Bangladesh",
    status: "completed",
    summary: "Initial Environmental Examination for a bridge over the Small Feni River in Sonagazi Upazila, Feni, replacing a boat crossing with year-round rural connectivity.",
    description: "The proposed project involves the construction of a bridge over the Small Feni River at 2850 m chainage on the Chargopalgaon Saudiya Mosque–Charlakshmiganj Madrasa Road in Sonagazi Upazila, Feni. The bridge aims to ensure safe, reliable, and year-round connectivity for rural communities currently dependent on boat crossings. The project will improve access to education, healthcare, markets, agricultural land, and local services. An Initial Environmental Examination (IEE) was conducted following relevant national environmental regulations and LGED guidelines. The study found that potential impacts are temporary, localized, and manageable through proper mitigation and EMP implementation. The project is environmentally acceptable and socially beneficial, subject to obtaining Environmental Clearance from the Department of Environment.",
    images: images("iee-bridge-small-feni-river-lbsp", 1),
    theme: "ecology",
    districts: ["feni"],
  },
  {
    slug: "jamalpur-tax-building",
    title: "Jamalpur Tax Building Construction Project",
    client: "National Board of Revenue (NBR) and Public Works Department (PWD)",
    location: "Jamalpur District, Mymensingh Division, Bangladesh",
    status: "completed",
    summary: "Modern Tax Building in Jamalpur District improving the working environment of Income Tax Department officials and record preservation.",
    description: "The project involves the construction of a modern Tax Building in Jamalpur District under Mymensingh Division. It aims to improve the working environment of Income Tax Department officials and ensure secure preservation of official records and documents. The project will also support one-stop service delivery through the establishment of a data center. With an estimated cost of BDT 3,007.88 lakh, the project is classified as an Orange Category project under the Environment Conservation Rules, 2023. The implementation period is from July 2023 to June 2026.",
    images: images("jamalpur-tax-building", 1),
    theme: "infrastructure",
    districts: ["jamalpur"],
  },
  {
    slug: "khagrachari-district-jail-reconstruction",
    title: "Reconstruction of Rangamati and Khagrachari District Jails – Khagrachari Part",
    client: "Ministry of Home Affairs (Public Security Division), Department of Prisons, and Public Works Department (PWD)",
    location: "Khagrachari District, Chattogram Division, Bangladesh",
    status: "completed",
    summary: "Modern, secure reconstruction of Khagrachari District Jail with updated technology and residential quarters for jail staff.",
    description: "This project involves reconstructing the Khagrachari District Jail to create a modern, secure correctional facility equipped with updated technology and infrastructure. It aims to ensure maximum-security detention while improving living conditions for jail staff through single and family residential quarters. Aligned with the government's mission to transform jails into correction centers, the project focuses on reforming inmates through guidance and training, helping them reintegrate into society as productive citizens. Classified as an \"Orange Category\" project under the Environment Conservation Rules, 2023, it carries an estimated cost of BDT 21,352.26 lakh and will be implemented from July 2025 to June 2028.",
    images: images("khagrachari-district-jail-reconstruction", 2),
    theme: "infrastructure",
    districts: ["khagrachari"],
  },
  {
    slug: "mymensingh-collector-building",
    title: "Construction of Mymensingh Collector Building Project",
    client: "Ministry of Public Administration and Ministry of Housing and Public Works, Public Works Department (PWD)",
    location: "Kachari Road, Mymensingh",
    status: "completed",
    summary: "New Collector Building in Mymensingh meeting the infrastructural needs of the Divisional Commissioner's Office.",
    description: "This project involves constructing a new Collector Building in Mymensingh to meet the infrastructural needs of the Divisional Commissioner's Office and improve facilities for its staff. It also aims to generate additional government revenue through effective use of unused government land. Classified as an \"Orange Category\" project under the Environment Conservation Rules, 1997, it was implemented from January 2023 to June 2025.",
    images: images("mymensingh-collector-building", 3),
    theme: "infrastructure",
    districts: ["mymensingh"],
  },
  {
    slug: "mymensingh-tax-building",
    title: "Construction of Mymensingh Tax Building Project",
    client: "National Board of Revenue (NBR) and Public Works Department (PWD)",
    location: "Mymensingh District, Mymensingh Division, Bangladesh",
    status: "completed",
    summary: "10-storey tax office building with dormitory and residence facilities to strengthen revenue collection in Mymensingh Tax Zone.",
    description: "The “Construction of Mymensingh Tax Building” project aims to enhance tax administration, improve taxpayer services, and strengthen revenue collection in Mymensingh Tax Zone. The project includes a 10-storey tax office building with one basement, a 4-storey dormitory, and a 2-storey residence for the Joint Tax Commissioner. It will provide a modern, safe, and efficient working environment with essential facilities such as lift, sub-station, generator, internal road, drainage, STP, rainwater harvesting, and boundary wall. The estimated project cost is BDT 13,280.19 lakh, and the implementation period is January 2026 to December 2028. The project is classified as an Orange Category project under the Environmental Conservation Rules, 2023.",
    images: images("mymensingh-tax-building", 2),
    theme: "infrastructure",
    districts: ["mymensingh"],
  },
  {
    slug: "tax-buildings-barishal-sylhet-rangpur",
    title: "Construction of Tax Buildings in Three Divisional Cities",
    client: "National Board of Revenue (NBR) and Public Works Department (PWD)",
    location: "Barishal, Sylhet, and Rangpur, Bangladesh",
    status: "completed",
    summary: "Three modern tax office buildings and two dormitories in Barishal, Sylhet, and Rangpur to strengthen revenue collection.",
    description: "The project aims to construct modern tax buildings in Barishal, Sylhet, and Rangpur to improve tax administration and strengthen revenue collection. It includes three tax office buildings and two dormitory buildings with necessary support facilities such as lifts, generators, internal roads, drainage, parking, boundary walls, and rainwater harvesting. The estimated cost is BDT 36,865.75 lakh, with an implementation period from July 2026 to December 2028. The project is classified as an Orange Category project under the Environmental Conservation Rules, 2023.",
    images: images("tax-buildings-barishal-sylhet-rangpur", 2),
    theme: "infrastructure",
    districts: ["barishal", "sylhet", "rangpur"],
  },
  {
    slug: "nicvd-academic-building-sher-e-bangla-nagar",
    title: "Construction of Academic Building for the National Institute of Cardiovascular Diseases and Hospital at Sher-e-Bangla Nagar, Dhaka",
    client: "Health Services Division and Public Works Department (PWD)",
    location: "Sher-e-Bangla Nagar, Dhaka, Bangladesh",
    status: "completed",
    summary: "Modern academic building for the National Institute of Cardiovascular Diseases and Hospital, strengthening cardiac treatment and training capacity.",
    description: "The project aims to construct a modern academic building for the National Institute of Cardiovascular Diseases and Hospital to improve healthcare services, academic activities, and administrative efficiency. It will strengthen cardiac treatment facilities in Bangladesh and help reduce dependency on overseas medical services. The estimated cost is BDT 23,743.77 lakh, with an implementation period from January 2024 to December 2026. The project is classified as a Red Category project under the Environmental Conservation Rules.",
    images: images("nicvd-academic-building-sher-e-bangla-nagar", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "nimc-dormitory-building-dhaka",
    title: "Feasibility Study for Construction of a 1-Basement and 12-Storey Dormitory Building for the National Institute of Mass Communication",
    client: "National Institute of Mass Communication, Dhaka and Public Works Department",
    location: "Ward No. 11, Dhaka North City Corporation, Dhaka",
    status: "completed",
    summary: "Feasibility study for a 12-storey dormitory building housing trainers and trainees at the National Institute of Mass Communication.",
    description: "The project focuses on constructing a modern 1-basement and 12-storey dormitory building for the National Institute of Mass Communication in Dhaka. With a floor area of 6,053.60 sq. m., the building will provide accommodation for trainers and trainees during training programs. The project aims to enhance institutional capacity, improve training quality, and support skilled human resource development in the mass media sector. The estimated cost is BDT 6,114.80 lakh, with implementation planned from January 2025 to December 2027.",
    images: images("nimc-dormitory-building-dhaka", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "enhance-production-oil-crops-phase-2",
    title: "Enhance Production of Oil Crops (EPOC) Project (2nd Phase)",
    client: "Ministry of Agriculture; Department of Agricultural Extension (DAE) as Lead Agency, with BARI, BINA and BADC",
    location: "495 upazilas across all 64 districts of Bangladesh",
    status: "completed",
    summary: "Nationwide programme to expand oil crop cultivation and yields, reducing edible oil import dependency across 495 upazilas.",
    description: "The “Enhance Production of Oil Crops (EPOC) Project (2nd Phase)” aims to expand oil crop cultivation and increase production to reduce edible oil import dependency in Bangladesh. The project will promote modern short-duration varieties of mustard, sesame, sunflower, groundnut and soybean, targeting a 10%–15% increase in both cultivated area and yield. It will also support block-based farmer groups, introduce modern technologies and integrate bee-keeping to improve productivity. With an estimated cost of BDT 99,598.33 lakh, the project is expected to save around BDT 2,000 crore in foreign currency. The project will be implemented from July 2026 to June 2031 and is categorized as a “Green” project.",
    images: images("enhance-production-oil-crops-phase-2", 3),
    theme: "agriculture",
    districts: [],
  },
  {
    slug: "pm-office-transport-pool-annex-building",
    title: "Construction of Transport Pool Annex Building for the Prime Minister's Office with 2 Basements and 8 Floors",
    client: "Public Works Department (PWD), Ministry of Housing and Public Works",
    location: "Dhaka North City Corporation, Dhaka",
    status: "completed",
    summary: "8-storey transport pool annex building with 2 basements for the Prime Minister's Office, providing organized vehicle parking.",
    description: "The project involves constructing an 8-storey transport pool annex building with 2 basements for the Prime Minister’s Office. It aims to ensure organized vehicle parking and provide essential facilities such as sub-station, generator, lift, road, boundary wall, gate, and STP. The project cost is BDT 8,062.81 lakh and the implementation period is December 2023 to June 2026. It is classified as an Orange Category project under the Environmental Conservation Rules, 1997.",
    images: images("pm-office-transport-pool-annex-building", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "kuakata-international-convention-centre",
    title: "Feasibility Study for Construction of an International Standard Convention Centre at Kuakata, Kalapara, Patuakhali",
    client: "Public Works Department (PWD), Ministry of Housing and Public Works",
    location: "Kuakata, Kalapara, Patuakhali",
    status: "completed",
    summary: "Feasibility study for an international standard convention centre at Kuakata to support tourism, conferences, and cultural events.",
    description: "The project focuses on constructing an international standard convention centre at Kuakata to support tourism, conferences, cultural events, weddings, and social gatherings. It aims to create modern event facilities, utilize government land efficiently, and enhance local revenue generation. The project is classified as an Orange Category project and is planned for implementation from January 2023 to June 2025.",
    images: images("kuakata-international-convention-centre", 3),
    theme: "infrastructure",
    districts: ["patuakhali"],
  },
  {
    slug: "meherpur-mujibnagar-cultural-recreation-centre",
    title: "Meherpur Mujibnagar Cultural Development and Recreation Centre Project",
    client: "Department of Public Libraries and Public Works Department (PWD), Ministry of Cultural Affairs",
    location: "Meherpur, Khulna Division",
    status: "completed",
    summary: "Modern cultural and recreation centre in Meherpur highlighting the history of the Mujibnagar Government and the Liberation War.",
    description: "The project aims to develop a modern cultural and recreation centre in Meherpur to promote cultural activities, education, research, and library services. It will highlight the history of Mujibnagar Government, the Liberation War, and Bangladesh’s independence. The estimated cost is BDT 9,665.68 lakh, with implementation from July 2023 to June 2026.",
    images: images("meherpur-mujibnagar-cultural-recreation-centre", 3),
    theme: "infrastructure",
    districts: ["meherpur"],
  },
  {
    slug: "rajarbagh-govt-residential-buildings",
    title: "Rajarbagh Government Multi-Storied Residential Building Construction Project",
    client: "Ministry of Housing and Public Works; Public Works Department; Department of Architecture",
    location: "Rajarbagh, Dhaka",
    status: "completed",
    summary: "Multi-storied residential buildings at Rajarbagh, Dhaka providing safe housing for Public Works Department employees.",
    description: "The project aims to construct modern multi-storied residential buildings at Rajarbagh, Dhaka to provide safe and healthy housing facilities for government employees, particularly the employees of the Public Works Department. It will ensure proper utilization of unused government land and contribute to improved employee welfare and service delivery. The estimated project cost is BDT 19,655.68 lakh, with an implementation period from July 2024 to June 2027. The project falls under the Housing sector and is categorized as an Orange Category project under the Environmental Conservation Rules, 2023.",
    images: images("rajarbagh-govt-residential-buildings", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "rangamati-district-jail-reconstruction",
    title: "Rangamati and Khagrachari District Jail Reconstruction Project – Rangamati Part",
    client: "Security Services Division, Ministry of Home Affairs; Department of Prisons; Public Works Department",
    location: "Rangamati District, Chattogram Division",
    status: "completed",
    summary: "Modern, secure district jail in Rangamati with ICT-based systems and residential facilities for prison officers and staff.",
    description: "The project aims to reconstruct a modern and secure district jail in Rangamati with improved facilities, ICT-based systems, and enhanced safety arrangements. It will also provide residential facilities for prison officers and staff to improve their living standards. The project supports the government’s vision of transforming prisons into correctional institutions through rehabilitation, training, and social reintegration of inmates. The estimated project cost is BDT 21,352.26 lakh, and the implementation period is from July 2025 to June 2028. It is categorized as an Orange Category project under the Environmental Conservation Rules, 2023.",
    images: images("rangamati-district-jail-reconstruction", 2),
    theme: "infrastructure",
    districts: ["rangamati"],
  },
  {
    slug: "rangpur-central-jail-reconstruction",
    title: "Rangpur Central Jail Reconstruction Project",
    client: "Security Services Division, Ministry of Home Affairs; Department of Prisons; Public Works Department",
    location: "Rangpur District, Rangpur Division",
    status: "completed",
    summary: "Reconstruction and modernization of Rangpur Central Jail to increase prisoner capacity and improve facilities for inmates and staff.",
    description: "The project aims to reconstruct and modernize Rangpur Central Jail to increase prisoner capacity and improve facilities for inmates, officers, and staff. It will enhance the living environment and support better jail management through planned infrastructure development. The estimated project cost is BDT 109,377.23 lakh, with an implementation period from July 2024 to June 2027. The project is categorized as a Red Category project.",
    images: images("rangpur-central-jail-reconstruction", 2),
    theme: "infrastructure",
    districts: ["rangpur"],
  },
  {
    slug: "record-rooms-deputy-commissioner-offices",
    title: "Renovation, Expansion and Modernization of Record Rooms at Deputy Commissioner Offices",
    client: "Land Reform Board and Public Works Department",
    location: "64 districts across Bangladesh",
    status: "completed",
    summary: "Renovation and modernization of record rooms at Deputy Commissioner Offices nationwide to improve land record preservation and service delivery.",
    description: "The project aims to renovate, expand, and modernize record rooms at Deputy Commissioner Offices across Bangladesh. Initiated by the Ministry of Land, it will be implemented by the Land Reform Board and the Public Works Department. The project will improve record preservation, enhance operational efficiency, and ensure faster, uninterrupted land-related services for citizens. With an estimated cost of BDT 6,957.19 lakh, the project is classified as a “Yellow” category project and will be implemented from July 2023 to June 2026.",
    images: images("record-rooms-deputy-commissioner-offices", 3),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "mazar-mosque-supreme-court-premises",
    title: "Construction of Mazar Mosque at Bangladesh Supreme Court Premises",
    client: "Law and Justice Division and Public Works Department",
    location: "Shahbag, Dhaka",
    status: "completed",
    summary: "Modern Mazar Mosque within the Bangladesh Supreme Court premises at Shahbag, providing prayer and religious education facilities.",
    description: "The project aims to construct a modern Mazar Mosque within the Bangladesh Supreme Court premises at Shahbag, Dhaka. It will provide improved facilities for prayer, religious education, and religious practices for officials, visitors, and the public, ensuring safe participation for both men and women. The proposed mosque will include 2 basements and 4 floors with a total floor area of 15,226.68 square meters. With an estimated cost of BDT 11,663.35 lakh, the project will be implemented from August 2023 to December 2025.",
    images: images("mazar-mosque-supreme-court-premises", 3),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "bcs-tax-academy-narayanganj",
    title: "BCS Tax Academy Project",
    client: "National Board of Revenue (NBR) and Public Works Department",
    location: "Narayanganj, Dhaka Division",
    status: "completed",
    summary: "World Bank-funded training and research facility for professional tax officials in Narayanganj, strengthening tax administration.",
    description: "The BCS Tax Academy Project aims to establish a modern training and research facility for professional tax officials in Narayanganj, Dhaka Division. The project will enhance skills, strengthen tax administration, and promote the use of modern technology in revenue management. It will support high-quality training, research, policy development, tax auditing, and knowledge exchange at national and international levels. With an estimated cost of BDT 303.3157 crore, the project is funded by the World Bank and classified as a “Red” category project. The implementation period is from September 2024 to June 2027.",
    images: images("bcs-tax-academy-narayanganj", 2),
    theme: "infrastructure",
    districts: ["narayanganj"],
  },
  {
    slug: "divisional-commissioner-office-sher-e-bangla-nagar",
    title: "Divisional Commissioner Office Complex at Sher-e-Bangla Nagar",
    client: "Public Works Department",
    location: "West Agargaon, Sher-e-Bangla Nagar, Dhaka-1207",
    status: "completed",
    summary: "Modern Divisional Commissioner Office Complex at West Agargaon, Sher-e-Bangla Nagar, improving administrative facilities and land use.",
    description: "The project aims to construct a modern Divisional Commissioner Office Complex at West Agargaon, Sher-e-Bangla Nagar, Dhaka. It will improve administrative facilities, ensure proper use of government land, and meet the demand for office space in the area. With an estimated cost of BDT 28,600.00 lakh, the project is classified as an “Orange” category project. The implementation period is from January 2023 to June 2025.",
    images: images("divisional-commissioner-office-sher-e-bangla-nagar", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "registration-offices-infrastructure-development",
    title: "Infrastructure Development of Registration Offices",
    client: "Law and Justice Division and Public Works Department",
    location: "7 districts and 317 upazilas across 8 divisions of Bangladesh",
    status: "completed",
    summary: "Infrastructure upgrades to District Registrar and Sub-Registrar offices nationwide, expanding office space and safeguarding land records.",
    description: "The project aims to improve infrastructure facilities of District Registrar and Sub-Registrar offices across Bangladesh. It will expand office space, improve public service delivery, and ensure safe preservation of important records and deeds. With an estimated cost of BDT 335,093.78 lakh, the project will be implemented from September 2023 to June 2026.",
    images: images("registration-offices-infrastructure-development", 2),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "sunamganj-tax-building",
    title: "Sunamganj Tax Building Construction Project",
    client: "National Board of Revenue (NBR) and Public Works Department",
    location: "Sunamganj Sadar, Sunamganj, Sylhet",
    status: "completed",
    summary: "Modern Tax Building at Sunamganj Sadar centralizing income tax activities under the Sylhet Tax Zone.",
    description: "The project aims to construct a modern Tax Building at Sunamganj Sadar to centralize income tax activities under the Sylhet Tax Zone. It will improve office facilities, enhance staff efficiency, and support safer government revenue collection. With an estimated cost of BDT 3,007.88 lakh, the project will be implemented from February 2024 to December 2026.",
    images: images("sunamganj-tax-building", 2),
    theme: "infrastructure",
    districts: ["sunamganj"],
  },
  {
    slug: "survey-settlement-training-academy-savar",
    title: "Bangladesh Survey and Settlement Training Academy Project",
    client: "Department of Land Records and Surveys and Public Works Department",
    location: "Kabirpur, Savar, Dhaka",
    status: "completed",
    summary: "Survey and Settlement Training Academy at Kabirpur, Savar, developing skilled human resources for land administration.",
    description: "The project aims to establish a Survey and Settlement Training Academy at Kabirpur, Savar, Dhaka. It will provide specialized training to government officials on survey, settlement, and modern land management. The project will develop skilled human resources and improve land administration services. With an estimated cost of BDT 30,331.57 lakh, it will be implemented from July 2023 to June 2026.",
    images: images("survey-settlement-training-academy-savar", 2),
    theme: "infrastructure",
    districts: ["dhaka"],
  },
  {
    slug: "store-cum-office-buildings-upazila-health-complexes",
    title: "Feasibility Study for Construction of Store-cum-Office Buildings at Upazila Health Complexes",
    client: "Directorate General of Health Services (DGHS)",
    location: "Selected Upazila Health Complexes across Bangladesh",
    status: "ongoing",
    summary:
      "Feasibility study for store-cum-office buildings at selected Upazila Health Complexes to support medical supply storage and administration.",
    description:
      "The project involves a feasibility study for constructing Store-cum-Office buildings at selected Upazila Health Complexes across Bangladesh. The study assesses existing storage and administrative facilities, land availability, infrastructure conditions, space requirements, utility services, environmental considerations and preliminary costs. It also provides technical recommendations for developing functional, safe and efficient facilities to support healthcare administration, medical supply storage and overall hospital operations.",
    images: images("store-cum-office-buildings-upazila-health-complexes", 1),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "sylhet-airport-road-chowkidekhi-bypass",
    title:
      "Feasibility Study for Construction of a Bypass Connecting Sylhet Airport Road with Chowkidekhi Bus Terminal and Railway Station",
    client: "Roads and Highways Department (RHD)",
    location: "Sylhet District",
    status: "ongoing",
    summary:
      "Feasibility study for a bypass road linking Sylhet Airport Road with Chowkidekhi Bus Terminal and Railway Station to ease urban congestion.",
    description:
      "The project involves a feasibility study for developing a bypass road connecting Sylhet Airport Road with Chowkidekhi Bus Terminal and Railway Station under the Roads and Highways Department. The study assesses the existing road network, traffic conditions, route alignment, topography, drainage, environmental conditions, land requirements and preliminary construction costs. It also provides technical recommendations for developing a safe, efficient and climate-resilient road connection to improve urban mobility and reduce traffic congestion in Sylhet.",
    images: images("sylhet-airport-road-chowkidekhi-bypass", 1),
    theme: "infrastructure",
    districts: ["sylhet"],
  },
  {
    slug: "womens-hostel-working-women-gazipur",
    title:
      "Feasibility Study for Construction of a Women's Hostel for Working Women and Recent University/College Graduates",
    client: "Department of Women Affairs, Ministry of Women and Children Affairs",
    location: "Gazipur Sadar, Gazipur",
    status: "ongoing",
    summary:
      "Feasibility study for a modern women's hostel in Gazipur serving working women and recent university or college graduates.",
    description:
      "The project involves a feasibility study for constructing a modern women's hostel in Gazipur for working women and recent university or college graduates. The study assesses site suitability, accommodation demand, land availability, accessibility, infrastructure, utility services, environmental and social conditions and preliminary costs. It will provide technical recommendations for developing a safe, accessible, comfortable and sustainable residential facility for women.",
    images: images("womens-hostel-working-women-gazipur", 1),
    theme: "infrastructure",
    districts: ["gazipur"],
  },
  {
    slug: "niport-rptc-modernisation-nationwide",
    title:
      "Feasibility Study for Development and Modernisation of NIPORT Regional Population Training Centres (RPTCs) across Bangladesh",
    client: "National Institute of Population Research and Training (NIPORT)",
    location: "All Districts of Bangladesh",
    status: "ongoing",
    summary:
      "Nationwide feasibility study for modernising NIPORT's Regional Population Training Centres to strengthen family-planning and reproductive-health training.",
    description:
      "The project involves a nationwide feasibility study for developing and modernising Regional Population Training Centres under the National Institute of Population Research and Training (NIPORT). The study assesses existing infrastructure, land availability, training requirements, accessibility, utility services, environmental conditions, disaster risks and preliminary costs. It will provide technical recommendations for establishing modern, safe, accessible and sustainable training facilities to strengthen population, family-planning and reproductive-health services across Bangladesh.",
    images: images("niport-rptc-modernisation-nationwide", 1),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "family-planning-maternal-child-health-institutes-seven-divisions",
    title:
      "Feasibility Study for Establishing Family Planning, Maternal and Child Health Services and Training Institutes in Seven Divisions",
    client: "Directorate General of Family Planning (DGFP)",
    location: "Chattogram, Khulna, Rajshahi, Sylhet, Mymensingh, Rangpur and Barishal Divisions",
    status: "ongoing",
    summary:
      "Feasibility study for integrated Family Planning, Maternal and Child Health service and training institutes across seven divisions, excluding Dhaka.",
    description:
      "The project involves a feasibility study for establishing integrated Family Planning, Maternal and Child Health Services and Training Institutes in seven divisions of Bangladesh, excluding Dhaka. The study assesses land availability, accessibility, healthcare demand, existing service networks, infrastructure requirements, utilities, environmental conditions and disaster risks. It also develops suitable technical, institutional and financial recommendations for establishing modern, accessible and resilient healthcare and training facilities.",
    images: images("family-planning-maternal-child-health-institutes-seven-divisions", 1),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "narsingdi-medical-college-hospital",
    title: "Narsingdi Medical College",
    client: "Ministry of Health and Family Welfare",
    location: "Narsingdi",
    status: "ongoing",
    summary: "Design and feasibility study for Narsingdi Medical College to support medical education and academic infrastructure.",
    description:
      "The project involves design and feasibility studies for establishing Narsingdi Medical College. The study assesses site suitability, academic requirements, accessibility, infrastructure, utility services, environmental and social conditions, disaster risks and preliminary costs. It will provide technical recommendations for developing an integrated, safe, accessible and sustainable medical education facility.",
    images: [
      {
        src: "/assets/projects/narsingdi-medical-college-hospital/academic-building-front.webp",
        alt: "Front design visualization of the Narsingdi Medical College academic building.",
        fit: "contain",
      },
      {
        src: "/assets/projects/narsingdi-medical-college-hospital/academic-building-aerial.webp",
        alt: "Elevated front design visualization of the Narsingdi Medical College academic building and campus grounds.",
        fit: "contain",
      },
      {
        src: "/assets/projects/narsingdi-medical-college-hospital/academic-building-right.webp",
        alt: "Right-side design visualization of the Narsingdi Medical College academic building.",
        fit: "contain",
      },
    ],
    theme: "infrastructure",
    districts: ["narsingdi"],
  },
  {
    slug: "road-alignment-bypass-rhd-rangpur",
    title: "Feasibility Study for Road Alignment Improvement and Bypass Development under RHD, Rangpur",
    client: "Roads and Highways Department (RHD), Rangpur",
    location: "Rangpur",
    status: "ongoing",
    summary:
      "Feasibility study for improving the Z-5025 road corridor and a 3.0-kilometre market bypass under RHD, Rangpur.",
    description:
      "The project involves a feasibility study for improving the Z-5025 road corridor and partially realigning Road Code R-554 under the Roads and Highways Department, Rangpur. The study evaluates a proposed 3.0-kilometre bypass to reduce congestion in the market area, along with land acquisition, bridges, culverts and drainage requirements. It also assesses technical, social and environmental conditions to support the development of a safe, efficient and sustainable road network.",
    images: images("road-alignment-bypass-rhd-rangpur", 1),
    theme: "infrastructure",
    districts: ["rangpur"],
  },
  {
    slug: "upazila-health-complexes-101-beds-upgrade",
    title: "Feasibility Study for Upgrading Upazila Health Complexes to 101 Beds across Bangladesh",
    client: "Directorate General of Health Services (DGHS)",
    location: "All Bangladesh",
    status: "ongoing",
    summary:
      "Nationwide feasibility study for upgrading approximately 420 Upazila Health Complexes to 101-bed facilities.",
    description:
      "The project involves a nationwide feasibility study for upgrading approximately 420 Upazila Health Complexes to 101-bed facilities. The study assesses existing infrastructure, land availability, healthcare demand, structural condition, utility systems, environmental considerations and preliminary costs. It also evaluates suitable options for new construction, extension, renovation, retrofitting and replacement of unsafe buildings. The study will provide a technical basis for developing modern, accessible, safe and climate-resilient healthcare facilities across Bangladesh.",
    images: images("upazila-health-complexes-101-beds-upgrade", 1),
    theme: "infrastructure",
    districts: [],
  },
  {
    slug: "bhatiyari-hathazari-link-road-four-lanes",
    title: "Feasibility Study for Upgrading the Bhatiyari–Hathazari Link Road to Four Lanes",
    client: "Roads and Highways Department (RHD)",
    location: "Chattogram",
    status: "ongoing",
    summary:
      "Feasibility study for upgrading approximately 10.98 kilometres of the Bhatiyari–Hathazari Link Road to a four-lane road.",
    description:
      "The project involves a feasibility study for upgrading approximately 10.98 kilometres of the Bhatiyari–Hathazari Link Road, from No. 3 Bazar to Hathazari Baradighi Par, into a four-lane road. The study assesses existing road conditions, traffic demand, route alignment, land acquisition, bridges, culverts, drainage and environmental and social issues. It will provide technical recommendations for developing a safe, efficient and sustainable road connection between Bhatiyari, Hathazari and surrounding areas.",
    images: images("bhatiyari-hathazari-link-road-four-lanes", 1),
    theme: "infrastructure",
    districts: ["chattogram"],
  },
  {
    slug: "bangladesh-china-friendship-hospital-nilphamari",
    title: "Feasibility Study for Establishment of a 1,000-Bed Bangladesh–China Friendship General Hospital",
    client: "Ministry of Health and Family Welfare",
    location: "Nilphamari Sadar, Nilphamari",
    status: "completed",
    summary:
      "Completed feasibility study for a modern 1,000-bed general hospital in Nilphamari serving northern Bangladesh.",
    description:
      "The project involved a feasibility study for establishing a modern 1,000-bed general hospital in Nilphamari. The study assessed site suitability, healthcare demand, infrastructure requirements, accessibility, utilities, environmental and social conditions, disaster risks and preliminary costs. It provided technical recommendations for developing a safe, modern, accessible and climate-resilient tertiary healthcare facility in northern Bangladesh.",
    images: images("bangladesh-china-friendship-hospital-nilphamari", 1),
    theme: "infrastructure",
    districts: ["nilfamari"],
  },
];

export const ONGOING_PROJECTS = PROJECTS.filter((p) => p.status === "ongoing");
export const COMPLETED_PROJECTS = PROJECTS.filter((p) => p.status === "completed");

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function projectsByTheme(theme: Project["theme"], limit = 3): Project[] {
  return PROJECTS.filter((p) => p.theme === theme).slice(0, limit);
}

/** First image, or null when the project has no photography. */
export function coverImage(project: Project): ProjectImage | null {
  return project.images[0] ?? null;
}
