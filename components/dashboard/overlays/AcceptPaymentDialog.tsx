"use client";

import { useState } from "react";
import { CheckCircle2, Download, Share2, Zap } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton, AmountInput, Field } from "@/components/dashboard/form";
import { QrCodeGraphic } from "@/components/dashboard/QrCodeGraphic";
import { useQrActions } from "@/components/dashboard/useQrActions";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { Dialog, DialogContent } from "@/components/ui/dialog";

function AcceptPaymentBody({ onClose }: { onClose: () => void }) {
  const { merchant, addTransaction, notify, toast } = useDashboard();
  const { t, fmt } = useI18n();
  const [amount, setAmount] = useState("");
  const [received, setReceived] = useState<number | null>(null);
  const value = Number(amount) || undefined;
  const { qrRef, download, share } = useQrActions(value);

  const simulate = () => {
    const paid = value ?? Math.round((200 + Math.random() * 2300) / 50) * 50;
    addTransaction({ type: "qr", amount: paid, direction: "in", status: "received" });
    notify("payment", "paymentReceived", { amount: paid });
    toast(t("accept.toast", { amount: fmt.taka(paid) }));
    setReceived(paid);
  };

  if (received !== null) {
    return (
      <div className="flex flex-col items-center py-4 text-center animate-pop-in">
        <span className="grid size-20 place-items-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="size-12" strokeWidth={1.75} />
        </span>
        <p className="mt-4 text-3xl font-extrabold text-deep-cobalt">{fmt.taka(received)}</p>
        <p className="mt-1 text-muted-foreground">{t("accept.success")}</p>
        <div className="mt-6 grid w-full grid-cols-2 gap-3">
          <ActionButton
            variant="secondary"
            onClick={() => {
              setReceived(null);
              setAmount("");
            }}
          >
            {t("accept.another")}
          </ActionButton>
          <ActionButton onClick={onClose}>{t("common.done")}</ActionButton>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <Field label={t("accept.amount")} hint={t("accept.amountHint")}>
        {(p) => <AmountInput {...p} value={amount} onChange={setAmount} placeholder="0" />}
      </Field>

      <div className="flex flex-col items-center rounded-2xl bg-canvas p-5">
        <div className="rounded-2xl bg-white p-3 shadow-sm">
          <QrCodeGraphic ref={qrRef} value={`${merchant.merchantId}:${amount}`} className="size-44" />
        </div>
        <p className="mt-3 font-bold text-deep-cobalt">{merchant.storeName}</p>
        <p className="text-sm text-muted-foreground">
          {value ? t("accept.scanToPay", { amount: fmt.taka(value) }) : t("accept.scanAny")}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ActionButton variant="secondary" onClick={download}>
          <Download className="size-4" /> {t("common.download")}
        </ActionButton>
        <ActionButton variant="secondary" onClick={share}>
          <Share2 className="size-4" /> {t("common.share")}
        </ActionButton>
      </div>

      <div className="rounded-2xl border border-dashed border-tangerine/50 bg-tangerine/5 p-4">
        <p className="text-sm text-deep-cobalt">
          <span className="font-semibold">{t("accept.demo")}</span> {t("accept.demoBody")}
        </p>
        <ActionButton variant="orange" className="mt-3 w-full" onClick={simulate}>
          <Zap className="size-4" /> {t("accept.simulate")}
        </ActionButton>
      </div>
    </div>
  );
}

export function AcceptPaymentDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { t } = useI18n();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={t("accept.title")} description={t("accept.desc")}>
        <AcceptPaymentBody onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
