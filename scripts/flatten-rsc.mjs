#!/usr/bin/env node
/**
 * Aplatie les payloads RSC de préchargement après un export statique.
 *
 * Bug Windows de Next.js (vercel/next.js#85374, correctif PR #99058 non
 * mergeé en 16.5.x) : avec `output: "export"`, `path.relative()` renvoie des
 * chemins séparés par des anti-slashes sur Windows, que
 * `convertSegmentPathToStaticExportFilename()` ne convertit pas en points.
 * Résultat, le build écrit des sous-dossiers :
 *
 *   attendu (routeur client) : out/realisations/__next.realisations.__PAGE__.txt
 *   écrit sur Windows        : out/realisations/__next.realisations/__PAGE__.txt
 *
 * → chaque prefetch de navigation renvoie 404 (la navigation bascule alors
 *   sur un rechargement complet de la page).
 *
 * Ce script transforme les chemins imbriqués en fichiers plats à points,
 * exactement ce que le routeur client demande. Sur Linux/macOS les fichiers
 * sont déjà plats : le script ne fait rien.
 *
 * Lancé automatiquement par `npm run build`.
 */
import { existsSync, mkdirSync, readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

const OUT = join(process.cwd(), "out");

if (!existsSync(OUT)) {
  console.error("[flatten-rsc] dossier out/ introuvable : lancez d'abord `next build`.");
  process.exit(1);
}

/** Collecte récursivement tous les chemins (fichiers + dossiers) de out/. */
function collect(dir, files, dirs) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      dirs.push(full);
      collect(full, files, dirs);
    } else {
      files.push(full);
    }
  }
  return { files, dirs };
}

const { files, dirs } = collect(OUT, [], []);

// 1. Aplatir : out/<base>/__next.a/b/c.txt  ->  out/<base>/__next.a.b.c.txt
let moved = 0;
for (const full of files) {
  const parts = relative(OUT, full).split(sep);
  const idx = parts.findIndex((part) => part.startsWith("__next"));
  // Pas dans un dossier __next.*, ou déjà à la racine du dossier route : rien à faire.
  if (idx < 0 || idx >= parts.length - 1) continue;

  const flatName = parts.slice(idx).join(".");
  if (!flatName.endsWith(".txt")) continue;

  const target = join(OUT, ...parts.slice(0, idx), flatName);
  if (target === full) continue;

  if (existsSync(target)) {
    rmSync(full, { force: true }); // doublon : on garde la cible existante
  } else {
    mkdirSync(dirname(target), { recursive: true });
    renameSync(full, target);
    moved++;
  }
}

// 2. Supprimer les dossiers vides laissés derrière (les plus profonds d'abord).
let removedAny = true;
while (removedAny) {
  removedAny = false;
  const sorted = [...dirs].sort((a, b) => b.length - a.length);
  for (const dir of sorted) {
    if (!existsSync(dir)) continue;
    if (readdirSync(dir).length === 0) {
      rmSync(dir, { recursive: true, force: true });
      removedAny = true;
    }
  }
}

if (moved > 0) {
  console.log(`[flatten-rsc] ${moved} payload(s) RSC aplati(s) (correctif Windows, bug next#85374).`);
} else {
  console.log("[flatten-rsc] rien à corriger (build POSIX ou déjà à plat).");
}
