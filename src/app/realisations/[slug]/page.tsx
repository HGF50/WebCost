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
              <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-mist text-ink/60">
                Maquette à venir
              </div>
            )}
          </Reveal>

          <Reveal className="mt-14 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="label border-t border-ink/15 pt-5 text-ink/60">
                (À propos de ce concept)
              </p>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink/75 md:text-2xl">
                {project.description}
              </p>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/60">
                Ce projet est un concept fictif réalisé pour présenter une direction
                possible. Il ne correspond à aucune commande client réelle.
              </p>
            </div>

            <div className="md:col-span-4 md:col-start-9">
              <p className="label border-t border-ink/15 pt-5 text-ink/60">
                (Prestations illustrées)
              </p>
              <ul className="mt-6 space-y-3">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between border-b border-ink/10 pb-3 text-sm"
                  >
                    <span className="text-ink/75">{item}</span>
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-electric" />
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-electric"
              >
                Projet similaire ?
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </Reveal>

          <nav
            aria-label="Navigation entre les projets"
            className="mt-16 grid gap-4 border-t border-ink/15 pt-8 sm:grid-cols-2"
          >
            <Link
              href={`/realisations/${previous.slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-ink/10 p-6 transition-colors hover:border-electric hover:bg-mist"
            >
              <ArrowLeft
                aria-hidden="true"
                className="h-5 w-5 text-ink/50 transition-transform duration-300 group-hover:-translate-x-1"
              />
              <span>
                <span className="label block text-ink/60">Précédent</span>
                <span className="mt-2 block text-lg font-medium">{previous.title}</span>
              </span>
            </Link>

            <Link
              href={`/realisations/${next.slug}`}
              className="group flex items-center justify-end gap-4 rounded-2xl border border-ink/10 p-6 text-right transition-colors hover:border-electric hover:bg-mist"
            >
              <span>
                <span className="label block text-ink/60">Suivant</span>
                <span className="mt-2 block text-lg font-medium">{next.title}</span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="h-5 w-5 text-ink/50 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </nav>

          <p className="mt-8 text-center">
            <Link
              href="/realisations"
              className="text-sm text-ink/60 underline underline-offset-4 transition-colors hover:text-ink"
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
