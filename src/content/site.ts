/**
 * ALL site copy, loan types, cities and feature flags live here.
 * Source of truth for wording: docs/CONTENT.md (use it word for word).
 *
 * Anything wrapped in [[PLACEHOLDER: …]] must be confirmed by the client.
 * Search this file for "PLACEHOLDER" to find every one. In development the
 * <Placeholder> component draws a dashed outline around them.
 */

import { formatINR } from "@/lib/format";

export const PLACEHOLDER_PATTERN = /\[\[PLACEHOLDER:\s*([^\]]*)\]\]/;

export function isPlaceholder(value: string): boolean {
  return PLACEHOLDER_PATTERN.test(value);
}

/** Feature flags for sections that must stay hidden until the client confirms content. */
export const flags = {
  showPartners: false,
  showTestimonials: false,
  showStats: false,
  /** About page team grid: off until the client sends real names and photos. */
  showTeam: false,
  /**
   * The online complaint form on /grievance: off until the admin panel is set up.
   * Before turning it on, run supabase/migrations/20261225120000_grievances.sql.
   */
  showGrievanceForm: false,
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
  phone: "+91 80111 14412",
  whatsapp: "+91 80111 14412",
  email: "info@northeastmagnate.com",
  address: "H.No - 8, Lane No. 2, Vivekananda Road, Silchar, Cachar, Assam 788007",
  /** The same address split up for structured data (schema.org). Update both together. */
  streetAddress: "H.No - 8, Lane No. 2, Vivekananda Road",
  postalCode: "788007",
  /** Non-breaking spaces (\u00a0) keep each part on one line; it only wraps at the dots. */
  hours: "Mon–Fri\u00a010\u00a0AM\u00a0–\u00a06\u00a0PM · Sat\u00a010\u00a0AM\u00a0–\u00a04\u00a0PM · Sunday\u00a0closed",
  /** {page} is replaced with the current page title. */
  whatsappPrefill:
    "Hi Northeast Magnate, I'd like to know about a loan. (From: {page})",
} as const;

export type Weekday =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

/** Opening hours in IST, 24-hour "HH:MM". */
export type OpeningHours = { days: readonly Weekday[]; opens: string; closes: string };

/**
 * Company details beyond `contact`. Read them through getSiteSettings()
 * (src/lib/settings.ts), never directly in a page.
 */
export const companyDetails = {
  /** The registered business name, spelled as registered (the brand is "Northeast Magnate"). */
  registeredName: "NorthEast Magnate",
  registration: "[[PLACEHOLDER: registration / GSTIN]]",
  grievanceOfficer: {
    name: "[[PLACEHOLDER: grievance officer name]]",
    email: "[[PLACEHOLDER: grievance officer email]]",
    phone: "[[PLACEHOLDER: grievance officer phone]]",
  },
  /** Google Maps link to the office ("Get directions"). */
  mapUrl: "[[PLACEHOLDER: Google Maps link to the office]]",
  /**
   * The same hours as `contact.hours`, as data, for the
   * "Open now" status and the LocalBusiness schema. Update both together.
   */
  schedule: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "18:00",
    },
    { days: ["Saturday"], opens: "10:00", closes: "16:00" },
  ] satisfies readonly OpeningHours[],
} as const;

/**
 * Service fee and refund terms, used by /refund-policy, the FAQ and the chatbot
 * instructions. EDIT HERE: replace each [[PLACEHOLDER: …]] once the client confirms it.
 *
 * Our deduction is always called the "File Preparation Charge", so it isn't confused
 * with the fee the bank itself charges for processing a loan.
 */
export const refundTerms = {
  /** Rupees kept from the service fee when the bank rejects the application. */
  filePreparationCharge: 1000,
  /** Service fees (rupees) in the examples table. The first is also the worked example. */
  exampleFees: [10000, 5000, 2500],
  lastUpdated: "[[PLACEHOLDER: date]]",
  feeDetails:
    "[[PLACEHOLDER: fee amount or how it is calculated, whether GST applies, and when it is collected]]",
  refundMethod: "[[PLACEHOLDER: the same payment method you used / your bank account]]",
  refundWorkingDays: "[[PLACEHOLDER: number]]",
  customerCancels:
    "[[PLACEHOLDER: what happens if the customer cancels or withdraws the application themselves, before or after submission]]",
  incorrectInformation:
    "[[PLACEHOLDER: what happens if the application is rejected because of incorrect, incomplete or false information given by the customer]]",
  severalBanks:
    "[[PLACEHOLDER: what happens if the customer applies to more than one bank through us]]",
  paymentMethods:
    "[[PLACEHOLDER: accepted payment methods, e.g. UPI to the company account, bank transfer]]",
} as const;

/** Response times promised on /grievance. EDIT HERE once the client confirms them. */
export const grievanceTerms = {
  acknowledgeWithin: "[[PLACEHOLDER: 2 working days]]",
  respondWithin: "[[PLACEHOLDER: 15 working days]]",
} as const;

/** Dates and time limits in /privacy-policy. EDIT HERE once the client confirms them. */
export const privacyTerms = {
  lastUpdated: "[[PLACEHOLDER: date]]",
  keepEnquiries: "[[PLACEHOLDER: e.g. 12 months]]",
  keepApplications: "[[PLACEHOLDER: retention period]]",
  keepComplaints: "[[PLACEHOLDER: e.g. 3 years]]",
  respondWithin: "[[PLACEHOLDER: e.g. 30 days]]",
} as const;

/** Unconfirmed details in /terms. EDIT HERE once the client confirms them. */
export const termsDetails = {
  lastUpdated: "[[PLACEHOLDER: date]]",
  courts: "[[PLACEHOLDER: Silchar, Assam]]",
} as const;

/** "₹1,000" */
const FILE_CHARGE = formatINR(refundTerms.filePreparationCharge);

/** The one approved explanation of the charge. Use it wherever the charge is described. */
const FILE_CHARGE_EXPLAINED = `The ${FILE_CHARGE} File Preparation Charge covers the work already done on your file: checking your documents, preparing your loan file and submitting it to the bank.`;

export type NavItem = { label: string; href: string };

/** Header links (desktop) and the main links of the mobile menu. */
export const nav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Loans", href: "/loans" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Smaller links under the divider in the mobile menu (on desktop: footer only). */
export const navSecondary: readonly NavItem[] = [
  { label: "EMI Calculator", href: "/emi-calculator" },
  { label: "Free Consultation", href: "/free-consultation" },
  { label: "FAQ", href: "/faq" },
];

export const navActions = {
  /** In the footer and on /login only (not in the main nav). */
  track: { label: "Track my loan", href: "/track" },
  login: { label: "Login / Register", href: "/login" },
  consult: { label: "Book free consultation", href: "/free-consultation" },
} as const;

/** Name split so the accent word can be set in italic gold ("Construction *Equipment* Loan"). */
export type LoanName = { plain: string; accent: string; after?: string };

export type LoanType = {
  slug: string;
  name: LoanName;
  line: string;
};

/** The eight new-loan types, each with its own page at /loans/{slug}. */
export const loanTypes: readonly LoanType[] = [
  {
    slug: "home-loan",
    name: { plain: "Home", accent: "Loan" },
    line: "Buy, build or extend the home your family deserves.",
  },
  {
    slug: "loan-against-property",
    name: { plain: "Loan Against", accent: "Property" },
    line: "Use the value of your land or house to raise funds.",
  },
  {
    slug: "business-loan",
    name: { plain: "Business", accent: "Loan" },
    line: "Grow your shop, buy stock, or open a second branch.",
  },
  {
    slug: "personal-loan",
    name: { plain: "Personal", accent: "Loan" },
    line: "For a wedding, treatment, education or anything urgent.",
  },
  {
    slug: "car-loan",
    name: { plain: "Car", accent: "Loan" },
    line: "Drive home a new car with easy monthly payments.",
  },
  {
    slug: "vehicle-refinance",
    name: { plain: "Vehicle", accent: "Refinance" },
    line: "Already own a car, commercial vehicle or equipment like an excavator or JCB? Use it to raise funds, or move your loan to better terms.",
  },
  {
    slug: "education-loan",
    name: { plain: "Education", accent: "Loan" },
    line: "Higher studies in India or abroad. We help students and parents find the right education loan.",
  },
  {
    slug: "construction-equipment-loan",
    name: { plain: "Construction", accent: "Equipment", after: "Loan" },
    line: "Buying an excavator, JCB, crane or other construction equipment? We find the right lender for your machine.",
  },
];

/* ── Existing loans: takeover, top-up (enhancement) and ROI review ── */

export type ExistingLoanTab = "home" | "lap";
export type ExistingLoanCardId = "home-loan-takeover" | "lap-takeover";

export type ExistingLoanCard = {
  /** Also the enquiry form value (and, with "-" → "_", the loan_type enum value). */
  id: ExistingLoanCardId;
  name: LoanName;
  /** Which tab of /loans/existing-loan the card opens. */
  tab: ExistingLoanTab;
};

/** Both open /loans/existing-loan with their tab selected. */
export const existingLoanCards: readonly ExistingLoanCard[] = [
  {
    id: "home-loan-takeover",
    name: { plain: "Home Loan", accent: "Takeover" },
    tab: "home",
  },
  {
    id: "lap-takeover",
    name: { plain: "LAP", accent: "Takeover" },
    tab: "lap",
  },
];

/**
 * The ninth loan card and enquiry option: people search for "balance transfer", which
 * is our takeover service. It has no page of its own; it opens /loans/existing-loan.
 * The API saves the enquiry option as loan_type `home_loan_takeover`.
 */
export const balanceTransferCard = {
  id: "balance-transfer",
  name: { plain: "Balance Transfer /", accent: "Takeover" },
  href: "/loans/existing-loan",
} as const satisfies { id: string; name: LoanName; href: string };

/** The existing-loan page with one tab open. */
export function existingLoanHref(tab: ExistingLoanTab): string {
  return `/loans/existing-loan?tab=${tab}`;
}

/** Info card next to the two takeover cards ("Existing loan" tab). */
export const existingLoanInfoCard = {
  title: { before: "One loan,", accent: "three", after: "options." },
  services: [
    { title: "Takeover", line: "Move to a bank with a better rate or service." },
    { title: "Enhancement", line: "Get a top-up on the same property." },
    { title: "ROI review", line: "Check if your current rate can come down." },
  ],
  cta: { label: "Learn more", href: "/loans/existing-loan" },
} as const;

/**
 * Every loan the enquiry form offers, in order: the eight loan types, balance
 * transfer, then the two takeovers. Values are slugs / card ids.
 */
export function enquiryLoanOptions(): { value: string; label: string }[] {
  return [
    ...loanTypes.map((l) => ({ value: l.slug, label: loanName(l) })),
    { value: balanceTransferCard.id, label: loanName(balanceTransferCard) },
    ...existingLoanCards.map((c) => ({ value: c.id, label: loanName(c) })),
  ];
}

/** Title and link for a card id (a loan slug or an existing-loan card id). */
export function loanCardLink(
  id: string,
): { name: LoanName; href: string } | null {
  const loan = loanTypes.find((l) => l.slug === id);
  if (loan) return { name: loan.name, href: `/loans/${loan.slug}` };
  const card = existingLoanCards.find((c) => c.id === id);
  if (card) return { name: card.name, href: existingLoanHref(card.tab) };
  return null;
}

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

/**
 * Filter tabs above the loan cards. `slugs` are card ids; `null` shows all nine cards;
 * "existing" shows the two takeover cards and the info card instead.
 */
export const loanTypeTabs = [
  { id: "all", label: "All", slugs: null },
  {
    id: "families",
    label: "For families",
    slugs: [
      "home-loan",
      "personal-loan",
      "car-loan",
      "vehicle-refinance",
      "education-loan",
      "balance-transfer",
    ],
  },
  {
    id: "business",
    label: "For business",
    slugs: [
      "business-loan",
      "loan-against-property",
      "vehicle-refinance",
      "construction-equipment-loan",
      "balance-transfer",
    ],
  },
  { id: "existing", label: "Existing loan", slugs: [] },
] as const;

/** Muted second line of each card title (two-tone, same serif), by card id. */
export const loanCardPhrases: Record<string, string> = {
  "home-loan": "for the house your family deserves.",
  "loan-against-property": "unlock the value of what you own.",
  "business-loan": "to grow your shop or business.",
  "personal-loan": "for life's big moments.",
  "car-loan": "drive home with easy EMIs.",
  "vehicle-refinance": "raise funds on the vehicle you own.",
  "education-loan": "for the future you're working towards.",
  "construction-equipment-loan": "to buy the machines that build.",
  "balance-transfer": "could pay less on the loan you already have.",
  "home-loan-takeover": "move, top up or lower your rate.",
  "lap-takeover": "get more from your property loan.",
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
  "vehicle-refinance": {
    kind: "amount",
    label: "VEHICLE VALUE",
    amount: 350000,
    chip: "Funds available",
  },
  "education-loan": {
    kind: "amount",
    label: "COURSE FEES",
    amount: 1200000,
    chip: "Admission confirmed",
  },
  "construction-equipment-loan": {
    kind: "amount",
    label: "NEW EXCAVATOR",
    amount: 3500000,
    chip: "Funded",
  },
  "balance-transfer": {
    kind: "rate",
    label: "YOUR RATE",
    old: "Old",
    new: "New",
  },
  "home-loan-takeover": {
    kind: "rate",
    label: "YOUR RATE",
    old: "Old",
    new: "New",
  },
  "lap-takeover": {
    kind: "amount",
    label: "TOP-UP",
    amount: 800000,
    chip: "Extra funds",
  },
};

/** Slim banner under the loan cards (every tab): a prompt to ask for a call back. */
export const loanHelpBanner = {
  title: { before: "Not sure", accent: "which", after: "loan?" },
  line: "Tell us your need and we'll suggest the right one.",
  cta: { label: "Book free consultation", href: "/free-consultation" },
} as const;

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
      { label: "Free consultation", href: "/free-consultation" },
      { label: "FAQ", href: "/faq" },
      { label: "Track my loan", href: "/track" },
      { label: "Login / Register", href: "/login" },
      { label: "Contact", href: "/contact" },
    ],
    /** After the eight loan types in the Loans column. */
    loansExtra: { label: "Balance Transfer / Takeover", href: "/loans/existing-loan" },
  },
  legal: [
    { label: "Lending partners", href: "/#partners" },
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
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
    title: "EMI Calculator for Home, Personal & Business Loans",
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
  primaryCta: { label: "Book free consultation", href: "/free-consultation" },
  secondaryCta: { label: "Talk on WhatsApp" },
  /** Static row of quick links under the buttons. */
  links: [
    { label: "HOME LOAN", href: "/loans/home-loan" },
    { label: "BUSINESS LOAN", href: "/loans/business-loan" },
    { label: "PERSONAL LOAN", href: "/loans/personal-loan" },
    { label: "LOAN AGAINST PROPERTY", href: "/loans/loan-against-property" },
    { label: "BALANCE TRANSFER / TAKEOVER", href: "/loans/existing-loan" },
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
  /** Floating widget on the photo. SAMPLE ILLUSTRATION ONLY. */
  widget: {
    label: "YOUR LOAN PROGRESS",
    stages: ["Call", "Compare", "File", "Money"],
    /** Stages done; the next one shows as the pulsing current stage. */
    done: 3,
    status: "Home Loan · File submitted to bank",
  },
  primaryCta: { label: "Book free consultation", href: "/free-consultation" },
  secondaryCta: { label: "Talk on WhatsApp" },
} as const;

/* ───────────────────────── EMI calculator ───────────────────────── */

export type EmiPreset = {
  id:
    | "home"
    | "personal"
    | "business"
    | "car"
    | "refinance"
    | "property"
    | "education"
    | "equipment"
    | "takeover";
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
      id: "refinance",
      label: "Refinance",
      slug: "vehicle-refinance",
      amount: 300_000,
      rate: 12,
      years: 3,
    },
    {
      id: "property",
      label: "Property",
      slug: "loan-against-property",
      amount: 2_000_000,
      rate: 10,
      years: 15,
    },
    {
      id: "education",
      label: "Education",
      slug: "education-loan",
      amount: 1_000_000,
      rate: 10,
      years: 7,
    },
    {
      id: "equipment",
      label: "Equipment",
      slug: "construction-equipment-loan",
      amount: 3_000_000,
      rate: 11,
      years: 4,
    },
    {
      id: "takeover",
      label: "Takeover",
      slug: "home-loan-takeover",
      amount: 2_000_000,
      rate: 9,
      years: 15,
    },
  ] satisfies readonly EmiPreset[],
  ratesNote:
    "Example rates only. Your actual rate depends on the bank and your profile.",
  limits: {
    /** The slider moves in uneven steps (src/lib/amount-scale.ts); a typed amount can be any value in range. */
    amount: { min: 50_000, max: 50_000_000 },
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
  cta: { label: "Book free consultation", href: "/free-consultation" },
  disclaimer:
    "This is only an estimate. Your final EMI depends on the bank's approval, your profile and the rate offered.",
} as const;

/* ───────────────────────── Home: why us (bento) ───────────────────────── */

export type CoverageCity = {
  name: string;
  lat: number;
  lon: number;
  /** Where the label sits next to the marker (nearby cities would collide). */
  label: "right" | "left" | "top" | "top-right" | "bottom";
  /**
   * Crowded spots: the label moves out to this offset (px from the dot) at the end of
   * a thin gold leader line, on the `label` side of that point.
   */
  leader?: { dx: number; dy: number };
  /** Head office: larger marker with a pulsing ring. */
  main?: boolean;
};

/**
 * [[PLACEHOLDER: Silchar, Guwahati, Karimganj, Hailakandi, Shillong, Agartala, Aizawl, Imphal; confirm]]
 * Cities shown on the bento map (CONTENT.md "Coverage"). Client to confirm the list.
 */
export const coverageCities: readonly CoverageCity[] = [
  {
    name: "Silchar",
    lat: 24.8333,
    lon: 92.7789,
    label: "top-right",
    main: true,
  },
  { name: "Guwahati", lat: 26.1445, lon: 91.7362, label: "top" },
  {
    name: "Karimganj",
    lat: 24.8649,
    lon: 92.3592,
    label: "left",
    leader: { dx: -26, dy: -6 },
  },
  {
    name: "Hailakandi",
    lat: 24.6847,
    lon: 92.561,
    label: "left",
    leader: { dx: -26, dy: 12 },
  },
  { name: "Shillong", lat: 25.5788, lon: 91.8933, label: "left" },
  { name: "Agartala", lat: 23.8315, lon: 91.2868, label: "bottom" },
  { name: "Aizawl", lat: 23.7271, lon: 92.7176, label: "right" },
  { name: "Imphal", lat: 24.817, lon: 93.9368, label: "right" },
];

export const whyUs = {
  label: "WHY NORTHEAST MAGNATE",
  title: { before: "Many banks.", accent: "One", after: "honest advisor." },
  doorstep: {
    title: "We come to you.",
    legend: { main: "HEAD OFFICE · SILCHAR", other: "WE VISIT" },
    body: {
      before: "Home, shop or office. Our team visits across",
      placeholder: "[[PLACEHOLDER: districts]]",
      after: ".",
    },
  },
  lenders: {
    title: "Many lenders, one form.",
    body: "Fill your details once. We take them to the right banks.",
    /** Lender types only. No real bank names or logos until partners are confirmed. */
    chips: [
      "BANKS",
      "NBFCs",
      "HOUSING FINANCE",
      "PRIVATE BANKS",
      "PSU BANKS",
      "SMALL FINANCE",
    ],
  },
  paperwork: {
    title: "We chase the paperwork.",
    body: "We tell you exactly what's needed and collect it ourselves.",
    checklist: ["PAN card", "Aadhaar card", "Bank statements", "Income proof"],
  },
  tracking: {
    title: "Track it on your phone.",
    body: "See where your loan stands any time. No need to keep calling.",
    /** Sample timeline in the phone mockup. `current` is the step in progress. */
    timeline: [
      "Enquiry received",
      "Collecting documents",
      "Submitted to bank",
      "Sanctioned",
    ],
    current: 2,
    sampleLabel: "Sample",
  },
  privacy: {
    title: "Your data stays private.",
    body: "Your documents are stored securely and seen only by your advisor.",
    chip: "Encrypted · Private",
    points: [
      "Stored privately, never public",
      "Seen only by your advisor",
      "We never sell your data",
    ],
  },
} as const;

/* ───────────────────────── Home: FAQ ───────────────────────── */

export type FaqItem = {
  question: string;
  answer: string;
  /** Turns these exact words of the answer into a link. */
  link?: { text: string; href: string };
};

export const faq = {
  label: "FAQ",
  title: { before: "Questions,", accent: "answered." },
  aside: "Still unsure? Talk to a real person.",
  cta: { label: "Ask on WhatsApp" },
  items: [
    {
      question: "Are you a bank?",
      answer:
        "No. We are a Direct Selling Agent (DSA). We work with banks and NBFCs and help you get a loan from them. The loan itself comes from the bank.",
    },
    {
      question: "Do I have to pay you?",
      answer:
        `Your first consultation is always free. If you decide to go ahead with an application, we may charge a one-time service fee, and we'll tell you the exact amount before you pay. If the bank rejects your application, we refund the fee minus a ${FILE_CHARGE} File Preparation Charge. See our Refund Policy for full details.`,
      link: { text: "Refund Policy", href: "/refund-policy" },
    },
    {
      question: "Can you guarantee my loan will be approved?",
      answer:
        "No one honestly can. The bank decides. What we do is match you with lenders where your chances are best and make sure your file is complete.",
    },
    {
      question: "What documents will I need?",
      answer:
        "It depends on the loan and whether you're salaried or self-employed. Usually ID proof, address proof, income proof and bank statements. Each loan page has a full list.",
    },
    {
      question: "How long does it take?",
      answer:
        "Personal loans can take a few days. Home loans and loans against property usually take a few weeks, depending on the bank and property checks.",
    },
    {
      question: "Is my information safe?",
      answer:
        "Yes. Your documents are stored privately, and only your advisor and the lender you apply to can see them. We never sell your data.",
    },
    {
      question: "I was rejected by a bank before. Can you still help?",
      answer:
        "Often, yes. Different lenders have different rules. Talk to us and we'll tell you honestly what's possible.",
    },
    {
      question: "Do you work outside Silchar?",
      answer:
        "Yes, across Assam and the Northeast. Our team can visit you, or we can do most of the work over phone and WhatsApp.",
    },
  ] satisfies readonly FaqItem[],
} as const;

/* ───────────────────────── Home: final CTA ───────────────────────── */

export const finalCta = {
  title: { before: "Ready to take the", accent: "next step?" },
  sub: "Talk to a real person today. No pressure, no hidden surprises.",
  primaryCta: { label: "Book free consultation", href: "/free-consultation" },
  secondaryCta: { label: "Talk on WhatsApp" },
  phoneLabel: "Or call us",
  wordmark: "NORTHEAST MAGNATE",
} as const;


/* ───────────────────────── Loan pages (/loans/[slug]) ───────────────────────── */

/** Line icons for the "Who it's for" cards (mapped to components in LoanProfiles). */
export type ProfileIcon =
  | "briefcase"
  | "store"
  | "land"
  | "globe"
  | "building"
  | "house"
  | "factory"
  | "stethoscope"
  | "truck"
  | "landmark"
  | "heart"
  | "users"
  | "car"
  | "taxi"
  | "trending-down"
  | "wallet"
  | "plus"
  | "graduation"
  | "excavator"
  | "construction"
  | "percent"
  | "arrows"
  | "school";

export type LoanProfile = { icon: ProfileIcon; title: string; line: string };

/** One documents checklist. A loan with two lists shows them as tabs. */
export type DocumentList = { label: string; items: readonly string[] };

export type LoanDocumentsCopy = {
  /** One list: shown without tabs. Two lists: tabs with these labels. */
  lists: readonly [DocumentList] | readonly [DocumentList, DocumentList];
  note: string;
};

/** Copy for one loan page (CONTENT.md "Loan pages"). */
export type LoanPage = {
  seo: { title: string; description: string };
  headline: { before: string; accent: string; after: string };
  sub: string;
  profiles: readonly [LoanProfile, LoanProfile, LoanProfile, LoanProfile];
  /** Optional small line under the "Who it's for" cards, pointing to another loan. */
  crossLink?: { text: string; link: { label: string; href: string } };
  documents: LoanDocumentsCopy;
  faq: readonly [FaqItem, FaqItem, FaqItem, FaqItem];
  /**
   * EMI calculator start values. `preset` selects that chip; null (no matching
   * chip) starts with no chip selected. EXAMPLE VALUES ONLY.
   */
  emi:
    | { preset: EmiPreset["id"] }
    | { preset: null; amount: number; rate: number; years: number };
  /** The three "Other loans" cards: loan slugs or existing-loan card ids. */
  related: readonly [string, string, string];
};

/** Template strings shared by every loan page. {loan} is the loan's name. */
export const loanPageCopy = {
  breadcrumbRoot: { label: "Loans", href: "/loans" },
  primaryCta: { label: "Book free consultation", href: "/free-consultation" },
  secondaryCta: { label: "Talk on WhatsApp" },
  whatsappPrefill:
    "Hi Northeast Magnate, I'd like help with a {loan}. (From: {page})",
  sampleCaption: "Sample illustration",
  profiles: {
    label: "WHO IT'S FOR",
    title: { before: "Made for people", accent: "like you." },
  },
  documents: {
    label: "DOCUMENTS YOU'LL NEED",
    title: { before: "Simple paperwork.", accent: "We'll guide you." },
    help: {
      title: "Don't have everything? That's okay.",
      body: "Send what you have and we'll tell you what's missing.",
      cta: "Send on WhatsApp",
    },
  },
  steps: { label: "HOW IT WORKS" },
  enquiry: {
    label: "FREE CONSULTATION",
    title: "Get help with your {loan}",
  },
  otherLoans: { label: "OTHER LOANS" },
} as const;

/** Loan name as plain text, e.g. "Home Loan" or "Construction Equipment Loan". */
export function loanName(loan: { name: LoanName }): string {
  return [loan.name.plain, loan.name.accent, loan.name.after]
    .filter(Boolean)
    .join(" ");
}

export const loanPages: Record<string, LoanPage> = {
  "home-loan": {
    seo: {
      title: "Home Loan in Assam | Compare Banks | Northeast Magnate",
      description:
        "Buying a flat, building on your land or adding a floor? We compare home loans from banks and NBFCs, prepare your file and follow up until disbursal.",
    },
    headline: { before: "A home for your family,", accent: "without the stress.", after: "" },
    sub: "Buying a flat, building on your land, or adding a floor? We find the right bank and handle the paperwork.",
    profiles: [
      {
        icon: "briefcase",
        title: "Any salaried or retired person (age under 65 years)",
        line: "A steady salary or pension, from government, private or bank service.",
      },
      {
        icon: "store",
        title: "Self-employed & business owners",
        line: "Shop owners, traders and professionals who file their returns.",
      },
      {
        icon: "land",
        title: "Families building on their own land",
        line: "Already have the plot? Borrow for the construction, in stages.",
      },
      {
        icon: "globe",
        title: "NRIs with family in Assam",
        line: "Working abroad and buying or building a home back here.",
      },
    ],
    documents: {
      lists: [
        {
          label: "Salaried",
          items: [
            "PAN card",
            "Aadhaar card",
            "Last 3 months' salary slips",
            "Last 6 months' bank statements",
            "Form 16 / ITR (2 years)",
            "Property documents",
          ],
        },
        {
          label: "Self-employed",
          items: [
            "PAN card",
            "Aadhaar card",
            "ITR with computation (3 years)",
            "Last 12 months' bank statements",
            "Business proof (trade licence / GST)",
            "Property documents",
          ],
        },
      ],
      note: "The exact list depends on the bank. We'll tell you exactly what's needed for your case.",
    },
    faq: [
      {
        question: "Can I get a home loan to build on my own land?",
        answer:
          "Yes. Most banks give construction loans when the land is in your name and its papers are clear. The money is usually released in parts as the building goes up.",
      },
      {
        question: "How much can I borrow?",
        answer:
          "It depends on your income, the EMIs you already pay, your age and the property's value. Banks also expect you to put in part of the cost yourself. We'll work out a realistic figure with you before you apply.",
      },
      {
        question: "Can my spouse be a co-applicant?",
        answer:
          "Yes, and it often helps. An earning spouse can raise the amount you qualify for. If the property is jointly owned, the co-owner usually has to join the loan too.",
      },
      {
        question: "Can I transfer my existing home loan?",
        answer:
          "Yes. This is called a home loan takeover: another bank takes over your loan on its own terms, and can add a top-up. We'll compare and tell you whether the move is worth the charges.",
      },
    ],
    emi: { preset: "home" },
    related: ["loan-against-property", "home-loan-takeover", "personal-loan"],
  },

  "loan-against-property": {
    seo: {
      title: "Loan Against Property in Assam | Compare Lenders | Northeast Magnate",
      description:
        "Raise funds against your house, shop or land in Assam. We compare banks and NBFCs, check your property papers and stay with you until the money arrives.",
    },
    headline: { before: "Your property can open", accent: "new doors.", after: "" },
    sub: "Use the house, shop or building you own to raise funds for your business, your children's studies or a big family need. You keep living in it or using it. We find a lender that fits and look after the papers.",
    profiles: [
      {
        icon: "house",
        title: "Home owners and flat owners",
        line: "Own a house or flat in your name and need a larger sum for the family.",
      },
      {
        icon: "store",
        title: "Business owners",
        line: "Need working capital or money to expand, repaid over more years.",
      },
      {
        icon: "building",
        title: "Landlords",
        line: "Own a rented shop or flat? The rent can often count as income.",
      },
      {
        icon: "briefcase",
        title: "Salaried professionals",
        line: "Need more than an unsecured loan can give, at a gentler EMI.",
      },
    ],
    documents: {
      lists: [
        {
          label: "Salaried",
          items: [
            "PAN card",
            "Aadhaar card",
            "Last 3 months' salary slips",
            "Last 6 months' bank statements",
            "Form 16 (2 years)",
            "Property papers (sale deed, mutation, land records)",
            "Latest property tax receipt",
          ],
        },
        {
          label: "Self-employed",
          items: [
            "PAN card",
            "Aadhaar card",
            "ITR with computation (3 years)",
            "Last 12 months' bank statements",
            "Business proof (trade licence / GST)",
            "Property papers (sale deed, mutation, land records)",
            "Latest property tax receipt",
          ],
        },
      ],
      note: "Lenders send someone to value the property and a lawyer to check its papers. Clear, up-to-date land records make this smoother.",
    },
    faq: [
      {
        question: "What kind of property can I use?",
        answer:
          "Usually a house, flat, shop or commercial building in your name with clear papers. Some lenders also accept residential plots. Farm land is generally not accepted.",
      },
      {
        question: "Can I keep living in the house?",
        answer:
          "Yes. The property stays yours and you carry on using it. The lender keeps the original papers until the last EMI is paid, then hands them back.",
      },
      {
        question: "Does the property have to be in my name?",
        answer:
          "It must belong to you or to a co-applicant. If several people own it together, all of them usually sign the loan.",
      },
      {
        question: "What can I use the money for?",
        answer:
          "Most genuine needs: business, education, a wedding, medical bills or clearing costlier debts. The lender will ask the purpose, and a few uses, such as buying shares, aren't allowed.",
      },
    ],
    emi: { preset: "property" },
    related: ["business-loan", "home-loan", "lap-takeover"],
  },

  "business-loan": {
    seo: {
      title: "Business Loan in Assam | For Shops & Small Businesses | Northeast Magnate",
      description:
        "Funds for stock, machinery or a new branch. We match shops, traders and small firms in Assam with a suitable bank or NBFC and prepare a complete file.",
    },
    headline: { before: "Room for your business", accent: "to grow.", after: "" },
    sub: "Stock for the festive season, a new machine, or a second branch? We match your business with lenders who understand it, and get your papers in order.",
    profiles: [
      {
        icon: "store",
        title: "Shop owners and traders",
        line: "Grocery, hardware, cloth or medical shops with a regular counter.",
      },
      {
        icon: "factory",
        title: "Small manufacturers",
        line: "Units that need a machine, raw material or a bigger shed.",
      },
      {
        icon: "stethoscope",
        title: "Doctors and professionals",
        line: "Clinics and practices buying equipment or setting up a new room.",
      },
      {
        icon: "truck",
        title: "Contractors and transporters",
        line: "Firms that wait on payments and need cash to keep work moving.",
      },
    ],
    documents: {
      lists: [
        {
          label: "Proprietor",
          items: [
            "PAN card",
            "Aadhaar card",
            "Trade licence / GST returns / labour licence for the last 3 years or more (business vintage proof)",
            "ITR with computation (2 years)",
            "Last 12 months' current account statements",
            "Proof of business address",
          ],
        },
        {
          label: "Partnership / company",
          items: [
            "PAN of the firm or company",
            "KYC of all partners or directors",
            "Partnership deed, or MOA and AOA",
            "Trade licence / GST returns / labour licence for the last 3 years or more (business vintage proof)",
            "GST returns (last 12 months)",
            "Audited financials (2 years)",
            "Last 12 months' bank statements",
          ],
        },
      ],
      note: "Lenders look closely at how long the business has been running and how money moves through its account.",
    },
    faq: [
      {
        question: "Do I need to give security?",
        answer:
          "Not always. Many lenders give smaller business loans without security, judging your turnover and bank statements instead. Larger amounts may need property as cover.",
      },
      {
        question: "My business is small and doesn't file GST. Can I still apply?",
        answer:
          "Some lenders work with small businesses that have only a trade licence and bank records. The choice is narrower, but it isn't zero. Tell us about your business and we'll be straight about your chances.",
      },
      {
        question: "How is this different from a loan against property?",
        answer:
          "A business loan is judged mainly on what your business earns and usually runs for a few years. A loan against property is backed by your building, so it can be larger and spread over longer.",
      },
      {
        question: "Can I start a new business with a loan?",
        answer:
          "It's harder. Most lenders want to see a business that is already trading. For a brand-new venture, a government scheme or a loan against property is often the more realistic route.",
      },
    ],
    emi: { preset: "business" },
    related: ["loan-against-property", "construction-equipment-loan", "vehicle-refinance"],
  },

  "personal-loan": {
    seo: {
      title: "Personal Loan in Assam | For Salaried People | Northeast Magnate",
      description:
        "For a wedding, treatment, studies or an urgent need. For salaried people, no property needed. We compare personal loans from banks and NBFCs and keep the paperwork light.",
    },
    headline: { before: "Help for the moments", accent: "that matter.", after: "" },
    sub: "A wedding in the family, a hospital bill, college fees, or simply a cushion when money is tight. For salaried people, with no property needed. We compare lenders and keep the paperwork light.",
    profiles: [
      {
        icon: "landmark",
        title: "Government and PSU staff",
        line: "A steady service record is something lenders look on well.",
      },
      {
        icon: "briefcase",
        title: "Private-sector employees",
        line: "Working at an established company, with salary paid into your bank.",
      },
      {
        icon: "school",
        title: "Teachers and healthcare staff",
        line: "School, college or hospital staff with a salary credited every month.",
      },
      {
        icon: "heart",
        title: "Families facing a big expense",
        line: "A wedding, an operation or an admission that needs money now.",
      },
    ],
    documents: {
      lists: [
        {
          label: "Salaried",
          items: [
            "PAN card",
            "Aadhaar card",
            "Last 3 months' salary slips",
            "Latest 6 months' salary-credited bank statement",
            "Employee ID card",
            "Recent passport-size photo",
          ],
        },
      ],
      note: "No security is needed. Your credit score and income matter most, so keep your other EMIs and card bills paid on time.",
    },
    faq: [
      {
        question: "What credit score do I need?",
        answer:
          "There's no single cut-off; each lender sets its own. A higher score gives you more choice. If yours is low, tell us. We'll explain what's possible and what could help.",
      },
      {
        question: "Do I need a guarantor or security?",
        answer:
          "Usually not. A personal loan is given on your salary and repayment record. Now and then a lender may ask for a co-applicant.",
      },
      {
        question: "Can I repay early?",
        answer:
          "Most lenders allow it, though some charge a fee, especially in the first months. We'll show you the prepayment terms before you sign anything.",
      },
      {
        question: "Will applying to many lenders hurt my score?",
        answer:
          "Lots of applications in a short time can pull your score down. That's one reason to come to us: we shortlist first and apply only where you fit.",
      },
    ],
    emi: { preset: "personal" },
    related: ["home-loan", "car-loan", "education-loan"],
  },

  "car-loan": {
    seo: {
      title: "Car Loan in Assam | New Cars | Compare Banks | Northeast Magnate",
      description:
        "Buying a new car? We compare car loans from banks and NBFCs for the best rate available to you, coordinate with your dealer and keep you updated until you drive home.",
    },
    headline: { before: "The keys to your next car,", accent: "sorted.", after: "" },
    sub: "A new car from the showroom, with an EMI that fits your budget. We compare banks to find you the best interest rate (ROI) available. We coordinate with your dealer and keep you posted until you drive out.",
    profiles: [
      {
        icon: "users",
        title: "First-time car buyers",
        line: "Moving up from a two-wheeler and want each step explained simply.",
      },
      {
        icon: "briefcase",
        title: "Monthly salary earners",
        line: "Looking for an EMI that sits comfortably inside the budget.",
      },
      {
        icon: "store",
        title: "Traders and shopkeepers",
        line: "Buying a car for the family, or one to run the business with.",
      },
      {
        icon: "car",
        title: "Families moving to a bigger car",
        line: "Trading up to more seats and more boot space as the family grows.",
      },
    ],
    documents: {
      lists: [
        {
          label: "Salaried",
          items: [
            "PAN card",
            "Aadhaar card",
            "Last 3 months' salary slips",
            "Last 6 months' bank statements",
            "Proforma invoice from the dealer",
            "Address proof, if different from Aadhaar",
          ],
        },
        {
          label: "Self-employed",
          items: [
            "PAN card",
            "Aadhaar card",
            "ITR (2 years)",
            "Last 12 months' bank statements",
            "Proforma invoice from the dealer",
            "Business address proof",
          ],
        },
      ],
      note: "After delivery, the lender will also want a copy of the car's RC and insurance in your name.",
    },
    faq: [
      {
        question: "Which bank will give me the lowest rate?",
        answer:
          "It changes with your income, your credit score, the car and each bank's offers at the time. We compare several banks for your profile and show you the rate (ROI) each one offers, so you can choose.",
      },
      {
        question: "How much do I need to pay as down payment?",
        answer:
          "It varies with the lender, the car and your profile. Some finance most of the on-road price; others want a bigger share from you. A larger down payment means a smaller EMI.",
      },
      {
        question: "Can I buy from any dealer?",
        answer:
          "Almost any authorised dealer works. Tell us the showroom you've chosen and we'll coordinate with them on the invoice and the payment.",
      },
      {
        question: "Will the car be in my name?",
        answer:
          "Yes, it's registered to you from day one. The RC also notes the lender's interest. Once you finish paying, you get a no-objection letter and have that note taken off.",
      },
    ],
    emi: { preset: "car" },
    related: ["vehicle-refinance", "personal-loan", "home-loan"],
  },

  "vehicle-refinance": {
    seo: {
      title: "Vehicle Refinance in Assam | Cars, Trucks & JCBs | Northeast Magnate",
      description:
        "Raise funds on the car, truck, excavator or JCB you own, or move your loan on it to better terms. We find the lender and handle the paperwork across Assam.",
    },
    headline: { before: "Your vehicle can do", accent: "more", after: "for you." },
    sub: "Raise funds against the car, commercial vehicle or construction equipment you already own, or move your existing loan on it to better terms. We find the right lender and handle the paperwork.",
    profiles: [
      {
        icon: "car",
        title: "Car owners who need funds",
        line: "Your car is paid off, or nearly, and you need money for something else.",
      },
      {
        icon: "taxi",
        title: "Taxi and commercial vehicle owners",
        line: "A taxi, pickup or truck can back a loan for repairs or another vehicle.",
      },
      {
        icon: "excavator",
        title: "Owners of commercial equipment like excavators and JCBs",
        line: "A machine you already own can raise funds for your next contract.",
      },
      {
        icon: "trending-down",
        title: "Anyone paying a high-rate vehicle loan",
        line: "Moving to a lender with better terms could ease your monthly outgo.",
      },
    ],
    crossLink: {
      text: "Buying new equipment?",
      link: {
        label: "See Construction Equipment Loan",
        href: "/loans/construction-equipment-loan",
      },
    },
    documents: {
      lists: [
        {
          label: "Salaried",
          items: [
            "PAN card",
            "Aadhaar card",
            "RC book (registration certificate)",
            "Valid vehicle insurance",
            "Last 3 months' salary slips",
            "Last 6 months' bank statements",
          ],
        },
        {
          label: "Self-employed",
          items: [
            "PAN card",
            "Aadhaar card",
            "RC book",
            "Valid vehicle insurance",
            "ITR (2 years)",
            "Last 12 months' bank statements",
            "Business proof",
          ],
        },
      ],
      note: "The lender will check your vehicle's age and value. The exact list depends on the bank.",
    },
    faq: [
      {
        question: "How much can I get against my vehicle?",
        answer:
          "It depends on what your vehicle is worth today, how old it is, and your income. The lender values the vehicle and decides the amount. We'll tell you honestly what to expect before you apply.",
      },
      {
        question: "Can I refinance a commercial vehicle or a machine like a JCB?",
        answer:
          "Yes. Many lenders refinance taxis, pickups and trucks, and construction equipment such as excavators and JCBs. They look at its age and condition, and at how much it earns for you. Buying a new machine instead? See our Construction Equipment Loan page.",
      },
      {
        question: "My vehicle loan isn't fully paid yet. Can I still refinance?",
        answer:
          "Often, yes. The new lender pays off your current loan and you continue with them. Most lenders want to see some months of regular EMIs first. Your current bank may charge a fee to close the loan early, so we'll check together whether the move is worth it.",
      },
      {
        question: "Will the vehicle stay with me?",
        answer:
          "Yes. You keep using it as usual. The lender's name is added to your RC until the loan is repaid, and then it is removed.",
      },
    ],
    emi: { preset: "refinance" },
    related: ["car-loan", "construction-equipment-loan", "business-loan"],
  },

  "education-loan": {
    seo: {
      title: "Education Loan in Assam | Study in India or Abroad | Northeast Magnate",
      description:
        "Planning higher studies in India or abroad? We help students and parents compare education loans from banks and NBFCs and get the paperwork right.",
    },
    headline: { before: "The course you want,", accent: "the support you need.", after: "" },
    sub: "Got your admission, in India or abroad? We help students and parents find a lender that fits, explain the terms in plain words, and get the file ready before the fees fall due.",
    profiles: [
      {
        icon: "graduation",
        title: "Students going for higher studies in India",
        line: "Degree, postgraduate or professional courses at a recognised college.",
      },
      {
        icon: "globe",
        title: "Students going abroad",
        line: "Admitted to a university overseas, with tuition, travel and living costs to plan.",
      },
      {
        icon: "users",
        title: "Parents applying as co-applicants",
        line: "Most education loans need a parent or guardian to sign with the student.",
      },
      {
        icon: "briefcase",
        title: "Working professionals going back to study",
        line: "Taking a break from work for a master's or a specialised course.",
      },
    ],
    documents: {
      lists: [
        {
          label: "Student and co-applicant",
          items: [
            "Admission letter from the college or university",
            "Fee structure",
            "Mark sheets and certificates",
            "Student's PAN and Aadhaar",
            "Co-applicant's (parent's) PAN and Aadhaar",
            "Co-applicant's income proof",
            "Last 6 months' bank statements of the co-applicant",
            "Property documents (only for larger loan amounts, if the bank asks for security)",
          ],
        },
      ],
      note: "Lenders look at the course, the college and the co-applicant's income. The exact list depends on the bank and the amount you need.",
    },
    faq: [
      {
        question: "Can I get an education loan for studying abroad?",
        answer:
          "Yes. Many banks and NBFCs fund courses abroad once you have an admission letter. They look at the university, the course and the co-applicant's income. Larger amounts may need property as security.",
      },
      {
        question: "Do my parents need to be co-applicants?",
        answer:
          "Usually, yes. Most lenders want a parent, guardian or spouse with an income to sign along with the student, because the student isn't earning yet.",
      },
      {
        question: "When do I start repaying?",
        answer:
          "Most education loans give a break during the course and for a short time after it, called the moratorium. Some lenders ask for the interest to be paid during this time. The terms differ by bank, and we'll explain them before you sign.",
      },
      {
        question: "Does the loan cover hostel and other costs?",
        answer:
          "Often, yes. Besides tuition, many lenders cover hostel or living costs, books, a laptop, exam fees and travel for courses abroad, as long as they are part of the college's cost estimate.",
      },
    ],
    emi: { preset: "education" },
    related: ["personal-loan", "loan-against-property", "home-loan"],
  },

  "construction-equipment-loan": {
    seo: {
      title: "Construction Equipment Loan in Assam | Excavators, JCBs & Cranes | Northeast Magnate",
      description:
        "Buying an excavator, JCB, crane or other construction machine? We compare equipment loans from banks and NBFCs and prepare a complete file for you.",
    },
    headline: { before: "The right machine,", accent: "on the right terms.", after: "" },
    sub: "Taking on a bigger contract or adding to your fleet? Tell us the machine you want. We find a lender that finances it, work with your dealer on the quotation, and keep the file moving.",
    profiles: [
      {
        icon: "building",
        title: "Contractors and construction companies",
        line: "Firms taking on bigger work that needs machines of their own.",
      },
      {
        icon: "excavator",
        title: "Equipment rental businesses",
        line: "Adding machines to hire out to builders and project sites.",
      },
      {
        icon: "construction",
        title: "Road and infrastructure project workers",
        line: "Roads, bridges and public works that need heavy machines on site.",
      },
      {
        icon: "users",
        title: "First-time equipment buyers with work experience",
        line: "You've run machines for others and now want one of your own.",
      },
    ],
    documents: {
      lists: [
        {
          label: "Business",
          items: [
            "Quotation or proforma invoice for the equipment",
            "PAN and Aadhaar",
            "Business vintage proof (trade licence / GST returns for 3+ years)",
            "ITR for the last 2-3 years",
            "Last 12 months' bank statements",
            "RC of existing equipment (if any)",
            "Work orders or contracts (if available)",
          ],
        },
      ],
      note: "Lenders look at your experience with machines, the work you have lined up, and the make and model you're buying.",
    },
    faq: [
      {
        question: "Can I buy used construction equipment?",
        answer:
          "Some lenders do finance used machines, depending on their age, condition and papers. The amount is based on the machine's valued price, not the seller's asking price. Tell us about the machine and we'll check which lenders consider it.",
      },
      {
        question: "Do I need experience to get this loan?",
        answer:
          "It helps a lot. Lenders like to see that you have run or owned machines before, or have work orders lined up. First-time buyers with a few years of site experience can still apply.",
      },
      {
        question: "What machines can I finance?",
        answer:
          "Most construction and earth-moving equipment: excavators, backhoe loaders like JCBs, cranes, road rollers, tippers and concrete mixers. The lender will want a quotation from an authorised dealer.",
      },
      {
        question: "Will the machine itself be the security?",
        answer:
          "Usually, yes. The lender's interest is noted on the machine's papers until the loan is repaid. For larger amounts or newer businesses, some lenders may ask for extra security.",
      },
    ],
    emi: { preset: "equipment" },
    related: ["vehicle-refinance", "business-loan", "loan-against-property"],
  },
};

/* ───────────────────────── Existing loan (/loans/existing-loan) ───────────────────────── */

export type ExistingLoanService = { icon: ProfileIcon; title: string; line: string };

export type ExistingLoanTabCopy = {
  label: string;
  /** Card id: enquiry form value, photo and widget. */
  cardId: ExistingLoanCardId;
  /** Lower-case name for "Get help with your …" and the WhatsApp message. */
  formName: string;
  services: readonly [ExistingLoanService, ExistingLoanService, ExistingLoanService];
  profiles: readonly [LoanProfile, LoanProfile, LoanProfile, LoanProfile];
  documentsNote: string;
  faq: readonly [FaqItem, FaqItem, FaqItem, FaqItem];
};

/** Copy for /loans/existing-loan (CONTENT.md "Existing loan"). */
export const existingLoanPage = {
  path: "/loans/existing-loan",
  breadcrumb: "Existing loan",
  /** Above the headline, so people who came for a "balance transfer" know this is it. */
  label: "BALANCE TRANSFER / TAKEOVER",
  seo: {
    title: "Home Loan & LAP Takeover in Assam | Top-up & Rate Review | Northeast Magnate",
    description:
      "Already paying a home loan or loan against property? We help you move it to another bank, get a top-up on the same property, or have your interest rate reviewed.",
  },
  headline: {
    before: "Already paying a loan? Make it",
    accent: "work better",
    after: "for you.",
  },
  sub: "For existing home loans and loans against property. We help you move your loan, get extra funds, or get your interest rate reviewed.",
  tabsLabel: "Your current loan",
  servicesSection: {
    label: "HOW WE CAN HELP",
    title: { before: "One loan,", accent: "three options." },
  },
  documents: [
    "Current loan sanction letter",
    "Latest loan account statement (12 months)",
    "List of documents held by the current bank",
    "Property documents",
    "PAN and Aadhaar",
    "Income proof",
    "Last 6 months' bank statements",
  ],
  /** Documents list label (one list, so no tabs are shown). */
  documentsLabel: "Your current loan",
  /** {loan} is the tab's `formName`. */
  whatsappPrefill:
    "Hi Northeast Magnate, I'd like help with a {loan}. (From: {page})",
  emi: { preset: "takeover" } satisfies LoanPage["emi"],
  tabs: {
    home: {
      label: "Existing Home Loan",
      cardId: "home-loan-takeover",
      formName: "home loan takeover",
      services: [
        {
          icon: "arrows",
          title: "Takeover",
          line: "Move your home loan to a bank offering a better interest rate or better service. We handle the transfer paperwork.",
        },
        {
          icon: "plus",
          title: "Enhancement (top-up)",
          line: "Need extra funds? Get a top-up on your existing home loan using the same property.",
        },
        {
          icon: "percent",
          title: "ROI review",
          line: "Paying a high interest rate on your home loan? We check if your rate can be reduced, with your current bank or another one.",
        },
      ],
      profiles: [
        {
          icon: "trending-down",
          title: "Home loan borrowers on a high rate",
          line: "Your rate has stayed up while new borrowers are offered less.",
        },
        {
          icon: "plus",
          title: "Families who need extra funds",
          line: "Repairs, a child's studies or a wedding, using the home you're already paying for.",
        },
        {
          icon: "building",
          title: "Borrowers unhappy with their bank",
          line: "Slow replies, unclear statements, or no one to call when you need help.",
        },
        {
          icon: "briefcase",
          title: "Borrowers with a clean EMI record",
          line: "Regular payments on your current loan make a move much easier.",
        },
      ],
      documentsNote:
        "A new bank will want to see regular EMIs on your current home loan. Missed payments make a takeover harder.",
      faq: [
        {
          question: "Will moving my loan cost me anything?",
          answer:
            "Usually there are some costs: the new bank's processing fee, legal and valuation charges, and stamp duty on the new papers. Your current bank may also charge a fee to close the loan, depending on your loan terms. We add up every cost with you before you decide.",
        },
        {
          question: "How much can I save?",
          answer:
            "It depends on your current rate and the new bank's offer, along with the balance and the years left on your loan. We'll show you the numbers side by side, after all costs, so you can see whether the move is worth it.",
        },
        {
          question: "Can I take a top-up and move my loan at the same time?",
          answer:
            "Often, yes. The new bank takes over your balance and can add a top-up on the same home, if your income and the property's value allow it. You then pay one EMI for both.",
        },
        {
          question: "How long does a takeover take?",
          answer:
            "It depends on both banks: the new bank's checks, and how quickly your current bank closes the loan and hands over the original papers. We follow up with both so the file doesn't stall.",
        },
      ],
    },
    lap: {
      label: "Existing LAP",
      cardId: "lap-takeover",
      formName: "LAP takeover",
      services: [
        {
          icon: "arrows",
          title: "Takeover",
          line: "Move your loan against property to a bank offering a better interest rate or better service. We handle the transfer paperwork.",
        },
        {
          icon: "plus",
          title: "Enhancement (top-up)",
          line: "Need extra funds? Get a top-up on your existing loan against property using the same property.",
        },
        {
          icon: "percent",
          title: "ROI review",
          line: "Paying a high interest rate on your loan against property? We check if your rate can be reduced, with your current bank or another one.",
        },
      ],
      profiles: [
        {
          icon: "store",
          title: "Business owners with a LAP",
          line: "Need more working capital from the property already pledged.",
        },
        {
          icon: "trending-down",
          title: "Borrowers paying a high LAP rate",
          line: "Property loans are often priced higher. It's worth checking yours.",
        },
        {
          icon: "house",
          title: "Owners whose property value has gone up",
          line: "A higher value today can support a larger top-up.",
        },
        {
          icon: "wallet",
          title: "Anyone who wants a lighter EMI",
          line: "Spreading the balance over more years can ease the monthly outgo.",
        },
      ],
      documentsNote:
        "The new lender will value your property again and check its papers. Any top-up depends on that new value and your income.",
      faq: [
        {
          question: "Will moving my loan cost me anything?",
          answer:
            "Expect a few charges: the new lender's processing fee, a fresh property valuation, legal checks and stamp duty on the new mortgage papers. Your current lender may charge a closure fee, depending on your loan terms. We list every charge before you decide.",
        },
        {
          question: "How much can I save?",
          answer:
            "That depends on your current rate and what the new lender offers, as well as the balance and the years left. We'll lay out the numbers for you, after every charge, so you can judge whether the switch makes sense.",
        },
        {
          question: "Can I take a top-up and move my loan at the same time?",
          answer:
            "Yes, if the property's current value and your income support it. The new lender pays off your old loan and adds the extra funds on top, all against the same property, in one loan.",
        },
        {
          question: "How long does a takeover take?",
          answer:
            "It varies with the new lender's valuation and legal checks, and with how fast your current lender releases the property papers. We stay on both sides of the handover until it's done.",
        },
      ],
    },
  } satisfies Record<ExistingLoanTab, ExistingLoanTabCopy>,
} as const;

/* ───────────────────────── Login (/login) ───────────────────────── */

export type LoginCardIcon = "customer" | "employee" | "admin";

/** Copy for /login and the temporary staff page (CONTENT.md "Login"). */
export const loginPage = {
  seo: {
    title: "Login",
    description:
      "Customers track their loan here. Northeast Magnate staff sign in to the staff panel.",
  },
  title: { before: "Welcome", accent: "back." },
  sub: "Choose how you'd like to sign in.",
  cards: [
    {
      kind: "customer",
      icon: "customer",
      title: "Customer",
      line: "Track your loan, see pending documents and upload them.",
      cta: "Track my loan",
      /** A site path. */
      href: "/track",
    },
    {
      kind: "staff",
      icon: "employee",
      title: "Employee",
      line: "Sign in to manage leads, follow-ups, documents and attendance.",
      cta: "Employee sign in",
      /** Staff panel sign-in role (NEXT_PUBLIC_ADMIN_URL/sign-in?role=…). */
      role: "employee",
    },
    {
      kind: "staff",
      icon: "admin",
      title: "Admin",
      line: "Full access for Northeast Magnate administrators.",
      cta: "Admin sign in",
      role: "admin",
    },
  ] satisfies readonly ({
    icon: LoginCardIcon;
    title: string;
    line: string;
    cta: string;
  } & ({ kind: "customer"; href: string } | { kind: "staff"; role: "employee" | "admin" }))[],
  note: "Staff accounts are created by your administrator. Customers never need a password.",
  agree: {
    text: "By continuing, you agree to our Terms and Privacy Policy.",
    links: [
      { text: "Terms", href: "/terms" },
      { text: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
  /** Shown at /login/staff until NEXT_PUBLIC_ADMIN_URL is set. */
  staffSoon: {
    seo: { title: "Staff panel coming soon" },
    title: { before: "Staff panel", accent: "coming soon." },
    sub: "Employee and admin sign-in will open here once the staff panel is ready. Customers can track their loan any time.",
    back: { label: "Back to login", href: "/login" },
    track: { label: "Track my loan", href: "/track" },
  },
} as const;

/* ───────────────────────── Enquiry form ───────────────────────── */

/* ───────────────────────── About (/about) ───────────────────────── */

export type AboutValueIcon = "honesty" | "words" | "visit" | "privacy";

export type TeamMember = {
  name: string;
  role: string;
  /** Base name of the files from `pnpm images`, or null for no photo yet. */
  photo: string | null;
};

/** Copy for the About page (CONTENT.md "About"). */
export const aboutPage = {
  seo: {
    title: "About Northeast Magnate | Loan Advisor in Silchar, Assam",
    description:
      "Northeast Magnate is a loan advisor (DSA) in Silchar, Assam, started in 2025. We compare banks and NBFCs, prepare your file and stay with you until the loan is paid out.",
  },
  hero: {
    headline: { before: "We serve", accent: "mankind.", after: "One family at a time." },
    sub: "Northeast Magnate was started in 2025 with a simple idea: getting a loan should feel like having someone on your side, not like a fight with paperwork.",
    primaryCta: { label: "Book free consultation", href: "/free-consultation" },
    secondaryCta: { label: "Talk on WhatsApp" },
    chip: "EST. 2025 · SILCHAR, ASSAM",
    imageAlt: "A Northeast Magnate advisor",
  },
  story: {
    label: "OUR STORY",
    text: "[[PLACEHOLDER: founder story, why the firm was started in 2025]]",
    facts: [
      { label: "FOUNDED", value: "2025" },
      { label: "BASED IN", value: "SILCHAR" },
      { label: "SERVING", value: "ASSAM & THE NORTHEAST" },
    ],
  },
  dsa: {
    label: "HOW WE WORK",
    title: { before: "We sit between you and the bank,", accent: "on your side." },
    nodes: [
      { title: "You", line: "You tell us what you need." },
      {
        title: "Northeast Magnate",
        line: "We find the right bank, prepare and submit your file, and follow up.",
      },
      { title: "The bank", line: "Approves and gives the loan." },
    ],
    note: "We are a Direct Selling Agent (DSA), not a lender. The bank makes the final decision.",
  },
  values: {
    label: "WHAT WE STAND FOR",
    title: "What we stand for",
    items: [
      {
        icon: "honesty",
        title: "Honesty first.",
        line: "We tell you what's possible, even when it's not what you hoped.",
      },
      {
        icon: "words",
        title: "Plain words.",
        line: "No jargon, no fine print surprises. We explain every step.",
      },
      {
        icon: "visit",
        title: "We show up.",
        line: "At your home, your shop or your office, wherever suits you.",
      },
      {
        icon: "privacy",
        title: "Your data is sacred.",
        line: "Your documents are private and never sold.",
      },
    ] satisfies readonly { icon: AboutValueIcon; title: string; line: string }[],
  },
  team: {
    label: "THE TEAM",
    title: { before: "Real people.", accent: "Local faces." },
    /** [[PLACEHOLDER: names, roles, photos]] Hidden while flags.showTeam is false. */
    members: [
      { name: "[[PLACEHOLDER: name]]", role: "[[PLACEHOLDER: role]]", photo: null },
      { name: "[[PLACEHOLDER: name]]", role: "[[PLACEHOLDER: role]]", photo: null },
      { name: "[[PLACEHOLDER: name]]", role: "[[PLACEHOLDER: role]]", photo: null },
    ] satisfies readonly TeamMember[],
  },
  registration: {
    label: "REGISTRATION",
    registrationLabel: "Registration",
    links: [
      { label: "Lending partners", href: "/#partners" },
      { label: "Grievance", href: "/grievance" },
    ],
  },
  whatsappPrefill:
    "Hi Northeast Magnate, I'd like to know about a loan. (From: {page})",
} as const;

/* ───────────────────────── Contact (/contact) ───────────────────────── */

/** Copy for the Contact page (CONTENT.md "Contact"). */
export const contactPage = {
  seo: {
    title: "Contact Northeast Magnate | Silchar, Assam",
    description:
      "Call, WhatsApp or visit our office in Silchar, Assam. Talk to a loan advisor about home, business, personal and other loans.",
  },
  hero: {
    headline: { before: "Let's", accent: "talk." },
    sub: "Call, WhatsApp or drop by the office. We usually reply within a few working hours.",
    rows: { call: "CALL US", whatsapp: "WHATSAPP", email: "EMAIL" },
    imageAlt: "The Northeast Magnate office at night, lights on",
    status: { open: "OPEN NOW", closed: "CLOSED" },
  },
  whatsappPrefill:
    "Hi Northeast Magnate, I have a question. (From: {page})",
  form: {
    title: "Send us a message",
    general: { value: "general", label: "General question" },
  },
  details: {
    title: "Visit the office",
    address: "ADDRESS",
    hours: "OFFICE HOURS",
    directions: "Get directions",
    grievance: {
      text: "Have a complaint? Reach our grievance officer:",
      link: { label: "How we handle complaints", href: "/grievance" },
    },
  },
  map: {
    label: "Office location map",
    button: "Show map",
    external: "Open in Google Maps",
    iframeTitle: "Map showing the Northeast Magnate office in Silchar, Assam",
  },
  faq: [
    {
      question: "Where is your office?",
      answer:
        "Our office is in Silchar, Assam. The address, office hours and a directions link are on this page. Please call before you visit, so the right person is there to meet you.",
    },
    {
      question: "Can you visit me instead?",
      answer:
        "Often, yes. Our team can meet you at your home, shop or office in and around Silchar. If you're further away, call us and we'll tell you what's possible.",
    },
    {
      question: "What should I keep ready before calling?",
      answer:
        "Nothing is needed for the first call. If it's handy, know roughly how much you need, what it's for and your monthly income. Documents come later, and we'll tell you exactly which ones.",
    },
  ] as const satisfies readonly FaqItem[],
} as const;

/* ───────────────────────── Loans overview (/loans) ───────────────────────── */

/** Copy for the /loans page (CONTENT.md "Loans overview"). */
export const loansOverview = {
  seo: {
    title: "All Loans | Home, Business, Personal & More | Northeast Magnate",
    description:
      "Home, property, business, personal, car, vehicle refinance, education and construction equipment loans, plus takeovers and top-ups. Compare banks and NBFCs with one advisor in Assam and the Northeast.",
  },
  hero: {
    label: "ALL LOANS",
    headline: { before: "Find the right loan for your", accent: "next step." },
    sub: "Eight kinds of loans, help with the one you already have, and one advisor who does the running around for you.",
    primaryCta: { label: "Book free consultation", href: "/free-consultation" },
    secondaryCta: { label: "Talk on WhatsApp" },
  },
  grid: { title: "All loans" },
  guide: {
    label: "QUICK GUIDE",
    title: { before: "Not sure? Start with", accent: "what you need." },
    /** `slug`: a loan type, or "existing-loan" for the takeover page. */
    rows: [
      { need: "I want to buy, build or extend a house", slug: "home-loan" },
      { need: "I need funds and I own land or a house", slug: "loan-against-property" },
      { need: "I want to grow my shop or business", slug: "business-loan" },
      { need: "I need money for a wedding, treatment or emergency", slug: "personal-loan" },
      { need: "I want to buy a new car", slug: "car-loan" },
      { need: "I need funds and I own a vehicle, excavator or JCB", slug: "vehicle-refinance" },
      { need: "I'm going for higher studies, in India or abroad", slug: "education-loan" },
      { need: "I want to buy an excavator, JCB or other machine", slug: "construction-equipment-loan" },
      { need: "I'm paying a loan and want better terms", slug: "existing-loan" },
    ],
    /** Link label for the "existing-loan" row (and its compare-table row). */
    existingLabel: "Balance Transfer / Takeover",
  },
  compare: {
    label: "AT A GLANCE",
    title: "Compare loans at a glance",
    columns: {
      loan: "Loan",
      bestFor: "Best for",
      security: "Needs security?",
      documents: "Typical documents",
    },
    /** Short "Best for" lines, condensed from each loan's line in `loanTypes`. */
    rows: {
      "home-loan": {
        bestFor: "Buying, building or extending a home",
        security: "Yes, the property",
      },
      "loan-against-property": {
        bestFor: "Raising funds on land or a house you own",
        security: "Yes, your property",
      },
      "business-loan": {
        bestFor: "Stock, growth or a new branch",
        security: "Depends on the lender",
      },
      "personal-loan": {
        bestFor: "A wedding, treatment, studies or an emergency",
        security: "Usually no",
      },
      "car-loan": {
        bestFor: "A new car",
        security: "Yes, the car",
      },
      "vehicle-refinance": {
        bestFor: "Raising funds on a vehicle or machine you own",
        security: "Yes, your vehicle",
      },
      "education-loan": {
        bestFor: "Higher studies in India or abroad",
        security: "Depends on the amount",
      },
      "construction-equipment-loan": {
        bestFor: "Buying an excavator, JCB or other machine",
        security: "Yes, the equipment",
      },
      "existing-loan": {
        bestFor: "Moving, topping up or re-pricing a home loan or LAP",
        security: "Same property as your current loan",
      },
    } as Record<string, { bestFor: string; security: string }>,
    /** {count} is the number of documents (or a range, e.g. "6–7"). */
    documentsCount: "{count} documents",
    documentsLink: "View list",
    note: "General guide only. Every bank has its own rules, and we'll tell you exactly what applies to you.",
  },
  help: {
    title: "Still deciding? Tell us your situation in one message and we'll suggest the right loan.",
    primaryCta: { label: "Book free consultation", href: "/free-consultation" },
    secondaryCta: { label: "Talk on WhatsApp" },
  },
  whatsappPrefill:
    "Hi Northeast Magnate, I'd like help choosing the right loan. (From: {page})",
  faq: [
    {
      question: "Can I apply for more than one loan?",
      answer:
        "Yes, you can hold more than one loan, for example a home loan and a car loan. Each bank looks at the EMIs you already pay before saying yes to a new one. Tell us everything you're paying today and we'll tell you honestly what is likely to work.",
    },
    {
      question: "What's the difference between a home loan and a loan against property?",
      answer:
        "A home loan is for buying, building or extending a home, and the money goes into that home. A loan against property uses a house or land you already own as security, and you can use the money for other needs, such as your business or your children's studies.",
    },
    {
      question: "Does checking my options affect my credit score?",
      answer:
        "Talking to us and comparing options doesn't. A bank usually checks your credit report when you formally apply, and many applications in a short time can lower your score. That's why we shortlist first and apply only where you're likely to fit.",
    },
    {
      question: "How do I know which bank is best for me?",
      answer:
        "It depends on your income, your documents, the loan amount and what you're offering as security. No single bank is best for everyone. We compare the options that fit your situation and explain the differences in plain words, so the final choice is yours.",
    },
  ] as const satisfies readonly FaqItem[],
} as const;

export const enquiryForm = {
  fields: {
    name: "Full name",
    mobile: "Mobile number",
    city: "City / district",
    loanType: "Loan type",
    amount: "Approximate amount",
    callTime: "Best time to call",
    message: "Anything else?",
  },
  optional: "Optional",
  placeholders: {
    city: "Choose your city",
    loanType: "Choose a loan",
    callTime: "Any time",
  },
  cityOther: "Other",
  loanOther: { value: "other", label: "Not sure yet" },
  callTimes: ["Morning", "Afternoon", "Evening"],
  consent: {
    before:
      "I agree that Northeast Magnate may use my details to contact me about my enquiry and help me find a suitable loan, and I have read the",
    link: { label: "privacy policy", href: "/privacy-policy" },
    after: ".",
  },
  submit: "Request a call back",
  success: {
    title: "Thank you, {firstName}!",
    body: "Our team will call you soon. Want a faster reply?",
    cta: "Message us on WhatsApp",
  },
  errors: {
    mobile: "Please enter a valid 10-digit mobile number.",
    name: "Please tell us your name.",
    consent: "Please accept to continue.",
    city: "Please choose your city or district.",
    loanType: "Please choose a loan type.",
    amount: "Please enter an amount up to ₹50 crore, or leave it empty.",
  },
} as const;

/* ───────────────────────── Free consultation (/free-consultation) ───────────────────────── */

/** Time slots offered for appointments (values are stored in enquiries.preferred_slot). */
export const consultationSlots = [
  { value: "10-12", label: "10–12" },
  { value: "12-14", label: "12–2" },
  { value: "14-16", label: "2–4" },
  { value: "16-19", label: "4–7" },
] as const;

/** How the appointment happens (values are stored in enquiries.meeting_type). */
export const meetingTypes = [
  { value: "phone", label: "Phone call" },
  { value: "office", label: "Office visit" },
  { value: "visit", label: "Home/shop visit" },
] as const;

export const freeConsultationPage = {
  path: "/free-consultation",
  seo: {
    title: "Free Loan Consultation | Book a Call or Appointment | Northeast Magnate",
    description:
      "Talk to a loan expert for free. Ask us to call you now, or book a time that suits you: phone, office visit or a visit to your home or shop. No charges, no obligation.",
  },
  hero: {
    label: "FREE CONSULTATION",
    title: { before: "Talk to a loan expert,", accent: "free." },
    sub: "Book a time that suits you, or ask us to call you right away. No charges, no obligation.",
  },
  tabs: {
    label: "How would you like to talk?",
    callback: "Call me now",
    appointment: "Book an appointment",
  },
  next: {
    title: "What happens next",
    steps: [
      "We confirm your booking on WhatsApp or by call.",
      "A loan expert talks to you about your needs.",
      "We suggest the best options. This first consultation is free, and any service fee is explained before you pay.",
    ],
  },
  whatsappPrefill:
    "Hi Northeast Magnate, I'd like a free consultation. (From: {page})",
} as const;

/** The instant "Call me now" and "Book an appointment" forms. */
export const consultationForm = {
  fields: {
    name: "Full name",
    mobile: "Mobile number",
    loanType: "Loan type",
    date: "Preferred date",
    slot: "Preferred time slot",
    meeting: "Meeting type",
    message: "Details / message",
  },
  optional: "Optional",
  placeholders: {
    loanType: "Choose a loan",
    message: "Anything you'd like us to know before we talk",
  },
  dateHint: "Next 14 days. We're closed on Sundays.",
  submit: { callback: "Request a call back", appointment: "Book appointment" },
  sending: "Sending…",
  success: {
    title: "Thank you, {firstName}!",
    body: "Your request is received. We'll contact you soon.",
    cta: "Message us on WhatsApp",
  },
  errors: {
    date: "Please choose a date in the next 14 days (not a Sunday).",
    slot: "Please choose a time slot.",
    meeting: "Please choose how you'd like to meet.",
    verify: "Please wait a moment while we check you're not a robot, then try again.",
    rateLimited: "You've sent a few requests already. Please try again in a few minutes, or message us on WhatsApp.",
    failed: "Something went wrong and your request wasn't sent. Please try again, or message us on WhatsApp.",
  },
} as const;

/** Home: the compact consultation band just before the FAQ. */
export const consultationBand = {
  label: "FREE CONSULTATION",
  title: { before: "Not sure where to start? Talk to us,", accent: "free." },
  line: "Leave your name and number, and a loan expert will call you back. No charges, no obligation.",
  appointmentLink: { label: "Prefer a fixed time? Book an appointment", href: "/free-consultation?mode=appointment" },
} as const;

/** The "Not sure which loan?" dialog, opened from the banner under the loan cards. */
export const consultationDialog = {
  title: { before: "Talk to a loan expert,", accent: "free." },
  line: "Tell us your name and number. We'll call you and suggest the right loan.",
  close: "Close",
} as const;

/* ───────────────────────── FAQ page (/faq) ───────────────────────── */

const allFaqItems: readonly FaqItem[] = [
  ...faq.items,
  ...contactPage.faq,
  ...loansOverview.faq,
];

/** Picks an approved question by its exact text (so answers live in one place). */
function pickFaq(question: string): FaqItem {
  const item = allFaqItems.find((i) => i.question === question);
  if (!item) throw new Error(`FAQ question not found: ${question}`);
  return item;
}

export const faqPage = {
  seo: {
    title: "Loan FAQs | Fees, Documents, Approval & Privacy | Northeast Magnate",
    description:
      "Straight answers about how Northeast Magnate works: fees, documents, how long loans take, credit scores and how we keep your information safe.",
  },
  hero: {
    label: "FAQ",
    title: { before: "Questions,", accent: "answered." },
    sub: "Plain answers about how we work. Can't find yours? Ask us on WhatsApp or book a free consultation.",
  },
  groups: [
    {
      id: "general",
      title: "General",
      items: [
        pickFaq("Are you a bank?"),
        pickFaq("Do I have to pay you?"),
        pickFaq("Can you guarantee my loan will be approved?"),
        pickFaq("Do you work outside Silchar?"),
        pickFaq("Where is your office?"),
        pickFaq("Can you visit me instead?"),
      ],
    },
    {
      id: "documents",
      title: "Documents",
      items: [
        pickFaq("What documents will I need?"),
        pickFaq("What should I keep ready before calling?"),
      ],
    },
    {
      id: "loans",
      title: "Loans",
      items: [
        pickFaq("How long does it take?"),
        pickFaq("I was rejected by a bank before. Can you still help?"),
        pickFaq("Can I apply for more than one loan?"),
        pickFaq("What's the difference between a home loan and a loan against property?"),
        pickFaq("How do I know which bank is best for me?"),
      ],
    },
    {
      id: "privacy",
      title: "Privacy",
      items: [
        pickFaq("Is my information safe?"),
        pickFaq("Does checking my options affect my credit score?"),
      ],
    },
  ],
  whatsappPrefill: "Hi Northeast Magnate, I have a question. (From: {page})",
} as const;

/* ───────────────────────── Policy pages (shared) ───────────────────────── */

/** A phrase inside a policy text that becomes a link. */
export type PolicyLink = { text: string; href: string };

/** A bullet: plain text, or text with a bold start and/or its own short list. */
export type PolicyBullet = string | { lead?: string; text: string; sub?: readonly string[] };

/** One piece of a policy section. Text may contain [[PLACEHOLDER: …]] anywhere. */
export type PolicyBlock =
  | { type: "text"; text: string; links?: readonly PolicyLink[] }
  | { type: "bullets"; items: readonly PolicyBullet[]; links?: readonly PolicyLink[] }
  | { type: "steps"; items: readonly string[] };

/** `Extra`: blocks only one page has (a table, a form…), drawn by that page. */
export type PolicySection<Extra = never> = {
  id: string;
  title: { before?: string; accent: string; after?: string };
  blocks: readonly (PolicyBlock | Extra)[];
};

/** The highlighted key points above a policy. */
export type PolicySummaryCopy = {
  title: { before: string; accent: string; after?: string };
  points: readonly string[];
};

/** Labels of the large contact rows (/grievance, /terms). */
export const contactRowLabels = {
  call: "Call us",
  whatsapp: "WhatsApp",
  email: "Email",
  address: "Office address",
} as const;

/* ───────────────────────── Refund policy (/refund-policy) ───────────────────────── */

export type RefundBlock =
  /** The "How your refund works" card and the examples table. */
  | { type: "refundExample" }
  /** Phone, WhatsApp, email and grievance officer, from getSiteSettings(). */
  | { type: "contact" };

export const refundPolicyPage = {
  path: "/refund-policy",
  seo: {
    title: "Refund Policy | Northeast Magnate",
    description: `What our service fee covers and what you get back if the bank rejects your loan application: your fee minus a ${FILE_CHARGE} File Preparation Charge.`,
  },
  hero: {
    label: "REFUND POLICY",
    title: { before: "Clear terms.", accent: "No surprises." },
    intro:
      "We believe you should know exactly what you're paying for and what happens to your money, before you pay anything. This page explains our service fee and our refund promise in plain words.",
    updatedLabel: "Last updated:",
  },
  contentsTitle: "On this page",
  sections: [
    {
      id: "service-fee",
      title: { before: "What the", accent: "service fee", after: "is for" },
      blocks: [
        {
          type: "text",
          text: "When you choose to go ahead with a loan application through Northeast Magnate, we may charge a one-time service fee. This fee covers the work our team does for you:",
        },
        {
          type: "bullets",
          items: [
            "Understanding your needs and checking which loans and banks suit your profile",
            "Collecting, checking and organising your documents",
            "Preparing your loan file and submitting it to the bank",
            "Following up with the bank at every step until a decision is made",
          ],
        },
        {
          type: "text",
          text: "Our first consultation is always free. You pay the service fee only if you decide to go ahead with an application.",
        },
        {
          type: "text",
          text: `The exact fee for your case is told to you before you pay, and you'll get a receipt for every payment. ${refundTerms.feeDetails}`,
        },
      ],
    },
    {
      id: "refund-promise",
      title: { before: "Our", accent: "refund promise", after: "if the bank rejects your application" },
      blocks: [
        {
          type: "text",
          text: `We work hard to send your file to the banks where your chances are best, but the final decision is always the bank's. If the bank rejects your loan application, we refund your service fee minus a fixed File Preparation Charge of ${FILE_CHARGE}.`,
        },
        { type: "text", text: `${FILE_CHARGE_EXPLAINED} Everything else comes back to you.` },
        { type: "refundExample" },
      ],
    },
    {
      id: "how-to-get-it",
      title: { before: "How to get your", accent: "refund" },
      blocks: [
        {
          type: "steps",
          items: [
            "When the bank rejects your application, we'll inform you by phone or WhatsApp and share the bank's decision with you.",
            "Your refund is started automatically. You don't need to fill in a separate request. If you prefer, you can also ask for it by calling us, messaging us on WhatsApp or emailing us.",
            `The refund is paid to ${refundTerms.refundMethod} within ${refundTerms.refundWorkingDays} working days of the bank's rejection being confirmed.`,
            "You'll receive a confirmation message once the refund is sent.",
          ],
        },
      ],
    },
    {
      id: "when-it-doesnt-apply",
      title: { before: "When the refund", accent: "doesn't apply" },
      blocks: [
        { type: "text", text: "To be fair and transparent, these situations are handled differently:" },
        {
          type: "bullets",
          items: [
            "If your loan is approved (sanctioned) by the bank, the service fee is not refundable, because the service has been completed.",
            refundTerms.customerCancels,
            refundTerms.incorrectInformation,
            refundTerms.severalBanks,
          ],
        },
      ],
    },
    {
      id: "what-we-never-do",
      title: { before: "What we will", accent: "never", after: "do" },
      blocks: [
        {
          type: "bullets",
          items: [
            "We never charge any fee without telling you the amount first and giving you a receipt.",
            'We never ask for money to "guarantee" a loan approval. No one can guarantee approval, because only the bank decides.',
            `We never ask you to pay in cash to a personal account. ${refundTerms.paymentMethods}`,
            "Any fees charged by the bank itself (such as the bank's processing fee, stamp duty or valuation charges) are separate, are decided by the bank, and are not covered by this policy.",
          ],
        },
      ],
    },
    {
      id: "questions",
      title: { before: "Questions or", accent: "complaints" },
      blocks: [
        {
          type: "text",
          text: "If you have any question about a payment or a refund, we're happy to help. Call or WhatsApp us on the number below, or email us. If you're not satisfied with our response, you can reach our grievance officer.",
        },
        { type: "contact" },
      ],
    },
  ] satisfies readonly PolicySection<RefundBlock>[] as readonly PolicySection<RefundBlock>[],
  example: {
    title: { before: "How your", accent: "refund", after: "works" },
    paid: "Fee paid",
    charge: "File Preparation Charge",
    refund: "You get back",
    tableTitle: "More examples",
    columns: { paid: "Service fee paid", charge: "File Preparation Charge", refund: "Refund to you" },
    note: `If the service fee paid is ${FILE_CHARGE} or less, it covers the File Preparation Charge and no refund is due.`,
  },
  contact: {
    call: "Call us",
    whatsapp: "WhatsApp",
    email: "Email",
    grievance: "Grievance officer",
    link: { label: "How we handle complaints", href: "/grievance" },
    privacyLink: { label: "Privacy Policy", href: "/privacy-policy" },
  },
  closing: "Our promise is simple: you'll always know what you're paying, why, and what comes back to you.",
  whatsappPrefill:
    "Hi Northeast Magnate, I have a question about a payment or refund. (From: {page})",
} as const;

/* ───────────────────────── Privacy policy (/privacy-policy) ───────────────────────── */

/**
 * Companies that process personal data for us (section 4 of the policy). EDIT HERE
 * whenever a service is added or dropped, and update the "Last updated" date.
 */
export const serviceProviders = [
  { name: "Vercel", purpose: "website hosting" },
  { name: "Supabase", purpose: "secure database and document storage" },
  { name: "Clerk", purpose: "account sign-in" },
  { name: "Google", purpose: "Gemini AI for the chat assistant, Google sign-in, and Google Analytics" },
  { name: "Cloudflare", purpose: "security and bot protection" },
  { name: "Resend", purpose: "email notifications to our team" },
  { name: "Upstash", purpose: "security and rate limiting" },
] as const;

export type PrivacyBlock =
  /** `privacyPage.collection`, as a table. */
  | { type: "collection" }
  /** The grievance officer's name, email and phone, from getSiteSettings(). */
  | { type: "officer" };

export const privacyPage = {
  path: "/privacy-policy",
  seo: {
    title: "Privacy Policy | Northeast Magnate",
    description:
      "What personal information Northeast Magnate collects, why, who we share it with, how long we keep it, and your rights under India's DPDP Act.",
  },
  hero: {
    label: "PRIVACY POLICY",
    title: { before: "Your information, handled", accent: "with care." },
    intro:
      "Northeast Magnate helps people find the right loan from banks and NBFCs. To do that, we need some of your personal information. This page explains, in plain words, what we collect, why, who we share it with, how long we keep it, and the rights you have. It follows India's Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025.",
    updatedLabel: "Last updated:",
    whoLabel: "Who we are:",
    /** {name} and {address} come from getSiteSettings(). */
    who: "{name}, {address}. We are a Direct Selling Agent (DSA), not a bank or lender.",
  },
  summary: {
    title: { before: "The", accent: "short", after: "version" },
    points: [
      "We collect only what we need to help you with a loan.",
      "We share your details with a bank or NBFC only for your loan, and only with your consent.",
      "We never sell your data.",
      "Our AI chat assistant never asks for Aadhaar, PAN, bank details or documents.",
      "You can ask us to see, correct or delete your data at any time.",
    ],
  },
  contentsTitle: "On this page",
  collection: {
    columns: { when: "When", what: "What we collect" },
    rows: [
      {
        when: "Enquiry, call-back and free consultation forms",
        what: "Name, mobile number, city or district, loan type, approximate amount, preferred date and time, and your message",
      },
      {
        when: "AI chat assistant (Magna)",
        what: "Your chat messages, and if you agree, your name, mobile number, loan type, loan purpose, city, approximate amount and preferred call time. Numbers that look like Aadhaar, PAN, card or bank account numbers are automatically hidden.",
      },
      {
        when: "Creating an account (Google or email sign-in)",
        what: "Your name, email address, and the mobile number and city you give us",
      },
      {
        when: "Loan applications",
        what: "Loan details, date of birth, employment type, monthly income, existing EMIs and contact details",
      },
      {
        when: "Document uploads (only in your secure account or tracking page, never in chat)",
        what: "The documents your loan needs, such as identity proof, address proof, income proof, bank statements and property documents",
      },
      {
        when: "Tracking links",
        what: "A verification detail (your date of birth or the last 4 characters of your PAN) to confirm it's you. We store it only in a protected (hashed) form.",
      },
      { when: "Complaints", what: "The details you give in the grievance form" },
      {
        when: "When you visit the website",
        what: "Basic technical information (device, browser, pages visited, approximate location from your IP address) through analytics and security tools",
      },
    ],
  },
  sections: [
    {
      id: "what-we-collect",
      title: { before: "What we collect,", accent: "and when" },
      blocks: [{ type: "collection" }],
    },
    {
      id: "why-we-use-it",
      title: { before: "Why we", accent: "use it" },
      blocks: [
        {
          type: "bullets",
          items: [
            "To contact you about your enquiry or loan, and to book consultations",
            "To understand your needs and suggest suitable loans and lenders",
            "To prepare your loan file and submit it to the bank or NBFC you choose",
            "To keep you updated on your application status",
            "To answer your questions through our AI assistant",
            "To handle refunds and complaints",
            "To keep the website secure and prevent fraud or misuse",
            "To improve our website and services (using anonymous usage data)",
            "To meet legal and regulatory requirements",
          ],
        },
        {
          type: "text",
          text: "We do not use your information for anything unrelated to these purposes without asking you first.",
        },
      ],
    },
    {
      id: "your-consent",
      title: { before: "Your", accent: "consent" },
      blocks: [
        {
          type: "text",
          text: "We ask for your consent before we collect your details through forms, the chat assistant or account registration. You can withdraw your consent at any time by contacting us (details below). Withdrawing consent won't affect anything we did before you withdrew it, but we may not be able to continue helping with your loan without the information we need.",
          links: [{ text: "details below", href: "#complaints-and-contact" }],
        },
      ],
    },
    {
      id: "who-we-share-it-with",
      title: { before: "Who we", accent: "share it with" },
      blocks: [
        {
          type: "bullets",
          items: [
            {
              lead: "Banks and NBFCs:",
              text: "only the lenders you agree to apply with, and only the information needed for your loan application.",
            },
            {
              lead: "Service providers",
              text: "who help us run the website, under strict confidentiality and only for these purposes:",
              sub: serviceProviders.map((p) => `${p.name} (${p.purpose})`),
            },
            { lead: "Government or regulators:", text: "only when the law requires it." },
          ],
        },
        { type: "text", text: "We never sell, rent or trade your personal information." },
      ],
    },
    {
      id: "outside-india",
      title: { before: "Information stored", accent: "outside India" },
      blocks: [
        {
          type: "text",
          text: "Some of our service providers may store or process data on servers outside India. We use only well-known providers with strong security, and any such transfer follows the DPDP Act and any restrictions the Government of India notifies.",
        },
      ],
    },
    {
      id: "how-long-we-keep-it",
      title: { before: "How long we", accent: "keep it" },
      blocks: [
        {
          type: "bullets",
          items: [
            {
              lead: "Enquiries and leads that don't become an application:",
              text: privacyTerms.keepEnquiries,
            },
            { lead: "Chat history:", text: "90 days, then deleted automatically" },
            {
              lead: "Loan application details and documents:",
              text: `as long as your loan file is active, and afterwards only as long as the law or our agreements with banks require ${privacyTerms.keepApplications}`,
            },
            { lead: "Complaints:", text: privacyTerms.keepComplaints },
          ],
        },
        {
          type: "text",
          text: "When we no longer need your information, we delete it or make it anonymous.",
        },
      ],
    },
    {
      id: "how-we-protect-it",
      title: { before: "How we", accent: "protect it" },
      blocks: [
        {
          type: "bullets",
          items: [
            "Documents are stored in private storage and are never publicly accessible. They're opened only through short-lived secure links.",
            "Each customer can see only their own information.",
            "Every access to documents is logged.",
            "Our team only sees what they need for their work.",
            "Sensitive numbers are hidden in chat, and verification details are stored in protected (hashed) form.",
            "The website uses encrypted connections (HTTPS) and security protections against attacks.",
          ],
        },
        {
          type: "text",
          text: "If a data breach affects you, we'll inform you and the Data Protection Board as required by law, explaining what happened and what we're doing about it.",
        },
      ],
    },
    {
      id: "your-rights",
      title: { before: "Your", accent: "rights" },
      blocks: [
        { type: "text", text: "Under the DPDP Act, you have the right to:" },
        {
          type: "bullets",
          items: [
            { lead: "Access:", text: "ask what personal data we hold about you and how we use it" },
            { lead: "Correction:", text: "ask us to correct or update inaccurate information" },
            {
              lead: "Erasure:",
              text: "ask us to delete your information (unless we must keep it by law or for an active loan file)",
            },
            { lead: "Withdraw consent:", text: "at any time" },
            { lead: "Grievance redressal:", text: "complain to us and get a response" },
            { lead: "Nominate:", text: "name someone to exercise your rights if you're unable to" },
          ],
        },
        {
          type: "text",
          text: `You can use the "Request deletion of my data" option in your account, or contact us using the details below. We'll respond within ${privacyTerms.respondWithin}.`,
          links: [{ text: "details below", href: "#complaints-and-contact" }],
        },
      ],
    },
    {
      id: "cookies-and-analytics",
      title: { before: "Cookies and", accent: "analytics" },
      blocks: [
        {
          type: "text",
          text: "We use essential cookies to keep the website working and secure (for example, keeping you signed in). We use Google Analytics to understand how visitors use the site, in aggregate. We don't use advertising cookies. You can block cookies in your browser settings, but some features may not work.",
        },
      ],
    },
    {
      id: "children",
      title: { accent: "Children" },
      blocks: [
        {
          type: "text",
          text: "Our services are for adults. We don't knowingly collect information from anyone under 18. For education loans, the parent or guardian applies as co-applicant and gives consent.",
        },
      ],
    },
    {
      id: "complaints-and-contact",
      title: { before: "Complaints and", accent: "contact" },
      blocks: [
        {
          type: "text",
          text: "If you have a question or concern about your privacy, contact our Grievance Officer:",
        },
        { type: "officer" },
        {
          type: "text",
          text: "If you're not satisfied with our response, you can complain to the Data Protection Board of India.",
        },
      ],
    },
    {
      id: "changes",
      title: { before: "Changes to", accent: "this policy" },
      blocks: [
        {
          type: "text",
          text: "We may update this policy when our services or the law change. We'll show the new date at the top, and for important changes we'll inform registered users by email.",
        },
      ],
    },
  ] satisfies readonly PolicySection<PrivacyBlock>[] as readonly PolicySection<PrivacyBlock>[],
  officerLink: { label: "How we handle complaints", href: "/grievance" },
  closing: "Your trust matters more to us than anything. If anything here is unclear, just ask us.",
} as const;

/* ───────────────────────── Terms of use (/terms) ───────────────────────── */

export type TermsBlock =
  /** {name} and {address} come from getSiteSettings(). */
  | { type: "who"; text: string }
  /** Phone, WhatsApp, email and address rows, from getSiteSettings(). */
  | { type: "contactRows" };

export const termsPage = {
  path: "/terms",
  seo: {
    title: "Terms of Use | Northeast Magnate",
    description:
      "The terms for using the Northeast Magnate website and loan services: what we do, what the bank decides, fees and refunds, and your responsibilities.",
  },
  hero: {
    label: "TERMS OF USE",
    title: { before: "Simple rules,", accent: "fair for everyone." },
    intro:
      "These terms explain how you can use the Northeast Magnate website and our services, and what you can expect from us. By using this website, you agree to these terms. Please read them along with our Privacy Policy and Refund Policy.",
    introLinks: [
      { text: "Privacy Policy", href: "/privacy-policy" },
      { text: "Refund Policy", href: "/refund-policy" },
    ],
    updatedLabel: "Last updated:",
  },
  summary: {
    title: { before: "In", accent: "short" },
    points: [
      "We're a loan advisor (DSA), not a bank. The bank makes the final loan decision.",
      "Please give us true information and genuine documents.",
      "EMI figures and examples on this site are estimates, not offers.",
      "Your first consultation is free. Any service fee is explained before you pay.",
      "If something goes wrong, talk to us. We'll make it right where we can.",
    ],
  } satisfies PolicySummaryCopy,
  contentsTitle: "On this page",
  sections: [
    {
      id: "who-we-are",
      title: { before: "Who", accent: "we are" },
      blocks: [
        {
          type: "who",
          text: "{name}, {address}, is a Direct Selling Agent (DSA). We help customers find suitable loans from our partner banks and NBFCs, prepare their loan files and follow up with the lender. We do not lend money, and we do not approve, sanction or disburse loans.",
        },
      ],
    },
    {
      id: "no-guarantee",
      title: { before: "No guarantee", accent: "of approval" },
      blocks: [
        {
          type: "text",
          text: "Loan approval, the loan amount, the interest rate, charges and terms are decided only by the bank or NBFC, based on their own rules and checks. We do our best to match you with lenders where your chances are good, but we cannot guarantee approval or any specific rate, amount or timeline. Anyone who promises a guaranteed approval in our name is not authorised to do so. Please report it to us.",
          links: [{ text: "report it to us", href: "#contact-us" }],
        },
      ],
    },
    {
      id: "information-on-this-website",
      title: { before: "Information on", accent: "this website" },
      blocks: [
        {
          type: "bullets",
          items: [
            "Loan information, eligibility, document lists, EMI calculations and examples on this website are general guidance and estimates only. They are not loan offers.",
            "Example widgets and numbers shown on loan cards are sample illustrations.",
            "Each lender has its own rules, which can change. We'll confirm what applies to you personally.",
            "We try to keep everything accurate and up to date, but we can't promise the website is free of errors.",
          ],
        },
      ],
    },
    {
      id: "your-responsibilities",
      title: { before: "Your", accent: "responsibilities" },
      blocks: [
        {
          type: "text",
          text: "When you use our services, you agree to:",
        },
        {
          type: "bullets",
          items: [
            "Give true, complete and up-to-date information",
            "Provide only genuine documents that belong to you (or that you're authorised to share)",
            "Tell us if your details change during your application",
            "Use the website only for lawful purposes",
          ],
        },
        {
          type: "text",
          text: "Giving false information or forged documents can lead to rejection by the bank and may be a criminal offence. We'll stop working on any application where we find false information.",
        },
      ],
    },
    {
      id: "fees-and-refunds",
      title: { before: "Fees and", accent: "refunds" },
      blocks: [
        {
          type: "text",
          text: `Your first consultation is always free. If you choose to go ahead with an application, we may charge a one-time service fee, and we'll tell you the exact amount before you pay. If the bank rejects your application, we refund the fee minus the ${FILE_CHARGE} File Preparation Charge, as explained in our Refund Policy. Charges made by the bank itself (such as the bank's processing fee, stamp duty or valuation charges) are separate and decided by the bank.`,
          links: [{ text: "Refund Policy", href: "/refund-policy" }],
        },
      ],
    },
    {
      id: "account-and-tracking-links",
      title: { before: "Your account and", accent: "tracking links" },
      blocks: [
        {
          type: "bullets",
          items: [
            "You can create an account using Google or an email code. Keep access to your email and Google account secure.",
            "Tracking links sent by our team are personal to you. Please don't share them.",
            "You're responsible for activity in your account. Tell us immediately if you think someone else has accessed it.",
            "We may suspend access if we see misuse or a security risk.",
          ],
        },
      ],
    },
    {
      id: "ai-chat-assistant",
      title: { before: "Our", accent: "AI chat", after: "assistant" },
      blocks: [
        {
          type: "text",
          text: "Our website has an AI assistant (Magna) to answer general questions and arrange call backs. It can make mistakes. Its answers are general information, not financial advice or a loan offer. Please don't share Aadhaar, PAN, bank, card details or documents in the chat. Our team will collect what's needed securely. For anything important, please confirm with our team.",
        },
      ],
    },
    {
      id: "calls-and-messages",
      title: { before: "Calls and", accent: "messages" },
      blocks: [
        {
          type: "text",
          text: "When you share your mobile number or email with us and agree to be contacted, you allow us to call, WhatsApp, SMS or email you about your enquiry, consultation or loan application. We won't send unrelated promotional messages without your consent. You can ask us to stop contacting you at any time.",
        },
      ],
    },
    {
      id: "things-you-must-not-do",
      title: { before: "Things you", accent: "must not do" },
      blocks: [
        {
          type: "bullets",
          items: [
            "Copy, scrape or misuse the website's content or data",
            "Try to access other people's information or accounts",
            "Upload viruses, harmful files or someone else's documents without permission",
            "Pretend to be someone else, or misuse our name or brand",
            "Interfere with the website's security or normal working",
          ],
        },
      ],
    },
    {
      id: "our-content",
      title: { before: "Our", accent: "content" },
      blocks: [
        {
          type: "text",
          text: "The Northeast Magnate name, rhino logo, website design, text and images belong to Northeast Magnate or are used with permission. You may not copy or use them without our written permission.",
        },
      ],
    },
    {
      id: "other-websites",
      title: { before: "Links to", accent: "other websites" },
      blocks: [
        {
          type: "text",
          text: "Our website may link to other websites (such as banks, WhatsApp or Google Maps). We're not responsible for their content or privacy practices.",
        },
      ],
    },
    {
      id: "limitation-of-liability",
      title: { before: "Limitation of", accent: "liability" },
      blocks: [
        {
          type: "text",
          text: "We provide our services with care and in good faith. To the extent permitted by law, we're not responsible for losses caused by a lender's decision, by delays or actions of banks or third parties, by information you gave us that was incorrect, or by temporary problems with the website. Nothing in these terms limits any rights you have under Indian consumer protection law.",
        },
      ],
    },
    {
      id: "privacy",
      title: { accent: "Privacy" },
      blocks: [
        {
          type: "text",
          text: "How we collect and use your personal information is explained in our Privacy Policy.",
          links: [{ text: "Privacy Policy", href: "/privacy-policy" }],
        },
      ],
    },
    {
      id: "complaints",
      title: { accent: "Complaints" },
      blocks: [
        {
          type: "text",
          text: "If you have a complaint, please contact us first. Our Grievance Officer's details and the complaint process are on our Grievance page.",
          links: [{ text: "Grievance page", href: "/grievance" }],
        },
      ],
    },
    {
      id: "governing-law",
      title: { before: "Governing", accent: "law" },
      blocks: [
        {
          type: "text",
          text: `These terms are governed by the laws of India. Any dispute will be subject to the courts at ${termsDetails.courts}.`,
        },
      ],
    },
    {
      id: "changes",
      title: { before: "Changes to", accent: "these terms" },
      blocks: [
        {
          type: "text",
          text: "We may update these terms from time to time. The latest version will always be on this page, with the date at the top.",
        },
      ],
    },
    {
      id: "contact-us",
      title: { before: "Contact", accent: "us" },
      blocks: [
        { type: "contactRows" },
      ],
    },
  ] satisfies readonly PolicySection<TermsBlock>[] as readonly PolicySection<TermsBlock>[],
  closing: "We'd rather explain than surprise you. If anything here isn't clear, just ask.",
  whatsappPrefill: "Hi Northeast Magnate, I have a question. (From: {page})",
} as const;

/* ───────────────────────── Grievance redressal (/grievance) ───────────────────────── */

/** Complaint types (values are stored in grievances.type). */
export const grievanceTypes = [
  { value: "service", label: "Service" },
  { value: "fees_refunds", label: "Fees and refunds" },
  { value: "privacy", label: "Privacy" },
  { value: "wrong_information", label: "Wrong information" },
  { value: "bank", label: "About a bank" },
  { value: "other", label: "Other" },
] as const;

export type GrievanceBlock =
  /** Phone, WhatsApp and email rows, from getSiteSettings(). */
  | { type: "contactRows" }
  /** The grievance officer card, from getSiteSettings(). */
  | { type: "officer" }
  /** `grievancePage.timeline`. */
  | { type: "timeline" }
  /** The complaint form (`grievanceForm`). */
  | { type: "form" };

export const grievancePage = {
  path: "/grievance",
  seo: {
    title: "Grievance Redressal | Northeast Magnate",
    description:
      "How to raise a complaint with Northeast Magnate: who to contact, how we handle it, and where to go if it's about a bank or your privacy.",
  },
  hero: {
    label: "GRIEVANCE REDRESSAL",
    title: { before: "We're", accent: "listening." },
    intro:
      "If something hasn't gone the way it should, we want to know, and we want to fix it. This page explains how to raise a complaint and what you can expect from us.",
  },
  contentsTitle: "On this page",
  sections: [
    {
      id: "talk-to-us",
      title: { before: "Talk to us", accent: "first" },
      blocks: [
        {
          type: "text",
          text: "Most issues are solved quickly with a simple call or message. Reach our team on the phone or WhatsApp number below, or email us. Tell us your name, mobile number and what went wrong.",
        },
        { type: "contactRows" },
      ],
    },
    {
      id: "grievance-officer",
      title: { before: "Our", accent: "Grievance Officer" },
      blocks: [
        {
          type: "text",
          text: "If your issue isn't solved, or you'd like to make a formal complaint, contact our Grievance Officer directly:",
        },
        { type: "officer" },
      ],
    },
    {
      id: "how-we-handle-it",
      title: { before: "How we", accent: "handle", after: "your complaint" },
      blocks: [{ type: "timeline" }],
    },
    {
      id: "what-you-can-raise",
      title: { before: "What you can", accent: "raise", after: "with us" },
      blocks: [
        {
          type: "bullets",
          items: [
            "Our service, staff behaviour or communication",
            "Fees and refunds (see our Refund Policy)",
            "How we've handled your personal information (privacy)",
            "Wrong or misleading information you received from us",
          ],
          links: [{ text: "Refund Policy", href: "/refund-policy" }],
        },
      ],
    },
    {
      id: "bank-decision",
      title: { before: "If your complaint is about the", accent: "bank's decision" },
      blocks: [
        {
          type: "text",
          text: "Loans are approved and given by our partner banks and NBFCs, not by us. If your complaint is about the bank's decision, interest rate, charges or loan account, we'll help you take it to the bank's own grievance team. You can also use the bank's grievance redressal process directly. If the bank doesn't resolve it, you can approach the Reserve Bank of India through its complaint management system (cms.rbi.org.in).",
          links: [{ text: "cms.rbi.org.in", href: "https://cms.rbi.org.in" }],
        },
      ],
    },
    {
      id: "privacy-complaints",
      title: { accent: "Privacy", after: "complaints" },
      blocks: [
        {
          type: "text",
          text: "If your complaint is about your personal data and you're not satisfied with our response, you have the right to approach the Data Protection Board of India under the Digital Personal Data Protection Act, 2023.",
        },
        {
          type: "text",
          text: "Our Privacy Policy explains what we collect, why, and your rights.",
          links: [{ text: "Privacy Policy", href: "/privacy-policy" }],
        },
      ],
    },
    {
      id: "raise-online",
      title: { before: "Raise a complaint", accent: "online" },
      blocks: [{ type: "form" }],
    },
  ] satisfies readonly PolicySection<GrievanceBlock>[] as readonly PolicySection<GrievanceBlock>[],
  officer: {
    name: "Name",
    email: "Email",
    phone: "Phone",
    address: "Office address",
    hours: "Hours",
  },
  timeline: [
    `We acknowledge your complaint within ${grievanceTerms.acknowledgeWithin} and give you a reference number.`,
    "We look into it and keep you updated.",
    `We give you a written response within ${grievanceTerms.respondWithin}.`,
  ],
  closing: "Every complaint is read by a real person, and every customer is treated with respect.",
  whatsappPrefill: "Hi Northeast Magnate, I'd like to raise a complaint. (From: {page})",
} as const;

export const grievanceForm = {
  note: "Please don't include Aadhaar, PAN, bank account or card numbers in your message.",
  fields: {
    name: "Full name",
    mobile: "Mobile number",
    email: "Email",
    type: "Complaint type",
    reference: "Loan or application reference",
    message: "Describe the issue",
  },
  placeholders: { type: "Choose a type" },
  consentBefore:
    "I agree that Northeast Magnate may use my details to look into my complaint and contact me about it, and I have read the",
  submit: "Submit complaint",
  sending: "Sending…",
  success: {
    title: "Thank you.",
    received: "Your complaint has been received.",
    reference: "Your reference number is",
    next: `We'll get back to you within ${grievanceTerms.acknowledgeWithin}.`,
  },
  errors: {
    email: "Please enter a valid email address, or leave it empty.",
    type: "Please choose a complaint type.",
    reference: "Please keep this under 60 characters.",
    message: "Please tell us what went wrong, in a sentence or more.",
    messageLong: "Please keep this under 2,000 characters.",
    verify: "Please wait a moment while we check you're not a robot, then try again.",
    rateLimited:
      "You've sent a few complaints already. Please try again in an hour, or call us or message us on WhatsApp.",
    failed:
      "Something went wrong and your complaint wasn't sent. Please try again, or call us or message us on WhatsApp.",
  },
} as const;

/**
 * What "balance transfer" means, for the chatbot's system prompt (CONTENT.md
 * "Chatbot: balance transfer"). There is no chatbot yet; include it when it is built.
 */
export const chatbotTakeoverInstructions = [
  '"Balance transfer", "loan transfer", "BT" and "takeover" all mean the same service: moving a loan the customer is already paying to another bank with a better rate or better service.',
  "We do this for existing home loans and loans against property (LAP). On the same page we also help with a top-up (enhancement) and a review of the current interest rate (ROI review).",
  "Always link to /loans/existing-loan when you answer a question about a balance transfer or takeover. If the loan is against property, link to /loans/existing-loan?tab=lap.",
  "If the loan is on a car, commercial vehicle or construction equipment, link to /loans/vehicle-refinance instead.",
  "Never promise a lower rate, a saving or an approval. The bank decides.",
].join("\n");

/**
 * Fee rules for the chatbot's system prompt (CONTENT.md "Chatbot: fees and refunds").
 * There is no chatbot yet; include this text in its prompt when it is built.
 */
export const chatbotFeeInstructions = [
  "If someone asks about fees: the first consultation is free. Any service fee is explained by the team before payment.",
  `If the bank rejects the application, the service fee is refunded minus a ${FILE_CHARGE} File Preparation Charge. ${FILE_CHARGE_EXPLAINED}`,
  "Always link to /refund-policy when you answer a question about fees or refunds.",
  "Never quote a specific service fee amount unless one is set in the site settings.",
  `Always call the ${FILE_CHARGE} deduction the "File Preparation Charge". Don't use any other name for it, so it isn't confused with the bank's own fees.`,
].join("\n");

/* ───────────────────────── EMI calculator page (/emi-calculator) ───────────────────────── */

export const emiPage = {
  explainer: {
    label: "HOW EMI WORKS",
    title: { before: "Your EMI,", accent: "in plain words." },
    points: [
      {
        title: "One fixed amount every month",
        body: "EMI means Equated Monthly Instalment. It's the same amount you pay the bank every month until the loan is fully repaid.",
      },
      {
        title: "Part interest, part loan",
        body: "Each EMI pays some interest and some of the loan itself. In the early years most of it goes to interest; later, most of it reduces the loan.",
      },
      {
        title: "Three things decide it",
        body: "The loan amount, the interest rate and the tenure (how many years). A longer tenure lowers the EMI but you pay more interest in total.",
      },
    ],
    note: "The calculator gives an estimate. Your bank's final rate and charges decide the real EMI, and we'll confirm them before you apply.",
  },
  faq: [
    {
      question: "Is the EMI from the calculator final?",
      answer:
        "No, it's an estimate. The real EMI depends on the interest rate the bank offers you, which depends on your income, credit history and the loan type. We'll tell you the actual figure before you apply.",
    },
    {
      question: "Should I choose a longer or shorter tenure?",
      answer:
        "A longer tenure gives a smaller EMI, which is easier each month, but you pay more interest overall. A shorter tenure costs less in total but needs a bigger EMI. Pick an EMI you can pay comfortably even in a tight month.",
    },
    {
      question: "How much EMI can I afford?",
      answer:
        "Banks usually want your total EMIs, including any loans you already pay, to stay within a part of your monthly income. The limit differs by bank and income, so talk to us and we'll tell you what fits.",
    },
    {
      question: "Can I reduce my EMI later?",
      answer:
        "Often, yes. You can pay part of the loan early, or move your loan to a lender with a lower rate. See our existing loan page, or ask us what's possible for your loan.",
    },
  ] as const satisfies readonly FaqItem[],
  whatsappPrefill: "Hi Northeast Magnate, I used the EMI calculator and have a question. (From: {page})",
} as const;

/** Link to the free-consultation page, with the loan preselected when known. */
export function consultationHref(loan?: string, mode?: "appointment"): string {
  const params = new URLSearchParams();
  if (mode) params.set("mode", mode);
  if (loan) params.set("loan", loan);
  const query = params.toString();
  return `${freeConsultationPage.path}${query ? `?${query}` : ""}`;
}
