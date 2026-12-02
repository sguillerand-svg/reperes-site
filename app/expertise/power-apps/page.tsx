import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import { FORMATIONS } from "@/lib/formations";

export const metadata: Metadata = {
  title: "Expertise Power Apps",
  description:
    "Applications métier Power Apps (canvas & model-driven) : cadrage, conception, développement et déploiement gouverné, intégrés à Microsoft 365 et Dataverse.",
};

const related = FORMATIONS.filter((f) => f.slug.startsWith("power-apps"));

const FAIT = [
  "Cadrage du besoin métier et du parcours utilisateur cible.",
  "Choix du bon modèle : application canvas ou pilotée par modèle.",
  "Modélisation des données dans Dataverse et sécurité par rôles.",
  "Développement itératif avec démonstrations régulières.",
  "Intégration à Microsoft 365, Teams et aux flux Power Automate.",
  "Déploiement gouverné (environnements, solutions) et transfert de compétences.",
];

export default function PowerAppsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Expertise · Power Apps"
        title="L'application métier qui manquait, enfin construite"
        intro="Des applications pensées pour l'usage réel, intégrées à votre écosystème Microsoft 365 et à vos données."
      >
        <ButtonLink href="/contact">Décrire votre besoin</ButtonLink>
      </PageHeader>

      <section className="container-repere py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow className="mb-4">Ce que nous faisons</Eyebrow>
            <h2 className="text-2xl md:text-3xl">
              De la feuille Excel partagée à l&apos;application gouvernée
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
            <Eyebrow className="mb-4">Cas d'usage fréquents</Eyebrow>
            <ul className="space-y-4 text-sm">
              {[
                ["Gestion de demandes", "Congés, achats, interventions, tickets internes."],
                ["Saisie terrain", "Relevés, inspections, inventaires sur mobile."],
                ["Suivi d'activité", "Projets, dossiers, pipeline commercial."],
                ["Remplacement d'Excel", "Des données fiables, partagées et sécurisées."],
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

      {related.length > 0 && (
        <section className="border-t border-line bg-paper-2/40">
          <div className="container-repere py-16">
            <Eyebrow className="mb-6">Se former à Power Apps</Eyebrow>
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
