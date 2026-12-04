"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { EmptyState, IconTile, PAYMENT_TYPE_ICONS, Panel, PanelTitle } from "@/components/dashboard/primitives";
import { useI18n } from "@/components/i18n/LanguageProvider";
import type { Transaction } from "@/lib/constants/dashboard";
import { cn } from "@/lib/utils";

/**
 * Compact list of the latest transactions with a "See All" link. Rows open the details sheet.
 * `layout="stacked"` puts the time under the label (Home); "inline" puts it in its own column (Insights).
 */
export function RecentPayments({
  title,
  transactions,
  layout = "stacked",
  className,
}: {
  title: string;
  transactions: Transaction[];
  layout?: "stacked" | "inline";
  className?: string;
}) {
  const { openTransaction } = useDashboard();
  const { t: tr, fmt } = useI18n();

  return (
    <Panel className={className}>
      <div className="flex items-center justify-between">
        <PanelTitle>{title}</PanelTitle>
        <Link
          href="/payments#history"
          className="group -mr-3 inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-semibold text-royal hover:bg-royal/8"
        >
          {tr("common.seeAll")} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {transactions.length === 0 ? (
        <div className="mt-4">
          <EmptyState title={tr("recent.empty")} />
        </div>
      ) : (
        <ul className="mt-3 divide-y divide-border">
          {transactions.map((t) => {
            const out = t.direction === "out";
            const when = fmt.relative(t.timestamp);
            return (
              <li key={t.id} className="animate-fade-in">
                <button
                  type="button"
                  onClick={() => openTransaction(t)}
                  className="-mx-2 flex w-[calc(100%+1rem)] items-center gap-4 rounded-xl px-2 py-3 text-left transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                >
                  <IconTile icon={PAYMENT_TYPE_ICONS[t.type]} size="sm" tone={out ? "orange" : "blue"} />
                  {layout === "stacked" ? (
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-deep-cobalt">{tr(`ptype.${t.type}`)}</p>
                      <p className="text-sm text-muted-foreground">{when}</p>
                    </div>
                  ) : (
                    <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-4">
                      <p className="font-semibold text-deep-cobalt sm:w-36">{tr(`ptype.${t.type}`)}</p>
                      <p className="text-sm text-muted-foreground">{when}</p>
                    </div>
                  )}
                  <span className={cn("text-lg font-bold tabular-nums", out ? "text-tangerine-ink" : "text-success")}>
                    {out ? "−" : "+"}
                    {fmt.taka(t.amount, false)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
