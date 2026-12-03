import Link from "next/link";
import {
  BarChart3,
  CheckCircle2,
  FileCheck2,
  Landmark,
  Lock,
  ShieldCheck,
  Store,
} from "lucide-react";

import { SectionHeader } from "@/components/common/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FOR_BANKS_SECTION } from "@/lib/constants/landing";

const HIGHLIGHT_ICONS = [FileCheck2, BarChart3, Lock] as const;
const PASSPORT_FIELD_ICONS = [Store, BarChart3, FileCheck2, Lock] as const;

/**
 * Section for banks and financial institutions highlighting the Financial Passport.
 */
export function ForBanksSection() {
  const { passportCard } = FOR_BANKS_SECTION;

  return (
    <section
      id="for-banks"
      aria-labelledby="for-banks-heading"
      className="border-y border-[#7898C7]/20 bg-[linear-gradient(180deg,#F5F6F8_0%,#EEF3FB_100%)] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Lender Portal / Financial Passport Mockup */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <Card className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-[#7898C7]/30 bg-white shadow-[0_14px_36px_rgba(23,43,77,0.08)]">
              <CardHeader className="bg-[linear-gradient(135deg,#172B4D_0%,#345C9C_100%)] px-6 py-5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-white/12 text-white">
                      <Landmark strokeWidth={1.75} className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-base font-bold text-white">
                        {passportCard.title}
                      </p>
                      <p className="text-xs text-[#F5F6F8]/80">
                        {passportCard.subtitle}
                      </p>
                    </div>
                  </div>
                  <Badge className="border border-white/20 bg-white/15 text-white">
                    <Lock strokeWidth={1.75} className="mr-1.5 size-3" aria-hidden="true" />
                    {passportCard.statusLabel}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 p-5 sm:p-6">
                {/* Verified Shop Identity + Continuity Trend Strip */}
                <div className="flex items-center justify-between gap-4 rounded-xl border border-[#7898C7]/25 bg-[#F5F6F8]/80 p-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-[#345C9C]/10 text-[#345C9C]">
                      <ShieldCheck
                        strokeWidth={1.75}
                        className="size-5"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#172B4D]">
                        Verified Shop Record
                      </p>
                      <p className="text-[11px] text-[#172B4D]/65">
                        QR & Cash Activity Continuity
                      </p>
                    </div>
                  </div>

                  {/* Mini Continuity Bar Strip */}
                  <div className="flex h-8 items-end gap-1.5" aria-hidden="true">
                    <span className="h-3.5 w-2 rounded-xs bg-[#7898C7]/55" />
                    <span className="h-5 w-2 rounded-xs bg-[#7898C7]" />
                    <span className="h-6 w-2 rounded-xs bg-[#345C9C]/80" />
                    <span className="h-5.5 w-2 rounded-xs bg-[#345C9C]" />
                    <span className="h-8 w-2 rounded-xs bg-[#FF956B]" />
                  </div>
                </div>

                {/* Structured Verification Fields */}
                <div className="space-y-2.5">
                  {passportCard.fields.map((field, index) => {
                    const FieldIcon =
                      PASSPORT_FIELD_ICONS[index % PASSPORT_FIELD_ICONS.length];
                    return (
                      <div
                        key={field.label}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#7898C7]/20 bg-white px-3.5 py-3 shadow-[0_2px_8px_rgba(23,43,77,0.03)]"
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#345C9C]/8 text-[#345C9C]">
                            <FieldIcon
                              strokeWidth={1.75}
                              className="size-4"
                              aria-hidden="true"
                            />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#172B4D] sm:text-sm">
                              {field.label}
                            </p>
                            <p className="mt-0.5 text-[11.5px] leading-snug text-[#172B4D]/70 sm:text-xs">
                              {field.detail}
                            </p>
                          </div>
                        </div>
                        <CheckCircle2
                          strokeWidth={1.75}
                          className="size-4 shrink-0 text-[#345C9C]"
                          aria-hidden="true"
                        />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Value for Banks & NBFCs */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeader
              align="left"
              headingId="for-banks-heading"
              eyebrow={FOR_BANKS_SECTION.eyebrow}
              heading={FOR_BANKS_SECTION.heading}
              subtitle={FOR_BANKS_SECTION.description}
              showAccentBar
            />

            <ul className="mt-7 space-y-4">
              {FOR_BANKS_SECTION.highlights.map((item, index) => {
                const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length];
                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-xl border border-[#7898C7]/20 bg-white/85 p-4 shadow-[0_2px_10px_rgba(23,43,77,0.03)]"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#7898C7]/25 bg-[#345C9C]/8 text-[#345C9C]">
                      <Icon strokeWidth={1.75} className="size-4.5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#172B4D] sm:text-[15px]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#172B4D]/75 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7">
              <Button
                asChild
                className="h-11 rounded-lg bg-[#345C9C] px-6 text-sm font-semibold text-white shadow-xs hover:bg-[#172B4D]"
              >
                <Link href="#about">Connect with ProtiPay</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
