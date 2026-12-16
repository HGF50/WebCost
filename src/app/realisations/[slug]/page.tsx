import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { MockupFrame } from "@/components/work/MockupFrame";
import { mockups, mockupUrls } from "@/components/work/mockups";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Projet introuvable" };

  return {
    title: `${project.title} — ${project.categoryLabel}`,
    description: project.description,
  };
}

export default async function ProjetPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const Mockup = mockups[project.cover];

  return (
    <>
      <PageHeader
        index={String(index + 1).padStart(2, "0")}
        label={`${project.categoryLabel} — concept fictif`}
        title={project.title}
        lead={project.description}
      />

      <section className="bg-paper py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            {Mockup ? (
              <MockupFrame url={mockupUrls[project.cover] ?? "webcost.studio"}>
                <Mockup />
              </MockupFrame>
            ) : (
              <div className="grid aspect-[4/3] place-items-center border border-line bg-[#ececea] text-muted">
                Maquette à venir
              </div>
            )}
          </Reveal>

          <Reveal className="mt-14 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="flex items-center gap-4 border-t border-line pt-5">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">À propos</span>
                <span aria-hidden="true" className="h-px w-8 bg-line" />
                <span className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Concept</span>
              </div>
              <p className="mt-8 max-w-2xl text-[1.35rem] leading-[1.55] tracking-[-0.02em] text-ink md:text-[1.8rem]">
                {project.description}
              </p>
              <p className="mt-6 max-w-2xl text-[15px] leading-[1.8] text-muted">
                Ce projet est un concept fictif réalisé pour présenter une direction possible.
                Il ne correspond à aucune commande client réelle.
              </p>
            </div>

            <div className="md:col-span-4 md:col-start-9">
              <div className="flex items-center gap-4 border-t border-line pt-5">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Prestations</span>
              </div>
              <ul className="mt-6 divide-y divide-line border-t border-b border-line">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-center justify-between gap-4 py-3.5 text-sm text-ink/80">
                    <span>{item}</span>
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-electric" />
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[13px] font-medium text-paper transition-colors duration-300 hover:bg-electric"
              >
                Projet similaire ?
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </Reveal>

          <nav
            aria-label="Navigation entre les projets"
            className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2"
          >
            <Link
              href={`/realisations/${previous.slug}`}
              className="group flex items-center gap-4 border border-line p-6 transition-colors duration-300 hover:border-ink"
            >
              <ArrowLeft
                aria-hidden="true"
                className="h-5 w-5 text-muted transition-transform duration-300 group-hover:-translate-x-1"
              />
              <span>
                <span className="block text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">Précédent</span>
                <span className="mt-2 block text-lg font-medium tracking-[-0.02em]">{previous.title}</span>
              </span>
            </Link>

            <Link
              href={`/realisations/${next.slug}`}
              className="group flex items-center justify-end gap-4 border border-line p-6 text-right transition-colors duration-300 hover:border-ink"
            >
              <span>
                <span className="block text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">Suivant</span>
                <span className="mt-2 block text-lg font-medium tracking-[-0.02em]">{next.title}</span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="h-5 w-5 text-muted transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </nav>

          <p className="mt-8 text-center">
            <Link
              href="/realisations"
              className="text-sm text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-electric"
            >
              Retour à toutes les réalisations
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
