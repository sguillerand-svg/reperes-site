import Link from "next/link";
import Logo from "./Logo";
import { SITE, NAV } from "@/lib/site";
import { UNIVERS } from "@/lib/formations/univers";

// Année du copyright. Statique pour rester compatible avec le prérendu
// « Cache Components » (pas de new Date() pendant le build).
const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  const year = COPYRIGHT_YEAR;

  return (
    <footer className="technical-grid-navy mt-24 bg-navy text-white/80">
      <div className="container-repere py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Marque */}
          <div className="md:col-span-4">
            <Logo onNavy />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {SITE.baseline}
            </p>
            <p className="eyebrow mt-6 text-white/40">
              Organisme de formation · Cabinet Power Platform
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="eyebrow text-white/40">Navigation</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Univers */}
          <div className="md:col-span-3">
            <h3 className="eyebrow text-white/40">Univers de formation</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {UNIVERS.map((u) => (
                <li key={u.id}>
                  <Link
                    href={`/formations?univers=${u.id}`}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {u.nom}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="eyebrow text-white/40">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="text-white/50">
                Devis et plan de formation sur mesure
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-[2px] border border-white/20 px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
            >
              Nous écrire
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--color-line-navy)] pt-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {SITE.name}. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/mentions-legales"
              className="transition-colors hover:text-white/70"
            >
              Mentions légales
            </Link>
            <span aria-hidden className="font-mono">
              {SITE.qualiopi ? `Qualiopi ${SITE.qualiopi}` : "Certifié Qualiopi"}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
