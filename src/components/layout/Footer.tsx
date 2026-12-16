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

function copyrightYear() {
  return new Date().getFullYear();
}

export function Footer() {
  const year = copyrightYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-white/12 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase">
              {siteConfig.name} — {siteConfig.role}
            </p>
            <p className="mt-6 max-w-md text-[2rem] leading-[1.05] font-medium tracking-[-0.03em] text-balance sm:text-[2.6rem]">
              Des expériences web qui comptent.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-electric px-6 py-3 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-white hover:text-ink"
              >
                Démarrer un projet
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3 text-[13px] font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="Navigation de pied de page" className="md:col-span-2 md:col-start-8">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase">
              Navigation
            </p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3 md:col-start-10">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase">
              Contact
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm break-all text-white/65 transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-white/35">
              Coordonnées configurables dans <span className="text-white/55">src/config/site.ts</span>.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name} — {siteConfig.role}</p>
          <p>Projets de la galerie présentés comme des concepts fictifs, à des fins de démonstration.</p>
        </div>
      </div>
    </footer>
  );
}
