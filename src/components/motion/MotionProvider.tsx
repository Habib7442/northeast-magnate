"use client";

import { LazyMotion, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Loads Motion's small `domAnimation` feature set once for the whole app.
 * Use `m.*` components (from "motion/react-m") everywhere; `strict` throws if a
 * full `motion.*` component sneaks in and undoes the bundle savings.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
