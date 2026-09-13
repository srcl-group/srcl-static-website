"use client";

import { Fragment } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export interface EngagementItem {
  slug: string;
  title: string;
  client: string;
  location: string;
  status: "ongoing" | "completed";
}

interface EngagementColumnsProps {
  items: readonly EngagementItem[];
  /** e.g. `/en/projects` — slug is appended per card. */
  hrefPrefix: string;
  statusLabels: { ongoing: string; completed: string };
}

/** Seconds of scroll per card; column duration scales with its length. */
const SECONDS_PER_CARD = 6;

function EngagementCard({
  item,
  hrefPrefix,
  statusLabels,
  tabbable,
}: {
  item: EngagementItem;
  hrefPrefix: string;
  statusLabels: EngagementColumnsProps["statusLabels"];
  tabbable: boolean;
}) {
  const isOngoing = item.status === "ongoing";
  return (
    <Link
      href={`${hrefPrefix}/${item.slug}`}
      tabIndex={tabbable ? 0 : -1}
      className="bg-surface-container-lowest border-outline-variant/60 hover:border-primary/50 focus-visible:border-primary block rounded-lg border p-6 transition-[border-color,box-shadow] duration-300 hover:shadow-[0_16px_40px_-20px_rgba(63,125,47,0.35)]"
    >
      <p className="font-label-caps text-primary flex items-center gap-2">
        <span
          aria-hidden
          className={`h-1.5 w-1.5 rounded-full ${isOngoing ? "bg-primary-container" : "bg-outline-variant"}`}
        />
        {isOngoing ? statusLabels.ongoing : statusLabels.completed}
      </p>
      <p className="font-title-lg text-on-surface mt-3 line-clamp-3">{item.title}</p>
      <p className="font-data-label text-on-surface-variant mt-4 line-clamp-2">{item.client}</p>
      <p className="font-body-sm text-outline mt-1">{item.location}</p>
    </Link>
  );
}

function MarqueeColumn({
  items,
  hrefPrefix,
  statusLabels,
  className = "",
  speed = 1,
}: {
  items: EngagementItem[];
  hrefPrefix: string;
  statusLabels: EngagementColumnsProps["statusLabels"];
  className?: string;
  /** Multiplier so adjacent columns drift at slightly different rates. */
  speed?: number;
}) {
  return (
    <div className={className}>
      <motion.ul
        animate={{ translateY: "-50%" }}
        transition={{
          duration: (items.length * SECONDS_PER_CARD) / speed,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="m-0 flex list-none flex-col gap-5 p-0 pb-5"
      >
        {[0, 1].map((copy) => (
          <Fragment key={copy}>
            {items.map((item) => (
              <li key={`${copy}-${item.slug}`} aria-hidden={copy === 1}>
                <EngagementCard
                  item={item}
                  hrefPrefix={hrefPrefix}
                  statusLabels={statusLabels}
                  tabbable={copy === 0}
                />
              </li>
            ))}
          </Fragment>
        ))}
      </motion.ul>
    </div>
  );
}

/**
 * Vertically scrolling columns of real project-register cards.
 * Reduced motion: renders a static grid of the first six entries instead.
 */
export function EngagementColumns({ items, hrefPrefix, statusLabels }: EngagementColumnsProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
        {items.slice(0, 6).map((item) => (
          <li key={item.slug}>
            <EngagementCard
              item={item}
              hrefPrefix={hrefPrefix}
              statusLabels={statusLabels}
              tabbable
            />
          </li>
        ))}
      </ul>
    );
  }

  const columns: EngagementItem[][] = [[], [], []];
  items.forEach((item, i) => columns[i % 3].push(item));

  return (
    <div
      className="flex max-h-[600px] justify-center gap-5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
      role="region"
      aria-label="Project register"
    >
      <MarqueeColumn
        items={columns[0]}
        hrefPrefix={hrefPrefix}
        statusLabels={statusLabels}
        className="w-full max-w-xs"
      />
      <MarqueeColumn
        items={columns[1]}
        hrefPrefix={hrefPrefix}
        statusLabels={statusLabels}
        className="hidden w-full max-w-xs md:block"
        speed={0.8}
      />
      <MarqueeColumn
        items={columns[2]}
        hrefPrefix={hrefPrefix}
        statusLabels={statusLabels}
        className="hidden w-full max-w-xs lg:block"
        speed={0.9}
      />
    </div>
  );
}
