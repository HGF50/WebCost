import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type PageHeaderProps = {
  index: string;
  label: string;
  title: ReactNode;
  lead: string;
};

/** En-tête sombre commun à toutes les pages intérieures. */
export function PageHeader({ index, label, title, lead }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-36 text-white md:pb-24 md:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-electric/25 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="label flex items-center gap-3 text-white/60">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-electric" />
            ({index}) {label}
          </p>
          <h1 className="display-tight mt-8 max-w-4xl text-[clamp(2.5rem,7vw,6rem)] font-medium text-balance">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
            {lead}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
