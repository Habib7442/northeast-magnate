import type { Metadata } from "next";
import { brand, termsDetails, termsPage as page } from "@/content/site";
import { defaultOgImage } from "@/lib/seo";
import { getSiteSettings } from "@/lib/settings";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { ContactRows } from "@/components/sections/shared/ContactRows";
import { PageHero } from "@/components/sections/shared/PageHero";
import { PolicyBlockView, PolicyLayout, PolicyText } from "@/components/sections/shared/PolicyLayout";
import { PolicySummary } from "@/components/sections/shared/PolicySummary";

const { seo } = page;

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: page.path },
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_IN",
    title: seo.title,
    description: seo.description,
    url: page.path,
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

/**
 * /terms: how the website and our services may be used. The page layout is shared
 * with the other policy pages (PolicyLayout).
 */
export default async function TermsPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHero
        compact
        id="terms-title"
        crumb={{ label: "Terms of Use", href: page.path }}
        label={page.hero.label}
        title={page.hero.title}
        sub={<PolicyText text={page.hero.intro} links={page.hero.introLinks} />}
      >
        <p className="text-[14px] text-text-md">
          {page.hero.updatedLabel} <PlaceholderText text={termsDetails.lastUpdated} />
        </p>
      </PageHero>

      <PolicyLayout
        contentsTitle={page.contentsTitle}
        sections={page.sections}
        closing={page.closing}
        lead={<PolicySummary summary={page.summary} />}
        renderBlock={(block) => {
          switch (block.type) {
            case "who": {
              const text = block.text
                .replace("{name}", settings.registeredName)
                .replace("{address}", settings.address);
              return <PolicyBlockView block={{ type: "text", text }} />;
            }
            case "contactRows":
              return <ContactRows settings={settings} whatsappPrefill={page.whatsappPrefill} showAddress />;
            default:
              return <PolicyBlockView block={block} />;
          }
        }}
      />
    </>
  );
}
