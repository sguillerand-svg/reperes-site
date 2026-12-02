import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Références",
  description:
    "Ils nous ont fait confiance pour former leurs équipes et déployer leurs solutions Power Platform et Microsoft 365.",
};

export default function ReferencesPage() {
  return (
    <PageHeader
      eyebrow="Ils nous font confiance"
      title="Des résultats concrets, pas des promesses"
      intro="Formations et projets menés pour des organisations de toutes tailles, du grand compte à la PME."
    />
  );
}
