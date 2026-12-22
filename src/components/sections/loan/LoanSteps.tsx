import { howItWorks, loanPageCopy as copy } from "@/content/site";
import { Reveal, RevealStagger } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Loan page: the home page's four steps, compact. A row of four from md (a 1px
 * gold line joins the numbered circles), stacked with a vertical line on phones.
 * The line is static; the steps fade and rise in one after another, once.
 */
export function LoanSteps() {
  const { title, steps } = howItWorks;

  return (
    <section
      aria-labelledby="steps-title"
      className="bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <Reveal>
          <SectionLabel>{copy.steps.label}</SectionLabel>
          <h2 id="steps-title" className="mt-6 display-m text-text-hi">
            {title.before} <span className="accent">{title.accent}</span>
          </h2>
        </Reveal>

        <RevealStagger
          as="ol"
          stagger={0.1}
          className="mt-10 grid md:mt-14 md:grid-cols-4 md:gap-x-8"
        >
          {steps.map((step, i) => {
            const last = i === steps.length - 1;
            const number = String(i + 1).padStart(2, "0");
            return (
              <div
                key={step.title}
                className={`relative grid grid-cols-[48px_1fr] gap-x-5 md:block ${last ? "" : "pb-9 md:pb-0"}`}
              >
                {!last && (
                  <span
                    aria-hidden
                    className="absolute top-[56px] bottom-2 left-[23.5px] w-px bg-gold-300/35 md:top-[23.5px] md:right-[-24px] md:bottom-auto md:left-[56px] md:h-px md:w-auto"
                  />
                )}
                <span
                  aria-hidden
                  className="grid size-12 place-items-center rounded-full bg-[image:var(--gold-grad)] font-serif text-[1.35rem] leading-none text-ink-950"
                >
                  {number}
                </span>
                <div className="pt-2 md:pt-6">
                  <h3 className="font-serif text-[1.375rem] leading-[1.15] tracking-[-0.01em] text-text-hi">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-text-md">
                    {step.body}
                  </p>
                </div>
              </div>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
