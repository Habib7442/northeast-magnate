import type { Metadata } from "next";
import { brand, contactPage } from "@/content/site";
import { publicEnv } from "@/lib/env";
import { getSiteSettings } from "@/lib/settings";
import { localBusinessSchema } from "@/lib/schema";
import { defaultOgImage } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/sections/home/faq/Faq";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { OfficeMap } from "@/components/sections/contact/OfficeMap";

const { seo } = contactPage;

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_IN",
    title: seo.title,
    description: seo.description,
    url: "/contact",
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

/** Contact (PRD F6): contact rows, form + office details, click-to-load map, mini FAQ. */
export default async function ContactPage() {
  const settings = await getSiteSettings();
  const site = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

  return (
    <>
      <JsonLd data={localBusinessSchema(site, settings)} />
      <ContactHero settings={settings} />
      <ContactForm settings={settings} />
      <OfficeMap embedUrl={settings.mapEmbedUrl} mapUrl={settings.mapUrl} />
      <Faq items={contactPage.faq} whatsappPrefill={contactPage.whatsappPrefill} />
    </>
  );
}
