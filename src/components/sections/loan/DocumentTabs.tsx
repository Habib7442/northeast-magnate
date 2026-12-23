"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import * as m from "motion/react-m";
import {
  AnimatePresence,
  LazyMotion,
  useReducedMotion,
  type Transition,
} from "motion/react";
import { Check } from "lucide-react";
import type { DocumentList } from "@/content/site";
import { EASE_ASCENT } from "@/lib/motion";

/** layoutId (the sliding tab pill) needs Motion's layout features; loaded lazily. */
const loadFeatures = () =>
  import("@/components/motion/layout-features").then((mod) => mod.default);

const SPRING: Transition = { type: "spring", stiffness: 400, damping: 32 };
const INSTANT: Transition = { duration: 0 };

/** Two-column checklist with hairline rows. */
function Checklist({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((doc) => (
        <li
          key={doc}
          className="flex items-center gap-4 border-b border-gold-line py-4"
        >
          <span className="grid size-7 shrink-0 place-items-center rounded-full border border-gold-300/40 text-gold-300">
            <Check size={14} strokeWidth={1.75} aria-hidden />
          </span>
          <span className="text-[15px] text-text-hi">{doc}</span>
        </li>
      ))}
    </>
  );
}

const LIST_CLS = "grid border-t border-gold-line md:grid-cols-2 md:gap-x-10";

/**
 * One list: just the checklist (no tabs). Two lists (e.g. Salaried /
 * Self-employed): tabs with the same gold sliding pill as the loan-type tabs,
 * then the checklist. Switching tabs cross-fades the list (opacity only).
 *
 * WAI-ARIA tabs: a tablist of tabs with aria-selected, each tied to the one
 * visible tabpanel. Roving focus: only the selected tab is in the Tab order;
 * Left/Right arrows (wrapping), Home and End move to a tab and select it.
 */
export function DocumentTabs({ lists }: { lists: readonly DocumentList[] }) {
  if (lists.length < 2) {
    return (
      <ul aria-label={lists[0]?.label} className={LIST_CLS}>
        <Checklist items={lists[0]?.items ?? []} />
      </ul>
    );
  }
  return <Tabs lists={lists} />;
}

function Tabs({ lists }: { lists: readonly DocumentList[] }) {
  const reduced = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const id = useId();
  const tabId = (i: number) => `${id}-tab-${i}`;
  const panelId = `${id}-panel`;
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setActive(i);
    tabRefs.current[i]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = lists.length - 1;
    const next =
      e.key === "ArrowRight"
        ? (active + 1) % lists.length
        : e.key === "ArrowLeft"
          ? (active - 1 + lists.length) % lists.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    select(next);
  };
  const fade: Transition = reduced
    ? INSTANT
    : { duration: 0.25, ease: EASE_ASCENT };

  return (
    <LazyMotion features={loadFeatures} strict>
      <div
        role="tablist"
        aria-label="Show documents for"
        className="inline-flex rounded-full border border-gold-line bg-ink-850 p-1"
      >
        {lists.map(({ label }, i) => {
          const isActive = i === active;
          return (
            <button
              key={label}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={tabId(i)}
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`relative isolate rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 sm:px-5 ${
                isActive ? "text-text-hi" : "text-text-md hover:text-text-hi"
              }`}
            >
              {isActive && (
                <m.span
                  layoutId="document-tab-pill"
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
              {label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(active)}
        tabIndex={0}
        className="mt-8 rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-300"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.ul
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fade}
            className={LIST_CLS}
          >
            <Checklist items={lists[active]?.items ?? []} />
          </m.ul>
        </AnimatePresence>
      </div>
    </LazyMotion>
  );
}
