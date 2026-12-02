import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Formations",
  description:
    "Le catalogue REPÈRES : plus de 120 formations réparties sur 7 univers, du débutant à l'expert, en inter, intra ou sur mesure.",
};

export default function FormationsPage() {
  return (
    <PageHeader
      eyebrow="Catalogue · en cours de reconstruction"
      title="Le catalogue de formations"
      intro="Plus de 120 formations sur 7 univers. Le catalogue complet et filtrable arrive ici."
    />
  );
}
