interface EyebrowProps {
  children: string;
  /** Tick + label tone. */
  tone?: "primary" | "secondary" | "light";
}

const toneMap = {
  primary: "text-primary",
  secondary: "text-secondary",
  light: "text-primary-fixed-dim",
} as const;

/** Mono caps label with a short canopy-gradient tick. */
export function Eyebrow({ children, tone = "primary" }: EyebrowProps) {
  return (
    <span className={`inline-flex items-center gap-3 font-label-caps ${toneMap[tone]}`}>
      <span
        aria-hidden
        className="h-px w-8 bg-canopy-gradient"
      />
      {children}
    </span>
  );
}
