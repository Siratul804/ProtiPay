/**
 * Types and seed data for the merchant dashboard.
 * Everything here is mock data for the frontend demo — swap for API data later.
 */

export type PaymentType = "qr" | "cash" | "supplier";
export type PaymentStatus = "received" | "pending";

export interface Transaction {
  id: string;
  type: PaymentType;
  /** Local ISO timestamp without timezone, e.g. 2026-11-30T10:24:00 */
  timestamp: string;
  amount: number;
  direction: "in" | "out";
  status: PaymentStatus;
  note?: string;
}

export interface Merchant {
  storeName: string;
  merchantId: string;
  ownerName: string;
  email: string;
  phone: string;
  nid: string;
  businessType: string;
  address: string;
  joinedAt: string;
  businessHours: string;
  settlementMethod: "bKash" | "Nagad" | "Bank Account";
  settlementAccount: string;
  /** Data URL of an uploaded store photo */
  avatar?: string;
}

export type NotificationKind = "payment" | "settlement" | "offer" | "report" | "security";

/** Which message to show; text lives in lib/i18n/messages.ts as `notif.<key>.title|body`. */
export type NotificationKey =
  | "settled"
  | "loanEligible"
  | "weeklyReport"
  | "paymentReceived"
  | "loanSubmitted"
  | "pinChanged"
  | "ticket";

/**
 * Notifications store a message key plus raw values (not rendered text), so they show
 * in whichever language is active. `amount` is formatted as Taka; `topic` is a help-topic key.
 */
export interface AppNotification {
  id: string;
  kind: NotificationKind;
  key: NotificationKey;
  params?: Record<string, string | number>;
  timestamp: string;
  read: boolean;
}

export interface Device {
  id: string;
  name: string;
  location: string;
  /** 0 = active now */
  lastSeenHours: number;
  current?: boolean;
}

export interface SecuritySettings {
  twoStep: boolean;
  loginAlerts: boolean;
  paymentSounds: boolean;
  devices: Device[];
}

/** The demo's "now". All periods (Today / This Week / This Month) are relative to this. */
export const MOCK_NOW = "2026-11-30T18:00:00";

export const MERCHANT: Merchant = {
  storeName: "Mudir Store",
  merchantId: "PTP123456",
  ownerName: "Mudir Hossain",
  email: "mudirhossain@email.com",
  phone: "+880 1712 345678",
  nid: "1234 5678 9012",
  businessType: "Retail Shop",
  address: "Mirpur 10, Dhaka-1216",
  joinedAt: "2026-03-15",
  businessHours: "8:00 AM – 10:00 PM",
  settlementMethod: "bKash",
  settlementAccount: "01712-345678",
};

export const BUSINESS_TYPES = [
  "Retail Shop",
  "Grocery",
  "Pharmacy",
  "Restaurant / Café",
  "Clothing",
  "Electronics",
  "Services",
  "Other",
];

export const PAYMENT_TYPE_LABELS: Record<PaymentType, string> = {
  qr: "QR Payment",
  cash: "Cash Sale",
  supplier: "Supplier Payment",
};

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  { id: "n2", kind: "settlement", key: "settled", timestamp: "2026-11-30T09:00:00", read: false },
  { id: "n3", kind: "offer", key: "loanEligible", timestamp: "2026-11-29T12:00:00", read: false },
  { id: "n4", kind: "report", key: "weeklyReport", timestamp: "2026-11-24T08:00:00", read: true },
];

export const INITIAL_SECURITY: SecuritySettings = {
  twoStep: true,
  loginAlerts: true,
  paymentSounds: true,
  devices: [
    { id: "d1", name: "Chrome on Windows", location: "Dhaka, BD", lastSeenHours: 0, current: true },
    { id: "d2", name: "ProtiPay app · Android", location: "Dhaka, BD", lastSeenHours: 2 },
    { id: "d3", name: "Safari on iPhone", location: "Gazipur, BD", lastSeenHours: 120 },
  ],
};

export const DASHBOARD_NAV = [
  { href: "/dashboard", label: "Home", icon: "home" },
  { href: "/payments", label: "Payments", icon: "payments" },
  { href: "/insights", label: "Insights", icon: "insights" },
  { href: "/profile", label: "Profile", icon: "profile" },
] as const;

export const PROFILE_TABS = ["profile", "store", "financial-passport", "security", "help"] as const;
export type ProfileTab = (typeof PROFILE_TABS)[number];
