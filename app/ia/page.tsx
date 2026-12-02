import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";
import { getByUnivers } from "@/lib/formations";

export const metadata: Metadata = {
  title: "Intelligence Artificielle",
  description:
    "Former vos équipes à l'IA générative utile et responsable : prompting, Copilot, ChatGPT, IA et bureautique, IA et Power Platform, cadre juridique.",
};

const formations = getByUnivers("ia");

const PILIERS = [
  [
    "Cadrer",
    "Comprendre ce que l'IA sait faire — et ne sait pas faire. Poser des usages utiles et des règles claires.",
  ],
  [
    "Pratiquer",
    "Prompting, assistants, IA dans la bureautique et la Power Platform. Des gains de temps sur le travail réel.",
  ],
  [
    "Sécuriser",
    "Confidentialité des données, esprit critique, cadre juridique (RGPD, AI Act). Rester maître, toujours.",
  ],
];

export default function IaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Univers · IA générative"
        title="L'IA générative au service du travail réel"
        intro="Ni magie ni menace : des usages cadrés qui font gagner du temps, avec un humain toujours responsable de la décision."
      >
        <ButtonLink href="/contact">Monter un plan IA pour vos équipes</ButtonLink>
      </PageHeader>

      {/* Piliers */}
      <section className="container-repere py-20">
        <Stagger className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PILIERS.map(([t, d], i) => (
            <div key={t} className="rounded-[2px] border border-line bg-paper p-7">
              <span className="font-mono text-sm text-cobalt">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl">{t}</h3>
              <p className="mt-3 text-sm text-ink-soft">{d}</p>
            </div>
          ))}
        </Stagger>
      </section>

      {/* Formations IA */}
      <section className="border-y border-line bg-paper-2/40">
        <div className="container-repere py-20">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow className="mb-4">Les formations IA</Eyebrow>
              <h2 className="max-w-2xl text-3xl md:text-4xl">
                {formations.length} formations, de la découverte à l&apos;intégration métier
              </h2>
            </div>
            <ButtonLink href="/formations?univers=ia" variant="ghost">
              Tout voir dans le catalogue →
            </ButtonLink>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {formations.map((f) => (
              <Link
                key={f.slug}
                href={`/formations/${f.slug}`}
                className="group flex flex-col bg-paper p-6 transition-colors hover:bg-cobalt-050"
              >
                <h3 className="text-base font-semibold leading-snug">
                  {f.titre}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-ink-soft">
                  {f.resume}
                </p>
                <p className="mt-4 font-mono text-xs text-ink-faint">
                  {f.dureeLabel} · {f.niveau}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="technical-grid-navy bg-navy">
        <div className="container-repere flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="max-w-2xl text-3xl text-white">
              Déployer l&apos;IA sans y perdre ses données ni son jugement.
            </h2>
            <p className="mt-4 max-w-xl text-white/60">
              On vous aide à cadrer les usages, former les équipes et poser les
              garde-fous.
            </p>
          </div>
          <ButtonLink href="/contact" variant="navy" className="shrink-0">
            En discuter <span aria-hidden>→</span>
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
