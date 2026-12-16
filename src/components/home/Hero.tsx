"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const reveal = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease },
        };

  return (
    <section className="relative overflow-hidden bg-paper pt-28 md:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 pb-10 lg:grid-cols-12 lg:gap-8 lg:pb-0">
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.div {...reveal(0.05)} className="flex items-center gap-4">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
                WebCost
              </span>
              <span aria-hidden="true" className="h-px w-10 bg-line" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
                Digital Studio
              </span>
            </motion.div>

            <motion.h1
              {...reveal(0.15)}
              className="mt-8 max-w-[980px] text-[clamp(2.9rem,8.2vw,7.6rem)] leading-[0.88] font-medium tracking-[-0.055em] text-balance"
            >
              Le digital mérite{" "}
              <span className="relative inline-block">
                mieux
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[0.06em] left-0 h-[0.08em] w-full bg-electric/80"
                />
              </span>{" "}
              que l&apos;ordinaire.
            </motion.h1>

            <motion.div
              {...reveal(0.35)}
              className="mt-10 grid gap-8 md:grid-cols-[minmax(0,28rem)_auto] md:items-end md:gap-10"
            >
              <p className="max-w-[28rem] text-[15px] leading-[1.85] text-muted md:text-base">
                Nous imaginons et développons des expériences web qui donnent une nouvelle
                dimension aux entreprises et aux marques.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/realisations"
                  className="group inline-flex items-center gap-3 bg-ink px-7 py-3.5 text-[13px] font-medium text-paper transition-colors duration-300 hover:bg-electric"
                >
                  Explorer nos projets
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 border border-ink/25 px-7 py-3.5 text-[13px] font-medium text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                >
                  Démarrer un projet
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.div>
          </div>

          <motion.div
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 1, delay: 0.45, ease },
                })}
            className="relative min-h-[280px] sm:min-h-[360px] lg:col-span-5 lg:min-h-[520px]"
            aria-hidden="true"
          >
            {/* composition: digital / design / code */}
            <div className="absolute inset-0">
              <div className="absolute top-4 right-0 left-[8%] bottom-0 border border-line bg-white/50 sm:left-[14%] lg:top-10 lg:left-0">
                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-ink/15" />
                    <span className="h-2 w-2 rounded-full bg-ink/15" />
                    <span className="h-2 w-2 rounded-full bg-electric" />
                  </div>
                  <span className="text-[10px] font-semibold tracking-[0.16em] text-muted uppercase">
                    webcost.studio
                  </span>
                </div>
                <div className="grid h-[calc(100%-45px)] grid-cols-12">
                  <div className="col-span-5 border-r border-line p-5 sm:p-7">
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-muted uppercase">
                      Structure
                    </p>
                    <div className="mt-6 space-y-3">
                      <div className="h-px w-full bg-ink/15" />
                      <div className="h-px w-4/5 bg-ink/15" />
                      <div className="h-px w-full bg-ink/15" />
                      <div className="h-px w-2/3 bg-electric/50" />
                      <div className="h-px w-full bg-ink/15" />
                    </div>
                    <div className="mt-10 space-y-2">
                      <p className="font-mono text-[10px] leading-relaxed text-muted/80">&lt;section&gt;</p>
                      <p className="pl-3 font-mono text-[10px] leading-relaxed text-muted/80">&lt;h1&gt;impact&lt;/h1&gt;</p>
                      <p className="pl-3 font-mono text-[10px] leading-relaxed text-electric">&lt;cta /&gt;</p>
                      <p className="font-mono text-[10px] leading-relaxed text-muted/80">&lt;/section&gt;</p>
                    </div>
                  </div>
                  <div className="col-span-7 p-5 sm:p-7">
                    <div className="flex h-full flex-col">
                      <p className="text-[10px] font-semibold tracking-[0.18em] text-muted uppercase">
                        Aperçu
                      </p>
                      <div className="relative mt-6 flex-1 border border-line bg-paper p-4 sm:p-5">
                        <div className="h-2 w-16 bg-ink/10" />
                        <div className="mt-5 space-y-2">
                          <div className="h-5 w-[85%] bg-ink sm:h-7" />
                          <div className="h-5 w-[60%] bg-ink sm:h-7" />
                          <div className="h-5 w-[72%] bg-electric sm:h-7" />
                        </div>
                        <div className="mt-6 h-px w-full bg-line" />
                        <div className="mt-4 flex gap-3">
                          <div className="h-7 w-24 bg-ink" />
                          <div className="h-7 w-24 border border-ink/20" />
                        </div>
                        <motion.div
                          className="absolute -right-3 -bottom-3 h-16 w-16 border border-electric bg-electric/10 sm:h-20 sm:w-20"
                          animate={reduce ? undefined : { y: [0, -6, 0] }}
                          transition={reduce ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                className="absolute top-0 left-0 hidden bg-electric px-4 py-3 text-white sm:block lg:-left-6 lg:top-16"
                animate={reduce ? undefined : { y: [0, 8, 0] }}
                transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white/70">
                  Performance
                </p>
                <p className="mt-1 text-2xl font-medium tracking-[-0.03em]">100</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.8, delay: 0.8 },
              })}
          className="mt-10 flex items-end justify-between border-t border-line py-5 md:mt-14"
        >
          <a
            href="#presentation"
            className="group inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase transition-colors hover:text-ink"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center border border-line transition-colors group-hover:border-ink">
              <ArrowDown aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
            Défiler
          </a>

          <ul className="hidden items-center gap-6 md:flex">
            {["Direction artistique", "Développement", "Expérience"].map((item) => (
              <li key={item} className="text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
                {item}
              </li>
            ))}
          </ul>

          <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
            Disponible pour de nouveaux projets
          </p>
        </motion.div>
      </div>
    </section>
  );
}
