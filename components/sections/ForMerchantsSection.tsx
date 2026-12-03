import {
  ArrowDownLeft,
  ArrowLeftRight,
  Banknote,
  BarChart3,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Store,
} from "lucide-react";

import { SectionHeader } from "@/components/common/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FOR_MERCHANTS_SECTION } from "@/lib/constants/landing";
import { cn } from "@/lib/utils";

const BENEFIT_ICONS = [QrCode, BarChart3, ReceiptText, ShieldCheck] as const;

const QUICK_ACTIONS = [
  { label: "Receive", Icon: ArrowDownLeft },
  { label: "Cash", Icon: ArrowLeftRight },
  { label: "Expense", Icon: ReceiptText },
  { label: "Report", Icon: BarChart3 },
] as const;

/**
 * Merchant-focused benefits paired with a realistic ProtiPay shop dashboard preview.
 */
export function ForMerchantsSection() {
  const { previewCard } = FOR_MERCHANTS_SECTION;

  return (
    <section
      id="for-merchants"
      aria-labelledby="for-merchants-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Merchant Benefits */}
          <div className="lg:col-span-6">
            <SectionHeader
              align="left"
              headingId="for-merchants-heading"
              eyebrow={FOR_MERCHANTS_SECTION.eyebrow}
              heading={FOR_MERCHANTS_SECTION.heading}
              subtitle={FOR_MERCHANTS_SECTION.description}
              showAccentBar
            />

            <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FOR_MERCHANTS_SECTION.benefits.map((benefit, index) => {
                const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
                return (
                  <li
                    key={benefit.title}
                    className="flex flex-col gap-2.5 rounded-2xl border border-[#7898C7]/25 bg-[#F5F6F8]/65 p-4 shadow-[0_4px_16px_rgba(23,43,77,0.03)]"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#7898C7]/25 bg-white text-[#345C9C]">
                        <Icon strokeWidth={1.75} className="size-4.5" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-bold leading-snug text-[#172B4D]">
                        {benefit.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[#172B4D]/75">
                      {benefit.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Column: Realistic ProtiPay Shop Dashboard Mockup */}
          <div className="lg:col-span-6">
            <Card className="mx-auto max-w-lg rounded-2xl border border-[#7898C7]/30 bg-[#F5F6F8] p-2.5 shadow-[0_14px_36px_rgba(23,43,77,0.08)]">
              <div className="rounded-xl border border-[#7898C7]/20 bg-white p-5 sm:p-6">
                {/* Shop Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#345C9C]/10 text-[#345C9C]">
                      <Store strokeWidth={1.75} className="size-4.5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#172B4D]">
                        {previewCard.title}
                      </p>
                      <p className="text-[11px] font-medium text-[#7898C7]">
                        Retail Shop Account
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className="border-[#7898C7]/30 bg-[#F5F6F8] text-[#345C9C]"
                  >
                    {previewCard.badge}
                  </Badge>
                </div>

                {/* Cobalt Gradient Summary Card (matching hero.png card language) */}
                <div className="mt-4 flex items-end justify-between rounded-xl bg-[linear-gradient(135deg,#345C9C_0%,#172B4D_100%)] p-4 text-white shadow-xs">
                  <div>
                    <p className="text-[11px] font-medium text-[#F5F6F8]/80">
                      {previewCard.balanceLabel}
                    </p>
                    <p className="mt-1 text-2xl font-extrabold tracking-tight">
                      {previewCard.balanceValue}
                    </p>
                  </div>
                  <div className="flex h-10 items-end gap-1.5" aria-hidden="true">
                    <span className="h-4 w-2 rounded-xs bg-[#7898C7]/60" />
                    <span className="h-6 w-2 rounded-xs bg-[#7898C7]" />
                    <span className="h-8 w-2 rounded-xs bg-white/85" />
                    <span className="h-10 w-2 rounded-xs bg-[#FF956B]" />
                  </div>
                </div>

                {/* Quick Action Pale-Blue Tiles */}
                <div className="mt-4 grid grid-cols-4 gap-2.5">
                  {QUICK_ACTIONS.map(({ label, Icon }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center gap-1.5 rounded-xl border border-[#7898C7]/20 bg-[#F5F6F8]/80 py-2.5 text-center"
                    >
                      <Icon
                        strokeWidth={1.75}
                        className="size-4 text-[#345C9C]"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-semibold text-[#172B4D]/80">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Filter Pills + Ledger Rows */}
                <div className="mt-5 flex items-center gap-2">
                  <span className="rounded-full bg-[#345C9C] px-3 py-1 text-[11px] font-semibold text-white">
                    All
                  </span>
                  <span className="rounded-full bg-[#F5F6F8] px-3 py-1 text-[11px] font-medium text-[#172B4D]/75">
                    Received
                  </span>
                  <span className="rounded-full bg-[#F5F6F8] px-3 py-1 text-[11px] font-medium text-[#172B4D]/75">
                    Paid
                  </span>
                </div>

                <CardContent className="mt-3 space-y-2.5 p-0">
                  {previewCard.entries.map((entry) => {
                    const isInflow = entry.type === "inflow";
                    const isQr = entry.title.toLowerCase().includes("qr");
                    return (
                      <div
                        key={`${entry.title}-${entry.timestamp}`}
                        className="flex items-center justify-between rounded-xl border border-[#7898C7]/20 bg-[#F5F6F8]/45 px-3.5 py-2.5"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex size-8 items-center justify-center rounded-lg border border-[#7898C7]/25 bg-white text-[#345C9C]">
                            {isQr ? (
                              <QrCode
                                strokeWidth={1.75}
                                className="size-4"
                                aria-hidden="true"
                              />
                            ) : isInflow ? (
                              <Banknote
                                strokeWidth={1.75}
                                className="size-4"
                                aria-hidden="true"
                              />
                            ) : (
                              <ReceiptText
                                strokeWidth={1.75}
                                className="size-4 text-[#FF956B]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#172B4D] sm:text-sm">
                              {entry.title}
                            </p>
                            <p className="text-[11px] text-[#172B4D]/60">
                              {entry.timestamp}
                            </p>
                          </div>
                        </div>
                        <span
                          className={cn(
                            "text-xs font-bold tabular-nums sm:text-sm",
                            isInflow ? "text-[#345C9C]" : "text-[#FF956B]"
                          )}
                        >
                          {entry.amount}
                        </span>
                      </div>
                    );
                  })}
                </CardContent>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
