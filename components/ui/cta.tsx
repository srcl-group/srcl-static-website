import type { ReactNode } from "react";

type CtaVariant = "primary" | "secondary" | "ghost-light" | "light";

interface CtaProps {
  href: string;
  children: ReactNode;
  variant?: CtaVariant;
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 font-label-caps transition-all duration-300 ease-out";

const variants: Record<CtaVariant, string> = {
  // Canopy-gradient fill, white text, subtle lift.
  primary:
    "bg-canopy-gradient text-on-primary shadow-[0_8px_24px_-12px_rgba(28,42,30,0.5)] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(28,42,30,0.55)]",
  // Ghost forest border on light surfaces.
  secondary: "border-[1.5px] border-primary text-primary hover:bg-primary/8",
  // Ghost border on dark surfaces.
  "ghost-light":
    "border-[1.5px] border-inverse-on-surface/40 text-inverse-on-surface hover:bg-inverse-on-surface/10",
  // Solid light button for dark/primary sections.
  light: "bg-surface text-primary hover:-translate-y-0.5 hover:bg-surface-bright",
};

/**
 * Canopy brand call-to-action link. Distinct from the shadcn `Button`
 * primitive (components/ui/button.tsx); this is the gradient/anchor CTA
 * used across marketing sections.
 */
export function Cta({ href, children, variant = "primary", className = "" }: CtaProps) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </a>
  );
}
