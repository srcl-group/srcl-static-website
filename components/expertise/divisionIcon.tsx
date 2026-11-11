import {
  Droplets,
  Waves,
  CloudSun,
  Leaf,
  Map,
  Satellite,
  Users,
  Sprout,
  Zap,
  Database,
  GraduationCap,
  BadgeCheck,
  Briefcase,
  Building2,
  Recycle,
  type LucideIcon,
} from "lucide-react";

export const DIVISION_ICONS: Record<string, LucideIcon> = {
  Droplets,
  Waves,
  CloudSun,
  Leaf,
  Map,
  Satellite,
  Users,
  Sprout,
  Zap,
  Database,
  GraduationCap,
  BadgeCheck,
  Briefcase,
  Building2,
  Recycle,
};

/** Resolve a division icon key to a lucide icon component. */
export function divisionIcon(key: string): LucideIcon {
  return DIVISION_ICONS[key] ?? Leaf;
}
