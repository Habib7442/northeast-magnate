"use client";

import type { ComponentProps, MouseEvent } from "react";
import { whatsappHref } from "@/lib/whatsapp";

type Props = Omit<ComponentProps<"a">, "href" | "target" | "rel"> & {
  /** Message template; {page} becomes the page title. Default: the site-wide message. */
  prefill?: string;
  /** The number to message (e.g. from getSiteSettings()). Default: `contact.whatsapp`. */
  number?: string;
};

/**
 * wa.me link whose prefilled message names the page the visitor is on (PRD F5).
 * The href is rebuilt from document.title at click time, so it can live in
 * server-rendered layouts.
 */
export function WhatsAppLink({ onClick, prefill, number, children, ...rest }: Props) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.href = whatsappHref(document.title, prefill, number);
    onClick?.(e);
  };
  return (
    <a href={whatsappHref("Website", prefill, number)} target="_blank" rel="noopener noreferrer" onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
