import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { contactPage, isPlaceholder } from "@/content/site";
import type { SiteSettings } from "@/lib/settings";
import { telHref } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { Placeholder } from "@/components/ui/Placeholder";
import { HeroIntro, HeroItem } from "@/components/sections/home/hero/HeroIntro";
import { LoanHeroBeam } from "@/components/sections/loan/LoanHeroBeam";
import { PhotoCard, sizedPhoto } from "@/components/sections/shared/PhotoCard";
import { OpenStatus } from "./OpenStatus";

const PHOTO = sizedPhoto("contact-office", [640, 1024], { width: 1024, height: 1536 }, "center 62%");

const ROW =
  "group relative flex items-center gap-4 border-b border-gold-line py-5 sm:gap-5 md:py-6";

/** Icon circle, mono label, serif value; hover: value to gold-100, arrow slides in from the left. */
function RowBody({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <>
      <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border border-gold-line text-gold-300">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="label block text-[11px] text-text-lo">{label}</span>
        <span className="mt-1 block display-s break-words text-text-hi transition-colors duration-300 group-hover:text-gold-100">
          <Placeholder value={value} />
        </span>
      </span>
      <span
        aria-hidden
        className="-translate-x-2 text-[1.25rem] text-gold-300 opacity-0 transition-[transform,opacity] duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:translate-x-0"
      >
        →
      </span>
    </>
  );
}

/**
 * Contact hero: split, about 70vh. Left: breadcrumb, headline, sub, then three
 * full-width contact rows (call, WhatsApp, email). Right: the office photo card
 * with a glass chip showing the hours and an open/closed status.
 */
export function ContactHero({ settings }: { settings: SiteSettings }) {
  const { hero } = contactPage;
  const tel = telHref(settings.phone);
  const mail = isPlaceholder(settings.email) ? null : `mailto:${settings.email}`;
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300";

  return (
    <section
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+clamp(32px,6vh,64px))] pb-[clamp(64px,10vh,120px)] lg:flex lg:min-h-[70svh] lg:items-center lg:pb-[clamp(48px,7vh,80px)]"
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
                <Link href="/contact" aria-current="page" className="text-text-md">
                  Contact
                </Link>
              </li>
            </ol>
          </HeroItem>

          <h1 id="contact-title" className="mt-6 display-l text-text-hi">
            <HeroItem as="span" className="block">
              {hero.headline.before} <span className="accent">{hero.headline.accent}</span>
            </HeroItem>
          </h1>

          <HeroItem as="p" className="mt-5 max-w-[46ch] body-l text-text-md">
            {hero.sub}
          </HeroItem>

          <HeroItem className="mt-8 border-t border-gold-line">
            <ul>
              <li>
                {tel ? (
                  <a href={tel} className={`${ROW} ${focus}`}>
                    <RowBody icon={<Phone size={18} strokeWidth={1.25} />} label={hero.rows.call} value={settings.phone} />
                  </a>
                ) : (
                  <div className={ROW}>
                    <RowBody icon={<Phone size={18} strokeWidth={1.25} />} label={hero.rows.call} value={settings.phone} />
                  </div>
                )}
              </li>
              <li>
                <WhatsAppLink prefill={contactPage.whatsappPrefill} number={settings.whatsapp} className={`${ROW} ${focus}`}>
                  <RowBody icon={<WhatsAppIcon size={18} />} label={hero.rows.whatsapp} value={settings.whatsapp} />
                </WhatsAppLink>
              </li>
              <li>
                {mail ? (
                  <a href={mail} className={`${ROW} ${focus}`}>
                    <RowBody icon={<Mail size={18} strokeWidth={1.25} />} label={hero.rows.email} value={settings.email} />
                  </a>
                ) : (
                  <div className={ROW}>
                    <RowBody icon={<Mail size={18} strokeWidth={1.25} />} label={hero.rows.email} value={settings.email} />
                  </div>
                )}
              </li>
            </ul>
          </HeroItem>
        </HeroIntro>

        <div className="lg:col-span-6">
          <PhotoCard photo={PHOTO} alt={hero.imageAlt}>
            <div className="glass flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 rounded-[18px] px-4 py-2.5 text-center">
              <span className="text-[13px] text-text-hi">
                <Placeholder value={settings.hours} />
              </span>
              <OpenStatus schedule={settings.schedule} labels={hero.status} />
            </div>
          </PhotoCard>
        </div>
      </div>
    </section>
  );
}
