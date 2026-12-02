"use client";

import { useEffect, useMemo, useState } from "react";
import FormationCard, { type CatalogueItem } from "./FormationCard";
import type { UniversId } from "@/lib/formations/types";

interface UniversFilter {
  id: UniversId;
  nom: string;
  code: string;
  count: number;
}

type Active = UniversId | "all";

export default function CatalogueExplorer({
  items,
  univers,
}: {
  items: CatalogueItem[];
  univers: UniversFilter[];
}) {
  const [active, setActive] = useState<Active>("all");
  const [q, setQ] = useState("");

  // Lit l'univers initial depuis l'URL (?univers=...), sans useSearchParams
  useEffect(() => {
    const u = new URLSearchParams(window.location.search).get("univers");
    if (u && univers.some((x) => x.id === u)) setActive(u as UniversId);
  }, [univers]);

  const select = (next: Active) => {
    setActive(next);
    const params = new URLSearchParams(window.location.search);
    if (next === "all") params.delete("univers");
    else params.set("univers", next);
    const qs = params.toString();
    window.history.replaceState(
      null,
      "",
      qs ? `?${qs}` : window.location.pathname,
    );
  };

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((it) => {
      if (active !== "all" && it.univers !== active) return false;
      if (needle && !`${it.titre} ${it.resume}`.toLowerCase().includes(needle))
        return false;
      return true;
    });
  }, [items, active, q]);

  return (
    <div>
      {/* Barre de filtres */}
      <div className="sticky top-16 z-30 -mx-5 border-b border-line bg-paper/90 px-5 py-4 backdrop-blur-md md:-mx-10 md:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <Chip
              active={active === "all"}
              onClick={() => select("all")}
              label="Tous"
              count={items.length}
            />
            {univers.map((u) => (
              <Chip
                key={u.id}
                active={active === u.id}
                onClick={() => select(u.id)}
                label={u.nom}
                count={u.count}
              />
            ))}
          </div>

          <label className="relative block w-full lg:w-72">
            <span className="sr-only">Rechercher une formation</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher…"
              className="w-full rounded-[2px] border border-line bg-paper px-3 py-2 pr-9 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-cobalt"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-ink-faint"
            >
              /
            </span>
          </label>
        </div>
      </div>

      {/* Résultats */}
      <div className="py-10">
        <p className="eyebrow mb-6">
          {filtered.length} formation{filtered.length > 1 ? "s" : ""}
          {active !== "all" && " · filtré par univers"}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-[2px] border border-dashed border-line-strong p-12 text-center">
            <p className="text-ink-soft">
              Aucune formation ne correspond à cette recherche.
            </p>
            <button
              type="button"
              onClick={() => {
                setQ("");
                select("all");
              }}
              className="mt-4 text-sm text-cobalt hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[2px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <FormationCard key={item.slug} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-sm transition-colors ${
        active
          ? "border-cobalt bg-cobalt text-white"
          : "border-line bg-paper text-ink-soft hover:border-ink"
      }`}
    >
      {label}
      <span
        className={`font-mono text-xs ${active ? "text-white/70" : "text-ink-faint"}`}
      >
        {count}
      </span>
    </button>
  );
}
