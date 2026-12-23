"use client";

import { ArrowRight } from "lucide-react";
import * as m from "motion/react-m";
import {
  stagger,
  useReducedMotion,
  type Transition,
  type Variants,
} from "motion/react";
import { finalCta } from "@/content/site";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { WhatsAppIcon } from "@/components/brand/icons";
import { ButtonLink } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { EASE_ASCENT } from "@/lib/motion";
import { telHref } from "@/lib/whatsapp";

/** When the content starts rising (just after the line has drawn). */
const CONTENT_DELAY = 0.45;

/**
 * The final CTA panel. Light (CSS gradients only, like the hero): a thin glowing
 * line at the top centre and a soft radial wash under it. On enter, once: the
 * line scales in from the centre, the wash fades in, then the mark, title, text,
 * buttons and phone fade and rise one after another (0.08s).
 * `ctaHref` overrides the consultation link (loan pages preselect their loan).
 * `phone` and `whatsapp` come from getSiteSettings() (via FinalCta).
 */
export function FinalCtaPanel({
  ctaHref = finalCta.primaryCta.href,
  whatsappPrefill,
  phone,
  whatsapp,
}: {
  ctaHref?: string;
  whatsappPrefill?: string;
  phone: string;
  whatsapp: string;
}) {
  const reduced = useReducedMotion() ?? false;
  const tel = telHref(phone);
  const timing = (t: Transition): Transition => (reduced ? { duration: 0 } : t);

  const line: Variants = {
    hidden: { scaleX: 0 },
    show: {
      scaleX: 1,
      transition: timing({ duration: 0.9, ease: EASE_ASCENT }),
    },
  };
  const wash: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: timing({ delay: 0.3, duration: 1.2, ease: EASE_ASCENT }),
    },
  };
  const content: Variants = {
    hidden: {},
    show: {
      transition: reduced
        ? {}
        : { delayChildren: stagger(0.08, { startDelay: CONTENT_DELAY }) },
    },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: timing({ duration: 0.7, ease: EASE_ASCENT }),
    },
  };

  return (
    <m.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="relative isolate overflow-hidden rounded-[24px] border border-gold-line bg-ink-900 px-5 py-10 md:rounded-[32px] md:p-[clamp(48px,8vw,96px)]"
    >
      {/* Light: wash first (under), then the line and its small glow. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <m.div
          variants={wash}
          className="absolute top-0 left-1/2 h-[85%] w-[140%] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_85%_at_50%_0%,rgba(244,232,200,0.10)_0%,rgba(228,205,150,0.045)_40%,transparent_75%)] [mask-image:linear-gradient(to_bottom,black_0%,black_30%,transparent_100%)] md:w-[min(820px,110%)] md:bg-[radial-gradient(ellipse_50%_85%_at_50%_0%,rgba(244,232,200,0.12)_0%,rgba(228,205,150,0.055)_40%,transparent_75%)]"
        />
        <m.div
          variants={line}
          className="absolute top-0 left-1/2 w-[80%] -translate-x-1/2 md:w-[min(480px,60%)]"
        >
          <div className="h-px bg-[linear-gradient(to_right,transparent,#F4E8C8_30%,#FBF5E4_50%,#F4E8C8_70%,transparent)]" />
          <div className="h-[60px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(251,245,228,0.24),transparent_70%)]" />
        </m.div>
      </div>

      <m.div
        variants={content}
        className="relative flex flex-col items-center text-center"
      >
        <m.div variants={item}>
          {/* The rhino mark (public/brand/mark.png) as a mask over the gold
              gradient, so it reads gold. 235×256 → 66×72. */}
          <span
            aria-hidden
            className="block h-[72px] w-[66px] bg-[image:var(--gold-grad)] [mask-image:url(/brand/mark.png)] [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat]"
          />
        </m.div>

        <m.h2
          id="final-cta-title"
          variants={item}
          className="mt-8 display-l text-text-hi"
        >
          {finalCta.title.before}{" "}
          <span className="accent">{finalCta.title.accent}</span>
        </m.h2>

        <m.p variants={item} className="mt-5 max-w-[46ch] body-l text-text-md">
          {finalCta.sub}
        </m.p>

        <m.div
          variants={item}
          className="mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center"
        >
          <ButtonLink href={ctaHref}>
            {finalCta.primaryCta.label}{" "}
            <ArrowRight size={18} strokeWidth={1.5} />
          </ButtonLink>
          <WhatsAppLink
            prefill={whatsappPrefill}
            number={whatsapp}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40">
            <WhatsAppIcon /> {finalCta.secondaryCta.label}
          </WhatsAppLink>
        </m.div>

        <m.div variants={item} className="mt-12 flex flex-col items-center">
          <p className="label text-text-lo">{finalCta.phoneLabel}</p>
          {tel ? (
            <a
              href={tel}
              className="mt-3 display-s text-text-hi transition-colors duration-300 hover:text-gold-100"
            >
              {phone}
            </a>
          ) : (
            <Placeholder
              value={phone}
              className="mt-3 display-s text-text-hi"
            />
          )}
        </m.div>
      </m.div>
    </m.div>
  );
}
