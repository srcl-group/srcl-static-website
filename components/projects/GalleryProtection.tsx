"use client";

import type { ReactNode, SyntheticEvent } from "react";

function preventDefault(event: SyntheticEvent) {
  event.preventDefault();
}

/** Deters casual copying; browser and OS screenshots cannot be blocked here. */
export function GalleryProtection({ children }: { children: ReactNode }) {
  return (
    <div
      className="flex flex-1 flex-col select-none print:hidden"
      style={{ WebkitTouchCallout: "none" }}
      onContextMenu={preventDefault}
      onDragStart={preventDefault}
    >
      {children}
    </div>
  );
}
