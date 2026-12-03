"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { EmptyState, IconTile, PAYMENT_TYPE_ICONS, Panel, PanelTitle } from "@/components/dashboard/primitives";
import { MOCK_NOW, PAYMENT_TYPE_LABELS, type Transaction } from "@/lib/constants/dashboard";
import { formatRelative, formatTaka } from "@/lib/format";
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

  return (
    <Panel className={className}>
      <div className="flex items-center justify-between">
        <PanelTitle>{title}</PanelTitle>
        <Link
          href="/payments#history"
          className="group -mr-3 inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-semibold text-royal hover:bg-royal/8"
        >
          See All <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {transactions.length === 0 ? (
        <div className="mt-4">
          <EmptyState title="No transactions yet" />
        </div>
      ) : (
        <ul className="mt-3 divide-y divide-border">
          {transactions.map((t) => {
            const out = t.direction === "out";
            const when = formatRelative(t.timestamp, MOCK_NOW);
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
                      <p className="font-semibold text-deep-cobalt">{PAYMENT_TYPE_LABELS[t.type]}</p>
                      <p className="text-sm text-muted-foreground">{when}</p>
                    </div>
                  ) : (
                    <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-4">
                      <p className="font-semibold text-deep-cobalt sm:w-32">{PAYMENT_TYPE_LABELS[t.type]}</p>
                      <p className="text-sm text-muted-foreground">{when}</p>
                    </div>
                  )}
                  <span className={cn("text-lg font-bold tabular-nums", out ? "text-tangerine-ink" : "text-success")}>
                    {out ? "−" : "+"}
                    {formatTaka(t.amount, false)}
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
