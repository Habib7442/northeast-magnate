import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aboutPage } from "@/content/site";
import type { SiteSettings } from "@/lib/settings";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { ButtonLink } from "@/components/ui/Button";
import { HeroIntro, HeroItem } from "@/components/sections/home/hero/HeroIntro";
import { LoanHeroBeam } from "@/components/sections/loan/LoanHeroBeam";
import { PhotoCard } from "@/components/sections/shared/PhotoCard";
import { ABOUT_PHOTO } from "./media";

/**
 * About hero: split, about 80vh, with the loan pages' soft top light. Left:
 * breadcrumb, headline, sub, buttons (fade-and-rise on load). Right: the advisor
 * photo card with a glass "EST. 2025" chip. Phones: text, then the card.
 */
export function AboutHero({ settings }: { settings: SiteSettings }) {
  const { hero } = aboutPage;

  return (
    <section
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+clamp(32px,6vh,64px))] pb-[clamp(64px,10vh,120px)] lg:flex lg:min-h-[80svh] lg:items-center lg:pb-[clamp(48px,7vh,80px)]"
    >
      <LoanHeroBeam />

      <div className="site-container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <HeroIntro className="lg:col-span-6">
          <HeroItem as="nav" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 font-mono text-[12px] tracking-[0.04em] text-text-lo">
              <li>
                <Link href="/" className="transition-colors duration-300 hover:text-gold-100">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/about" aria-current="page" className="text-text-md">
                  About
                </Link>
              </li>
            </ol>
          </HeroItem>

          <h1 id="about-title" className="mt-6 display-l text-text-hi">
            <HeroItem as="span" className="block">
              {hero.headline.before} <span className="accent">{hero.headline.accent}</span>
            </HeroItem>
            <HeroItem as="span" className="block">
              {hero.headline.after}
            </HeroItem>
          </h1>

          <HeroItem as="p" className="mt-5 max-w-[50ch] body-l text-text-md">
            {hero.sub}
          </HeroItem>

          <HeroItem className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={hero.primaryCta.href}>
              {hero.primaryCta.label} <ArrowRight size={18} strokeWidth={1.5} />
            </ButtonLink>
            <WhatsAppLink
              prefill={aboutPage.whatsappPrefill}
              number={settings.whatsapp}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40"
            >
              <WhatsAppIcon /> {hero.secondaryCta.label}
            </WhatsAppLink>
          </HeroItem>
        </HeroIntro>

        <div className="lg:col-span-6">
          <PhotoCard photo={ABOUT_PHOTO} alt={hero.imageAlt}>
            <p className="glass label flex items-center gap-2.5 rounded-full px-4 py-2 text-[11px] text-text-hi">
              <span aria-hidden className="size-1.5 shrink-0 bg-gold-300" />
              {hero.chip}
            </p>
          </PhotoCard>
        </div>
      </div>
    </section>
  );
}
