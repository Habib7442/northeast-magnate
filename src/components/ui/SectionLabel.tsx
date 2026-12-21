import { cn } from "@/lib/cn";

/** AirSide-style meta label: a 6px gold square, then mono uppercase text. */
export function SectionLabel({ children, className }: { children: string; className?: string }) {
  return (
    <p className={cn("label flex items-center gap-3 text-text-md", className)}>
      <span aria-hidden className="size-1.5 shrink-0 bg-gold-300" />
      {children}
    </p>
  );
}
