import type { Metadata } from "next";
import { aboutPage, brand } from "@/content/site";
import { publicEnv } from "@/lib/env";
import { getSiteSettings } from "@/lib/settings";
import { localBusinessSchema, organizationSchema } from "@/lib/schema";
import { defaultOgImage } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { FinalCta } from "@/components/sections/home/final-cta/FinalCta";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { OurStory } from "@/components/sections/about/OurStory";
import { DsaDiagram } from "@/components/sections/about/DsaDiagram";
import { Values } from "@/components/sections/about/Values";
import { Team } from "@/components/sections/about/Team";
import { Registration } from "@/components/sections/about/Registration";

const { seo } = aboutPage;

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_IN",
    title: seo.title,
    description: seo.description,
    url: "/about",
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

/** About (PRD F7): story, how a DSA works, values, team (flagged), registration, final CTA. */
export default async function AboutPage() {
  const settings = await getSiteSettings();
  const site = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

  return (
    <>
      <JsonLd data={organizationSchema(site, settings)} />
      <JsonLd data={localBusinessSchema(site, settings)} />
      <AboutHero settings={settings} />
      <OurStory />
      <DsaDiagram />
      <Values />
      <Team />
      <Registration settings={settings} />
      <FinalCta whatsappPrefill={aboutPage.whatsappPrefill} />
    </>
  );
}
