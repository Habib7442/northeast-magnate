import type { Metadata } from "next";
import { emiCalculator, seo } from "@/content/site";
import { defaultOgImage } from "@/lib/seo";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EmiCalculator } from "@/components/sections/shared/emi/EmiCalculator";

export const metadata: Metadata = {
  title: seo.emiCalculator.title,
  description: seo.emiCalculator.description,
  alternates: { canonical: "/emi-calculator" },
  openGraph: {
    title: seo.emiCalculator.title,
    description: seo.emiCalculator.description,
    url: "/emi-calculator",
    images: [defaultOgImage],
  },
};

/** Standalone EMI calculator (PRD F3): its own page header, same component as the home section. */
export default function EmiCalculatorPage() {
  const { title } = emiCalculator;

  return (
    <section
      aria-labelledby="emi-page-title"
      className="bg-ink-950 pt-[calc(var(--header-h)+clamp(48px,8vh,96px))] pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <Reveal className="mx-auto flex max-w-[720px] flex-col items-center text-center">
          <SectionLabel>{emiCalculator.label}</SectionLabel>
          <h1 id="emi-page-title" className="mt-6 display-l text-text-hi">
            {title.before} <span className="accent">{title.accent}</span>{" "}
            {title.after}
          </h1>
          <p className="mt-5 max-w-[46ch] text-text-md">{emiCalculator.sub}</p>
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-[1120px] md:mt-14">
          <EmiCalculator />
        </Reveal>
      </div>
    </section>
  );
}
