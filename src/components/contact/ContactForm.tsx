"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import { services } from "@/lib/data";

type Status = "idle" | "error" | "ready";
type Tone = "light" | "dark";

const fields = [
  { id: "name", label: "Nom et prénom", type: "text", required: true, autoComplete: "name" },
  { id: "email", label: "Adresse e-mail", type: "email", required: true, autoComplete: "email" },
  { id: "company", label: "Société (facultatif)", type: "text", required: false, autoComplete: "organization" },
] as const;

const initial = { name: "", email: "", company: "", subject: services[0].title, message: "" };

export function ContactForm({ tone = "light" }: { tone?: Tone }) {
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const dark = tone === "dark";

  const update = (key: keyof typeof initial, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
    setStatus("idle");
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};
    if (values.name.trim().length < 2) nextErrors.name = "Indiquez votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      nextErrors.email = "Indiquez une adresse e-mail valide.";
    if (values.message.trim().length < 12)
      nextErrors.message = "Décrivez votre projet en quelques mots (12 caractères minimum).";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      return;
    }

    const body = [
      `Nom : ${values.name}`,
      `E-mail : ${values.email}`,
      values.company ? `Société : ${values.company}` : null,
      `Type de projet : ${values.subject}`,
      "",
      values.message,
    ]
      .filter(Boolean)
      .join("\n");

    const href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      `[${values.subject}] Contact — ${values.name}`,
    )}&body=${encodeURIComponent(body)}`;

    setStatus("ready");
    window.location.href = href;
  };

  const labelClass = dark
    ? "text-[11px] font-semibold tracking-[0.14em] uppercase text-white/55"
    : "text-[11px] font-semibold tracking-[0.14em] uppercase text-muted";
  const inputClass = dark
    ? "w-full border border-white/15 bg-transparent px-4 py-3.5 text-sm text-paper transition-colors placeholder:text-white/25 focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric/40"
    : "w-full border border-line bg-paper px-4 py-3.5 text-sm text-ink transition-colors placeholder:text-muted/60 focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric/30";
  const errorClass = dark ? "mt-2 text-xs text-[#8ea8ff]" : "mt-2 text-xs text-electric";

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.id} className={field.id === "company" ? "sm:col-span-2" : ""}>
            <label htmlFor={field.id} className={labelClass}>
              {field.label}
              {field.required ? <span className={dark ? "text-electric" : "text-electric"}> *</span> : null}
            </label>
            <input
              id={field.id}
              name={field.id}
              type={field.type}
              required={field.required}
              autoComplete={field.autoComplete}
              value={values[field.id]}
              onChange={(e) => update(field.id, e.target.value)}
              aria-invalid={Boolean(errors[field.id])}
              aria-describedby={errors[field.id] ? `${field.id}-error` : undefined}
              className={`mt-2.5 ${inputClass}`}
            />
            {errors[field.id] ? (
              <p id={`${field.id}-error`} className={errorClass}>
                {errors[field.id]}
              </p>
            ) : null}
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>
          Type de projet
        </label>
        <div className="relative mt-2.5">
          <select
            id="subject"
            name="subject"
            value={values.subject}
            onChange={(e) => update("subject", e.target.value)}
            className={`${inputClass} appearance-none pr-10`}
          >
            {services.map((service) => (
              <option key={service.id} value={service.title} className="text-ink">
                {service.title}
              </option>
            ))}
            <option value="Autre demande" className="text-ink">Autre demande</option>
          </select>
          <span aria-hidden="true" className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs ${dark ? "text-white/45" : "text-muted"}`}>
            ▼
          </span>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Votre projet <span className="text-electric">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="Contexte, objectifs, échéance…"
          className={`mt-2.5 resize-y ${inputClass}`}
        />
        {errors.message ? (
          <p id="message-error" className={errorClass}>
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          className={`group inline-flex items-center gap-3 px-7 py-3.5 text-[13px] font-medium transition-all duration-300 ${
            dark
              ? "bg-electric text-white hover:bg-white hover:text-ink"
              : "bg-ink text-paper hover:bg-electric"
          }`}
        >
          Envoyer le message
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-6 py-3.5 text-[13px] font-medium transition-colors duration-300 ${
            dark
              ? "border border-white/20 text-white hover:border-white hover:bg-white hover:text-ink"
              : "border border-line text-ink hover:border-ink hover:bg-ink hover:text-paper"
          }`}
        >
          Écrire sur WhatsApp
        </a>
      </div>

      <p aria-live="polite" className={`min-h-5 text-sm ${dark ? "text-white/55" : "text-muted"}`}>
        {status === "error" && "Certains champs sont à corriger avant l’envoi."}
        {status === "ready" && (
          <span className={`inline-flex items-center gap-2 ${dark ? "text-white" : "text-electric"}`}>
            <Check aria-hidden="true" className="h-4 w-4" />
            Votre messagerie s’ouvre avec le message pré-rempli.
          </span>
        )}
      </p>

      <p className={`text-xs leading-relaxed ${dark ? "text-white/35" : "text-muted"}`}>
        Ce formulaire prépare un e-mail destiné à {siteConfig.email}. Aucune donnée n’est stockée sur ce site.
      </p>
    </form>
  );
}
