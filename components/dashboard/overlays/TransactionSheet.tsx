"use client";

import * as SheetPrimitive from "@radix-ui/react-dialog";
import { Clock3, Copy, Download, X } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton } from "@/components/dashboard/form";
import { IconTile, PAYMENT_TYPE_ICONS, StatusBadge } from "@/components/dashboard/primitives";
import { copyText, downloadText } from "@/lib/dashboard/browser";
import { receiptText } from "@/lib/dashboard/export";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

/**
 * Slide-over with full details of one transaction.
 */
export function TransactionSheet() {
  const { selectedTxn: t, openTransaction, merchant, toast } = useDashboard();
  const i18n = useI18n();
  const { t: tr, fmt, note, settle } = i18n;

  return (
    <SheetPrimitive.Root open={!!t} onOpenChange={(o) => !o && openTransaction(null)}>
      <SheetPrimitive.Portal>
        <SheetPrimitive.Overlay className="fixed inset-0 z-50 bg-deep-cobalt/40 backdrop-blur-[2px] data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
        <SheetPrimitive.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col overflow-y-auto bg-white p-6 shadow-2xl outline-none data-[state=closed]:animate-slide-out-right data-[state=open]:animate-slide-in-right">
          {t && (
            <>
              <div className="flex items-center justify-between">
                <SheetPrimitive.Title className="text-lg font-bold text-deep-cobalt">{tr("sheet.title")}</SheetPrimitive.Title>
                <SheetPrimitive.Close className="-mr-2 grid size-11 place-items-center rounded-full text-deep-cobalt/60 hover:bg-canvas hover:text-deep-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal">
                  <X className="size-5" />
                  <span className="sr-only">{tr("common.close")}</span>
                </SheetPrimitive.Close>
              </div>
              <SheetPrimitive.Description className="sr-only">
                {tr(`ptype.${t.type}`)} {t.id}
              </SheetPrimitive.Description>

              <div className="mt-6 flex flex-col items-center rounded-3xl bg-canvas p-6 text-center">
                <IconTile icon={PAYMENT_TYPE_ICONS[t.type]} tone={t.direction === "out" ? "orange" : "blue"} />
                <p className={cn("mt-4 text-4xl font-extrabold tabular-nums", t.direction === "out" ? "text-tangerine-ink" : "text-deep-cobalt")}>
                  {t.direction === "out" ? "−" : ""}
                  {fmt.taka(t.amount)}
                </p>
                <p className="mt-1 font-medium text-muted-foreground">{tr(`ptype.${t.type}`)}</p>
                <div className="mt-3">
                  <StatusBadge status={t.status} />
                </div>
              </div>

              {t.status === "pending" && (
                <p className="mt-4 flex items-start gap-2 rounded-2xl bg-amber-50 p-3 text-sm text-amber-800">
                  <Clock3 className="mt-0.5 size-4 shrink-0" />
                  {tr("sheet.pendingNote", { method: settle(merchant.settlementMethod) })}
                </p>
              )}

              <dl className="mt-6 divide-y divide-border text-[15px]">
                {[
                  [tr("sheet.ref"), t.id],
                  [tr("sheet.date"), fmt.dateTime(t.timestamp)],
                  [tr("sheet.direction"), t.direction === "in" ? tr("sheet.in") : tr("sheet.out")],
                  [tr("sheet.store"), merchant.storeName],
                  ...(t.note ? [[tr("sheet.note"), note(t) ?? t.note]] : []),
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-right font-semibold text-deep-cobalt">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
                <ActionButton
                  variant="secondary"
                  onClick={async () => toast((await copyText(t.id)) ? tr("sheet.copied") : tr("common.copyFailed"), "info")}
                >
                  <Copy className="size-4" /> {tr("sheet.copyId")}
                </ActionButton>
                <ActionButton
                  onClick={() => {
                    downloadText(receiptText(t, merchant, i18n), `receipt-${t.id}.txt`);
                    toast(tr("sheet.receiptDone"));
                  }}
                >
                  <Download className="size-4" /> {tr("sheet.receipt")}
                </ActionButton>
              </div>
            </>
          )}
        </SheetPrimitive.Content>
      </SheetPrimitive.Portal>
    </SheetPrimitive.Root>
  );
}
