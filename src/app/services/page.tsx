import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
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
            <span className="text-electric">mise en ligne.</span>
          </>
        }
        lead="Cinq expertises complémentaires. Chacune peut vivre seule ou s’inscrire dans un accompagnement plus large, selon l’avancement de votre projet."
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="border-t border-line">
            {services.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="group scroll-mt-28 border-b border-line py-12 md:py-16"
              >
                <Reveal>
                  <div className="grid gap-8 md:grid-cols-12 md:gap-10">
                    <div className="md:col-span-5">
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-electric uppercase">
                        {service.index}
                      </p>
                      <h2 className="mt-5 text-[2rem] leading-[1.02] font-medium tracking-[-0.04em] md:text-[3rem]">
                        {service.title}
                      </h2>
                      <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-muted">
                        {service.summary}
                      </p>
                    </div>

                    <div className="md:col-span-6 md:col-start-7">
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                        Ce que nous livrons
                      </p>
                      <ul className="mt-6 divide-y divide-line border-t border-b border-line">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-4 py-3.5 text-[14px] leading-relaxed text-ink/80">
                            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-electric" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </article>
            ))}
          </div>

          <Reveal className="mt-14 grid gap-6 border border-line bg-white p-8 md:grid-cols-12 md:items-end md:p-10">
            <p className="max-w-2xl text-[1.2rem] leading-[1.6] tracking-[-0.01em] text-ink md:col-span-8">
              Vous hésitez entre deux prestations ? Un premier échange suffit généralement
              à délimiter le bon périmètre, sans engagement.
            </p>
            <div className="md:col-span-4 md:flex md:justify-end">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[13px] font-medium text-paper transition-colors duration-300 hover:bg-electric"
              >
                Parler du projet
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
