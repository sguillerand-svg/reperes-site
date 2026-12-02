import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "L'équipe",
  description:
    "Dix formateurs-consultants experts de la Power Platform, de Microsoft 365, de la bureautique et de l'IA.",
};

export default function EquipePage() {
  return (
    <PageHeader
      eyebrow="Les formateurs"
      title="Dix experts qui forment et qui font"
      intro="Des formateurs-consultants en prise directe avec le terrain : ils forment vos équipes et déploient vos solutions."
    />
  );
}
