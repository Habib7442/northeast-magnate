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
  phone: "+91 80111 14412",
  whatsapp: "+91 80111 14412",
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
    slug: "vehicle-refinance",
    number: "06",
    name: { plain: "Vehicle", accent: "Refinance" },
    line: "Already own a car or commercial vehicle? Use it to raise funds, or move your vehicle loan to better terms.",
  },
  {
    slug: "balance-transfer",
    number: "07",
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
    slugs: [
      "home-loan",
      "personal-loan",
      "car-loan",
      "vehicle-refinance",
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
      "balance-transfer",
    ],
  },
] as const;

/** Muted second line of each card title (two-tone, same serif). */
export const loanCardPhrases: Record<string, string> = {
  "home-loan": "for the house your family deserves.",
  "loan-against-property": "unlock the value of what you own.",
  "business-loan": "to grow your shop or business.",
  "personal-loan": "for life's big moments.",
  "car-loan": "drive home with easy EMIs.",
  "vehicle-refinance": "raise funds on the vehicle you own.",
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
  "vehicle-refinance": {
    kind: "amount",
    label: "VEHICLE VALUE",
    amount: 350000,
    chip: "Funds available",
  },
  "balance-transfer": {
    kind: "rate",
    label: "YOUR RATE",
    old: "Old",
    new: "New",
  },
};

/**
 * Last card in the loan grid (under every tab): not a loan, a prompt to ask for
 * a call back. No photo.
 */
export const loanHelpCard = {
  title: { before: "Not sure", accent: "which", after: "loan?" },
  line: "Tell us your need. We'll suggest the right one.",
  cta: { label: "Get a free call back", href: "/#enquire" },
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
  /** Floating widget on the photo. SAMPLE ILLUSTRATION ONLY. */
  widget: {
    label: "YOUR LOAN PROGRESS",
    stages: ["Call", "Compare", "File", "Money"],
    /** Stages done; the next one shows as the pulsing current stage. */
    done: 3,
    status: "Home Loan · File submitted to bank",
  },
  primaryCta: { label: "Get a free call back", href: "/#enquire" },
  secondaryCta: { label: "Talk on WhatsApp" },
} as const;

/* ───────────────────────── EMI calculator ───────────────────────── */

export type EmiPreset = {
  id: "home" | "personal" | "business" | "car" | "refinance" | "property";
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
  cta: { label: "Get a free call back", href: "/#enquire" },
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

export type FaqItem = { question: string; answer: string };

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
        '[[PLACEHOLDER: client to confirm fee policy, e.g. "Our service is free for you. The bank pays us after your loan is disbursed."]]',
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
  primaryCta: { label: "Get a free call back", href: "/#enquire" },
  secondaryCta: { label: "Talk on WhatsApp" },
  phoneLabel: "Or call us",
  wordmark: "NORTHEAST MAGNATE",
} as const;

/* ───────────────────────── Loan pages ───────────────────────── */

/** Copy for one /loans/[slug] page (CONTENT.md "Loan page template"). */
export type LoanPage = {
  breadcrumb: string;
  headline: { before: string; accent: string; after: string };
  sub: string;
  whoFor: readonly string[];
  documents: {
    salaried: readonly string[];
    selfEmployed: readonly string[];
    note: string;
  };
  faq: readonly FaqItem[];
  formTitle: string;
  /** EMI calculator chip the page opens on (amount, rate and tenure come from it). */
  emiPreset: EmiPreset["id"];
};

/** By loan slug. The other loan types are added with the loan page template (phase 4). */
export const loanPages: Partial<Record<string, LoanPage>> = {
  "vehicle-refinance": {
    breadcrumb: "Vehicle Refinance",
    headline: { before: "Your vehicle can do", accent: "more", after: "for you." },
    sub: "Raise funds against the car or commercial vehicle you already own, or move your existing vehicle loan to better terms. We find the right lender and handle the paperwork.",
    whoFor: [
      "Car owners who need funds",
      "Taxi and commercial vehicle owners",
      "Business owners with company vehicles",
      "Anyone paying a high-rate vehicle loan",
    ],
    documents: {
      salaried: [
        "PAN card",
        "Aadhaar card",
        "RC book (registration certificate)",
        "Valid vehicle insurance",
        "Last 3 months' salary slips",
        "Last 6 months' bank statements",
      ],
      selfEmployed: [
        "PAN card",
        "Aadhaar card",
        "RC book",
        "Valid vehicle insurance",
        "ITR (2 years)",
        "Last 12 months' bank statements",
        "Business proof",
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
        question: "Can I refinance a commercial vehicle like a taxi or truck?",
        answer:
          "Yes. Many lenders refinance taxis, pickups and trucks. They look at the vehicle's age and condition, and at how much it earns for you.",
      },
      {
        question:
          "My vehicle loan isn't fully paid yet. Can I still refinance?",
        answer:
          "Often, yes. The new lender pays off your current loan and you continue with them. Most lenders want to see some months of regular EMIs first. Your current bank may charge a fee to close the loan early, so we'll check together whether the move is worth it.",
      },
      {
        question: "Will the vehicle stay with me?",
        answer:
          "Yes. You keep using it as usual. The lender's name is added to your RC until the loan is repaid, and then it is removed.",
      },
    ],
    formTitle: "Get help with your vehicle refinance",
    emiPreset: "refinance",
  },
};
