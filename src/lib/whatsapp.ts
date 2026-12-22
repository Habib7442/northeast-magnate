import { contact, isPlaceholder } from "@/content/site";

/** Digits only, with India's country code added for 10-digit numbers. */
export function normalizeWhatsappNumber(raw: string): string | null {
  if (isPlaceholder(raw)) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return digits;
  return null;
}

/**
 * wa.me link with a prefilled message (default: the one from CONTENT.md).
 * {page} in the template is replaced with the page title.
 * Falls back to wa.me without a number (opens WhatsApp's own picker)
 * while the real number is still a placeholder.
 */
export function whatsappHref(
  pageTitle: string,
  template: string = contact.whatsappPrefill,
  /** The number to message. Default: `contact.whatsapp`. */
  whatsapp: string = contact.whatsapp,
): string {
  const number = normalizeWhatsappNumber(whatsapp);
  const text = encodeURIComponent(template.replace("{page}", pageTitle));
  return number
    ? `https://wa.me/${number}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export function telHref(raw: string): string | null {
  if (isPlaceholder(raw)) return null;
  const digits = raw.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : null;
}
