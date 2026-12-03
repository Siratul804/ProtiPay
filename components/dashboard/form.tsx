"use client";

import type { ComponentProps, ReactNode } from "react";
import { useId } from "react";
import { ChevronDown } from "lucide-react";

import { normalizeDigits } from "@/lib/format";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-xl border bg-white px-3.5 text-[15px] text-deep-cobalt transition-colors placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal/40";

export function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = useId();
  const msgId = `${id}-msg`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-deep-cobalt">
        {label}
      </label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": error || hint ? msgId : undefined })}
      {(error || hint) && (
        <p id={msgId} className={cn("text-xs", error ? "font-medium text-red-600" : "text-muted-foreground")}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

export function TextInput({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={cn(
        fieldBase,
        "h-11 aria-invalid:border-red-400 aria-invalid:bg-red-50/40",
        "border-border",
        className
      )}
      {...props}
    />
  );
}

export function TextArea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(fieldBase, "min-h-24 border-border py-2.5 aria-invalid:border-red-400", className)} {...props} />;
}

export function NativeSelect({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(fieldBase, "h-11 appearance-none border-border pr-10", className)} {...props}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-deep-cobalt" />
    </div>
  );
}

/** Amount input with a ৳ prefix that only accepts digits. */
export function AmountInput({
  value,
  onChange,
  className,
  ...props
}: Omit<ComponentProps<"input">, "value" | "onChange"> & { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-deep-cobalt">৳</span>
      <input
        inputMode="numeric"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(normalizeDigits(e.target.value).replace(/\D/g, "").slice(0, 7))}
        className={cn(
          fieldBase,
          "h-14 border-border pl-10 text-2xl font-bold tabular-nums aria-invalid:border-red-400",
          className
        )}
        {...props}
      />
    </div>
  );
}

/** Accessible on/off switch. */
export function Switch({
  checked,
  onCheckedChange,
  label,
}: {
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2",
        checked ? "bg-royal" : "bg-deep-cobalt/20"
      )}
    >
      <span
        className={cn(
          "absolute left-0.5 top-0.5 size-6 rounded-full bg-white shadow transition-transform duration-200",
          checked && "translate-x-5"
        )}
      />
    </button>
  );
}

/** Primary / secondary action buttons used in dialogs and panels. */
export function ActionButton({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: "primary" | "secondary" | "danger" | "orange" }) {
  return (
    <button
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2",
        variant === "primary" && "bg-royal text-white shadow-md shadow-royal/20 hover:bg-navy",
        variant === "secondary" && "bg-canvas text-deep-cobalt hover:bg-royal/10",
        variant === "danger" && "bg-tangerine-ink text-white hover:bg-[#a8380a]",
        variant === "orange" && "bg-tangerine text-deep-cobalt shadow-md shadow-tangerine/30 hover:bg-[#ff8757]",
        className
      )}
      {...props}
    />
  );
}
