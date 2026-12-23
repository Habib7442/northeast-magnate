"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import { nav, navActions } from "@/content/site";
import { cn } from "@/lib/cn";
import { useUiStore } from "@/stores/ui";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { NavMore } from "./NavMore";

const SOLID_AFTER = 20;

/** Nav links: Manrope 14–15px; hover turns them gold-100 and draws a 1px
 *  underline from left to right (.link-underline, CSS only). */
const NAV_LINK =
  "link-underline py-1 text-[14px] font-medium whitespace-nowrap text-text-md transition-colors duration-300 hover:text-gold-100 focus-visible:text-gold-100 aria-[current=page]:text-gold-100 min-[1440px]:text-[15px]";

/** About and Contact: in the bar from 1440px, in the "More" dropdown below it
 *  (with the larger logo, all seven links only fit from 1440px without wrapping). */
const moreItems = nav.filter((item) => item.more);

/**
 * Always visible: 64px tall on phones, 72px from lg (--header-h). Transparent at the very top; past 20px it gets a solid ink
 * background and a gold hairline so content never shows through. The solid
 * layer fades in with opacity only (no backdrop-filter).
 */
export function Header() {
  const [solid, setSolid] = useState(false);
  const menuOpen = useUiStore((s) => s.menuOpen);
  const setMenuOpen = useUiStore((s) => s.setMenuOpen);
  const pathname = usePathname();

  useEffect(() => {
    const update = () => setSolid(window.scrollY > SOLID_AFTER);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 border-b border-gold-line bg-[rgba(6,6,7,0.92)] transition-opacity duration-300",
            solid ? "opacity-100" : "opacity-0",
          )}
        />
        <div className="site-container relative flex h-[var(--header-h)] items-center justify-between gap-5">
          <Logo wordClassName="lg:max-xl:hidden" />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-5">
              {nav.map((item) => (
                <li key={item.href} className={item.more ? "hidden min-[1440px]:block" : undefined}>
                  <Link
                    href={item.href}
                    aria-current={item.href === pathname ? "page" : undefined}
                    className={NAV_LINK}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="min-[1440px]:hidden">
                <NavMore
                  label={navActions.more}
                  items={moreItems}
                  linkClassName={NAV_LINK}
                  activeHref={pathname}
                />
              </li>
            </ul>
          </nav>

          <div className="hidden shrink-0 items-center justify-end gap-5 lg:flex">
            <Link
              href={navActions.login.href}
              aria-current={navActions.login.href === pathname ? "page" : undefined}
              className={NAV_LINK}
            >
              {navActions.login.label}
            </Link>
            <ButtonLink
              href={navActions.consult.href}
              size="sm"
              className="h-10 min-h-10 px-[18px] py-0 text-[14px] font-medium whitespace-nowrap"
            >
              {navActions.consult.label}
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-full border border-gold-line text-text-hi lg:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>
        </div>
      </header>
      <MobileMenu />
    </>
  );
}
