import type { Metadata } from "next";
import { Suspense } from "react";
import {
  consultationHref,
  existingLoanPage as page,
  loanPageCopy,
  type ExistingLoanTab,
} from "@/content/site";
import { publicEnv } from "@/lib/env";
import { defaultOgImage } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/sections/home/faq/Faq";
import { FinalCta } from "@/components/sections/home/final-cta/FinalCta";
import { ExistingLoanServices } from "@/components/sections/existing-loan/ExistingLoanServices";
import { ExistingLoanView } from "@/components/sections/existing-loan/ExistingLoanView";
import { LoanDocuments } from "@/components/sections/loan/LoanDocuments";
import { LoanEmi } from "@/components/sections/loan/LoanEmi";
import { LoanEnquiry } from "@/components/sections/loan/LoanEnquiry";
import { LoanHeroSkeleton } from "@/components/sections/loan/LoanHeroSkeleton";
import { LoanProfiles } from "@/components/sections/loan/LoanProfiles";
import { ScrollToHash } from "@/components/sections/loan/ScrollToHash";

const { seo } = page;

export const metadata: Metadata = {
  // Already ends in the brand name, so skip the layout's title template.
  title: { absolute: seo.title },
  description: seo.description,
  // One canonical URL for both tabs (?tab=home|lap).
  alternates: { canonical: page.path },
  openGraph: {
    type: "website",
    siteName: "Northeast Magnate",
    locale: "en_IN",
    title: seo.title,
    description: seo.description,
    url: page.path,
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

/**
 * Existing loan: takeover, enhancement (top-up) and ROI review for home loans and
 * loans against property. Two tabs (?tab=home|lap); everything below the hero
 * text follows the open tab. Replaces the old Balance Transfer page
 * (/loans/balance-transfer redirects here, see next.config.ts).
 *
 * The URL's ?tab is read inside <Suspense> (Cache Components), so the static
 * shell is the hero skeleton plus the final CTA, and the tab's content streams in.
 */
export default function ExistingLoanPage({ searchParams }: PageProps<"/loans/existing-loan">) {
  return (
    <>
      <Suspense fallback={<LoanHeroSkeleton />}>
        <ExistingLoanContent searchParams={searchParams} />
      </Suspense>
      <FinalCta ctaHref={consultationHref()} />
    </>
  );
}

async function ExistingLoanContent({
  searchParams,
}: Pick<PageProps<"/loans/existing-loan">, "searchParams">) {
  const { tab } = await searchParams;
  const initialTab: ExistingLoanTab = tab === "lap" ? "lap" : "home";
  const site = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: loanPageCopy.breadcrumbRoot.label,
        item: `${site}${loanPageCopy.breadcrumbRoot.href}`,
      },
      { "@type": "ListItem", position: 3, name: page.breadcrumb, item: `${site}${page.path}` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <ExistingLoanView
        initialTab={initialTab}
        panels={{ home: <ExistingLoanPanel tab="home" />, lap: <ExistingLoanPanel tab="lap" /> }}
      />
      {/* After #documents and #enquire are in the page. */}
      <ScrollToHash />
    </>
  );
}

/** Everything under the hero for one tab. Both tabs share this structure. */
function ExistingLoanPanel({ tab }: { tab: ExistingLoanTab }) {
  const t = page.tabs[tab];
  const whatsappPrefill = page.whatsappPrefill.replace("{loan}", t.formName);

  return (
    <>
      <ExistingLoanServices services={t.services} />
      <LoanProfiles profiles={t.profiles} />
      <LoanDocuments
        documents={{
          lists: [{ label: page.documentsLabel, items: page.documents }],
          note: t.documentsNote,
        }}
        whatsappPrefill={whatsappPrefill}
      />
      <Faq items={t.faq} whatsappPrefill={whatsappPrefill} />
      <LoanEmi slug={t.cardId} emi={page.emi} />
      <LoanEnquiry slug={t.cardId} formName={t.formName} />
    </>
  );
}
