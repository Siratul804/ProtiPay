"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton, AmountInput, Field, TextInput } from "@/components/dashboard/form";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { formatTaka } from "@/lib/format";
import { cn } from "@/lib/utils";

type Kind = "cash" | "supplier";

const KINDS: { value: Kind; label: string; sub: string; icon: typeof ArrowDownLeft }[] = [
  { value: "cash", label: "Cash Sale", sub: "Money in", icon: ArrowDownLeft },
  { value: "supplier", label: "Expense", sub: "Supplier / stock", icon: ArrowUpRight },
];

function RecordSaleBody({ onDone }: { onDone: () => void }) {
  const { addTransaction, toast } = useDashboard();
  const [kind, setKind] = useState<Kind>("cash");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string>();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = Number(amount);
    if (!n) return setError("Enter an amount greater than 0.");
    if (n > 999999) return setError("Amount must be below ৳10,00,000.");
    addTransaction({
      type: kind,
      amount: n,
      direction: kind === "cash" ? "in" : "out",
      status: "received",
      note: note.trim() || undefined,
    });
    toast(kind === "cash" ? `Cash sale of ${formatTaka(n)} recorded` : `Expense of ${formatTaka(n)} recorded`);
    onDone();
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
      <div role="radiogroup" aria-label="Record type" className="grid grid-cols-2 gap-3">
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
              <span className="block font-semibold text-deep-cobalt">{label}</span>
              <span className="block text-xs text-muted-foreground">{sub}</span>
            </span>
          </button>
        ))}
      </div>

      <Field label="Amount" error={error}>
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

      <Field label="Note (optional)">
        {(p) => (
          <TextInput
            {...p}
            value={note}
            maxLength={80}
            onChange={(e) => setNote(e.target.value)}
            placeholder={kind === "cash" ? "e.g. Rice 5kg, Oil 2L" : "e.g. Weekly stock from wholesaler"}
          />
        )}
      </Field>

      <ActionButton type="submit" className="h-12 text-base">
        Save {kind === "cash" ? "sale" : "expense"}
      </ActionButton>
    </form>
  );
}

export function RecordSaleDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title="Record Sale" description="Add a cash sale or an expense to your ledger.">
        <RecordSaleBody onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
