import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="bg-ink pb-24 pt-40 text-white">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <p className="label text-white/60">(404) Page introuvable</p>
        <h1 className="display-tight mt-8 max-w-3xl text-[clamp(2.5rem,7vw,6rem)] font-medium">
          Cette page n’existe pas — ou plus.
        </h1>
        <p className="mt-6 max-w-lg text-white/65">
          Le lien a peut-être changé. Revenez à l’accueil ou parcourez nos
          réalisations.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="light">
            Retour à l’accueil
          </ButtonLink>
          <ButtonLink href="/realisations" variant="ghost">
            Voir les réalisations
          </ButtonLink>
        </div>
        <p className="mt-14 border-t border-white/10 pt-6 text-sm text-white/60">
          Une question ?{" "}
          <Link href="/contact" className="underline underline-offset-4 hover:text-white">
            Contactez-nous
          </Link>
        </p>
      </div>
    </section>
  );
}
