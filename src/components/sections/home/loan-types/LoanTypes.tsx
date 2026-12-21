import Link from "next/link";
import { loanTypesSection } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LoanTypesGrid } from "./LoanTypesGrid";

/**
 * Home section 02: the six loan types.
 * Header (Reveal), tab switcher + cards (LoanTypesGrid: staggered entrance, filter
 * with AnimatePresence + layout), swipe hint on phones, sample-illustration caption.
 * Hover is CSS only.
 */
export function LoanTypes() {
  const { title } = loanTypesSection;

  return (
    <section
      id="loans"
      aria-labelledby="loans-title"
      className="bg-ink-950 py-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <SectionLabel>{loanTypesSection.label}</SectionLabel>
            <h2 id="loans-title" className="mt-6 display-m text-text-hi">
              {title.before} <span className="accent">{title.accent}</span>{" "}
              {title.after}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[44ch] text-text-md">
              {loanTypesSection.intro}
            </p>
            <Link
              href={loanTypesSection.allLink.href}
              className="link-underline mt-4 inline-flex items-center gap-2 font-medium text-gold-100"
            >
              {loanTypesSection.allLink.label} <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>

        <LoanTypesGrid cta={loanTypesSection.cardCta} />

        <p aria-hidden className="label mt-5 text-text-lo md:hidden">
          {loanTypesSection.swipeHint} →
        </p>
        <p className="mt-8 text-center body-s text-text-lo">
          {loanTypesSection.caption}
        </p>
      </div>
    </section>
  );
}
