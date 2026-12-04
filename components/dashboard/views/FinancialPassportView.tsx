"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  CircleCheck,
  FileCheck2,
  LockKeyhole,
  ShieldCheck,
  Store,
} from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton, Field, NativeSelect } from "@/components/dashboard/form";
import { Panel, PanelTitle } from "@/components/dashboard/primitives";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { MOCK_NOW } from "@/lib/constants/dashboard";
import { summarize } from "@/lib/dashboard/analytics";

const INSTITUTIONS = [
  { value: "partner-bank", en: "Participating bank (demo)", bn: "অংশগ্রহণকারী ব্যাংক (ডেমো)" },
  { value: "partner-mfi", en: "Microfinance institution (demo)", bn: "ক্ষুদ্রঋণ প্রতিষ্ঠান (ডেমো)" },
];

export function FinancialPassportView() {
  const { transactions, merchant } = useDashboard();
  const { lang, fmt, bizType } = useI18n();
  const [institution, setInstitution] = useState("");
  const [consented, setConsented] = useState(false);
  const [demoComplete, setDemoComplete] = useState(false);
  const summary = useMemo(() => summarize(transactions, "month"), [transactions]);
  const bangla = lang === "bn";
  const selectedInstitution = INSTITUTIONS.find((item) => item.value === institution);

  const copy = bangla
    ? {
        title: "ফাইন্যান্সিয়াল পাসপোর্ট",
        ready: "তৈরি",
        generated: "তৈরি হয়েছে",
        profile: "ব্যবসার প্রোফাইল",
        onFile: "প্রোফাইলে দেওয়া",
        store: "দোকানের নাম",
        type: "ব্যবসার ধরন",
        location: "ব্যবসার ঠিকানা",
        records: "ProtiPay রেকর্ড",
        recordsDesc: "সাম্প্রতিক মাসের ব্যবসায়িক কার্যক্রম",
        monthlySales: "এই মাসের বিক্রি",
        transactions: "লেনদেন",
        received: "পাওয়া হয়েছে",
        evidence: "প্রোফাইলের তথ্যসূত্র",
        evidenceDesc: "কোন তথ্য কোথা থেকে এসেছে তা দেখুন।",
        merchantDetails: "ব্যবসার বিবরণ",
        merchantSource: "আপনার প্রোফাইল থেকে",
        salesEvidence: "বিক্রির সারাংশ",
        activityEvidence: "লেনদেনের কার্যক্রম",
        ledgerSource: "ProtiPay লেনদেন রেকর্ড",
        provided: "আপনার দেওয়া তথ্য",
        recorded: "রেকর্ড-ভিত্তিক",
        note: "এই পাসপোর্ট উপলভ্য ব্যবসায়িক রেকর্ডের সারাংশ; এটি ক্রেডিট স্কোর বা ঋণের সিদ্ধান্ত নয়।",
        shareTitle: "অর্থায়নের জন্য শেয়ার করুন",
        shareDesc: "আপনি চাইলে অর্থায়ন মূল্যায়নের সহায়ক তথ্য হিসেবে কোনো প্রতিষ্ঠানের সঙ্গে এই প্রোফাইল শেয়ার করতে পারেন।",
        choose: "প্রতিষ্ঠান বেছে নিন",
        choosePlaceholder: "একটি প্রতিষ্ঠান বেছে নিন",
        consent: "আমি নির্বাচিত প্রতিষ্ঠানকে অর্থায়ন মূল্যায়নের জন্য আমার ফাইন্যান্সিয়াল পাসপোর্ট দেখার অনুমতি দিচ্ছি।",
        private: "আপনার অনুমতি ছাড়া প্রোফাইল শেয়ার হবে না।",
        share: "পাসপোর্ট শেয়ার করুন",
        demo: "ডেমো UI · এখনো কোনো আর্থিক প্রতিষ্ঠানের সঙ্গে সংযোগ নেই।",
        successTitle: "শেয়ারিং ধাপটি সম্পন্ন",
        successBody: "এটি শুধু একটি UI ডেমো। কোনো তথ্য পাঠানো হয়নি।",
      }
    : {
        title: "Financial Passport",
        ready: "Ready",
        generated: "Generated",
        profile: "Business profile",
        onFile: "On file",
        store: "Store name",
        type: "Business type",
        location: "Business address",
        records: "ProtiPay records",
        recordsDesc: "Business activity for the current month",
        monthlySales: "Sales this month",
        transactions: "Transactions",
        received: "Received",
        evidence: "Profile evidence",
        evidenceDesc: "See where each part of your profile comes from.",
        merchantDetails: "Business details",
        merchantSource: "From your profile",
        salesEvidence: "Sales summary",
        activityEvidence: "Transaction activity",
        ledgerSource: "ProtiPay transaction records",
        provided: "Provided by you",
        recorded: "Record-backed",
        note: "This passport summarizes available business records. It is not a credit score or a lending decision.",
        shareTitle: "Share for financing",
        shareDesc: "If you choose, share this profile with an institution as supporting information for a financing assessment.",
        choose: "Choose an institution",
        choosePlaceholder: "Select an institution",
        consent: "I authorize the selected institution to view my Financial Passport as supporting information for a financing assessment.",
        private: "Your profile will not be shared without your permission.",
        share: "Share passport",
        demo: "Demo UI · No financial institution is connected yet.",
        successTitle: "Sharing step complete",
        successBody: "This is only a UI demo. No information has been sent.",
      };

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!institution || !consented) return;
    setDemoComplete(true);
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="grid items-start gap-5 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="flex flex-col gap-5">
          <Panel className="overflow-hidden p-0">
            <div className="bg-linear-to-r from-navy to-royal p-5 text-white sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-white/12">
                    <ShieldCheck className="size-6" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-white/70">{copy.title}</p>
                    <h2 className="mt-0.5 text-xl font-bold">{merchant.storeName}</h2>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-1 text-xs font-semibold">
                  <BadgeCheck className="size-4" />
                  {copy.ready}
                </span>
              </div>
              <p className="mt-5 text-xs text-white/70">
                {copy.generated} · {fmt.date(MOCK_NOW)}
              </p>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              <section aria-labelledby="passport-profile-heading">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <PanelTitle id="passport-profile-heading">{copy.profile}</PanelTitle>
                  <span className="text-xs font-medium text-muted-foreground">{copy.onFile}</span>
                </div>
                <dl className="grid gap-3 sm:grid-cols-2">
                  {[
                    { label: copy.store, value: merchant.storeName, icon: Store },
                    { label: copy.type, value: bizType(merchant.businessType), icon: Building2 },
                    { label: copy.location, value: merchant.address, icon: null },
                  ].map(({ label, value, icon: Icon }) => (
                    <div key={label} className="rounded-2xl bg-canvas p-3.5">
                      <dt className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                        {Icon && <Icon className="size-4 text-royal" />}
                        {label}
                      </dt>
                      <dd className="mt-1 break-words text-sm font-semibold text-deep-cobalt">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section aria-labelledby="passport-records-heading">
                <div className="mb-3">
                  <PanelTitle id="passport-records-heading">{copy.records}</PanelTitle>
                  <p className="mt-1 text-sm text-muted-foreground">{copy.recordsDesc}</p>
                </div>
                <dl className="grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { label: copy.monthlySales, value: fmt.taka(summary.sales) },
                    { label: copy.transactions, value: fmt.num(summary.count) },
                    { label: copy.received, value: fmt.taka(summary.received) },
                  ].map(({ label, value }) => (
                    <div key={label} className="min-w-0 rounded-2xl bg-royal/5 p-3 sm:p-4">
                      <dt className="text-xs leading-5 text-muted-foreground">{label}</dt>
                      <dd className="mt-1 break-words text-base font-bold tabular-nums text-deep-cobalt sm:text-lg">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section aria-labelledby="passport-evidence-heading">
                <div className="mb-3">
                  <PanelTitle id="passport-evidence-heading">{copy.evidence}</PanelTitle>
                  <p className="mt-1 text-sm text-muted-foreground">{copy.evidenceDesc}</p>
                </div>
                <div className="divide-y divide-border">
                  {[
                    { title: copy.merchantDetails, source: copy.merchantSource, status: copy.provided, icon: Store },
                    { title: copy.salesEvidence, source: copy.ledgerSource, status: copy.recorded, icon: FileCheck2 },
                    { title: copy.activityEvidence, source: copy.ledgerSource, status: copy.recorded, icon: FileCheck2 },
                  ].map(({ title, source, status, icon: Icon }) => (
                    <div key={title} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-canvas text-royal">
                          <Icon className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-deep-cobalt">{title}</p>
                          <p className="truncate text-xs text-muted-foreground">{source}</p>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success/10 px-2 py-1 text-[11px] font-semibold text-success">
                        <Check className="size-3" />
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
              <p className="rounded-xl bg-canvas px-3.5 py-3 text-xs leading-5 text-muted-foreground">{copy.note}</p>
            </div>
          </Panel>
        </div>

        <Panel className="lg:sticky lg:top-5">
          <div className="flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-royal/8 text-royal">
              <Building2 className="size-5" />
            </span>
            <div>
              <PanelTitle>{copy.shareTitle}</PanelTitle>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">{copy.shareDesc}</p>
            </div>
          </div>

          <form onSubmit={submit} className="mt-5 flex flex-col gap-4">
            <Field label={copy.choose}>
              {(props) => (
                <NativeSelect
                  {...props}
                  value={institution}
                  onChange={(event) => {
                    setInstitution(event.target.value);
                    setDemoComplete(false);
                  }}
                  required
                >
                  <option value="" disabled>
                    {copy.choosePlaceholder}
                  </option>
                  {INSTITUTIONS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {bangla ? item.bn : item.en}
                    </option>
                  ))}
                </NativeSelect>
              )}
            </Field>

            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border p-3.5 text-sm leading-5 text-deep-cobalt">
              <input
                type="checkbox"
                checked={consented}
                onChange={(event) => {
                  setConsented(event.target.checked);
                  setDemoComplete(false);
                }}
                className="mt-0.5 size-4 shrink-0 accent-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              />
              <span>{copy.consent}</span>
            </label>

            <p className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
              <LockKeyhole className="mt-0.5 size-4 shrink-0 text-royal" />
              {copy.private}
            </p>

            <ActionButton type="submit" className="w-full" disabled={!institution || !consented}>
              {copy.share}
              <ArrowRight className="size-4" />
            </ActionButton>

            {demoComplete && selectedInstitution && (
              <div role="status" className="rounded-2xl border border-success/20 bg-success/5 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-deep-cobalt">
                  <CircleCheck className="size-5 text-success" />
                  {copy.successTitle}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {bangla ? selectedInstitution.bn : selectedInstitution.en}. {copy.successBody}
                </p>
              </div>
            )}

            <p className="text-center text-xs text-muted-foreground">{copy.demo}</p>
          </form>
        </Panel>
      </div>
    </div>
  );
}
