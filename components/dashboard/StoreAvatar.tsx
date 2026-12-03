"use client";

import { Store } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { cn } from "@/lib/utils";

/** The merchant's uploaded store photo, or a store icon if none. */
export function StoreAvatar({ className, iconClassName }: { className?: string; iconClassName?: string }) {
  const { merchant } = useDashboard();
  return (
    <span className={cn("grid shrink-0 place-items-center overflow-hidden rounded-full bg-royal/10 text-royal", className)}>
      {merchant.avatar ? (
        // eslint-disable-next-line @next/next/no-img-element -- local data URL, nothing to optimise
        <img src={merchant.avatar} alt="" className="size-full object-cover" />
      ) : (
        <Store className={iconClassName} strokeWidth={1.75} />
      )}
    </span>
  );
}
