import { PLACEHOLDER_PATTERN } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Renders a value from site.ts. If it is still a [[PLACEHOLDER: …]], it is
 * shown as-is with a dashed outline in development, so it's easy to spot.
 */
export function Placeholder({ value, className }: { value: string; className?: string }) {
  const isPh = PLACEHOLDER_PATTERN.test(value);
  const dev = process.env.NODE_ENV === "development";
  return (
    <span className={cn(isPh && dev && "is-placeholder-dev", className)} data-placeholder={isPh || undefined}>
      {value}
    </span>
  );
}
