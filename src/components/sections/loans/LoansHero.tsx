import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { loansOverview } from "@/content/site";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HeroIntro, HeroItem } from "@/components/sections/home/hero/HeroIntro";
import { PageHeroBeam } from "@/components/sections/shared/PageHeroBeam";

/**
 * /loans hero: about 60vh, centred. Breadcrumb, label, headline, sub and two
 * buttons fade and rise in on load (HeroIntro).
 */
export function LoansHero({ whatsappPrefill }: { whatsappPrefill: string }) {
  const { hero } = loansOverview;

  return (
    <section
      aria-labelledby="loans-page-title"
      className="relative isolate flex min-h-[60svh] items-center overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+clamp(40px,7vh,80px))] pb-[clamp(56px,9vh,104px)]"
    >
      <PageHeroBeam />

      <HeroIntro className="site-container flex flex-col items-center text-center">
        <HeroItem as="nav" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 font-mono text-[12px] tracking-[0.04em] text-text-lo">
            <li>
              <Link href="/" className="transition-colors duration-300 hover:text-gold-100">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/loans" aria-current="page" className="text-text-md">
                Loans
              </Link>
            </li>
          </ol>
        </HeroItem>

        <HeroItem className="mt-8">
          <SectionLabel>{hero.label}</SectionLabel>
        </HeroItem>

        <h1 id="loans-page-title" className="mt-6 max-w-[16ch] display-l text-text-hi">
          <HeroItem as="span" className="block">
            {hero.headline.before} <span className="accent">{hero.headline.accent}</span>
          </HeroItem>
        </h1>

        <HeroItem as="p" className="mt-5 max-w-[46ch] body-l text-text-md">
          {hero.sub}
        </HeroItem>

        <HeroItem className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
          <ButtonLink href={hero.primaryCta.href}>
            {hero.primaryCta.label} <ArrowRight size={18} strokeWidth={1.5} />
          </ButtonLink>
          <WhatsAppLink
            prefill={whatsappPrefill}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40"
          >
            <WhatsAppIcon /> {hero.secondaryCta.label}
          </WhatsAppLink>
        </HeroItem>
      </HeroIntro>
    </section>
  );
}
