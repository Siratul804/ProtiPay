"use client";

import { useState } from "react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton, Field, NativeSelect, TextInput } from "@/components/dashboard/form";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { BUSINESS_TYPES, type Merchant } from "@/lib/constants/dashboard";
import { normalizeDigits } from "@/lib/format";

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
  const { t } = useI18n();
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
        {t("common.saveChanges")}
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
  const { t } = useI18n();
  const save = useSave(() => onOpenChange(false));
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={t("edit.personal.title")}>
        <EditForm
          initial={{ ownerName: merchant.ownerName, email: merchant.email, phone: merchant.phone, nid: merchant.nid }}
          validate={(v) => ({
            ownerName: v.ownerName.length < 2 ? t("edit.err.name") : undefined,
            email: !EMAIL_RE.test(v.email) ? t("edit.err.email") : undefined,
            phone: !BD_PHONE_RE.test(normalizeDigits(v.phone).replace(/[\s-]/g, "")) ? t("edit.err.phone") : undefined,
            nid: !/^\d{10,17}$/.test(normalizeDigits(v.nid).replace(/\s/g, "")) ? t("edit.err.nid") : undefined,
          })}
          onSave={(v) =>
            save({ ...v, phone: formatBdPhone(normalizeDigits(v.phone)), nid: normalizeDigits(v.nid) }, t("edit.saved.personal"))
          }
        >
          {({ values, errors, set }) => (
            <>
              <Field label={t("edit.fullName")} error={errors.ownerName}>
                {(p) => <TextInput {...p} autoComplete="name" value={values.ownerName} onChange={(e) => set("ownerName", e.target.value)} />}
              </Field>
              <Field label={t("field.email")} error={errors.email}>
                {(p) => <TextInput {...p} type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} />}
              </Field>
              <Field label={t("edit.phone")} error={errors.phone} hint={t("edit.phoneHint")}>
                {(p) => <TextInput {...p} type="tel" autoComplete="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} />}
              </Field>
              <Field label={t("edit.nid")} error={errors.nid}>
                {(p) => <TextInput {...p} inputMode="numeric" value={values.nid} onChange={(e) => set("nid", normalizeDigits(e.target.value).replace(/[^\d\s]/g, ""))} />}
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
  const { t, bizType } = useI18n();
  const save = useSave(() => onOpenChange(false));
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={t("edit.business.title")}>
        <EditForm
          initial={{ storeName: merchant.storeName, businessType: merchant.businessType, address: merchant.address }}
          validate={(v) => ({
            storeName: v.storeName.length < 2 ? t("edit.err.storeName") : v.storeName.length > 40 ? t("edit.err.storeNameLong") : undefined,
            address: v.address.length < 5 ? t("edit.err.address") : undefined,
          })}
          onSave={(v) => save(v, t("edit.saved.business"))}
        >
          {({ values, errors, set }) => (
            <>
              <Field label={t("edit.storeName")} error={errors.storeName}>
                {(p) => <TextInput {...p} value={values.storeName} onChange={(e) => set("storeName", e.target.value)} />}
              </Field>
              <Field label={t("edit.businessType")}>
                {(p) => (
                  <NativeSelect {...p} value={values.businessType} onChange={(e) => set("businessType", e.target.value)}>
                    {BUSINESS_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {bizType(type)}
                      </option>
                    ))}
                  </NativeSelect>
                )}
              </Field>
              <Field label={t("edit.address")} error={errors.address}>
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
  const { t, settle } = useI18n();
  const save = useSave(() => onOpenChange(false));
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={t("edit.store.title")} description={t("edit.store.desc")}>
        <EditForm
          initial={{
            businessHours: merchant.businessHours,
            settlementMethod: merchant.settlementMethod as string,
            settlementAccount: merchant.settlementAccount,
          }}
          validate={(v) => {
            const digits = normalizeDigits(v.settlementAccount).replace(/\D/g, "");
            return {
              businessHours: v.businessHours.length < 3 ? t("edit.err.hours") : undefined,
              settlementAccount:
                v.settlementMethod === "Bank Account"
                  ? digits.length < 8 || digits.length > 20
                    ? t("edit.err.bank")
                    : undefined
                  : !/^01[3-9]\d{8}$/.test(digits)
                    ? t("edit.err.wallet", { method: settle(v.settlementMethod) })
                    : undefined,
            };
          }}
          onSave={(v) =>
            save(
              {
                ...v,
                settlementAccount: normalizeDigits(v.settlementAccount),
                settlementMethod: v.settlementMethod as Merchant["settlementMethod"],
              },
              t("edit.saved.store")
            )
          }
        >
          {({ values, errors, set }) => (
            <>
              <Field label={t("edit.hours")} error={errors.businessHours}>
                {(p) => <TextInput {...p} value={values.businessHours} onChange={(e) => set("businessHours", e.target.value)} />}
              </Field>
              <Field label={t("edit.settleMethod")}>
                {(p) => (
                  <NativeSelect {...p} value={values.settlementMethod} onChange={(e) => set("settlementMethod", e.target.value)}>
                    {(["bKash", "Nagad", "Bank Account"] as const).map((m) => (
                      <option key={m} value={m}>
                        {settle(m)}
                      </option>
                    ))}
                  </NativeSelect>
                )}
              </Field>
              <Field
                label={
                  values.settlementMethod === "Bank Account"
                    ? t("edit.accountNumber")
                    : t("edit.walletNumber", { method: settle(values.settlementMethod) })
                }
                error={errors.settlementAccount}
              >
                {(p) => (
                  <TextInput
                    {...p}
                    inputMode="numeric"
                    value={values.settlementAccount}
                    onChange={(e) => set("settlementAccount", normalizeDigits(e.target.value).replace(/[^\d-\s]/g, ""))}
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
