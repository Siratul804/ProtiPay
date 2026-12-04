import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Navy gradient banner at the top of each dashboard screen with an illustration on the right.
 */
export function HeroBanner({
  title,
  description,
  illustration,
  size = "md",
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
      className={cn(
        "relative isolate flex items-center overflow-hidden rounded-3xl bg-linear-to-r from-navy via-[#173f8a] to-royal px-6 text-white shadow-[0_12px_30px_rgba(15,47,107,0.25)] sm:px-10",
        size === "sm" && "min-h-32 py-6",
        size === "md" && "min-h-40 py-8",
        size === "lg" && "min-h-52 py-10",
        className
      )}
    >
      {/* soft decorative circle */}
      <div aria-hidden className="absolute -right-10 -top-24 -z-10 size-96 rounded-full bg-white/6" />
      <div className="relative z-10 max-w-xl md:max-w-[55%]">
        <h1
          className={cn(
            "font-extrabold leading-tight tracking-tight",
            size === "lg" ? "text-3xl sm:text-4xl lg:text-[2.6rem]" : "text-3xl sm:text-4xl"
          )}
        >
          {title}
        </h1>
        <p className="mt-2 max-w-md text-sm text-white/85 sm:text-base">{description}</p>
      </div>
      {illustration && (
        <div aria-hidden className="pointer-events-none absolute bottom-0 right-4 hidden h-full items-end md:flex lg:right-12">
          {illustration}
        </div>
      )}
    </section>
  );
}
