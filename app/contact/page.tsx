import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Parlons de vos équipes, de vos outils et de vos objectifs. Devis et plan de formation sur mesure, sans engagement.",
};

export default function ContactPage() {
  return (
    <PageHeader
      eyebrow="Contact"
      title="Parlons de votre projet"
      intro="Un échange de 30 minutes suffit pour cadrer un plan de formation ou un projet. Le formulaire arrive ici."
    />
  );
}
