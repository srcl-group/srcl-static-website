"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { DistrictMapClientProps } from "./DistrictMapClient";
import type { MapProjects } from "@/lib/map-projects";

const Map = dynamic(() => import("./DistrictMapClient").then((module) => module.DistrictMapClient), { ssr: false });

export function DeferredDistrictMap(props: Omit<DistrictMapClientProps, "projectsByDistrict">) {
  const ref = useRef<HTMLDivElement>(null);
  const [projects, setProjects] = useState<MapProjects | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const controller = new AbortController();
    let started = false;
    const load = () => {
      if (started) return;
      started = true;
      void import("./DistrictMapClient").catch(() => {});
      fetch("/map-projects.json", { signal: controller.signal })
        .then((response) => {
          if (!response.ok) throw new Error("Map data unavailable");
          return response.json() as Promise<MapProjects>;
        })
        .then(setProjects)
        .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { observer.disconnect(); load(); }
    }, { rootMargin: "400px" });
    observer.observe(element);
    return () => { observer.disconnect(); controller.abort(); };
  }, [attempt]);

  return (
    <div ref={ref}>
      {projects ? <Map {...props} projectsByDistrict={projects} /> : (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] lg:gap-12" aria-busy={!failed}>
          <div className="order-2 rounded-lg border border-outline-variant/50 p-6 lg:order-1">
            <p className="font-body-md text-on-surface-variant">{props.strings.defaultPrompt}</p>
            {failed && <button type="button" className="mt-4 text-primary underline" onClick={() => { setFailed(false); setAttempt((value) => value + 1); }}>{props.nameById.dhaka === "ঢাকা" ? "আবার চেষ্টা করুন" : "Retry loading map"}</button>}
          </div>
          <div className="order-1 lg:order-2">
            <p className="mb-4 font-body-md text-on-surface-variant">{props.intro}</p>
            <div className="aspect-square rounded-lg bg-surface-container-low" />
          </div>
        </div>
      )}
    </div>
  );
}
