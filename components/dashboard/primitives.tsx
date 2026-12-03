"use client";

import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Banknote, ChevronDown, ReceiptText, ScanLine, type LucideIcon } from "lucide-react";

import type { PaymentStatus, PaymentType } from "@/lib/constants/dashboard";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { PERIODS, type Period } from "@/lib/dashboard/analytics";
import { cn } from "@/lib/utils";

/** White rounded surface used by every dashboard block. */
export function Panel({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn("rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgba(23,43,77,0.06)] sm:p-6", className)}
      {...props}
    />
  );
}

export function PanelTitle({ className, ...props }: ComponentProps<"h2">) {
  return <h2 className={cn("text-lg font-bold text-deep-cobalt sm:text-xl", className)} {...props} />;
}

/** Soft-tinted square holding an icon. */
export function IconTile({
  icon: Icon,
  tone = "blue",
  size = "md",
  className,
}: {
  icon: LucideIcon;
  tone?: "blue" | "orange";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-2xl",
        tone === "blue" ? "bg-royal/8 text-royal" : "bg-tangerine/15 text-tangerine-ink",
        size === "sm" && "size-10 rounded-xl",
        size === "md" && "size-14",
        size === "lg" && "size-16 sm:size-20",
        className
      )}
    >
      <Icon className={size === "sm" ? "size-5" : "size-7"} strokeWidth={1.75} />
    </span>
  );
}

/** "↑ +12%" pill; negative values render in orange. */
export function TrendBadge({ change, pill = false, className }: { change: number; pill?: boolean; className?: string }) {
  const { fmt } = useI18n();
  const up = change >= 0;
  const Arrow = up ? ArrowUp : ArrowDown;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-sm font-bold transition-colors",
        up ? "text-success" : "text-tangerine-ink",
        pill && (up ? "rounded-full bg-success/10 px-2.5 py-1" : "rounded-full bg-tangerine/15 px-2.5 py-1"),
        className
      )}
    >
      <Arrow className="size-4" strokeWidth={2.5} />
      {up ? "+" : "−"}
      {fmt.num(Math.abs(change))}%
    </span>
  );
}

export function StatusBadge({ status }: { status: PaymentStatus }) {
  const { t } = useI18n();
  const received = status === "received";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium",
        received ? "bg-success/10 text-success" : "bg-amber-100 text-amber-700"
      )}
    >
      <span className={cn("size-1.5 rounded-full", received ? "bg-success" : "animate-pulse bg-amber-500")} />
      {received ? t("status.received") : t("status.pending")}
    </span>
  );
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Taka amount that counts smoothly to its new value when it changes. */
export function AnimatedTaka({ value, className }: { value: number; className?: string }) {
  const { fmt } = useI18n();
  const [shown, setShown] = useState(value);
  const fromRef = useRef(value);

  useEffect(() => {
    const from = fromRef.current;
    if (from === value) return;
    if (prefersReducedMotion()) {
      fromRef.current = value;
      const id = requestAnimationFrame(() => setShown(value));
      return () => cancelAnimationFrame(id);
    }
    const start = performance.now();
    const duration = 450;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = from + (value - from) * eased;
      fromRef.current = current;
      setShown(current);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <span className={cn("tabular-nums", className)}>{fmt.taka(shown)}</span>;
}

/** Native select styled as a pill — accessible and great on phones. */
export function PeriodSelect({
  value,
  onChange,
  icon,
  className,
  label,
}: {
  value: Period;
  onChange: (p: Period) => void;
  icon?: ReactNode;
  className?: string;
  label?: string;
}) {
  const { t } = useI18n();
  return (
    <div className={cn("relative inline-flex", className)}>
      {icon && <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">{icon}</span>}
      <select
        aria-label={label ?? t("period.label")}
        value={value}
        onChange={(e) => onChange(e.target.value as Period)}
        className={cn(
          "h-10 w-full cursor-pointer appearance-none rounded-xl border border-border bg-white pl-3.5 pr-9 text-sm font-medium text-deep-cobalt transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal",
          icon && "pl-11"
        )}
      >
        {PERIODS.map((p) => (
          <option key={p} value={p}>
            {t(`period.${p}`)}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-deep-cobalt" />
    </div>
  );
}

export const PAYMENT_TYPE_ICONS: Record<PaymentType, LucideIcon> = {
  qr: ScanLine,
  cash: Banknote,
  supplier: ReceiptText,
};

/** Shown when a list or chart has nothing to display. */
export function EmptyState({ title, body }: { title: string; body?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-10 text-center">
      <p className="font-semibold text-deep-cobalt">{title}</p>
      {body && <p className="mt-1 text-sm text-muted-foreground">{body}</p>}
    </div>
  );
}
