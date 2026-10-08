import type { ReactNode } from "react";
import { GalleryProtection } from "@/components/projects/GalleryProtection";

export default function ProjectGalleryLayout({ children }: { children: ReactNode }) {
  return <GalleryProtection>{children}</GalleryProtection>;
}
