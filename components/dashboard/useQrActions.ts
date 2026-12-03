"use client";

import { useRef } from "react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { downloadSvgAsPng, shareOrCopy } from "@/lib/dashboard/browser";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { formatTaka } from "@/lib/format";

/** Download / share handlers for a rendered QR code. Attach `qrRef` to <QrCodeGraphic ref>. */
export function useQrActions(amount?: number) {
  const { merchant, toast } = useDashboard();
  const { t, fmt } = useI18n();
  const qrRef = useRef<SVGSVGElement>(null);

  const download = async () => {
    if (!qrRef.current) return;
    try {
      // The image caption stays in English: canvas can't rely on a Bangla font being installed.
      const caption = [merchant.storeName, `Merchant ID: ${merchant.merchantId}`];
      if (amount) caption.push(`Amount: ${formatTaka(amount)}`);
      await downloadSvgAsPng(qrRef.current, `protipay-qr-${merchant.merchantId}.png`, caption);
      toast(t("qr.downloaded"));
    } catch {
      toast(t("qr.downloadFailed"), "error");
    }
  };

  const share = async () => {
    const text = amount
      ? t("qr.shareAmount", { amount: fmt.taka(amount), store: merchant.storeName, id: merchant.merchantId })
      : t("qr.share", { store: merchant.storeName, id: merchant.merchantId });
    const result = await shareOrCopy({ title: `${merchant.storeName} · ProtiPay`, text });
    if (result === "copied") toast(t("qr.copied"), "info");
    if (result === "failed") toast(t("qr.shareFailed"), "error");
  };

  return { qrRef, download, share };
}
