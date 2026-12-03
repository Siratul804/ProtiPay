import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  align?: "center" | "left";
  showAccentBar?: boolean;
  className?: string;
  headingId?: string;
}

/**
 * Reusable section header enforcing ProtiPay typography, color hierarchy, and alignment.
 */
export function SectionHeader({
  eyebrow,
  heading,
  subtitle,
  align = "center",
  showAccentBar = false,
  className,
  headingId,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col",
        isCentered
          ? "mx-auto max-w-2xl items-center text-center"
          : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center rounded-full border border-[#7898C7]/35 bg-[#345C9C]/8 px-3 py-1 text-xs font-semibold tracking-wide text-[#345C9C]">
          {eyebrow}
        </span>
      )}
      <h2
        id={headingId}
        className={cn(
          "text-2xl font-bold tracking-[-0.02em] text-[#172B4D] sm:text-3xl lg:text-[2.125rem] lg:leading-[1.18]",
          eyebrow && "mt-3"
        )}
      >
        {heading}
      </h2>
      {showAccentBar && (
        <div
          aria-hidden="true"
          className="mt-3.5 h-1 w-14 rounded-full bg-[#FF956B]"
        />
      )}
      {subtitle && (
        <p className="mt-3.5 text-[15px] leading-relaxed text-[#172B4D]/75 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
