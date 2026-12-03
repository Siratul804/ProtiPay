"use client";

import { useMemo, useState } from "react";
import { ChevronDown, FileDown, Search, X } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { PAYMENT_TYPE_ICONS, Panel, PanelTitle, PeriodSelect, StatusBadge } from "@/components/dashboard/primitives";
import { PAYMENT_TYPE_LABELS, type PaymentType, type Transaction } from "@/lib/constants/dashboard";
import { PERIOD_LABELS, transactionsInPeriod, type Period } from "@/lib/dashboard/analytics";
import { downloadText } from "@/lib/dashboard/browser";
import { transactionsToCsv } from "@/lib/dashboard/export";
import { formatDateTime, formatTaka } from "@/lib/format";
import { cn } from "@/lib/utils";

type TypeFilter = "all" | PaymentType;
const PAGE_SIZE = 8;

const TYPE_OPTIONS: { value: TypeFilter; label: string }[] = [
  { value: "all", label: "All Payments" },
  { value: "qr", label: "QR Payments" },
  { value: "cash", label: "Cash Sales" },
  { value: "supplier", label: "Expenses" },
];

/**
 * Filterable, searchable, exportable transaction table for the Payments screen.
 * Rows open the transaction details sheet.
 */
export function TransactionHistory({
  transactions,
  period,
  onPeriodChange,
}: {
  transactions: Transaction[];
  period: Period;
  onPeriodChange: (p: Period) => void;
}) {
  const { openTransaction, toast } = useDashboard();
  const [type, setType] = useState<TypeFilter>("all");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const digits = q.replace(/\D/g, "");
    return transactionsInPeriod(transactions, period).filter((t) => {
      if (type !== "all" && t.type !== type) return false;
      if (!q) return true;
      return (
        t.id.toLowerCase().includes(q) ||
        PAYMENT_TYPE_LABELS[t.type].toLowerCase().includes(q) ||
        (t.note?.toLowerCase().includes(q) ?? false) ||
        (digits !== "" && String(t.amount).includes(digits))
      );
    });
  }, [transactions, period, type, query]);

  const shown = rows.slice(0, visible);

  const exportCsv = () => {
    downloadText(transactionsToCsv(rows), `protipay-transactions-${period}.csv`, "text/csv");
    toast(`Exported ${rows.length} transactions`);
  };

  return (
    <Panel id="history" className="min-w-0 scroll-mt-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <PanelTitle className="text-xl sm:text-2xl">Transaction History</PanelTitle>
          <button
            type="button"
            onClick={exportCsv}
            disabled={rows.length === 0}
            className="-mr-2 inline-flex h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-royal transition-colors hover:bg-royal/8 disabled:opacity-40"
          >
            <FileDown className="size-4" /> Export
          </button>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <PeriodSelect
            value={period}
            onChange={(p) => {
              onPeriodChange(p);
              setVisible(PAGE_SIZE);
            }}
          />
          <div className="relative">
            <select
              aria-label="Payment type"
              className="h-10 cursor-pointer appearance-none rounded-xl border border-border bg-white pl-3.5 pr-9 text-sm font-medium text-deep-cobalt transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              value={type}
              onChange={(e) => {
                setType(e.target.value as TypeFilter);
                setVisible(PAGE_SIZE);
              }}
            >
              {TYPE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2" />
          </div>
          <label className="relative min-w-48 flex-1 sm:max-w-64">
            <span className="sr-only">Search transactions</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(PAGE_SIZE);
              }}
              placeholder="Search by ID, amount..."
              className="h-10 w-full rounded-xl border border-border bg-white pl-9 pr-9 text-sm text-deep-cobalt placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-0 top-0 grid size-10 place-items-center rounded-xl text-muted-foreground hover:bg-canvas hover:text-deep-cobalt"
              >
                <X className="size-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      <div className="-mx-2 mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="bg-canvas text-sm text-deep-cobalt">
              <th className="rounded-l-xl px-4 py-3 font-medium">Date &amp; Time</th>
              <th className="px-4 py-3 font-medium">Payment Type</th>
              <th className="px-4 py-3 font-medium">Reference ID</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="rounded-r-xl px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {shown.map((t) => {
              const Icon = PAYMENT_TYPE_ICONS[t.type];
              const out = t.direction === "out";
              return (
                <tr
                  key={t.id}
                  tabIndex={0}
                  onClick={() => openTransaction(t)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openTransaction(t);
                    }
                  }}
                  className="cursor-pointer text-[15px] text-deep-cobalt transition-colors animate-fade-in hover:bg-canvas/70 focus-visible:bg-canvas focus-visible:outline-none"
                >
                  <td className="whitespace-nowrap px-4 py-3.5">{formatDateTime(t.timestamp)}</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-3 whitespace-nowrap">
                      <Icon className={cn("size-5", out ? "text-tangerine-ink" : "text-royal")} strokeWidth={1.75} />
                      {PAYMENT_TYPE_LABELS[t.type]}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 tabular-nums">{t.id}</td>
                  <td className={cn("whitespace-nowrap px-4 py-3.5 font-bold tabular-nums", out && "text-tangerine-ink")}>
                    {out ? "−" : ""}
                    {formatTaka(t.amount, false)}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={t.status} />
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center">
                  <p className="font-semibold text-deep-cobalt">No transactions found</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Try another period or clear your search.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {rows.length > 0 && (
        <div className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {shown.length} of {rows.length} · {PERIOD_LABELS[period]}
          </p>
          {visible < rows.length && (
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="rounded-xl bg-canvas px-4 py-2 text-sm font-semibold text-deep-cobalt transition-colors hover:bg-royal/10"
            >
              Show more
            </button>
          )}
        </div>
      )}
    </Panel>
  );
}
