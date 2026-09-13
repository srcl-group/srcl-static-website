import {
  Users,
  Sprout,
  MapPin,
  Smartphone,
  Satellite,
  GraduationCap,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  Award,
  Leaf,
  ClipboardList,
  Activity,
  Wind,
  ShieldCheck,
  Database,
  Handshake,
  Landmark,
  Calendar,
  Newspaper,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Users,
  Sprout,
  MapPin,
  Smartphone,
  Satellite,
  GraduationCap,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  Award,
  Leaf,
  ClipboardList,
  Activity,
  Wind,
  ShieldCheck,
  Database,
  Handshake,
  Landmark,
  Calendar,
  Newspaper,
};

/** Resolve a Plant Scholar data-layer icon key to a lucide icon component. */
export function plantScholarIcon(key: string): LucideIcon {
  return ICONS[key] ?? Leaf;
}
