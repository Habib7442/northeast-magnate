import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { loginPage } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { HeroIntro, HeroItem } from "@/components/sections/home/hero/HeroIntro";
import { PageHeroBeam } from "@/components/sections/shared/PageHeroBeam";

const { staffSoon } = loginPage;

export const metadata: Metadata = {
  title: staffSoon.seo.title,
  robots: { index: false, follow: false },
};

/**
 * Temporary target of the Employee / Admin buttons on /login, until the separate
 * staff panel is live and NEXT_PUBLIC_ADMIN_URL is set. Remove it then.
 */
export default function StaffComingSoonPage() {
  return (
    <section
      aria-labelledby="staff-title"
      className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+clamp(40px,7vh,80px))] pb-[clamp(64px,10vh,120px)]"
    >
      <PageHeroBeam />

      <HeroIntro className="site-container flex flex-col items-center text-center">
        <h1 id="staff-title" className="display-l text-text-hi">
          <HeroItem as="span" className="block">
            {staffSoon.title.before} <span className="accent">{staffSoon.title.accent}</span>
          </HeroItem>
        </h1>
        <HeroItem as="p" className="mt-5 max-w-[46ch] body-l text-text-md">
          {staffSoon.sub}
        </HeroItem>
        <HeroItem className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
          <ButtonLink href={staffSoon.track.href}>
            {staffSoon.track.label} <span aria-hidden>→</span>
          </ButtonLink>
          <ButtonLink href={staffSoon.back.href} variant="ghost">
            <ArrowLeft size={18} strokeWidth={1.5} /> {staffSoon.back.label}
          </ButtonLink>
        </HeroItem>
      </HeroIntro>
    </section>
  );
}
