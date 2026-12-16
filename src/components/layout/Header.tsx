"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const nav = [
  { href: "/realisations", label: "Réalisations" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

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

  const solid = scrolled || open;

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-electric focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
      >
        Aller au contenu
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          solid
            ? "border-b border-line/70 bg-paper/92 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="group relative z-10 flex items-baseline gap-2 text-ink"
            aria-label={`${siteConfig.name}, retour à l’accueil`}
            onClick={() => setOpen(false)}
          >
            <span className="text-[1.35rem] font-semibold tracking-[-0.03em]">
              {siteConfig.name}
            </span>
            <span
              aria-hidden="true"
              className="mb-0.5 h-[5px] w-[5px] rounded-full bg-electric transition-transform duration-300 group-hover:scale-150"
            />
            <span className="hidden text-[11px] font-semibold tracking-[0.18em] text-muted uppercase sm:inline">
              {siteConfig.role}
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px bg-electric transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center lg:flex">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-[13px] font-medium text-paper transition-colors duration-300 hover:bg-electric hover:border-electric"
            >
              Démarrer un projet
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="relative z-10 inline-flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-ink lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-paper px-5 pt-24 pb-8 sm:px-8 lg:hidden"
          >
            <nav aria-label="Navigation mobile" className="flex flex-1 flex-col justify-center">
              {[{ href: "/", label: "Accueil" }, ...nav, { href: "/contact", label: "Contact" }].map(
                (item, i) => {
                  const active = pathname === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: reduce ? 0 : 0.04 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-end justify-between border-b border-line py-5"
                      >
                        <span className="text-[2rem] font-medium tracking-[-0.03em] text-ink transition-colors group-hover:text-electric sm:text-4xl">
                          {item.label}
                        </span>
                        <span className="mb-1 text-[11px] font-semibold tracking-[0.16em] text-muted">
                          0{i + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                },
              )}
            </nav>

            <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {siteConfig.email}
              </a>
              <p className="text-[11px] tracking-[0.12em] text-muted uppercase">
                {siteConfig.name} — {siteConfig.role}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
