import Link from "next/link";
import Image from "next/image";

/**
 * Logo REPÈRES (fichier fourni par le client, fond rendu transparent).
 * Utilisé tel quel sur fond clair comme sur fond sombre.
 * `onNavy` est accepté pour compatibilité mais le même logo convient aux deux.
 */
export default function Logo({
  className = "",
}: {
  className?: string;
  onNavy?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="REPÈRES — accueil"
      className={`inline-flex items-center ${className}`}
    >
      <Image
        src="/logo-full.png"
        alt="REPÈRES"
        width={88}
        height={89}
        priority
        className="h-11 w-auto"
      />
    </Link>
  );
}
