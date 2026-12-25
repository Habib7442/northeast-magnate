import "server-only";
import {
  brand,
  companyDetails,
  contact,
  isPlaceholder,
  type OpeningHours,
} from "@/content/site";

/** Company details shown on the site (phone, address, hours, registration…). */
export type SiteSettings = {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  /** Street line and PIN code on their own, for structured data. */
  streetAddress: string;
  postalCode: string;
  /** Hours as shown to people, e.g. "Mon–Fri 10 AM – 6 PM · Sat 10 AM – 4 PM". */
  hours: string;
  /** The same hours as data (IST), for the "Open now" status and schema. */
  schedule: readonly OpeningHours[];
  /** "Get directions" link (opens Google Maps). */
  mapUrl: string;
  /** Google Maps embed URL for the contact page's map (loaded only on click). */
  mapEmbedUrl: string;
  registeredName: string;
  registration: string;
  grievanceOfficer: { name: string; email: string; phone: string };
};

/**
 * Company details for every page that shows them. Pages call this and never
 * hard-code a phone number, address or the like.
 *
 * Source today: site.ts (`contact`, `companyDetails`), where unconfirmed values
 * are [[PLACEHOLDER: …]]. TODO: read the row from Supabase once the admin
 * project adds a settings table to the shared schema (docs/DATABASE.md), keeping
 * site.ts as the fallback. This function is async so callers don't change then.
 *
 * The map and the directions link search for the office address, until the
 * client's own Google Maps link is added (companyDetails.mapUrl).
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  const cityQuery = `${brand.city}, ${brand.region}`;
  const mapQuery = isPlaceholder(contact.address) ? cityQuery : contact.address;

  return {
    phone: contact.phone,
    whatsapp: contact.whatsapp,
    email: contact.email,
    address: contact.address,
    streetAddress: contact.streetAddress,
    postalCode: contact.postalCode,
    hours: contact.hours,
    schedule: companyDetails.schedule,
    mapUrl: isPlaceholder(companyDetails.mapUrl)
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`
      : companyDetails.mapUrl,
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`,
    registeredName: companyDetails.registeredName,
    registration: companyDetails.registration,
    grievanceOfficer: companyDetails.grievanceOfficer,
  };
}

/** schema.org openingHoursSpecification for the LocalBusiness JSON-LD. */
export function openingHoursSpecification(schedule: readonly OpeningHours[]) {
  return schedule.map((s) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: s.days.map((d) => `https://schema.org/${d}`),
    opens: s.opens,
    closes: s.closes,
  }));
}
