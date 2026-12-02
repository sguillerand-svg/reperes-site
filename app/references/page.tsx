import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";

export const metadata: Metadata = {
  title: "Références",
  description:
    "Formations et projets menés pour des organisations de toutes tailles, du grand compte à la PME, sur la Power Platform, Microsoft 365 et l'IA.",
};

// Missions ILLUSTRATIVES (pas de client nommé). À remplacer/compléter par les
// vraies études de cas et logos fournis par REPÈRES.
const MISSIONS: { secteur: string; contexte: string; intervention: string; resultat: string }[] = [
  {
    secteur: "Industrie",
    contexte: "Suivi des demandes d'intervention éclaté entre e-mails et tableurs.",
    intervention: "Application Power Apps + flux Power Automate, et formation des key-users.",
    resultat: "Un circuit unique, traçable, maintenu en autonomie par l'équipe.",
  },
  {
    secteur: "Services",
    contexte: "Reporting mensuel reconstruit à la main, sources dispersées.",
    intervention: "Modèle Power BI et tableaux de bord, montée en compétences des analystes.",
    resultat: "Des rapports actualisés automatiquement, fiables et partagés.",
  },
  {
    secteur: "Secteur public",
    contexte: "Déploiement Microsoft 365 sans adoption réelle sur le terrain.",
    intervention: "Plan de formation Teams / SharePoint et accompagnement au changement.",
    resultat: "Des usages collaboratifs ancrés et une gouvernance documentaire clarifiée.",
  },
];

export default function ReferencesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ils nous font confiance"
        title="Des résultats concrets, pas des promesses"
        intro="Formations et projets menés pour des organisations de toutes tailles, du grand compte à la PME."
      />

      {/* Logos (placeholder) */}
      <section className="container-repere py-16">
        <Eyebrow className="mb-6">Quelques organisations accompagnées</Eyebrow>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[2px] border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="flex h-20 items-center justify-center bg-paper"
            >
              <span className="font-mono text-xs text-ink-faint">LOGO</span>
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-xs text-ink-faint">
          {/* PLACEHOLDER : insérer les logos et noms des clients autorisés. */}
          Emplacement pour les logos clients (à fournir, avec accord de
          diffusion).
        </p>
      </section>

      {/* Missions types */}
      <section className="border-y border-line bg-paper-2/40">
        <div className="container-repere py-16">
          <Reveal>
            <Eyebrow className="mb-6">Missions types</Eyebrow>
            <h2 className="max-w-3xl text-3xl md:text-4xl">
              Trois exemples représentatifs de ce que nous faisons
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] border border-line bg-line lg:grid-cols-3">
            {MISSIONS.map((m) => (
              <div key={m.secteur} className="flex flex-col bg-paper p-7">
                <span className="eyebrow text-cobalt">{m.secteur}</span>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="font-mono text-xs text-ink-faint">
                      Contexte
                    </dt>
                    <dd className="mt-1 text-ink-soft">{m.contexte}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-ink-faint">
                      Intervention
                    </dt>
                    <dd className="mt-1 text-ink-soft">{m.intervention}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-ink-faint">
                      Résultat
                    </dt>
                    <dd className="mt-1 font-medium text-ink">{m.resultat}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </Stagger>
          <p className="mt-6 font-mono text-xs text-ink-faint">
            Exemples illustratifs. Études de cas nominatives à ajouter avec
            l&apos;accord des clients concernés.
          </p>
        </div>
      </section>

      {/* Témoignage (placeholder) */}
      <section className="container-repere py-16">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span aria-hidden className="font-display text-5xl text-cobalt">
            “
          </span>
          <blockquote className="mt-2 text-2xl leading-snug text-ink md:text-3xl">
            Emplacement pour un témoignage client : une phrase forte sur l&apos;impact
            de la formation ou du projet.
          </blockquote>
          <p className="mt-6 font-mono text-xs text-ink-faint">
            — Nom, fonction, organisation (à compléter)
          </p>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="technical-grid-navy bg-navy">
        <div className="container-repere flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-2xl text-3xl text-white">
            Et si la prochaine référence, c&apos;était vous&nbsp;?
          </h2>
          <ButtonLink href="/contact" variant="navy" className="shrink-0">
            Démarrer un projet <span aria-hidden>→</span>
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
