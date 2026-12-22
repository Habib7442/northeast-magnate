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
  /** About page team grid: off until the client sends real names and photos. */
  showTeam: false,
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
  registration: "[[PLACEHOLDER: registration / GSTIN]]",
  grievanceOfficer: {
    name: "[[PLACEHOLDER: grievance officer name]]",
    email: "[[PLACEHOLDER: grievance officer email]]",
  },
  /** Google Maps link to the office ("Get directions"). */
  mapUrl: "[[PLACEHOLDER: Google Maps link to the office]]",
  /**
   * [[PLACEHOLDER: confirm]] The same hours as `contact.hours`, as data, for the
   * "Open now" status and the LocalBusiness schema. Update both together.
   */
  schedule: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ] satisfies readonly OpeningHours[],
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
  | "plus";

export type LoanProfile = { icon: ProfileIcon; title: string; line: string };

/** Copy for one loan page (CONTENT.md "Loan pages"). */
export type LoanPage = {
  seo: { title: string; description: string };
  headline: { before: string; accent: string; after: string };
  sub: string;
  profiles: readonly [LoanProfile, LoanProfile, LoanProfile, LoanProfile];
  documents: {
    /** Tab labels. Default "Salaried" / "Self-employed". */
    tabs?: readonly [string, string];
    salaried: readonly string[];
    selfEmployed: readonly string[];
    note: string;
  };
  faq: readonly [FaqItem, FaqItem, FaqItem, FaqItem];
  /**
   * EMI calculator start values. `preset` selects that chip; null (no matching
   * chip) starts with no chip selected. EXAMPLE VALUES ONLY.
   */
  emi:
    | { preset: EmiPreset["id"] }
    | { preset: null; amount: number; rate: number; years: number };
  /** The three "Other loans" cards. */
  related: readonly [string, string, string];
};

/** Template strings shared by every loan page. {loan} is the loan's name. */
export const loanPageCopy = {
  breadcrumbRoot: { label: "Loans", href: "/loans" },
  primaryCta: { label: "Get a free call back", href: "#enquire" },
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
    tabs: ["Salaried", "Self-employed"] as const,
    help: {
      title: "Don't have everything? That's okay.",
      body: "Send what you have and we'll tell you what's missing.",
      cta: "Send on WhatsApp",
    },
  },
  steps: { label: "HOW IT WORKS" },
  enquiry: {
    label: "GET A CALL BACK",
    title: "Get help with your {loan}",
  },
  otherLoans: { label: "OTHER LOANS" },
} as const;

/** Loan name as plain text, e.g. "Home Loan". */
export function loanName(loan: LoanType): string {
  return `${loan.name.plain} ${loan.name.accent}`;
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
        title: "Salaried employees",
        line: "Government, private or bank staff with a steady monthly salary.",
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
      salaried: [
        "PAN card",
        "Aadhaar card",
        "Last 3 months' salary slips",
        "Last 6 months' bank statements",
        "Form 16 / ITR (2 years)",
        "Property documents",
      ],
      selfEmployed: [
        "PAN card",
        "Aadhaar card",
        "ITR with computation (3 years)",
        "Last 12 months' bank statements",
        "Business proof (trade licence / GST)",
        "Property documents",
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
          "Yes. This is called a balance transfer: another bank takes over your loan on its own terms. We'll compare and tell you whether the switch is worth the charges.",
      },
    ],
    emi: { preset: "home" },
    related: ["loan-against-property", "balance-transfer", "personal-loan"],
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
        icon: "store",
        title: "Business owners",
        line: "Need working capital or money to expand, repaid over more years.",
      },
      {
        icon: "house",
        title: "Homeowners",
        line: "Own a house in your name and need a larger sum for the family.",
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
      salaried: [
        "PAN card",
        "Aadhaar card",
        "Last 3 months' salary slips",
        "Last 6 months' bank statements",
        "Form 16 (2 years)",
        "Property papers (sale deed, mutation, land records)",
        "Latest property tax receipt",
      ],
      selfEmployed: [
        "PAN card",
        "Aadhaar card",
        "ITR with computation (3 years)",
        "Last 12 months' bank statements",
        "Business proof (trade licence / GST)",
        "Property papers (sale deed, mutation, land records)",
        "Latest property tax receipt",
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
    related: ["business-loan", "home-loan", "balance-transfer"],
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
      tabs: ["Proprietor", "Partnership / company"],
      salaried: [
        "PAN card",
        "Aadhaar card",
        "GST registration or trade licence",
        "ITR with computation (2 years)",
        "Last 12 months' current account statements",
        "Proof of business address",
      ],
      selfEmployed: [
        "PAN of the firm or company",
        "KYC of all partners or directors",
        "Partnership deed, or MOA and AOA",
        "GST returns (last 12 months)",
        "Audited financials (2 years)",
        "Last 12 months' bank statements",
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
    related: ["loan-against-property", "vehicle-refinance", "personal-loan"],
  },

  "personal-loan": {
    seo: {
      title: "Personal Loan in Assam | Compare Banks & NBFCs | Northeast Magnate",
      description:
        "For a wedding, treatment, studies or an urgent need. No property needed. We compare personal loans from banks and NBFCs and keep the paperwork light.",
    },
    headline: { before: "Help for the moments", accent: "that matter.", after: "" },
    sub: "A wedding in the family, a hospital bill, college fees, or simply a cushion when money is tight. No property needed. We compare lenders and keep the paperwork light.",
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
        icon: "stethoscope",
        title: "Self-employed professionals",
        line: "Doctors, lawyers and consultants with a few years of returns filed.",
      },
      {
        icon: "heart",
        title: "Families facing a big expense",
        line: "A wedding, an operation or an admission that needs money now.",
      },
    ],
    documents: {
      salaried: [
        "PAN card",
        "Aadhaar card",
        "Last 3 months' salary slips",
        "Last 3 months' salary account statements",
        "Employee ID card",
        "Recent passport-size photo",
      ],
      selfEmployed: [
        "PAN card",
        "Aadhaar card",
        "ITR (2 years)",
        "Last 6 months' bank statements",
        "Proof of office or practice",
        "Professional registration, if you have one",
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
          "Usually not. A personal loan is given on your income and repayment record. Now and then a lender may ask for a co-applicant.",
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
    related: ["home-loan", "car-loan", "balance-transfer"],
  },

  "car-loan": {
    seo: {
      title: "Car Loan in Assam | New & Used Cars | Northeast Magnate",
      description:
        "Buying a new or used car? We compare car loans from banks and NBFCs, coordinate with your dealer and keep you updated until you drive home.",
    },
    headline: { before: "The keys to your next car,", accent: "sorted.", after: "" },
    sub: "New from the showroom or a good used car from a seller you trust. We compare lenders, coordinate with your dealer, and keep you posted until you drive out.",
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
        title: "Used car buyers",
        line: "Found a good second-hand car and need the financing arranged.",
      },
    ],
    documents: {
      salaried: [
        "PAN card",
        "Aadhaar card",
        "Last 3 months' salary slips",
        "Last 6 months' bank statements",
        "Proforma invoice from the dealer",
        "Address proof, if different from Aadhaar",
      ],
      selfEmployed: [
        "PAN card",
        "Aadhaar card",
        "ITR (2 years)",
        "Last 12 months' bank statements",
        "Proforma invoice from the dealer",
        "Business address proof",
      ],
      note: "Buying used? The lender will also want the car's RC, its insurance and a valuation report.",
    },
    faq: [
      {
        question: "Can I get a loan for a used car?",
        answer:
          "Yes. Several lenders finance used cars, depending on the car's age and condition. The amount is based on what the car is worth, not the asking price.",
      },
      {
        question: "How much do I need to pay as down payment?",
        answer:
          "It varies with the lender, the car and your profile. Some finance most of the on-road price; others want a bigger share from you. A larger down payment means a smaller EMI.",
      },
      {
        question: "Can I buy from any dealer?",
        answer:
          "For a new car, almost any authorised dealer works. For a used one, lenders may prefer known dealers, or ask for extra checks on a private sale.",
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
      title: "Vehicle Refinance in Assam | Cars, Taxis & Trucks | Northeast Magnate",
      description:
        "Raise funds on the car, taxi or truck you own, or move your vehicle loan to better terms. We find the lender and handle the paperwork across Assam.",
    },
    headline: { before: "Your vehicle can do", accent: "more", after: "for you." },
    sub: "Raise funds against the car or commercial vehicle you already own, or move your existing vehicle loan to better terms. We find the right lender and handle the paperwork.",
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
        icon: "truck",
        title: "Business owners with company vehicles",
        line: "Vehicles in the firm's name can help raise working capital.",
      },
      {
        icon: "trending-down",
        title: "Anyone paying a high-rate vehicle loan",
        line: "Moving to a lender with better terms could ease your monthly outgo.",
      },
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
    related: ["car-loan", "business-loan", "balance-transfer"],
  },

  "balance-transfer": {
    seo: {
      title: "Loan Balance Transfer in Assam | Switch Lenders | Northeast Magnate",
      description:
        "Paying too much on an existing loan? We check whether switching is worth it after charges, then handle the move to a new lender, with a top-up if you need one.",
    },
    headline: { before: "Your loan,", accent: "on fairer terms.", after: "" },
    sub: "Already paying a home, property or personal loan? If another lender offers better terms, we help you move it, with a top-up if you need extra funds. We check the numbers first, so you only switch when it's worth it.",
    profiles: [
      {
        icon: "house",
        title: "Home loan borrowers",
        line: "Your rate hasn't come down while new borrowers are offered less.",
      },
      {
        icon: "building",
        title: "Property loan borrowers",
        line: "Want a longer tenure, a lighter EMI or simply better service.",
      },
      {
        icon: "wallet",
        title: "Personal loan borrowers",
        line: "Carrying a costly personal loan you'd like to make lighter.",
      },
      {
        icon: "plus",
        title: "Anyone who needs a top-up",
        line: "Want extra funds added on top of the balance you're moving.",
      },
    ],
    documents: {
      salaried: [
        "PAN card",
        "Aadhaar card",
        "Last 3 months' salary slips",
        "Last 6 months' bank statements",
        "Statement of your current loan",
        "Foreclosure letter from your current lender",
        "Property papers (home and property loans)",
      ],
      selfEmployed: [
        "PAN card",
        "Aadhaar card",
        "ITR with computation (2 years)",
        "Last 12 months' bank statements",
        "Statement of your current loan",
        "Foreclosure letter from your current lender",
        "Property papers (home and property loans)",
      ],
      note: "A new lender will want to see a clean record of EMIs on the loan you're moving. Missed payments make a switch harder.",
    },
    faq: [
      {
        question: "When is a balance transfer worth it?",
        answer:
          "When what you save over the remaining years is clearly more than the cost of switching: processing fees, legal and valuation charges, and any foreclosure fee. We do this sum with you before anything is filed.",
      },
      {
        question: "What is a top-up loan?",
        answer:
          "Extra money the new lender adds on top of the balance it takes over. It's repaid with the same EMI schedule and can work out cheaper than a separate personal loan.",
      },
      {
        question: "Will my current bank try to stop me?",
        answer:
          "It can't stop you, but it may offer you a lower rate to stay. If it does, that might be the simplest win of all. We'll help you compare both options honestly.",
      },
      {
        question: "What happens to my property papers?",
        answer:
          "When the old loan is closed, your current lender hands the original papers over to the new one. We follow up on this handover so nothing is left hanging.",
      },
    ],
    emi: { preset: null, amount: 2_000_000, rate: 9, years: 15 },
    related: ["home-loan", "loan-against-property", "personal-loan"],
  },
};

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
    primaryCta: { label: "Get a free call back", href: "/#enquire" },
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
      "Home, property, business, personal, car, vehicle refinance and balance transfer loans. Compare banks and NBFCs with one advisor in Assam and the Northeast.",
  },
  hero: {
    label: "ALL LOANS",
    headline: { before: "Find the right loan for your", accent: "next step." },
    sub: "Seven kinds of loans, many banks, one advisor who does the running around for you.",
    primaryCta: { label: "Get a free call back", href: "/#enquire" },
    secondaryCta: { label: "Talk on WhatsApp" },
  },
  grid: { title: "All loans" },
  guide: {
    label: "QUICK GUIDE",
    title: { before: "Not sure? Start with", accent: "what you need." },
    rows: [
      { need: "I want to buy, build or extend a house", slug: "home-loan" },
      { need: "I need funds and I own land or a house", slug: "loan-against-property" },
      { need: "I want to grow my shop or business", slug: "business-loan" },
      { need: "I need money for a wedding, treatment or emergency", slug: "personal-loan" },
      { need: "I want to buy a new or used car", slug: "car-loan" },
      { need: "I need funds and I own a car or commercial vehicle", slug: "vehicle-refinance" },
      { need: "I'm paying a loan and want better terms", slug: "balance-transfer" },
    ],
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
        bestFor: "A new or used car",
        security: "Yes, the car",
      },
      "vehicle-refinance": {
        bestFor: "Raising funds on a car or commercial vehicle you own",
        security: "Yes, your vehicle",
      },
      "balance-transfer": {
        bestFor: "Moving a loan you're paying to better terms",
        security: "Same as your current loan",
      },
    } as Record<string, { bestFor: string; security: string }>,
    /** {count} is the number of documents (or a range, e.g. "6–7"). */
    documentsCount: "{count} documents",
    documentsLink: "View list",
    note: "General guide only. Every bank has its own rules, and we'll tell you exactly what applies to you.",
  },
  help: {
    title: "Still deciding? Tell us your situation in one message and we'll suggest the right loan.",
    primaryCta: { label: "Get a free call back", href: "/#enquire" },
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
      "I agree that Northeast Magnate may contact me about my enquiry, and I have read the",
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
