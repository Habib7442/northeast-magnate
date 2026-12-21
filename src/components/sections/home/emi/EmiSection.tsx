import { emiCalculator } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EmiCalculator } from "@/components/sections/shared/emi/EmiCalculator";

/**
 * Home section 04: EMI calculator. Centred header (Reveal), then the calculator
 * card (Reveal). Top padding comes from the section above, so the gap between
 * home sections is one clamp(80px, 12vh, 160px).
 */
export function EmiSection() {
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
          <EmiCalculator />
        </Reveal>
      </div>
    </section>
  );
}
