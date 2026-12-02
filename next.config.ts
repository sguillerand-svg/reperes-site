import type { NextConfig } from "next";

// Déploiement GitHub Pages : site statique servi sous /reperes-site.
// En local et sur Vercel (PAGES_DEPLOY non défini), pas de basePath.
const isPages = process.env.PAGES_DEPLOY === "true";

const nextConfig: NextConfig = {
  output: "export", // export statique (compatible GitHub Pages et Vercel)
  images: { unoptimized: true }, // pas d'optimiseur d'images sur hébergement statique
  trailingSlash: true, // chaque route -> dossier/index.html
  basePath: isPages ? "/reperes-site" : undefined,
  env: { NEXT_PUBLIC_BASE_PATH: isPages ? "/reperes-site" : "" },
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
