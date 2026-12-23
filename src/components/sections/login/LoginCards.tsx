import { BriefcaseBusiness, ShieldCheck, UserRound } from "lucide-react";
import { loginPage, type LoginCardIcon } from "@/content/site";
import { staffSignInUrl } from "@/lib/env";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { HeroItem } from "@/components/sections/home/hero/HeroIntro";

const ICONS: Record<LoginCardIcon, typeof UserRound> = {
  customer: UserRound,
  employee: BriefcaseBusiness,
  admin: ShieldCheck,
};

/**
 * /login: three glass-style cards (customer, employee, admin), side by side from
 * md, stacked on phones. Translucent fill, inset highlight and a soft gold wash;
 * no backdrop blur (they sit on a flat background). Each fades and rises in on
 * load with the hero text (HeroIntro stagger).
 *
 * Customers go to /track. Staff buttons go to the separate staff panel
 * (NEXT_PUBLIC_ADMIN_URL/sign-in?role=…), or to /login/staff until it exists.
 * No staff screens live in this project.
 */
export function LoginCards() {
  return (
    <div className="mt-12 grid w-full max-w-[1120px] gap-4 text-left md:mt-14 md:grid-cols-3 lg:gap-5">
      {loginPage.cards.map((card) => {
        const Icon = ICONS[card.icon];
        const label = (
          <>
            {card.cta} <span aria-hidden>→</span>
          </>
        );
        let button;
        if (card.kind === "customer") {
          button = (
            <ButtonLink href={card.href} className="w-full">
              {label}
            </ButtonLink>
          );
        } else {
          const href = staffSignInUrl(card.role);
          // The staff panel is a separate site: a plain link, not client navigation.
          button = href.startsWith("/") ? (
            <ButtonLink href={href} variant="ghost" className="w-full">
              {label}
            </ButtonLink>
          ) : (
            <ButtonAnchor href={href} variant="ghost" className="w-full">
              {label}
            </ButtonAnchor>
          );
        }
        return (
          <HeroItem key={card.title} className="flex">
            <article className="relative isolate flex w-full flex-col overflow-hidden rounded-[24px] border border-gold-line bg-[rgba(16,16,19,0.6)] p-6 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] transition-colors duration-500 hover:border-gold-500/30 sm:p-7">
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(228,205,150,0.09),rgba(228,205,150,0)_70%)]"
              />
              <span className="grid size-14 place-items-center rounded-full border border-gold-line text-gold-300">
                <Icon size={26} strokeWidth={1.25} aria-hidden />
              </span>
              <h2 className="mt-7 display-s text-text-hi">{card.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-text-md">{card.line}</p>
              <div className="mt-auto pt-8">{button}</div>
            </article>
          </HeroItem>
        );
      })}
    </div>
  );
}
