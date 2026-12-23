import type { Metadata } from "next";
import {
  brand,
  existingLoanPage,
  loanName,
  loansOverview,
  loanTypes,
} from "@/content/site";
import { publicEnv } from "@/lib/env";
import { defaultOgImage } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/sections/home/faq/Faq";
import { FinalCta } from "@/components/sections/home/final-cta/FinalCta";
import { LoansHero } from "@/components/sections/loans/LoansHero";
import { LoansGrid } from "@/components/sections/loans/LoansGrid";
import { LoanGuide } from "@/components/sections/loans/LoanGuide";
import { LoanCompare } from "@/components/sections/loans/LoanCompare";
import { LoansHelp } from "@/components/sections/loans/LoansHelp";

const { seo } = loansOverview;

export const metadata: Metadata = {
  // Already ends in the brand name, so skip the layout's title template.
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: "/loans" },
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_IN",
    title: seo.title,
    description: seo.description,
    url: "/loans",
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

/**
 * Loans overview: hero, every loan (tabs + cards), quick guide, comparison
 * table, help panel, FAQ (with FAQPage schema), final CTA.
 */
export default function LoansPage() {
  const site = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const whatsappPrefill = loansOverview.whatsappPrefill;

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site}/` },
      { "@type": "ListItem", position: 2, name: "Loans", item: `${site}/loans` },
    ],
  };

  // The eight loan pages, then the existing-loan (takeover) page.
  const items = [
    ...loanTypes.map((loan) => ({ name: loanName(loan), url: `${site}/loans/${loan.slug}` })),
    { name: loansOverview.guide.existingLabel, url: `${site}${existingLoanPage.path}` },
  ];
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Loans",
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      ...item,
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={itemList} />
      <LoansHero whatsappPrefill={whatsappPrefill} />
      <LoansGrid />
      <LoanGuide />
      <LoanCompare />
      <LoansHelp whatsappPrefill={whatsappPrefill} />
      <Faq items={loansOverview.faq} whatsappPrefill={whatsappPrefill} />
      <FinalCta whatsappPrefill={whatsappPrefill} />
    </>
  );
}
