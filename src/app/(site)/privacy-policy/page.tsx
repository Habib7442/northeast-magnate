import type { Metadata } from "next";
import Link from "next/link";
import { brand, privacyPage as page, privacyTerms } from "@/content/site";
import { defaultOgImage } from "@/lib/seo";
import { getSiteSettings } from "@/lib/settings";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { GrievanceOfficerCard } from "@/components/sections/grievance/GrievanceOfficerCard";
import { CollectionTable } from "@/components/sections/privacy/CollectionTable";
import { PageHero } from "@/components/sections/shared/PageHero";
import { PolicyBlockView, PolicyLayout } from "@/components/sections/shared/PolicyLayout";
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
 * /privacy-policy: what we collect, why, who sees it, how long we keep it and the
 * customer's rights (DPDP Act, 2023). The page layout is shared with
 * /refund-policy and /grievance (PolicyLayout).
 */
export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();
  const who = page.hero.who.replace("{name}", settings.registeredName).replace("{address}", settings.address);

  return (
    <>
      <PageHero
        compact
        id="privacy-title"
        crumb={{ label: "Privacy Policy", href: page.path }}
        label={page.hero.label}
        title={page.hero.title}
        sub={page.hero.intro}
      >
        <div className="mx-auto max-w-[64ch] space-y-3 text-[14px] leading-relaxed text-text-md">
          <p>
            {page.hero.updatedLabel} <PlaceholderText text={privacyTerms.lastUpdated} />
          </p>
          <p>
            {page.hero.whoLabel} <PlaceholderText text={who} />
          </p>
        </div>
      </PageHero>

      <PolicyLayout
        contentsTitle={page.contentsTitle}
        sections={page.sections}
        closing={page.closing}
        lead={<PolicySummary summary={page.summary} />}
        renderBlock={(block) => {
          switch (block.type) {
            case "collection":
              return <CollectionTable />;
            case "officer":
              return (
                <>
                  <GrievanceOfficerCard settings={settings} contactOnly />
                  <Link
                    href={page.officerLink.href}
                    className="link-gold inline-flex min-h-11 items-center gap-1.5 text-gold-300"
                  >
                    {page.officerLink.label} <span aria-hidden>→</span>
                  </Link>
                </>
              );
            default:
              return <PolicyBlockView block={block} />;
          }
        }}
      />
    </>
  );
}
