import type { ReactNode } from "react";
import { siteConfig, whatsappHref } from "@/config/site";
import { ButtonLink } from "./ButtonLink";
import { Reveal } from "./Reveal";

type CtaBandProps = {
  title?: ReactNode;
  text?: string;
};

export function CtaBand({
  title = (
    <>
      Un projet en tête ?
      <br />
      <span className="text-electric">Parlons-en.</span>
    </>
  ),
  text = "Décrivez-nous votre besoin en quelques lignes : nous revenons vers vous avec une première lecture claire et les prochaines étapes.",
}: CtaBandProps) {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="border-t border-line pt-10 md:pt-14">
            <div className="grid gap-10 md:grid-cols-12 md:items-end">
              <h2 className="display-tight text-[2.4rem] font-medium text-balance md:col-span-7 md:text-[4.2rem]">
                {title}
              </h2>
              <div className="md:col-span-5">
                <p className="max-w-md text-[15px] leading-[1.8] text-muted">{text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/contact" variant="primary">
                    Démarrer un projet
                  </ButtonLink>
                  <ButtonLink href={whatsappHref} variant="outline" external>
                    Écrire sur WhatsApp
                  </ButtonLink>
                </div>
              </div>
            </div>
            <p className="mt-12 border-t border-line pt-6 text-sm text-muted">
              Ou écrivez-nous directement à{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-electric"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
