import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";
import JsonLd from "@/components/seo/JsonLd";
import { localBusinessJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Expertise Power Platform",
  description:
    "Le cabinet REPÈRES conçoit et déploie vos solutions Power Apps, Power Automate et Power BI, puis vous rend autonomes. Cadrage, développement, gouvernance.",
};

const SERVICES: {
  code: string;
  titre: string;
  desc: string;
  href?: string;
}[] = [
  {
    code: "01",
    titre: "Power Apps",
    desc: "Applications métier canvas et pilotées par modèle, intégrées à Microsoft 365 et Dataverse.",
    href: "/expertise/power-apps",
  },
  {
    code: "02",
    titre: "Power BI",
    desc: "Modèles de données robustes et tableaux de bord qui servent vraiment la décision.",
    href: "/expertise/power-bi",
  },
  {
    code: "03",
    titre: "Power Automate",
    desc: "Automatisation des processus : approbations, synchronisations, notifications, RPA.",
  },
  {
    code: "04",
    titre: "Dataverse & gouvernance",
    desc: "Fondations de données sécurisées, stratégie d'environnements, Centre d'excellence.",
  },
  {
    code: "05",
    titre: "Copilot Studio",
    desc: "Agents conversationnels connectés à vos données et à vos processus.",
  },
  {
    code: "06",
    titre: "Power Pages",
    desc: "Portails web internes ou externes adossés à vos données Dataverse.",
  },
];

const ETAPES = [
  ["CADRAGE", "On clarifie le besoin, les usages et la cible. Rien ne se construit sans un cap partagé."],
  ["MAQUETTAGE", "Une maquette concrète valide l'expérience et le périmètre avant le développement."],
  ["DÉVELOPPEMENT", "Construction itérative, démonstrations régulières, ajustements au fil de l'eau."],
  ["TRANSFERT", "Documentation, formation et montée en autonomie de vos équipes. On ne crée pas de dépendance."],
];

export default function ExpertisePage() {
  return (
    <>
      <PageHeader
        eyebrow="Le cabinet"
        title="Power Platform, de l'idée au déploiement gouverné"
        intro="Quand la formation ne suffit pas, REPÈRES conçoit et déploie la solution — puis vous en rend maîtres."
      >
        <ButtonLink href="/contact">Discuter d'un projet</ButtonLink>
      </PageHeader>

      {/* Services */}
      <section className="container-repere py-20">
        <Reveal>
          <Eyebrow className="mb-4">Nos domaines d'intervention</Eyebrow>
          <h2 className="max-w-3xl text-3xl md:text-4xl">
            Une équipe qui code, déploie et gouverne — pas seulement qui conseille.
          </h2>
        </Reveal>

        <Stagger className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const inner = (
              <>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-faint">
                    {s.code}
                  </span>
                  {s.href && (
                    <span
                      aria-hidden
                      className="font-mono text-ink-faint transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 group-hover:text-cobalt"
                    >
                      →
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-xl">{s.titre}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {s.desc}
                </p>
                {s.href && (
                  <span className="mt-4 inline-block text-sm text-cobalt">
                    En savoir plus
                  </span>
                )}
              </>
            );
            return s.href ? (
              <Link
                key={s.code}
                href={s.href}
                className="group flex flex-col bg-paper p-7 transition-colors hover:bg-cobalt-050"
              >
                {inner}
              </Link>
            ) : (
              <div key={s.code} className="flex flex-col bg-paper p-7">
                {inner}
              </div>
            );
          })}
        </Stagger>
      </section>

      {/* Démarche projet */}
      <section className="border-y border-line bg-paper-2/40">
        <div className="container-repere py-20">
          <Reveal>
            <Eyebrow className="mb-4">Notre démarche projet</Eyebrow>
            <h2 className="max-w-3xl text-3xl md:text-4xl">
              Quatre temps, une obsession : vous rendre autonomes.
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-4">
            {ETAPES.map(([t, d], i) => (
              <div key={t}>
                <span className="font-mono text-sm text-cobalt">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-ink-soft">{d}</p>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="technical-grid-navy bg-navy">
        <div className="container-repere flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-2xl text-3xl text-white">
            Un projet Power Platform en tête&nbsp;?
          </h2>
          <ButtonLink href="/contact" variant="navy" className="shrink-0">
            Échanger avec le cabinet <span aria-hidden>→</span>
          </ButtonLink>
        </div>
      </section>

      <JsonLd data={localBusinessJsonLd()} />
    </>
  );
}
