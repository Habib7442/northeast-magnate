import { grievancePage } from "@/content/site";
import { PlaceholderText } from "@/components/ui/Placeholder";

const { timeline } = grievancePage;

/** The three steps as a vertical timeline: numbered marks joined by a gold line. */
export function GrievanceTimeline() {
  return (
    <ol>
      {timeline.map((step, i) => (
        <li key={step} className="relative flex gap-5 pb-10 last:pb-0">
          {i < timeline.length - 1 && (
            <span
              aria-hidden
              className="absolute top-14 bottom-2 left-6 w-px -translate-x-1/2 bg-gradient-to-b from-gold-300/60 to-gold-line"
            />
          )}
          <span
            aria-hidden
            className="grid size-12 shrink-0 place-items-center rounded-full border border-gold-300/50 bg-ink-900 font-mono text-[15px] text-gold-300"
          >
            {i + 1}
          </span>
          <p className="min-w-0 pt-2 text-text-hi">
            <PlaceholderText text={step} />
          </p>
        </li>
      ))}
    </ol>
  );
}
