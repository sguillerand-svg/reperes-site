import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import CatalogueExplorer from "@/components/formations/CatalogueExplorer";
import type { CatalogueItem } from "@/components/formations/FormationCard";
import JsonLd from "@/components/seo/JsonLd";
import { organizationJsonLd } from "@/lib/seo";
import {
  FORMATIONS,
  UNIVERS,
  getByUnivers,
  formatTarifCourt,
  CATALOGUE_COUNT,
} from "@/lib/formations";

export const metadata: Metadata = {
  title: "Formations",
  description:
    "Le catalogue REPÈRES : plus de 120 formations réparties sur 7 univers (Power Platform, Microsoft 365, Google Workspace, Développement, Bureautique, Digital & Multimédia, IA). Inter, intra ou sur mesure.",
};

export default function FormationsPage() {
  const items: CatalogueItem[] = FORMATIONS.map((f) => ({
    slug: f.slug,
    titre: f.titre,
    univers: f.univers,
    resume: f.resume,
    niveau: f.niveau,
    dureeLabel: f.dureeLabel,
    tarif: formatTarifCourt(f),
    certifiante: f.certifiante,
  }));

  const univers = UNIVERS.map((u) => ({
    id: u.id,
    nom: u.nom,
    code: u.code,
    count: getByUnivers(u.id).length,
  }));

  return (
    <>
      <PageHeader
        eyebrow={`Catalogue · ${CATALOGUE_COUNT} formations`}
        title="Des formations concrètes, du premier pas à l'expertise"
        intro="Filtrez par univers ou recherchez une compétence. Chaque formation existe en inter, en intra et peut être adaptée sur mesure à vos équipes."
      />
      <section className="container-repere">
        <CatalogueExplorer items={items} univers={univers} />
      </section>
      <JsonLd data={organizationJsonLd()} />
    </>
  );
}
