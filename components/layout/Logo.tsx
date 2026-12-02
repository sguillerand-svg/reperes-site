import Link from "next/link";
import { BASE_PATH } from "@/lib/site";

/**
 * Logo REPÈRES (fichier fourni par le client, fond rendu transparent).
 * Image simple (unoptimized) préfixée par BASE_PATH pour fonctionner aussi
 * bien en local/Vercel que sous le sous-chemin de GitHub Pages.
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
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE_PATH}/logo-full.png`}
        alt="REPÈRES"
        width={88}
        height={89}
        className="h-11 w-auto"
      />
    </Link>
  );
}
