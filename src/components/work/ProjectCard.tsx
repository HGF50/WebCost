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
      <Link href={href} className="relative block overflow-hidden rounded-2xl">
        <span className="sr-only">Voir le projet {project.title}</span>
        <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
          {Mockup ? (
            <MockupFrame url={mockupUrls[project.cover] ?? "webcost.studio"}>
              <Mockup />
            </MockupFrame>
          ) : (
            <div className="grid aspect-[4/3] place-items-center bg-mist text-sm text-ink/60">
              Maquette à venir
            </div>
          )}
        </div>

        <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1.5 label text-ink backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="absolute bottom-6 right-6 inline-flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-electric text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
        </span>
      </Link>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center gap-3">
          <span className="label text-electric">{project.categoryLabel}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-ink/15" />
          <span className="label text-ink/60 transition-colors group-hover:text-ink">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h2 className="mt-3 text-2xl font-medium tracking-tight md:text-3xl">
          <Link
            href={href}
            className="transition-colors duration-300 group-hover:text-electric"
          >
            {project.title}
            <span className="sr-only"> — voir la maquette</span>
          </Link>
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/60">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.deliverables.map((item) => (
            <li
              key={item}
              className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/60"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
