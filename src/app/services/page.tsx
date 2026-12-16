import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Création de sites web, développement e-commerce, applications web, refonte et maintenance : les services du studio digital WebCost.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        index="02"
        label="Services"
        title={
          <>
            Du premier pixel à la{" "}
            <span className="font-accent italic text-electric-soft">mise en ligne</span>.
          </>
        }
        lead="Cinq prestations complémentaires. Chacune peut vivre seule ou s'inscrire dans un accompagnement plus large, selon l'avancement de votre projet."
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="border-t border-ink/15">
            {services.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28 border-b border-ink/15 py-12 md:py-16"
              >
                <Reveal>
                  <div className="grid gap-8 md:grid-cols-12 md:gap-10">
                    <div className="md:col-span-5">
                      <p className="label text-electric">({service.index})</p>
                      <h2 className="display-tight mt-4 text-3xl font-medium md:text-4xl">
                        {service.title}
                      </h2>
                      <p className="mt-5 max-w-md text-base leading-relaxed text-ink/65">
                        {service.summary}
                      </p>
                    </div>

                    <div className="md:col-span-6 md:col-start-7">
                      <p className="label text-ink/60">Ce que nous livrons</p>
                      <ul className="mt-5 space-y-3">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mist text-electric">
                              <Check aria-hidden="true" className="h-3.5 w-3.5" />
                            </span>
                            <span className="text-sm leading-relaxed text-ink/75">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </article>
            ))}
          </div>

          <Reveal className="mt-14 rounded-2xl bg-mist p-8 md:p-10">
            <p className="max-w-3xl text-lg leading-relaxed text-ink/75">
              Vous hésitez entre deux prestations ? Écrivez-nous : un premier échange
              suffit généralement à délimiter le périmètre exact du travail, sans
              engagement.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
