import { loanHelpCard } from "@/content/site";
import { QuestionMarkArt } from "@/components/brand/loan-icons";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Last card in the loan grid, under every tab: not a loan, a call-back prompt.
 * Same size and frame as a loan card, with no photo: ink-900, a soft gold radial
 * glow at the top and a thin line-art question mark.
 */
export function LoanHelpCard({
  wideOnPhones = false,
}: {
  /** Phones: a 4:3 card instead of 3:4 (the /loans page's one-column list). */
  wideOnPhones?: boolean;
} = {}) {
  const { title } = loanHelpCard;

  return (
    <article
      className={`relative isolate flex flex-col ${wideOnPhones ? "aspect-[4/3] md:aspect-[3/4]" : "aspect-[3/4]"} overflow-hidden rounded-[20px] border border-gold-line bg-ink-900 transition-colors duration-500 ease-out hover:border-gold-500/40`}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_90%_55%_at_50%_0%,rgba(228,205,150,0.16),rgba(228,205,150,0)_70%)]"
      />

      <div
        className={`grid flex-1 place-items-center text-gold-300 ${wideOnPhones ? "pt-5 md:pt-8" : "pt-8"}`}
      >
        <QuestionMarkArt />
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="display-s">
          <span className="text-text-hi">
            {title.before} <span className="accent">{title.accent}</span>{" "}
            {title.after}
          </span>{" "}
          <span className="block text-[#8F887B] max-md:text-[1.25rem] max-md:leading-[1.15] xl:text-[1.25rem] xl:leading-[1.15]">
            {loanHelpCard.line}
          </span>
        </h3>
        <ButtonLink href={loanHelpCard.cta.href} size="sm" className="mt-5">
          {loanHelpCard.cta.label} <span aria-hidden>→</span>
        </ButtonLink>
      </div>
    </article>
  );
}
