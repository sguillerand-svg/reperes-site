import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Intelligence Artificielle",
  description:
    "Former vos équipes à l'IA générative utile : prompting, Copilot, ChatGPT, IA et bureautique, IA et Power Platform.",
};

export default function IaPage() {
  return (
    <PageHeader
      eyebrow="Univers · IA générative"
      title="L'IA générative au service du travail réel"
      intro="Cadrer les usages, gagner du temps, rester maître de ses données. Du prompting aux assistants intégrés à vos outils."
    />
  );
}
