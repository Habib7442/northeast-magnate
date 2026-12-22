import { loansOverview, loanTypesSection } from "@/content/site";
import { LoanTypesGrid } from "@/components/sections/home/loan-types/LoanTypesGrid";

/**
 * /loans: every loan, with the home page's tabs and cards. Phones get one column
 * of 4:3 cards (no swipe row); tablet 2 columns; desktop 4.
 */
export function LoansGrid() {
  return (
    <section aria-labelledby="all-loans-title" className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
      <div className="site-container">
        <h2 id="all-loans-title" className="sr-only">
          {loansOverview.grid.title}
        </h2>
        <LoanTypesGrid cta={loanTypesSection.cardCta} layout="stack" />
      </div>
    </section>
  );
}
