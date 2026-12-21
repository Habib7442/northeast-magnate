"use client";

import * as m from "motion/react-m";
import { stagger, useReducedMotion, type Variants } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { riseVariants } from "@/lib/motion";
import { BEAM_DELAY } from "./HeroBeam";

type Props = { children: ReactNode; className?: string };

/** The text starts just after the light beam begins, so the light seems to reveal it. */
const TEXT_DELAY = BEAM_DELAY + 0.15;

/**
 * Hero load animation: each HeroItem fades in and moves up 16px, one after
 * another (stagger 0.08s, 0.6s each), starting 0.5s in (after HeroBeam's light).
 * Reduced motion: shown instantly.
 */
export function HeroIntro({ children, className }: Props) {
  const reduced = useReducedMotion() ?? false;
  const variants: Variants = {
    hidden: {},
    show: {
      transition: reduced
        ? {}
        : { delayChildren: stagger(0.08, { startDelay: TEXT_DELAY }) },
    },
  };
  return (
    <m.div
      className={className}
      initial="hidden"
      animate="show"
      variants={variants}
    >
      {children}
    </m.div>
  );
}

type ItemProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "p" | "span" | "nav";
  "aria-label"?: string;
};

export function HeroItem({ as = "div", children, ...rest }: ItemProps) {
  const reduced = useReducedMotion() ?? false;
  const Tag = { div: m.div, p: m.p, span: m.span, nav: m.nav }[as];
  return (
    <Tag variants={riseVariants(16, 0.6, reduced)} {...rest}>
      {children}
    </Tag>
  );
}
