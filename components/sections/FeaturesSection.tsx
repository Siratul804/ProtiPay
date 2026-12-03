import { Layers, Zap } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FEATURES_SECTION, type FeatureItem } from "@/lib/constants/landing";

function QrGridIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="size-7 text-[#345C9C]"
    >
      <rect
        x="3.5"
        y="3.5"
        width="8.5"
        height="8.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <rect
        x="16"
        y="3.5"
        width="8.5"
        height="8.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <rect
        x="3.5"
        y="16"
        width="8.5"
        height="8.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <rect
        x="16"
        y="16"
        width="8.5"
        height="8.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}

function VerticalBarsIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="size-7 text-[#FF956B]"
    >
      <rect
        x="4"
        y="10"
        width="4.5"
        height="16"
        rx="2.25"
        fill="currentColor"
      />
      <rect
        x="11.75"
        y="10.5"
        width="4.5"
        height="13.5"
        rx="2.25"
        fill="currentColor"
      />
      <rect
        x="19.5"
        y="4.5"
        width="4.5"
        height="19.5"
        rx="2.25"
        fill="currentColor"
      />
    </svg>
  );
}

function FeatureIcon({ iconName }: { iconName: FeatureItem["iconName"] }) {
  switch (iconName) {
    case "qr":
      return <QrGridIcon />;
    case "chart":
      return <VerticalBarsIcon />;
    case "profile":
      return (
        <Layers
          aria-hidden="true"
          strokeWidth={2}
          className="size-10 text-[#345C9C]"
        />
      );
    case "bank":
      return (
        <Zap
          aria-hidden="true"
          strokeWidth={2}
          className="size-10 text-[#FF956B]"
        />
      );
  }
}

/**
 * Core features grid matching the reference screenshot layout, soft filled cards, and icons.
 */
export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="bg-[#FCFCFE] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2
            id="features-heading"
            className="text-2xl font-bold tracking-[-0.02em] text-[#172B4D] sm:text-3xl lg:text-[2rem]"
          >
            {FEATURES_SECTION.heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#172B4D]/70 sm:text-[15px]">
            {FEATURES_SECTION.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {FEATURES_SECTION.items.map((feature) => (
            <Card
              key={feature.id}
              className="h-full rounded-2xl border-0 bg-[#F5F6F8] shadow-none"
            >
              <CardHeader className="p-6 pb-2 sm:p-7 sm:pb-2">
                <FeatureIcon iconName={feature.iconName} />
                <CardTitle className="mt-4 text-[17px] font-bold tracking-tight text-[#172B4D]">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 px-6 pb-6 pt-0 sm:px-7 sm:pb-7">
                <p className="text-[13.5px] leading-[1.55] text-[#172B4D]/70">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
