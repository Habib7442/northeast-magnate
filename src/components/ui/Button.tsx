import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost";
type Size = "md" | "sm";

const base =
  "group/btn relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full font-sans font-semibold whitespace-nowrap transition-[background-color,border-color,color] duration-[450ms] ease-glide focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary: "bg-gold-300 text-ink-950 hover:bg-gold-100",
  ghost: "border border-gold-line text-text-hi hover:border-gold-500/40 hover:bg-white/[0.03]",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-[0.95rem]",
  sm: "px-4.5 py-2 text-sm",
};

/** Glint that sweeps across the primary pill on hover. */
function Glint() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-none group-hover/btn:translate-x-[450%] group-hover/btn:opacity-100 group-hover/btn:transition-transform group-hover/btn:duration-[900ms] group-hover/btn:ease-glide motion-reduce:hidden"
    />
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

type ButtonLinkProps = Common & Omit<ComponentProps<typeof Link>, "className" | "children">;
type ButtonProps = Common & Omit<ComponentProps<"button">, "className" | "children">;

export function ButtonLink({ variant = "primary", size = "md", className, children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {variant === "primary" && <Glint />}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </Link>
  );
}

/** For external links (wa.me, tel:) that must not go through next/link. */
export function ButtonAnchor({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Common & Omit<ComponentProps<"a">, "className" | "children">) {
  return (
    <a className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {variant === "primary" && <Glint />}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </a>
  );
}

export function Button({ variant = "primary", size = "md", className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {variant === "primary" && <Glint />}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
