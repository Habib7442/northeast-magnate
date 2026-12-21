/**
 * ALL site copy, loan types, cities and feature flags live here.
 * Source of truth for wording: docs/CONTENT.md (use it word for word).
 *
 * Anything wrapped in [[PLACEHOLDER: …]] must be confirmed by the client.
 * Search this file for "PLACEHOLDER" to find every one. In development the
 * <Placeholder> component draws a dashed outline around them.
 */

export const PLACEHOLDER_PATTERN = /\[\[PLACEHOLDER:\s*([^\]]*)\]\]/;

export function isPlaceholder(value: string): boolean {
  return PLACEHOLDER_PATTERN.test(value);
}

/** Feature flags for sections that must stay hidden until the client confirms content. */
export const flags = {
  showPartners: false,
  showTestimonials: false,
  showStats: false,
} as const;

export const brand = {
  name: "Northeast Magnate",
  tagline: "We Serve Mankind",
  since: 2025,
  city: "Silchar",
  region: "Assam",
  country: "India",
  /** IANA time zone for the live clock. */
  timeZone: "Asia/Kolkata",
} as const;

export const contact = {
  phone: "[[PLACEHOLDER: phone]]",
  whatsapp: "[[PLACEHOLDER: whatsapp number]]",
  email: "[[PLACEHOLDER: email]]",
  address: "[[PLACEHOLDER: office address, Silchar, Assam]]",
  hours: "[[PLACEHOLDER: Mon–Sat, 10:00 AM – 7:00 PM]]",
  /** {page} is replaced with the current page title. */
  whatsappPrefill: "Hi Northeast Magnate, I'd like to know about a loan. (From: {page})",
} as const;

export type NavItem = { label: string; href: string };

export const nav: readonly NavItem[] = [
  { label: "Loans", href: "/loans" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "EMI Calculator", href: "/emi-calculator" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const navActions = {
  track: { label: "Track my loan", href: "/track" },
  callBack: { label: "Get a call back", href: "/#enquire" },
} as const;

export type LoanType = {
  slug: string;
  number: string;
  /** Name split so the accent word can be set in italic gold. */
  name: { plain: string; accent: string };
  line: string;
};

export const loanTypes: readonly LoanType[] = [
  {
    slug: "home-loan",
    number: "01",
    name: { plain: "Home", accent: "Loan" },
    line: "Buy, build or extend the home your family deserves.",
  },
  {
    slug: "loan-against-property",
    number: "02",
    name: { plain: "Loan Against", accent: "Property" },
    line: "Use the value of your land or house to raise funds.",
  },
  {
    slug: "business-loan",
    number: "03",
    name: { plain: "Business", accent: "Loan" },
    line: "Grow your shop, buy stock, or open a second branch.",
  },
  {
    slug: "personal-loan",
    number: "04",
    name: { plain: "Personal", accent: "Loan" },
    line: "For a wedding, treatment, education or anything urgent.",
  },
  {
    slug: "car-loan",
    number: "05",
    name: { plain: "Car", accent: "Loan" },
    line: "Drive home a new or used car with easy monthly payments.",
  },
  {
    slug: "balance-transfer",
    number: "06",
    name: { plain: "Balance", accent: "Transfer" },
    line: "Already paying a loan? Move it to a lower rate, and top up if needed.",
  },
];

export const loanTypesNote = "[[PLACEHOLDER: confirm exact products with the client]]";

export const footer = {
  disclosure:
    'Northeast Magnate is a Direct Selling Agent (DSA). We are not a bank or a lender. Loans are approved and given by our partner banks and NBFCs, as per their own rules and checks. We never ask for money to "guarantee" a loan approval.',
  shortLine:
    "We compare banks for you, prepare your file, and follow up until the money reaches your account. Across Assam and the Northeast.",
  columns: {
    company: [
      { label: "About", href: "/about" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "EMI Calculator", href: "/emi-calculator" },
      { label: "Track my loan", href: "/track" },
      { label: "Contact", href: "/contact" },
    ],
  },
  legal: [
    { label: "Lending partners", href: "/#partners" },
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms" },
    { label: "Grievance", href: "/grievance" },
    { label: "Contact", href: "/contact" },
  ],
  locationLine: "SILCHAR · ASSAM · INDIA",
} as const;

export const seo = {
  home: {
    title: "Northeast Magnate | Loan Advisor in Silchar & Assam",
    description:
      "Home, business, personal and property loans from top banks. We compare lenders, handle your documents and follow up until disbursal.",
  },
} as const;

/* ───────────────────────── Home: hero ───────────────────────── */

export const hero = {
  label: "EST. 2025 · ASSAM & THE NORTHEAST",
  headline: {
    line1: "Loans that move",
    line2: { plain: "your life", accent: "upward." },
  },
  sub: "We compare banks for you, prepare your file, and follow up until the money reaches your account. Across Assam and the Northeast.",
  primaryCta: { label: "Get a free call back", href: "/#enquire" },
  secondaryCta: { label: "Talk on WhatsApp" },
  /** Static row of quick links under the buttons. */
  links: [
    { label: "HOME LOAN", href: "/loans/home-loan" },
    { label: "BUSINESS LOAN", href: "/loans/business-loan" },
    { label: "PERSONAL LOAN", href: "/loans/personal-loan" },
    { label: "LOAN AGAINST PROPERTY", href: "/loans/loan-against-property" },
  ],
} as const;
