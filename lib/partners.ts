/**
 * SRCL's network of partners and clients. Logo tiles use the real logo files
 * scraped from the live site (mostly government and public agencies plus a few
 * associations), plus official logos for international development partners
 * (sourced from Wikimedia Commons). Where we don't hold a clean logo
 * (private-sector brands), the partner is shown as a name tile.
 *
 * Each partner carries a `category` so the UI can group and filter by
 * connection type. The list is deliberately interleaved so each marquee column
 * shows a mix of categories. Pure data (RSC-safe).
 */

export type PartnerCategory = "government" | "international" | "collaborator" | "private";

export interface Partner {
  name: string;
  /** Path under /public. Omit for name-only tiles. */
  logo?: string;
  category: PartnerCategory;
}

export interface CategoryMeta {
  key: PartnerCategory;
  label: string;
  /** lucide-react icon key, mapped to a component in the client. */
  icon: string;
}

/** The four connection types, each with a distinct icon. */
export const PARTNER_CATEGORIES: readonly CategoryMeta[] = [
  { key: "government", label: "Government agencies", icon: "Landmark" },
  { key: "international", label: "International & development", icon: "Globe2" },
  { key: "collaborator", label: "Collaborators", icon: "Handshake" },
  { key: "private", label: "Private sector", icon: "Building2" },
];

const L = "/assets/partners/";

export const PARTNERS: readonly Partner[] = [
  { name: "Public Works Department", logo: `${L}pwd.png`, category: "government" },
  { name: "Department of Public Health Engineering", logo: `${L}dphe.png`, category: "government" },
  { name: "World Bank", logo: `${L}world-bank.svg`, category: "international" },
  { name: "Bangladesh Railway", logo: `${L}bangladesh-railway.png`, category: "government" },
  { name: "Bangladesh Coast Guard", logo: `${L}coast-guard.png`, category: "government" },
  { name: "BAIRA", logo: `${L}baira.png`, category: "collaborator" },
  { name: "Department of Women Affairs", logo: `${L}dept-women-affairs.png`, category: "government" },
  { name: "Anti-Corruption Commission", logo: `${L}dudak.png`, category: "government" },
  { name: "Bashundhara Group", category: "private" },
  { name: "Ministry of Education", logo: `${L}education-ministry.png`, category: "government" },
  { name: "Fire Service & Civil Defence", logo: `${L}fire-service.png`, category: "government" },
  { name: "UNDP", logo: `${L}undp.svg`, category: "international" },
  { name: "Housing & Building Research Institute", logo: `${L}hbri.png`, category: "government" },
  { name: "ICT Division", logo: `${L}ict-division.png`, category: "government" },
  { name: "BBTAA", logo: `${L}bbtaa.png`, category: "collaborator" },
  { name: "Implementation Monitoring & Evaluation Division", logo: `${L}imed.png`, category: "government" },
  { name: "Directorate of Land Records & Survey", logo: `${L}land-record-survey.png`, category: "government" },
  { name: "Summit", category: "private" },
  { name: "Land Reforms Board", logo: `${L}land-reforms-board.png`, category: "government" },
  { name: "Narayanganj City Corporation", logo: `${L}narayanganj-city.png`, category: "government" },
  { name: "IFAD", logo: `${L}ifad.svg`, category: "international" },
  { name: "National Women Organisation", logo: `${L}national-women-org.png`, category: "government" },
  { name: "Directorate of Secondary & Higher Education", logo: `${L}secondary-higher-education.png`, category: "government" },
  { name: "BFLLFEA", logo: `${L}bfllfea.png`, category: "collaborator" },
  { name: "Bangladesh Shilpakala Academy", logo: `${L}shilpakala-academy.png`, category: "government" },
  { name: "Bangladesh Agricultural Development Corporation", logo: `${L}badc.png`, category: "government" },
  { name: "Roads & Highways Department", logo: `${L}RHD_Logo.png`, category: "government" },
  { name: "Directorate General of Health Services", logo: `${L}shashtho-odhidaptor-seeklogo.png`, category: "government" },
  { name: "Doreen", category: "private" },
  { name: "Probashi Kallyan Bank", logo: `${L}provashi-kollan-bank.png`, category: "government" },
  { name: "Partner agency", logo: `${L}agency-01.png`, category: "government" },
  { name: "European Commission", logo: `${L}european-commission.svg`, category: "international" },
  { name: "Partner agency", logo: `${L}agency-02.png`, category: "government" },
  { name: "Partner agency", logo: `${L}agency-03.png`, category: "government" },
  { name: "BSK", logo: `${L}bsk.png`, category: "collaborator" },
  { name: "Partner agency", logo: `${L}agency-04.png`, category: "government" },
  { name: "Partner agency", logo: `${L}agency-05.png`, category: "government" },
  { name: "Walton", category: "private" },
  { name: "Partner agency", logo: `${L}agency-10.png`, category: "government" },
  { name: "Partner agency", logo: `${L}agency-11.png`, category: "government" },
  { name: "ASEAN", logo: `${L}asean.svg`, category: "international" },
  { name: "JICA", logo: `${L}jica.svg`, category: "international" },
  { name: "ADB", logo: `${L}adb.svg`, category: "international" },
  { name: "Partner agency", logo: `${L}agency-12.png`, category: "government" },
  { name: "SIU", logo: `${L}siu.png`, category: "collaborator" },
  { name: "Roads & Highways Department", category: "government" },
  { name: "Local Government Engineering Dept.", category: "government" },
  { name: "Sajeeb Group", category: "private" },
  { name: "Ministry of Planning", category: "government" },
  { name: "Department of Fisheries", category: "government" },
  { name: "Department of Livestock Services", category: "government" },
  { name: "Ministry of Land", category: "government" },
];
