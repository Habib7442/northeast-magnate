"use client";

import Link from "next/link";
import * as m from "motion/react-m";
import {
  AnimatePresence,
  animate,
  useInView,
  type Transition,
  type Variants,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, Calculator } from "lucide-react";
import type { LoanCardWidget } from "@/content/site";
import { EASE_ASCENT } from "@/lib/motion";

/* Variant labels match the card list: "hidden" (first reveal), "enter" (after a
   filter change), "show". The widget pops in 0.15s after its card. */
function popVariants(reduced: boolean): Variants {
  const from = { opacity: 0, y: 10, scale: 0.96 };
  return {
    hidden: from,
    enter: from,
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: reduced
        ? { duration: 0 }
        : { delay: 0.15, duration: 0.5, ease: EASE_ASCENT },
    },
  };
}

/** Bars and progress fill once from 0 (scaleX / scaleY), after the widget lands. */
function fillVariants(axis: "x" | "y", reduced: boolean, index = 0): Variants {
  const transition: Transition = reduced
    ? { duration: 0 }
    : { delay: 0.35 + index * 0.08, duration: 0.8, ease: EASE_ASCENT };
  return axis === "x"
    ? {
        hidden: { scaleX: 0 },
        enter: { scaleX: 0 },
        show: { scaleX: 1, transition },
      }
    : {
        hidden: { scaleY: 0 },
        enter: { scaleY: 0 },
        show: { scaleY: 1, transition },
      };
}

const rupees = (value: number) =>
  `₹ ${Math.round(value).toLocaleString("en-IN")}`;

/**
 * The final value is what the server renders and what shows by default. Only
 * when the number actually enters the viewport (and motion is allowed) does it
 * drop to 0 and count up once (0.8s). If the trigger never fires, or reduced
 * motion is on, the final value simply stays. Any interrupted run restores it.
 */
function CountUp({ value, reduced }: { value: number; reduced: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !inView) return;
    el.textContent = rupees(0);
    const controls = animate(0, value, {
      duration: 0.8,
      delay: 0.3,
      ease: EASE_ASCENT,
      onUpdate: (v) => {
        el.textContent = rupees(v);
      },
    });
    return () => {
      controls.stop();
      el.textContent = rupees(value);
    };
  }, [inView, reduced, value]);

  return (
    <span
      ref={ref}
      className="display-s leading-none tabular-nums text-gold-grad"
    >
      {rupees(value)}
    </span>
  );
}

/** Cycles its words every 2.5s while on screen. Reduced motion: stays on the first word. */
function CyclingWord({
  words,
  reduced,
}: {
  words: readonly string[];
  reduced: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced || !inView) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      2500,
    );
    return () => window.clearInterval(id);
  }, [inView, reduced, words.length]);

  const word = reduced ? words[0] : words[index];

  return (
    <span
      ref={ref}
      className="relative inline-block min-w-[6.5em] overflow-hidden align-bottom"
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={word}
          className="accent inline-block display-s leading-[1.1]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: EASE_ASCENT }}
        >
          {word}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

const LABEL = "label text-[10px] tracking-[0.16em] text-text-md";

function WidgetBody({
  widget,
  reduced,
}: {
  widget: LoanCardWidget;
  reduced: boolean;
}) {
  switch (widget.kind) {
    case "amount":
      return (
        <>
          <p className={LABEL}>{widget.label}</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <CountUp value={widget.amount} reduced={reduced} />
            <span className="rounded-full border border-[rgba(134,198,150,0.3)] bg-[rgba(134,198,150,0.12)] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-[#A9D8B4]">
              {widget.chip}
            </span>
          </div>
        </>
      );
    case "progress":
      return (
        <>
          <p className={LABEL}>{widget.label}</p>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-[rgba(243,238,226,0.1)]">
            <m.div
              className="h-full origin-left rounded-full bg-[image:var(--gold-grad)]"
              style={{ width: `${widget.percent}%` }}
              variants={fillVariants("x", reduced)}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <span className="text-[13px] text-text-hi">{widget.note}</span>
            <span className="label text-[11px] text-gold-300">
              {widget.percent}%
            </span>
          </div>
        </>
      );
    case "bars":
      return (
        <div className="flex items-end justify-between gap-4">
          <p className={LABEL}>{widget.label}</p>
          <div className="flex h-10 items-end gap-1.5" aria-hidden>
            {widget.heights.map((h, i) => (
              <m.span
                key={i}
                className="block w-2.5 origin-bottom rounded-[3px] bg-[image:var(--gold-grad)]"
                style={{ height: `${h * 100}%` }}
                variants={fillVariants("y", reduced, i)}
              />
            ))}
          </div>
        </div>
      );
    case "cycle":
      return (
        <>
          <p className={LABEL}>{widget.label}</p>
          <p className="mt-1.5">
            <CyclingWord words={widget.words} reduced={reduced} />
          </p>
        </>
      );
    case "emi":
      return (
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className={LABEL}>{widget.label}</p>
            <p className="mt-2 flex items-baseline gap-1.5">
              <CountUp value={widget.amount} reduced={reduced} />
              <span className="text-[13px] text-text-md">{widget.suffix}</span>
            </p>
          </div>
          <Link
            href={widget.calculator.href}
            aria-label={widget.calculator.label}
            className="pointer-events-auto relative grid size-9 shrink-0 place-items-center rounded-full border border-gold-line text-gold-300 transition-colors duration-300 hover:border-gold-500/40 hover:text-gold-100"
          >
            <Calculator size={16} strokeWidth={1.5} />
          </Link>
        </div>
      );
    case "rate":
      return (
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className={LABEL}>{widget.label}</p>
            <div className="mt-2.5 grid grid-cols-[2.25rem_1fr] items-center gap-x-2 gap-y-2">
              <span className="label text-[10px] text-text-lo">
                {widget.old}
              </span>
              <m.span
                className="block h-1.5 origin-left rounded-full bg-[rgba(184,177,162,0.35)]"
                variants={fillVariants("x", reduced, 0)}
              />
              <span className="label text-[10px] text-gold-300">
                {widget.new}
              </span>
              <m.span
                className="block h-1.5 w-[62%] origin-left rounded-full bg-[image:var(--gold-grad)]"
                variants={fillVariants("x", reduced, 1)}
              />
            </div>
          </div>
          <ArrowDown
            size={18}
            strokeWidth={1.5}
            className="shrink-0 text-gold-300"
            aria-hidden
          />
        </div>
      );
  }
}

/**
 * Floating glass widget on a loan card (sample illustration). Positioned by the
 * card; the wrapper there handles the CSS hover lift, this handles the pop-in.
 */
export function LoanWidget({
  widget,
  reduced,
}: {
  widget: LoanCardWidget;
  reduced: boolean;
}) {
  return (
    <m.div
      data-widget
      variants={popVariants(reduced)}
      className="rounded-[20px] border border-gold-line bg-[rgba(16,16,19,0.72)] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(251,245,228,0.07)] backdrop-blur-[10px]"
    >
      <WidgetBody widget={widget} reduced={reduced} />
    </m.div>
  );
}
