"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Globe,
  Layout,
  Pencil,
  RefreshCw,
  Rocket,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

type Tone = "light" | "dark";

type ProjectType =
  | "Site vitrine"
  | "Boutique e-commerce"
  | "Application web"
  | "Landing page"
  | "Portfolio"
  | "Refonte de site"
  | "Je ne sais pas encore";

const PROJECT_TYPES: { value: ProjectType; icon: typeof Globe; hint: string }[] = [
  { value: "Site vitrine", icon: Globe, hint: "Présenter votre activité" },
  { value: "Boutique e-commerce", icon: ShoppingBag, hint: "Vendre en ligne" },
  { value: "Application web", icon: Layout, hint: "Outil ou plateforme sur mesure" },
  { value: "Landing page", icon: Rocket, hint: "Une page pour convertir" },
  { value: "Portfolio", icon: Sparkles, hint: "Mettre vos réalisations en valeur" },
  { value: "Refonte de site", icon: RefreshCw, hint: "Moderniser l’existant" },
  { value: "Je ne sais pas encore", icon: Pencil, hint: "On vous conseille" },
];

const SECTORS = [
  "Commerce",
  "Restauration",
  "Immobilier",
  "Mode",
  "Beauté",
  "Éducation",
  "Santé",
  "Services",
  "Association",
  "Autre",
] as const;

const GOALS = [
  "Présenter mon entreprise",
  "Vendre en ligne",
  "Recevoir des réservations",
  "Générer des prospects",
  "Présenter mes réalisations",
  "Automatiser mon activité",
  "Moderniser mon site",
] as const;

const BUDGETS = [
  "Moins de 50 000 FCFA",
  "50 000 à 150 000 FCFA",
  "150 000 à 300 000 FCFA",
  "300 000 à 500 000 FCFA",
  "Plus de 500 000 FCFA",
  "Je souhaite être conseillé",
] as const;

const TIMELINES = [
  "Dès que possible",
  "Dans deux semaines",
  "Dans un mois",
  "Dans 1 à 3 mois",
  "En réflexion",
] as const;

type FormState = {
  projectType: ProjectType | "";
  sector: string;
  customSector: string;
  goal: (typeof GOALS)[number] | "";
  features: string[];
  budget: (typeof BUDGETS)[number] | "";
  timeline: (typeof TIMELINES)[number] | "";
  name: string;
  whatsapp: string;
  details: string;
  website: string; // honeypot
};

const initial: FormState = {
  projectType: "",
  sector: "",
  customSector: "",
  goal: "",
  features: [],
  budget: "",
  timeline: "",
  name: "",
  whatsapp: "",
  details: "",
  website: "",
};

function unique(items: string[]) {
  return [...new Set(items)];
}

function suggestFeatures(projectType: ProjectType | "", sector: string, goal: string): string[] {
  const base: string[] = [];
  const byType: Record<string, string[]> = {
    "Site vitrine": ["Présentation de l’entreprise", "Page services", "Formulaire de contact", "Bouton WhatsApp", "Section témoignages", "Optimisation mobile"],
    "Boutique e-commerce": ["Catalogue produits", "Panier", "Paiement en ligne", "Gestion des commandes", "Fiches produit", "Suivi des livraisons"],
    "Application web": ["Authentification", "Espace client", "Tableau de bord", "Gestion des rôles", "Notifications", "Export de données"],
    "Landing page": ["Section héros impactante", "Appel à l’action clair", "Formulaire de prospects", "Preuves sociales", "FAQ", "Suivi des conversions"],
    Portfolio: ["Galerie de réalisations", "Pages projet détaillées", "Présentation personnelle / studio", "Formulaire de contact", "Bouton WhatsApp", "Témoignages clients"],
    "Refonte de site": ["Nouvelle direction visuelle", "Restructuration du contenu", "Optimisation mobile", "Amélioration de la vitesse", "Meilleur référencement", "Migration des contenus"],
    "Je ne sais pas encore": ["Présentation de l’activité", "Formulaire de contact", "Bouton WhatsApp", "Optimisation mobile"],
  };
  base.push(...(byType[projectType] || ["Présentation de l’activité", "Formulaire de contact", "Bouton WhatsApp"]));

  const s = sector.toLowerCase();
  if (s.includes("restauration")) base.push("Menu digital", "Réservation en ligne", "Commandes en ligne", "Localisation / horaires");
  if (s.includes("immobilier")) base.push("Catalogue de biens", "Filtres de recherche", "Galerie photos", "Demande de visite");
  if (s.includes("commerce") || s.includes("mode") || s.includes("beauté")) base.push("Catalogue produits", "Mise en avant des offres", "Avis clients");
  if (s.includes("éducation")) base.push("Présentation des programmes", "Inscription en ligne", "FAQ");
  if (s.includes("santé")) base.push("Prise de rendez-vous", "Présentation des services", "Informations pratiques");
  if (s.includes("services")) base.push("Demande de devis", "Présentation des offres", "Prise de rendez-vous");
  if (s.includes("association")) base.push("Présentation de la mission", "Formulaire d’adhésion / don", "Actualités");

  if (goal === "Vendre en ligne") base.push("Catalogue produits", "Paiement en ligne", "Panier");
  if (goal === "Recevoir des réservations") base.push("Réservation en ligne", "Calendrier de disponibilité");
  if (goal === "Générer des prospects") base.push("Formulaire de prospects", "Appel à l’action clair");
  if (goal === "Présenter mes réalisations") base.push("Galerie de réalisations", "Pages projet détaillées");
  if (goal === "Automatiser mon activité") base.push("Tableau de bord", "Notifications", "Espace client");
  if (goal === "Moderniser mon site") base.push("Nouvelle direction visuelle", "Amélioration de la vitesse");

  return unique(base).slice(0, 10);
}

function buildBriefText(state: FormState) {
  const sector = state.sector === "Autre" ? state.customSector || "Autre" : state.sector;
  return [
    "BRIEF PROJET — WEBCOST",
    "",
    `Type de projet : ${state.projectType}`,
    `Secteur d’activité : ${sector}`,
    `Objectif principal : ${state.goal}`,
    `Fonctionnalités souhaitées : ${state.features.join(", ")}`,
    `Budget estimé : ${state.budget}`,
    `Délai souhaité : ${state.timeline}`,
    "",
    `Nom / entreprise : ${state.name}`,
    `WhatsApp : ${state.whatsapp}`,
    `Informations supplémentaires : ${state.details || "—"}`,
  ].join("\n");
}

export function ContactForm({ tone = "light" }: { tone?: Tone }) {
  const dark = tone === "dark";
  const reduce = useReducedMotion();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [showRecap, setShowRecap] = useState(false);
  const [state, setState] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successId, setSuccessId] = useState("");
  const [startedAt] = useState(() => Date.now());

  const sectorValue = state.sector === "Autre" ? state.customSector : state.sector;
  const suggestions = useMemo(
    () => suggestFeatures(state.projectType, sectorValue, state.goal),
    [state.projectType, sectorValue, state.goal],
  );

  const applyContext = (patch: Partial<FormState>) => {
    setState((s) => {
      const next = { ...s, ...patch };
      const nextSector = next.sector === "Autre" ? next.customSector : next.sector;
      const nextSuggestions = suggestFeatures(next.projectType, nextSector, next.goal);
      return { ...next, features: nextSuggestions.slice(0, 5) };
    });
    setServerError("");
  };

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setState((s) => ({ ...s, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
    setServerError("");
  };

  const toggleFeature = (feature: string) => {
    setState((s) => ({
      ...s,
      features: s.features.includes(feature) ? s.features.filter((f) => f !== feature) : [...s.features, feature],
    }));
    setErrors((e) => ({ ...e, features: "" }));
  };

  const addCustomFeature = (value: string) => {
    const v = value.trim();
    if (!v) return;
    setState((s) => ({ ...s, features: unique([...s.features, v]) }));
  };

  const validateStep = (current: number) => {
    const next: Record<string, string> = {};
    if (current === 1) {
      if (!state.projectType) next.projectType = "Choisissez un type de projet.";
      if (!state.sector) next.sector = "Choisissez un secteur d’activité.";
      if (state.sector === "Autre" && state.customSector.trim().length < 2) next.customSector = "Précisez votre secteur.";
    }
    if (current === 2) {
      if (!state.goal) next.goal = "Choisissez un objectif principal.";
      if (state.features.length === 0) next.features = "Sélectionnez au moins une fonctionnalité.";
    }
    if (current === 3) {
      if (!state.budget) next.budget = "Choisissez une tranche budgétaire.";
      if (!state.timeline) next.timeline = "Choisissez un délai.";
      if (state.name.trim().length < 2) next.name = "Indiquez votre nom ou votre entreprise.";
      const digits = state.whatsapp.replace(/\D/g, "");
      if (digits.length < 8 || digits.length > 15) next.whatsapp = "Indiquez un numéro WhatsApp valide.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
    else setShowRecap(true);
  };

  const goBack = () => {
    setServerError("");
    if (showRecap) { setShowRecap(false); return; }
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
  };

  const submit = async () => {
    if (!validateStep(3)) { setShowRecap(false); return; }
    setSubmitting(true);
    setServerError("");
    const sector = state.sector === "Autre" ? state.customSector.trim() : state.sector;
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          projectType: state.projectType,
          sector,
          goal: state.goal,
          features: state.features,
          budget: state.budget,
          timeline: state.timeline,
          name: state.name.trim(),
          whatsapp: state.whatsapp.trim(),
          details: state.details.trim(),
          website: state.website,
          elapsedMs: Date.now() - startedAt,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; id?: string; error?: string } | null;
      if (!res.ok || !data?.ok) {
        setServerError(data?.error || "L’envoi a échoué. Réessayez ou contactez-nous directement.");
        return;
      }
      setSuccessId(data.id || "ok");
    } catch {
      setServerError("Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.");
    } finally {
      setSubmitting(false);
    }
  };

  const cardBase = dark
    ? "border border-white/12 bg-transparent hover:border-white/35"
    : "border border-line bg-paper hover:border-ink/35";
  const cardActive = dark
    ? "border-electric bg-electric/10 text-white"
    : "border-electric bg-electric/[0.06] text-ink";
  const muted = dark ? "text-white/55" : "text-muted";
  const label = dark
    ? "text-[11px] font-semibold tracking-[0.14em] uppercase text-white/55"
    : "text-[11px] font-semibold tracking-[0.14em] uppercase text-muted";
  const input = dark
    ? "w-full border border-white/15 bg-transparent px-4 py-3.5 text-sm text-paper placeholder:text-white/25 focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric/40"
    : "w-full border border-line bg-paper px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric/30";
  const errorText = dark ? "mt-2 text-xs text-[#9db3ff]" : "mt-2 text-xs text-electric";

  const progress = showRecap ? 100 : step === 1 ? 33 : step === 2 ? 66 : 90;

  if (successId) {
    const brief = buildBriefText(state);
    return (
      <div className={`border p-6 sm:p-8 ${dark ? "border-white/12 bg-white/[0.02]" : "border-line bg-white"}`}>
        <div className={`inline-flex h-12 w-12 items-center justify-center ${dark ? "bg-electric text-white" : "bg-electric text-white"}`}>
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className={`mt-6 text-[1.8rem] font-medium tracking-[-0.03em] ${dark ? "text-paper" : "text-ink"}`}>
          Demande bien reçue.
        </h3>
        <p className={`mt-4 max-w-lg text-[15px] leading-[1.8] ${muted}`}>
          Votre brief a été enregistré. L’équipe WebCost revient vers vous sur WhatsApp avec une première lecture de votre projet.
        </p>
        <div className={`mt-8 border p-5 ${dark ? "border-white/10 bg-black/10" : "border-line bg-paper"}`}>
          <p className={label}>Récapitulatif envoyé</p>
          <pre className={`mt-4 whitespace-pre-wrap font-sans text-sm leading-[1.8] ${dark ? "text-white/75" : "text-ink/80"}`}>{brief}</pre>
        </div>
        <button
          type="button"
          onClick={() => { setState(initial); setStep(1); setShowRecap(false); setSuccessId(""); setServerError(""); }}
          className={`mt-6 inline-flex items-center gap-2 text-sm font-medium underline decoration-line underline-offset-4 ${dark ? "text-white/75 hover:text-white" : "text-muted hover:text-ink"}`}
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Progression */}
      <div className="mb-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className={label}>
              {showRecap ? "Récapitulatif" : `Étape ${step} sur 3`}
            </p>
            <p className={`mt-2 text-sm ${muted}`}>
              {showRecap ? "Vérifiez votre brief avant l’envoi." : step === 1 ? "Votre projet" : step === 2 ? "Vos besoins" : "Budget et contact"}
            </p>
          </div>
          <p className={`text-sm font-medium ${dark ? "text-white/70" : "text-ink"}`}>{progress}%</p>
        </div>
        <div className={`mt-4 h-px w-full ${dark ? "bg-white/12" : "bg-line"}`} aria-hidden="true">
          <motion.div
            className="h-full bg-electric"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <div className="mt-4 flex gap-3">
          {["Projet", "Besoins", "Contact"].map((name, i) => {
            const n = (i + 1) as 1 | 2 | 3;
            const done = showRecap || step > n;
            const active = !showRecap && step === n;
            return (
              <button
                key={name}
                type="button"
                onClick={() => { if (n < step || showRecap) { setShowRecap(false); setStep(n); } }}
                className={`text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                  active ? (dark ? "text-white" : "text-ink") : done ? "text-electric" : (dark ? "text-white/30" : "text-muted/60")
                }`}
                aria-current={active ? "step" : undefined}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {!showRecap && step === 1 && (
          <motion.div key="step1" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }} transition={{ duration: 0.28 }}>
            <p className={label}>Type de projet</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PROJECT_TYPES.map(({ value, icon: Icon, hint }) => {
                const active = state.projectType === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      applyContext({ projectType: value });
                      setErrors((e) => ({ ...e, projectType: "" }));
                    }}
                    className={`flex items-start gap-4 p-4 text-left transition-all duration-200 ${active ? cardActive : cardBase}`}
                    aria-pressed={active}
                  >
                    <span className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center border ${active ? "border-electric/40 text-electric" : dark ? "border-white/12 text-white/60" : "border-line text-muted"}`}>
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className={`block text-sm font-medium ${dark ? "text-paper" : "text-ink"}`}>{value}</span>
                      <span className={`mt-1 block text-xs ${muted}`}>{hint}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.projectType && <p className={errorText}>{errors.projectType}</p>}

            <div className="mt-8">
              <p className={label}>Secteur d’activité</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SECTORS.map((sector) => {
                  const active = state.sector === sector;
                  return (
                    <button
                      key={sector}
                      type="button"
                      onClick={() => {
                        applyContext({ sector, customSector: sector === "Autre" ? state.customSector : "" });
                        setErrors((e) => ({ ...e, sector: "", customSector: "" }));
                      }}
                      className={`px-4 py-2.5 text-[13px] transition-all duration-200 ${active ? (dark ? "bg-electric text-white" : "bg-ink text-paper") : dark ? "border border-white/15 text-white/70 hover:border-white/40" : "border border-line text-muted hover:border-ink hover:text-ink"}`}
                      aria-pressed={active}
                    >
                      {sector}
                    </button>
                  );
                })}
              </div>
              {state.sector === "Autre" && (
                <div className="mt-4">
                  <label htmlFor="customSector" className={label}>Précisez votre secteur</label>
                  <input id="customSector" value={state.customSector} onChange={(e) => set("customSector", e.target.value)} className={`mt-2.5 ${input}`} placeholder="Ex. logistique, événementiel…" />
                  {errors.customSector && <p className={errorText}>{errors.customSector}</p>}
                </div>
              )}
              {errors.sector && <p className={errorText}>{errors.sector}</p>}
            </div>
          </motion.div>
        )}

        {!showRecap && step === 2 && (
          <motion.div key="step2" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }} transition={{ duration: 0.28 }}>
            <p className={label}>Objectif principal</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {GOALS.map((goal) => {
                const active = state.goal === goal;
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => {
                      applyContext({ goal });
                      setErrors((e) => ({ ...e, goal: "" }));
                    }}
                    className={`px-4 py-4 text-left text-[14px] transition-all duration-200 ${active ? cardActive : cardBase}`}
                    aria-pressed={active}
                  >
                    <span className="flex items-center justify-between gap-4">
                      <span className={dark ? "text-paper" : "text-ink"}>{goal}</span>
                      {active && <Check className="h-4 w-4 shrink-0 text-electric" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.goal && <p className={errorText}>{errors.goal}</p>}

            <div className="mt-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className={label}>Fonctionnalités suggérées</p>
                  <p className={`mt-2 text-sm ${muted}`}>Sélectionnez ce qui vous parle. Vous pouvez ajouter les vôtres.</p>
                </div>
                <p className={`text-xs ${muted}`}>{state.features.length} sélectionnée{state.features.length > 1 ? "s" : ""}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {suggestions.map((feature) => {
                  const active = state.features.includes(feature);
                  return (
                    <button
                      key={feature}
                      type="button"
                      onClick={() => toggleFeature(feature)}
                      className={`px-4 py-2.5 text-[13px] transition-all duration-200 ${active ? (dark ? "bg-electric text-white" : "bg-ink text-paper") : dark ? "border border-white/15 text-white/70 hover:border-white/40" : "border border-line text-muted hover:border-ink hover:text-ink"}`}
                      aria-pressed={active}
                    >
                      {active ? <span className="mr-2 inline-block">✓</span> : <span className="mr-2 inline-block text-electric">+</span>}
                      {feature}
                    </button>
                  );
                })}
              </div>
              {state.features.filter((f) => !suggestions.includes(f)).length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {state.features.filter((f) => !suggestions.includes(f)).map((feature) => (
                    <button key={feature} type="button" onClick={() => toggleFeature(feature)} className={`px-4 py-2.5 text-[13px] ${dark ? "bg-white/10 text-white" : "bg-ink/5 text-ink"}`} aria-pressed="true">
                      ✓ {feature}
                    </button>
                  ))}
                </div>
              )}
              <CustomFeatureInput dark={dark} onAdd={addCustomFeature} />
              {errors.features && <p className={errorText}>{errors.features}</p>}
            </div>
          </motion.div>
        )}

        {!showRecap && step === 3 && (
          <motion.div key="step3" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }} transition={{ duration: 0.28 }}>
            <p className={label}>Budget estimé</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {BUDGETS.map((budget) => {
                const active = state.budget === budget;
                return (
                  <button key={budget} type="button" onClick={() => set("budget", budget)} className={`px-4 py-4 text-left text-[14px] transition-all duration-200 ${active ? cardActive : cardBase}`} aria-pressed={active}>
                    <span className={dark ? "text-paper" : "text-ink"}>{budget}</span>
                  </button>
                );
              })}
            </div>
            {errors.budget && <p className={errorText}>{errors.budget}</p>}

            <div className="mt-8">
              <p className={label}>Délai souhaité</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {TIMELINES.map((t) => {
                  const active = state.timeline === t;
                  return (
                    <button key={t} type="button" onClick={() => set("timeline", t)} className={`px-4 py-2.5 text-[13px] transition-all duration-200 ${active ? (dark ? "bg-electric text-white" : "bg-ink text-paper") : dark ? "border border-white/15 text-white/70 hover:border-white/40" : "border border-line text-muted hover:border-ink hover:text-ink"}`} aria-pressed={active}>
                      {t}
                    </button>
                  );
                })}
              </div>
              {errors.timeline && <p className={errorText}>{errors.timeline}</p>}
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="brief-name" className={label}>Nom ou entreprise <span className="text-electric">*</span></label>
                <input id="brief-name" value={state.name} onChange={(e) => set("name", e.target.value)} className={`mt-2.5 ${input}`} autoComplete="name" placeholder="Votre nom" />
                {errors.name && <p className={errorText}>{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="brief-whatsapp" className={label}>Numéro WhatsApp <span className="text-electric">*</span></label>
                <input id="brief-whatsapp" value={state.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} className={`mt-2.5 ${input}`} autoComplete="tel" placeholder="+225 01 70 09 11 30" inputMode="tel" />
                {errors.whatsapp && <p className={errorText}>{errors.whatsapp}</p>}
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="brief-details" className={label}>Informations supplémentaires (facultatif)</label>
              <textarea id="brief-details" value={state.details} onChange={(e) => set("details", e.target.value)} rows={4} className={`mt-2.5 resize-y ${input}`} placeholder="Contexte, références, contraintes particulières…" />
            </div>

            {/* Honeypot anti-spam */}
            <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="website">Site web</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" value={state.website} onChange={(e) => set("website", e.target.value)} />
            </div>
          </motion.div>
        )}

        {showRecap && (
          <motion.div key="recap" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }} transition={{ duration: 0.28 }}>
            <div className={`border p-6 sm:p-8 ${dark ? "border-white/12 bg-white/[0.02]" : "border-line bg-white"}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className={label}>Récapitulatif de votre brief</p>
                  <h3 className={`mt-3 text-[1.5rem] font-medium tracking-[-0.03em] ${dark ? "text-paper" : "text-ink"}`}>Prêt à envoyer ?</h3>
                </div>
                <button type="button" onClick={() => { setShowRecap(false); setStep(1); }} className={`text-sm underline underline-offset-4 ${dark ? "text-white/60 hover:text-white" : "text-muted hover:text-ink"}`}>Modifier</button>
              </div>

              <dl className="mt-8 divide-y divide-line/60">
                {[
                  ["Type de projet", state.projectType],
                  ["Secteur", state.sector === "Autre" ? state.customSector : state.sector],
                  ["Objectif", state.goal],
                  ["Fonctionnalités", state.features.join(", ")],
                  ["Budget", state.budget],
                  ["Délai", state.timeline],
                  ["Nom / entreprise", state.name],
                  ["WhatsApp", state.whatsapp],
                  ["Détails", state.details || "—"],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-2 py-4 sm:grid-cols-3 sm:gap-6">
                    <dt className={`text-[12px] font-semibold tracking-[0.08em] uppercase ${muted}`}>{k}</dt>
                    <dd className={`text-sm leading-[1.75] sm:col-span-2 ${dark ? "text-white/85" : "text-ink"}`}>{v}</dd>
                  </div>
                ))}
              </dl>

              <div className={`mt-6 border p-5 ${dark ? "border-white/10" : "border-line bg-paper"}`}>
                <p className={label}>Brief généré automatiquement</p>
                <pre className={`mt-4 whitespace-pre-wrap font-sans text-[13px] leading-[1.8] ${muted}`}>{buildBriefText(state)}</pre>
              </div>
            </div>

            {serverError && (
              <p className={`mt-4 border px-4 py-3 text-sm ${dark ? "border-[#ff8a8a]/30 text-[#ffb3b3]" : "border-red-200 text-red-700"}`} role="alert">
                {serverError}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        {(step > 1 || showRecap) && (
          <button
            type="button"
            onClick={goBack}
            className={`inline-flex items-center gap-2 px-5 py-3.5 text-[13px] font-medium transition-colors ${dark ? "border border-white/20 text-white hover:border-white" : "border border-line text-ink hover:border-ink"}`}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Retour
          </button>
        )}

        {!showRecap ? (
          <button
            type="button"
            onClick={goNext}
            className={`group inline-flex items-center gap-3 px-7 py-3.5 text-[13px] font-medium transition-colors duration-300 ${dark ? "bg-electric text-white hover:bg-white hover:text-ink" : "bg-ink text-paper hover:bg-electric"}`}
          >
            {step === 3 ? "Voir le récapitulatif" : "Continuer"}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={submitting}
            className={`group inline-flex items-center gap-3 px-7 py-3.5 text-[13px] font-medium transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${dark ? "bg-electric text-white hover:bg-white hover:text-ink" : "bg-ink text-paper hover:bg-electric"}`}
          >
            {submitting ? "Envoi en cours…" : "Envoyer ma demande"}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <p className={`mt-5 text-xs leading-relaxed ${dark ? "text-white/35" : "text-muted"}`}>
        Vos informations sont envoyées de manière sécurisée à WebCost. Aucun envoi n’est confirmé sans validation du serveur.
      </p>
    </div>
  );
}

function CustomFeatureInput({ dark, onAdd }: { dark: boolean; onAdd: (v: string) => void }) {
  const [value, setValue] = useState("");
  return (
    <div className="mt-4 flex gap-2">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onAdd(value); setValue(""); } }}
        placeholder="Ajouter une fonctionnalité…"
        className={`min-w-0 flex-1 border px-4 py-3 text-sm ${dark ? "border-white/15 bg-transparent text-paper placeholder:text-white/25 focus:border-electric focus:outline-none" : "border-line bg-paper text-ink placeholder:text-muted/60 focus:border-electric focus:outline-none"}`}
      />
      <button
        type="button"
        onClick={() => { onAdd(value); setValue(""); }}
        className={`px-4 py-3 text-[13px] font-medium ${dark ? "border border-white/20 text-white hover:bg-white hover:text-ink" : "border border-line text-ink hover:bg-ink hover:text-paper"}`}
      >
        Ajouter
      </button>
    </div>
  );
}
