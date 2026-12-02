import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";

export const metadata: Metadata = {
  title: "L'équipe",
  description:
    "Dix formateurs-consultants experts de la Power Platform, de Microsoft 365, de la bureautique, du développement et de l'IA.",
};

const MEMBRES: [string, string][] = [
  ["Lead Power Platform", "Architecture, gouvernance et déploiement de solutions Power Platform à l'échelle."],
  ["Consultant·e Power Apps", "Applications métier canvas et model-driven, de la maquette au déploiement."],
  ["Consultant·e Power Automate", "Automatisation des processus, flux cloud et RPA Power Automate Desktop."],
  ["Expert·e Power BI & Data", "Modélisation, DAX, tableaux de bord et gouvernance de la donnée."],
  ["Formateur·rice Microsoft 365", "Teams, SharePoint, OneDrive : collaboration et organisation d'équipe."],
  ["Formateur·rice Google Workspace", "Gmail, Drive, Sheets, Apps Script : la suite Google au quotidien."],
  ["Formateur·rice Bureautique", "Excel, Word, PowerPoint — du grand débutant à l'expertise certifiante."],
  ["Développeur·se & intégration", "Web, JavaScript/TypeScript, Python, API : outiller et pérenniser."],
  ["Consultant·e IA générative", "Prompting, Copilot, cadrage et déploiement responsable de l'IA."],
  ["Référent·e pédagogique", "Ingénierie de formation, qualité Qualiopi et accessibilité."],
];

const VALEURS = [
  ["On forme et on fait", "Nos formateurs sont aussi des praticiens : ils déploient réellement ce qu'ils enseignent."],
  ["Du concret, toujours", "On part de vos fichiers, vos flux, vos cas. Pas d'exemples hors-sol."],
  ["L'autonomie pour objectif", "Le succès, c'est quand vous n'avez plus besoin de nous."],
];

export default function EquipePage() {
  return (
    <>
      <PageHeader
        eyebrow="Les formateurs"
        title="Dix experts qui forment et qui font"
        intro="Des formateurs-consultants en prise directe avec le terrain : ils forment vos équipes et déploient vos solutions."
      />

      {/* Valeurs */}
      <section className="container-repere py-16">
        <Stagger className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {VALEURS.map(([t, d]) => (
            <div key={t}>
              <h2 className="text-xl">{t}</h2>
              <p className="mt-3 text-ink-soft">{d}</p>
            </div>
          ))}
        </Stagger>
      </section>

      {/* Membres */}
      <section className="border-y border-line bg-paper-2/40">
        <div className="container-repere py-16">
          <Reveal>
            <Eyebrow className="mb-6">L'équipe par expertise</Eyebrow>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-px overflow-hidden rounded-[2px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {MEMBRES.map(([role, desc], i) => (
              <div key={role} className="flex flex-col bg-paper p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[2px] bg-navy font-mono text-xs text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden className="font-mono text-ink-faint">
                    +
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{role}</h3>
                <p className="mt-2 text-sm text-ink-soft">{desc}</p>
              </div>
            ))}
          </Stagger>
          <p className="mt-6 font-mono text-xs text-ink-faint">
            {/* PLACEHOLDER : à remplacer par les profils nominatifs (noms, photos, bios, certifications Microsoft) fournis par REPÈRES. */}
            Profils nominatifs, photos et certifications à intégrer dès
            réception des éléments.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="container-repere py-16">
        <Reveal className="flex flex-col items-start gap-6 rounded-[2px] border border-line bg-paper p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl">Envie de travailler avec nous&nbsp;?</h2>
            <p className="mt-2 text-ink-soft">
              Parlons de vos besoins de formation ou de votre projet.
            </p>
          </div>
          <ButtonLink href="/contact" className="shrink-0">
            Nous contacter <span aria-hidden>→</span>
          </ButtonLink>
        </Reveal>
      </section>
    </>
  );
}
