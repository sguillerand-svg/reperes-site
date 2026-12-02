import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ButtonLink from "@/components/ui/ButtonLink";
import JsonLd from "@/components/seo/JsonLd";
import { courseJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import {
  getFormation,
  getUnivers,
  formatTarif,
  ALL_SLUGS,
} from "@/lib/formations";

export function generateStaticParams() {
  return ALL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/formations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const f = getFormation(slug);
  if (!f) return { title: "Formation introuvable" };
  return {
    title: f.titre,
    description: f.resume,
    alternates: { canonical: `/formations/${f.slug}` },
    openGraph: {
      title: f.titre,
      description: f.resume,
      url: `/formations/${f.slug}`,
      type: "article",
    },
  };
}

export default async function FichePage({
  params,
}: PageProps<"/formations/[slug]">) {
  const { slug } = await params;
  const f = getFormation(slug);
  if (!f) notFound();

  const u = getUnivers(f.univers);
  const delai = f.delaiAcces ?? "Nous consulter (généralement sous 11 jours ouvrés)";
  const modalites = f.modalites ?? ["Présentiel", "Distanciel"];
  const accessibilite =
    f.accessibilite ??
    "Formation accessible aux personnes en situation de handicap : contactez notre référent handicap pour étudier les adaptations possibles.";

  return (
    <>
      {/* En-tête de fiche */}
      <section className="technical-grid border-b border-line">
        <div className="container-repere py-12 md:py-16">
          <nav className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-faint">
            <Link href="/formations" className="hover:text-cobalt">
              Formations
            </Link>
            <span aria-hidden>/</span>
            <Link
              href={`/formations?univers=${u.id}`}
              className="hover:text-cobalt"
            >
              {u.nom}
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow">
              {u.code} · {u.nom}
            </span>
            {f.certifiante && (
              <span className="rounded-[2px] border border-cobalt/40 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-cobalt">
                {f.certification ? `Certifiant · ${f.certification}` : "Certifiant"}
              </span>
            )}
          </div>

          <h1 className="mt-4 max-w-4xl text-4xl md:text-5xl">{f.titre}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {f.resume}
          </p>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm text-ink-soft">
            <span>
              <span className="text-ink-faint">Durée</span> · {f.dureeLabel}
            </span>
            <span>
              <span className="text-ink-faint">Niveau</span> · {f.niveau}
            </span>
            <span>
              <span className="text-ink-faint">Tarif inter</span> ·{" "}
              {formatTarif(f)}
            </span>
          </div>
        </div>
      </section>

      {/* Corps */}
      <section className="container-repere py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contenu principal */}
          <div className="space-y-14 lg:col-span-8">
            <Block titre="Objectifs pédagogiques">
              <ul className="space-y-2">
                {f.objectifs.map((o, i) => (
                  <li key={i} className="flex gap-3 text-ink-soft">
                    <span className="mt-1 font-mono text-cobalt">+</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block titre="Programme">
              <ol className="space-y-6">
                {f.programme.map((m, i) => (
                  <li
                    key={i}
                    className="rounded-[2px] border border-line bg-paper-2/30 p-6"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-sm text-cobalt">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-lg font-semibold">{m.titre}</h3>
                    </div>
                    <ul className="mt-4 space-y-2 pl-7">
                      {m.points.map((p, j) => (
                        <li
                          key={j}
                          className="relative text-sm text-ink-soft before:absolute before:-left-4 before:text-ink-faint before:content-['–']"
                        >
                          {p}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </Block>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
              <Block titre="Points forts">
                <ul className="space-y-2">
                  {f.pointsForts.map((p, i) => (
                    <li key={i} className="flex gap-3 text-ink-soft">
                      <span className="mt-1 font-mono text-cobalt">★</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Block>
              <Block titre="Méthodes pédagogiques">
                <ul className="space-y-2">
                  {f.methodes.map((p, i) => (
                    <li key={i} className="flex gap-3 text-ink-soft">
                      <span className="mt-1 font-mono text-cobalt">+</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Block>
            </div>

            <Block titre="Modalités d'évaluation">
              <ul className="space-y-2">
                {f.evaluation.map((p, i) => (
                  <li key={i} className="flex gap-3 text-ink-soft">
                    <span className="mt-1 font-mono text-cobalt">+</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          {/* Encadré infos pratiques */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6 rounded-[2px] border border-line bg-paper p-6">
              <div>
                <span className="eyebrow">Informations pratiques</span>
              </div>
              <dl className="space-y-4 text-sm">
                <Info label="Durée" value={f.dureeLabel} />
                <Info label="Tarif inter" value={formatTarif(f)} />
                <Info label="Intra" value="Sur devis, adapté à vos équipes" />
                <Info label="Niveau" value={f.niveau} />
                <Info label="Public" value={f.publics.join(", ")} />
                <Info label="Prérequis" value={f.prerequis.join(" ; ")} />
                <Info label="Modalités" value={modalites.join(" · ")} />
                <Info label="Délai d'accès" value={delai} />
                {f.cpf && (
                  <Info
                    label="CPF"
                    value={
                      f.codeCpf
                        ? `Éligible · code ${f.codeCpf}`
                        : "Éligible CPF (code à confirmer)"
                    }
                  />
                )}
                <Info label="Accessibilité" value={accessibilite} />
              </dl>
              <div className="flex flex-col gap-3 border-t border-line pt-5">
                <ButtonLink href="/contact" className="w-full">
                  Demander un devis
                </ButtonLink>
                <ButtonLink
                  href="/contact"
                  variant="outline"
                  className="w-full"
                >
                  Poser une question
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-16 border-t border-line pt-8">
          <Link
            href="/formations"
            className="inline-flex items-center gap-2 text-sm text-cobalt hover:underline"
          >
            <span aria-hidden>←</span> Retour au catalogue
          </Link>
        </div>
      </section>

      <JsonLd
        data={[
          courseJsonLd(f),
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Formations", path: "/formations" },
            { name: f.titre, path: `/formations/${f.slug}` },
          ]),
        ]}
      />
    </>
  );
}

function Block({
  titre,
  children,
}: {
  titre: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="mb-5 text-2xl">{titre}</h2>
      {children}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-wider text-ink-faint">
        {label}
      </dt>
      <dd className="mt-1 text-ink">{value}</dd>
    </div>
  );
}
