export interface NavLinkItem {
  label: string;
  href: string;
  isActive?: boolean;
}

export interface StoreDownloadItem {
  id: "google-play" | "app-store";
  eyebrow: string;
  storeName: string;
  href: string;
  ariaLabel: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: "qr" | "chart" | "profile" | "bank";
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface MerchantBenefit {
  title: string;
  description: string;
}

export interface MerchantLedgerPreviewItem {
  title: string;
  timestamp: string;
  amount: string;
  type: "inflow" | "outflow";
}

export interface FinancialPassportField {
  label: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_ASSETS = {
  logo: {
    src: "/logo.png",
    alt: "ProtiPay logo",
    width: 2172,
    height: 724,
  },
  hero: {
    src: "/hero.png",
    alt: "ProtiPay mobile app showing daily balance, monthly sales chart, and transactions",
    width: 1774,
    height: 887,
  },
  finance: {
    src: "/Finance.png",
    alt: "Bangladeshi shopkeeper on the left, ProtiPay Financial Passport dashboard on a central laptop, and a banking professional reviewing records on the right",
    width: 1821,
    height: 864,
  },
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "#home", isActive: true },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "For Banks", href: "#for-banks" },
  { label: "For Merchants", href: "#for-merchants" },
];

export const NAV_ACTIONS = {
  login: {
    label: "Login",
    href: "/login",
  },
  getApp: {
    label: "Dashboard",
    href: "/dashboard",
  },
} as const;

export const HERO_CONTENT = {
  eyebrow: "For Shopkeepers, Merchants & Banks",
  headingLineOne: "Turn Daily Sales into",
  headingLineTwo: "Real Opportunities",
  description:
    "Track payments and cash sales for free, build a verified business profile, and get easier access to loans and financial services.",
  trustPoints: [
    "100% Free for small shops",
    "Quick setup",
    "Secure & reliable",
  ],
} as const;

export const STORE_LINKS: StoreDownloadItem[] = [
  {
    id: "google-play",
    eyebrow: "GET IT ON",
    storeName: "Google Play",
    href: "#get-app",
    ariaLabel: "Get ProtiPay on Google Play",
  },
  {
    id: "app-store",
    eyebrow: "Download on the",
    storeName: "App Store",
    href: "#get-app",
    ariaLabel: "Download ProtiPay on the App Store",
  },
];

export const FEATURES_SECTION = {
  heading: "Everything a Shop Needs to Grow",
  subtitle:
    "A simple and powerful app to manage your payments, track sales, and build financial credibility.",
  items: [
    {
      id: "take-payments",
      title: "Take Payments",
      description:
        "Accept QR payments and track cash sales — all in one place.",
      iconName: "qr",
    },
    {
      id: "track-analyze",
      title: "Track & Analyze",
      description:
        "See your daily sales, expenses, and profits instantly.",
      iconName: "chart",
    },
    {
      id: "build-profile",
      title: "Build Business Profile",
      description:
        "Create a verified transaction history for loan and credit services.",
      iconName: "profile",
    },
    {
      id: "financial-access",
      title: "Get Financial Access",
      description:
        "Connect with partner banks and NBFCs for business loans, faster.",
      iconName: "bank",
    },
  ] satisfies FeatureItem[],
} as const;

export const HOW_IT_WORKS_SECTION = {
  eyebrow: "HOW PROTIPAY WORKS",
  heading: "From Daily Sales to Financial Access",
  subtitle:
    "A simple journey that helps shopkeepers build a verified financial history and access business financing.",
  steps: [
    {
      step: "1",
      stageKey: "merchant" as const,
      title: "Record Sales",
      description:
        "Accept QR payments and log cash sales. Keep daily transactions organized.",
    },
    {
      step: "2",
      stageKey: "protipay" as const,
      title: "Build Your Financial Passport",
      description:
        "ProtiPay organizes transactions into a structured, consent-based financial profile.",
    },
    {
      step: "3",
      stageKey: "banks" as const,
      title: "Get Financial Access",
      description:
        "Share your profile with partner banks and NBFIs for financing and financial services.",
    },
  ],
} as const;

export const FINANCIAL_PICTURE_SECTION = {
  heading: "One business. A clearer financial picture.",
  subtitle:
    "From daily transactions to financing — ProtiPay connects shopkeepers and financial institutions on a single, trusted platform.",
  pillars: [
    {
      id: "merchants",
      title: "For Merchants",
      description:
        "Track payments, sales and expenses in one simple app and build a financial history.",
    },
    {
      id: "banks",
      title: "For Banks & NBFIs",
      description:
        "Review consent-shared, verified business records for faster and more accurate financing.",
    },
  ],
} as const;

export const FOR_MERCHANTS_SECTION = {
  eyebrow: "For Merchants",
  heading: "Built for Everyday Shop Management",
  description:
    "Keep every transaction organized without paper notebooks or complicated spreadsheets—designed specifically for retail shopkeepers and growing merchants.",
  benefits: [
    {
      title: "Unified QR & Cash Bookkeeping",
      description:
        "Record both digital QR receipts and everyday cash sales together in one clean timeline.",
    },
    {
      title: "Instant Daily & Monthly Summaries",
      description:
        "View incoming payments, supplier expenses, and net shop earnings at a glance.",
    },
    {
      title: "Clear Expense & Inventory Tracking",
      description:
        "Log inventory purchases and supplier payouts so you always know where your cash goes.",
    },
    {
      title: "Credit-Ready Business History",
      description:
        "Turn consistent daily bookkeeping into an organized profile ready for financial review.",
    },
  ] satisfies MerchantBenefit[],
  previewCard: {
    title: "Daily Shop Summary",
    badge: "Sample View",
    balanceLabel: "Tracked Monthly Sales",
    balanceValue: "৳ 1,82,400",
    entries: [
      {
        title: "QR Payment",
        timestamp: "Today, 10:24 AM",
        amount: "+৳ 1,200",
        type: "inflow",
      },
      {
        title: "Cash Sale",
        timestamp: "Today, 9:10 AM",
        amount: "+৳ 2,500",
        type: "inflow",
      },
      {
        title: "Inventory Purchase",
        timestamp: "Yesterday, 4:10 PM",
        amount: "-৳ 450",
        type: "outflow",
      },
      {
        title: "Supplier Payment",
        timestamp: "Yesterday, 2:35 PM",
        amount: "-৳ 3,000",
        type: "outflow",
      },
    ] satisfies MerchantLedgerPreviewItem[],
  },
} as const;

export const FOR_BANKS_SECTION = {
  eyebrow: "For Banks & Financial Institutions",
  heading: "Evaluate Small Businesses with Verified Merchant Data",
  description:
    "The ProtiPay Financial Passport turns fragmented cash and digital shop activity into a structured, merchant-consented profile for faster credit assessment.",
  highlights: [
    {
      title: "Structured Financial Passport",
      description:
        "Review organized records of daily inflows, outflows, and business continuity instead of informal paper ledgers.",
    },
    {
      title: "Verified Transaction Context",
      description:
        "Understand seasonal patterns, QR vs. cash sales mix, and operating consistency across time.",
    },
    {
      title: "Consent-Based Data Sharing",
      description:
        "Merchants explicitly authorize when and with which bank or NBFC their profile is shared.",
    },
  ] satisfies MerchantBenefit[],
  passportCard: {
    title: "Financial Passport",
    subtitle: "Verified Merchant Profile Summary",
    statusLabel: "Merchant-Authorized",
    fields: [
      {
        label: "Business Profile",
        detail: "Registered shop identity & retail category",
      },
      {
        label: "Cashflow & Sales Consistency",
        detail: "Daily QR payments, cash sales, and expense tracking",
      },
      {
        label: "Verified Ledger Summary",
        detail: "Structured monthly revenue & net margin view",
      },
      {
        label: "Lender Access Control",
        detail: "Shared securely with selected banks & NBFCs",
      },
    ] satisfies FinancialPassportField[],
  },
} as const;

export const FAQ_SECTION = {
  eyebrow: "FAQ",
  heading: "Frequently Asked Questions",
  subtitle:
    "Answers to common questions from shopkeepers, merchants, and financial partners.",
  items: [
    {
      id: "free-for-shops",
      question: "Is ProtiPay free for small shops?",
      answer:
        "Yes. ProtiPay allows small shops and merchants to track QR payments, record cash sales, and manage daily expenses for free.",
    },
    {
      id: "how-to-start",
      question: "How quickly can I set up my shop on ProtiPay?",
      answer:
        "You can download the app from Google Play or the App Store, enter your basic shop details, and start logging sales right away.",
    },
    {
      id: "cash-and-qr",
      question: "Can I track both cash sales and digital QR payments?",
      answer:
        "Yes. ProtiPay is designed to bring both QR payments and daily cash transactions—along with inventory and supplier expenses—into one clear view.",
    },
    {
      id: "financial-passport",
      question: "What is the ProtiPay Financial Passport?",
      answer:
        "Your Financial Passport is a structured business profile built from your recorded transaction history, making it easier for partner banks and NBFCs to review your eligibility for financial services.",
    },
    {
      id: "data-privacy",
      question: "Who has access to my shop's transaction records?",
      answer:
        "Your business records belong to you. Your Financial Passport is only shared with partner banks or financial institutions when you choose to share it.",
    },
    {
      id: "bank-onboarding",
      question: "How can banks and NBFCs work with ProtiPay?",
      answer:
        "Financial institutions looking to connect with verified small merchants can reach out through the contact details listed in the footer below.",
    },
  ] satisfies FaqItem[],
} as const;

export const FOOTER_CONTENT = {
  tagline:
    "Helping shopkeepers and merchants turn everyday sales into verified financial opportunities.",
  navigationHeading: "Navigation",
  navigationLinks: [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "For Merchants", href: "#for-merchants" },
    { label: "For Banks", href: "#for-banks" },
  ],
  supportHeading: "Resources",
  supportLinks: [
    { label: "FAQ", href: "#faq" },
    { label: "Get the App", href: "#get-app" },
    { label: "Merchant Login", href: "#login" },
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Service", href: "#terms" },
  ],
  contactHeading: "Contact",
  contactDetails: [
    { label: "Email", value: "hello@protipay.com" },
    { label: "Phone", value: "+880 1000-000000" },
    { label: "Office", value: "Dhaka, Bangladesh" },
  ],
  copyright: "© 2026 ProtiPay. All rights reserved.",
  note: "For Shopkeepers, Merchants & Financial Institutions.",
} as const;
