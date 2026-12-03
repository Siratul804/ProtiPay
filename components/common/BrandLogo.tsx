import Image from "next/image";
import Link from "next/link";

import { BRAND_ASSETS } from "@/lib/constants/landing";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  size?: "navbar" | "footer";
  className?: string;
  priority?: boolean;
}

/**
 * Renders the ProtiPay brand logo from public/logo.png while preserving its aspect ratio.
 */
export function BrandLogo({
  href = "#home",
  size = "navbar",
  className,
  priority = false,
}: BrandLogoProps) {
  const sizeClasses =
    size === "navbar"
      ? "-ml-3 h-12 w-auto sm:-ml-4 sm:h-14 md:h-16"
      : "h-10 w-auto sm:h-11";

  return (
    <Link
      href={href}
      aria-label="ProtiPay Home"
      className={cn(
        "inline-flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#345C9C] focus-visible:ring-offset-2",
        className
      )}
    >
      <Image
        src={BRAND_ASSETS.logo.src}
        alt={BRAND_ASSETS.logo.alt}
        width={BRAND_ASSETS.logo.width}
        height={BRAND_ASSETS.logo.height}
        priority={priority}
        className={cn("object-contain", sizeClasses)}
      />
    </Link>
  );
}
