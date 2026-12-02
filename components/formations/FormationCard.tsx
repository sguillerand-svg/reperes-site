import Link from "next/link";
import { getUnivers } from "@/lib/formations/univers";
import type { UniversId, Niveau } from "@/lib/formations/types";

export interface CatalogueItem {
  slug: string;
  titre: string;
  univers: UniversId;
  resume: string;
  niveau: Niveau;
  dureeLabel: string;
  tarif: string;
  certifiante?: boolean;
}

export default function FormationCard({ item }: { item: CatalogueItem }) {
  const u = getUnivers(item.univers);
  return (
    <Link
      href={`/formations/${item.slug}`}
      className="group flex flex-col bg-paper p-6 transition-colors hover:bg-cobalt-050"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-ink-faint">
          {u.code} · {u.nom}
        </span>
        {item.certifiante && (
          <span className="rounded-[2px] border border-cobalt/40 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-cobalt">
            Certifiant
          </span>
        )}
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-snug text-ink">
        {item.titre}
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-soft">
        {item.resume}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs text-ink-faint">
        <span className="font-mono">{item.dureeLabel}</span>
        <span className="font-mono">{item.tarif}</span>
      </div>

      <span className="mt-3 inline-flex items-center gap-1 text-sm text-cobalt">
        Voir la fiche
        <span
          aria-hidden
          className="transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}
