import Image from "next/image";
import { ExternalLink, PlayCircle } from "lucide-react";
import type { MediaCoverage } from "@/lib/plant-scholar";

interface MediaCoverageGridProps {
  items: readonly MediaCoverage[];
  readCoverageCta: string;
  watchVideoCta: string;
}

/** Static (non-filterable) coverage card grid, shared across Impact pages. */
export function MediaCoverageGrid({ items, readCoverageCta, watchVideoCta }: MediaCoverageGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((m) => (
        <article key={m.rank} className="flex flex-col rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-5">
          <div className="flex items-center gap-2">
            {m.logo && (
              <Image src={m.logo} alt="" width={28} height={28} className="size-7 object-contain" aria-hidden />
            )}
            <span className="font-label-caps text-secondary">{m.outlet}</span>
          </div>
          <p className="font-body-md text-on-surface mt-3 flex-1 text-pretty">{m.title}</p>
          <a
            href={m.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full border border-outline-variant/70 px-4 py-1.5 font-label-caps text-primary transition-colors hover:border-primary"
          >
            {m.type === "tv" ? <PlayCircle className="size-4" aria-hidden /> : <ExternalLink className="size-4" aria-hidden />}
            {m.type === "tv" ? watchVideoCta : readCoverageCta}
          </a>
        </article>
      ))}
    </div>
  );
}
