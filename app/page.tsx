import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import Eyebrow from "@/components/ui/Eyebrow";
import HeroReveal from "@/components/motion/HeroReveal";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";
import { UNIVERS, CATALOGUE_COUNT } from "@/lib/formations";

const STATS = [
  { k: "10", l: "formateurs experts" },
  { k: "7", l: "univers de compétences" },
  { k: `${CATALOGUE_COUNT}`, l: "formations au catalogue" },
  { k: "100%", l: "finançable OPCO / sur mesure" },
];

const PROOF = [
  "Power Apps",
  "Power Automate",
  "Power BI",
  "Copilot",
  "Microsoft 365",
  "Google Workspace",
  "Excel avancé",
  "IA générative",
  "SharePoint",
  "Dataverse",
];

const METHODE = [
  {
    code: "01",
    nom: "CAP",
    titre: "On fixe le cap",
    desc: "Audit des usages, des outils et des objectifs. On définit ensemble les compétences à acquérir et les livrables attendus.",
  },
  {
    code: "02",
    nom: "TRAJET",
    titre: "On trace le trajet",
    desc: "Formation-action sur vos cas réels, pas sur des exemples hors-sol. Chaque session produit quelque chose d'utilisable.",
  },
  {
    code: "03",
    nom: "ANCRAGE",
    titre: "On ancre les acquis",
    desc: "Supports, modèles et suivi post-formation. Les compétences restent dans l'équipe, pas seulement dans la salle.",
  },
];

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="technical-grid relative overflow-hidden">
        <HeroReveal className="container-repere relative py-24 md:py-32">
          <div data-hero-eyebrow>
            <Eyebrow className="mb-8">
              Organisme de formation · Cabinet Power Platform
            </Eyebrow>
          </div>

          <h1 className="max-w-4xl text-[2.6rem] leading-[1.02] sm:text-6xl md:text-7xl">
            <span className="line-mask">
              <span className="block">On forme vos équipes.</span>
            </span>
            <span className="line-mask">
              <span className="block">On construit vos outils.</span>
            </span>
            <span className="line-mask">
              <span className="block text-cobalt">Vous gardez les repères.</span>
            </span>
          </h1>

          <p
            data-hero-sub
            className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft"
          >
            REPÈRES monte en compétences vos collaborateurs sur Power Platform,
            Microsoft 365, la bureautique et l&apos;IA — et déploie, quand il le
            faut, les applications et automatisations qui vont avec.
          </p>

          <div data-hero-cta className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="/formations">
              Explorer le catalogue
              <span aria-hidden>→</span>
            </ButtonLink>
            <ButtonLink href="/expertise" variant="outline">
              Découvrir le cabinet
            </ButtonLink>
          </div>

          <span className="repere-cross absolute left-6 top-6 hidden md:block" />
          <span className="repere-cross absolute right-6 top-6 hidden md:block" />
          <span className="repere-cross absolute bottom-6 left-6 hidden md:block" />
        </HeroReveal>

        {/* Bande de stats */}
        <div className="border-y border-line bg-paper-2/60">
          <div className="container-repere grid grid-cols-2 divide-x divide-line md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.l} className="px-4 py-6 first:pl-0">
                <div className="font-display text-3xl font-semibold md:text-4xl">
                  {s.k}
                </div>
                <div className="mt-1 text-sm text-ink-soft">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ BARRE DE PREUVE (marquee) ============ */}
      <section className="overflow-hidden border-b border-line bg-navy py-4 text-white">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[...PROOF, ...PROOF].map((p, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-mono text-sm uppercase tracking-widest text-white/70"
            >
              {p}
              <span aria-hidden className="text-cobalt">
                +
              </span>
            </span>
          ))}
        </div>
      </section>

      {/* ============ DIFFÉRENCIATEUR FORMER / FAIRE ============ */}
      <section className="container-repere py-24">
        <Reveal>
          <Eyebrow className="mb-4">Notre singularité</Eyebrow>
          <h2 className="max-w-3xl text-3xl md:text-5xl">
            Un organisme de formation doublé d&apos;un cabinet qui met vraiment
            les mains dans le cambouis.
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] border border-line bg-line md:grid-cols-2">
          <div className="bg-paper p-8 md:p-10">
            <span className="eyebrow text-cobalt">FORMER</span>
            <h3 className="mt-4 text-2xl">Transmettre l&apos;autonomie</h3>
            <p className="mt-4 text-ink-soft">
              Des formations courtes, concrètes et certifiantes. On part de vos
              fichiers, vos flux, vos tableaux — pour que chacun reparte capable
              de refaire seul, le lundi matin.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-ink-soft">
              {["Inter, intra et sur mesure", "Finançable OPCO", "Évaluation et attestation"].map(
                (x) => (
                  <li key={x} className="flex gap-2">
                    <span className="text-cobalt">+</span> {x}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="bg-paper p-8 md:p-10">
            <span className="eyebrow text-cobalt">FAIRE</span>
            <h3 className="mt-4 text-2xl">Construire la solution</h3>
            <p className="mt-4 text-ink-soft">
              Quand la formation ne suffit pas, le cabinet prend le relais :
              applications Power Apps, automatisations Power Automate, tableaux de
              bord Power BI, gouvernance Microsoft 365.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-ink-soft">
              {["Cadrage et maquettage", "Développement et déploiement", "Transfert de compétences"].map(
                (x) => (
                  <li key={x} className="flex gap-2">
                    <span className="text-cobalt">+</span> {x}
                  </li>
                ),
              )}
            </ul>
          </div>
        </Stagger>
      </section>

      {/* ============ UNIVERS ============ */}
      <section className="border-y border-line bg-paper-2/40">
        <div className="container-repere py-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow className="mb-4">Le catalogue</Eyebrow>
              <h2 className="max-w-2xl text-3xl md:text-5xl">
                Sept univers, une même exigence de concret.
              </h2>
            </div>
            <ButtonLink href="/formations" variant="ghost">
              Voir les {CATALOGUE_COUNT} formations →
            </ButtonLink>
          </Reveal>

          <Stagger className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {UNIVERS.map((u) => (
              <Link
                key={u.id}
                href={`/formations?univers=${u.id}`}
                className="group flex flex-col bg-paper p-7 transition-colors hover:bg-cobalt-050"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-faint">
                    {u.code}
                  </span>
                  <span
                    aria-hidden
                    className="font-mono text-ink-faint transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 group-hover:text-cobalt"
                  >
                    →
                  </span>
                </div>
                <h3 className="mt-5 text-xl">{u.nom}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  {u.tagline}
                </p>
              </Link>
            ))}
            <Link
              href="/contact"
              className="group flex flex-col justify-between bg-navy p-7 text-white transition-colors hover:bg-navy-2"
            >
              <span className="font-mono text-xs text-white/50">U-&gt;∞</span>
              <div>
                <h3 className="mt-5 text-xl">Un besoin hors catalogue&nbsp;?</h3>
                <p className="mt-3 text-sm text-white/70">
                  On construit un parcours sur mesure pour vos équipes.
                </p>
              </div>
            </Link>
          </Stagger>
        </div>
      </section>

      {/* ============ MÉTHODE ============ */}
      <section className="container-repere py-24">
        <Reveal>
          <Eyebrow className="mb-4">La méthode REPÈRES</Eyebrow>
          <h2 className="max-w-3xl text-3xl md:text-5xl">
            CAP, TRAJET, ANCRAGE. On ne forme pas pour cocher une case.
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {METHODE.map((m, i) => (
            <div key={m.nom} className="relative">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-sm text-cobalt">{m.code}</span>
                <span className="eyebrow">{m.nom}</span>
              </div>
              <div className="mt-4 h-px w-full bg-line">
                <div
                  className="h-px bg-cobalt"
                  style={{ width: `${((i + 1) / METHODE.length) * 100}%` }}
                />
              </div>
              <h3 className="mt-6 text-2xl">{m.titre}</h3>
              <p className="mt-3 text-ink-soft">{m.desc}</p>
            </div>
          ))}
        </Stagger>
      </section>

      {/* ============ EXPERTISE TEASER ============ */}
      <section className="border-y border-line bg-paper-2/40">
        <Reveal className="container-repere grid grid-cols-1 gap-12 py-24 md:grid-cols-2 md:items-center">
          <div>
            <Eyebrow className="mb-4">Le cabinet</Eyebrow>
            <h2 className="text-3xl md:text-5xl">
              Power Platform, de l&apos;idée au déploiement gouverné.
            </h2>
            <p className="mt-6 text-ink-soft">
              Au-delà de la formation, REPÈRES conçoit et déploie vos solutions
              Power Apps, Power Automate et Power BI. On cadre, on maquette, on
              développe — et on vous rend autonomes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/expertise">Voir l&apos;expertise</ButtonLink>
              <ButtonLink href="/references" variant="outline">
                Nos références
              </ButtonLink>
            </div>
          </div>
          <div className="technical-grid rounded-[2px] border border-line bg-paper p-8">
            <ul className="divide-y divide-line">
              {[
                ["Power Apps", "Applications métier canvas & model-driven"],
                ["Power Automate", "Automatisation des processus & flux"],
                ["Power BI", "Tableaux de bord & pilotage de la donnée"],
                ["Gouvernance", "CoE, sécurité, bonnes pratiques"],
              ].map(([t, d]) => (
                <li key={t} className="flex items-start gap-4 py-4">
                  <span className="mt-1 font-mono text-cobalt">+</span>
                  <div>
                    <div className="font-medium">{t}</div>
                    <div className="text-sm text-ink-soft">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="technical-grid-navy bg-navy">
        <Reveal className="container-repere flex flex-col items-start gap-8 py-20 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="max-w-2xl text-3xl text-white md:text-4xl">
              Parlons de vos équipes, de vos outils et de vos objectifs.
            </h2>
            <p className="mt-4 max-w-xl text-white/60">
              Un échange de 30 minutes suffit pour cadrer un plan de formation ou
              un projet. Sans engagement.
            </p>
          </div>
          <ButtonLink href="/contact" variant="navy" className="shrink-0">
            Demander un devis
            <span aria-hidden>→</span>
          </ButtonLink>
        </Reveal>
      </section>
    </>
  );
}
