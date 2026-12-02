import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales et informations réglementaires de REPÈRES.",
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHeader eyebrow="Informations réglementaires" title="Mentions légales" />
      <section className="container-repere py-16">
        <div className="prose-repere max-w-2xl space-y-6 text-ink-soft">
          <p>
            <strong className="text-ink">Éditeur du site —</strong>{" "}
            {SITE.legalName}
            {SITE.siret ? ` · SIRET ${SITE.siret}` : " · SIRET à compléter"}.
          </p>
          <p>
            <strong className="text-ink">Organisme de formation —</strong>{" "}
            {SITE.qualiopi
              ? `Déclaration d'activité / certification Qualiopi ${SITE.qualiopi}.`
              : "Numéro de déclaration d'activité et certification Qualiopi à compléter."}
          </p>
          <p>
            <strong className="text-ink">Contact —</strong>{" "}
            <a href={`mailto:${SITE.email}`} className="text-cobalt underline">
              {SITE.email}
            </a>
            .
          </p>
          <p className="text-sm text-ink-faint">
            Les informations détaillées (hébergeur, adresse postale, directeur de
            publication, données personnelles) seront complétées avec les
            éléments transmis par {SITE.name}.
          </p>
        </div>
      </section>
    </>
  );
}
