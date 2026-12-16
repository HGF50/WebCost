# WebCost — Digital Studio

Site officiel de **WebCost**, studio digital spécialisé dans la création de sites web
et le développement de solutions numériques.

> Slogan : « Nous donnons vie à vos idées sur le web. »

## Stack

| Technologie   | Usage                                   |
| ------------- | --------------------------------------- |
| Next.js 16    | App Router, rendu statique, SEO         |
| TypeScript    | Typage strict                           |
| Tailwind CSS  | Design tokens et utilitaires (v4)       |
| Framer Motion | Animations discrètes et transitions     |
| Lucide Icons  | Icônes vectorielles                     |

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production -> dossier out/
npm run start    # serveur de production
npm run lint     # ESLint
```

## Déploiement (Cloudflare)

Le site est un **export statique** (`output: "export"` dans `next.config.ts`) :
`npm run build` génère le dossier `out/`, servi directement par le CDN
Cloudflare — plan gratuit, aucune logique serveur, ~0 ms de CPU par requête
(une page Next.js servie par un Worker coûterait ~40 ms, au-dessus de la
limite gratuite de 10 ms).

```bash
npm run build      # génère out/
npm run preview    # sert out/ en local : http://localhost:8787
npm run deploy     # déploie sur Cloudflare (1re fois : wrangler login)
```

- `wrangler.jsonc` : Worker « assets only » nommé `webcost` →
  `webcost.<votre-sous-domaine>.workers.dev`, avec `out/404.html` servis en
  statut 404 réel ;
- `public/_headers` : en-têtes de sécurité + cache long des fichiers
  `/_next/static/*` (appliqués à toutes les réponses, HTML compris) ;
- **après le premier déploiement** : mettez `url` dans `src/config/site.ts`
  avec l'adresse réelle (sitemap, canonical, Open Graph), puis relancez
  `npm run build && npm run deploy` ;
- **domaine personnalisé** : dashboard Cloudflare → Workers → `webcost` →
  *Domains & Routes* (les nameservers du domaine doivent pointer vers
  Cloudflare).

> `cacheComponents` et `partialPrefetching` sont désactivés : incompatibles
> avec `output: "export"` — sans impact, toutes les pages étant pré-rendues à
> la construction.

## Structure

```
src/
├── app/                    # Routes (App Router)
│   ├── page.tsx            # Accueil
│   ├── realisations/page.tsx
│   ├── realisations/[slug]/page.tsx   # Détail + maquette d'un projet
│   ├── services/page.tsx
│   ├── a-propos/page.tsx
│   ├── contact/page.tsx
│   ├── layout.tsx          # Polices, métadonnées, en-tête, pied de page
│   ├── not-found.tsx       # 404
│   ├── sitemap.ts / robots.ts
│   └── globals.css         # Tokens de couleur, typographie, utilitaires
├── components/
│   ├── layout/             # Header (navigation), Footer
│   ├── ui/                 # ButtonLink, Reveal, SectionHeader, PageHeader, CtaBand
│   ├── home/               # Hero + sections de la page d'accueil
│   ├── work/               # ProjectCard, ProjectGallery (filtrable),
│   │                       # MockupFrame + mockups/ (maquettes HTML/CSS)
│   └── contact/            # ContactForm
├── config/site.ts          # ★ Coordonnées configurables
└── lib/data.ts             # ★ Projets, services, valeurs, approche
```

`★` = les deux fichiers à modifier en priorité.

## Configuration

### Coordonnées (`src/config/site.ts`)

- `email` : adresse e-mail de contact (utilisée par le formulaire, le pied de page
  et la page contact).
- `whatsappNumber` : numéro au format international sans `+` ni espaces.
- `whatsappDisplay` : numéro affiché à l'écran.
- `url` : domaine utilisé pour les métadonnées Open Graph, le sitemap et le robots.

### Contenus (`src/lib/data.ts`)

- `projects` : les projets de la galerie (5 catégories : sites vitrines,
  e-commerce, restaurants, applications web, sites institutionnels).
- `services`, `values`, `approach` : contenus des pages Services et À propos.

## Projets de démonstration

Tous les projets de la galerie sont des **concepts fictifs**, clairement signalés
dans l'interface (page Réalisations, page À propos, pied de page). Aucun
témoignage client ni chiffre commercial n'est inventé.

## Maquettes des projets

Chaque réalisation affiche une **maquette de site rendue en HTML/CSS** (composants
React de `src/components/work/mockups/`), mise à l'échelle du conteneur par
`src/components/work/MockupFrame.tsx` — aucune image externe, tout est local et
net sur tous les écrans.

1. créez un composant dans `src/components/work/mockups/` (format fixe
   1440 × 1080 px) ;
2. référencez-le dans `src/components/work/mockups/index.tsx` (clé `cover` +
   adresse affichée dans la barre du navigateur) ;
3. ajoutez le projet correspondant dans `src/lib/data.ts`.

Les projets de la galerie sont des **concepts fictifs**, signalés comme tels sur
les cartes, la page détail et le pied de page.

## Accessibilité et SEO

- lien d'évitement (`Aller au contenu`), repères ARIA, `aria-current` sur la
  navigation, `aria-live` pour les filtres et le formulaire ;
- contrastes conformes WCAG AA sur la palette noir / blanc / bleu électrique ;
- `prefers-reduced-motion` respecté (animations Framer Motion désactivées) ;
- métadonnées par page, Open Graph, `sitemap.xml`, `robots.txt`, icône de site.

## Formulaire de contact

Sans backend : la soumission compose un e-mail pré-rempli (`mailto:`) dans la
messagerie du visiteur, avec validation côté client. Pour brancher un vrai
service (Resend, Formspree, route Route Handler), remplacez la fonction
`onSubmit` de `src/components/contact/ContactForm.tsx`.
