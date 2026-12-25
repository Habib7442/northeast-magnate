import { preload } from "react-dom";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hero } from "@/content/site";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { ButtonLink } from "@/components/ui/Button";
import { HeroBeam } from "./HeroBeam";
import { HeroIntro, HeroItem } from "./HeroIntro";

/**
 * Hero photo from `pnpm images` (graded toward champagne gold, AVIF + WebP).
 * Phones (under 768px) get the tall crop as a full-bleed cover; from 768px the wide
 * photo sits centred on the hero's bottom edge with masked, feathered edges.
 */
const BG = {
  desktop: {
    media: "(min-width: 768px)",
    avif: "/images/hero-family.avif",
    webp: "/images/hero-family.webp",
  },
  mobile: {
    media: "(max-width: 767px)",
    avif: "/images/hero-family-mobile.avif",
    webp: "/images/hero-family-mobile.webp",
  },
  alt: "A happy family celebrating in front of their new home at dusk",
} as const;

/*
 * The whole gamosa must stay visible, down to its fringe. It ends about 6% above the
 * bottom of both photos, so the fade into the next section lives in the photo box and
 * covers only the last 7.5%.
 *
 * Spacing rule: the girl's raised hands (the photo's highest point) stay at least
 * 32px below the loan links row. Hands are 61.7% above the bottom of the desktop
 * photo (1536 × 1216) and 50.4% above the bottom of the mobile photo (1024 × 1616).
 *
 *   md+          The photo is W = min(1400px, 100vw) wide, bottom-aligned at its natural
 *                shape, so its hands sit 750 / 1536 × W ≈ 0.488 W above the bottom.
 *                The bottom padding (the room under the links row) must be at least
 *                0.488 W + 36px, so the hero grows taller rather than the photo
 *                shrinking. Landscape: min(725px, 40px + 48.9vw).
 *                Portrait: 52px + 51.5vw is already more than 36px + 48.8vw.
 *                (The source is 1536px wide, the sharpest file we have.)
 *   phones       The leftover space under the text is a "stage". The photo box is
 *                sized from it: height = (stage − 28px) × 1.95, so the hands land at
 *                least 28px + 4px (chip row padding) below the chips (1.95 × 0.504
 *                is just under 1). The stage is at least 32px + 82vw tall so the
 *                photo is always at least as wide as the screen (full bleed).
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
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+40px)] md:min-h-0 md:portrait:pb-[calc(52px+51.5vw)] md:landscape:pb-[min(725px,calc(40px+48.9vw))] lg:min-h-svh lg:pt-[calc(var(--header-h)+clamp(24px,5svh,56px))]"
    >
      {/* Readability: near-black behind the text, clearing by 55% of the hero height. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#060607_0%,rgba(6,6,7,0)_55%)]"
      />

      {/* Lamplight from just under the header onto the headline (above the photo and
          overlays, below the text). */}
      <HeroBeam />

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
            first chip on the page padding. From md: the centred dotted row, which must
            stay on one line: five links fit from lg, so tablets leave out the last. */}
        <HeroItem
          as="nav"
          aria-label="Popular loans"
          className="-mx-[var(--gutter)] mt-5 self-stretch md:mx-0 md:mt-7 md:self-center"
        >
          <ul className="no-scrollbar flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto px-[var(--gutter)] py-1 md:flex-wrap md:items-center md:justify-center md:gap-x-3 md:gap-y-0 md:overflow-visible md:px-0 md:py-0">
            {hero.links.map((link, i) => (
              <li
                key={link.href}
                className="flex shrink-0 snap-start items-center gap-3 md:max-lg:nth-[n+5]:hidden"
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

      {/* Stage: on phones it takes the space left under the text and holds the photo
          box; from md it collapses (static, zero height) and the box sizes to the section. */}
      <div className="relative min-h-[max(calc(24px+35svh),calc(32px+82vw))] flex-1 md:static md:min-h-0 md:flex-none">
        {/* Phones: full-bleed cover, bottom-anchored, height from the stage.
            md+: centred on the bottom edge, natural shape, edges feathered with
            masks (sides 18%, top 25%) so it melts into the #060607 background. */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 -z-20 aspect-[1024/1616] h-[calc((100%-28px)*1.95)] -translate-x-1/2 md:aspect-[1536/1216] md:h-auto md:w-[min(1400px,100vw)] md:[mask-composite:intersect] md:[mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_82%,transparent_100%),linear-gradient(to_bottom,transparent_0%,black_25%)] md:[-webkit-mask-composite:source-in]">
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
              alt={BG.alt}
              width={1536}
              height={1216}
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-bottom"
            />
          </picture>
          {/* Phones: melts the photo's top edge into the section colour. */}
          <div className="absolute inset-x-0 top-0 h-1/4 bg-[linear-gradient(to_bottom,#060607,rgba(6,6,7,0))] md:hidden" />
          {/* Blend into the next section, starting at the gamosa's fringe: ends in exactly
              its background (ink-950, #060607), with eased stops so no line shows. */}
          <div className="absolute inset-x-0 bottom-0 h-[7.5%] bg-[linear-gradient(to_bottom,rgba(6,6,7,0)_0%,rgba(6,6,7,0.2)_20%,rgba(6,6,7,0.68)_45%,rgba(6,6,7,0.94)_70%,#060607_90%)]" />
        </div>
      </div>
    </section>
  );
}
