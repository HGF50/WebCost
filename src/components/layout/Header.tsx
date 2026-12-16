"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const nav = [
  { href: "/", label: "Accueil" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Toutes les pages démarrent sur une section sombre : la navigation est
  // transparente en haut de page, puis elle passe sur fond clair au défilement.
  const overHero = !scrolled && !open;
  const dark = overHero || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-electric focus:px-5 focus:py-3 focus:text-sm focus:text-white"
      >
        Aller au contenu
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          dark
            ? "bg-transparent"
            : "border-b border-ink/10 bg-paper/85 backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className={`group flex items-baseline gap-2 text-lg font-semibold tracking-tight transition-colors ${
              dark ? "text-white" : "text-ink"
            }`}
          >
            <span>{siteConfig.name}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-electric transition-transform duration-300 group-hover:scale-150"
            />
            <span
              className={`label hidden sm:inline ${dark ? "text-white/60" : "text-ink/60"}`}
            >
              {siteConfig.role}
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                    dark
                      ? "text-white/70 hover:text-white"
                      : "text-ink/60 hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-electric transition-transform duration-300 ${
                      active ? "scale-x-100" : ""
                    }`}
                  />
                </Link>
              );
            })}
            <Link
              href="/contact"
              className={`ml-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                dark ? "bg-white text-ink hover:bg-electric hover:text-white" : "bg-electric text-white hover:bg-ink"
              }`}
            >
              Démarrer un projet
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
              dark ? "border-white/30 text-white" : "border-ink/20 text-ink"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-5 pb-10 pt-28 sm:px-8 lg:hidden"
          >
            <nav aria-label="Navigation mobile" className="flex flex-col">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between border-b border-white/10 py-5 text-4xl font-medium tracking-tight text-white transition-colors hover:text-electric-soft"
                  >
                    {item.label}
                    <span className="label text-white/60">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-col gap-4">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-electric px-6 py-4 text-sm font-medium text-white"
              >
                Démarrer un projet
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-center text-sm text-white/60 underline-offset-4 hover:text-white hover:underline"
              >
                {siteConfig.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
