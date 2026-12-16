import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectGallery } from "@/components/work/ProjectGallery";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "Galerie filtrable des projets WebCost : sites vitrines, e-commerce, restaurants, applications web et sites institutionnels. Projets présentés comme des concepts fictifs.",
};

export default function RealisationsPage() {
  return (
    <>
      <PageHeader
        index="01"
        label="Réalisations"
        title={
          <>
            Des projets qui montrent ce que nous savons{" "}
            <span className="font-accent italic text-electric-soft">faire</span>.
          </>
        }
        lead="Filtrez la galerie par catégorie. Chaque projet est un concept fictif réalisé pour la démonstration : il illustre un type de site, pas une commande client réelle."
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <ProjectGallery />
        </div>
      </section>

      <CtaBand
        title={
          <>
            Le prochain projet pourrait être{" "}
            <span className="font-accent italic">le vôtre</span>.
          </>
        }
      />
    </>
  );
}
