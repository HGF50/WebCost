import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { approach, values } from "@/lib/data";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "La vision, les valeurs et l’approche de WebCost, studio digital spécialisé dans la création de sites web et le développement de solutions numériques.",
};

export default function AProposPage() {
  return (
    <>
      <PageHeader
        index="03"
        label="À propos"
        title={
          <>
            Un studio à taille humaine, des{" "}
            <span className="font-accent italic text-electric-soft">exigences</span> de
            grand projet.
          </>
        }
        lead="WebCost est un studio digital indépendant. Nous concevons et développons des sites web et des applications pour des clients qui veulent se distinguer sans en faire trop."
      />

      {/* Vision */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeader
              index="01"
              label="Vision"
              title={
                <>
                  Le web n’a pas besoin de plus de bruit, il a besoin de{" "}
                  <span className="font-accent italic text-electric">clarté</span>.
                </>
              }
              lead="Nous croyons qu’un bon site est d’abord une bonne décision : dire ce qui compte, montrer l’essentiel, puis exécuter avec rigueur."
            />
          </Reveal>

          <Reveal className="mt-14 grid gap-8 md:grid-cols-12">
            <p className="text-xl leading-relaxed text-ink/80 md:col-span-7 md:text-2xl">
              Trop de sites ressemblent à des modèles achetés le dimanche soir. Notre
              travail commence là où s’arrête la personnalisation : comprendre votre
              métier, trouver l’angle qui vous ressemble, puis construire une interface
              qui tient ses promesses techniquement comme visuellement.
            </p>
            <div className="md:col-span-4 md:col-start-9">
              <p className="border-l-2 border-electric pl-5 text-sm leading-relaxed text-ink/60">
                Nous préférons un projet mené jusqu’au bout, propre et documenté, à
                dix projets entamés et jamais finis. La qualité se juge à la mise en
                ligne, pas à la maquette.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-mist py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeader
              index="02"
              label="Valeurs"
              title={
                <>
                  Quatre principes qui{" "}
                  <span className="font-accent italic text-electric">guident</span> chaque
                  décision.
                </>
              }
            />
          </Reveal>

          <Reveal className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {values.map((value, i) => (
              <div key={value.title} className="bg-mist p-8 md:p-10">
                <p className="label text-electric">0{i + 1}</p>
                <h3 className="mt-4 text-2xl font-medium tracking-tight">{value.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/65">
                  {value.text}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Approche */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeader
              index="03"
              label="Approche"
              title={
                <>
                  Comment se déroule un{" "}
                  <span className="font-accent italic text-electric">projet</span>.
                </>
              }
              lead="Un cadre clair dès le départ : vous savez ce qui est fait, ce qui reste à faire et ce qui bloque."
            />
          </Reveal>

          <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((step) => (
              <li key={step.index} className="border-t border-ink/15 pt-5">
                <Reveal>
                  <p className="label text-electric">({step.index})</p>
                  <h3 className="mt-4 text-2xl font-medium tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-16 rounded-2xl border border-ink/10 p-8 md:p-10">
            <p className="label text-ink/60">Transparence</p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/70">
              Les projets présentés dans notre galerie sont des concepts fictifs
              réalisés à des fins de démonstration. Nous ne publions ni témoignage
              client inventé, ni chiffre de performance non vérifié : lorsqu’un résultat
              sera mesuré et documenté, il sera affiché comme tel.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
