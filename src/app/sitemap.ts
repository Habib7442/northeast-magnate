import type { MetadataRoute } from "next";
import { existingLoanPage, loanTypes } from "@/content/site";
import { publicEnv } from "@/lib/env";

/**
 * Public, indexable pages only (/login and /login/staff are noindex and left out).
 * Add city and legal pages here as they are built (phase 4 / phase 6).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const paths = [
    "/",
    "/loans",
    ...loanTypes.map((loan) => `/loans/${loan.slug}`),
    existingLoanPage.path,
    "/emi-calculator",
    "/free-consultation",
    "/faq",
    "/about",
    "/contact",
    "/refund-policy",
    "/grievance",
    "/privacy-policy",
    "/terms",
  ];
  return paths.map((path) => ({ url: `${site}${path}` }));
}
