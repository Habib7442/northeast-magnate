"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import {
  AnimatePresence,
  LazyMotion,
  useReducedMotion,
  type Transition,
} from "motion/react";
import { Check } from "lucide-react";
import { EASE_ASCENT } from "@/lib/motion";

/** layoutId (the sliding tab pill) needs Motion's layout features; loaded lazily. */
const loadFeatures = () =>
  import("@/components/motion/layout-features").then((mod) => mod.default);

const SPRING: Transition = { type: "spring", stiffness: 400, damping: 32 };
const INSTANT: Transition = { duration: 0 };

/**
 * Salaried / self-employed tabs (same gold sliding pill as the loan-type tabs),
 * then a two-column checklist. Switching tabs cross-fades the list (opacity only).
 */
export function DocumentTabs({
  tabs,
  lists,
}: {
  tabs: readonly [string, string];
  lists: readonly [readonly string[], readonly string[]];
}) {
  const reduced = useReducedMotion() ?? false;
  const [active, setActive] = useState<0 | 1>(0);
  const fade: Transition = reduced
    ? INSTANT
    : { duration: 0.25, ease: EASE_ASCENT };

  return (
    <LazyMotion features={loadFeatures} strict>
      <div
        role="group"
        aria-label="Show documents for"
        className="inline-flex rounded-full border border-gold-line bg-ink-850 p-1"
      >
        {tabs.map((label, i) => {
          const isActive = i === active;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={isActive}
              aria-controls="document-list"
              onClick={() => setActive(i as 0 | 1)}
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

      <div id="document-list" aria-live="polite" className="mt-8">
        <AnimatePresence mode="wait" initial={false}>
          <m.ul
            key={active}
            aria-label={tabs[active]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={fade}
            className="grid border-t border-gold-line md:grid-cols-2 md:gap-x-10"
          >
            {lists[active].map((doc) => (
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
          </m.ul>
        </AnimatePresence>
      </div>
    </LazyMotion>
  );
}
