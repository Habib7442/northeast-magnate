"use client";

import Link from "next/link";
import { useId, useState } from "react";
import * as m from "motion/react-m";
import { AnimatePresence, useReducedMotion } from "motion/react";
import type { FaqItem } from "@/content/site";
import { RevealStagger } from "@/components/motion/Reveal";
import { Placeholder } from "@/components/ui/Placeholder";
import { EASE_ASCENT } from "@/lib/motion";
import { cn } from "@/lib/cn";

/** Thin plus; rotated 45° it becomes ×. */
function PlusIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M8 1.5v13M1.5 8h13" />
    </svg>
  );
}

/** The answer, with the words in `link` turned into a link. */
function Answer({ item }: { item: FaqItem }) {
  const { answer, link } = item;
  const at = link ? answer.indexOf(link.text) : -1;
  if (!link || at < 0) return <Placeholder value={answer} />;
  return (
    <>
      {answer.slice(0, at)}
      <Link href={link.href} className="text-gold-300 underline decoration-gold-300/40 underline-offset-4 transition-colors duration-300 hover:text-gold-100">
        {link.text}
      </Link>
      {answer.slice(at + link.text.length)}
    </>
  );
}

/**
 * FAQ accordion: one item open at a time (the first by default; clicking the open
 * one closes it). Each question is a real <button> inside an <h3>, so Enter and
 * Space work natively; aria-expanded / aria-controls link it to its answer
 * region. The answer opens and closes with a height animation (0.35s), the plus
 * turns to × (rotate 45°). Rows fade in one after another on enter (0.05s).
 */
export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const reduced = useReducedMotion() ?? false;
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const transition = reduced
    ? { duration: 0 }
    : { duration: 0.35, ease: EASE_ASCENT };

  return (
    <RevealStagger stagger={0.05} className="border-t border-gold-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const qId = `${baseId}-q${i}`;
        const aId = `${baseId}-a${i}`;
        return (
          <div key={item.question} className="border-b border-gold-line">
            <h3>
              <button
                type="button"
                id={qId}
                aria-expanded={isOpen}
                aria-controls={aId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left focus-visible:outline-offset-4"
              >
                <span
                  className={cn(
                    "font-serif text-[1.25rem] leading-[1.2] tracking-[-0.01em] text-text-hi transition-colors duration-300 lg:text-[1.5rem]",
                    !isOpen && "group-hover:text-gold-100",
                  )}
                >
                  {item.question}
                </span>
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full border text-gold-100 transition-colors duration-300",
                    isOpen
                      ? "border-gold-300/60"
                      : "border-gold-line group-hover:border-gold-300",
                  )}
                >
                  <m.span
                    className="grid place-items-center"
                    initial={false}
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={transition}
                  >
                    <PlusIcon />
                  </m.span>
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  key="answer"
                  id={aId}
                  role="region"
                  aria-labelledby={qId}
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={transition}
                >
                  <p className="max-w-[62ch] pb-6 text-text-md">
                    <Answer item={item} />
                  </p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </RevealStagger>
  );
}
