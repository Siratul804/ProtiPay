"use client";

import { useRouter } from "next/navigation";
import { CheckCircle2, CircleAlert, Info, LogOut, X } from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton } from "@/components/dashboard/form";
import { AcceptPaymentDialog } from "@/components/dashboard/overlays/AcceptPaymentDialog";
import { LoanDialog } from "@/components/dashboard/overlays/LoanDialog";
import { MoreDialog } from "@/components/dashboard/overlays/MoreDialog";
import { RecordSaleDialog } from "@/components/dashboard/overlays/RecordSaleDialog";
import { TransactionSheet } from "@/components/dashboard/overlays/TransactionSheet";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

function LogoutDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const router = useRouter();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title="Log out?" description="You'll need to sign in again to manage your store.">
        <div className="grid grid-cols-2 gap-3">
          <ActionButton variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </ActionButton>
          <ActionButton
            variant="danger"
            onClick={() => {
              onOpenChange(false);
              router.push("/");
            }}
          >
            <LogOut className="size-4" /> Log out
          </ActionButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Toaster() {
  const { toasts, dismissToast } = useDashboard();
  const icons = { success: CheckCircle2, info: Info, error: CircleAlert };
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-28 z-[60] flex flex-col items-center gap-2 px-4 sm:bottom-32"
    >
      {toasts.map((t) => {
        const Icon = icons[t.tone];
        return (
          <div
            key={t.id}
            role="status"
            className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-deep-cobalt px-4 py-3 text-sm font-medium text-white shadow-xl animate-toast-in"
          >
            <Icon
              className={cn(
                "size-5 shrink-0",
                t.tone === "success" && "text-emerald-400",
                t.tone === "info" && "text-sky-300",
                t.tone === "error" && "text-tangerine"
              )}
            />
            <span className="flex-1">{t.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss"
              className="-my-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

/** All app-wide dialogs, the transaction sheet, and toasts. */
export function Overlays() {
  const { dialog, openDialog } = useDashboard();
  const bind = (name: NonNullable<typeof dialog>) => ({
    open: dialog === name,
    onOpenChange: (o: boolean) => openDialog(o ? name : null),
  });

  return (
    <>
      <AcceptPaymentDialog {...bind("accept")} />
      <RecordSaleDialog {...bind("record")} />
      <LoanDialog {...bind("loan")} />
      <MoreDialog {...bind("more")} />
      <LogoutDialog {...bind("logout")} />
      <TransactionSheet />
      <Toaster />
    </>
  );
}
