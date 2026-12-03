"use client";

import { useState } from "react";
import { CheckCircle2, Download, Share2, Zap } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton, AmountInput, Field } from "@/components/dashboard/form";
import { QrCodeGraphic } from "@/components/dashboard/QrCodeGraphic";
import { useQrActions } from "@/components/dashboard/useQrActions";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { formatTaka } from "@/lib/format";

function AcceptPaymentBody({ onClose }: { onClose: () => void }) {
  const { merchant, addTransaction, notify, toast } = useDashboard();
  const [amount, setAmount] = useState("");
  const [received, setReceived] = useState<number | null>(null);
  const value = Number(amount) || undefined;
  const { qrRef, download, share } = useQrActions(value);

  const simulate = () => {
    const paid = value ?? Math.round((200 + Math.random() * 2300) / 50) * 50;
    addTransaction({ type: "qr", amount: paid, direction: "in", status: "received" });
    notify("payment", "Payment received", `${formatTaka(paid)} received via QR from a customer.`);
    toast(`${formatTaka(paid)} received via QR`);
    setReceived(paid);
  };

  if (received !== null) {
    return (
      <div className="flex flex-col items-center py-4 text-center animate-pop-in">
        <span className="grid size-20 place-items-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="size-12" strokeWidth={1.75} />
        </span>
        <p className="mt-4 text-3xl font-extrabold text-deep-cobalt">{formatTaka(received)}</p>
        <p className="mt-1 text-muted-foreground">Payment received successfully</p>
        <div className="mt-6 grid w-full grid-cols-2 gap-3">
          <ActionButton
            variant="secondary"
            onClick={() => {
              setReceived(null);
              setAmount("");
            }}
          >
            Accept another
          </ActionButton>
          <ActionButton onClick={onClose}>Done</ActionButton>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <Field label="Amount (optional)" hint="Leave empty to let the customer enter the amount.">
        {(p) => <AmountInput {...p} value={amount} onChange={setAmount} placeholder="0" />}
      </Field>

      <div className="flex flex-col items-center rounded-2xl bg-canvas p-5">
        <div className="rounded-2xl bg-white p-3 shadow-sm">
          <QrCodeGraphic ref={qrRef} value={`${merchant.merchantId}:${amount}`} className="size-44" />
        </div>
        <p className="mt-3 font-bold text-deep-cobalt">{merchant.storeName}</p>
        <p className="text-sm text-muted-foreground">
          {value ? `Scan to pay ${formatTaka(value)}` : "Scan with any bKash, Nagad or bank app"}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ActionButton variant="secondary" onClick={download}>
          <Download className="size-4" /> Download
        </ActionButton>
        <ActionButton variant="secondary" onClick={share}>
          <Share2 className="size-4" /> Share
        </ActionButton>
      </div>

      <div className="rounded-2xl border border-dashed border-tangerine/50 bg-tangerine/5 p-4">
        <p className="text-sm text-deep-cobalt">
          <span className="font-semibold">Demo mode:</span> pretend a customer just scanned this code.
        </p>
        <ActionButton variant="orange" className="mt-3 w-full" onClick={simulate}>
          <Zap className="size-4" /> Simulate customer payment
        </ActionButton>
      </div>
    </div>
  );
}

export function AcceptPaymentDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title="Accept Payment" description="Show this QR code to your customer.">
        <AcceptPaymentBody onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
