"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { NavItem } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * "More" dropdown for the header on smaller desktops (About, Contact). A
 * disclosure button: Esc, a click outside, or focus leaving it closes the list.
 * The list fades and rises with a CSS transition (opacity/transform only).
 */
export function NavMore({
  label,
  items,
  linkClassName,
  className,
  activeHref,
}: {
  label: string;
  items: readonly NavItem[];
  linkClassName: string;
  className?: string;
  activeHref?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const current = items.some((i) => i.href === activeHref);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className={cn(linkClassName, "inline-flex cursor-pointer items-center gap-1", current && "text-gold-100")}
      >
        {label}
        <ChevronDown
          aria-hidden
          size={14}
          strokeWidth={1.5}
          className={cn("transition-transform duration-300", open && "rotate-180")}
        />
      </button>
      <ul
        id={listId}
        className={cn(
          "absolute top-[calc(100%+14px)] right-1/2 min-w-[180px] translate-x-1/2 rounded-[16px] border border-gold-line bg-ink-900 p-2 shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-[opacity,transform,visibility] duration-200",
          open ? "visible opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={item.href === activeHref ? "page" : undefined}
              className="flex min-h-11 items-center rounded-[10px] px-4 text-[15px] text-text-md transition-colors duration-300 hover:bg-ink-850 hover:text-gold-100 focus-visible:text-gold-100 aria-[current=page]:text-gold-100"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
