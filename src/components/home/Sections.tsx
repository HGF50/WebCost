import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ContactForm } from "@/components/contact/ContactForm";
import { MockupFrame } from "@/components/work/MockupFrame";
import { mockups, mockupUrls } from "@/components/work/mockups";
import { approach, projects, services } from "@/lib/data";
import { siteConfig, whatsappHref } from "@/config/site";

const pillars = [
  {
    index: "01",
    title: "Direction artistique",
    text: "Une identité visuelle nette, pensée pour votre marque et pas pour un gabarit.",
  },
  {
    index: "02",
    title: "Développement web",
    text: "Un code sur mesure, fiable, lisible et prêt à évoluer avec votre activité.",
  },
  {
    index: "03",
    title: "Expérience utilisateur",
    text: "Des parcours simples qui guident naturellement vers la prise de contact.",
  },
  {
    index: "04",
    title: "Performance",
    text: "Des pages rapides, accessibles et solides sur chaque écran.",
  },
];

export function Presentation() {
  return (
    <section id="presentation" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            index="01"
            label="Présentation"
            title="Nous transformons les idées en expériences digitales."
            lead="WebCost accompagne les marques et les entreprises qui veulent une présence web à la hauteur de leur ambition — claire, soignée et construite pour durer."
          />
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="relative border border-line bg-white p-7 sm:p-9">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                L’approche WebCost
              </p>
              <p className="mt-6 text-[1.65rem] leading-[1.25] font-medium tracking-[-0.03em] text-balance sm:text-[2rem]">
                Du concept au lancement, chaque détail sert un objectif.
              </p>
              <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
                <span className="inline-block h-2.5 w-2.5 bg-electric" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-muted">
                  Design, développement et stratégie réunis dans un même studio.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="divide-y divide-line border-t border-b border-line">
              {pillars.map((pillar, i) => (
                <Reveal key={pillar.title} delay={i * 0.06}>
                  <div className="grid gap-3 py-6 sm:grid-cols-12 sm:items-start sm:gap-6">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-electric uppercase sm:col-span-2">
                      {pillar.index}
                    </p>
                    <h3 className="text-xl font-medium tracking-[-0.02em] sm:col-span-4">
                      {pillar.title}
                    </h3>
                    <p className="text-[15px] leading-[1.75] text-muted sm:col-span-6">
                      {pillar.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesPreview() {
  return (
    <section className="bg-ink py-24 text-paper md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            index="02"
            label="Services"
            tone="light"
            title="Cinq expertises pour construire ce qui compte."
            lead="Du premier site à la refonte d’une plateforme existante, nous intervenons avec précision sur chaque étape du projet."
          />
        </Reveal>

        <div className="mt-16 border-t border-white/12">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.04}>
              <Link
                href={`/services#${service.id}`}
                className="group grid gap-4 border-b border-white/12 py-7 transition-colors duration-300 hover:bg-white/[0.03] md:grid-cols-12 md:items-start md:gap-6 md:py-8"
              >
                <span className="text-[11px] font-semibold tracking-[0.16em] text-white/35 uppercase md:col-span-1">
                  {service.index}
                </span>
                <h3 className="text-[1.6rem] leading-[1.1] font-medium tracking-[-0.03em] transition-colors duration-300 group-hover:text-electric md:col-span-4 md:text-[2.1rem]">
                  {service.title}
                </h3>
                <p className="max-w-md text-[15px] leading-[1.75] text-white/55 md:col-span-5 md:pt-1">
                  {service.summary}
                </p>
                <div className="flex items-center justify-between md:col-span-2 md:justify-end md:pt-2">
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-white/30 uppercase md:hidden">
                    Voir
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white/50 transition-all duration-300 group-hover:border-electric group-hover:bg-electric group-hover:text-white">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <ButtonLink href="/services" variant="ghost">
            Voir tous les services
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

export function WorkPreview() {
  const featured = ["maison-lumen", "atelier-nova", "table-rouge"]
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-8 border-t border-line pt-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <div className="flex items-center gap-4">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">03</span>
                <span aria-hidden="true" className="h-px w-8 bg-line" />
                <span className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">Réalisations</span>
              </div>
              <h2 className="display-tight mt-8 text-[2.2rem] font-medium text-balance md:text-[3.6rem]">
                Des projets conçus pour marquer les esprits.
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="max-w-md text-[15px] leading-[1.75] text-muted">
                Trois concepts fictifs qui illustrent notre exigence en matière de design,
                de clarté et d’expérience.
              </p>
              <p className="mt-4 text-xs leading-relaxed text-muted/80">
                Projets de démonstration — aucune commande client réelle.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-14 lg:grid-cols-12">
          {featured.map((project, index) => {
            const Mockup = mockups[project.cover];
            const href = `/realisations/${project.slug}`;
            const isLarge = index === 0;

            return (
              <Reveal
                key={project.slug}
                delay={index * 0.08}
                className={isLarge ? "lg:col-span-7" : "lg:col-span-5"}
              >
                <article className="group">
                  <Link href={href} className="relative block overflow-hidden bg-[#ececea]">
                    <span className="sr-only">Découvrir la maquette {project.title}</span>
                    <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
                      {Mockup ? (
                        <MockupFrame url={mockupUrls[project.cover] ?? "webcost.studio"}>
                          <Mockup />
                        </MockupFrame>
                      ) : (
                        <div className="aspect-[4/3] bg-[#ececea]" />
                      )}
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/[0.03]" />
                    <span className="absolute right-5 bottom-5 inline-flex items-center gap-2 bg-paper px-4 py-2.5 text-[12px] font-medium text-ink opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100 sm:translate-y-2 sm:group-hover:translate-y-0">
                      Découvrir la maquette
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </Link>

                  <div className="mt-5 flex items-start justify-between gap-6 border-t border-line pt-4">
                    <div>
                      <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.14em] uppercase">
                        <span className="text-muted">{String(index + 1).padStart(2, "0")}</span>
                        <span aria-hidden="true" className="h-px w-4 bg-line" />
                        <span className="text-muted">{project.categoryLabel}</span>
                      </div>
                      <h3 className="mt-3 text-[1.7rem] font-medium tracking-[-0.03em] md:text-[2rem]">
                        <Link href={href} className="transition-colors duration-300 hover:text-electric">
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-3 max-w-md text-[14px] leading-[1.75] text-muted">
                        {project.description}
                      </p>
                    </div>
                    <Link
                      href={href}
                      aria-label={`Découvrir la maquette ${project.title}`}
                      className="mt-1 hidden h-11 w-11 shrink-0 items-center justify-center border border-line text-muted transition-all duration-300 hover:border-electric hover:bg-electric hover:text-white sm:inline-flex"
                    >
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14 flex items-center justify-between gap-6 border-t border-line pt-6">
          <p className="text-sm text-muted">Voir l’ensemble des concepts de la galerie.</p>
          <ButtonLink href="/realisations" variant="outline">
            Toutes les réalisations
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

export function MethodSection() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeader
            index="04"
            label="Méthode"
            title="Une méthode claire, du premier échange à la mise en ligne."
            lead="Quatre étapes, des décisions nettes et un suivi continu pour avancer sans zones floues."
          />
        </Reveal>

        <div className="mt-16 grid gap-0 md:grid-cols-2 lg:grid-cols-4">
          {approach.map((step, i) => (
            <Reveal key={step.index} delay={i * 0.08} className="relative">
              <div className="h-full border-t border-line py-8 pr-6 lg:pr-10">
                <div className="flex items-center gap-4">
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-electric uppercase">
                    {step.index}
                  </span>
                  {i < approach.length - 1 && (
                    <span aria-hidden="true" className="hidden h-px flex-1 bg-line lg:block" />
                  )}
                </div>
                <h3 className="mt-6 text-[1.6rem] font-medium tracking-[-0.03em]">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-[18rem] text-[15px] leading-[1.75] text-muted">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-ink py-24 text-paper md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase">05</span>
                <span aria-hidden="true" className="h-px w-8 bg-white/20" />
                <span className="text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase">Contact</span>
              </div>
              <h2 className="display-tight mt-8 text-[2.6rem] font-medium text-balance sm:text-[3.5rem] md:text-[4.4rem]">
                Votre prochain projet{" "}
                <span className="text-electric">commence ici.</span>
              </h2>
              <p className="mt-8 max-w-md text-[15px] leading-[1.85] text-white/60">
                Parlez-nous de votre idée, de votre activité ou de votre besoin. Nous vous
                répondrons avec une première lecture claire et concrète.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 space-y-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-start gap-4 border border-white/12 p-5 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.03]"
              >
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-white/70">
                  <Mail aria-hidden="true" className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold tracking-[0.14em] text-white/40 uppercase">E-mail</span>
                  <span className="mt-2 block text-sm text-white/85">{siteConfig.email}</span>
                </span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 border border-white/12 p-5 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.03]"
              >
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-white/70">
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold tracking-[0.14em] text-white/40 uppercase">WhatsApp</span>
                  <span className="mt-2 block text-sm text-white/85">{siteConfig.whatsappDisplay}</span>
                </span>
              </a>

              <p className="pt-2 text-xs leading-relaxed text-white/35">
                Coordonnées à renseigner dans <span className="text-white/55">src/config/site.ts</span> avant la mise en production.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7">
            <div className="border border-white/10 bg-white/[0.02] p-6 sm:p-8 md:p-10">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase">
                Démarrer un projet
              </p>
              <div className="mt-6">
                <ContactForm tone="dark" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
