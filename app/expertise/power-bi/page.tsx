import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Expertise Power BI",
  description:
    "Tableaux de bord, modélisation de données et pilotage avec Power BI : conception, déploiement et montée en autonomie.",
};

export default function PowerBiPage() {
  return (
    <PageHeader
      eyebrow="Expertise · Power BI"
      title="Piloter par la donnée, sans usine à gaz"
      intro="De la collecte à la restitution : modèles robustes, tableaux de bord lisibles et gouvernance de la donnée."
    />
  );
}
