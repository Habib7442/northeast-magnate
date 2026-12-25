import type { Metadata } from "next";
import { brand, refundPolicyPage as page, refundTerms } from "@/content/site";
import { defaultOgImage } from "@/lib/seo";
import { getSiteSettings } from "@/lib/settings";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { PageHero } from "@/components/sections/shared/PageHero";
import { PolicyBlockView, PolicyLayout } from "@/components/sections/shared/PolicyLayout";
import { RefundContact } from "@/components/sections/refund/RefundContact";
import { RefundExample } from "@/components/sections/refund/RefundExample";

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
 * /refund-policy: the service fee and the refund if the bank rejects an
 * application. The page layout is shared with /grievance (PolicyLayout).
 */
export default async function RefundPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHero
        compact
        id="refund-title"
        crumb={{ label: "Refund Policy", href: page.path }}
        label={page.hero.label}
        title={page.hero.title}
        sub={page.hero.intro}
      >
        <p className="text-[14px] text-text-md">
          {page.hero.updatedLabel} <PlaceholderText text={refundTerms.lastUpdated} />
        </p>
      </PageHero>

      <PolicyLayout
        contentsTitle={page.contentsTitle}
        sections={page.sections}
        closing={page.closing}
        renderBlock={(block) => {
          switch (block.type) {
            case "refundExample":
              return <RefundExample />;
            case "contact":
              return <RefundContact settings={settings} />;
            default:
              return <PolicyBlockView block={block} />;
          }
        }}
      />
    </>
  );
}
