"use client";

import { useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";

import { PROFILE_TABS, type ProfileTab } from "@/lib/constants/dashboard";

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/** Current profile tab, read from the URL hash (e.g. /profile#security). */
export function useProfileTab(): ProfileTab {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => ""
  );
  return (PROFILE_TABS as readonly string[]).includes(hash) ? (hash as ProfileTab) : "profile";
}

/** Navigates to a profile tab, from the profile page or anywhere else. */
export function useGoToProfileTab() {
  const router = useRouter();
  const pathname = usePathname();
  return (tab: ProfileTab) => {
    if (pathname === "/profile") {
      window.location.hash = tab;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push(`/profile#${tab}`);
    }
  };
}
