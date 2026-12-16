export interface Env {
  ASSETS: Fetcher;
  DB?: D1Database;
  ADMIN_WEBHOOK_URL?: string;
  ADMIN_EMAIL?: string;
  RESEND_API_KEY?: string;
}

type BriefPayload = {
  projectType: string;
  sector: string;
  goal: string;
  features: string[];
  budget: string;
  timeline: string;
  name: string;
  whatsapp: string;
  details: string;
  /** honeypot */
  website?: string;
  /** temps de remplissage (ms) côté client */
  elapsedMs?: number;
};

const PROJECT_TYPES = new Set([
  "Site vitrine",
  "Boutique e-commerce",
  "Application web",
  "Landing page",
  "Portfolio",
  "Refonte de site",
  "Je ne sais pas encore",
]);

const BUDGETS = new Set([
  "Moins de 50 000 FCFA",
  "50 000 à 150 000 FCFA",
  "150 000 à 300 000 FCFA",
  "300 000 à 500 000 FCFA",
  "Plus de 500 000 FCFA",
  "Je souhaite être conseillé",
]);

const TIMELINES = new Set([
  "Dès que possible",
  "Dans deux semaines",
  "Dans un mois",
  "Dans 1 à 3 mois",
  "En réflexion",
]);

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function clean(value: unknown, max: number) {
  return String(value ?? "")
    .trim()
    .slice(0, max);
}

function isValidWhatsapp(value: string) {
  // accepte formats internationaux avec espaces/+/-/parenthèses, 8-15 chiffres
  const digits = value.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

function normalizePayload(raw: unknown): { data?: BriefPayload; error?: string } {
  if (!raw || typeof raw !== "object") return { error: "Données invalides." };
  const body = raw as Record<string, unknown>;

  // honeypot : si rempli, on fait semblant d'accepter côté bot mais on ne stocke pas
  const website = clean(body.website, 200);
  const elapsedMs = Number(body.elapsedMs || 0);

  const projectType = clean(body.projectType, 60);
  const sector = clean(body.sector, 60);
  const goal = clean(body.goal, 120);
  const budget = clean(body.budget, 60);
  const timeline = clean(body.timeline, 60);
  const name = clean(body.name, 120);
  const whatsapp = clean(body.whatsapp, 40);
  const details = clean(body.details, 2000);

  const features = Array.isArray(body.features)
    ? body.features.map((f) => clean(f, 80)).filter(Boolean).slice(0, 20)
    : [];

  if (website) return { error: "SPAM" };
  if (elapsedMs > 0 && elapsedMs < 2500) return { error: "SPAM" };

  if (!PROJECT_TYPES.has(projectType)) return { error: "Type de projet invalide." };
  if (sector.length < 2) return { error: "Le secteur d’activité est requis." };
  if (goal.length < 2) return { error: "L’objectif principal est requis." };
  if (features.length === 0) return { error: "Sélectionnez au moins une fonctionnalité." };
  if (!BUDGETS.has(budget)) return { error: "Budget invalide." };
  if (!TIMELINES.has(timeline)) return { error: "Délai invalide." };
  if (name.length < 2) return { error: "Le nom ou l’entreprise est requis." };
  if (!isValidWhatsapp(whatsapp)) return { error: "Le numéro WhatsApp est invalide." };

  return {
    data: { projectType, sector, goal, features, budget, timeline, name, whatsapp, details, elapsedMs },
  };
}

function buildSummary(data: BriefPayload, id: string, createdAt: string) {
  return [
    `Nouveau brief WebCost (#${id})`,
    `Date : ${createdAt}`,
    "",
    `Type de projet : ${data.projectType}`,
    `Secteur : ${data.sector}`,
    `Objectif : ${data.goal}`,
    `Fonctionnalités : ${data.features.join(", ")}`,
    `Budget : ${data.budget}`,
    `Délai : ${data.timeline}`,
    "",
    `Nom / entreprise : ${data.name}`,
    `WhatsApp : ${data.whatsapp}`,
    `Détails : ${data.details || "(non précisé)"}`,
  ].join("\n");
}

async function notifyAdmin(env: Env, data: BriefPayload, id: string, createdAt: string): Promise<boolean> {
  const summary = buildSummary(data, id, createdAt);
  let ok = false;

  // Webhook générique (Slack/Discord/ntfy/Make/Zapier/etc.)
  if (env.ADMIN_WEBHOOK_URL) {
    const url = env.ADMIN_WEBHOOK_URL;
    const isNtfy = url.includes("ntfy.sh") || url.includes("ntfy.");
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": isNtfy ? "text/plain; charset=utf-8" : "application/json",
        ...(isNtfy
          ? {
              Title: `Nouveau brief — ${data.name}`.slice(0, 120),
              Priority: "high",
              Tags: "briefcase,webcost",
            }
          : {}),
      },
      body: isNtfy
        ? summary
        : JSON.stringify({
            text: summary,
            content: summary, // Discord
            title: `Nouveau brief WebCost — ${data.name}`,
            message: summary,
            brief: { id, createdAt, ...data },
          }),
    });
    if (res.ok) ok = true;
    else console.error("Webhook notification failed", res.status);
  }

  // Email admin optionnel via Resend
  if (env.RESEND_API_KEY && env.ADMIN_EMAIL) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.RESEND_API_KEY}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: "WebCost <onboarding@resend.dev>",
        to: [env.ADMIN_EMAIL],
        subject: `Nouveau brief WebCost — ${data.name} (${data.projectType})`,
        text: summary,
      }),
    });
    if (res.ok) ok = true;
    else console.error("Resend notification failed", res.status);
  }

  return ok;
}

async function handleBrief(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") {
    return json({ ok: false, error: "Méthode non autorisée." }, 405);
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, error: "Format de requête invalide." }, 400);
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, error: "JSON invalide." }, 400);
  }

  const { data, error } = normalizePayload(raw);
  if (error === "SPAM") {
    // Réponse neutre pour les bots
    return json({ ok: true, id: "ignored" });
  }
  if (error || !data) {
    return json({ ok: false, error: error || "Données invalides." }, 400);
  }

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const ip = request.headers.get("cf-connecting-ip") || "";
  const userAgent = (request.headers.get("user-agent") || "").slice(0, 300);

  let stored = false;
  if (env.DB) {
    try {
      await env.DB.prepare(
        `INSERT INTO briefs (id, created_at, project_type, sector, goal, features, budget, timeline, name, whatsapp, details, ip, user_agent)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
        .bind(
          id,
          createdAt,
          data.projectType,
          data.sector,
          data.goal,
          JSON.stringify(data.features),
          data.budget,
          data.timeline,
          data.name,
          data.whatsapp,
          data.details,
          ip,
          userAgent,
        )
        .run();
      stored = true;
    } catch (err) {
      console.error("D1 insert failed", err);
      return json(
        { ok: false, error: "L’enregistrement a échoué. Réessayez ou contactez-nous directement." },
        500,
      );
    }
  }

  // Notification admin (webhook / email)
  let notified = false;
  try {
    if (env.ADMIN_WEBHOOK_URL || (env.RESEND_API_KEY && env.ADMIN_EMAIL)) {
      notified = await notifyAdmin(env, data, id, createdAt);
    }
  } catch (err) {
    console.error("Admin notification failed", err);
  }

  // Confirmation serveur réelle uniquement si la demande a été enregistrée ou notifiée.
  if (!stored && !notified) {
    return json(
      {
        ok: false,
        error:
          "Le service de réception n'est pas encore configuré. Contactez WebCost directement sur WhatsApp en attendant.",
      },
      503,
    );
  }

  return json({ ok: true, id, createdAt, stored, notified });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/brief") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "access-control-allow-methods": "POST, OPTIONS",
            "access-control-allow-headers": "content-type",
            "access-control-max-age": "86400",
          },
        });
      }
      return handleBrief(request, env);
    }

    // Fallback : assets statiques
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
