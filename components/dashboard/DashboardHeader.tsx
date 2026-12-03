"use client";

import {
  BadgePercent,
  Bell,
  CheckCheck,
  ChevronDown,
  CircleHelp,
  FileBarChart2,
  LogOut,
  ShieldCheck,
  Store,
  UserRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { StoreAvatar } from "@/components/dashboard/StoreAvatar";
import { useGoToProfileTab } from "@/components/dashboard/useProfileNav";
import { usePopover } from "@/components/dashboard/usePopover";
import { MOCK_NOW, type NotificationKind, type ProfileTab } from "@/lib/constants/dashboard";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/utils";

const KIND_ICONS: Record<NotificationKind, LucideIcon> = {
  payment: Wallet,
  settlement: CheckCheck,
  offer: BadgePercent,
  report: FileBarChart2,
  security: ShieldCheck,
};

const popoverPanel =
  "absolute right-0 top-[calc(100%+10px)] z-50 origin-top-right rounded-2xl bg-white shadow-[0_16px_50px_rgba(23,43,77,0.18)] ring-1 ring-black/5 animate-pop-in";

function NotificationsMenu() {
  const { notifications, unreadCount, markRead, markAllRead, clearNotifications } = useDashboard();
  const { open, toggle, ref, triggerRef } = usePopover();

  return (
    <div ref={ref} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications"}
        className={cn(
          "relative grid size-11 place-items-center rounded-full text-deep-cobalt transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal",
          open && "bg-white"
        )}
      >
        <Bell className="size-6" strokeWidth={1.75} />
        {unreadCount > 0 && (
          <span className="absolute right-1 top-1 grid min-w-4.5 place-items-center rounded-full bg-tangerine px-1 text-[10px] font-bold leading-4.5 text-white ring-2 ring-canvas animate-pop-in">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div role="dialog" aria-label="Notifications" className={cn(popoverPanel, "w-[min(22rem,calc(100vw-2rem))] -right-14 sm:right-0")}>
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="font-bold text-deep-cobalt">Notifications</p>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="-my-1.5 min-h-11 rounded-lg px-3 text-xs font-semibold text-royal hover:bg-royal/8"
              >
                Mark all as read
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <Bell className="mx-auto size-8 text-deep-cobalt/25" />
              <p className="mt-2 text-sm text-muted-foreground">You&apos;re all caught up.</p>
            </div>
          ) : (
            <ul className="max-h-[min(24rem,60vh)] overflow-y-auto py-1">
              {notifications.map((n) => {
                const Icon = KIND_ICONS[n.kind];
                return (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => markRead(n.id)}
                      className={cn(
                        "flex w-full gap-3 px-4 py-3 text-left transition-colors hover:bg-canvas",
                        !n.read && "bg-royal/4"
                      )}
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-royal/8 text-royal">
                        <Icon className="size-4.5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className={cn("text-sm text-deep-cobalt", !n.read ? "font-bold" : "font-medium")}>
                            {n.title}
                          </span>
                          {!n.read && <span className="size-2 shrink-0 rounded-full bg-tangerine" aria-label="unread" />}
                        </span>
                        <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{n.body}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          {formatRelative(n.timestamp, MOCK_NOW)}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {notifications.length > 0 && (
            <div className="border-t border-border p-2">
              <button
                type="button"
                onClick={clearNotifications}
                className="w-full rounded-xl py-2 text-sm font-semibold text-muted-foreground hover:bg-canvas hover:text-deep-cobalt"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function StoreMenu() {
  const { merchant, openDialog } = useDashboard();
  const { open, toggle, setOpen, ref, triggerRef } = usePopover();
  const close = () => setOpen(false);

  const goTo = useGoToProfileTab();

  const links: { tab: ProfileTab; label: string; icon: LucideIcon }[] = [
    { tab: "profile", label: "My Profile", icon: UserRound },
    { tab: "store", label: "Store Details", icon: Store },
    { tab: "security", label: "Security", icon: ShieldCheck },
    { tab: "help", label: "Help & Support", icon: CircleHelp },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 shadow-[0_4px_14px_rgba(23,43,77,0.06)] transition-colors hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
      >
        <StoreAvatar className="size-9" iconClassName="size-5" />
        <span className="hidden max-w-40 truncate text-sm font-semibold text-deep-cobalt sm:inline">
          {merchant.storeName}
        </span>
        <ChevronDown className={cn("size-4 text-deep-cobalt transition-transform duration-200", open && "rotate-180")} />
      </button>

      {open && (
        <div role="menu" className={cn(popoverPanel, "w-64 p-2")}>
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <StoreAvatar className="size-11" iconClassName="size-6" />
            <div className="min-w-0">
              <p className="truncate font-bold text-deep-cobalt">{merchant.storeName}</p>
              <p className="text-xs text-muted-foreground">ID: {merchant.merchantId}</p>
            </div>
          </div>
          <div className="my-1 h-px bg-border" />
          {links.map(({ tab, label, icon: Icon }) => (
            <button
              key={tab}
              type="button"
              role="menuitem"
              onClick={() => {
                close();
                goTo(tab);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-deep-cobalt transition-colors hover:bg-canvas"
            >
              <Icon className="size-4.5 text-royal" /> {label}
            </button>
          ))}
          <div className="my-1 h-px bg-border" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              close();
              openDialog("logout");
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-tangerine-ink transition-colors hover:bg-tangerine/10"
          >
            <LogOut className="size-4.5" /> Log Out
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Top bar for merchant screens: logo, notifications, and the store menu.
 */
export function DashboardHeader() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 pt-3 sm:px-6 lg:px-8">
      <BrandLogo href="/dashboard" size="navbar" priority />
      <div className="flex items-center gap-2 sm:gap-4">
        <NotificationsMenu />
        <StoreMenu />
      </div>
    </header>
  );
}
