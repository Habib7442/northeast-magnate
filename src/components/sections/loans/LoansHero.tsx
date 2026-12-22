import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { loansOverview } from "@/content/site";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HeroIntro, HeroItem } from "@/components/sections/home/hero/HeroIntro";

/**
 * The home hero's lamplight (same layers and strengths as HeroBeam), static:
 * CSS gradients and a mask only, no animation, blur or blend modes.
 */
function LoansHeroBeam() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-[var(--header-h)] bottom-0 -z-10 [--wash-peak:rgba(244,232,200,0.10)] [--wash-mid:rgba(228,205,150,0.046)] [--beam-ambient:rgba(228,205,150,0.075)] md:[--wash-peak:rgba(244,232,200,0.13)] md:[--wash-mid:rgba(228,205,150,0.06)] md:[--beam-ambient:rgba(228,205,150,0.10)]"
    >
      <div className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,var(--beam-ambient),transparent_70%)]" />
      <div className="absolute top-0 left-1/2 h-[70%] w-[140vw] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_85%_at_50%_0%,var(--wash-peak)_0%,var(--wash-mid)_40%,transparent_75%)] [mask-image:linear-gradient(to_bottom,black_0%,black_30%,transparent_100%)] md:w-[min(900px,110vw)]" />
      <div className="absolute top-0 left-1/2 w-[80vw] -translate-x-1/2 md:w-[min(560px,70vw)]">
        <div className="h-px bg-[linear-gradient(to_right,transparent,#F4E8C8_30%,#FBF5E4_50%,#F4E8C8_70%,transparent)]" />
        <div className="h-[60px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(251,245,228,0.28),transparent_70%)]" />
      </div>
    </div>
  );
}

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
      <LoansHeroBeam />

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
