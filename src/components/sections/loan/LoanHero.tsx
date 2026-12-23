import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  consultationHref,
  loanName,
  loanPageCopy as copy,
  type LoanPage,
  type LoanType,
} from "@/content/site";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { ButtonLink } from "@/components/ui/Button";
import { HeroIntro, HeroItem } from "@/components/sections/home/hero/HeroIntro";
import { LoanHeroBeam } from "./LoanHeroBeam";
import { LoanHeroCard } from "./LoanHeroCard";

/**
 * Loan page hero: split layout, about 80vh on desktop. Left (5/12): breadcrumb,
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
        <HeroIntro className="lg:col-span-5">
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

          <HeroItem className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink href={consultationHref(loan.slug)}>
              {copy.primaryCta.label} <ArrowRight size={18} strokeWidth={1.5} />
            </ButtonLink>
            <WhatsAppLink
              prefill={whatsappPrefill}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold whitespace-nowrap text-text-hi transition-colors duration-300 hover:border-gold-500/40"
            >
              <WhatsAppIcon /> {copy.secondaryCta.label}
            </WhatsAppLink>
          </HeroItem>
        </HeroIntro>

        <div className="lg:col-span-7">
          <LoanHeroCard slug={loan.slug} />
          <p className="label mt-3 text-[10px] text-text-lo">
            {copy.sampleCaption}
          </p>
        </div>
      </div>
    </section>
  );
}
