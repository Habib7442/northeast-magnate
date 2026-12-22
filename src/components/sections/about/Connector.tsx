"use client";

import * as m from "motion/react-m";
import { useReducedMotion, type Variants } from "motion/react";
import { EASE_ASCENT } from "@/lib/motion";

/**
 * A thin gold line with a small arrow head, drawn once when it enters the
 * viewport (SVG pathLength, 1s; the head follows). Horizontal between cards on
 * desktop (lg+), vertical between stacked cards below that. Decorative.
 */
export function Connector({ direction }: { direction: "right" | "down" }) {
  const reduced = useReducedMotion() ?? false;
  const line: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: {
      pathLength: 1,
      opacity: 1,
      transition: reduced ? { duration: 0 } : { duration: 1, ease: EASE_ASCENT },
    },
  };
  const head: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: {
      pathLength: 1,
      opacity: 1,
      transition: reduced ? { duration: 0 } : { delay: 0.8, duration: 0.3, ease: "easeOut" },
    },
  };
  const right = direction === "right";

  return (
    <m.svg
      aria-hidden
      width={right ? 64 : 12}
      height={right ? 12 : 48}
      viewBox={right ? "0 0 64 12" : "0 0 12 48"}
      fill="none"
      stroke="#E4CD96"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 overflow-visible"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.8 }}
    >
      <m.path d={right ? "M2 6 H61" : "M6 2 V45"} variants={line} strokeOpacity={0.7} />
      <m.path d={right ? "M56 2 L61 6 L56 10" : "M2 40 L6 45 L10 40"} variants={head} />
    </m.svg>
  );
}
