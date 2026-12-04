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
import { useI18n } from "@/components/i18n/LanguageProvider";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import type { AppNotification, NotificationKind, ProfileTab } from "@/lib/constants/dashboard";
import type { MessageKey } from "@/lib/i18n/messages";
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

/** Renders a stored notification (message key + raw values) in the current language. */
function useNotificationText() {
  const { t, fmt } = useI18n();
  return (n: AppNotification) => {
    const p = n.params ?? {};
    const params = {
      ...p,
      ...(typeof p.amount === "number" ? { amount: fmt.taka(p.amount) } : {}),
      ...(typeof p.topic === "string" ? { topic: t(`help.topic.${p.topic}` as MessageKey) } : {}),
    };
    return {
      title: t(`notif.${n.key}.title` as MessageKey, params),
      body: t(`notif.${n.key}.body` as MessageKey, params),
    };
  };
}

function NotificationsMenu() {
  const { notifications, unreadCount, markRead, markAllRead, clearNotifications } = useDashboard();
  const { open, toggle, ref, triggerRef } = usePopover();
  const { t, fmt } = useI18n();
  const text = useNotificationText();

  return (
    <div ref={ref} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={unreadCount ? t("notif.unreadCount", { n: unreadCount }) : t("notif.title")}
        className={cn(
          "relative grid size-11 place-items-center rounded-full text-deep-cobalt transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal",
          open && "bg-white"
        )}
      >
        <Bell className="size-6" strokeWidth={1.75} />
        {unreadCount > 0 && (
          <span className="absolute right-1 top-1 grid min-w-4.5 place-items-center rounded-full bg-tangerine px-1 text-[10px] font-bold leading-4.5 text-white ring-2 ring-canvas animate-pop-in">
            {fmt.num(unreadCount)}
          </span>
        )}
      </button>

      {open && (
        <div role="dialog" aria-label={t("notif.title")} className={cn(popoverPanel, "w-[min(22rem,calc(100vw-2rem))] -right-14 sm:right-0")}>
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="font-bold text-deep-cobalt">{t("notif.title")}</p>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="-my-1.5 min-h-11 rounded-lg px-3 text-xs font-semibold text-royal hover:bg-royal/8"
              >
                {t("notif.markAll")}
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <Bell className="mx-auto size-8 text-deep-cobalt/25" />
              <p className="mt-2 text-sm text-muted-foreground">{t("notif.empty")}</p>
            </div>
          ) : (
            <ul className="max-h-[min(24rem,60vh)] overflow-y-auto py-1">
              {notifications.map((n) => {
                const Icon = KIND_ICONS[n.kind];
                const { title, body } = text(n);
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
                            {title}
                          </span>
                          {!n.read && <span className="size-2 shrink-0 rounded-full bg-tangerine" aria-label={t("notif.unread")} />}
                        </span>
                        <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{body}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          {fmt.relative(n.timestamp)}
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
                {t("notif.clear")}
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
  const { t } = useI18n();

  const links: { tab: ProfileTab; icon: LucideIcon }[] = [
    { tab: "profile", icon: UserRound },
    { tab: "store", icon: Store },
    { tab: "security", icon: ShieldCheck },
    { tab: "help", icon: CircleHelp },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-2 rounded-full bg-white p-1.5 shadow-[0_4px_14px_rgba(23,43,77,0.06)] transition-colors hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
      >
        <StoreAvatar className="size-9" iconClassName="size-5" />
        <span className="hidden max-w-40 truncate text-sm font-semibold text-deep-cobalt sm:inline">
          {merchant.storeName}
        </span>
        <ChevronDown className={cn("mr-1.5 hidden size-4 text-deep-cobalt transition-transform duration-200 sm:block", open && "rotate-180")} />
      </button>

      {open && (
        <div role="menu" className={cn(popoverPanel, "w-64 p-2")}>
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <StoreAvatar className="size-11" iconClassName="size-6" />
            <div className="min-w-0">
              <p className="truncate font-bold text-deep-cobalt">{merchant.storeName}</p>
              <p className="text-xs text-muted-foreground">{t("header.storeId", { id: merchant.merchantId })}</p>
            </div>
          </div>
          <div className="my-1 h-px bg-border" />
          {links.map(({ tab, icon: Icon }) => (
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
              <Icon className="size-4.5 text-royal" /> {t(`profile.menu.${tab}`)}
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
            <LogOut className="size-4.5" /> {t("profile.logout")}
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
    <header className="mx-auto flex w-full max-w-[1760px] items-center justify-between gap-2 px-3 pt-3 sm:gap-4 sm:px-6 lg:px-8 2xl:px-12">
      <BrandLogo href="/dashboard" size="navbar" priority />
      <div className="flex items-center gap-1.5 sm:gap-4">
        <LanguageToggle />
        <NotificationsMenu />
        <StoreMenu />
      </div>
    </header>
  );
}
