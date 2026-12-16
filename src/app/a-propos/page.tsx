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
            Un studio à taille humaine, des exigences de{" "}
            <span className="text-electric">grand projet.</span>
          </>
        }
        lead="WebCost est un studio digital indépendant. Nous concevons et développons des sites web et des applications pour des clients qui veulent se distinguer avec justesse."
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeader
              index="01"
              label="Vision"
              title="Le web n’a pas besoin de plus de bruit. Il a besoin de clarté."
              lead="Un bon site est d’abord une bonne décision : dire ce qui compte, montrer l’essentiel, puis exécuter avec rigueur."
            />
          </Reveal>

          <Reveal className="mt-14 grid gap-8 md:grid-cols-12">
            <p className="text-[1.35rem] leading-[1.55] tracking-[-0.02em] text-ink md:col-span-7 md:text-[1.8rem]">
              Trop de sites ressemblent à des modèles interchangeables. Notre travail
              commence là où s’arrête la personnalisation : comprendre votre métier,
              trouver l’angle juste, puis construire une interface qui tient ses promesses
              techniquement comme visuellement.
            </p>
            <div className="md:col-span-4 md:col-start-9">
              <p className="border-l border-electric pl-5 text-[15px] leading-[1.8] text-muted">
                Nous préférons un projet mené jusqu’au bout, propre et documenté, à dix
                projets entamés. La qualité se juge à la mise en ligne, pas à la maquette.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeader
              index="02"
              label="Valeurs"
              tone="light"
              title="Quatre principes qui guident chaque décision."
            />
          </Reveal>

          <div className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.05}>
                <div className="h-full bg-ink p-8 md:p-10">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-electric uppercase">
                    0{i + 1}
                  </p>
                  <h3 className="mt-5 text-[1.7rem] font-medium tracking-[-0.03em]">{value.title}</h3>
                  <p className="mt-4 max-w-md text-[15px] leading-[1.8] text-white/60">
                    {value.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionHeader
              index="03"
              label="Approche"
              title="Comment se déroule un projet."
              lead="Un cadre clair dès le départ : vous savez ce qui est fait, ce qui reste à faire et ce qui bloque."
            />
          </Reveal>

          <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, i) => (
              <li key={step.index} className="border-t border-line pt-6">
                <Reveal delay={i * 0.06}>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-electric uppercase">
                    {step.index}
                  </p>
                  <h3 className="mt-5 text-[1.7rem] font-medium tracking-[-0.03em]">{step.title}</h3>
                  <p className="mt-4 text-[15px] leading-[1.8] text-muted">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-16 border border-line bg-white p-8 md:p-10">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Transparence</p>
            <p className="mt-4 max-w-3xl text-[15px] leading-[1.8] text-muted">
              Les projets présentés dans notre galerie sont des concepts fictifs réalisés à des fins de
              démonstration. Nous ne publions ni témoignage client inventé, ni chiffre de performance
              non vérifié : lorsqu’un résultat sera mesuré et documenté, il sera affiché comme tel.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
