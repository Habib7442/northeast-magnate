import { brand, footer, isPlaceholder } from "@/content/site";
import { openingHoursSpecification, type SiteSettings } from "@/lib/settings";

/** Unconfirmed [[PLACEHOLDER]] values are left out of structured data. */
const known = (value: string) => (isPlaceholder(value) ? undefined : value);

export function postalAddress(settings: SiteSettings) {
  return {
    "@type": "PostalAddress",
    streetAddress: settings.streetAddress,
    addressLocality: brand.city,
    addressRegion: brand.region,
    postalCode: settings.postalCode,
    addressCountry: "IN",
  };
}

export function organizationSchema(site: string, settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site}/#organization`,
    name: brand.name,
    slogan: brand.tagline,
    description: footer.shortLine,
    foundingDate: String(brand.since),
    url: `${site}/`,
    logo: `${site}/brand/mark.png`,
    telephone: known(settings.phone),
    email: known(settings.email),
    address: postalAddress(settings),
  };
}

export function localBusinessSchema(site: string, settings: SiteSettings) {
  const hoursConfirmed = !isPlaceholder(settings.hours);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site}/#localbusiness`,
    name: brand.name,
    description: footer.shortLine,
    url: `${site}/`,
    image: `${site}/brand/mark.png`,
    parentOrganization: { "@id": `${site}/#organization` },
    telephone: known(settings.phone),
    email: known(settings.email),
    address: postalAddress(settings),
    areaServed: [
      { "@type": "State", name: "Assam" },
      { "@type": "Place", name: "Northeast India" },
    ],
    hasMap: isPlaceholder(settings.address) ? undefined : settings.mapUrl,
    openingHoursSpecification: hoursConfirmed ? openingHoursSpecification(settings.schedule) : undefined,
  };
}
