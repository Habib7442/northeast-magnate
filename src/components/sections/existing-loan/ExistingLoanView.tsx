"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import * as m from "motion/react-m";
import { LazyMotion, useReducedMotion, type Transition } from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  consultationHref,
  existingLoanPage as page,
  loanPageCopy as copy,
  type ExistingLoanTab,
} from "@/content/site";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HeroIntro, HeroItem } from "@/components/sections/home/hero/HeroIntro";
import { LoanHeroBeam } from "@/components/sections/loan/LoanHeroBeam";
import { LoanHeroCard } from "@/components/sections/loan/LoanHeroCard";

/** layoutId (the sliding tab pill) needs Motion's layout features; loaded lazily. */
const loadFeatures = () =>
  import("@/components/motion/layout-features").then((mod) => mod.default);

const SPRING: Transition = { type: "spring", stiffness: 400, damping: 32 };
const INSTANT: Transition = { duration: 0 };

const TABS: readonly ExistingLoanTab[] = ["home", "lap"];

/**
 * /loans/existing-loan: the hero (text, the "Existing Home Loan" / "Existing LAP"
 * tabs, and the tab's photo card) and the active tab's sections below it.
 *
 * Both panels are rendered on the server and passed in; only the active one is
 * mounted, so ids such as #enquire and #documents stay unique. The two panels
 * have the same structure, so switching tabs updates their content in place
 * (sections already revealed stay visible). The tab is mirrored in the URL
 * (?tab=home|lap) with history.replaceState: no server round trip.
 *
 * WAI-ARIA tabs with roving focus (Left/Right, Home/End), the same gold sliding
 * pill as the loan-type tabs.
 */
export function ExistingLoanView({
  initialTab,
  panels,
}: {
  initialTab: ExistingLoanTab;
  panels: Record<ExistingLoanTab, ReactNode>;
}) {
  const reduced = useReducedMotion() ?? false;
  const [tab, setTab] = useState<ExistingLoanTab>(initialTab);
  const id = useId();
  const tabId = (t: ExistingLoanTab) => `${id}-tab-${t}`;
  const panelId = `${id}-panel`;
  const tabRefs = useRef<Partial<Record<ExistingLoanTab, HTMLButtonElement | null>>>({});
  const active = page.tabs[tab];
  const whatsappPrefill = page.whatsappPrefill.replace("{loan}", active.formName);

  const select = (next: ExistingLoanTab, focus = false) => {
    if (focus) tabRefs.current[next]?.focus();
    if (next === tab) return;
    setTab(next);
    const params = new URLSearchParams(window.location.search);
    params.set("tab", next);
    window.history.replaceState(null, "", `?${params.toString()}`);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = TABS.indexOf(tab);
    const n = TABS.length;
    const next =
      e.key === "ArrowRight"
        ? TABS[(i + 1) % n]
        : e.key === "ArrowLeft"
          ? TABS[(i - 1 + n) % n]
          : e.key === "Home"
            ? TABS[0]
            : e.key === "End"
              ? TABS[n - 1]
              : undefined;
    if (!next) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <LazyMotion features={loadFeatures} strict>
      <section
        aria-labelledby="loan-title"
        className="relative isolate overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+clamp(32px,6vh,64px))] pb-[clamp(64px,10vh,120px)] lg:flex lg:min-h-[80svh] lg:items-center lg:pb-[clamp(48px,7vh,80px)]"
      >
        <LoanHeroBeam />

        <div className="site-container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <HeroIntro className="lg:col-span-5">
            <HeroItem as="nav" aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 font-mono text-[12px] tracking-[0.04em] text-text-lo">
                <li>
                  <Link
                    href={copy.breadcrumbRoot.href}
                    className="transition-colors duration-300 hover:text-gold-100"
                  >
                    {copy.breadcrumbRoot.label}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href={page.path} aria-current="page" className="text-text-md">
                    {page.breadcrumb}
                  </Link>
                </li>
              </ol>
            </HeroItem>

            <HeroItem className="mt-8">
              <SectionLabel>{page.label}</SectionLabel>
            </HeroItem>

            <h1 id="loan-title" className="mt-5 display-l text-text-hi">
              <HeroItem as="span" className="block">
                {page.headline.before} <span className="accent">{page.headline.accent}</span>{" "}
                {page.headline.after}
              </HeroItem>
            </h1>

            <HeroItem as="p" className="mt-5 max-w-[48ch] body-l text-text-md">
              {page.sub}
            </HeroItem>

            <HeroItem className="mt-8">
              <p id={`${id}-tabs-label`} className="label text-[11px] text-text-lo">
                {page.tabsLabel}
              </p>
              <div className="no-scrollbar -mx-[var(--gutter)] mt-3 flex overflow-x-auto px-[var(--gutter)]">
                <div
                  role="tablist"
                  aria-labelledby={`${id}-tabs-label`}
                  className="inline-flex shrink-0 rounded-full border border-gold-line bg-ink-850 p-1"
                >
                  {TABS.map((t) => {
                    const isActive = t === tab;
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
                        className={`relative isolate rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 sm:px-5 ${
                          isActive ? "text-text-hi" : "text-text-md hover:text-text-hi"
                        }`}
                      >
                        {isActive && (
                          <m.span
                            layoutId="existing-loan-tab-pill"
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
                        {page.tabs[t].label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </HeroItem>

            <HeroItem className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink href={consultationHref(active.cardId)}>
                {copy.primaryCta.label} <ArrowRight size={18} strokeWidth={1.5} />
              </ButtonLink>
              <WhatsAppLink
                prefill={whatsappPrefill}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold whitespace-nowrap text-text-hi transition-colors duration-300 hover:border-gold-500/40"
              >
                <WhatsAppIcon /> {copy.secondaryCta.label}
              </WhatsAppLink>
            </HeroItem>
          </HeroIntro>

          <div className="lg:col-span-7">
            {/* Keyed by tab: the new photo replaces the old one outright (no
                cross-fade of two large images). */}
            <LoanHeroCard key={tab} slug={active.cardId} />
            <p className="label mt-3 text-[10px] text-text-lo">
              {copy.sampleCaption}
            </p>
          </div>
        </div>
      </section>

      <div role="tabpanel" id={panelId} aria-labelledby={tabId(tab)}>
        {panels[tab]}
      </div>
    </LazyMotion>
  );
}
