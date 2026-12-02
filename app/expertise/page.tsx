import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Expertise Power Platform",
  description:
    "Le cabinet REPÈRES conçoit et déploie vos solutions Power Apps, Power Automate et Power BI, puis vous rend autonomes.",
};

export default function ExpertisePage() {
  return (
    <PageHeader
      eyebrow="Le cabinet"
      title="Power Platform, de l'idée au déploiement gouverné"
      intro="Cadrage, maquettage, développement et transfert de compétences sur Power Apps, Power Automate, Power BI et la gouvernance Microsoft 365."
    />
  );
}
