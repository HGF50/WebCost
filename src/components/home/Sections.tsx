import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ProjectCard } from "@/components/work/ProjectCard";
import { approach, projects, services } from "@/lib/data";

export function Presentation() {
  return (
    <section id="presentation" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            index="01"
            label="Présentation"
            title={
              <>
                Un studio digital qui transforme une idée en{" "}
                <span className="font-accent italic text-electric">produit web</span> clair,
                rapide et durable.
              </>
            }
            lead={
              <>
                Nous accompagnons marques, commerces et équipes qui veulent un site
                différent des modèles génériques : une direction artistique assumée, une
                base de code saine et une expérience qui tient la route sur tous les
                écrans.
              </>
            }
          />
        </Reveal>

        <Reveal className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "Design", v: "Direction artistique, maquettes et design system." },
            { k: "Développement", v: "Code sur mesure, propre et documenté." },
            { k: "Contenus", v: "Structure éditoriale, textes et référencement." },
            { k: "Suivi", v: "Mise en ligne, mesure et évolutions." },
          ].map((item) => (
            <div key={item.k} className="bg-paper p-7">
              <p className="label text-electric">{item.k}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">{item.v}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesPreview() {
  return (
    <section className="bg-mist py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            index="02"
            label="Services"
            title={
              <>
                Cinq façons de travailler{" "}
                <span className="font-accent italic text-electric">ensemble</span>.
              </>
            }
            lead="Du premier site à la refonte d'une plateforme existante, nous intervenons sur toute la chaîne : conseil, design, développement et accompagnement."
          />
        </Reveal>

        <Reveal>
          <ul className="mt-14 border-t border-ink/15">
            {services.map((service) => (
              <li key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="group grid items-baseline gap-3 border-b border-ink/15 py-7 transition-colors duration-300 hover:bg-paper md:grid-cols-12 md:gap-6 md:px-4"
                >
                  <span className="label text-ink/60 md:col-span-1">{service.index}</span>
                  <span className="text-2xl font-medium tracking-tight transition-colors duration-300 group-hover:text-electric md:col-span-5 md:text-3xl">
                    {service.title}
                  </span>
                  <span className="text-sm leading-relaxed text-ink/60 md:col-span-5">
                    {service.summary}
                  </span>
                  <span className="justify-self-start md:col-span-1 md:justify-self-end">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-6 w-6 text-ink/60 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-electric"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-10">
          <ButtonLink href="/services" variant="outline">
            Voir tous les services
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

export function WorkPreview() {
  const featured = projects.slice(0, 3);

  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            index="03"
            label="Réalisations"
            title={
              <>
                Quelques projets, présentés comme des{" "}
                <span className="font-accent italic text-electric">concepts</span>.
              </>
            }
            lead="La galerie ci-dessous est une démonstration : les projets listés sont des concepts fictifs qui illustrent nos directions possibles."
          />
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <ButtonLink href="/realisations" variant="outline">
            Toutes les réalisations
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

export function ApproachStrip() {
  return (
    <section className="bg-ink py-24 text-white md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            index="04"
            label="Approche"
            tone="light"
            title={
              <>
                Une méthode simple,{" "}
                <span className="font-accent italic text-electric-soft">sans surprise</span>.
              </>
            }
            lead="Quatre étapes, des livrables annoncés à chaque phase et un dialogue continu jusqu'à la mise en ligne."
          />
        </Reveal>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {approach.map((step) => (
            <li key={step.index} className="bg-ink">
              <Reveal className="h-full p-7">
                <p className="label text-electric-soft">({step.index})</p>
                <p className="mt-4 text-2xl font-medium tracking-tight">{step.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
