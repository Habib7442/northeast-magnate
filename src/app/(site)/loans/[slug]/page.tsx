import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  brand,
  contact,
  footer,
  isPlaceholder,
  loanName,
  loanPageCopy,
  loanPages,
  loanTypes,
} from "@/content/site";
import { publicEnv } from "@/lib/env";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/sections/home/faq/Faq";
import { FinalCta } from "@/components/sections/home/final-cta/FinalCta";
import { LoanHero } from "@/components/sections/loan/LoanHero";
import { LoanProfiles } from "@/components/sections/loan/LoanProfiles";
import { LoanDocuments } from "@/components/sections/loan/LoanDocuments";
import { LoanSteps } from "@/components/sections/loan/LoanSteps";
import { LoanEmi } from "@/components/sections/loan/LoanEmi";
import { LoanEnquiry } from "@/components/sections/loan/LoanEnquiry";
import { OtherLoans } from "@/components/sections/loan/OtherLoans";

/** One page per loan type in site.ts. */
export function generateStaticParams() {
  return loanTypes.map((loan) => ({ slug: loan.slug }));
}

function getLoan(slug: string) {
  const loan = loanTypes.find((l) => l.slug === slug);
  const page = loanPages[slug];
  return loan && page ? { loan, page } : null;
}

export async function generateMetadata({
  params,
}: PageProps<"/loans/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = getLoan(slug);
  if (!found) return {};
  const { title, description } = found.page.seo;
  const url = `/loans/${slug}`;

  return {
    // The SEO titles already end in the brand name, so skip the layout's template.
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: "en_IN",
      title,
      description,
      url,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/**
 * Loan detail page (PRD F2): hero, who it's for, documents, how it works, EMI
 * calculator, FAQ, enquiry form, other loans, final CTA. All copy comes from
 * site.ts (`loanPages`, `loanPageCopy`).
 */
export default async function LoanPage({ params }: PageProps<"/loans/[slug]">) {
  const { slug } = await params;
  const found = getLoan(slug);
  if (!found) notFound();
  const { loan, page } = found;

  const name = loanName(loan);
  const whatsappPrefill = loanPageCopy.whatsappPrefill.replace("{loan}", name);
  const site = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const url = `${site}/loans/${slug}`;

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
      { "@type": "ListItem", position: 3, name, item: url },
    ],
  };

  // The firm, and this loan as a service it helps with. No rates or amounts.
  const organisation = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "@id": `${site}/#organization`,
    name: brand.name,
    slogan: brand.tagline,
    description: footer.shortLine,
    url: `${site}/`,
    logo: `${site}/brand/mark.png`,
    image: `${site}/brand/mark.png`,
    ...(isPlaceholder(contact.phone) ? {} : { telephone: contact.phone }),
    address: {
      "@type": "PostalAddress",
      addressLocality: brand.city,
      addressRegion: brand.region,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "State", name: "Assam" },
      { "@type": "Place", name: "Northeast India" },
    ],
    makesOffer: {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name,
        description: page.seo.description,
        url,
      },
    },
  };

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={organisation} />
      <LoanHero loan={loan} page={page} whatsappPrefill={whatsappPrefill} />
      <LoanProfiles profiles={page.profiles} />
      <LoanDocuments documents={page.documents} whatsappPrefill={whatsappPrefill} />
      <LoanSteps />
      <LoanEmi slug={slug} emi={page.emi} />
      <Faq items={page.faq} whatsappPrefill={whatsappPrefill} />
      <LoanEnquiry slug={slug} name={name} />
      <OtherLoans current={slug} related={page.related} />
      <FinalCta ctaHref={loanPageCopy.primaryCta.href} whatsappPrefill={whatsappPrefill} />
    </>
  );
}
