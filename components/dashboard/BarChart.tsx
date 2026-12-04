"use client";

import { useI18n } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export interface BarDatum {
  label: string;
  /** One value for a simple bar, two for a stacked bar (bottom first). */
  values: number[];
}

/** Rounds an axis maximum up to a friendly number (1, 2, 2.5, 5 × 10ⁿ per step). */
function niceTicks(max: number, count = 4) {
  if (max <= 0) return [0, 250, 500, 750, 1000];
  const raw = max / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? 10 * mag;
  return Array.from({ length: count + 1 }, (_, i) => i * step);
}

/**
 * Lightweight CSS bar chart with an auto-scaling axis and animated bar heights.
 * - simple: blue bars with the final bar highlighted in tangerine
 * - stacked: dark-blue bottom segment + light-blue top segment (series can be hidden)
 * Hover or keyboard-focus a bar to see its value.
 */
export function BarChart({
  data,
  variant = "simple",
  labelEvery = 1,
  hidden = [],
  className,
}: {
  data: BarDatum[];
  variant?: "simple" | "stacked";
  /** Show every Nth x-axis label (always shows the last). */
  labelEvery?: number;
  /** Indexes of stacked series to hide. */
  hidden?: number[];
  className?: string;
}) {
  const { t, fmt } = useI18n();
  const visible = (vals: number[]) => vals.map((v, j) => (hidden.includes(j) ? 0 : v));
  const max = Math.max(0, ...data.map((d) => visible(d.values).reduce((a, b) => a + b, 0)));
  const ticks = niceTicks(max);
  const top = ticks[ticks.length - 1];

  return (
    <div className={cn("flex h-52 gap-3", className)}>
      {/* y-axis */}
      <div className="flex min-w-9 flex-col-reverse whitespace-nowrap justify-between pb-6 text-right text-xs text-muted-foreground">
        {ticks.map((tick) => (
          <span key={tick} className="-translate-y-1/2 leading-none first:translate-y-1/2">
            {fmt.compact(tick)}
          </span>
        ))}
      </div>

      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* gridlines */}
        <div aria-hidden className="absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between">
          {ticks.map((tick) => (
            <span key={tick} className="border-t border-border/70" />
          ))}
        </div>

        <ul className="relative flex flex-1 items-end gap-1 sm:gap-1.5" role="list">
          {data.map((d, i) => {
            const vals = visible(d.values);
            const total = vals.reduce((a, b) => a + b, 0);
            const isLast = i === data.length - 1;
            const nearRight = i > data.length * 0.75;
            const nearLeft = i < data.length * 0.25;
            return (
              <li
                key={d.label}
                tabIndex={0}
                className="group relative flex h-full min-w-0 flex-1 cursor-default flex-col justify-end rounded-t-md outline-none focus-visible:ring-2 focus-visible:ring-royal"
                aria-label={`${d.label}: ${fmt.taka(total)}`}
              >
                <span
                  className={cn(
                    "pointer-events-none absolute z-10 hidden -translate-y-full whitespace-nowrap rounded-lg bg-deep-cobalt px-2.5 py-1.5 text-xs font-semibold text-white shadow-lg group-hover:block group-focus:block",
                    nearRight ? "right-0" : nearLeft ? "left-0" : "left-1/2 -translate-x-1/2"
                  )}
                  style={{ bottom: `calc(${top ? (total / top) * 100 : 0}% + 6px)` }}
                >
                  {d.label}
                  <span className="ml-2 text-white/80">{fmt.taka(total)}</span>
                  {variant === "stacked" && !hidden.length && (
                    <span className="block text-[11px] font-medium text-white/70">
                      {t("chart.qr")} {fmt.taka(d.values[0])} · {t("chart.cash")} {fmt.taka(d.values[1] ?? 0)}
                    </span>
                  )}
                </span>
                <div
                  className="flex w-full flex-col-reverse overflow-hidden rounded-t-md transition-[height,opacity] duration-500 ease-out group-hover:opacity-80 group-focus:opacity-80"
                  style={{ height: `${top ? (total / top) * 100 : 0}%` }}
                >
                  {variant === "simple" ? (
                    <span className={cn("h-full", isLast ? "bg-[#ff7a2f]" : "bg-[#7ea6f5]")} />
                  ) : (
                    vals.map((v, j) => (
                      <span
                        key={j}
                        className={cn("transition-[height] duration-500 ease-out", j === 0 ? "bg-royal/90" : "bg-[#bcd2fb]")}
                        style={{ height: total ? `${(v / total) * 100}%` : 0 }}
                      />
                    ))
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        {/* x-axis */}
        <div aria-hidden className="flex h-6 items-end gap-1 text-xs text-muted-foreground sm:gap-1.5">
          {data.map((d, i) => {
            const isLast = i === data.length - 1;
            // Skip a regular label that would sit too close to the always-shown last label.
            const tooCloseToLast = data.length - 1 - i < Math.ceil(labelEvery / 2);
            const show = isLast || (i % labelEvery === 0 && !tooCloseToLast);
            return (
              <span key={d.label} className="relative h-4 min-w-0 flex-1">
                {show && (
                  <span
                    className={cn(
                      "absolute top-0 whitespace-nowrap",
                      isLast && data.length > 7 ? "right-0" : "left-1/2 -translate-x-1/2"
                    )}
                  >
                    {d.label}
                  </span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
