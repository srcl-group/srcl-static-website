import type { ProjectImage } from "@/lib/projects";

interface GalleryProject {
  slug: string;
  title: string;
  location: string;
  summary: string;
  images: ProjectImage[];
}

function photos(folder: string, descriptions: readonly string[]): ProjectImage[] {
  return descriptions.map((alt, index) => ({
    src: `/assets/project-gallery/${encodeURIComponent(folder)}/${index + 1}.webp`,
    alt,
  }));
}

// Selected from the user's project folders. Each page shows four photographs.
export const GALLERY_PROJECTS: readonly GalleryProject[] = [
  {
    slug: "baizid-steel",
    title: "Baizid Steel",
    location: "Chattogram, Bangladesh",
    summary: "Site photographs of Baizid Steel's materials, production equipment, chimney and field monitoring.",
    images: photos("Baizid Steel", [
      "Steel billets stacked inside the Baizid Steel facility.",
      "Production equipment and conveyor lines inside Baizid Steel.",
      "Chimney beside the Baizid Steel factory building.",
      "Field monitoring equipment operated inside Baizid Steel.",
    ]),
  },
  {
    slug: "doe-chattogram",
    title: "DoE, Chattogram",
    location: "Chattogram, Bangladesh",
    summary: "Photographs of the DoE, Chattogram office visit, meeting and visiting team.",
    images: photos("DoE, Chattogram", [
      "Office building and sign at DoE, Chattogram.",
      "Visiting team inside the DoE, Chattogram office.",
      "Meeting at the DoE, Chattogram office.",
      "Visiting team outside the DoE, Chattogram office.",
    ]),
  },
  {
    slug: "jm-industries-limited",
    title: "J.M. Industries Limited",
    location: "Chattogram, Bangladesh",
    summary: "Site photographs of J.M. Industries Limited's production area, chimney, monitoring and group discussion.",
    images: photos("J.M. Industries Limited", [
      "Machinery and production lines inside J.M. Industries Limited.",
      "Factory building and chimney at J.M. Industries Limited.",
      "Field monitoring inside J.M. Industries Limited.",
      "Focus group discussion participants at J.M. Industries Limited.",
    ]),
  },
  {
    slug: "master-steel-re-rolling-mill",
    title: "Master Steel Re-rolling Mill",
    location: "Chattogram, Bangladesh",
    summary: "Site photographs of Master Steel Re-rolling Mill's production area, entrance, monitoring and group discussion.",
    images: photos("Master Steel Re-rolling Mill", [
      "Production area inside Master Steel Re-rolling Mill.",
      "Entrance gate of Master Steel Re-rolling Mill.",
      "Field monitoring inside Master Steel Re-rolling Mill.",
      "Focus group discussion participants at Master Steel Re-rolling Mill.",
    ]),
  },
  {
    slug: "surprise-industrial-corporation",
    title: "Surprise Industrial Corporation",
    location: "Chattogram, Bangladesh",
    summary: "Site photographs of Surprise Industrial Corporation's steel production, factory, monitoring and group discussion.",
    images: photos("Surprise Industrial Corporation", [
      "Hot steel moving along the production line at Surprise Industrial Corporation.",
      "Factory building and chimney at Surprise Industrial Corporation.",
      "Field monitoring at Surprise Industrial Corporation.",
      "Focus group discussion participants at Surprise Industrial Corporation.",
    ]),
  },
  {
    slug: "ziri-subader-steel-re-rolling-mill",
    title: "Ziri Subader Steel Re-rolling Mill",
    location: "Chattogram, Bangladesh",
    summary: "Site photographs of Ziri Subader Steel Re-rolling Mill's machinery, entrance, monitoring and group discussion.",
    images: photos("Ziri Subader Steel Re-rolling Mill", [
      "Machinery inside Ziri Subader Steel Re-rolling Mill.",
      "Site team at the entrance of Ziri Subader Steel Re-rolling Mill.",
      "Field monitoring inside Ziri Subader Steel Re-rolling Mill.",
      "Focus group discussion at Ziri Subader Steel Re-rolling Mill.",
    ]),
  },
];

export function getGalleryProject(slug: string) {
  return GALLERY_PROJECTS.find((project) => project.slug === slug);
}
