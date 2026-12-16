import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "outline" | "ghost" | "light";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Ouvre le lien dans un nouvel onglet. */
  external?: boolean;
  /** Icône à afficher à droite (par défaut : flèche). */
  icon?: ReactNode;
};

const base =
  "group inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-300 ease-out will-change-transform";

const variants: Record<Variant, string> = {
  primary:
    "bg-electric text-white hover:bg-ink hover:-translate-y-0.5 shadow-[0_10px_30px_-12px_rgba(37,99,235,0.7)]",
  outline:
    "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white hover:-translate-y-0.5",
  ghost:
    "border border-white/25 text-white hover:border-white hover:bg-white hover:text-ink hover:-translate-y-0.5",
  light: "bg-white text-ink hover:bg-electric hover:text-white hover:-translate-y-0.5",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  icon,
}: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon ?? (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
