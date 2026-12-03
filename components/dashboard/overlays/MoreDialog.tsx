"use client";

import { useState } from "react";
import { CircleHelp, FileDown, RotateCcw, Share2, ShieldCheck, Store, type LucideIcon } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton } from "@/components/dashboard/form";
import { useGoToProfileTab } from "@/components/dashboard/useProfileNav";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { transactionsInPeriod } from "@/lib/dashboard/analytics";
import { downloadText, shareOrCopy } from "@/lib/dashboard/browser";
import { transactionsToCsv } from "@/lib/dashboard/export";

function MoreBody({ onClose }: { onClose: () => void }) {
  const goToTab = useGoToProfileTab();
  const { transactions, merchant, resetDemo, toast } = useDashboard();
  const [confirmReset, setConfirmReset] = useState(false);

  const go = (tab: "store" | "security" | "help") => {
    onClose();
    goToTab(tab);
  };

  const items: { label: string; icon: LucideIcon; onClick: () => void }[] = [
    {
      label: "Download statement",
      icon: FileDown,
      onClick: () => {
        downloadText(transactionsToCsv(transactionsInPeriod(transactions, "month")), "protipay-statement-nov-2026.csv", "text/csv");
        toast("Statement downloaded");
      },
    },
    {
      label: "Share my store",
      icon: Share2,
      onClick: async () => {
        const r = await shareOrCopy({
          title: `${merchant.storeName} · ProtiPay`,
          text: `Pay ${merchant.storeName} with ProtiPay. Merchant ID: ${merchant.merchantId}`,
        });
        if (r === "copied") toast("Store details copied to clipboard", "info");
      },
    },
    { label: "Store details", icon: Store, onClick: () => go("store") },
    { label: "Security", icon: ShieldCheck, onClick: () => go("security") },
    { label: "Help & Support", icon: CircleHelp, onClick: () => go("help") },
    { label: "Reset demo data", icon: RotateCcw, onClick: () => setConfirmReset(true) },
  ];

  if (confirmReset) {
    return (
      <div className="flex flex-col gap-4 animate-pop-in">
        <p className="text-deep-cobalt">
          This removes sales you recorded, profile edits and notification changes, and restores the original demo data.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <ActionButton variant="secondary" onClick={() => setConfirmReset(false)}>
            Cancel
          </ActionButton>
          <ActionButton
            variant="danger"
            onClick={() => {
              resetDemo();
              toast("Demo data reset", "info");
              onClose();
            }}
          >
            Reset
          </ActionButton>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-3">
      {items.map(({ label, icon: Icon, onClick }) => (
        <button
          key={label}
          type="button"
          onClick={onClick}
          className="flex flex-col items-center gap-2 rounded-2xl bg-canvas px-2 py-4 text-center text-xs font-semibold text-deep-cobalt transition-all hover:bg-royal/10 active:scale-[0.97] sm:text-sm"
        >
          <Icon className="size-7 text-royal" strokeWidth={1.75} />
          {label}
        </button>
      ))}
    </div>
  );
}

export function MoreDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title="More" description="Other tools for your business.">
        <MoreBody onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
