import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Expertise Power Apps",
  description:
    "Applications métier Power Apps (canvas & model-driven) : cadrage, conception, développement et déploiement gouverné.",
};

export default function PowerAppsPage() {
  return (
    <PageHeader
      eyebrow="Expertise · Power Apps"
      title="L'application métier qui manquait, enfin construite"
      intro="Des applications canvas et model-driven pensées pour l'usage réel, intégrées à Microsoft 365 et Dataverse."
    />
  );
}
