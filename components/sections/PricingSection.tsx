import { Banknote, Check, Crown, FileSearch, Landmark, Store } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const PRICING_CARDS = [
  {
    title: "Small merchants",
    subtitle: "Everything you need to keep your business records organized.",
    icon: Store,
    price: "Free",
    priceDetail: "No subscription required",
    featured: false,
    features: [
      "Track QR payments and cash sales",
      "Record business activity",
      "Build a Financial Passport",
    ],
  },
  {
    title: "Larger merchants",
    subtitle: "Advanced tools for growing businesses.",
    icon: Crown,
    price: "≈ ৳399",
    priceDetail: "per month · Pro subscription",
    featured: true,
    features: [
      "Advanced business features",
      "A clearer view of business activity",
      "Tools designed for growing operations",
    ],
  },
  {
    title: "Banks & NBFIs",
    subtitle: "Pay for partner services and access to consent-shared business profiles.",
    icon: Landmark,
    price: "Partner pricing",
    priceDetail: "Indicative fees shown below",
    featured: false,
    features: [
      "Loan success fee: ≈ 1.5% of approved loan amount",
      "Credit profile check: ≈ ৳200 per check",
      "Fees apply to institutions, not small merchants",
    ],
  },
] as const;

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-24 bg-[radial-gradient(ellipse_at_top,#EEF3FB_0%,#FFFFFF_58%)] py-14 sm:py-18 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#345C9C]">
            Simple pricing for every partner
          </p>
          <h2
            id="pricing-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-[#172B4D] sm:text-4xl lg:text-5xl"
          >
            Pricing that fits your business
          </h2>
          <p className="mt-4 text-base leading-7 text-[#42526E] sm:text-lg">
            Small merchants get the essentials free. Optional Pro tools and financial institution
            services support the platform.
          </p>
        </header>

        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
          {PRICING_CARDS.map(({ title, subtitle, icon: Icon, price, priceDetail, featured, features }) => (
            <Card
              key={title}
              className={`relative flex h-full flex-col overflow-hidden rounded-3xl border shadow-[0_8px_28px_rgba(23,43,77,0.06)] ${
                featured
                  ? "border-[#345C9C]/35 bg-white ring-1 ring-[#345C9C]/10"
                  : "border-[#7898C7]/15 bg-white"
              }`}
            >
              {featured && (
                <div className="bg-[#345C9C] px-5 py-2 text-center text-xs font-bold uppercase tracking-[0.12em] text-white">
                  For growing businesses
                </div>
              )}
              <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
                <span
                  className={`grid size-12 place-items-center rounded-2xl ${
                    featured ? "bg-[#345C9C] text-white" : "bg-[#345C9C]/8 text-[#345C9C]"
                  }`}
                >
                  <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#172B4D]">{title}</h3>
                <p className="mt-1 min-h-12 text-sm leading-6 text-[#42526E]">{subtitle}</p>

                <div className="mt-5 border-y border-[#E5E9F2] py-4">
                  <p className="text-2xl font-extrabold tracking-tight text-[#172B4D]">{price}</p>
                  <p className="mt-1 text-sm text-[#42526E]">{priceDetail}</p>
                </div>

                <ul className="mt-5 flex flex-1 flex-col gap-3">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-5 text-[#42526E]">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#345C9C]" strokeWidth={2.25} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {title === "Banks & NBFIs" && (
                  <div className="mt-5 rounded-2xl bg-[#F5F7FB] p-3.5">
                    <div className="flex items-start gap-2.5">
                      <Banknote className="mt-0.5 size-4 shrink-0 text-[#345C9C]" />
                      <p className="text-xs leading-5 text-[#42526E]">
                        <span className="font-semibold text-[#172B4D]">Commission is tied to service use.</span>{" "}
                        Profile sharing is based on merchant permission. Final rates depend on the partner
                        agreement.
                      </p>
                    </div>
                    <div className="mt-3 flex items-start gap-2.5 border-t border-[#E5E9F2] pt-3">
                      <FileSearch className="mt-0.5 size-4 shrink-0 text-[#345C9C]" />
                      <p className="text-xs leading-5 text-[#42526E]">
                        Credit checks are priced per check; they are separate from loan commissions.
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-5 text-[#42526E]/80">
          All amounts are indicative examples, not final offers. Small merchant pricing remains free;
          partner rates may vary by service and agreement.
        </p>
      </div>
    </section>
  );
}
