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

const SOLID_AFTER = 10;

/** Nav links: Manrope 15px; hover turns them gold-100 and draws a 1px
 *  underline from left to right (.link-underline, CSS only). Active page: text-hi. */
const NAV_LINK =
  "link-underline py-1 text-[15px] font-medium whitespace-nowrap text-text-md transition-colors duration-300 hover:text-gold-100 focus-visible:text-gold-100 aria-[current=page]:not-hover:not-focus-visible:text-text-hi";

/**
 * Always visible: 68px tall on phones, 84px from lg (--header-h). From lg the two
 * outer grid columns are equal, so the links sit in the centre of the header.
 * Transparent at the very top; past 10px it gets a solid ink background and a gold
 * hairline. The solid layer switches on at once, so content never shows through
 * mid-fade, and fades out (opacity only) back at the top. No backdrop-filter.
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
            "absolute inset-0 border-b border-gold-line bg-ink-950 transition-opacity",
            solid ? "opacity-100 duration-0" : "opacity-0 duration-300",
          )}
        />
        <div className="site-container relative flex h-[var(--header-h)] items-center justify-between gap-5 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Logo className="lg:justify-self-start" />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href} className="flex">
                  <Link
                    href={item.href}
                    aria-current={item.href === pathname ? "page" : undefined}
                    className={NAV_LINK}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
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
