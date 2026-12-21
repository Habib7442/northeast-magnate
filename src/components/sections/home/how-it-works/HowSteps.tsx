"use client";

import { useRef } from "react";
import * as m from "motion/react-m";
import { useInView, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight } from "lucide-react";
import { howItWorks } from "@/content/site";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { ButtonLink } from "@/components/ui/Button";
import { EASE_ASCENT, riseVariants, staggerVariants } from "@/lib/motion";

/** One reveal for the whole list, as with Reveal / RevealStagger. */
const VIEWPORT = { once: true, amount: 0.2 } as const;
const STAGGER = 0.12;
/** Whole connecting line, top to bottom. */
const LINE_DURATION = 1.4;
const LINE_DELAY = 0.2;

/** The gold fill fades in over the outline circle just after its step lands. */
function fillVariants(reduced: boolean): Variants {
  return {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: reduced
        ? { duration: 0 }
        : { delay: 0.25, duration: 0.5, ease: EASE_ASCENT },
    },
  };
}

/**
 * The four steps. Each one fades and rises in (0.12s stagger, once) and its
 * number circle fills from outline to gold. A 1px line joins the circles: one
 * SVG segment per gap, drawn one after another (pathLength 0 → 1) so the whole
 * line takes 1.4s. Reduced motion: everything shown at once, line drawn.
 */
export function HowSteps() {
  const reduced = useReducedMotion() ?? false;
  const listRef = useRef<HTMLOListElement>(null);
  const inView = useInView(listRef, VIEWPORT);
  const { steps } = howItWorks;
  const segment = LINE_DURATION / (steps.length - 1);

  const item = riseVariants(20, 0.7, reduced);
  const fill = fillVariants(reduced);

  return (
    <div>
      <m.ol
        ref={listRef}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={staggerVariants(STAGGER, reduced)}
      >
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          const number = String(i + 1).padStart(2, "0");
          return (
            <m.li
              key={step.title}
              variants={item}
              className={`relative grid grid-cols-[48px_1fr] gap-x-5 md:gap-x-6 ${last ? "" : "pb-10 md:pb-12"}`}
            >
              {/* Line to the next circle: from 6px under this circle to 6px above the next. */}
              {!last && (
                <svg
                  aria-hidden
                  className="absolute top-[54px] h-[calc(100%-60px)] left-[23.5px] w-px overflow-visible"
                  preserveAspectRatio="none"
                  viewBox="0 0 1 100"
                >
                  <m.path
                    d="M0.5 0 V100"
                    fill="none"
                    stroke="rgba(228,205,150,0.35)"
                    strokeWidth={1}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: inView || reduced ? 1 : 0 }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : {
                            delay: LINE_DELAY + i * segment,
                            duration: segment,
                            ease: "linear",
                          }
                    }
                  />
                </svg>
              )}

              {/* Number circle: gold outline, gold-gradient fill fades in on top. */}
              <span
                aria-hidden
                className="relative grid size-12 place-items-center rounded-full border border-gold-300/70 font-serif text-[1.35rem] leading-none text-gold-300"
              >
                {number}
                <m.span
                  variants={fill}
                  className="absolute -inset-px grid place-items-center rounded-full bg-[image:var(--gold-grad)] text-ink-950"
                >
                  {number}
                </m.span>
              </span>

              <div className="pt-2">
                <h3 className="display-s text-text-hi">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[46ch] text-text-md">{step.body}</p>
              </div>
            </m.li>
          );
        })}
      </m.ol>

      <m.div
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={item}
        className="mt-12 flex flex-col items-stretch gap-5 pl-0 sm:flex-row sm:items-center sm:gap-7 md:pl-[72px]"
      >
        <ButtonLink href={howItWorks.primaryCta.href}>
          {howItWorks.primaryCta.label}{" "}
          <ArrowRight size={18} strokeWidth={1.5} />
        </ButtonLink>
        <WhatsAppLink className="link-underline self-center font-medium whitespace-nowrap text-gold-100">
          {howItWorks.secondaryCta.label}
        </WhatsAppLink>
      </m.div>
    </div>
  );
}
