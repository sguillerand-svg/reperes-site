import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/forms/ContactForm";
import JsonLd from "@/components/seo/JsonLd";
import { localBusinessJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Parlons de vos équipes, de vos outils et de vos objectifs. Devis et plan de formation sur mesure, sans engagement.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Parlons de votre projet"
        intro="Un échange de 30 minutes suffit pour cadrer un plan de formation ou un projet Power Platform. Sans engagement."
      />

      <section className="container-repere py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-8 rounded-[2px] border border-line bg-paper-2/30 p-7">
              <div>
                <span className="eyebrow">Nous écrire directement</span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-2 block text-lg text-cobalt hover:underline"
                >
                  {SITE.email}
                </a>
              </div>

              <div>
                <span className="eyebrow">Ce qu'on vous répond</span>
                <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                  {[
                    "Un interlocuteur, pas un standard.",
                    "Une proposition adaptée à votre contexte réel.",
                    "Les modalités de financement (OPCO, plan de développement des compétences).",
                    "Des dates et un déroulé concrets.",
                  ].map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-0.5 font-mono text-cobalt">+</span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-line pt-6">
                <span className="eyebrow">Organisme de formation</span>
                <p className="mt-3 text-sm text-ink-soft">
                  REPÈRES est un organisme de formation
                  {SITE.qualiopi
                    ? ` certifié Qualiopi (${SITE.qualiopi}).`
                    : " certifié Qualiopi."}{" "}
                  Nos formations sont finançables par les dispositifs en vigueur.
                </p>
                <p className="mt-3 font-mono text-xs text-ink-faint">
                  Accessibilité handicap : contactez notre référent pour étudier
                  les adaptations possibles.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <JsonLd data={localBusinessJsonLd()} />
    </>
  );
}
