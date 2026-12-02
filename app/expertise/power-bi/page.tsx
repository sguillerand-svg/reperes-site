import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import { FORMATIONS } from "@/lib/formations";

export const metadata: Metadata = {
  title: "Expertise Power BI",
  description:
    "Tableaux de bord, modélisation de données et pilotage avec Power BI : conception, déploiement sécurisé et montée en autonomie de vos équipes.",
};

const related = FORMATIONS.filter((f) => f.slug.startsWith("power-bi"));

const FAIT = [
  "Audit de vos sources de données et de vos besoins de pilotage.",
  "Modélisation en schéma en étoile, mesures DAX fiables et documentées.",
  "Tableaux de bord lisibles, pensés pour la décision et non pour l'esbroufe.",
  "Déploiement sur le service Power BI, sécurité au niveau des lignes (RLS).",
  "Mise en place de l'actualisation et des passerelles de données.",
  "Transfert de compétences pour que vos équipes fassent évoluer les rapports.",
];

export default function PowerBiPage() {
  return (
    <>
      <PageHeader
        eyebrow="Expertise · Power BI"
        title="Piloter par la donnée, sans usine à gaz"
        intro="De la collecte à la restitution : des modèles robustes, des tableaux de bord lisibles et une gouvernance de la donnée qui tient dans le temps."
      >
        <ButtonLink href="/contact">Parler de votre reporting</ButtonLink>
      </PageHeader>

      <section className="container-repere py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow className="mb-4">Ce que nous faisons</Eyebrow>
            <h2 className="text-2xl md:text-3xl">
              Un reporting au service de la décision
            </h2>
            <ul className="mt-6 space-y-3">
              {FAIT.map((x) => (
                <li key={x} className="flex gap-3 text-ink-soft">
                  <span className="mt-1 font-mono text-cobalt">+</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="rounded-[2px] border border-line bg-paper-2/40 p-8">
            <Eyebrow className="mb-4">Livrables types</Eyebrow>
            <ul className="space-y-4 text-sm">
              {[
                ["Modèle de données documenté", "Tables, relations, mesures DAX expliquées."],
                ["Tableaux de bord", "Rapports interactifs adaptés à chaque audience."],
                ["Sécurité & diffusion", "RLS, espaces de travail, applications."],
                ["Guide de maintenance", "Pour faire vivre les rapports en autonomie."],
              ].map(([t, d]) => (
                <li key={t}>
                  <div className="font-medium text-ink">{t}</div>
                  <div className="text-ink-soft">{d}</div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Formations liées */}
      {related.length > 0 && (
        <section className="border-t border-line bg-paper-2/40">
          <div className="container-repere py-16">
            <Eyebrow className="mb-6">Se former à Power BI</Eyebrow>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[2px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {related.map((f) => (
                <Link
                  key={f.slug}
                  href={`/formations/${f.slug}`}
                  className="group bg-paper p-6 transition-colors hover:bg-cobalt-050"
                >
                  <h3 className="text-base font-semibold">{f.titre}</h3>
                  <p className="mt-2 font-mono text-xs text-ink-faint">
                    {f.dureeLabel}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
