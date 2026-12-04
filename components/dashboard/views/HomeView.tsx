"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BarChart3, FileCheck2, FileText, LayoutGrid, ScanLine, Smartphone, Store, type LucideIcon } from "lucide-react";

import { StoreBadgeButton } from "@/components/common/StoreBadgeButton";
import { BarChart } from "@/components/dashboard/BarChart";
import { useDashboard, type DialogName } from "@/components/dashboard/DashboardProvider";
import { HeroBanner } from "@/components/dashboard/HeroBanner";
import { Storefront } from "@/components/dashboard/illustrations";
import { AnimatedTaka, Panel, PanelTitle, PeriodSelect, TrendBadge } from "@/components/dashboard/primitives";
import { RecentPayments } from "@/components/dashboard/RecentPayments";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { labelStep, salesSeries, summarize, type Period } from "@/lib/dashboard/analytics";
import { STORE_LINKS } from "@/lib/constants/landing";
import type { MessageKey } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

type QuickAction = { label: MessageKey; icon: LucideIcon; highlight?: boolean } & (
  | { href: string; dialog?: never }
  | { dialog: Exclude<DialogName, null>; href?: never }
);

const QUICK_ACTIONS: QuickAction[] = [
  { label: "home.quick.accept", icon: ScanLine, dialog: "accept", highlight: true },
  { label: "home.quick.record", icon: Store, dialog: "record" },
  { label: "home.quick.ledger", icon: FileText, href: "/payments#history" },
  { label: "home.quick.reports", icon: BarChart3, href: "/insights" },
  { label: "home.quick.passport", icon: FileCheck2, href: "/profile#financial-passport" },
  { label: "home.quick.more", icon: LayoutGrid, dialog: "more" },
];

const tileClass = (highlight?: boolean) =>
  cn(
    "flex flex-col items-center justify-center gap-2 rounded-2xl px-2 py-5 text-center text-sm font-semibold shadow-[0_6px_20px_rgba(23,43,77,0.05)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(23,43,77,0.09)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal",
    highlight ? "bg-royal/10 text-royal hover:bg-royal/15" : "bg-white text-deep-cobalt"
  );

export function HomeView() {
  const { transactions, openDialog } = useDashboard();
  const { t, lang } = useI18n();
  const [period, setPeriod] = useState<Period>("month");
  const summary = useMemo(() => summarize(transactions, period), [transactions, period]);
  const series = useMemo(() => salesSeries(transactions, period, lang), [transactions, period, lang]);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 lg:grid-cols-[1fr_380px] lg:items-stretch">
        <HeroBanner
          size="sm"
          title={
            <>
              {t("home.hero.line1")}
              <br />
              {t("home.hero.line2")}
            </>
          }
          description={t("home.hero.desc")}
          illustration={
            <div className="origin-bottom scale-[0.82]">
              <Storefront withQr withPlant />
            </div>
          }
        />

        <Panel className="flex h-full min-h-38 flex-col justify-center gap-3 p-4 sm:px-5 sm:py-4 lg:h-38">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <PanelTitle className="truncate text-base sm:text-lg">{t("home.app.title")}</PanelTitle>
              <p className="truncate text-xs text-muted-foreground">{t("home.app.desc")}</p>
            </div>
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-royal/8 text-royal">
              <Smartphone className="size-5" strokeWidth={1.75} />
            </span>
          </div>
          <div className="flex gap-2.5">
            {STORE_LINKS.map((store) => (
              <StoreBadgeButton
                key={store.id}
                store={store}
                className="h-11 min-w-0 flex-1 rounded-xl px-3 py-1.5"
              />
            ))}
          </div>
        </Panel>
      </div>

      <nav aria-label={t("home.quick.label")} className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
        {QUICK_ACTIONS.map((a) => {
          const content = (
            <>
              <a.icon className="size-8 text-royal" strokeWidth={1.75} />
              {t(a.label)}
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
              <PanelTitle className="text-lg">{t("home.sales.title")}</PanelTitle>
              <AnimatedTaka value={summary.sales} className="mt-2 block text-3xl font-extrabold text-deep-cobalt sm:text-4xl" />
              <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <TrendBadge change={summary.change.sales} pill />
                {t(`compare.${period}`)}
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

        <RecentPayments title={t("home.recent.title")} transactions={transactions.slice(0, 3)} />
      </div>
    </div>
  );
}
