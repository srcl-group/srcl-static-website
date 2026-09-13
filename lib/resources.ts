/**
 * SRCL's in-house survey and field equipment. Model names are ported verbatim
 * from the live Resources page (the only category populated there); each is
 * classified by instrument type. No fabricated specifications.
 */

export interface Equipment {
  model: string;
  type: string;
  /** lucide-react icon key. */
  icon: string;
  /** Product photo under /public (ported from the live Resources page). */
  image: string;
  imageAlt: string;
  /** Units held, where more than one. */
  qty?: number;
  /** What it is used for (factual, instrument-class level). */
  use: string;
}

const R = "/assets/resources/";

export const SURVEY_EQUIPMENT: readonly Equipment[] = [
  {
    model: "Sokkia iM-52",
    type: "Total Station",
    icon: "Crosshair",
    image: `${R}sokkia-im52.jpg`,
    imageAlt: "Sokkia iM-52 total station.",
    use: "Precise angle and distance measurement for topographic and engineering surveys.",
  },
  {
    model: "Kolida KTS442R10",
    type: "Total Station",
    icon: "Crosshair",
    image: `${R}kolida-kts442r10.jpg`,
    imageAlt: "Kolida KTS442R10 reflectorless total station.",
    use: "Reflectorless total station for control surveys and construction setting-out.",
  },
  {
    model: "Emlid RS2+",
    type: "GNSS RTK Receiver",
    icon: "Satellite",
    image: `${R}emlid-rs2-plus.jpg`,
    imageAlt: "Emlid RS2+ GNSS RTK receiver.",
    use: "Multi-band RTK positioning for centimetre-accurate field survey.",
  },
  {
    model: "CHCnav i83",
    type: "GNSS RTK Receiver",
    icon: "Satellite",
    image: `${R}chcnav-i83.jpg`,
    imageAlt: "CHCnav i83 GNSS RTK rover.",
    use: "GNSS rover for boundary, cadastral, and control point capture.",
  },
  {
    model: "Sokkia B30",
    type: "Automatic Level",
    icon: "Ruler",
    image: `${R}sokkia-b30.png`,
    imageAlt: "Sokkia B30 automatic level.",
    qty: 2,
    use: "Differential levelling for elevation and benchmark transfer.",
  },
  {
    model: "DJI Mavic Air 3",
    type: "Survey & Mapping Drone",
    icon: "Plane",
    image: `${R}dji-mavic-air3.jpg`,
    imageAlt: "DJI Mavic Air 3 survey and mapping drone.",
    use: "Aerial imagery and photogrammetry for mapping and site reconnaissance.",
  },
];
