import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { StoreDownloadItem } from "@/lib/constants/landing";
import { cn } from "@/lib/utils";

interface StoreBadgeButtonProps {
  store: StoreDownloadItem;
  className?: string;
}

function GooglePlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-6 shrink-0"
      fill="none"
    >
      <path
        d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.997.61-1.34z"
        fill="#4FC3F7"
      />
      <path
        d="M17.213 8.58l-3.42 3.42 3.42 3.42 3.864-2.199a1.4 1.4 0 0 0 0-2.442L17.213 8.58z"
        fill="#FFB74D"
      />
      <path
        d="M13.793 12L3.61 22.186c.42.36 1.032.456 1.594.136l12.009-6.902L13.793 12z"
        fill="#FF7043"
      />
      <path
        d="M13.793 12l3.42-3.42L5.204 1.678c-.562-.32-1.174-.224-1.594.136L13.793 12z"
        fill="#66BB6A"
      />
    </svg>
  );
}

function AppleStoreIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-6 shrink-0 fill-current"
    >
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

/**
 * Reusable app store download button styled in ProtiPay Deep Cobalt.
 */
export function StoreBadgeButton({ store, className }: StoreBadgeButtonProps) {
  const isGooglePlay = store.id === "google-play";

  return (
    <Button
      asChild
      className={cn(
        "h-[54px] min-w-[168px] justify-start gap-3 rounded-xl bg-[#172B4D] px-4 py-2.5 text-white shadow-[0_6px_18px_rgba(23,43,77,0.14)] hover:bg-[#223D6B] hover:shadow-[0_8px_22px_rgba(23,43,77,0.2)] active:bg-[#172B4D]",
        className
      )}
    >
      <Link href={store.href} aria-label={store.ariaLabel}>
        {isGooglePlay ? <GooglePlayIcon /> : <AppleStoreIcon />}
        <span className="flex flex-col items-start text-left">
          <span
            className={cn(
              "text-[10px] font-medium leading-none text-white/80",
              isGooglePlay ? "tracking-wider uppercase" : "tracking-normal"
            )}
          >
            {store.eyebrow}
          </span>
          <span className="mt-1 text-[15px] font-semibold leading-none tracking-tight text-white">
            {store.storeName}
          </span>
        </span>
      </Link>
    </Button>
  );
}
