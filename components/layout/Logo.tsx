import Link from "next/link";

/**
 * Marque mot (wordmark) REPÈRES, en attendant l'intégration du logo fourni.
 * La petite croix de repère « + » rappelle la grille technique de la DA.
 */
export default function Logo({
  className = "",
  onNavy = false,
}: {
  className?: string;
  onNavy?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="REPÈRES — accueil"
      className={`group inline-flex items-baseline gap-1.5 font-display text-xl font-semibold tracking-tight ${
        onNavy ? "text-white" : "text-ink"
      } ${className}`}
    >
      <span
        aria-hidden
        className={`font-mono text-sm font-normal ${
          onNavy ? "text-white/60" : "text-cobalt"
        } transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-90`}
      >
        +
      </span>
      <span>REPÈRES</span>
    </Link>
  );
}
