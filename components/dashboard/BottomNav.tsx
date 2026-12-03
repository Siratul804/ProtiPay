"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeftRight, BarChart3, Home, ScanLine, UserRound, type LucideIcon } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { DASHBOARD_NAV } from "@/lib/constants/dashboard";
import { cn } from "@/lib/utils";

const ICONS: Record<(typeof DASHBOARD_NAV)[number]["icon"], LucideIcon> = {
  home: Home,
  payments: ArrowLeftRight,
  insights: BarChart3,
  profile: UserRound,
};

function NavItem({ item, active }: { item: (typeof DASHBOARD_NAV)[number]; active: boolean }) {
  const Icon = ICONS[item.icon];
  const { t } = useI18n();
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-xs font-semibold transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal sm:flex-row sm:gap-3 sm:px-6 sm:py-3 sm:text-base",
        active ? "bg-royal text-white shadow-lg shadow-royal/25" : "text-deep-cobalt hover:bg-canvas"
      )}
    >
      <Icon className="size-5 sm:size-6" strokeWidth={1.75} />
      <span>{t(`nav.${item.icon}`)}</span>
    </Link>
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
      className="fixed inset-x-0 bottom-0 z-40 rounded-t-[28px] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(23,43,77,0.08)] backdrop-blur"
    >
      <div className="mx-auto flex max-w-[1760px] items-center gap-1 px-2 py-2 sm:gap-4 sm:px-6 sm:py-3 lg:px-8 2xl:px-12">
        {left.map((item) => (
          <NavItem key={item.href} item={item} active={pathname.startsWith(item.href)} />
        ))}

        <div className="flex flex-1 justify-center">
          <button
            type="button"
            onClick={() => openDialog("accept")}
            aria-label={t("nav.accept")}
            className="-mt-10 grid size-16 place-items-center rounded-full bg-[#ef6a35] text-white shadow-xl shadow-[#ef6a35]/40 ring-4 ring-white transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-royal sm:size-20"
          >
            <ScanLine className="size-7 sm:size-8" strokeWidth={2} />
          </button>
        </div>

        {right.map((item) => (
          <NavItem key={item.href} item={item} active={pathname.startsWith(item.href)} />
        ))}
      </div>
    </nav>
  );
}
