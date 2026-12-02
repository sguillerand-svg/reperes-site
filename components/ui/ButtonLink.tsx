import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "outline" | "ghost" | "navy";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-cobalt text-white hover:bg-cobalt-600 border border-cobalt hover:border-cobalt-600",
  outline:
    "bg-transparent text-ink border border-line-strong hover:border-ink hover:bg-ink/[0.03]",
  ghost: "bg-transparent text-cobalt hover:underline underline-offset-4",
  navy: "bg-white text-navy border border-white hover:bg-white/90",
};

export default function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className">) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-[2px] px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${VARIANTS[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
