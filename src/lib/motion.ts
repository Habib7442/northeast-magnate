import type { Transition, Variants } from "motion/react";
import { stagger } from "motion/react";

/** Site easing (docs/MOTION.md). */
export const EASE_ASCENT = [0.22, 1, 0.36, 1] as const;

/**
 * Fade-and-rise variants. The hidden state is the same for everyone (so the
 * server HTML always matches); under reduced motion the transition has zero
 * duration, so content simply appears with no movement.
 */
export function riseVariants(
  distance: number,
  duration: number,
  reduced: boolean,
): Variants {
  const transition: Transition = reduced
    ? { duration: 0 }
    : { duration, ease: EASE_ASCENT };
  return {
    hidden: { opacity: 0, y: distance },
    show: { opacity: 1, y: 0, transition },
  };
}

/** Parent variants that reveal their children one after another. */
export function staggerVariants(step: number, reduced: boolean): Variants {
  return {
    hidden: {},
    show: { transition: reduced ? {} : { delayChildren: stagger(step) } },
  };
}
