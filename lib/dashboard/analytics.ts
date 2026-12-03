import { MOCK_NOW, type Transaction } from "@/lib/constants/dashboard";
import { formatDayMonth, formatHour } from "@/lib/format";

export type Period = "today" | "week" | "month";

export const PERIOD_OPTIONS: { value: Period; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
];

export const PERIOD_LABELS: Record<Period, string> = {
  today: "Today",
  week: "This Week",
  month: "This Month",
};

export const COMPARE_LABELS: Record<Period, string> = {
  today: "vs. yesterday",
  week: "vs. last week",
  month: "vs. last month",
};

export const SUMMARY_TITLES: Record<Period, string> = {
  today: "Today's Summary",
  week: "Weekly Summary",
  month: "Monthly Summary",
};

interface Range {
  start: Date;
  end: Date;
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const endOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** Current and previous date ranges for a period, relative to the demo's "now". */
export function periodRanges(period: Period, nowIso = MOCK_NOW): { current: Range; previous: Range } {
  const now = new Date(nowIso);
  const today = startOfDay(now);
  if (period === "today") {
    const y = addDays(today, -1);
    return { current: { start: today, end: endOfDay(now) }, previous: { start: y, end: endOfDay(y) } };
  }
  if (period === "week") {
    const start = addDays(today, -6);
    return {
      current: { start, end: endOfDay(now) },
      previous: { start: addDays(start, -7), end: endOfDay(addDays(start, -1)) },
    };
  }
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const prevStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  // Compare month-to-date against the same number of days last month.
  const prevEnd = endOfDay(new Date(now.getFullYear(), now.getMonth() - 1, now.getDate()));
  return { current: { start, end: endOfDay(now) }, previous: { start: prevStart, end: prevEnd } };
}

export function inRange(t: Transaction, r: Range) {
  const ts = new Date(t.timestamp).getTime();
  return ts >= r.start.getTime() && ts <= r.end.getTime();
}

export function transactionsInPeriod(transactions: Transaction[], period: Period) {
  const { current } = periodRanges(period);
  return transactions.filter((t) => inRange(t, current));
}

export function pctChange(current: number, previous: number) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}

interface Totals {
  sales: number;
  qr: number;
  cash: number;
  received: number;
  pending: number;
  expenses: number;
  count: number;
}

function totals(list: Transaction[]): Totals {
  const t: Totals = { sales: 0, qr: 0, cash: 0, received: 0, pending: 0, expenses: 0, count: 0 };
  for (const x of list) {
    if (x.direction === "out") {
      t.expenses += x.amount;
      continue;
    }
    t.count++;
    t.sales += x.amount;
    if (x.type === "qr") t.qr += x.amount;
    if (x.type === "cash") t.cash += x.amount;
    if (x.status === "received") t.received += x.amount;
    else t.pending += x.amount;
  }
  return t;
}

export type Summary = Totals & { change: Record<"sales" | "qr" | "cash" | "received", number> };

export function summarize(transactions: Transaction[], period: Period): Summary {
  const { current, previous } = periodRanges(period);
  const cur = totals(transactions.filter((t) => inRange(t, current)));
  const prev = totals(transactions.filter((t) => inRange(t, previous)));
  return {
    ...cur,
    change: {
      sales: pctChange(cur.sales, prev.sales),
      qr: pctChange(cur.qr, prev.qr),
      cash: pctChange(cur.cash, prev.cash),
      received: pctChange(cur.received, prev.received),
    },
  };
}

export interface SeriesPoint {
  label: string;
  qr: number;
  cash: number;
}

/** Hourly buckets for Today, daily buckets for This Week / This Month (incoming sales only). */
export function salesSeries(transactions: Transaction[], period: Period): SeriesPoint[] {
  const { current } = periodRanges(period);
  const incoming = transactions.filter((t) => t.direction === "in" && inRange(t, current));

  if (period === "today") {
    // 8 AM – 9 PM by default, stretched to include any earlier/later sale.
    const txnHours = incoming.map((t) => new Date(t.timestamp).getHours());
    const first = Math.min(8, ...txnHours);
    const last = Math.max(21, ...txnHours);
    const hours = Array.from({ length: last - first + 1 }, (_, i) => first + i);
    return hours.map((h) => {
      const inHour = incoming.filter((t) => new Date(t.timestamp).getHours() === h);
      return {
        label: formatHour(h),
        qr: inHour.filter((t) => t.type === "qr").reduce((s, t) => s + t.amount, 0),
        cash: inHour.filter((t) => t.type === "cash").reduce((s, t) => s + t.amount, 0),
      };
    });
  }

  const points: SeriesPoint[] = [];
  for (let d = new Date(current.start); d <= current.end; d = addDays(d, 1)) {
    const key = d.toDateString();
    const onDay = incoming.filter((t) => new Date(t.timestamp).toDateString() === key);
    points.push({
      label: formatDayMonth(d),
      qr: onDay.filter((t) => t.type === "qr").reduce((s, t) => s + t.amount, 0),
      cash: onDay.filter((t) => t.type === "cash").reduce((s, t) => s + t.amount, 0),
    });
  }
  return points;
}

/** How many x-axis labels to skip so they don't collide. */
export function labelStep(period: Period) {
  return period === "month" ? 5 : period === "today" ? 3 : 1;
}

/** Simple loan eligibility: 1.5× the last 30 days of sales, rounded down to ৳10,000. */
export function loanLimit(transactions: Transaction[]) {
  const monthSales = summarize(transactions, "month").sales;
  return Math.max(50000, Math.floor((monthSales * 1.5) / 10000) * 10000);
}
