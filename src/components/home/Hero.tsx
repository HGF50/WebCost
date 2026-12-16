"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

const words = ["Nous", "donnons", "vie", "à", "vos", "idées", "sur", "le", "web."];

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ink pt-28 text-white">
      {/* trame décorative */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-y-0 left-0 right-0 mx-auto grid max-w-[1440px] grid-cols-4 sm:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="border-l border-white/[0.06] last:border-r" />
          ))}
        </div>
        <motion.div
          className="absolute right-0 top-0 h-px bg-electric"
          initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: 0 }}
        />
        <div className="absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-electric/20 blur-[140px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.p
          className="label flex items-center gap-3 text-white/60"
          initial={reduced ? {} : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-electric" />
          {siteConfig.role} — {siteConfig.name}
        </motion.p>

        <h1 className="display-tight mt-10 text-[clamp(2.75rem,9vw,8.5rem)] font-medium">
          <span className="sr-only">{siteConfig.slogan}</span>
          <span aria-hidden="true" className="flex flex-wrap gap-x-[0.28em] gap-y-1">
            {words.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                className={`inline-block ${
                  word === "vie" || word === "web." ? "font-accent italic text-electric-soft" : ""
                }`}
                initial={reduced ? {} : { opacity: 0, y: "0.5em" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.25 + i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.div
          className="mt-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between"
          initial={reduced ? {} : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="max-w-md text-base leading-relaxed text-white/65 md:text-lg">
            {siteConfig.name} conçoit et développe des sites vitrines, des boutiques en
            ligne et des applications web sur mesure — sobres, rapides, pensés pour
            durer.
          </p>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/realisations" variant="light">
              Découvrir nos réalisations
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Démarrer un projet
            </ButtonLink>
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mt-16 flex items-center justify-between border-t border-white/10 py-6">
          <a
            href="#presentation"
            className="group flex items-center gap-3 label text-white/60 transition-colors hover:text-white"
          >
            <ArrowDown
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1"
            />
            Défiler
          </a>
          <ul className="hidden flex-wrap items-center gap-6 md:flex">
            {["Sites vitrines", "E-commerce", "Applications web", "Refonte"].map((item) => (
              <li key={item} className="label text-white/60">
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="group flex items-center gap-2 label text-white/60 transition-colors hover:text-white"
          >
            Parler de votre projet
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
