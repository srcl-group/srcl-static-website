import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { GrowthRule } from "@/components/ui/GrowthRule";
import type { Stat } from "@/lib/content";
import { DISTRICTS, type District } from "@/lib/districts";
import type { DistrictId } from "@/lib/bd-geo";
import {
  getActiveDistrictIds,
  getProjectsByDistrict,
  getNationwideProjects,
} from "@/lib/district-projects";
import { MapStats } from "./MapStats";
import { DistrictMapClient } from "./DistrictMapClient";

interface MapStrings {
  title: string;
  intro: string;
  nationwideLabel: string;
  projectsIn: string;
  ongoing: string;
  completed: string;
  defaultPrompt: string;
}

interface ImpactMapProps {
  heading: string;
  stats: readonly Stat[];
  lang: "en" | "bn";
  map: MapStrings;
}

export function ImpactMap({ heading, stats, lang, map }: ImpactMapProps) {
  const activeIds = [...getActiveDistrictIds()];
  const projectsByDistrict = getProjectsByDistrict();
  const nationwideCount = getNationwideProjects().length;

  const nameById = Object.fromEntries(
    DISTRICTS.map((d: District) => [d.id, lang === "bn" ? d.bn : d.en]),
  ) as Record<DistrictId, string>;

  return (
    <section className="bg-surface py-16 md:py-20" aria-labelledby="impact-heading">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="impact-heading" className="font-headline-md text-on-surface">
            {heading}
          </h2>
          <Reveal>
            <MapStats stats={stats} />
          </Reveal>
        </div>
        <GrowthRule className="mb-10 mt-6 opacity-60" />
        <Reveal delay={0.1}>
          <DistrictMapClient
            intro={map.intro}
            activeIds={activeIds}
            nameById={nameById}
            projectsByDistrict={projectsByDistrict}
            nationwideCount={nationwideCount}
            strings={{
              nationwideLabel: map.nationwideLabel,
              projectsIn: map.projectsIn,
              ongoing: map.ongoing,
              completed: map.completed,
              defaultPrompt: map.defaultPrompt,
              projectsCountOne: lang === "bn" ? "১টি প্রকল্প" : "1 project",
              projectsCountMany: lang === "bn" ? "{n}টি প্রকল্প" : "{n} projects",
            }}
          />
        </Reveal>
        {/* Text alternative for assistive tech */}
        <ul className="sr-only">
          {activeIds.map((id) => (
            <li key={id}>
              {nameById[id]}: {projectsByDistrict[id]?.length ?? 0}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
