const takaFormatter = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** Formats an amount in BDT using South Asian digit grouping, e.g. ৳ 1,85,900. */
export function formatTaka(amount: number, withSpace = true) {
  return `৳${withSpace ? " " : ""}${takaFormatter.format(Math.round(amount))}`;
}

/** Compact axis label, e.g. 150000 → "150K", 2500 → "2.5K". */
export function formatCompact(amount: number) {
  if (amount === 0) return "0";
  if (amount >= 1000) {
    const k = amount / 1000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}K`;
  }
  return String(amount);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const pad = (n: number) => n.toString().padStart(2, "0");

/** Builds a timezone-free local ISO string so server and browser parse it identically. */
export function toLocalIso(day: Date, minutesFromMidnight: number) {
  const h = Math.floor(minutesFromMidnight / 60);
  const m = minutesFromMidnight % 60;
  return `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}T${pad(h)}:${pad(m)}:00`;
}

export function formatTime(date: Date) {
  const h = date.getHours();
  return `${h % 12 || 12}:${pad(date.getMinutes())} ${h < 12 ? "AM" : "PM"}`;
}

/** "8 AM" */
export function formatHour(hour: number) {
  return `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`;
}

/** "30 Nov" */
export function formatDayMonth(date: Date) {
  return `${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

/** "Nov 30, 10:24 AM" */
export function formatDateTime(iso: string) {
  const d = new Date(iso);
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${formatTime(d)}`;
}

/** "15 Mar 2026" */
export function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/** "Today, 10:24 AM" / "Yesterday, 4:42 PM" / falls back to full date-time. */
export function formatRelative(iso: string, nowIso: string) {
  const d = new Date(iso);
  const now = new Date(nowIso);
  const dayMs = 24 * 60 * 60 * 1000;
  const startOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diffDays = Math.round((startOf(now) - startOf(d)) / dayMs);
  if (diffDays === 0) return `Today, ${formatTime(d)}`;
  if (diffDays === 1) return `Yesterday, ${formatTime(d)}`;
  return formatDateTime(iso);
}
