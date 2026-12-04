import type { Metadata } from "next";

import { SplashScreen } from "@/components/brand/SplashScreen";
import { BottomNav } from "@/components/dashboard/BottomNav";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardProvider } from "@/components/dashboard/DashboardProvider";
import { Overlays } from "@/components/dashboard/overlays/Overlays";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";

export const metadata: Metadata = {
  title: { default: "Dashboard — ProtiPay", template: "%s — ProtiPay" },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <DashboardProvider>
        <SplashScreen />
        <div className="min-h-screen bg-canvas">
          <DashboardHeader />
          <main className="mx-auto w-full max-w-[1760px] px-4 pb-36 pt-4 sm:px-6 lg:px-8 2xl:px-12">{children}</main>
          <BottomNav />
          <Overlays />
        </div>
      </DashboardProvider>
    </LanguageProvider>
  );
}
