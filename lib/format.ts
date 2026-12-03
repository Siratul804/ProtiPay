/**
 * Locale-aware formatters. Every function takes an optional `lang` ("en" by default),
 * so Bangla output uses Bengali digits, Bangla month names and Bangla times of day.
 */
export type Lang = "en" | "bn";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

/** Converts ASCII digits to Bengali digits when the language is Bangla. */
export function localizeDigits(text: string, lang: Lang = "en") {
  return lang === "bn" ? text.replace(/\d/g, (d) => BN_DIGITS[Number(d)]) : text;
}

/** Converts Bengali digits typed by the user to ASCII so validation and math work. */
export function normalizeDigits(text: string) {
  return text.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

const groupFormatter = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** South Asian digit grouping, e.g. 185900 → "1,85,900" / "১,৮৫,৯০০". */
export function formatNumber(n: number, lang: Lang = "en") {
  return localizeDigits(groupFormatter.format(Math.round(n)), lang);
}

/** Formats an amount in BDT, e.g. ৳ 1,85,900 / ৳ ১,৮৫,৯০০. */
export function formatTaka(amount: number, withSpace = true, lang: Lang = "en") {
  return `৳${withSpace ? " " : ""}${formatNumber(amount, lang)}`;
}

/** Compact axis label, e.g. 150000 → "150K" / "১৫০ হা.". */
export function formatCompact(amount: number, lang: Lang = "en") {
  if (amount === 0) return localizeDigits("0", lang);
  if (amount >= 1000) {
    const k = amount / 1000;
    const n = localizeDigits(Number.isInteger(k) ? String(k) : k.toFixed(1), lang);
    return lang === "bn" ? `${n} হা.` : `${n}K`;
  }
  return localizeDigits(String(amount), lang);
}

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_BN_SHORT = ["জানু", "ফেব্রু", "মার্চ", "এপ্রি", "মে", "জুন", "জুলাই", "আগ", "সেপ্টে", "অক্টো", "নভে", "ডিসে"];
const MONTHS_BN = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

const pad = (n: number) => n.toString().padStart(2, "0");

/** Builds a timezone-free local ISO string so server and browser parse it identically. */
export function toLocalIso(day: Date, minutesFromMidnight: number) {
  const h = Math.floor(minutesFromMidnight / 60);
  const m = minutesFromMidnight % 60;
  return `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}T${pad(h)}:${pad(m)}:00`;
}

/** Bangla time-of-day word, the way times are usually written in Bangladesh. */
function bnDayPart(hour: number) {
  if (hour < 4) return "রাত";
  if (hour < 6) return "ভোর";
  if (hour < 12) return "সকাল";
  if (hour < 15) return "দুপুর";
  if (hour < 18) return "বিকাল";
  if (hour < 20) return "সন্ধ্যা";
  return "রাত";
}

/** "10:24 AM" / "সকাল ১০:২৪" */
export function formatTime(date: Date, lang: Lang = "en") {
  const h = date.getHours();
  const h12 = h % 12 || 12;
  if (lang === "bn") return `${bnDayPart(h)} ${localizeDigits(`${h12}:${pad(date.getMinutes())}`, "bn")}`;
  return `${h12}:${pad(date.getMinutes())} ${h < 12 ? "AM" : "PM"}`;
}

/** "8 AM" / "সকাল ৮টা" */
export function formatHour(hour: number, lang: Lang = "en") {
  const h12 = hour % 12 || 12;
  if (lang === "bn") return `${bnDayPart(hour)} ${localizeDigits(String(h12), "bn")}টা`;
  return `${h12} ${hour < 12 ? "AM" : "PM"}`;
}

/** "30 Nov" / "৩০ নভে" */
export function formatDayMonth(date: Date, lang: Lang = "en") {
  const months = lang === "bn" ? MONTHS_BN_SHORT : MONTHS_EN;
  return `${localizeDigits(String(date.getDate()), lang)} ${months[date.getMonth()]}`;
}

/** "Nov 30, 10:24 AM" / "৩০ নভে, সকাল ১০:২৪" */
export function formatDateTime(iso: string, lang: Lang = "en") {
  const d = new Date(iso);
  if (lang === "bn") return `${formatDayMonth(d, "bn")}, ${formatTime(d, "bn")}`;
  return `${MONTHS_EN[d.getMonth()]} ${d.getDate()}, ${formatTime(d)}`;
}

/** "15 Mar 2026" / "১৫ মার্চ ২০২৬" */
export function formatDate(iso: string, lang: Lang = "en") {
  const d = new Date(iso);
  const months = lang === "bn" ? MONTHS_BN : MONTHS_EN;
  return localizeDigits(`${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`, lang);
}

/** "Today, 10:24 AM" / "আজ, সকাল ১০:২৪" — falls back to the full date-time. */
export function formatRelative(iso: string, nowIso: string, lang: Lang = "en") {
  const d = new Date(iso);
  const now = new Date(nowIso);
  const dayMs = 24 * 60 * 60 * 1000;
  const startOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diffDays = Math.round((startOf(now) - startOf(d)) / dayMs);
  const time = formatTime(d, lang);
  if (diffDays === 0) return lang === "bn" ? `আজ, ${time}` : `Today, ${time}`;
  if (diffDays === 1) return lang === "bn" ? `গতকাল, ${time}` : `Yesterday, ${time}`;
  return formatDateTime(iso, lang);
}
