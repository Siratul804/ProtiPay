"use client";

import { useMemo, useState } from "react";
import { BarChart3, Banknote, CalendarDays, CircleCheck, Clock3, ScanLine, type LucideIcon } from "lucide-react";

import { BarChart } from "@/components/dashboard/BarChart";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { HeroBanner } from "@/components/dashboard/HeroBanner";
import { GrowthStore } from "@/components/dashboard/illustrations";
import { AnimatedTaka, IconTile, Panel, PanelTitle, PeriodSelect, TrendBadge } from "@/components/dashboard/primitives";
import { RecentPayments } from "@/components/dashboard/RecentPayments";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { labelStep, salesSeries, summarize, type Period } from "@/lib/dashboard/analytics";
import type { MessageKey } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

const SERIES: { key: number; label: MessageKey; swatch: string }[] = [
  { key: 0, label: "stat.qrPayments", swatch: "bg-royal/90" },
  { key: 1, label: "stat.cashSales", swatch: "bg-[#bcd2fb]" },
];

export function InsightsView() {
  const { transactions } = useDashboard();
  const { t, lang } = useI18n();
  const [period, setPeriod] = useState<Period>("month");
  const [hidden, setHidden] = useState<number[]>([]);
  const summary = useMemo(() => summarize(transactions, period), [transactions, period]);
  const series = useMemo(() => salesSeries(transactions, period, lang), [transactions, period, lang]);
  const recent = useMemo(() => transactions.filter((t) => t.direction === "in").slice(0, 3), [transactions]);

  const toggleSeries = (key: number) =>
    setHidden((h) => (h.includes(key) ? h.filter((k) => k !== key) : h.length === 1 ? h : [...h, key]));

  const headlines: { label: string; icon: LucideIcon; tone: "blue" | "orange"; value: number; change: number }[] = [
    { label: t("stat.qrPayments"), icon: ScanLine, tone: "blue", value: summary.qr, change: summary.change.qr },
    { label: t("stat.cashSales"), icon: Banknote, tone: "orange", value: summary.cash, change: summary.change.cash },
  ];

  const totals: { label: string; icon: LucideIcon; value: number }[] = [
    { label: t("stat.totalSales"), icon: BarChart3, value: summary.sales },
    { label: t("stat.totalReceived"), icon: CircleCheck, value: summary.received },
    { label: t("stat.pending"), icon: Clock3, value: summary.pending },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 lg:grid-cols-[1fr_320px] lg:items-stretch">
        <HeroBanner
          size="sm"
          title={t("insights.hero.title")}
          description={t("insights.hero.desc")}
          illustration={
            <div className="origin-bottom scale-[0.92]">
              <GrowthStore />
            </div>
          }
        />
        <Panel className="flex h-full min-h-38 flex-col justify-center gap-2.5 p-4 sm:px-5 sm:py-4 lg:h-38">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t("period.label")}
          </span>
          <PeriodSelect
            value={period}
            onChange={setPeriod}
            className="w-full [&_select]:h-11 [&_select]:rounded-xl [&_select]:border-border [&_select]:text-sm [&_select]:font-semibold [&>svg]:right-4"
            icon={<CalendarDays className="size-5 text-royal" strokeWidth={1.75} />}
          />
        </Panel>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {headlines.map((h) => (
          <Panel
            key={h.label}
            className={cn("flex items-center gap-5", h.tone === "orange" && "bg-linear-to-r from-[#fff6f1] to-white")}
          >
            <IconTile icon={h.icon} tone={h.tone} size="lg" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-deep-cobalt">{h.label}</p>
              <AnimatedTaka value={h.value} className="mt-1 block text-2xl font-extrabold text-deep-cobalt sm:text-3xl" />
            </div>
            <TrendBadge change={h.change} pill className="px-4 py-2 text-base" />
          </Panel>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Panel>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <PanelTitle>{t("insights.trend.title")}</PanelTitle>
            <div className="flex gap-2 text-sm text-deep-cobalt" role="group" aria-label={t("insights.series")}>
              {SERIES.map((s) => {
                const off = hidden.includes(s.key);
                return (
                  <button
                    key={s.key}
                    type="button"
                    aria-pressed={!off}
                    onClick={() => toggleSeries(s.key)}
                    className={cn(
                      "flex items-center gap-2 rounded-xl border px-3 py-1.5 transition-all active:scale-95",
                      off ? "border-dashed border-border text-muted-foreground line-through" : "border-border hover:bg-canvas"
                    )}
                  >
                    <span className={cn("size-3 rounded-sm transition-opacity", s.swatch, off && "opacity-30")} />
                    {t(s.label)}
                  </button>
                );
              })}
            </div>
          </div>
          <BarChart
            className="mt-5"
            variant="stacked"
            hidden={hidden}
            data={series.map((d) => ({ label: d.label, values: [d.qr, d.cash] }))}
            labelEvery={labelStep(period)}
          />
        </Panel>

        <RecentPayments title={t("insights.recent")} layout="inline" transactions={recent} />
      </div>

      <Panel className="flex flex-col gap-5 md:flex-row md:items-center">
        <PanelTitle className="shrink-0 md:w-48 md:border-r md:border-border md:py-4">{t(`summary.${period}`)}</PanelTitle>
        <div className="grid flex-1 gap-5 sm:grid-cols-3 sm:divide-x sm:divide-border">
          {totals.map((s) => (
            <div key={s.label} className="flex items-center gap-4 sm:px-6">
              <IconTile icon={s.icon} size="md" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
                <AnimatedTaka value={s.value} className="block whitespace-nowrap text-2xl font-extrabold text-deep-cobalt" />
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
