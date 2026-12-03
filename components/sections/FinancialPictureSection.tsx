import Image from "next/image";
import { Landmark, Store } from "lucide-react";

import {
  BRAND_ASSETS,
  FINANCIAL_PICTURE_SECTION,
} from "@/lib/constants/landing";

/**
 * Compact panoramic bridge section matching Reference 2 proportions and spacing.
 */
export function FinancialPictureSection() {
  const [merchantsPillar, banksPillar] = FINANCIAL_PICTURE_SECTION.pillars;

  return (
    <section
      id="financial-picture"
      aria-labelledby="financial-picture-heading"
      className="overflow-hidden bg-white py-10 sm:py-12 lg:py-14"
    >
      {/* Centered Heading, Tangerine Accent Bar & Subtitle */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="financial-picture-heading"
          className="text-2xl font-extrabold tracking-[-0.02em] text-[#172B4D] sm:text-3xl lg:text-[2.125rem] lg:leading-[1.15]"
        >
          {FINANCIAL_PICTURE_SECTION.heading}
        </h2>
        <div
          aria-hidden="true"
          className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#FF956B]"
        />
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#172B4D]/75 sm:text-[15px]">
          {FINANCIAL_PICTURE_SECTION.subtitle}
        </p>
      </div>

      {/* Wide Panoramic Composition Cropping Built-In Top/Bottom Whitespace */}
      <div className="mx-auto mt-2 max-w-[1440px] px-0 sm:mt-3 sm:px-4 lg:px-6">
        <div className="relative aspect-[2.35/1] w-full overflow-hidden sm:aspect-[2.85/1] lg:aspect-[3.2/1]">
          <Image
            src={BRAND_ASSETS.finance.src}
            alt={BRAND_ASSETS.finance.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1440px) 98vw, 1440px"
            className="select-none object-cover object-[50%_62%] [mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_96%,transparent_100%)]"
          />
          {/* Subtle Top & Bottom White Feathers for Seamless Blending */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-white via-white/55 to-transparent"
          />
        </div>
      </div>

      {/* Two Balanced Content Pillars Directly Beneath the Image */}
      <div className="mx-auto mt-3 max-w-4xl px-4 sm:mt-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1px_1fr] md:items-center md:gap-10">
          {/* Left: For Merchants */}
          <div className="flex items-start gap-3.5">
            <Store
              strokeWidth={1.75}
              aria-hidden="true"
              className="mt-0.5 size-8 shrink-0 text-[#345C9C]"
            />
            <div>
              <h3 className="text-[15.5px] font-bold text-[#172B4D] sm:text-base">
                {merchantsPillar.title}
              </h3>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#172B4D]/75 sm:text-sm">
                {merchantsPillar.description}
              </p>
            </div>
          </div>

          {/* Thin Vertical Divider */}
          <div
            aria-hidden="true"
            className="h-px w-full bg-[#7898C7]/25 md:h-14 md:w-px"
          />

          {/* Right: For Banks & NBFIs */}
          <div className="flex items-start gap-3.5">
            <Landmark
              strokeWidth={1.75}
              aria-hidden="true"
              className="mt-0.5 size-8 shrink-0 text-[#345C9C]"
            />
            <div>
              <h3 className="text-[15.5px] font-bold text-[#172B4D] sm:text-base">
                {banksPillar.title}
              </h3>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#172B4D]/75 sm:text-sm">
                {banksPillar.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
