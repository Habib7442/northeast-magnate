"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { brand, nav, navActions, navSecondary } from "@/content/site";
import { useUiStore } from "@/stores/ui";
import { riseVariants, staggerVariants } from "@/lib/motion";
import { LiveClock } from "@/components/brand/LiveClock";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "./WhatsAppLink";

/**
 * Full-screen mobile navigation built on <dialog> (focus trap, Esc to close and
 * inert background come for free). On open, items fade in and rise one after another (Motion).
 */
export function MobileMenu() {
  const open = useUiStore((s) => s.menuOpen);
  const setOpen = useUiStore((s) => s.setMenuOpen);
  const ref = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion() ?? false;
  const item = riseVariants(16, 0.5, reduced);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
      document.documentElement.style.overflow = "";
    }
  }, [open]);

  // Close when it grows past the mobile breakpoint.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mql.matches && setOpen(false);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [setOpen]);

  const close = () => setOpen(false);

  return (
    <dialog
      ref={ref}
      id="mobile-menu"
      aria-label="Menu"
      onClose={close}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none nm-scroll overflow-y-auto bg-ink-950 p-0 text-text-md backdrop:bg-transparent lg:hidden"
    >
      <m.div
        className="site-container flex min-h-dvh flex-col pb-8"
        initial="hidden"
        animate={open ? "show" : "hidden"}
        variants={staggerVariants(0.05, reduced)}
      >
        <div className="flex h-[var(--header-h)] items-center justify-between">
          <p className="label text-text-lo">{brand.tagline}</p>
          <button
            type="button"
            onClick={close}
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-full border border-gold-line text-text-hi"
            aria-label="Close menu"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Main" className="mt-8">
          <ul className="flex flex-col">
            {nav.map((link, i) => (
              <m.li key={link.href} variants={item} className="border-b border-gold-line last:border-b-0">
                <Link
                  href={link.href}
                  onClick={close}
                  className="flex items-baseline justify-between py-4 display-s text-text-hi"
                >
                  {link.label}
                  <span className="label text-text-lo">0{i + 1}</span>
                </Link>
              </m.li>
            ))}
          </ul>
          <m.ul
            variants={item}
            className="mt-2 flex flex-col border-t border-gold-500/40 pt-4"
          >
            {navSecondary.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  className="flex min-h-11 items-center text-[15px] font-medium text-text-md"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </m.ul>
        </nav>

        <m.div variants={item} className="mt-6 flex flex-col gap-3">
          <Link
            href={navActions.login.href}
            onClick={close}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold-line px-6 font-semibold text-text-hi"
          >
            {navActions.login.label}
          </Link>
          <WhatsAppLink className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-gold-line px-6 font-semibold text-text-hi">
            <WhatsAppIcon /> Talk on WhatsApp
          </WhatsAppLink>
          <Link
            href={navActions.consult.href}
            onClick={close}
            className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold-300 px-6 font-semibold text-ink-950"
          >
            {navActions.consult.label} <ArrowRight size={18} strokeWidth={1.5} />
          </Link>
        </m.div>

        <m.div variants={item} className="mt-auto flex items-center justify-between pt-10">
          <LiveClock />
          <p className="label text-text-lo">EST. {brand.since}</p>
        </m.div>
      </m.div>
    </dialog>
  );
}
