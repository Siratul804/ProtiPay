import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Navy gradient banner at the top of each dashboard screen with an illustration on the right.
 */
export function HeroBanner({
  title,
  description,
  illustration,
  size = "sm",
  className,
}: {
  title: ReactNode;
  description: ReactNode;
  illustration?: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <section
      data-size={size}
      className={cn(
        "relative isolate flex min-h-38 items-center overflow-hidden rounded-3xl bg-linear-to-r from-navy via-[#173f8a] to-royal px-6 py-4 text-white shadow-[0_12px_30px_rgba(15,47,107,0.25)] sm:px-8 sm:py-4 lg:h-38",
        className
      )}
    >
      {/* soft decorative circle */}
      <div
        aria-hidden
        className="absolute -right-10 -top-24 -z-10 size-96 rounded-full bg-white/6"
      />
      <div className="relative z-10 max-w-2xl md:max-w-[65%]">
        <h1 className="text-xl font-extrabold leading-[1.18] tracking-tight sm:text-2xl lg:text-[1.65rem]">
          {title}
        </h1>
        <p className="mt-1.5 max-w-xl text-xs leading-snug text-white/85 sm:text-sm">
          {description}
        </p>
      </div>
      {illustration && (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 right-4 hidden h-full items-end md:flex lg:right-8"
        >
          {illustration}
        </div>
      )}
    </section>
  );
}
