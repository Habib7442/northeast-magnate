"use client";

import * as m from "motion/react-m";
import { useReducedMotion, type Transition, type Variants } from "motion/react";
import { whyUs } from "@/content/site";
import { EASE_ASCENT } from "@/lib/motion";

/** Every bento animation plays once, when its card is 40% on screen. */
const VIEWPORT = { once: true, amount: 0.4 } as const;

function timing(reduced: boolean, t: Transition): Transition {
  return reduced ? { duration: 0 } : t;
}

/** Parent that only staggers its children. */
function group(reduced: boolean, stagger: number, delay = 0): Variants {
  return {
    hidden: {},
    show: {
      transition: reduced
        ? {}
        : { staggerChildren: stagger, delayChildren: delay },
    },
  };
}

/* ── Card B: lender types slide in from the right (0.06s stagger) ── */

export function LenderChips() {
  const reduced = useReducedMotion() ?? false;
  const chip: Variants = {
    hidden: { opacity: 0, x: 24 },
    show: {
      opacity: 1,
      x: 0,
      transition: timing(reduced, { duration: 0.5, ease: EASE_ASCENT }),
    },
  };

  return (
    <m.ul
      aria-label="Lender types"
      className="flex flex-wrap gap-2"
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={group(reduced, 0.06)}
    >
      {whyUs.lenders.chips.map((label) => (
        <m.li
          key={label}
          variants={chip}
          className="rounded-full border border-gold-line bg-ink-950/50 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-text-md"
        >
          {label}
        </m.li>
      ))}
    </m.ul>
  );
}

/* ── Card C: checks draw one by one (0.3s each, 0.25s apart); text lo → hi ── */

export function Checklist() {
  const reduced = useReducedMotion() ?? false;
  const draw: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: {
      pathLength: 1,
      opacity: 1,
      transition: timing(reduced, { duration: 0.3, ease: "easeOut" }),
    },
  };
  const brighten: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: timing(reduced, { duration: 0.3 }) },
  };

  return (
    <m.ul
      className="space-y-2.5"
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={group(reduced, 0.25, 0.15)}
    >
      {whyUs.paperwork.checklist.map((item) => (
        <m.li
          key={item}
          variants={group(reduced, 0)}
          className="flex items-center gap-3"
        >
          <span className="grid size-5 shrink-0 place-items-center rounded-full border border-gold-300/60">
            <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
              <m.path
                d="M3.5 8.5 6.6 11.4 12.5 4.8"
                fill="none"
                stroke="#E4CD96"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                variants={draw}
              />
            </svg>
          </span>
          {/* Two layers of the same text: the bright one fades in over the dim one. */}
          <span className="relative text-[15px]">
            <span className="text-text-lo">{item}</span>
            <m.span
              aria-hidden
              variants={brighten}
              className="absolute inset-0 text-text-hi"
            >
              {item}
            </m.span>
          </span>
        </m.li>
      ))}
    </m.ul>
  );
}

/* ── Card D: phone with the tracking timeline; steps appear one by one ── */

export function PhoneTimeline() {
  const reduced = useReducedMotion() ?? false;
  const { timeline, current, sampleLabel } = whyUs.tracking;
  const step: Variants = {
    hidden: { opacity: 0, y: 8 },
    show: {
      opacity: 1,
      y: 0,
      transition: timing(reduced, { duration: 0.45, ease: EASE_ASCENT }),
    },
  };

  return (
    <figure className="flex flex-col items-center">
      <div className="w-[210px] rounded-[32px] border border-gold-line bg-ink-950 p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
        <div className="rounded-[24px] border border-white/[0.04] bg-[#0E0E11] px-4 pt-3 pb-5">
          <div
            aria-hidden
            className="mx-auto h-1.5 w-14 rounded-full bg-ink-700"
          />
          <p className="mt-4 label text-[9px] tracking-[0.16em] text-text-lo">
            Loan status
          </p>
          <p className="mt-1.5 text-[13px] font-medium text-text-hi">
            Home Loan
          </p>

          <m.ol
            className="mt-4"
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            variants={group(reduced, 0.18, 0.1)}
          >
            {timeline.map((label, i) => {
              const done = i < current;
              const isCurrent = i === current;
              const last = i === timeline.length - 1;
              return (
                <m.li
                  key={label}
                  variants={step}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`relative flex gap-3 ${last ? "" : "pb-4"}`}
                >
                  {!last && (
                    <span
                      aria-hidden
                      className={`absolute top-3.5 bottom-0 left-[4.5px] w-px ${
                        done ? "bg-gold-300/50" : "bg-ink-700"
                      }`}
                    />
                  )}
                  <span
                    aria-hidden
                    className={`relative mt-1 size-2.5 shrink-0 rounded-full ${
                      done
                        ? "bg-[image:var(--gold-grad)]"
                        : isCurrent
                          ? "border border-gold-300 bg-ink-950 shadow-[0_0_0_3px_rgba(228,205,150,0.12)]"
                          : "border border-text-lo/60 bg-ink-950"
                    }`}
                  />
                  <span
                    className={`text-[12px] leading-snug ${
                      done
                        ? "text-text-hi"
                        : isCurrent
                          ? "text-gold-100"
                          : "text-text-lo"
                    }`}
                  >
                    {label}
                    {done && <span className="sr-only"> (done)</span>}
                    {isCurrent && (
                      <span className="sr-only"> (in progress)</span>
                    )}
                  </span>
                </m.li>
              );
            })}
          </m.ol>
        </div>
      </div>
      <figcaption className="mt-3 body-s text-text-lo">
        {sampleLabel}
      </figcaption>
    </figure>
  );
}

/* ── Card E: a secure seal. The shackle closes (8px down, 0.5s), then the three
   rings fade in, inner to outer. Static afterwards. ── */

const RINGS = [
  { size: 96, opacity: 0.25 },
  { size: 136, opacity: 0.15 },
  { size: 176, opacity: 0.08 },
] as const;

export function PrivacySeal() {
  const reduced = useReducedMotion() ?? false;
  const shackle: Variants = {
    hidden: { y: -8 },
    show: {
      y: 0,
      transition: timing(reduced, {
        duration: 0.5,
        ease: "easeInOut",
        delay: 0.2,
      }),
    },
  };
  const ring = (i: number, opacity: number): Variants => ({
    hidden: { opacity: 0, scale: 0.96 },
    show: {
      opacity,
      scale: 1,
      transition: timing(reduced, {
        duration: 0.6,
        ease: EASE_ASCENT,
        delay: 0.75 + i * 0.12,
      }),
    },
  });

  return (
    <m.div
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={group(reduced, 0)}
      className="relative grid size-[176px] shrink-0 place-items-center"
    >
      {RINGS.map((r, i) => (
        <m.span
          key={r.size}
          aria-hidden
          variants={ring(i, r.opacity)}
          className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full border border-gold-300"
          style={{ width: r.size, height: r.size }}
        />
      ))}
      <svg
        viewBox="0 0 64 64"
        className="relative size-16 overflow-visible"
        fill="none"
        stroke="#E4CD96"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <m.path d="M22 30V21a10 10 0 0 1 20 0v9" variants={shackle} />
        <rect x="14" y="30" width="36" height="26" rx="6" />
        <circle cx="32" cy="41" r="3" />
        <path d="M32 44v5" />
      </svg>
    </m.div>
  );
}
