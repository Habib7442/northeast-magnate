"use client";

import { useReducedMotion } from "motion/react";
import { loanCardWidgets } from "@/content/site";
import { srcSet } from "@/components/sections/home/loan-types/LoanCard";
import { LoanWidget } from "@/components/sections/home/loan-types/LoanWidget";
import { LOAN_MEDIA } from "@/components/sections/home/loan-types/media";

/**
 * Card width: full width on phones, up to 560px on tablets; on desktop it fills
 * the hero's 7/12 column (about 52vw, at most ~760px).
 */
const SIZES = "(min-width: 1024px) min(52vw, 760px), (min-width: 768px) 560px, 92vw";

/**
 * The loan's photo in a 4:5 card (radius 24px, gold hairline, bottom gradient)
 * with its glass widget always shown near the top. The photo is the page's LCP,
 * so it loads eagerly and is never animated; only the widget fades in. The
 * widget's cycling word stays still here (no loops on screen).
 */
export function LoanHeroCard({ slug }: { slug: string }) {
  const reduced = useReducedMotion() ?? false;
  const media = LOAN_MEDIA[slug];
  const widget = loanCardWidgets[slug];
  if (!media || !widget) return null;

  return (
    // Desktop: fills the 7/12 column; the height is capped at 74svh so the card
    // stays inside the hero (it turns a little wider than 4:5; the photo covers).
    <div className="relative isolate aspect-[4/5] w-full overflow-hidden rounded-[24px] border border-gold-line md:max-w-[560px] lg:max-h-[74svh] lg:max-w-none">
      <picture>
        <source type="image/avif" srcSet={srcSet(media.image, "avif")} sizes={SIZES} />
        <img
          src={`/images/${media.image}-1024.webp`}
          srcSet={srcSet(media.image, "webp")}
          sizes={SIZES}
          alt=""
          width={1024}
          height={1536}
          fetchPriority="high"
          decoding="async"
          style={{ objectPosition: media.position }}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
      </picture>
      {/* Bottom: transparent → #060607 at 85%; top: a light shade so the widget reads. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(6,6,7,0.45)_0%,rgba(6,6,7,0)_32%,rgba(6,6,7,0)_55%,rgba(6,6,7,0.85)_100%)]"
      />

      <div className="absolute top-5 left-1/2 w-[86%] max-w-[360px] -translate-x-1/2 sm:top-6">
        <LoanWidget widget={widget} reduced={reduced} active loop={false} />
      </div>
    </div>
  );
}
