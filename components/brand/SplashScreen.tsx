"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { useI18n } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

/** Timings (ms) — keep in sync with the `.splash*` keyframes in app/globals.css. */
const EXIT_AT = 1650;
const EXIT_DURATION = 500;
const REDUCED_EXIT_AT = 700;

/**
 * Branded loading screen shown when the dashboard first loads.
 * The "P" mark springs in, slides left as the wordmark wipes in, a progress bar fills,
 * then the whole screen fades away to reveal the app.
 *
 * It is server-rendered so it covers the page from the very first paint, and a CSS
 * failsafe hides it after a few seconds even if JavaScript never runs.
 */
export function SplashScreen() {
  const [phase, setPhase] = useState<"show" | "exit" | "done">("show");
  const { t } = useI18n();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exitAt = reduced ? REDUCED_EXIT_AT : EXIT_AT;
    const t1 = setTimeout(() => setPhase("exit"), exitAt);
    const t2 = setTimeout(() => setPhase("done"), exitAt + EXIT_DURATION);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={t("splash.label")}
      className={cn("splash", phase === "exit" && "splash--exit")}
    >
      <div className="splash__glow" aria-hidden />

      <div className="splash__content">
        <div className="splash__logo" aria-hidden>
          <div className="splash__mark">
            <span className="splash__ring" />
            <Image src="/brand/logo-mark.png" alt="" width={275} height={305} priority className="splash__mark-img" />
          </div>
          <Image
            src="/brand/logo-wordmark.png"
            alt=""
            width={1032}
            height={275}
            priority
            className="splash__wordmark"
          />
        </div>

        <p className="splash__tagline">{t("splash.tagline")}</p>

        <div className="splash__progress" aria-hidden>
          <span className="splash__progress-fill" />
        </div>
      </div>

      <span className="sr-only">{t("splash.loading")}</span>
    </div>
  );
}
