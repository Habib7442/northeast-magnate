import { PLACEHOLDER_PATTERN } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Text with [[PLACEHOLDER: …]] parts anywhere inside it: only those parts get the
 * dashed outline in development.
 */
export function PlaceholderText({ text }: { text: string }) {
  return text
    .split(/(\[\[PLACEHOLDER:[^\]]*\]\])/)
    .map((part, i) => (PLACEHOLDER_PATTERN.test(part) ? <Placeholder key={i} value={part} /> : part));
}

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
