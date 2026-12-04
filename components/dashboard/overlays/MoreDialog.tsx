"use client";

import { useState } from "react";
import { CircleHelp, FileDown, RotateCcw, Share2, ShieldCheck, Store, type LucideIcon } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton } from "@/components/dashboard/form";
import { useGoToProfileTab } from "@/components/dashboard/useProfileNav";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { transactionsInPeriod } from "@/lib/dashboard/analytics";
import { downloadText, shareOrCopy } from "@/lib/dashboard/browser";
import { transactionsToCsv } from "@/lib/dashboard/export";

function MoreBody({ onClose }: { onClose: () => void }) {
  const goToTab = useGoToProfileTab();
  const { transactions, merchant, resetDemo, toast } = useDashboard();
  const { t } = useI18n();
  const [confirmReset, setConfirmReset] = useState(false);

  const go = (tab: "store" | "security" | "help") => {
    onClose();
    goToTab(tab);
  };

  const items: { label: string; icon: LucideIcon; onClick: () => void }[] = [
    {
      label: t("more.statement"),
      icon: FileDown,
      onClick: () => {
        downloadText(transactionsToCsv(transactionsInPeriod(transactions, "month")), "protipay-statement-nov-2026.csv", "text/csv");
        toast(t("more.statementDone"));
      },
    },
    {
      label: t("more.shareStore"),
      icon: Share2,
      onClick: async () => {
        const r = await shareOrCopy({
          title: `${merchant.storeName} · ProtiPay`,
          text: t("qr.share", { store: merchant.storeName, id: merchant.merchantId }),
        });
        if (r === "copied") toast(t("more.shareCopied"), "info");
      },
    },
    { label: t("more.storeDetails"), icon: Store, onClick: () => go("store") },
    { label: t("more.security"), icon: ShieldCheck, onClick: () => go("security") },
    { label: t("more.help"), icon: CircleHelp, onClick: () => go("help") },
    { label: t("more.reset"), icon: RotateCcw, onClick: () => setConfirmReset(true) },
  ];

  if (confirmReset) {
    return (
      <div className="flex flex-col gap-4 animate-pop-in">
        <p className="text-deep-cobalt">
          {t("demo.resetWarn")}
        </p>
        <div className="grid grid-cols-2 gap-3">
          <ActionButton variant="secondary" onClick={() => setConfirmReset(false)}>
            {t("common.cancel")}
          </ActionButton>
          <ActionButton
            variant="danger"
            onClick={() => {
              resetDemo();
              toast(t("demo.resetDone"), "info");
              onClose();
            }}
          >
            {t("common.reset")}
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
  const { t } = useI18n();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={t("more.title")} description={t("more.desc")}>
        <MoreBody onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
