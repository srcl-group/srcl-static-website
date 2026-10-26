import type { DistrictId } from "./bd-geo";
import type { Project, ProjectImage } from "./projects";

export type MapProject = Pick<Project, "slug" | "title" | "client" | "location" | "status"> & {
  cover: ProjectImage | null;
};

export type MapProjects = Partial<Record<DistrictId, MapProject[]>>;
