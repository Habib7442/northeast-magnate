"use client";

import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";
import { Children, type ReactNode } from "react";
import { riseVariants, staggerVariants } from "@/lib/motion";

const VIEWPORT = { once: true, amount: 0.2 } as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Fades its content in and moves it up 20px, once, when it enters the viewport.
 * Reduced motion: shown instantly, no movement. (docs/MOTION.md)
 */
export function Reveal({ children, className }: RevealProps) {
  const reduced = useReducedMotion() ?? false;
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={riseVariants(20, 0.7, reduced)}
    >
      {children}
    </m.div>
  );
}

type RevealStaggerProps = {
  children: ReactNode;
  className?: string;
  /** Class for the wrapper around each child (e.g. grid placement). */
  itemClassName?: string;
  /** "ul"/"ol" render each child inside an <li>; "div" wraps each child in a <div>. */
  as?: "div" | "ul" | "ol";
  /** Seconds between children. Default 0.06. */
  stagger?: number;
};

/**
 * Like Reveal, for lists and grids: each child fades in and rises 20px, one
 * after another (0.06s stagger by default), once, when the group enters the viewport.
 */
export function RevealStagger({
  children,
  className,
  itemClassName,
  as = "div",
  stagger = 0.06,
}: RevealStaggerProps) {
  const reduced = useReducedMotion() ?? false;
  const item = riseVariants(20, 0.7, reduced);
  const Parent = as === "ul" ? m.ul : as === "ol" ? m.ol : m.div;
  const Item = as === "div" ? m.div : m.li;

  return (
    <Parent
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={staggerVariants(stagger, reduced)}
    >
      {Children.toArray(children).map((child, i) => (
        <Item key={i} className={itemClassName} variants={item}>
          {child}
        </Item>
      ))}
    </Parent>
  );
}
