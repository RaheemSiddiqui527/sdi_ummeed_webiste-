import Link from "next/link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-navy text-white hover:bg-navy-dark shadow-sm focus-visible:ring-navy",
  green:
    "bg-emerald-brand text-white hover:bg-emerald-dark shadow-sm focus-visible:ring-emerald-brand",
  navy:
    "bg-navy text-white hover:bg-navy-dark shadow-sm focus-visible:ring-navy",
  outline:
    "border border-surface-border bg-white text-navy hover:border-navy/40 hover:bg-navy-soft/60 focus-visible:ring-navy",
  outlineLight:
    "border border-white/35 bg-white/10 text-white hover:bg-white/20 focus-visible:ring-white",
  ghost:
    "text-navy hover:bg-navy-soft focus-visible:ring-navy",
  gold:
    "bg-gold text-ink hover:bg-gold-dark hover:text-white shadow-sm focus-visible:ring-gold",
};

const SIZES = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm sm:text-base",
  lg: "h-12 px-6 text-base",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  type = "button",
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
