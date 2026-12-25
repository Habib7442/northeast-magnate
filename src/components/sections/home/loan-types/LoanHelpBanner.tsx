import { loanHelpBanner as banner } from "@/content/site";
import { QuestionMarkArt } from "@/components/brand/loan-icons";
import { ConsultationDialog } from "@/components/sections/consultation/ConsultationDialog";

/**
 * Slim full-width banner under the loan cards, on every tab: a question mark, one
 * line of text and a button that opens the "Call me now" form in a dialog (no page
 * change). Phones: stacked.
 */
export function LoanHelpBanner() {
  const { title } = banner;

  return (
    <div className="relative isolate mt-6 flex flex-col items-start gap-4 overflow-hidden rounded-[20px] border border-gold-line bg-[rgba(16,16,19,0.6)] p-5 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] md:mt-8 md:flex-row md:items-center md:gap-6 md:px-7 md:py-5">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_120%_at_0%_50%,rgba(228,205,150,0.09),transparent)]"
      />
      <span
        aria-hidden
        className="grid size-12 shrink-0 place-items-center rounded-full border border-gold-line text-gold-300"
      >
        <QuestionMarkArt size={40} strokeWidth={2.4} />
      </span>
      <p className="min-w-0 flex-1 text-text-md">
        <span className="font-serif text-[1.5rem] leading-[1.15] text-text-hi md:mr-1">
          {title.before} <span className="accent">{title.accent}</span> {title.after}
        </span>{" "}
        <span className="max-md:mt-1.5 max-md:block">{banner.line}</span>
      </p>
      <ConsultationDialog size="sm" className="w-full shrink-0 md:w-auto">
        {banner.cta.label} <span aria-hidden>→</span>
      </ConsultationDialog>
    </div>
  );
}
