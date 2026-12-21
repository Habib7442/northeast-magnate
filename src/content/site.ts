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
  whatsappPrefill:
    "Hi Northeast Magnate, I'd like to know about a loan. (From: {page})",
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

export const loanTypesNote =
  "[[PLACEHOLDER: confirm exact products with the client]]";

/** Home section 02: loan types header. */
export const loanTypesSection = {
  label: "WHAT WE HELP WITH",
  title: {
    before: "Every kind of loan.",
    accent: "One",
    after: "trusted door.",
  },
  intro:
    "Tell us what you need. We'll find the right bank and handle the paperwork.",
  allLink: { label: "View all loans", href: "/loans" },
  cardCta: "Explore",
  swipeHint: "Swipe",
} as const;

/** Filter tabs above the loan cards. `slugs: null` shows every loan type. */
export const loanTypeTabs = [
  { id: "all", label: "All", slugs: null },
  {
    id: "families",
    label: "For families",
    slugs: ["home-loan", "personal-loan", "car-loan", "balance-transfer"],
  },
  {
    id: "business",
    label: "For business",
    slugs: ["business-loan", "loan-against-property", "balance-transfer"],
  },
] as const;

/** Muted second line of each card title (two-tone, same serif). */
export const loanCardPhrases: Record<string, string> = {
  "home-loan": "for the house your family deserves.",
  "loan-against-property": "unlock the value of what you own.",
  "business-loan": "to grow your shop or business.",
  "personal-loan": "for life's big moments.",
  "car-loan": "drive home with easy EMIs.",
  "balance-transfer": "pay less on the loan you already have.",
};

/**
 * Floating widget on each loan card. SAMPLE ILLUSTRATIONS ONLY, not real figures
 * or offers.
 */
export type LoanCardWidget =
  | { kind: "amount"; label: string; amount: number; chip: string }
  | { kind: "progress"; label: string; percent: number; note: string }
  | { kind: "bars"; label: string; heights: readonly number[] }
  | { kind: "cycle"; label: string; words: readonly string[] }
  | {
      kind: "emi";
      label: string;
      amount: number;
      suffix: string;
      calculator: { href: string; label: string };
    }
  | { kind: "rate"; label: string; old: string; new: string };

export const loanCardWidgets: Record<string, LoanCardWidget> = {
  "home-loan": {
    kind: "amount",
    label: "HOME LOAN · SILCHAR",
    amount: 2800000,
    chip: "Sanctioned ✓",
  },
  "loan-against-property": {
    kind: "progress",
    label: "PROPERTY VALUE",
    percent: 60,
    note: "Funds unlocked",
  },
  "business-loan": {
    kind: "bars",
    label: "SHOP GROWTH",
    heights: [0.35, 0.55, 0.75, 1],
  },
  "personal-loan": {
    kind: "cycle",
    label: "FOR YOUR",
    words: ["Wedding", "Treatment", "Education", "Emergency"],
  },
  "car-loan": {
    kind: "emi",
    label: "ESTIMATED EMI",
    amount: 12480,
    suffix: "/ month",
    calculator: { href: "/emi-calculator", label: "Open the EMI calculator" },
  },
  "balance-transfer": {
    kind: "rate",
    label: "YOUR RATE",
    old: "Old",
    new: "New",
  },
};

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
  emiCalculator: {
    title: "EMI Calculator",
    description:
      "Work out your monthly EMI, total interest and yearly repayment for a home, personal, business, car or property loan. Free, instant, no sign-up.",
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

/* ───────────────────────── Home: how it works ───────────────────────── */

export const howItWorks = {
  label: "HOW IT WORKS",
  title: { before: "From first call to", accent: "money in hand." },
  steps: [
    {
      title: "Tell us what you need.",
      body: "One call or a short form. No paperwork yet.",
    },
    {
      title: "We compare the banks.",
      body: "We match you with the lenders most likely to say yes, at fair terms.",
    },
    {
      title: "We prepare your file.",
      body: "We collect your documents, check them, and submit everything properly.",
    },
    {
      title: "Money in your account.",
      body: "We follow up with the bank at every step until your loan is disbursed.",
    },
  ],
  image: {
    alt: "A loan advisor going through a checked list of documents at a desk with a client",
  },
  /** Floating widget on the photo. SAMPLE ILLUSTRATION ONLY (see caption). */
  widget: {
    label: "YOUR LOAN PROGRESS",
    stages: ["Call", "Compare", "File", "Money"],
    /** Stages done; the next one shows as the pulsing current stage. */
    done: 3,
    status: "Home Loan · File submitted to bank",
  },
  caption: "Sample illustration",
  primaryCta: { label: "Get a free call back", href: "/#enquire" },
  secondaryCta: { label: "Talk on WhatsApp" },
} as const;

/* ───────────────────────── EMI calculator ───────────────────────── */

export type EmiPreset = {
  id: "home" | "personal" | "business" | "car" | "property";
  label: string;
  /** Loan slug sent with the enquiry. */
  slug: string;
  amount: number;
  /** Per year, in percent. EXAMPLE RATE ONLY (see `ratesNote`). */
  rate: number;
  years: number;
};

export const emiCalculator = {
  label: "EMI CALCULATOR",
  title: { before: "Know your EMI", accent: "before", after: "you apply." },
  sub: "Move the sliders to see your monthly payment. It takes ten seconds.",
  presets: [
    {
      id: "home",
      label: "Home",
      slug: "home-loan",
      amount: 2_500_000,
      rate: 8.5,
      years: 20,
    },
    {
      id: "personal",
      label: "Personal",
      slug: "personal-loan",
      amount: 500_000,
      rate: 12,
      years: 5,
    },
    {
      id: "business",
      label: "Business",
      slug: "business-loan",
      amount: 1_000_000,
      rate: 14,
      years: 5,
    },
    {
      id: "car",
      label: "Car",
      slug: "car-loan",
      amount: 800_000,
      rate: 9.5,
      years: 7,
    },
    {
      id: "property",
      label: "Property",
      slug: "loan-against-property",
      amount: 2_000_000,
      rate: 10,
      years: 15,
    },
  ] satisfies readonly EmiPreset[],
  ratesNote:
    "Example rates only. Your actual rate depends on the bank and your profile.",
  limits: {
    amount: { min: 50_000, max: 50_000_000, step: 10_000 },
    rate: { min: 6, max: 24, step: 0.05 },
    years: { min: 1, max: 30, step: 1 },
    months: { min: 6, max: 360, step: 1 },
  },
  labels: {
    amount: "Loan amount",
    rate: "Interest rate (per year)",
    tenure: "Loan tenure",
    years: "Years",
    months: "Months",
  },
  result: {
    emi: "Monthly EMI",
    principal: "Principal amount",
    interest: "Total interest",
    payable: "Total amount payable",
  },
  breakdown: {
    toggle: "See yearly breakdown",
    columns: {
      year: "Year",
      principal: "Principal",
      interest: "Interest",
      balance: "Balance",
    },
  },
  cta: { label: "Get a free call back", href: "/#enquire" },
  disclaimer:
    "This is only an estimate. Your final EMI depends on the bank's approval, your profile and the rate offered.",
} as const;
