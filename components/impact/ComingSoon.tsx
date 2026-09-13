import { Clock } from "lucide-react";

interface ComingSoonProps {
  label: string;
}

/** Shared placeholder for numeric/factual content SRCL doesn't have real data for yet. */
export function ComingSoon({ label }: ComingSoonProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-dashed border-outline-variant/70 bg-surface-container-lowest px-5 py-4">
      <Clock className="size-5 shrink-0 text-on-surface-variant" aria-hidden />
      <p className="font-body-md text-on-surface-variant">{label}</p>
    </div>
  );
}
