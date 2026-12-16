import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";

const nav = [
  { href: "/", label: "Accueil" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

/** Année de copyright, calculée à la construction (export statique). */
function copyrightYear() {
  return new Date().getFullYear();
}

export function Footer() {
  const year = copyrightYear();

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 border-b border-white/10 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-6">
            <p className="display-tight max-w-xl text-4xl font-medium text-balance md:text-5xl">
              {siteConfig.slogan}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-electric px-6 py-3 text-sm font-medium transition-colors hover:bg-white hover:text-ink"
              >
                Démarrer un projet
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium transition-colors hover:border-white hover:bg-white hover:text-ink"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="Navigation de pied de page" className="md:col-span-3">
            <p className="label text-white/60">Navigation</p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="label text-white/60">Contact</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all text-sm text-white/70 transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-8 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name} — {siteConfig.role}
          </p>
          <p>
            Projets de la galerie présentés comme des concepts fictifs, à des fins de
            démonstration.
          </p>
        </div>
      </div>
    </footer>
  );
}
