import type { Metadata } from "next";

import { HomeView } from "@/components/dashboard/views/HomeView";

export const metadata: Metadata = { title: "Home" };

export default function DashboardHomePage() {
  return <HomeView />;
}
