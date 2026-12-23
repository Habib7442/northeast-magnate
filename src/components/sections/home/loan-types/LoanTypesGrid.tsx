"use client";

import * as m from "motion/react-m";
import {
  AnimatePresence,
  LazyMotion,
  useReducedMotion,
  type Transition,
  type Variants,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import {
  existingLoanCards,
  existingLoanHref,
  loanCardPhrases,
  loanCardWidgets,
  loanTypeTabs,
  loanTypes,
  loanTypesSection,
  type LoanName,
} from "@/content/site";
import { EASE_ASCENT, staggerVariants } from "@/lib/motion";
import { ExistingLoanInfoCard } from "./ExistingLoanInfoCard";
import { LoanCard } from "./LoanCard";
import { LOAN_MEDIA as MEDIA } from "./media";
import { LoanHelpCard } from "./LoanHelpCard";

/** Layout animations (layoutId, layout) need Motion's `domLayout` features; they load
 *  lazily for this section only. The rest of the site stays on `domAnimation`. */
const loadFeatures = () =>
  import("./motion-features").then((mod) => mod.default);

type TabId = (typeof loanTypeTabs)[number]["id"];

/** Leaving cards: fade + scale to 0.96. */
const EXIT = {
  opacity: 0,
  scale: 0.96,
  transition: { duration: 0.3, ease: EASE_ASCENT },
};
const EXIT_REDUCED = { opacity: 0, transition: { duration: 0 } };

const SPRING: Transition = { type: "spring", stiffness: 400, damping: 32 };
const INSTANT: Transition = { duration: 0 };

/**
 * Card variants. "hidden" → "show" is the RevealStagger entrance (fade + rise 20px,
 * staggered 0.06s by the list). After a filter change, new cards use "enter"
 * (fade + rise 12px). Leaving cards use EXIT.
 */
function cardVariants(reduced: boolean): Variants {
  return {
    hidden: { opacity: 0, y: 20 },
    enter: { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: reduced ? INSTANT : { duration: 0.7, ease: EASE_ASCENT },
    },
  };
}

type GridCard = {
  id: string;
  number: string;
  name: LoanName;
  href: string;
  total: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** New-loan cards: "01 / 08"… */
const LOAN_CARDS: readonly GridCard[] = loanTypes.map((loan) => ({
  id: loan.slug,
  number: loan.number,
  name: loan.name,
  href: `/loans/${loan.slug}`,
  total: pad(loanTypes.length),
}));

/** Existing-loan cards: "01 / 02", each opening its tab of /loans/existing-loan. */
const EXISTING_CARDS: readonly GridCard[] = existingLoanCards.map((card) => ({
  id: card.id,
  number: card.number,
  name: card.name,
  href: existingLoanHref(card.tab),
  total: pad(existingLoanCards.length),
}));

const ITEM_CLS = "w-[78vw] shrink-0 snap-start md:w-auto";

/**
 * Loan cards with filter tabs (home section 02 and /loans). Phones: a scroll-snap
 * swipe row of 4:5 cards; md: 2 columns; lg: 3 columns (8 loans + the "Not sure"
 * card make a 3 × 3 grid). The "Existing loan" tab shows the two takeover cards
 * and an info card instead.
 */
export function LoanTypesGrid({ cta }: { cta: string }) {
  const reduced = useReducedMotion() ?? false;
  const [tab, setTab] = useState<TabId>("all");
  const [filtered, setFiltered] = useState(false);

  const active = loanTypeTabs.find((t) => t.id === tab) ?? loanTypeTabs[0];
  const existing = active.id === "existing";
  const slugs: readonly string[] | null = active.slugs;
  const visible = existing
    ? EXISTING_CARDS
    : LOAN_CARDS.filter((card) => slugs === null || slugs.includes(card.id));
  const variants = cardVariants(reduced);

  /* Phones: the swipe row always starts at card one after a tab change. Reset before
     the change (so layout animations measure from the start) and again after it
     renders, because scroll-snap re-snaps to the previously snapped card otherwise. */
  const rowRef = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    rowRef.current?.scrollTo({ left: 0, behavior: "instant" });
  }, [tab]);

  const select = (id: TabId) => {
    if (id === tab) return;
    rowRef.current?.scrollTo({ left: 0, behavior: "instant" });
    setFiltered(true);
    setTab(id);
  };

  return (
    <LazyMotion features={loadFeatures} strict>
      {/* Tab switcher: a pill track; the active tab's background slides (layoutId). */}
      <div className="no-scrollbar -mx-[var(--gutter)] mt-10 flex overflow-x-auto px-[var(--gutter)] md:mt-12">
        <div
          role="group"
          aria-label="Filter loan types"
          className="mx-auto inline-flex shrink-0 rounded-full border border-gold-line bg-ink-850 p-1"
        >
          {loanTypeTabs.map((t) => {
            const isActive = t.id === tab;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={isActive}
                aria-controls="loan-cards"
                onClick={() => select(t.id)}
                className={`relative isolate rounded-full px-3 py-2 text-[13px] font-medium whitespace-nowrap min-[400px]:px-4 sm:px-5 sm:text-sm transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 ${
                  isActive ? "text-text-hi" : "text-text-md hover:text-text-hi"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="loan-tab-pill"
                    aria-hidden
                    className="absolute inset-0 -z-10"
                    transition={reduced ? INSTANT : SPRING}
                    style={{
                      borderRadius: 9999,
                      border: "1px solid transparent",
                      background:
                        "linear-gradient(#1f1f24, #1f1f24) padding-box, var(--gold-grad) border-box",
                      boxShadow: "0 0 20px rgba(228, 205, 150, 0.15)",
                    }}
                  />
                )}
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards: phones a scroll-snap swipe row, md 2 columns, lg 3 columns. */}
      <m.ul
        ref={rowRef}
        id="loan-cards"
        // The row scrolls horizontally on phones; layout animations must account for it.
        layoutScroll
        className="no-scrollbar relative -mx-[var(--gutter)] mt-8 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-5 overflow-x-auto md:gap-6 px-[var(--gutter)] md:mx-0 md:mt-10 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3"
        initial="hidden"
        whileInView="show"
        // Reveal once the list's top is 15% up from the bottom of the viewport. A
        // ratio (e.g. 0.2) can't be reached when the 2-column list (5 rows) is far
        // taller than a short viewport (landscape phones, small laptop windows).
        viewport={{ once: true, amount: "some", margin: "0px 0px -15% 0px" }}
        variants={staggerVariants(0.06, reduced)}
      >
        <AnimatePresence mode="popLayout">
          {visible.map((card) => {
            const media = MEDIA[card.id];
            const widget = loanCardWidgets[card.id];
            if (!media || !widget) return null;
            return (
              <m.li
                key={card.id}
                layout={!reduced}
                initial={filtered ? "enter" : undefined}
                // After a filter change the list's one-time in-view state no longer
                // propagates to newly mounted cards, so they animate to "show" themselves.
                animate={filtered ? "show" : undefined}
                // An exit *label* would make each card control its own variants and stop it
                // inheriting "hidden"/"show" from the list, so exit is an object.
                exit={reduced ? EXIT_REDUCED : EXIT}
                variants={variants}
                transition={{ layout: reduced ? INSTANT : SPRING }}
                className={ITEM_CLS}
              >
                <LoanCard
                  loan={card}
                  href={card.href}
                  media={media}
                  phrase={loanCardPhrases[card.id] ?? ""}
                  widget={widget}
                  total={card.total}
                  cta={cta}
                  reduced={reduced}
                />
              </m.li>
            );
          })}
          {/* Not a loan: always last. New-loan tabs get the "Not sure" card; the
              existing-loan tab gets the three-services card. */}
          <m.li
            key={existing ? "existing-info" : "loan-help"}
            layout={!reduced}
            initial={filtered ? "enter" : undefined}
            animate={filtered ? "show" : undefined}
            exit={reduced ? EXIT_REDUCED : EXIT}
            variants={variants}
            transition={{ layout: reduced ? INSTANT : SPRING }}
            className={ITEM_CLS}
          >
            {existing ? <ExistingLoanInfoCard /> : <LoanHelpCard />}
          </m.li>
        </AnimatePresence>
      </m.ul>

      {/* "All" tab: a quiet pointer to the existing-loan tab. */}
      {tab === "all" && (
        <p className="mt-6 text-center md:mt-8">
          <button
            type="button"
            onClick={() => select("existing")}
            aria-controls="loan-cards"
            className="link-underline inline-flex items-center gap-2 text-[15px] text-text-md transition-colors duration-300 hover:text-gold-100 focus-visible:text-gold-100"
          >
            {loanTypesSection.existingNote}{" "}
            <span aria-hidden className="text-gold-300">
              →
            </span>
          </button>
        </p>
      )}
    </LazyMotion>
  );
}
