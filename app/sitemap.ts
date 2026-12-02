import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { ALL_SLUGS } from "@/lib/formations";

export const dynamic = "force-static";

const STATIC_PATHS = [
  "",
  "/formations",
  "/expertise",
  "/expertise/power-bi",
  "/expertise/power-apps",
  "/ia",
  "/equipe",
  "/references",
  "/contact",
  "/mentions-legales",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, "");

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((p) => ({
    url: `${base}${p || "/"}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));

  const formationEntries: MetadataRoute.Sitemap = ALL_SLUGS.map((slug) => ({
    url: `${base}/formations/${slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...formationEntries];
}
