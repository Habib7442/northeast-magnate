import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  loanName,
  loanPageCopy as copy,
  type LoanPage,
  type LoanType,
} from "@/content/site";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { ButtonLink } from "@/components/ui/Button";
import { HeroIntro, HeroItem } from "@/components/sections/home/hero/HeroIntro";
import { LoanHeroCard } from "./LoanHeroCard";

/**
 * The home hero's lamplight, smaller and softer, and static (CSS gradients and a
 * mask only; no animation, blur or blend modes). Sits over the text column on
 * desktop, centred on phones.
 */
export function LoanHeroBeam() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-[var(--header-h)] bottom-0 -z-10"
    >
      <div className="absolute top-0 left-1/2 h-[60%] w-[120vw] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_85%_at_50%_0%,rgba(244,232,200,0.07)_0%,rgba(228,205,150,0.035)_40%,transparent_75%)] [mask-image:linear-gradient(to_bottom,black_0%,black_30%,transparent_100%)] md:w-[min(720px,90vw)] lg:left-[28%]" />
      <div className="absolute top-0 left-1/2 w-[64vw] -translate-x-1/2 md:w-[min(380px,50vw)] lg:left-[28%]">
        <div className="h-px bg-[linear-gradient(to_right,transparent,rgba(244,232,200,0.7)_30%,rgba(251,245,228,0.85)_50%,rgba(244,232,200,0.7)_70%,transparent)]" />
        <div className="h-[44px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(251,245,228,0.16),transparent_70%)]" />
      </div>
    </div>
  );
}

/**
 * Loan page hero: split layout, about 80vh on desktop. Left (6/12): breadcrumb,
 * headline, sub, call-back + WhatsApp buttons (fade-and-rise on load). Right
 * (6/12): the loan's photo card with its widget always visible. Phones: text,
 * then the card full width.
 */
export function LoanHero({
  loan,
  page,
  whatsappPrefill,
}: {
  loan: LoanType;
  page: LoanPage;
  whatsappPrefill: string;
}) {
  const name = loanName(loan);
  const { headline } = page;

  return (
    <section
      aria-labelledby="loan-title"
      className="relative isolate overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+clamp(32px,6vh,64px))] pb-[clamp(64px,10vh,120px)] lg:flex lg:min-h-[80svh] lg:items-center lg:pb-[clamp(48px,7vh,80px)]"
    >
      <LoanHeroBeam />

      <div className="site-container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <HeroIntro className="lg:col-span-6">
          <HeroItem as="nav" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 font-mono text-[12px] tracking-[0.04em] text-text-lo">
              <li>
                <Link
                  href={copy.breadcrumbRoot.href}
                  className="transition-colors duration-300 hover:text-gold-100"
                >
                  {copy.breadcrumbRoot.label}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href={`/loans/${loan.slug}`}
                  aria-current="page"
                  className="text-text-md"
                >
                  {name}
                </Link>
              </li>
            </ol>
          </HeroItem>

          <h1 id="loan-title" className="mt-6 display-l text-text-hi">
            <HeroItem as="span" className="block">
              {headline.before} <span className="accent">{headline.accent}</span>
              {headline.after ? ` ${headline.after}` : null}
            </HeroItem>
          </h1>

          <HeroItem as="p" className="mt-5 max-w-[48ch] body-l text-text-md">
            {page.sub}
          </HeroItem>

          <HeroItem className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={copy.primaryCta.href}>
              {copy.primaryCta.label} <ArrowRight size={18} strokeWidth={1.5} />
            </ButtonLink>
            <WhatsAppLink
              prefill={whatsappPrefill}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40"
            >
              <WhatsAppIcon /> {copy.secondaryCta.label}
            </WhatsAppLink>
          </HeroItem>
        </HeroIntro>

        <div className="lg:col-span-6">
          <LoanHeroCard slug={loan.slug} />
          <p className="label mt-3 text-[10px] text-text-lo lg:ml-auto lg:max-w-[min(100%,calc(64svh*0.8))]">
            {copy.sampleCaption}
          </p>
        </div>
      </div>
    </section>
  );
}
