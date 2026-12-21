"use client";

import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { riseVariants, staggerVariants } from "@/lib/motion";

type Props = { children: ReactNode; className?: string };

/**
 * Hero load animation: each HeroItem fades in and moves up 16px, one after
 * another (stagger 0.08s, 0.6s each). Reduced motion: shown instantly.
 */
export function HeroIntro({ children, className }: Props) {
  const reduced = useReducedMotion() ?? false;
  return (
    <m.div className={className} initial="hidden" animate="show" variants={staggerVariants(0.08, reduced)}>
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
