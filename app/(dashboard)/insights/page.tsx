import type { Metadata } from "next";

import { InsightsView } from "@/components/dashboard/views/InsightsView";

export const metadata: Metadata = { title: "Insights" };

export default function InsightsPage() {
  return <InsightsView />;
}
