"use client";

import { useReducedMotion } from "motion/react";
import {
  existingLoanCards,
  loanCardLink,
  loanCardPhrases,
  loanCardWidgets,
  loanPageCopy as copy,
  loanTypes,
  loanTypesSection,
} from "@/content/site";
import { Reveal, RevealStagger } from "@/components/motion/Reveal";
import { LoanCard } from "@/components/sections/home/loan-types/LoanCard";
import { LOAN_MEDIA } from "@/components/sections/home/loan-types/media";

/** Swipe row (78vw / 46vw) below lg, then 3 columns inside a 1000px wrapper. */
const SIZES = "(min-width: 1024px) 320px, (min-width: 768px) 46vw, 78vw";

/**
 * Loan page: three related loans, with the home page's card (hover widgets on
 * desktop), a little smaller. Never includes the current loan.
 */
export function OtherLoans({
  current,
  related,
}: {
  current: string;
  related: readonly string[];
}) {
  const reduced = useReducedMotion() ?? false;
  const cards = related
    .filter((id) => id !== current)
    .flatMap((id) => {
      const link = loanCardLink(id);
      return link ? [{ id, ...link }] : [];
    });
  // "01 / 08" for loan types, "01 / 02" for the existing-loan cards.
  const totalFor = (id: string) =>
    String(
      loanTypes.some((l) => l.slug === id) ? loanTypes.length : existingLoanCards.length,
    ).padStart(2, "0");

  return (
    <section
      aria-labelledby="other-loans-title"
      className="overflow-hidden bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <div className="mx-auto lg:max-w-[1000px]">
          <Reveal>
            {/* The section label is the heading here (styled like SectionLabel). */}
            <h2
              id="other-loans-title"
              className="label flex items-center gap-3 text-text-md lg:justify-center"
            >
              <span aria-hidden className="size-1.5 shrink-0 bg-gold-300" />
              {copy.otherLoans.label}
            </h2>
          </Reveal>

          <RevealStagger
            as="ul"
            className="no-scrollbar -mx-[var(--gutter)] mt-8 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:grid lg:snap-none lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0"
            itemClassName="w-[78vw] shrink-0 snap-start md:w-[46vw] lg:w-auto"
          >
            {cards.map((card) => {
              const media = LOAN_MEDIA[card.id];
              const widget = loanCardWidgets[card.id];
              if (!media || !widget) return null;
              return (
                <LoanCard
                  key={card.id}
                  loan={card}
                  href={card.href}
                  media={media}
                  phrase={loanCardPhrases[card.id] ?? ""}
                  widget={widget}
                  total={totalFor(card.id)}
                  cta={loanTypesSection.cardCta}
                  reduced={reduced}
                  sizes={SIZES}
                />
              );
            })}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
