"use client";

import { useEffect } from "react";

export default function RootRedirect() {
  useEffect(() => {
    const preferred = navigator.languages ?? [navigator.language];
    const locale = preferred.some((l) => l.toLowerCase().startsWith("bn"))
      ? "bn"
      : "en";
    window.location.replace(`/${locale}/${window.location.search}`);
  }, []);

  return (
    <noscript>
      <meta httpEquiv="refresh" content="0; url=/en/" />
    </noscript>
  );
}
