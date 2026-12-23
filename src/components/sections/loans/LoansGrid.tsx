import { loansOverview, loanTypesSection } from "@/content/site";
import { LoanTypesGrid } from "@/components/sections/home/loan-types/LoanTypesGrid";

/**
 * /loans: every loan, with the home page's tabs and cards: a swipe row on phones,
 * 2 columns on tablets, 3 on desktop.
 */
export function LoansGrid() {
  return (
    <section aria-labelledby="all-loans-title" className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
      <div className="site-container-wide">
        <h2 id="all-loans-title" className="sr-only">
          {loansOverview.grid.title}
        </h2>
        <LoanTypesGrid cta={loanTypesSection.cardCta} />
        <p aria-hidden className="label mt-5 text-text-lo md:hidden">
          {loanTypesSection.swipeHint} →
        </p>
      </div>
    </section>
  );
}
