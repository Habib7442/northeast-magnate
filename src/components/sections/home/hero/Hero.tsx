import { preload } from "react-dom";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hero } from "@/content/site";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { ButtonLink } from "@/components/ui/Button";
import { HeroIntro, HeroItem } from "./HeroIntro";

/**
 * Full-scene backgrounds from `pnpm images` (graded to champagne gold, AVIF + WebP).
 * Phones (under 768px) and portrait screens get the tall crop; landscape screens
 * from 768px up get the wide one. The box classes below follow the same split:
 *   base          → mobile image   (phones)
 *   md:portrait   → mobile image   (tablets upright)
 *   md:landscape  → desktop image
 */
const BG = {
  desktop: {
    media: "(min-width: 768px) and (orientation: landscape)",
    avif: "/images/hero-bg.avif",
    webp: "/images/hero-bg.webp",
  },
  mobile: {
    media: "(max-width: 767px), (orientation: portrait)",
    avif: "/images/hero-bg-mobile.avif",
    webp: "/images/hero-bg-mobile.webp",
  },
} as const;

/*
 * Spacing rule: the text must end well above the hills.
 * The image box keeps the image's own aspect ratio and sits on the hero's bottom
 * edge, so the highest ridge is always the same distance above the bottom
 * (ridge at 67.5% of the desktop image, 74% of the mobile image):
 *   phones      the hero is at least 100svh and the leftover space under the text is a
 *               "stage". The image box is sized from the stage: height = (stage − 24px) / 0.26,
 *               so the ridge lands just under the stage top (measured ≥ 32px under the chips,
 *               thanks to the row's 4px padding and the 0.26 vs 0.255 ridge margin) and the
 *               hills fill the rest. The stage is at least 24px + 35svh tall, so the
 *               hills take at least ~35% of the screen; the box is taller than the hero, so
 *               the image covers the full hero height (cover, centre bottom).
 *   md portrait box 100% wide, 2:3 → 0.26 × 1.5w       ≈ 39vw     bottom padding 52px + that (≥ 48px gap)
 *   md landscape box 130% wide, 3:2 → 0.325 × ⅔ × 1.3w ≈ 28.2vw   bottom padding 52px + that (≥ 48px gap)
 * (Each includes 4px of slack.) The ridge can never rise into the text block.
 */

/**
 * Home hero: centred text over a full-scene night-hills photograph. The sky in
 * the image carries the valley glow; overlays keep the text on near-black and
 * blend the bottom edge into the next section. The only motion is the load
 * entrance in HeroIntro (Motion).
 */
export function Hero() {
  preload(BG.desktop.avif, {
    as: "image",
    type: "image/avif",
    media: BG.desktop.media,
    fetchPriority: "high",
  });
  preload(BG.mobile.avif, {
    as: "image",
    type: "image/avif",
    media: BG.mobile.media,
    fetchPriority: "high",
  });

  return (
    <section
      data-hero
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+40px)] md:min-h-0 md:portrait:pb-[calc(52px+39vw)] md:landscape:pb-[calc(52px+28.2vw)] lg:min-h-svh lg:pt-[calc(var(--header-h)+clamp(24px,5svh,56px))]"
    >
      {/* Readability: near-black behind the text, clearing by 55% of the hero height. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#060607_0%,rgba(6,6,7,0)_55%)]"
      />

      {/* Blend into the next section (bottom 10% on phones, 20% from md): ends in exactly
          its background (ink-900, #0B0B0D),
          with eased stops so the fade has no visible start line. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[10%] md:h-[20%] bg-[linear-gradient(to_bottom,rgba(11,11,13,0)_0%,rgba(11,11,13,0.25)_30%,rgba(11,11,13,0.62)_60%,rgba(11,11,13,0.9)_84%,#0b0b0d_100%)]"
      />

      <HeroIntro className="site-container flex flex-col items-center text-center">
        <HeroItem
          as="p"
          className="label inline-flex items-center gap-2.5 rounded-full border border-gold-line bg-ink-850/80 px-4 py-2 text-[0.66rem] tracking-[0.1em] whitespace-nowrap text-text-md sm:text-xs sm:tracking-[0.14em]"
        >
          <span aria-hidden className="size-1.5 bg-gold-300" />
          {hero.label}
        </HeroItem>

        <h1 id="hero-title" className="mt-6 display-xl">
          <HeroItem as="span" className="block text-[#8F887B]">
            {hero.headline.line1}
          </HeroItem>
          <HeroItem as="span" className="block text-text-hi">
            {hero.headline.line2.plain}{" "}
            <span className="accent">{hero.headline.line2.accent}</span>
          </HeroItem>
        </h1>

        <HeroItem as="p" className="mt-4 max-w-[46ch] body-l text-text-md">
          {hero.sub}
        </HeroItem>

        <HeroItem className="mt-7 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
          <ButtonLink href={hero.primaryCta.href}>
            {hero.primaryCta.label} <ArrowRight size={18} strokeWidth={1.5} />
          </ButtonLink>
          <WhatsAppLink className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40">
            <WhatsAppIcon /> {hero.secondaryCta.label}
          </WhatsAppLink>
        </HeroItem>

        {/* Phones: one horizontally scrollable row of chips, full-bleed, with the
            first chip on the page padding. From md: the centred dotted row. */}
        <HeroItem
          as="nav"
          aria-label="Popular loans"
          className="-mx-[var(--gutter)] mt-5 self-stretch md:mx-0 md:mt-7 md:self-center"
        >
          <ul className="flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto px-[var(--gutter)] py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:items-center md:justify-center md:gap-x-3 md:gap-y-0 md:overflow-visible md:px-0 md:py-0">
            {hero.links.map((link, i) => (
              <li
                key={link.href}
                className="flex shrink-0 snap-start items-center gap-3"
              >
                {i > 0 && (
                  <span
                    aria-hidden
                    className="label hidden text-text-lo md:inline"
                  >
                    ·
                  </span>
                )}
                <Link
                  href={link.href}
                  className="link-gold label rounded-full border border-gold-line px-3 py-1.5 text-[11px] whitespace-nowrap text-text-md transition-colors after:hidden hover:text-gold-100 md:rounded-none md:border-0 md:px-0 md:text-[0.7rem] md:after:block"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </HeroItem>
      </HeroIntro>

      {/* Stage: on phones it takes the space left under the text and holds the image
          box; from md it collapses (static, zero height) and the box sizes to the section. */}
      <div
        aria-hidden
        className="relative min-h-[calc(24px+35svh)] flex-1 md:static md:min-h-0 md:flex-none"
      >
        {/* Background image, bottom-anchored at its own aspect ratio. Where the hero is
            taller than the image, the near-black sky continues as the section colour.
            Phones: positioned inside the stage (last child). md+: inside the section. */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 -z-20 aspect-[2/3] h-[calc((100%-24px)/0.26)] -translate-x-1/2 md:h-auto md:portrait:w-full md:landscape:aspect-[3/2] md:landscape:w-[130%]">
          <picture>
            <source
              media={BG.mobile.media}
              type="image/avif"
              srcSet={BG.mobile.avif}
            />
            <source
              media={BG.mobile.media}
              type="image/webp"
              srcSet={BG.mobile.webp}
            />
            <source type="image/avif" srcSet={BG.desktop.avif} />
            {/* Plain <img>: the files are already optimised by `pnpm images`, and
                <picture> art direction needs a real <img> child. */}
            <img
              src={BG.desktop.webp}
              alt=""
              width={1536}
              height={1024}
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-bottom"
            />
          </picture>
          {/* Melts the image's top edge into the section colour (no seam on tall screens). */}
          <div className="absolute inset-x-0 top-0 h-1/4 bg-[linear-gradient(to_bottom,#060607,rgba(6,6,7,0))]" />
        </div>
      </div>
    </section>
  );
}
