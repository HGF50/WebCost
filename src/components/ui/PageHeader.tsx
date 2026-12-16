import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type PageHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  lead: string;
};

export function PageHeader({ index, label, title, lead }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-ink pt-32 pb-16 text-paper md:pt-40 md:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 h-full w-[38%] border-l border-white/[0.06]" />
        <div className="absolute top-24 right-[12%] h-48 w-48 border border-electric/30" />
        <div className="absolute top-32 right-[12%] mt-8 ml-8 h-48 w-48 border border-white/[0.06]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase">
              {index}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-white/20" />
            <span className="text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase">
              {label}
            </span>
          </div>
          <h1 className="display-tight mt-8 max-w-5xl text-[clamp(2.6rem,7.5vw,6.2rem)] font-medium text-balance">
            {title}
          </h1>
          <p className="mt-8 max-w-xl text-[15px] leading-[1.8] text-white/60 md:text-base">
            {lead}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
