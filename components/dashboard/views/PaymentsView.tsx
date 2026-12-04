"use client";

import { useMemo, useState } from "react";
import { Banknote, Clock3, Download, Maximize2, ScanLine, Share2, Wallet, type LucideIcon } from "lucide-react";

import { BarChart } from "@/components/dashboard/BarChart";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { HeroBanner } from "@/components/dashboard/HeroBanner";
import { QrPhone } from "@/components/dashboard/illustrations";
import { AnimatedTaka, IconTile, Panel, PanelTitle, TrendBadge } from "@/components/dashboard/primitives";
import { QrCodeGraphic } from "@/components/dashboard/QrCodeGraphic";
import { TransactionHistory } from "@/components/dashboard/TransactionHistory";
import { useQrActions } from "@/components/dashboard/useQrActions";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { labelStep, salesSeries, summarize, type Period } from "@/lib/dashboard/analytics";

export function PaymentsView() {
  const { transactions, merchant, openDialog } = useDashboard();
  const { t, lang } = useI18n();
  const [period, setPeriod] = useState<Period>("month");
  const summary = useMemo(() => summarize(transactions, period), [transactions, period]);
  const series = useMemo(() => salesSeries(transactions, period, lang), [transactions, period, lang]);
  const { qrRef, download, share } = useQrActions();

  const stats: { label: string; icon: LucideIcon; value: number; change?: number; note?: string }[] = [
    { label: t("stat.totalReceived"), icon: Wallet, value: summary.received, change: summary.change.received },
    { label: t("stat.qrPayments"), icon: ScanLine, value: summary.qr, change: summary.change.qr },
    { label: t("stat.cashSales"), icon: Banknote, value: summary.cash, change: summary.change.cash },
    {
      label: t("stat.pending"),
      icon: Clock3,
      value: summary.pending,
      note: summary.pending ? t("stat.settlesTonight") : t("stat.allSettled"),
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 lg:grid-cols-[1fr_400px] lg:items-stretch">
        <HeroBanner
          size="sm"
          title={t("pay.hero.title")}
          description={t("pay.hero.desc")}
          illustration={
            <div className="origin-bottom scale-[0.80]">
              <QrPhone />
            </div>
          }
        />

        <Panel id="qr" className="flex h-full min-h-38 scroll-mt-6 items-center justify-between gap-3 p-4 sm:px-5 sm:py-4 lg:h-38">
          <div className="min-w-0">
            <PanelTitle className="truncate text-base sm:text-lg">{t("pay.qr.title")}</PanelTitle>
            <p className="truncate text-xs text-muted-foreground">{t("pay.qr.desc")}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={download}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-canvas px-3 text-xs font-semibold text-deep-cobalt transition-all hover:bg-royal/10 active:scale-95"
              >
                <Download className="size-3.5" /> {t("common.download")}
              </button>
              <button
                type="button"
                onClick={share}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-canvas px-3 text-xs font-semibold text-deep-cobalt transition-all hover:bg-royal/10 active:scale-95"
              >
                <Share2 className="size-3.5" /> {t("common.share")}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openDialog("accept")}
            aria-label={t("pay.qr.open")}
            className="group relative shrink-0 rounded-2xl border border-border p-1.5 shadow-sm transition-all hover:shadow-md active:scale-95"
          >
            <QrCodeGraphic ref={qrRef} value={`${merchant.merchantId}:`} className="size-20 sm:size-[84px]" />
            <span className="absolute inset-0 grid place-items-center rounded-2xl bg-white/80 opacity-0 transition-opacity group-hover:opacity-100">
              <Maximize2 className="size-5 text-royal" />
            </span>
          </button>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Panel key={s.label} className="flex items-center gap-4">
            <IconTile icon={s.icon} size="md" />
            <div className="min-w-0">
              <p className="font-semibold text-deep-cobalt">{s.label}</p>
              <AnimatedTaka
                value={s.value}
                className="mt-1 block whitespace-nowrap text-2xl font-extrabold text-deep-cobalt 2xl:text-3xl"
              />
              {s.change !== undefined ? (
                <TrendBadge change={s.change} className="mt-1" />
              ) : (
                <p className="mt-1 text-sm font-medium text-muted-foreground">{s.note}</p>
              )}
            </div>
          </Panel>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr] xl:items-start">
        <TransactionHistory transactions={transactions} period={period} onPeriodChange={setPeriod} />

        <Panel>
          <PanelTitle className="text-xl sm:text-2xl">{t("pay.trends.title")}</PanelTitle>
          <div className="mt-4 rounded-2xl bg-canvas/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-3">
              <AnimatedTaka value={summary.sales} className="text-3xl font-extrabold text-deep-cobalt sm:text-4xl" />
              <TrendBadge change={summary.change.sales} pill />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("pay.trends.caption", { period: lang === "en" ? t(`period.${period}`).toLowerCase() : t(`period.${period}`), compare: t(`compare.${period}`) })}
            </p>
            <BarChart
              className="mt-5 h-48"
              data={series.map((d) => ({ label: d.label, values: [d.qr + d.cash] }))}
              labelEvery={labelStep(period) + (period === "month" ? 2 : 0)}
            />
          </div>
        </Panel>
      </div>
    </div>
  );
}
