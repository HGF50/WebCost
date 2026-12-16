import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Export statique : le site est intégralement pré-rendu à la construction
     et servi par le CDN Cloudflare (plan gratuit, sans rendu serveur).
     `cacheComponents` et `partialPrefetching` sont incompatibles avec
     `output: "export"` (cf. docs Next.js, guide Static Exports). */
  output: "export",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
