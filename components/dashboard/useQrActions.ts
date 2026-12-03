"use client";

import { useRef } from "react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { downloadSvgAsPng, shareOrCopy } from "@/lib/dashboard/browser";
import { formatTaka } from "@/lib/format";

/** Download / share handlers for a rendered QR code. Attach `qrRef` to <QrCodeGraphic ref>. */
export function useQrActions(amount?: number) {
  const { merchant, toast } = useDashboard();
  const qrRef = useRef<SVGSVGElement>(null);

  const download = async () => {
    if (!qrRef.current) return;
    try {
      const caption = [merchant.storeName, `Merchant ID: ${merchant.merchantId}`];
      if (amount) caption.push(`Amount: ${formatTaka(amount)}`);
      await downloadSvgAsPng(qrRef.current, `protipay-qr-${merchant.merchantId}.png`, caption);
      toast("QR code downloaded");
    } catch {
      toast("Couldn't download the QR code. Please try again.", "error");
    }
  };

  const share = async () => {
    const text = amount
      ? `Pay ${formatTaka(amount)} to ${merchant.storeName} with ProtiPay. Merchant ID: ${merchant.merchantId}`
      : `Pay ${merchant.storeName} with ProtiPay. Merchant ID: ${merchant.merchantId}`;
    const result = await shareOrCopy({ title: `${merchant.storeName} · ProtiPay`, text });
    if (result === "copied") toast("Payment details copied to clipboard", "info");
    if (result === "failed") toast("Sharing isn't available in this browser.", "error");
  };

  return { qrRef, download, share };
}
