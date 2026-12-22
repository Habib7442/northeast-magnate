import { emiCalculator, type LoanPage } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  EmiCalculator,
  type EmiStart,
} from "@/components/sections/shared/emi/EmiCalculator";

/** The loan's example EMI values: from its chip, or its own values when no chip matches. */
function startValues(emi: LoanPage["emi"]): EmiStart | undefined {
  if (emi.preset === null) return emi;
  const preset = emiCalculator.presets.find((p) => p.id === emi.preset);
  return preset && { preset: preset.id, amount: preset.amount, rate: preset.rate, years: preset.years };
}

/**
 * Loan page: the shared EMI calculator, prefilled with this loan's example values
 * (matching chip selected). Its call-back button scrolls to this page's form and
 * prefills the loan type and amount.
 */
export function LoanEmi({ slug, emi }: { slug: string; emi: LoanPage["emi"] }) {
  const { title } = emiCalculator;

  return (
    <section
      id="emi"
      aria-labelledby="emi-title"
      className="bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <Reveal className="mx-auto flex max-w-[640px] flex-col items-center text-center">
          <SectionLabel>{emiCalculator.label}</SectionLabel>
          <h2 id="emi-title" className="mt-6 display-m text-text-hi">
            {title.before} <span className="accent">{title.accent}</span>{" "}
            {title.after}
          </h2>
          <p className="mt-5 max-w-[46ch] text-text-md">{emiCalculator.sub}</p>
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-[1120px] md:mt-14">
          <EmiCalculator start={startValues(emi)} loanSlug={slug} enquiryOnPage />
        </Reveal>
      </div>
    </section>
  );
}
