import type { Metadata } from "next";
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig, whatsappHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez WebCost : formulaire de contact, e-mail et WhatsApp. Parlons de votre projet de site web, d'e-commerce ou d'application.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        index="04"
        label="Contact"
        title={
          <>
            Dites-nous ce que vous voulez{" "}
            <span className="text-electric">construire.</span>
          </>
        }
        lead="Une idée précise ou une simple envie de changer : écrivez-nous. Nous répondons avec une première lecture claire de votre besoin."
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="flex items-center gap-4 border-t border-line pt-5">
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">01</span>
                  <span aria-hidden="true" className="h-px w-8 bg-line" />
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Formulaire</span>
                </div>
                <h2 className="mt-8 text-[2rem] leading-[1.05] font-medium tracking-[-0.04em] md:text-[3rem]">
                  Votre projet en quelques lignes.
                </h2>
                <div className="mt-10">
                  <ContactForm />
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <Reveal>
                <div className="flex items-center gap-4 border-t border-line pt-5">
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">02</span>
                  <span aria-hidden="true" className="h-px w-8 bg-line" />
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Coordonnées</span>
                </div>

                <div className="mt-8 flex flex-col gap-4">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex items-start gap-4 border border-line p-6 transition-colors duration-300 hover:border-ink"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-paper transition-colors group-hover:bg-electric">
                      <Mail aria-hidden="true" className="h-4.5 w-4.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">E-mail</span>
                      <span className="mt-2 block break-all text-sm font-medium text-ink">{siteConfig.email}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 border border-line p-6 transition-colors duration-300 hover:border-ink"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-paper transition-colors group-hover:bg-electric">
                      <MessageCircle aria-hidden="true" className="h-4.5 w-4.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">WhatsApp</span>
                      <span className="mt-2 block text-sm font-medium text-ink">{siteConfig.whatsappDisplay}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  <div className="border border-line bg-white p-6">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">Avant mise en ligne</p>
                    <p className="mt-3 text-sm leading-[1.75] text-muted">
                      L’e-mail et le numéro WhatsApp sont des valeurs configurables. Renseignez vos coordonnées
                      réelles dans <span className="font-medium text-ink">src/config/site.ts</span>.
                    </p>
                  </div>

                  <div className="border border-line p-6">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">Bon à savoir</p>
                    <p className="mt-3 text-sm leading-[1.75] text-muted">
                      Premier échange sans engagement, en français ou en anglais. Les projets de la galerie sont
                      des concepts fictifs de démonstration.
                    </p>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
