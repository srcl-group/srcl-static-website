import Link from "next/link";
import Image from "next/image";
import { coverImage, type Project } from "@/lib/projects";

const THEME_LABELS: Record<Project["theme"], string> = {
  water: "Water",
  river: "River & Delta",
  climate: "Climate",
  ecology: "Ecology",
  agriculture: "Agriculture",
  gis: "GIS",
  "remote-sensing": "Remote Sensing",
  infrastructure: "Infrastructure",
  "socio-economic": "Socio-Economic",
};

interface ProjectCardProps {
  project: Project;
  href?: string;
}

export function ProjectCard({ project, href }: ProjectCardProps) {
  const cover = coverImage(project);

  const card = (
    <article className="group">
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-outline-variant/50">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[center_25%] transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-end bg-canopy-gradient p-4">
            <span className="font-label-caps text-on-primary/90">{project.client}</span>
          </div>
        )}
        <span className="absolute left-4 top-4 bg-surface/90 px-3 py-1 font-label-caps text-primary backdrop-blur-md">
          {THEME_LABELS[project.theme]}
        </span>
      </div>

      <h3 className="font-headline-md text-on-surface mt-5 text-balance">
        {project.title}
      </h3>

      <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-1">
        <div>
          <dt className="sr-only">Client</dt>
          <dd className="font-data-label text-on-surface-variant">
            <span className="text-on-surface-variant/60">CLIENT </span>
            {project.client}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Location</dt>
          <dd className="font-data-label text-on-surface-variant">
            <span className="text-on-surface-variant/60">LOCATION </span>
            {project.location}
          </dd>
        </div>
      </dl>
    </article>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {card}
      </Link>
    );
  }

  return card;
}
