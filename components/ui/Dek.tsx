interface DekProps {
  children: string;
  /** Color tone for dark vs light bands. */
  tone?: "muted" | "light";
}

const toneMap = {
  muted: "text-on-surface-variant",
  light: "text-inverse-on-surface/70",
} as const;

/**
 * Small question dek shown above a section heading. Frames the section as the
 * answer to a real query (GEO / AI-search extraction) without competing with
 * the editorial H2.
 */
export function Dek({ children, tone = "muted" }: DekProps) {
  return <p className={`font-body-sm mt-3 ${toneMap[tone]}`}>{children}</p>;
}
