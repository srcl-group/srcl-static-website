interface LogoStripProps {
  names: readonly string[];
}

/** Text-only "featured in" strip for outlets without a logo asset on file. */
export function LogoStrip({ names }: LogoStripProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      {names.map((name) => (
        <span key={name} className="font-label-caps text-on-surface-variant">
          {name}
        </span>
      ))}
    </div>
  );
}
