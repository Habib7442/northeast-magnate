"use client";

import Link from "next/link";
import * as m from "motion/react-m";
import {
  AnimatePresence,
  animate,
  type Transition,
  type Variants,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, Calculator } from "lucide-react";
import type { LoanCardWidget } from "@/content/site";
import { EASE_ASCENT } from "@/lib/motion";

/* The widget shows only while its card is hovered (fine pointers) or has keyboard
   focus: "on" fades it in and slides it down 12px (0.4s); "off" fades it out
   (0.25s). Children (bars, progress) inherit the labels, so they refill on every
   hover. Reduced motion: instant, no movement. */
function widgetVariants(reduced: boolean): Variants {
  return {
    off: {
      opacity: 0,
      y: reduced ? 0 : -12,
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.25, ease: "easeOut" },
    },
    on: {
      opacity: 1,
      y: 0,
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.4, ease: EASE_ASCENT },
    },
  };
}

/** Bars and progress fill from 0 (scaleX / scaleY) each time the widget shows. They
 *  reset to 0 only after the 0.25s fade-out, so the fade never shows them shrink. */
function fillVariants(axis: "x" | "y", reduced: boolean, index = 0): Variants {
  const on: Transition = reduced
    ? { duration: 0 }
    : { delay: 0.2 + index * 0.08, duration: 0.8, ease: EASE_ASCENT };
  const off: Transition = { delay: reduced ? 0 : 0.25, duration: 0 };
  return axis === "x"
    ? { off: { scaleX: 0, transition: off }, on: { scaleX: 1, transition: on } }
    : {
        off: { scaleY: 0, transition: off },
        on: { scaleY: 1, transition: on },
      };
}

const rupees = (value: number) =>
  `₹ ${Math.round(value).toLocaleString("en-IN")}`;

/**
 * Shows the final value by default (also what the server renders). Each time the
 * widget shows (`play`), it counts up from 0 (0.8s). When it hides, or with
 * reduced motion, the final value stays.
 */
function CountUp({
  value,
  reduced,
  play,
}: {
  value: number;
  reduced: boolean;
  play: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !play) return;
    el.textContent = rupees(0);
    const controls = animate(0, value, {
      duration: 0.8,
      delay: 0.15,
      ease: EASE_ASCENT,
      onUpdate: (v) => {
        el.textContent = rupees(v);
      },
    });
    return () => {
      controls.stop();
      el.textContent = rupees(value);
    };
  }, [play, reduced, value]);

  return (
    <span
      ref={ref}
      className="display-s leading-none tabular-nums text-gold-grad"
    >
      {rupees(value)}
    </span>
  );
}

/** Cycles its words every 2.5s while the widget shows. Reduced motion: stays on the first word. */
function CyclingWord({
  words,
  reduced,
  play,
}: {
  words: readonly string[];
  reduced: boolean;
  play: boolean;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced || !play) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      2500,
    );
    return () => window.clearInterval(id);
  }, [play, reduced, words.length]);

  const word = reduced ? words[0] : words[index];

  return (
    <span className="relative inline-block min-w-[6.5em] overflow-hidden align-bottom">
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
  play,
  loop,
}: {
  widget: LoanCardWidget;
  reduced: boolean;
  play: boolean;
  loop: boolean;
}) {
  switch (widget.kind) {
    case "amount":
      return (
        <>
          <p className={LABEL}>{widget.label}</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <CountUp value={widget.amount} reduced={reduced} play={play} />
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
            <CyclingWord
              words={widget.words}
              reduced={reduced}
              play={play && loop}
            />
          </p>
        </>
      );
    case "emi":
      return (
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className={LABEL}>{widget.label}</p>
            <p className="mt-2 flex items-baseline gap-1.5">
              <CountUp value={widget.amount} reduced={reduced} play={play} />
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
 * Floating glass widget on a loan card (sample illustration). Hidden by default;
 * `active` (card hovered with a fine pointer, or keyboard focus inside it) shows
 * it. Positioned by the card. `loop={false}` keeps the cycling word on its first
 * word (for widgets that stay on screen, like the loan page hero).
 */
export function LoanWidget({
  widget,
  reduced,
  active,
  loop = true,
}: {
  widget: LoanCardWidget;
  reduced: boolean;
  active: boolean;
  loop?: boolean;
}) {
  return (
    <m.div
      data-widget
      initial="off"
      animate={active ? "on" : "off"}
      variants={widgetVariants(reduced)}
      className="rounded-[20px] border border-gold-line bg-[rgba(16,16,19,0.72)] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(251,245,228,0.07)] backdrop-blur-[10px]"
    >
      <WidgetBody
        widget={widget}
        reduced={reduced}
        play={active}
        loop={loop}
      />
    </m.div>
  );
}
