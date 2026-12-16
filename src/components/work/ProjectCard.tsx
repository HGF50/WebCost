import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { MockupFrame } from "./MockupFrame";
import { mockups, mockupUrls } from "./mockups";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const Mockup = mockups[project.cover];
  const href = `/realisations/${project.slug}`;

  return (
    <article className="group flex h-full flex-col">
      <Link href={href} className="relative block overflow-hidden bg-[#ececea]">
        <span className="sr-only">Découvrir la maquette {project.title}</span>
        <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
          {Mockup ? (
            <MockupFrame url={mockupUrls[project.cover] ?? "webcost.studio"}>
              <Mockup />
            </MockupFrame>
          ) : (
            <div className="grid aspect-[4/3] place-items-center bg-[#ececea] text-sm text-muted">
              Maquette à venir
            </div>
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/[0.03]" />
        <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 bg-paper px-4 py-2.5 text-[12px] font-medium text-ink opacity-0 shadow-sm transition-all duration-300 sm:translate-y-2 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          Découvrir la maquette
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </span>
      </Link>

      <div className="mt-5 flex flex-1 flex-col border-t border-line pt-4">
        <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.14em] uppercase">
          <span className="text-muted">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden="true" className="h-px w-4 bg-line" />
          <span className="text-muted">{project.categoryLabel}</span>
        </div>

        <h2 className="mt-3 text-[1.6rem] font-medium tracking-[-0.03em] md:text-[1.9rem]">
          <Link href={href} className="transition-colors duration-300 hover:text-electric">
            {project.title}
          </Link>
        </h2>

        <p className="mt-3 max-w-xl text-[14px] leading-[1.75] text-muted">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2">
          {project.deliverables.map((item) => (
            <li key={item} className="text-[11px] tracking-[0.04em] text-muted">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
