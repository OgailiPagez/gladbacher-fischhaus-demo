import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "gold" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer focus-visible:outline-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-navy text-pearl hover:bg-navy-700 shadow-sm hover:shadow-md",
  gold: "bg-gold text-navy hover:bg-gold-soft shadow-sm hover:shadow-md",
  outline:
    "border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-pearl",
  ghost: "text-navy hover:text-teal",
};

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
};

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return <Link className={cn(base, variants[variant], className)} {...props} />;
}
