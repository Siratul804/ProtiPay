"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton, AmountInput, Field, TextInput } from "@/components/dashboard/form";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { MessageKey } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

type Kind = "cash" | "supplier";

const KINDS: { value: Kind; label: MessageKey; sub: MessageKey; icon: typeof ArrowDownLeft }[] = [
  { value: "cash", label: "record.cash", sub: "record.cashSub", icon: ArrowDownLeft },
  { value: "supplier", label: "record.expense", sub: "record.expenseSub", icon: ArrowUpRight },
];

function RecordSaleBody({ onDone }: { onDone: () => void }) {
  const { addTransaction, toast } = useDashboard();
  const { t, fmt } = useI18n();
  const [kind, setKind] = useState<Kind>("cash");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string>();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = Number(amount);
    if (!n) return setError(t("record.err.zero"));
    if (n > 999999) return setError(t("record.err.max", { max: fmt.taka(1000000) }));
    addTransaction({
      type: kind,
      amount: n,
      direction: kind === "cash" ? "in" : "out",
      status: "received",
      note: note.trim() || undefined,
    });
    toast(t(kind === "cash" ? "record.savedSale" : "record.savedExpense", { amount: fmt.taka(n) }));
    onDone();
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
      <div role="radiogroup" aria-label={t("record.type")} className="grid grid-cols-2 gap-3">
        {KINDS.map(({ value, label, sub, icon: Icon }) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={kind === value}
            onClick={() => setKind(value)}
            className={cn(
              "flex items-center gap-3 rounded-2xl border-2 p-3 text-left transition-all",
              kind === value ? "border-royal bg-royal/5" : "border-border hover:border-royal/40"
            )}
          >
            <span
              className={cn(
                "grid size-10 place-items-center rounded-xl",
                value === "cash" ? "bg-success/10 text-success" : "bg-tangerine/15 text-tangerine-ink"
              )}
            >
              <Icon className="size-5" />
            </span>
            <span>
              <span className="block font-semibold text-deep-cobalt">{t(label)}</span>
              <span className="block text-xs text-muted-foreground">{t(sub)}</span>
            </span>
          </button>
        ))}
      </div>

      <Field label={t("record.amount")} error={error}>
        {(p) => (
          <AmountInput
            {...p}
            autoFocus
            value={amount}
            onChange={(v) => {
              setAmount(v);
              setError(undefined);
            }}
            placeholder="0"
          />
        )}
      </Field>

      <Field label={t("record.note")}>
        {(p) => (
          <TextInput
            {...p}
            value={note}
            maxLength={80}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t(kind === "cash" ? "record.notePlaceholderCash" : "record.notePlaceholderExpense")}
          />
        )}
      </Field>

      <ActionButton type="submit" className="h-12 text-base">
        {t(kind === "cash" ? "record.saveSale" : "record.saveExpense")}
      </ActionButton>
    </form>
  );
}

export function RecordSaleDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { t } = useI18n();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={t("record.title")} description={t("record.desc")}>
        <RecordSaleBody onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
