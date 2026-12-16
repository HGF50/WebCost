import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "outline" | "ghost" | "light";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  icon?: ReactNode;
};

const base =
  "group inline-flex items-center gap-3 px-7 py-3.5 text-[13px] font-medium tracking-[0.01em] transition-all duration-300 ease-out";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-paper border border-ink hover:bg-electric hover:border-electric",
  outline:
    "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  ghost:
    "border border-white/25 text-white hover:border-white hover:bg-white hover:text-ink",
  light:
    "bg-paper text-ink border border-paper hover:bg-electric hover:border-electric hover:text-white",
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
