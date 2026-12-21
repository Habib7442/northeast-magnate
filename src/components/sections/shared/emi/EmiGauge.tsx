"use client";

import { useEffect, useRef } from "react";
import * as m from "motion/react-m";
import {
  animate,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  type Transition,
} from "motion/react";
import { formatINR } from "@/lib/format";
import { EASE_ASCENT } from "@/lib/motion";

/* Semicircle: centre (130, 130), radius 110, 12px stroke. */
const R = 110;
const ARC = Math.PI * R;
const LEFT_TO_RIGHT = "M 20 130 A 110 110 0 0 1 240 130";
const RIGHT_TO_LEFT = "M 240 130 A 110 110 0 0 0 20 130";

/** The EMI in Instrument Serif; tweens to each new value (0.5s), instant for reduced motion. */
function EmiNumber({ value, reduced }: { value: number; reduced: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(value);

  useMotionValueEvent(mv, "change", (v) => {
    if (ref.current) ref.current.textContent = formatINR(v);
  });

  useEffect(() => {
    if (reduced) {
      mv.jump(value);
      if (ref.current) ref.current.textContent = formatINR(value);
      return;
    }
    const controls = animate(mv, value, { duration: 0.5, ease: EASE_ASCENT });
    return () => controls.stop();
  }, [mv, reduced, value]);

  return (
    <span
      ref={ref}
      className="block display-l leading-none whitespace-nowrap tabular-nums text-gold-grad"
    >
      {formatINR(value)}
    </span>
  );
}

/**
 * Semicircle gauge: gold arc = principal share (from the left), muted arc =
 * interest share (from the right). Arcs move by stroke-dashoffset (0.6s); the
 * first draw happens once, when the gauge enters the viewport.
 */
export function EmiGauge({
  emi,
  principal,
  totalPayable,
  label,
  reduced,
}: {
  emi: number;
  principal: number;
  totalPayable: number;
  label: string;
  reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const share = totalPayable > 0 ? principal / totalPayable : 1;
  const drawn = inView || reduced;

  const transition: Transition = reduced
    ? { duration: 0 }
    : { duration: 0.6, ease: EASE_ASCENT };

  return (
    <div
      ref={ref}
      className="relative mx-auto w-[220px] md:w-[260px] lg:w-full lg:max-w-[260px]"
      role="img"
      aria-label={`${Math.round(share * 100)}% principal, ${100 - Math.round(share * 100)}% interest`}
    >
      <svg viewBox="0 0 260 142" className="block w-full" aria-hidden>
        <defs>
          <linearGradient id="emi-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b48f55" />
            <stop offset="55%" stopColor="#e4cd96" />
            <stop offset="100%" stopColor="#fbf5e4" />
          </linearGradient>
        </defs>
        <path
          d={LEFT_TO_RIGHT}
          fill="none"
          stroke="#1F1F24"
          strokeWidth={12}
          strokeLinecap="round"
        />
        <m.path
          d={RIGHT_TO_LEFT}
          fill="none"
          stroke="#8F887B"
          strokeWidth={12}
          strokeDasharray={`${ARC} ${ARC}`}
          initial={{ strokeDashoffset: ARC }}
          animate={{ strokeDashoffset: drawn ? ARC * share : ARC }}
          transition={transition}
        />
        <m.path
          d={LEFT_TO_RIGHT}
          fill="none"
          stroke="url(#emi-gold)"
          strokeWidth={12}
          strokeDasharray={`${ARC} ${ARC}`}
          initial={{ strokeDashoffset: ARC }}
          animate={{ strokeDashoffset: drawn ? ARC * (1 - share) : ARC }}
          transition={transition}
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
        <span className="label text-[11px] text-text-md">{label}</span>
        <span className="mt-2.5">
          <EmiNumber value={emi} reduced={reduced} />
        </span>
      </div>
    </div>
  );
}
