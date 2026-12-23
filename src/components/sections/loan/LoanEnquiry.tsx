import { loanPageCopy as copy } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EnquiryForm } from "@/components/sections/shared/enquiry/EnquiryForm";

/**
 * Loan page: the enquiry form in a glass-style panel (radius 28px), loan type
 * preselected. `#enquire` is the target of every call-back button on the page.
 * The form is keyed by the loan, so switching loans (existing-loan tabs) resets it
 * with the new loan preselected.
 * Translucent fill, inset highlight and a soft gold wash, with no backdrop blur
 * (the panel sits on a flat background).
 */
export function LoanEnquiry({
  slug,
  formName,
}: {
  slug: string;
  /** The loan's name as it reads in "Get help with your …", e.g. "home loan". */
  formName: string;
}) {
  return (
    <section
      id="enquire"
      aria-labelledby="enquire-title"
      className="scroll-mt-[calc(var(--header-h)+24px)] bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <Reveal className="relative isolate mx-auto max-w-[1120px] overflow-hidden rounded-[28px] border border-gold-line bg-[rgba(16,16,19,0.6)] p-5 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] sm:p-8 md:p-12">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_20%_0%,rgba(228,205,150,0.07),rgba(228,205,150,0)_70%)]"
          />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionLabel>{copy.enquiry.label}</SectionLabel>
              <h2 id="enquire-title" className="mt-6 display-m text-text-hi">
                {copy.enquiry.title.replace("{loan}", "")}
                <span className="accent">{formName}</span>
              </h2>
            </div>
            <div className="lg:col-span-8">
              <EnquiryForm key={slug} loan={slug} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
