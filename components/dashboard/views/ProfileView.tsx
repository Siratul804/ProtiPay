"use client";

import { useRef } from "react";
import { CircleHelp, Copy, LogOut, Pencil, ShieldCheck, Store, Trash2, UserRound, type LucideIcon } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { Storefront } from "@/components/dashboard/illustrations";
import { HelpTab, ProfileInfoTab, SecurityTab, StoreDetailsTab } from "@/components/dashboard/profile/ProfileTabs";
import { useGoToProfileTab, useProfileTab } from "@/components/dashboard/useProfileNav";
import type { ProfileTab } from "@/lib/constants/dashboard";
import { copyText, fileToAvatar } from "@/lib/dashboard/browser";
import { cn } from "@/lib/utils";

const MENU: { tab: ProfileTab; label: string; icon: LucideIcon; title: string; description: string }[] = [
  { tab: "profile", label: "My Profile", icon: UserRound, title: "My Profile", description: "Manage your personal information and account settings." },
  { tab: "store", label: "Store Details", icon: Store, title: "Store Details", description: "Your QR code, opening hours and where payments are settled." },
  { tab: "security", label: "Security", icon: ShieldCheck, title: "Security", description: "Keep your account and money safe." },
  { tab: "help", label: "Help & Support", icon: CircleHelp, title: "Help & Support", description: "Answers to common questions, or talk to our team." },
];

const MAX_PHOTO_MB = 5;

function AvatarEditor() {
  const { merchant, updateMerchant, toast } = useDashboard();
  const inputRef = useRef<HTMLInputElement>(null);

  const onFile = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast("Please choose an image file.", "error");
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) return toast(`Image must be under ${MAX_PHOTO_MB} MB.`, "error");
    try {
      updateMerchant({ avatar: await fileToAvatar(file) });
      toast("Store photo updated");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Couldn't use that image.", "error");
    }
  };

  return (
    <div className="relative">
      <div className="relative size-32 overflow-hidden rounded-full bg-royal ring-4 ring-white shadow-md">
        {merchant.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element -- local data URL
          <img src={merchant.avatar} alt={`${merchant.storeName} photo`} className="size-full object-cover animate-fade-in" />
        ) : (
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[42%] scale-[0.48]">
            <Storefront />
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        aria-label="Change store photo"
        className="absolute -bottom-1 -right-1 grid size-10 place-items-center rounded-full bg-white text-royal shadow-md transition-transform hover:scale-110 active:scale-95"
      >
        <Pencil className="size-4" />
      </button>
      {merchant.avatar && (
        <button
          type="button"
          onClick={() => {
            updateMerchant({ avatar: undefined });
            toast("Store photo removed", "info");
          }}
          aria-label="Remove store photo"
          className="absolute -bottom-1 -left-1 grid size-10 place-items-center rounded-full bg-white text-tangerine-ink shadow-md transition-transform hover:scale-110 active:scale-95"
        >
          <Trash2 className="size-4" />
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          void onFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </div>
  );
}

export function ProfileView() {
  const { merchant, openDialog, toast } = useDashboard();
  const tab = useProfileTab();
  const goTo = useGoToProfileTab();
  const active = MENU.find((m) => m.tab === tab) ?? MENU[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start">
      <aside className="overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgba(23,43,77,0.06)] lg:sticky lg:top-6">
        <div className="flex flex-col items-center bg-linear-to-b from-royal/8 to-royal/3 px-6 pb-6 pt-8 text-center">
          <AvatarEditor />
          <h2 className="mt-4 text-2xl font-extrabold text-deep-cobalt">{merchant.storeName}</h2>
          <button
            type="button"
            onClick={async () => toast((await copyText(merchant.merchantId)) ? "Merchant ID copied" : "Couldn't copy", "info")}
            className="group mt-1 inline-flex items-center gap-1.5 rounded-lg px-2 py-0.5 text-sm text-deep-cobalt/80 hover:bg-white/70"
          >
            Merchant ID: {merchant.merchantId}
            <Copy className="size-3.5 opacity-50 transition-opacity group-hover:opacity-100" />
          </button>
        </div>

        <nav aria-label="Account" className="flex gap-1 overflow-x-auto p-4 lg:flex-col">
          {MENU.map(({ tab: t, label, icon: Icon }) => (
            <button
              key={t}
              type="button"
              onClick={() => goTo(t)}
              aria-current={tab === t ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold transition-colors lg:gap-4",
                tab === t ? "bg-royal/10 text-deep-cobalt" : "text-deep-cobalt hover:bg-canvas"
              )}
            >
              <Icon className="size-6 text-royal" strokeWidth={1.75} />
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => openDialog("logout")}
            className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold text-tangerine-ink transition-colors hover:bg-tangerine/10 lg:gap-4"
          >
            <LogOut className="size-6" strokeWidth={1.75} />
            Log Out
          </button>
        </nav>
      </aside>

      <div key={tab} className="flex flex-col gap-6 animate-page-in">
        <div>
          <h1 className="text-3xl font-extrabold text-deep-cobalt sm:text-4xl">{active.title}</h1>
          <p className="mt-1 text-muted-foreground">{active.description}</p>
        </div>
        {tab === "profile" && <ProfileInfoTab />}
        {tab === "store" && <StoreDetailsTab />}
        {tab === "security" && <SecurityTab />}
        {tab === "help" && <HelpTab />}
      </div>
    </div>
  );
}
