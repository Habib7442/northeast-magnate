import { freeConsultationPage as page } from "@/content/site";

/** Side card: "What happens next" (three numbered steps). */
export function NextSteps({ className }: { className?: string }) {
  return (
    <aside
      aria-labelledby="next-steps-title"
      className={`rounded-[24px] border border-gold-line bg-ink-900 p-6 sm:p-8 ${className ?? ""}`}
    >
      <h2 id="next-steps-title" className="display-s text-text-hi">
        {page.next.title}
      </h2>
      <ol className="mt-6 space-y-5">
        {page.next.steps.map((step, i) => (
          <li key={step} className="flex gap-4">
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-full border border-gold-300/50 font-mono text-[13px] text-gold-300"
            >
              {i + 1}
            </span>
            <p className="pt-1 text-text-md">{step}</p>
          </li>
        ))}
      </ol>
    </aside>
  );
}
