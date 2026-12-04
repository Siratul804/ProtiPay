"use client";

import { useI18n } from "@/components/i18n/LanguageProvider";
import type { Lang } from "@/lib/format";
import { cn } from "@/lib/utils";

const OPTIONS: { value: Lang; short: string; full: string }[] = [
  { value: "en", short: "EN", full: "English" },
  { value: "bn", short: "বাং", full: "বাংলা" },
];

/**
 * Two-option segmented switch (EN | বাং) with a sliding highlight.
 */
export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="radiogroup"
      aria-label={t("lang.label")}
      className={cn(
        "relative grid h-10 shrink-0 grid-cols-[repeat(2,minmax(2.25rem,auto))] sm:grid-cols-[repeat(2,minmax(2.75rem,auto))] rounded-full bg-white p-1 shadow-[0_4px_14px_rgba(23,43,77,0.06)]",
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-royal shadow-md shadow-royal/25 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          lang === "bn" && "translate-x-full"
        )}
      />
      {OPTIONS.map((o) => {
        const active = lang === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={o.full}
            lang={o.value}
            onClick={() => setLang(o.value)}
            className={cn(
              "relative z-10 grid min-w-9 place-items-center rounded-full px-1.5 text-sm font-bold sm:min-w-11 sm:px-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-1",
              active ? "text-white" : "text-deep-cobalt/70 hover:text-deep-cobalt"
            )}
          >
            {o.short}
          </button>
        );
      })}
    </div>
  );
}
