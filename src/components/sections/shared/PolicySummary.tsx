import { Check } from "lucide-react";
import type { PolicySummaryCopy } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";

/** A few key points in a highlighted card, above the full policy (/privacy-policy, /terms). */
export function PolicySummary({ summary }: { summary: PolicySummaryCopy }) {
  const { title } = summary;
  return (
    <Reveal className="relative isolate overflow-hidden rounded-[24px] border border-gold-300/40 bg-[rgba(16,16,19,0.6)] p-5 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] sm:p-8">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(228,205,150,0.10),transparent)]"
      />
      <h2 className="display-s text-text-hi">
        {title.before} <span className="accent">{title.accent}</span>
        {title.after ? ` ${title.after}` : null}
      </h2>
      <ul className="mt-6 space-y-4 text-[1.0625rem] leading-[1.6] text-text-hi">
        {summary.points.map((point) => (
          <li key={point} className="flex gap-3.5">
            <Check aria-hidden size={20} strokeWidth={1.5} className="mt-[0.2em] shrink-0 text-gold-300" />
            {point}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
