import {
  Banknote,
  CheckCircle2,
  FileCheck2,
  Landmark,
  Lock,
  QrCode,
  ShieldCheck,
  Store,
} from "lucide-react";

import { HOW_IT_WORKS_SECTION } from "@/lib/constants/landing";

function StageOneVisual() {
  return (
    <div className="relative flex size-32 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#F6F9FE_0%,#DCE7FA_100%)] shadow-[0_12px_30px_rgba(52,92,156,0.10)] sm:size-36">
      <Store
        strokeWidth={1.75}
        className="size-13 text-[#345C9C] sm:size-14"
        aria-hidden="true"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-1 -right-1 flex size-10 items-center justify-center rounded-full border-2 border-white bg-[#172B4D] text-white shadow-sm"
      >
        <QrCode strokeWidth={1.75} className="size-4.5 text-[#FF956B]" />
      </span>
    </div>
  );
}

function StageTwoCenterpieceVisual() {
  return (
    <div className="relative flex w-full max-w-[300px] items-center justify-center">
      {/* Soft Pale-Blue Halo Behind the Central Financial Passport */}
      <div
        aria-hidden="true"
        className="absolute size-44 rounded-full bg-[radial-gradient(circle,#DCE7FA_0%,rgba(220,231,250,0)_72%)]"
      />

      {/* Polished ProtiPay Financial Passport Dashboard Card */}
      <div className="relative z-10 w-full overflow-hidden rounded-2xl border border-[#345C9C]/30 bg-white p-3.5 shadow-[0_16px_38px_rgba(23,43,77,0.12)]">
        {/* Top Cobalt Summary Strip */}
        <div className="flex items-center justify-between rounded-xl bg-[linear-gradient(135deg,#345C9C_0%,#172B4D_100%)] px-3 py-2.5 text-white">
          <div className="flex items-center gap-2">
            <ShieldCheck
              strokeWidth={1.75}
              className="size-4 shrink-0 text-[#FF956B]"
              aria-hidden="true"
            />
            <div>
              <p className="text-[11px] font-bold leading-none">
                Financial Passport
              </p>
              <p className="mt-0.5 text-[10px] text-[#F5F6F8]/80">
                Sales · ৳ 1,82,400
              </p>
            </div>
          </div>

          <div className="flex h-6 items-end gap-1" aria-hidden="true">
            <span className="h-2.5 w-1.5 rounded-xs bg-[#7898C7]/60" />
            <span className="h-3.5 w-1.5 rounded-xs bg-[#7898C7]" />
            <span className="h-4.5 w-1.5 rounded-xs bg-white/90" />
            <span className="h-6 w-1.5 rounded-xs bg-[#FF956B]" />
          </div>
        </div>

        {/* Compact Verified Transaction History */}
        <div className="mt-2.5 space-y-1.5">
          <div className="flex items-center justify-between rounded-lg bg-[#F5F6F8] px-2.5 py-1.5 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#172B4D]">
              <QrCode
                strokeWidth={1.75}
                className="size-3.5 text-[#345C9C]"
                aria-hidden="true"
              />
              QR Payment
            </span>
            <span className="font-bold tabular-nums text-[#345C9C]">
              +৳ 1,200
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-[#F5F6F8] px-2.5 py-1.5 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#172B4D]">
              <Banknote
                strokeWidth={1.75}
                className="size-3.5 text-[#345C9C]"
                aria-hidden="true"
              />
              Cash Sale
            </span>
            <span className="font-bold tabular-nums text-[#345C9C]">
              +৳ 2,500
            </span>
          </div>
        </div>

        {/* Consent & Verification Footer */}
        <div className="mt-2.5 flex items-center justify-between border-t border-[#7898C7]/20 pt-2 text-[10px] font-semibold">
          <span className="inline-flex items-center gap-1 text-[#345C9C]">
            <CheckCircle2 strokeWidth={1.75} className="size-3" aria-hidden="true" />
            Verified History
          </span>
          <span className="inline-flex items-center gap-1 text-[#172B4D]/70">
            <Lock strokeWidth={1.75} className="size-3 text-[#345C9C]" aria-hidden="true" />
            Consent-Based
          </span>
        </div>
      </div>
    </div>
  );
}

function StageThreeVisual() {
  return (
    <div className="relative flex size-32 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#F6F9FE_0%,#DCE7FA_100%)] shadow-[0_12px_30px_rgba(52,92,156,0.10)] sm:size-36">
      <Landmark
        strokeWidth={1.75}
        className="size-13 text-[#345C9C] sm:size-14"
        aria-hidden="true"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-1 -right-1 flex size-10 items-center justify-center rounded-full border-2 border-white bg-[#345C9C] text-white shadow-sm"
      >
        <FileCheck2 strokeWidth={1.75} className="size-4.5 text-white" />
      </span>
    </div>
  );
}

function StageVisual({
  stageKey,
}: {
  stageKey: "merchant" | "protipay" | "banks";
}) {
  switch (stageKey) {
    case "merchant":
      return <StageOneVisual />;
    case "protipay":
      return <StageTwoCenterpieceVisual />;
    case "banks":
      return <StageThreeVisual />;
  }
}

/**
 * Continuous three-stage workflow connecting Record Sales -> Financial Passport -> Financial Access.
 */
export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden border-t border-[#7898C7]/20 bg-[linear-gradient(180deg,#F5F8FD_0%,#FFFFFF_100%)] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header Matching Reference Pill + Heading + Subtitle */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#345C9C]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#172B4D]">
            {HOW_IT_WORKS_SECTION.eyebrow}
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-4 text-2xl font-extrabold tracking-[-0.02em] text-[#172B4D] sm:text-3xl lg:text-[2.125rem]"
          >
            {HOW_IT_WORKS_SECTION.heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#172B4D]/75 sm:text-[15.5px]">
            {HOW_IT_WORKS_SECTION.subtitle}
          </p>
        </div>

        {/* Continuous Connected Workflow */}
        <div className="relative mt-10 lg:mt-12">
          {/* Desktop Continuous Curved Cobalt Pathway with Tangerine Progression Dots */}
          <svg
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-[220px] w-full lg:block"
          >
            <path
              d="M 200 110 Q 400 32 600 110"
              fill="none"
              stroke="#7898C7"
              strokeWidth="2"
              strokeOpacity="0.65"
            />
            <path
              d="M 600 110 Q 800 32 1000 110"
              fill="none"
              stroke="#7898C7"
              strokeWidth="2"
              strokeOpacity="0.65"
            />
            <circle
              cx="400"
              cy="71"
              r="6"
              fill="#FF956B"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <circle
              cx="800"
              cy="71"
              r="6"
              fill="#FF956B"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </svg>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {HOW_IT_WORKS_SECTION.steps.map((item, index) => (
              <div key={item.step} className="relative flex flex-col items-center">
                {/* Visual Focal Area */}
                <div className="relative z-10 flex w-full items-center justify-center lg:h-[220px]">
                  <StageVisual stageKey={item.stageKey} />
                </div>

                {/* Stage Number + Title + Concise Description */}
                <div className="mt-5 flex max-w-[300px] items-start gap-3 text-left lg:mt-4">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#345C9C] text-xs font-bold text-white shadow-xs">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-bold leading-snug text-[#172B4D]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#172B4D]/75">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Mobile / Tablet Vertical Progression Connector */}
                {index < HOW_IT_WORKS_SECTION.steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mt-6 flex flex-col items-center lg:hidden"
                  >
                    <span className="h-5 w-0.5 bg-[#7898C7]/60" />
                    <span className="size-2.5 rounded-full bg-[#FF956B] ring-2 ring-white" />
                    <span className="h-5 w-0.5 bg-[#7898C7]/60" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
