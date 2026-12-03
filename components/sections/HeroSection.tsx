import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

import { StoreBadgeButton } from "@/components/common/StoreBadgeButton";
import { Badge } from "@/components/ui/badge";
import {
  BRAND_ASSETS,
  HERO_CONTENT,
  STORE_LINKS,
} from "@/lib/constants/landing";

/**
 * Responsive two-column ProtiPay landing hero section.
 */
export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[linear-gradient(115deg,#F5F6F8_0%,#F6F8FC_52%,#EEF4FD_100%)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Value Proposition & Store CTAs */}
          <div className="relative z-10 flex flex-col items-start lg:col-span-6">
            <Badge
              variant="outline"
              className="border-[#7898C7]/35 bg-white/90 px-3.5 py-1.5 text-xs text-[#345C9C] shadow-[0_1px_2px_rgba(23,43,77,0.04)] sm:text-[13px]"
            >
              {HERO_CONTENT.eyebrow}
            </Badge>

            <h1
              id="hero-heading"
              className="mt-5 text-[1.625rem] font-extrabold leading-[1.16] tracking-[-0.025em] text-[#172B4D] sm:text-[2.125rem] lg:text-[2.375rem] xl:text-[2.625rem]"
            >
              <span className="block whitespace-nowrap">
                {HERO_CONTENT.headingLineOne}
              </span>
              <span className="block whitespace-nowrap">
                {HERO_CONTENT.headingLineTwo}
              </span>
            </h1>

            {/* Restrained Tangerine Accent Underline */}
            <div
              aria-hidden="true"
              className="mt-4 h-1 w-16 rounded-full bg-[#FF956B]"
            />

            <p className="mt-5 max-w-[500px] text-base leading-[1.65] text-[#172B4D]/75 sm:text-[17px]">
              {HERO_CONTENT.description}
            </p>

            {/* App Store & Google Play Buttons */}
            <div
              id="get-app"
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              {STORE_LINKS.map((store) => (
                <StoreBadgeButton key={store.id} store={store} />
              ))}
            </div>

            {/* Trust Points with Cobalt Checkmarks */}
            <ul
              aria-label="Key benefits"
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#172B4D]/75 sm:text-sm"
            >
              {HERO_CONTENT.trustPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <CheckCircle2
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-4 shrink-0 text-[#345C9C]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Existing Isolated Hero Mockup Asset */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-[128/100] w-full max-w-[600px] overflow-hidden lg:ml-auto lg:mr-0 lg:max-w-[660px]">
              <Image
                src={BRAND_ASSETS.hero.src}
                alt={BRAND_ASSETS.hero.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 660px"
                className="object-cover object-right select-none [mask-image:linear-gradient(to_right,transparent_0%,black_7%,black_97%,transparent_100%)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
