import { SITE } from "@/lib/site";
import { getUnivers, type Formation } from "@/lib/formations";

const abs = (path: string) => new URL(path, SITE.url).toString();

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "EducationalOrganization"],
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    email: SITE.email || undefined,
    slogan: SITE.baseline,
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    email: SITE.email || undefined,
    areaServed: "FR",
    knowsAbout: [
      "Power Platform",
      "Power Apps",
      "Power Automate",
      "Power BI",
      "Microsoft 365",
      "Intelligence artificielle générative",
      "Bureautique",
    ],
  };
}

export function courseJsonLd(f: Formation) {
  const univers = getUnivers(f.univers);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: f.titre,
    description: f.resume,
    url: abs(`/formations/${f.slug}`),
    inLanguage: "fr",
    about: univers.nom,
    educationalLevel: f.niveau,
    provider: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      courseWorkload: `PT${f.dureeHeures}H`,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}
