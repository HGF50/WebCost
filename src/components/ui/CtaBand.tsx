import type { ReactNode } from "react";
import { siteConfig, whatsappHref } from "@/config/site";
import { ButtonLink } from "./ButtonLink";
import { Reveal } from "./Reveal";

type CtaBandProps = {
  title?: ReactNode;
  text?: string;
};

/** Bande d'appel à l'action en fin de page. */
export function CtaBand({
  title = (
    <>
      Un projet en tête ?{" "}
      <span className="font-accent italic">Parlons-en.</span>
    </>
  ),
  text = "Décrivez-nous votre besoin en quelques lignes : nous revenons vers vous avec une première lecture et les prochaines étapes.",
}: CtaBandProps) {
  return (
    <section className="bg-electric py-20 text-white md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <h2 className="display-tight text-4xl font-medium text-balance md:col-span-7 md:text-6xl">
              {title}
            </h2>
            <div className="md:col-span-5">
              <p className="max-w-md text-base leading-relaxed text-white/95">{text}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/contact" variant="light">
                  Démarrer un projet
                </ButtonLink>
                <ButtonLink href={whatsappHref} variant="ghost" external>
                  Écrire sur WhatsApp
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-14 border-t border-white/25 pt-6 text-sm text-white">
          Ou écrivez-nous directement à{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="underline underline-offset-4 hover:text-white"
          >
            {siteConfig.email}
          </a>
        </p>
      </div>
    </section>
  );
}
