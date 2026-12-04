"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { DASHBOARD_NAV } from "@/lib/constants/dashboard";
import { cn } from "@/lib/utils";

type NavIconKey = (typeof DASHBOARD_NAV)[number]["icon"];

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3.25a1 1 0 0 1 .64.23l8.35 6.95a.9.9 0 0 1-.58 1.59H19v7.73a1.25 1.25 0 0 1-1.25 1.25h-3.35a.6.6 0 0 1-.6-.6v-4.3a1.8 1.8 0 0 0-3.6 0v4.3a.6.6 0 0 1-.6.6H6.25A1.25 1.25 0 0 1 5 19.75v-7.73H3.59a.9.9 0 0 1-.58-1.59l8.35-6.95a1 1 0 0 1 .64-.23Z" />
    </svg>
  );
}

function PaymentsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 8.5h14" />
      <path d="m15.5 5 3.5 3.5-3.5 3.5" />
      <path d="M19 15.5H5" />
      <path d="M8.5 12 5 15.5 8.5 19" />
    </svg>
  );
}

function InsightsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 20v-5a1.75 1.75 0 0 1 3.5 0v5" />
      <path d="M10.25 20v-9.5a1.75 1.75 0 0 1 3.5 0V20" />
      <path d="M16 20v-14a1.75 1.75 0 0 1 3.5 0v14" />
    </svg>
  );
}

function ProfileIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="7.5" r="3.5" />
      <path d="M5.5 19.5a6.5 6.5 0 0 1 13 0" />
    </svg>
  );
}

function QrScanIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.75 7.5V4.5a1.75 1.75 0 0 1 1.75-1.75h3" />
      <path d="M16.5 2.75h3a1.75 1.75 0 0 1 1.75 1.75v3" />
      <path d="M2.75 16.5v3a1.75 1.75 0 0 0 1.75 1.75h3" />
      <path d="M16.5 21.25h3a1.75 1.75 0 0 0 1.75-1.75v-3" />
      <rect x="6.75" y="6.75" width="3.9" height="3.9" rx="0.7" />
      <rect x="13.35" y="6.75" width="3.9" height="3.9" rx="0.7" />
      <rect x="6.75" y="13.35" width="3.9" height="3.9" rx="0.7" />
      <path d="M13.35 13.35h1.85v1.85h-1.85z" fill="currentColor" stroke="none" />
      <path d="M17.25 13.35v3.9h-3.9" />
    </svg>
  );
}

const ICONS: Record<NavIconKey, (className: string) => ReactNode> = {
  home: (className) => <HomeIcon className={className} />,
  payments: (className) => <PaymentsIcon className={className} />,
  insights: (className) => <InsightsIcon className={className} />,
  profile: (className) => <ProfileIcon className={className} />,
};

function NavItem({ item, active }: { item: (typeof DASHBOARD_NAV)[number]; active: boolean }) {
  const { t } = useI18n();
  return (
    <div className="flex flex-1 justify-center">
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group inline-flex flex-col items-center justify-center gap-1 rounded-[18px] px-3 py-1.5 text-[11px] font-medium tracking-[-0.01em] transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#114FAC] sm:flex-row sm:gap-2.5 sm:px-7 sm:py-2.5 sm:text-[14px]",
          active
            ? "bg-[#114FAC] text-white shadow-[0_6px_18px_rgba(17,79,172,0.28)]"
            : "text-[#4E5D7E] hover:bg-[#F3F6FB] hover:text-[#172B4D]"
        )}
      >
        <span
          className={cn(
            "inline-flex shrink-0 transition-colors",
            active ? "text-white" : "text-[#5A77AD] group-hover:text-[#114FAC]"
          )}
        >
          {ICONS[item.icon]("size-5 sm:size-[22px]")}
        </span>
        <span>{t(`nav.${item.icon}`)}</span>
      </Link>
    </div>
  );
}

/**
 * Fixed bottom navigation with a raised centre "Accept Payment" button.
 */
export function BottomNav() {
  const pathname = usePathname();
  const { openDialog } = useDashboard();
  const { t } = useI18n();
  const [left, right] = [DASHBOARD_NAV.slice(0, 2), DASHBOARD_NAV.slice(2)];

  return (
    <nav
      aria-label={t("nav.label")}
      className="fixed inset-x-0 bottom-0 z-40 rounded-t-[28px] bg-[#FAFBFE]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_28px_rgba(23,43,77,0.06)] backdrop-blur"
    >
      <div className="mx-auto flex max-w-[1760px] items-center gap-1 px-2 py-2 sm:gap-3 sm:px-6 sm:py-2.5 lg:px-8 2xl:px-12">
        {left.map((item) => (
          <NavItem key={item.href} item={item} active={pathname.startsWith(item.href)} />
        ))}

        <div className="flex flex-none justify-center px-1 sm:px-3">
          <button
            type="button"
            onClick={() => openDialog("accept")}
            aria-label={t("nav.accept")}
            className="-mt-9 grid size-15 place-items-center rounded-full bg-[#FE8436] text-white transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#114FAC] focus-visible:ring-offset-2 sm:-mt-10 sm:size-[72px]"
          >
            <QrScanIcon className="size-8 sm:size-10" />
          </button>
        </div>

        {right.map((item) => (
          <NavItem key={item.href} item={item} active={pathname.startsWith(item.href)} />
        ))}
      </div>
    </nav>
  );
}
