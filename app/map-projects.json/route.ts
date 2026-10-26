import { getProjectsByDistrict } from "@/lib/district-projects";
import { coverImage } from "@/lib/projects";

export const dynamic = "force-static";

export function GET() {
  const districts = Object.fromEntries(
    Object.entries(getProjectsByDistrict()).map(([id, projects]) => [
      id,
      projects.map((project) => ({
        slug: project.slug,
        title: project.title,
        client: project.client,
        location: project.location,
        status: project.status,
        cover: coverImage(project),
      })),
    ]),
  );
  return Response.json(districts);
}
