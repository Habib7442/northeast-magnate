"use client";

import Link from "next/link";
import { useState, type FocusEvent, type PointerEvent } from "react";
import type { LoanCardWidget, LoanType } from "@/content/site";
import { LoanIcon, type LoanIconName } from "@/components/brand/loan-icons";
import { LoanWidget } from "./LoanWidget";

export type LoanCardMedia = {
  /** Base name of the files from `pnpm images` (`<image>-800` and `<image>-1024`). */
  image: string;
  icon: LoanIconName;
  /** CSS object-position, tuned so the subject sits below the widget. */
  position: string;
};

/** Widths written by scripts/optimize-images.ts (1200 is clamped to the 1024px sources). */
const WIDTHS = [800, 1024] as const;

/** Rendered card width: 78vw swipe row, 2 columns from md, 4 columns from xl (1440px container). */
const SIZES =
  "(min-width: 1280px) min(22vw, 330px), (min-width: 768px) 46vw, 78vw";

export function srcSet(image: string, ext: "avif" | "webp") {
  return WIDTHS.map((w) => `/images/${image}-${w}.${ext} ${w}w`).join(", ");
}

type LoanCardProps = {
  loan: LoanType;
  media: LoanCardMedia;
  phrase: string;
  widget: LoanCardWidget;
  /** Total count for the "01 / 07" counter. */
  total: string;
  cta: string;
  reduced: boolean;
  /** `sizes` for the photo. Default: the home grid's layout. */
  sizes?: string;
  /** Phones: a 4:3 card instead of 3:4 (the /loans page's one-column list). */
  wideOnPhones?: boolean;
};

/**
 * One loan type: a 3:4 photo card. The title link is stretched over the whole card
 * (::after), so the widget can hold its own link (car loan → EMI calculator)
 * without nesting links.
 *
 * The glass widget (sample illustration) is hidden by default. It shows while the
 * card is hovered with a mouse or pen, or while keyboard focus (:focus-visible) is
 * inside the card. Touch devices (hover: none) never show it: it's display:none.
 *
 * Hover (CSS, 0.5s ease-out): photo 1.05, border gold 40%, arrow 4px right, one
 * diagonal light sweep. Off for reduced motion.
 */
export function LoanCard({
  loan,
  media,
  phrase,
  widget,
  total,
  cta,
  reduced,
  sizes = SIZES,
  wideOnPhones = false,
}: LoanCardProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const onPointerEnter = (e: PointerEvent) => {
    if (e.pointerType !== "touch" && matchMedia("(hover: hover)").matches) {
      setHovered(true);
    }
  };
  const onFocus = (e: FocusEvent) => {
    if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) {
      setFocused(true);
    }
  };
  const onBlur = (e: FocusEvent<HTMLElement>) => {
    // Still focused if focus only moved to the other link inside this card.
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setFocused(false);
    }
  };

  return (
    <article
      onPointerEnter={onPointerEnter}
      onPointerLeave={() => setHovered(false)}
      onFocus={onFocus}
      onBlur={onBlur}
      className={`group relative isolate flex flex-col ${wideOnPhones ? "aspect-[4/3] md:aspect-[3/4]" : "aspect-[3/4]"} overflow-hidden rounded-[20px] border border-gold-line transition-colors duration-500 ease-out before:pointer-events-none before:absolute before:inset-0 before:z-[3] before:-translate-x-[120%] before:bg-[linear-gradient(110deg,transparent_30%,rgba(251,245,228,0.08)_50%,transparent_70%)] hover:border-gold-500/40 hover:before:translate-x-[120%] hover:before:transition-transform hover:before:duration-500 hover:before:ease-out motion-reduce:before:hidden`}
    >
      {/* Pre-sized AVIF + WebP from `pnpm images`; lazy, with sizes for the layout.
          Below 1024px: the narrow card leaves almost no room to reposition the photo, so it
          starts 56px down (under the counter row, top edge faded) to keep faces below
          the widget. */}
      <picture>
        <source
          type="image/avif"
          srcSet={srcSet(media.image, "avif")}
          sizes={sizes}
        />
        <img
          src={`/images/${media.image}-800.webp`}
          srcSet={srcSet(media.image, "webp")}
          sizes={sizes}
          alt=""
          width={800}
          height={1200}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: media.position }}
          className={`absolute inset-0 -z-10 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:group-hover:scale-100 max-lg:top-14 max-lg:[mask-image:linear-gradient(to_bottom,transparent,black_48px)] ${
            // Wide phone card: no widget on touch, so the photo fills the card and the
            // subject sits in the upper third, clear of the title.
            wideOnPhones
              ? "max-md:top-0 max-md:[mask-image:none] max-md:![object-position:50%_30%]"
              : ""
          }`}
        />
      </picture>

      {/* Bottom: transparent → #060607 at 90% */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(6,6,7,0)_0%,rgba(6,6,7,0.9)_100%)]"
      />
      {/* Top: #060607 at 70% → transparent at 30%, so the counter and icon always read */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(6,6,7,0.7)_0%,rgba(6,6,7,0)_30%)]"
      />

      <div className="flex items-start justify-between p-5">
        <span aria-hidden className="label pt-1 text-text-md">
          {loan.number} / {total}
        </span>
        <span
          aria-hidden
          className="glass grid size-10 place-items-center rounded-full text-gold-300"
        >
          <LoanIcon name={media.icon} size={18} />
        </span>
      </div>

      {/* Widget: centred, 64px from the top (just under the counter row); 72% wide
          from md, 90% otherwise. Clicks fall through to the card link except on
          the widget's own link. Removed entirely on touch devices. */}
      <div className="pointer-events-none absolute top-16 left-1/2 z-[2] w-[90%] -translate-x-1/2 md:w-[72%] [@media(hover:none)]:hidden">
        <LoanWidget
          widget={widget}
          reduced={reduced}
          active={hovered || focused}
        />
      </div>

      <div className="mt-auto p-5 sm:p-6">
        <h3 className="display-s">
          <Link
            href={`/loans/${loan.slug}`}
            className="after:absolute after:inset-0 after:z-[1] after:rounded-[20px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-gold-300 focus-visible:after:outline-solid"
          >
            <span className="text-text-hi">
              {loan.name.plain}{" "}
              <span className="accent">{loan.name.accent}</span>
            </span>{" "}
            <span className="block text-[#8F887B] max-md:text-[1.25rem] max-md:leading-[1.15] xl:text-[1.25rem] xl:leading-[1.15]">
              {phrase}
            </span>
          </Link>
        </h3>
        <span
          aria-hidden
          className="mt-4 inline-flex items-center gap-1.5 font-mono text-[12px] text-gold-300"
        >
          {cta}
          <span className="transition-transform duration-500 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">
            →
          </span>
        </span>
      </div>
    </article>
  );
}
