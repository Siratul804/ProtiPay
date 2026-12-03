"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BarChart3, FileText, Layers, LayoutGrid, ScanLine, Smartphone, Store, type LucideIcon } from "lucide-react";

import { StoreBadgeButton } from "@/components/common/StoreBadgeButton";
import { BarChart } from "@/components/dashboard/BarChart";
import { useDashboard, type DialogName } from "@/components/dashboard/DashboardProvider";
import { HeroBanner } from "@/components/dashboard/HeroBanner";
import { Storefront } from "@/components/dashboard/illustrations";
import { AnimatedTaka, Panel, PanelTitle, PeriodSelect, TrendBadge } from "@/components/dashboard/primitives";
import { RecentPayments } from "@/components/dashboard/RecentPayments";
import { COMPARE_LABELS, labelStep, salesSeries, summarize, type Period } from "@/lib/dashboard/analytics";
import { STORE_LINKS } from "@/lib/constants/landing";
import { cn } from "@/lib/utils";

type QuickAction = { label: string; icon: LucideIcon; highlight?: boolean } & (
  | { href: string; dialog?: never }
  | { dialog: Exclude<DialogName, null>; href?: never }
);

const QUICK_ACTIONS: QuickAction[] = [
  { label: "Accept Payment", icon: ScanLine, dialog: "accept", highlight: true },
  { label: "Record Sale", icon: Store, dialog: "record" },
  { label: "Ledger", icon: FileText, href: "/payments#history" },
  { label: "Reports", icon: BarChart3, href: "/insights" },
  { label: "Loan & Credit", icon: Layers, dialog: "loan" },
  { label: "More", icon: LayoutGrid, dialog: "more" },
];

const tileClass = (highlight?: boolean) =>
  cn(
    "flex flex-col items-center justify-center gap-2 rounded-2xl px-2 py-5 text-center text-sm font-semibold shadow-[0_6px_20px_rgba(23,43,77,0.05)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(23,43,77,0.09)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal",
    highlight ? "bg-royal/10 text-royal hover:bg-royal/15" : "bg-white text-deep-cobalt"
  );

export function HomeView() {
  const { transactions, openDialog } = useDashboard();
  const [period, setPeriod] = useState<Period>("month");
  const summary = useMemo(() => summarize(transactions, period), [transactions, period]);
  const series = useMemo(() => salesSeries(transactions, period), [transactions, period]);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
        <HeroBanner
          size="lg"
          title={
            <>
              Your business,
              <br />
              more than payments
            </>
          }
          description="Track daily sales, manage payments, build your financial profile, and unlock loan opportunities."
          illustration={<Storefront withQr withPlant />}
        />

        <Panel className="flex flex-col justify-center gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <PanelTitle>Get the ProtiPay App</PanelTitle>
              <p className="mt-1 text-sm text-muted-foreground">Manage your business on the go.</p>
            </div>
            <span className="grid size-14 place-items-center rounded-2xl bg-royal/8 text-royal">
              <Smartphone className="size-8" strokeWidth={1.5} />
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            {STORE_LINKS.map((store) => (
              <StoreBadgeButton key={store.id} store={store} className="min-w-0 flex-1" />
            ))}
          </div>
        </Panel>
      </div>

      <nav aria-label="Quick actions" className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
        {QUICK_ACTIONS.map((a) => {
          const content = (
            <>
              <a.icon className="size-8 text-royal" strokeWidth={1.75} />
              {a.label}
            </>
          );
          if (a.href !== undefined) {
            return (
              <Link key={a.label} href={a.href} className={tileClass(a.highlight)}>
                {content}
              </Link>
            );
          }
          const dialog = a.dialog;
          return (
            <button key={a.label} type="button" onClick={() => openDialog(dialog)} className={tileClass(a.highlight)}>
              {content}
            </button>
          );
        })}
      </nav>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Panel>
          <div className="flex items-start justify-between gap-4">
            <div>
              <PanelTitle className="text-lg">Sales Overview</PanelTitle>
              <AnimatedTaka value={summary.sales} className="mt-2 block text-3xl font-extrabold text-deep-cobalt sm:text-4xl" />
              <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <TrendBadge change={summary.change.sales} pill />
                {COMPARE_LABELS[period]}
              </p>
            </div>
            <PeriodSelect value={period} onChange={setPeriod} />
          </div>
          <BarChart
            className="mt-6"
            data={series.map((d) => ({ label: d.label, values: [d.qr + d.cash] }))}
            labelEvery={labelStep(period)}
          />
        </Panel>

        <RecentPayments title="Recent Transactions" transactions={transactions.slice(0, 3)} />
      </div>
    </div>
  );
}
