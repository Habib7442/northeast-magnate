"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { consultationDialog as copy } from "@/content/site";
import { riseVariants } from "@/lib/motion";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Button } from "@/components/ui/Button";

/**
 * A button that opens the "Call me now" form in a <dialog> (focus trap, Esc to
 * close and an inert page come with the element). The panel fades and rises in
 * once each time it opens. Used where leaving the page would break the flow,
 * such as the "Not sure which loan?" banner.
 */
export function ConsultationDialog({
  children,
  className,
  size,
  loan,
}: {
  /** The button's content. */
  children: ReactNode;
  className?: string;
  size?: "md" | "sm";
  loan?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(0);
  const reduced = useReducedMotion() ?? false;
  const rise = riseVariants(16, 0.45, reduced);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) document.documentElement.style.overflow = "";
  }, [open]);

  return (
    <>
      <Button
        size={size}
        className={className}
        aria-haspopup="dialog"
        onClick={() => {
          setSession((s) => s + 1);
          setOpen(true);
        }}
      >
        {children}
      </Button>
      <dialog
        ref={ref}
        aria-labelledby="consult-dialog-title"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A click on the backdrop (the dialog element itself) closes it.
          if (e.target === e.currentTarget) setOpen(false);
        }}
        className="m-auto max-h-[calc(100dvh-32px)] w-[min(640px,calc(100vw-32px))] max-w-none overflow-y-auto rounded-[28px] border border-gold-line bg-ink-900 p-0 text-text-md shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop:bg-[rgba(6,6,7,0.8)]"
      >
        {open && (
          <m.div key={session} initial="hidden" animate="show" variants={rise} className="p-6 sm:p-9">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h2 id="consult-dialog-title" className="display-s text-text-hi">
                  {copy.title.before} <span className="accent">{copy.title.accent}</span>
                </h2>
                <p className="mt-3 max-w-[44ch] text-text-md">{copy.line}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="-mt-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-gold-line text-text-hi"
                aria-label={copy.close}
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>
            <ConsultationForm mode="callback" loan={loan} className="mt-8" />
          </m.div>
        )}
      </dialog>
    </>
  );
}
