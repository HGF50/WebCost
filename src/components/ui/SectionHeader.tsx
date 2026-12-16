import type { ReactNode } from "react";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

export function SectionHeader({
  index,
  label,
  title,
  lead,
  tone = "dark",
  className = "",
}: SectionHeaderProps) {
  const line = tone === "dark" ? "border-line" : "border-white/15";
  const muted = tone === "dark" ? "text-muted" : "text-white/55";
  const leadColor = tone === "dark" ? "text-muted" : "text-white/70";

  return (
    <div className={className}>
      <div className={`flex items-center gap-4 border-t ${line} pt-5`}>
        <span className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${muted}`}>
          {index}
        </span>
        <span aria-hidden="true" className={`h-px w-8 ${tone === "dark" ? "bg-line" : "bg-white/20"}`} />
        <span className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${muted}`}>
          {label}
        </span>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-12 md:gap-10">
        <h2 className="display-tight text-[2.2rem] font-medium text-balance md:col-span-7 md:text-[3.6rem]">
          {title}
        </h2>
        {lead ? (
          <p className={`max-w-md text-[15px] leading-[1.75] md:col-span-5 md:pt-3 ${leadColor}`}>
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}
