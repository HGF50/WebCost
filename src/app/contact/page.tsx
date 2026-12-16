import type { Metadata } from "next";
import { Mail, MessageCircle, Sparkles } from "lucide-react";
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
            <span className="font-accent italic text-electric-soft">construire</span>.
          </>
        }
        lead="Une idée précise ou une simple envie de changer : écrivez-nous. Nous lisons chaque message et répondons avec une première lecture de votre besoin."
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="label border-t border-ink/15 pt-5 text-ink/60">
                  (01) Formulaire
                </p>
                <h2 className="display-tight mt-6 text-3xl font-medium md:text-4xl">
                  Votre projet en quelques lignes
                </h2>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <Reveal>
                <p className="label border-t border-ink/15 pt-5 text-ink/60">
                  (02) Coordonnées
                </p>

                <div className="mt-8 flex flex-col gap-4">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex items-start gap-4 rounded-2xl border border-ink/10 p-6 transition-colors hover:border-electric hover:bg-mist"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-electric">
                      <Mail aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="label block text-ink/60">E-mail</span>
                      <span className="mt-2 block break-all text-sm font-medium">
                        {siteConfig.email}
                      </span>
                    </span>
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 rounded-2xl border border-ink/10 p-6 transition-colors hover:border-electric hover:bg-mist"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-electric">
                      <MessageCircle aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="label block text-ink/60">WhatsApp</span>
                      <span className="mt-2 block text-sm font-medium">
                        {siteConfig.whatsappDisplay}
                      </span>
                    </span>
                  </a>

                  <div className="flex items-start gap-4 rounded-2xl bg-mist p-6">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-electric text-white">
                      <Sparkles aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="label block text-ink/60">Bon à savoir</span>
                      <span className="mt-2 block text-sm leading-relaxed text-ink/65">
                        Premier échange sans engagement, en français ou en anglais.
                        Les projets de démonstration de la galerie restent des
                        concepts fictifs.
                      </span>
                    </span>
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
