"use client";

import { useState } from "react";
import Image from "next/image";
import { PlayCircle } from "lucide-react";

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  className?: string;
  /** "boxed" (default): rounded card with a border, for content sections.
      "bleed": edge-to-edge, no rounding or border, for full-bleed hero use. */
  variant?: "boxed" | "bleed";
  /** Absolutely fills the parent instead of setting its own 16:9 ratio.
      Use when the parent already establishes an aspect ratio (e.g. a
      `relative aspect-[21/9]` wrapper) so the video matches that shape. */
  fill?: boolean;
}

// ponytail: click-to-load facade (thumbnail only until clicked) instead of an
// always-on iframe, so the page never pays YouTube's iframe/JS cost unless
// the visitor actually presses play.
export function YouTubeEmbed({ videoId, title, className = "", variant = "boxed", fill = false }: YouTubeEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const frameStyle = variant === "boxed" ? "overflow-hidden rounded-lg" : "";
  const thumbStyle =
    variant === "boxed" ? "overflow-hidden rounded-lg border border-outline-variant/70 hover:border-primary" : "";
  const sizing = fill ? "absolute inset-0" : "relative aspect-video";

  if (playing) {
    return (
      <div className={`${sizing} ${frameStyle} ${className}`}>
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className={`group ${sizing} block w-full transition-colors ${thumbStyle} ${className}`}
    >
      <Image
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(min-width: 1024px) 640px, 100vw"
        className="object-cover"
      />
      <span aria-hidden className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/45" />
      <span aria-hidden className="absolute inset-0 flex items-center justify-center">
        <PlayCircle className="size-16 text-white drop-shadow-lg transition-transform group-hover:scale-110" />
      </span>
      <span className="sr-only">{title}</span>
    </button>
  );
}
