"use client";

import { useMemo, useState } from "react";
import { BadgeCheck } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton, Field, NativeSelect } from "@/components/dashboard/form";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { loanLimit } from "@/lib/dashboard/analytics";

const FLAT_RATE = 0.09; // 9% per year, flat — demo estimate only
const TENURES = [3, 6, 12];

function LoanBody({ onClose }: { onClose: () => void }) {
  const { transactions, notify, toast } = useDashboard();
  const { t, fmt } = useI18n();
  const limit = useMemo(() => loanLimit(transactions), [transactions]);
  const [amount, setAmount] = useState(() => Math.min(100000, limit));
  const [months, setMonths] = useState(6);
  const [refNo, setRefNo] = useState<string | null>(null);

  const total = amount * (1 + FLAT_RATE * (months / 12));
  const installment = total / months;

  const apply = () => {
    const ref = `LN${Date.now().toString().slice(-6)}`;
    setRefNo(ref);
    notify("offer", "loanSubmitted", { amount, months, ref });
    toast(t("loan.submittedToast"));
  };

  if (refNo) {
    return (
      <div className="flex flex-col items-center py-4 text-center animate-pop-in">
        <span className="grid size-20 place-items-center rounded-full bg-royal/10 text-royal">
          <BadgeCheck className="size-12" strokeWidth={1.75} />
        </span>
        <p className="mt-4 text-xl font-bold text-deep-cobalt">{t("loan.submitted")}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("loan.reference")} <span className="font-semibold text-deep-cobalt">{refNo}</span>. {t("loan.contact")}
        </p>
        <ActionButton className="mt-6 w-full" onClick={onClose}>
          {t("common.done")}
        </ActionButton>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl bg-linear-to-r from-navy to-royal p-5 text-white">
        <p className="text-sm text-white/80">{t("loan.eligible")}</p>
        <p className="mt-1 text-3xl font-extrabold">{fmt.taka(limit)}</p>
        <p className="mt-1 text-xs text-white/70">{t("loan.basis")}</p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <label htmlFor="loan-amount" className="text-sm font-semibold text-deep-cobalt">
            {t("loan.amount")}
          </label>
          <span className="text-lg font-bold text-deep-cobalt tabular-nums">{fmt.taka(amount)}</span>
        </div>
        <input
          id="loan-amount"
          type="range"
          min={10000}
          max={limit}
          step={5000}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="w-full accent-royal"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{fmt.taka(10000)}</span>
          <span>{fmt.taka(limit)}</span>
        </div>
      </div>

      <Field label={t("loan.period")}>
        {(p) => (
          <NativeSelect {...p} value={months} onChange={(e) => setMonths(Number(e.target.value))}>
            {TENURES.map((m) => (
              <option key={m} value={m}>
                {t("loan.months", { n: m })}
              </option>
            ))}
          </NativeSelect>
        )}
      </Field>

      <dl className="grid grid-cols-2 gap-3 rounded-2xl bg-canvas p-4 text-sm">
        <div>
          <dt className="text-muted-foreground">{t("loan.installment")}</dt>
          <dd className="text-lg font-bold text-deep-cobalt tabular-nums">{fmt.taka(installment)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{t("loan.total")}</dt>
          <dd className="text-lg font-bold text-deep-cobalt tabular-nums">{fmt.taka(total)}</dd>
        </div>
      </dl>
      <p className="-mt-2 text-xs text-muted-foreground">{t("loan.disclaimer")}</p>

      <ActionButton className="h-12 text-base" onClick={apply}>
        {t("loan.apply")}
      </ActionButton>
    </div>
  );
}

export function LoanDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { t } = useI18n();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={t("loan.title")} description={t("loan.desc")}>
        <LoanBody onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
