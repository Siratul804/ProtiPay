"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";

import { MOCK_NOW } from "@/lib/constants/dashboard";
import {
  formatCompact,
  formatDate,
  formatDateTime,
  formatDayMonth,
  formatHour,
  formatNumber,
  formatRelative,
  formatTaka,
  formatTime,
  type Lang,
} from "@/lib/format";
import { bn, en, noteKey, type MessageKey } from "@/lib/i18n/messages";

const STORAGE_KEY = "protipay-lang";

/* ---------- tiny external store so every tab and component stays in sync ---------- */

const listeners = new Set<() => void>();

function readLang(): Lang {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "bn" ? "bn" : "en";
  } catch {
    return "en";
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function writeLang(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* private mode — the switch still works for this page view */
  }
  listeners.forEach((l) => l());
}

/* ---------- translation ---------- */

export type TranslateParams = Record<string, string | number>;

/** Looks up a message and fills `{name}` placeholders. Numbers use the language's digits. */
export function translate(lang: Lang, key: MessageKey, params?: TranslateParams) {
  const table = lang === "bn" ? bn : en;
  const text: string = table[key] ?? en[key] ?? key;
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) => {
    const v = params[name];
    if (v === undefined) return match;
    return typeof v === "number" ? formatNumber(v, lang) : v;
  });
}

const hasKey = (key: string): key is MessageKey => key in en;

function makeI18n(lang: Lang, setLang: (l: Lang) => void) {
  const t = (key: MessageKey, params?: TranslateParams) => translate(lang, key, params);
  return {
    lang,
    setLang,
    t,
    /** Transaction note: system notes are translated, user-typed notes are shown as typed. */
    note: (txn: { note?: string }) => {
      const k = noteKey(txn.note);
      return k ? t(k) : txn.note;
    },
    /** Business type / settlement method stored in English, shown in the current language. */
    bizType: (value: string) => (hasKey(`biz.${value}`) ? t(`biz.${value}` as MessageKey) : value),
    settle: (value: string) => (hasKey(`settle.${value}`) ? t(`settle.${value}` as MessageKey) : value),
    fmt: {
      num: (n: number) => formatNumber(n, lang),
      taka: (n: number, withSpace = true) => formatTaka(n, withSpace, lang),
      compact: (n: number) => formatCompact(n, lang),
      time: (d: Date) => formatTime(d, lang),
      hour: (h: number) => formatHour(h, lang),
      dayMonth: (d: Date) => formatDayMonth(d, lang),
      dateTime: (iso: string) => formatDateTime(iso, lang),
      date: (iso: string) => formatDate(iso, lang),
      relative: (iso: string) => formatRelative(iso, MOCK_NOW, lang),
    },
  };
}

export type I18n = ReturnType<typeof makeI18n>;

const I18nContext = createContext<I18n | null>(null);

/**
 * Provides the current language (English or Bangla) to the dashboard.
 * The choice is saved in localStorage; the server always renders English and the
 * browser switches right after hydration (hidden behind the splash screen).
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => "en" as Lang);
  const value = useMemo(() => makeI18n(lang, writeLang), [lang]);

  // Keep <html lang> correct for screen readers and fonts; restore English when leaving the dashboard.
  useEffect(() => {
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = "en";
    };
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Translation function `t`, locale-aware formatters `fmt`, and the language switch. */
export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <LanguageProvider>");
  return ctx;
}
