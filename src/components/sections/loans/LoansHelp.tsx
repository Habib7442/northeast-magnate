import { ArrowRight } from "lucide-react";
import { loansOverview } from "@/content/site";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";

/**
 * /loans "Still deciding?" panel: wide, glass-style (translucent fill, inset
 * highlight, soft gold wash; no backdrop blur on a flat background).
 */
export function LoansHelp({ whatsappPrefill }: { whatsappPrefill: string }) {
  const { help } = loansOverview;

  return (
    <section aria-labelledby="loans-help-title" className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
      <div className="site-container">
        <Reveal className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[28px] border border-gold-line bg-[rgba(16,16,19,0.6)] p-6 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] sm:p-8 md:p-12">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_15%_0%,rgba(228,205,150,0.08),rgba(228,205,150,0)_70%)]"
          />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <h2
              id="loans-help-title"
              className="max-w-[30ch] font-serif text-[1.625rem] leading-[1.2] tracking-[-0.01em] text-text-hi md:text-[2rem]"
            >
              {help.title}
            </h2>
            <div className="flex shrink-0 flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={help.primaryCta.href}>
                {help.primaryCta.label} <ArrowRight size={18} strokeWidth={1.5} />
              </ButtonLink>
              <WhatsAppLink
                prefill={whatsappPrefill}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40"
              >
                <WhatsAppIcon /> {help.secondaryCta.label}
              </WhatsAppLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
