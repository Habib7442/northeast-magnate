import Link from "next/link";
import type { ReactNode } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HeroIntro, HeroItem } from "@/components/sections/home/hero/HeroIntro";
import { PageHeroBeam } from "./PageHeroBeam";

/**
 * Centred page hero (about 60vh) under the soft top light beam: breadcrumb,
 * label, headline with an italic gold accent, sub, and optional buttons. Fades
 * and rises in on load (HeroIntro). Used by /free-consultation, /faq and
 * /emi-calculator.
 */
export function PageHero({
  id,
  crumb,
  label,
  title,
  sub,
  children,
  compact = false,
}: {
  id: string;
  crumb: { label: string; href: string };
  label: string;
  title: { before: string; accent: string; after?: string };
  sub: ReactNode;
  children?: ReactNode;
  /** Shorter hero, for pages whose main tool should show above the fold. */
  compact?: boolean;
}) {
  return (
    <section
      aria-labelledby={id}
      className={
        compact
          ? "relative isolate overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+clamp(40px,7vh,80px))] pb-[clamp(40px,6vh,64px)]"
          : "relative isolate flex items-center overflow-hidden bg-ink-950 md:min-h-[60svh] pt-[calc(var(--header-h)+clamp(40px,7vh,80px))] pb-[clamp(48px,8vh,96px)]"
      }
    >
      <PageHeroBeam />

      <HeroIntro className="site-container flex w-full flex-col items-center text-center">
        <HeroItem as="nav" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 font-mono text-[12px] tracking-[0.04em] text-text-lo">
            <li>
              <Link href="/" className="transition-colors duration-300 hover:text-gold-100">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={crumb.href} aria-current="page" className="text-text-md">
                {crumb.label}
              </Link>
            </li>
          </ol>
        </HeroItem>

        <HeroItem className="mt-8">
          <SectionLabel>{label}</SectionLabel>
        </HeroItem>

        <h1 id={id} className="mt-6 max-w-[18ch] display-l text-text-hi">
          <HeroItem as="span" className="block">
            {title.before} <span className="accent">{title.accent}</span>
            {title.after ? ` ${title.after}` : null}
          </HeroItem>
        </h1>

        <HeroItem as="p" className="mt-5 max-w-[48ch] body-l text-text-md">
          {sub}
        </HeroItem>

        {children && (
          <HeroItem className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
            {children}
          </HeroItem>
        )}
      </HeroIntro>
    </section>
  );
}
