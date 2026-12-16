import type { ReactNode } from "react";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

/**
 * En-tête de section éditorial : index numéroté, libellé en capitales,
 * grand titre et chapô.
 */
export function SectionHeader({
  index,
  label,
  title,
  lead,
  tone = "dark",
  className = "",
}: SectionHeaderProps) {
  const muted = tone === "dark" ? "text-ink/60" : "text-white/60";
  const border = tone === "dark" ? "border-ink/15" : "border-white/15";
  const leadColor = tone === "dark" ? "text-ink/70" : "text-white/70";

  return (
    <div className={`${className}`}>
      <div className={`flex items-baseline gap-4 border-t ${border} pt-5`}>
        <span className={`label ${muted}`}>({index})</span>
        <span className={`label ${muted}`}>{label}</span>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-12 md:gap-10">
        <h2 className="display-tight text-4xl font-medium text-balance md:col-span-7 md:text-6xl">
          {title}
        </h2>
        {lead ? (
          <p className={`max-w-xl text-base leading-relaxed md:col-span-5 md:pt-2 ${leadColor}`}>
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}
