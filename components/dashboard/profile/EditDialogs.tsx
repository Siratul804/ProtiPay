"use client";

import { useState } from "react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton, Field, NativeSelect, TextInput } from "@/components/dashboard/form";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { BUSINESS_TYPES, type Merchant } from "@/lib/constants/dashboard";

type Errors<T> = Partial<Record<keyof T, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Bangladeshi mobile: optional +880 / 880 / 0, then 1[3-9] and 8 digits. */
const BD_PHONE_RE = /^(?:\+?880|0)?1[3-9]\d{8}$/;

function formatBdPhone(raw: string) {
  const digits = raw.replace(/\D/g, "").replace(/^(880|0)/, "");
  return `+880 ${digits.slice(0, 4)} ${digits.slice(4)}`;
}

/** Shared shell: validates, saves, toasts, closes. */
function EditForm<T extends Record<string, string>>({
  initial,
  validate,
  onSave,
  children,
}: {
  initial: T;
  validate: (v: T) => Errors<T>;
  onSave: (v: T) => void;
  children: (state: { values: T; errors: Errors<T>; set: (k: keyof T, v: string) => void }) => React.ReactNode;
}) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Errors<T>>({});
  const set = (k: keyof T, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const dirty = (Object.keys(initial) as (keyof T)[]).some((k) => initial[k] !== values[k]);

  return (
    <form
      noValidate
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const trimmed = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()])) as T;
        const errs = validate(trimmed);
        if (Object.values(errs).some(Boolean)) return setErrors(errs);
        onSave(trimmed);
      }}
    >
      {children({ values, errors, set })}
      <ActionButton type="submit" className="mt-2 h-12 text-base" disabled={!dirty}>
        Save changes
      </ActionButton>
    </form>
  );
}

function useSave(onClose: () => void) {
  const { updateMerchant, toast } = useDashboard();
  return (patch: Partial<Merchant>, message: string) => {
    updateMerchant(patch);
    toast(message);
    onClose();
  };
}

export function EditPersonalDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { merchant } = useDashboard();
  const save = useSave(() => onOpenChange(false));
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title="Edit personal information">
        <EditForm
          initial={{ ownerName: merchant.ownerName, email: merchant.email, phone: merchant.phone, nid: merchant.nid }}
          validate={(v) => ({
            ownerName: v.ownerName.length < 2 ? "Enter your full name." : undefined,
            email: !EMAIL_RE.test(v.email) ? "Enter a valid email address." : undefined,
            phone: !BD_PHONE_RE.test(v.phone.replace(/[\s-]/g, "")) ? "Enter a valid Bangladeshi mobile number." : undefined,
            nid: !/^\d{10,17}$/.test(v.nid.replace(/\s/g, "")) ? "NID must be 10 to 17 digits." : undefined,
          })}
          onSave={(v) =>
            save({ ...v, phone: formatBdPhone(v.phone) }, "Personal information updated")
          }
        >
          {({ values, errors, set }) => (
            <>
              <Field label="Full name" error={errors.ownerName}>
                {(p) => <TextInput {...p} autoComplete="name" value={values.ownerName} onChange={(e) => set("ownerName", e.target.value)} />}
              </Field>
              <Field label="Email" error={errors.email}>
                {(p) => <TextInput {...p} type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} />}
              </Field>
              <Field label="Phone number" error={errors.phone} hint="e.g. 01712 345678">
                {(p) => <TextInput {...p} type="tel" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} />}
              </Field>
              <Field label="NID number" error={errors.nid}>
                {(p) => <TextInput {...p} inputMode="numeric" value={values.nid} onChange={(e) => set("nid", e.target.value.replace(/[^\d\s]/g, ""))} />}
              </Field>
            </>
          )}
        </EditForm>
      </DialogContent>
    </Dialog>
  );
}

export function EditBusinessDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { merchant } = useDashboard();
  const save = useSave(() => onOpenChange(false));
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title="Edit business information">
        <EditForm
          initial={{ storeName: merchant.storeName, businessType: merchant.businessType, address: merchant.address }}
          validate={(v) => ({
            storeName: v.storeName.length < 2 ? "Enter your store name." : v.storeName.length > 40 ? "Keep it under 40 characters." : undefined,
            address: v.address.length < 5 ? "Enter your store address." : undefined,
          })}
          onSave={(v) => save(v, "Business information updated")}
        >
          {({ values, errors, set }) => (
            <>
              <Field label="Store name" error={errors.storeName}>
                {(p) => <TextInput {...p} value={values.storeName} onChange={(e) => set("storeName", e.target.value)} />}
              </Field>
              <Field label="Business type">
                {(p) => (
                  <NativeSelect {...p} value={values.businessType} onChange={(e) => set("businessType", e.target.value)}>
                    {BUSINESS_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </NativeSelect>
                )}
              </Field>
              <Field label="Address" error={errors.address}>
                {(p) => <TextInput {...p} autoComplete="street-address" value={values.address} onChange={(e) => set("address", e.target.value)} />}
              </Field>
            </>
          )}
        </EditForm>
      </DialogContent>
    </Dialog>
  );
}

export function EditStoreDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { merchant } = useDashboard();
  const save = useSave(() => onOpenChange(false));
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title="Edit store details" description="Where your QR payments are settled every night.">
        <EditForm
          initial={{
            businessHours: merchant.businessHours,
            settlementMethod: merchant.settlementMethod as string,
            settlementAccount: merchant.settlementAccount,
          }}
          validate={(v) => {
            const digits = v.settlementAccount.replace(/\D/g, "");
            return {
              businessHours: v.businessHours.length < 3 ? "Enter your opening hours." : undefined,
              settlementAccount:
                v.settlementMethod === "Bank Account"
                  ? digits.length < 8 || digits.length > 20
                    ? "Enter a valid bank account number."
                    : undefined
                  : !/^01[3-9]\d{8}$/.test(digits)
                    ? `Enter a valid ${v.settlementMethod} number (11 digits).`
                    : undefined,
            };
          }}
          onSave={(v) => save({ ...v, settlementMethod: v.settlementMethod as Merchant["settlementMethod"] }, "Store details updated")}
        >
          {({ values, errors, set }) => (
            <>
              <Field label="Business hours" error={errors.businessHours}>
                {(p) => <TextInput {...p} value={values.businessHours} onChange={(e) => set("businessHours", e.target.value)} />}
              </Field>
              <Field label="Settlement method">
                {(p) => (
                  <NativeSelect {...p} value={values.settlementMethod} onChange={(e) => set("settlementMethod", e.target.value)}>
                    <option>bKash</option>
                    <option>Nagad</option>
                    <option>Bank Account</option>
                  </NativeSelect>
                )}
              </Field>
              <Field
                label={values.settlementMethod === "Bank Account" ? "Account number" : `${values.settlementMethod} number`}
                error={errors.settlementAccount}
              >
                {(p) => (
                  <TextInput
                    {...p}
                    inputMode="numeric"
                    value={values.settlementAccount}
                    onChange={(e) => set("settlementAccount", e.target.value.replace(/[^\d-\s]/g, ""))}
                  />
                )}
              </Field>
            </>
          )}
        </EditForm>
      </DialogContent>
    </Dialog>
  );
}
