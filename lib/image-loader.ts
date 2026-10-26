"use client";

import type { ImageLoaderProps } from "next/image";
import manifest from "./image-manifest.json";

/** Prebuilt responsive images work on cPanel without a Node image server. */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  let path = src;
  try { path = decodeURIComponent(src); } catch {}
  const hash = (manifest as Record<string, string>)[path];
  return hash ? `/assets/optimized/${hash}-${width}.webp` : src;
}
