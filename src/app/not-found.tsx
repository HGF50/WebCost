import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="bg-ink pb-24 pt-40 text-paper">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase">
          404 — Page introuvable
        </p>
        <h1 className="display-tight mt-8 max-w-4xl text-[clamp(2.6rem,7.5vw,6.2rem)] font-medium">
          Cette page n’existe pas, ou plus.
        </h1>
        <p className="mt-8 max-w-lg text-[15px] leading-[1.8] text-white/60">
          Le lien a peut-être changé. Revenez à l’accueil ou parcourez nos réalisations.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="light">
            Retour à l’accueil
          </ButtonLink>
          <ButtonLink href="/realisations" variant="ghost">
            Voir les réalisations
          </ButtonLink>
        </div>
        <p className="mt-14 border-t border-white/10 pt-6 text-sm text-white/45">
          Une question ?{" "}
          <Link href="/contact" className="text-white/75 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white">
            Contactez-nous
          </Link>
        </p>
      </div>
    </section>
  );
}
