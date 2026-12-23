"use client";

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import * as m from "motion/react-m";
import { LazyMotion, useReducedMotion, type Transition } from "motion/react";
import { enquiryLoanOptions, freeConsultationPage as page } from "@/content/site";
import { ConsultationForm, type ConsultationMode } from "@/components/forms/ConsultationForm";

/** layoutId (the sliding tab pill) needs Motion's layout features; loaded lazily. */
const loadFeatures = () =>
  import("@/components/motion/layout-features").then((mod) => mod.default);

const SPRING: Transition = { type: "spring", stiffness: 400, damping: 32 };
const INSTANT: Transition = { duration: 0 };
const MODES: readonly ConsultationMode[] = ["callback", "appointment"];
const LOAN_VALUES = new Set([...enquiryLoanOptions().map((o) => o.value), "other"]);

const noopSubscribe = () => () => {};
const readSearch = () => window.location.search;

/**
 * The two consultation forms behind gold sliding-pill tabs ("Call me now",
 * "Book an appointment"), in a large glass-style panel (no backdrop blur).
 *
 * The page stays static: `?mode=appointment` and `?loan=<slug>` (from the
 * site's CTAs) are read in the browser after load. Switching tabs mirrors the
 * mode in the URL with history.replaceState. WAI-ARIA tabs with roving focus.
 */
export function ConsultationTabs() {
  const id = useId();
  const reduced = useReducedMotion() ?? false;
  const search = useSyncExternalStore(noopSubscribe, readSearch, () => "");
  const params = new URLSearchParams(search);
  const urlMode: ConsultationMode = params.get("mode") === "appointment" ? "appointment" : "callback";
  const urlLoan = params.get("loan") ?? "";
  const loan = LOAN_VALUES.has(urlLoan) ? urlLoan : "";

  const [picked, setPicked] = useState<ConsultationMode | null>(null);
  const mode = picked ?? urlMode;
  const tabRefs = useRef<Partial<Record<ConsultationMode, HTMLButtonElement | null>>>({});

  const tabId = (t: ConsultationMode) => `${id}-tab-${t}`;
  const panelId = `${id}-panel`;

  const select = (t: ConsultationMode) => {
    setPicked(t);
    const url = new URL(window.location.href);
    if (t === "appointment") url.searchParams.set("mode", t);
    else url.searchParams.delete("mode");
    window.history.replaceState(window.history.state, "", url);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = MODES.indexOf(mode);
    const next =
      e.key === "ArrowRight"
        ? MODES[(i + 1) % MODES.length]
        : e.key === "ArrowLeft"
          ? MODES[(i - 1 + MODES.length) % MODES.length]
          : e.key === "Home"
            ? MODES[0]
            : e.key === "End"
              ? MODES[MODES.length - 1]
              : undefined;
    if (!next) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="relative isolate overflow-hidden rounded-[28px] border border-gold-line bg-[rgba(16,16,19,0.6)] p-5 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] sm:p-8 md:p-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[320px] bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(228,205,150,0.07),transparent_75%)]"
      />

      <p id={`${id}-tabs-label`} className="sr-only">
        {page.tabs.label}
      </p>
      <LazyMotion features={loadFeatures} strict>
        <div
          role="tablist"
          aria-labelledby={`${id}-tabs-label`}
          className="inline-flex max-w-full rounded-full border border-gold-line bg-ink-850 p-1"
        >
          {MODES.map((t) => {
            const isActive = t === mode;
            return (
              <button
                key={t}
                ref={(el) => {
                  tabRefs.current[t] = el;
                }}
                type="button"
                role="tab"
                id={tabId(t)}
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => select(t)}
                onKeyDown={onKeyDown}
                className={`relative isolate rounded-full px-4 py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 sm:px-6 sm:text-[15px] ${
                  isActive ? "text-text-hi" : "text-text-md hover:text-text-hi"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId={`${id}-pill`}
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
                {page.tabs[t]}
              </button>
            );
          })}
        </div>
      </LazyMotion>

      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(mode)}
        tabIndex={0}
        className="mt-8 focus-visible:outline-none md:mt-10"
      >
        {/* Keyed by mode and loan: each tab is its own form, and a loan read from
            the URL after load preselects the dropdown. */}
        <ConsultationForm key={`${mode}-${loan}`} mode={mode} loan={loan} />
      </div>
    </div>
  );
}
