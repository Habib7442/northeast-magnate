"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import { nav, navActions } from "@/content/site";
import { cn } from "@/lib/cn";
import { useUiStore } from "@/stores/ui";
import { Logo } from "@/components/brand/Logo";
import { LiveClock } from "@/components/brand/LiveClock";
import { WhatsAppIcon } from "@/components/brand/icons";
import { ButtonLink } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { WhatsAppLink } from "./WhatsAppLink";

const SOLID_AFTER = 20;

/**
 * Always visible. Transparent at the very top; past 20px it gets a solid ink
 * background and a gold hairline so content never shows through. The solid
 * layer fades in with opacity only (no backdrop-filter).
 */
export function Header() {
  const [solid, setSolid] = useState(false);
  const menuOpen = useUiStore((s) => s.menuOpen);
  const setMenuOpen = useUiStore((s) => s.setMenuOpen);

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
        <div className="site-container relative flex h-[var(--header-h)] items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Logo className="lg:[&>span]:hidden xl:[&>span]:flex" />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline py-1 text-[15px] font-medium text-text-md transition-colors hover:text-text-hi">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center justify-end gap-5 lg:flex">
            <LiveClock className="hidden min-[1440px]:block" />
            <Link href={navActions.track.href} className="link-underline label py-1 whitespace-nowrap text-text-md transition-colors hover:text-text-hi">
              {navActions.track.label}
            </Link>
            <WhatsAppLink
              aria-label="Talk on WhatsApp"
              className="inline-flex size-10 items-center justify-center rounded-full border border-gold-line text-text-hi transition-colors hover:border-gold-500/40 hover:text-gold-100"
            >
              <WhatsAppIcon size={18} />
            </WhatsAppLink>
            <ButtonLink href={navActions.callBack.href} size="sm">
              {navActions.callBack.label}
              <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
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
