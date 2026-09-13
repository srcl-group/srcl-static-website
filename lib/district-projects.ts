import { PROJECTS, type Project } from "./projects";
import type { DistrictId } from "./bd-geo";

export function getActiveDistrictIds(): Set<DistrictId> {
  const set = new Set<DistrictId>();
  for (const project of PROJECTS) {
    for (const id of project.districts) set.add(id);
  }
  return set;
}

export function getProjectsByDistrict(): Partial<Record<DistrictId, Project[]>> {
  const map: Partial<Record<DistrictId, Project[]>> = {};
  for (const project of PROJECTS) {
    for (const id of project.districts) {
      (map[id] ??= []).push(project);
    }
  }
  return map;
}

export function getNationwideProjects(): readonly Project[] {
  return PROJECTS.filter((p) => p.districts.length === 0);
}
