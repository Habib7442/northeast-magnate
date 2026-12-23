import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  brand,
  consultationHref,
  footer,
  isPlaceholder,
  loanName,
  loanPageCopy,
  loanPages,
  loanTypes,
} from "@/content/site";
import { publicEnv } from "@/lib/env";
import { getSiteSettings } from "@/lib/settings";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq } from "@/components/sections/home/faq/Faq";
import { FinalCta } from "@/components/sections/home/final-cta/FinalCta";
import { LoanHero } from "@/components/sections/loan/LoanHero";
import { LoanHeroSkeleton } from "@/components/sections/loan/LoanHeroSkeleton";
import { LoanProfiles } from "@/components/sections/loan/LoanProfiles";
import { LoanDocuments } from "@/components/sections/loan/LoanDocuments";
import { LoanSteps } from "@/components/sections/loan/LoanSteps";
import { LoanEmi } from "@/components/sections/loan/LoanEmi";
import { LoanEnquiry } from "@/components/sections/loan/LoanEnquiry";
import { OtherLoans } from "@/components/sections/loan/OtherLoans";
import { ScrollToHash } from "@/components/sections/loan/ScrollToHash";

/** One page per loan type in site.ts. */
export function generateStaticParams() {
  return loanTypes.map((loan) => ({ slug: loan.slug }));
}

function getLoan(slug: string) {
  const loan = loanTypes.find((l) => l.slug === slug);
  const page = loanPages[slug];
  return loan && page ? { loan, page } : null;
}

type Params = PageProps<"/loans/[slug]">["params"];

/** Reads the URL (call only inside a <Suspense> boundary) and resolves the loan, or 404s. */
async function loadLoan(params: Params) {
  const { slug } = await params;
  const found = getLoan(slug);
  if (!found) notFound();
  const name = loanName(found.loan);
  return {
    ...found,
    slug,
    name,
    whatsappPrefill: loanPageCopy.whatsappPrefill.replace("{loan}", name),
  };
}

export async function generateMetadata({
  params,
}: PageProps<"/loans/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = getLoan(slug);
  // Metadata resolves before the page streams, so an unknown slug still gets a real 404.
  if (!found) notFound();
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
 *
 * Instant navigation: `params` is only read inside the <Suspense> boundaries, so
 * the route's shared App Shell (prefetched once for every loan link) holds the
 * URL-independent parts: the hero skeleton and the "How it works" steps. The
 * loan's own sections stream in after a client-side navigation. The eight pages
 * are still prerendered in full for initial loads.
 */
export default function LoanPage({ params }: PageProps<"/loans/[slug]">) {
  return (
    <>
      <Suspense fallback={<LoanHeroSkeleton />}>
        <LoanTop params={params} />
      </Suspense>
      <LoanSteps />
      {/* Below the fold: no fallback needed. */}
      <Suspense fallback={null}>
        <LoanBottom params={params} />
      </Suspense>
    </>
  );
}

/** Structured data, hero, who it's for, documents. */
async function LoanTop({ params }: { params: Params }) {
  const [{ loan, page, slug, name, whatsappPrefill }, settings] = await Promise.all([
    loadLoan(params),
    getSiteSettings(),
  ]);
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

  const orgId = `${site}/#organization`;
  const productId = `${url}#product`;

  // The firm (a DSA). It offers help with this loan; it isn't the lender.
  const organisation = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "@id": orgId,
    name: brand.name,
    slogan: brand.tagline,
    description: footer.shortLine,
    url: `${site}/`,
    logo: `${site}/brand/mark.png`,
    image: `${site}/brand/mark.png`,
    ...(isPlaceholder(settings.phone) ? {} : { telephone: settings.phone }),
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
    makesOffer: { "@type": "Offer", itemOffered: { "@id": productId } },
  };

  // The loan itself. The firm is its broker (lenders are the providers, and vary),
  // and there are deliberately no rates, fees or amounts (TECH.md §SEO).
  const product = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    "@id": productId,
    name,
    description: page.seo.description,
    url,
    category: "Loan",
    broker: { "@id": orgId },
    areaServed: { "@type": "State", name: "Assam" },
  };

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <JsonLd data={organisation} />
      <JsonLd data={product} />
      <LoanHero loan={loan} page={page} whatsappPrefill={whatsappPrefill} />
      <LoanProfiles profiles={page.profiles} crossLink={page.crossLink} />
      <LoanDocuments documents={page.documents} whatsappPrefill={whatsappPrefill} />
      {/* After the documents (#documents, linked from /loans) are in the page. */}
      <ScrollToHash />
    </>
  );
}

/** EMI calculator, FAQ, enquiry form, other loans, final CTA. */
async function LoanBottom({ params }: { params: Params }) {
  const { page, slug, name, whatsappPrefill } = await loadLoan(params);
  return (
    <>
      <LoanEmi slug={slug} emi={page.emi} />
      <Faq items={page.faq} whatsappPrefill={whatsappPrefill} />
      <LoanEnquiry slug={slug} formName={name.toLowerCase()} />
      <OtherLoans current={slug} related={page.related} />
      <FinalCta ctaHref={consultationHref(slug)} whatsappPrefill={whatsappPrefill} />
    </>
  );
}
