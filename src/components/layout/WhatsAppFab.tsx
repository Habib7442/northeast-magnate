"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/brand/icons";
import { cn } from "@/lib/cn";
import { WhatsAppLink } from "./WhatsAppLink";

const TOOLTIP = "Chat on WhatsApp";

/**
 * Floating WhatsApp button (PRD F5), on every screen size. On pages with a hero
 * ([data-hero]) it appears once the hero has scrolled out of view; elsewhere it
 * shows straight away. Fades and rises in (CSS, opacity/transform); while
 * hidden it is `inert`, so it can't be clicked or tabbed to.
 *
 * Phones: 56px, 16px from the edges. Desktop (lg): 52px, 24px from the edges,
 * with a small "Chat on WhatsApp" tooltip on hover / keyboard focus.
 */
export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting),
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 transition-[opacity,translate] duration-300 ease-glide lg:right-6 lg:bottom-6",
        visible ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <WhatsAppLink
        aria-label={TOOLTIP}
        className="peer relative inline-flex size-14 items-center justify-center rounded-full border border-gold-line bg-[rgba(16,16,19,0.72)] text-gold-300 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(251,245,228,0.07)] backdrop-blur-[10px] transition-colors duration-300 hover:border-gold-500/50 hover:text-gold-100 lg:size-[52px]"
      >
        <WhatsAppIcon size={24} />
      </WhatsAppLink>
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 translate-x-1 rounded-full border border-gold-line bg-ink-900 px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-text-hi opacity-0 transition-[opacity,translate] duration-200 ease-glide peer-hover:translate-x-0 peer-hover:opacity-100 peer-focus-visible:translate-x-0 peer-focus-visible:opacity-100 lg:block"
      >
        {TOOLTIP}
      </span>
    </div>
  );
}
