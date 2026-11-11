import source from "./data/project-authority-groups.json";
import { DISTRICTS } from "./districts";
import type { DistrictId } from "./bd-geo";

export interface ProjectMapRow {
  districtId: DistrictId;
  division: string;
  title: string;
  authority: string;
  authorityGroup: string;
}

const normalize = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const ALIASES: Record<string, string> = {
  barisal: "barishal",
  jhalokati: "jhalokathi",
  brahamanbaria: "brahmanbaria",
  netrakona: "netrokona",
  bogra: "bogura",
};
const districtIds = new Map(
  DISTRICTS.map((district) => [normalize(district.en), district.id]),
);

/** The supplied file repeats projects in every district where they occur. */
export function getProjectMapRows(): ProjectMapRow[] {
  const rows: ProjectMapRow[] = [];
  for (const [division, districts] of Object.entries(source)) {
    if (division === "availableAuthorities") continue;
    for (const [district, projects] of Object.entries(districts)) {
      const key = normalize(district);
      const districtId = districtIds.get(ALIASES[key] ?? key);
      if (!districtId)
        throw new Error(`Unknown project map district: ${district}`);
      for (const project of projects) {
        const row = {
          districtId,
          division,
          title: project.projectName.trim(),
          authority: project.authority.trim(),
          authorityGroup: project.authorityGroup.trim(),
        };
        if (!row.title || !row.authority || !row.authorityGroup)
          throw new Error(`Incomplete map record in ${district}`);
        rows.push(row);
      }
    }
  }
  return rows;
}

export function distinctProjectCount(rows: readonly ProjectMapRow[]) {
  return new Set(
    rows.map((row) =>
      row.title.toLocaleLowerCase().replace(/\s+/g, " ").trim(),
    ),
  ).size;
}
