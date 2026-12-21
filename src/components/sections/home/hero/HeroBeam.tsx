"use client";

import * as m from "motion/react-m";
import { useReducedMotion, type Transition } from "motion/react";
import { EASE_ASCENT } from "@/lib/motion";

/** When the beam starts fading in; HeroIntro starts the text just after this. */
export const BEAM_DELAY = 0.35;

/*
 * Light strengths. Desktop: wash peak 13%, mid 6%, ambient 10%.
 * Phones (under 768px): softer, wash peak 10%, mid 4.6%, ambient 7.5%.
 */
const BEAM =
  "[--wash-peak:rgba(244,232,200,0.10)] [--wash-mid:rgba(228,205,150,0.046)] [--beam-ambient:rgba(228,205,150,0.075)] md:[--wash-peak:rgba(244,232,200,0.13)] md:[--wash-mid:rgba(228,205,150,0.06)] md:[--beam-ambient:rgba(228,205,150,0.10)]";

/**
 * Lamplight over the hero headline: a thin source line just under the header, a
 * soft wide wash of light falling from the whole line, and a gentle ambient glow.
 * Built from CSS gradients and a mask only (no blur, filters or blend modes); no
 * conic gradient, so there is no apex or spike. Animates transform/opacity once on
 * load. Decorative: aria-hidden, no pointer events.
 */
export function HeroBeam() {
  const reduced = useReducedMotion() ?? false;
  const t = (transition: Transition): Transition =>
    reduced ? { duration: 0 } : transition;

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 top-[var(--header-h)] bottom-0 -z-10 ${BEAM}`}
    >
      {/* Ambient: the top half of the hero, gently lit around the cone. */}
      <m.div
        className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,var(--beam-ambient),transparent_70%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={t({ delay: BEAM_DELAY, duration: 1.2, ease: EASE_ASCENT })}
      />

      {/* Wash: a wide radial pool of light under the line, fading out above the buttons. */}
      <m.div
        className="absolute top-0 left-1/2 h-[55%] w-[140vw] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_85%_at_50%_0%,var(--wash-peak)_0%,var(--wash-mid)_40%,transparent_75%)] [mask-image:linear-gradient(to_bottom,black_0%,black_30%,transparent_100%)] md:h-[65%] md:w-[min(900px,110vw)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={t({ delay: BEAM_DELAY, duration: 1.2, ease: EASE_ASCENT })}
      />

      {/* Source: a 1px line with a soft 60px glow under it. */}
      <m.div
        className="absolute top-0 left-1/2 w-[80vw] -translate-x-1/2 md:w-[min(560px,70vw)]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={t({ duration: 0.9, ease: EASE_ASCENT })}
      >
        <div className="h-px bg-[linear-gradient(to_right,transparent,#F4E8C8_30%,#FBF5E4_50%,#F4E8C8_70%,transparent)]" />
        <div className="h-[60px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(251,245,228,0.28),transparent_70%)]" />
      </m.div>
    </div>
  );
}
