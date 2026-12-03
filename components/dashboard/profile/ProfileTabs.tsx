"use client";

import { useState } from "react";
import {
  CalendarDays,
  Check,
  Clock3,
  Copy,
  Download,
  IdCard,
  KeyRound,
  Landmark,
  LayoutGrid,
  Mail,
  MapPin,
  MessageSquare,
  Monitor,
  Pencil,
  Phone,
  RotateCcw,
  Smartphone,
  Store,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { ActionButton, Field, NativeSelect, Switch, TextArea, TextInput } from "@/components/dashboard/form";
import { IconTile, Panel, PanelTitle } from "@/components/dashboard/primitives";
import { EditBusinessDialog, EditPersonalDialog, EditStoreDialog } from "@/components/dashboard/profile/EditDialogs";
import { QrCodeGraphic } from "@/components/dashboard/QrCodeGraphic";
import { useQrActions } from "@/components/dashboard/useQrActions";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { copyText } from "@/lib/dashboard/browser";
import { formatDate } from "@/lib/format";

type Field = { label: string; value: string; icon: LucideIcon };

function InfoSection({ title, fields, onEdit }: { title: string; fields: Field[]; onEdit: () => void }) {
  return (
    <Panel>
      <div className="flex items-center justify-between border-b border-border pb-4">
        <PanelTitle>{title}</PanelTitle>
        <button
          type="button"
          onClick={onEdit}
          className="-mr-3 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-royal transition-colors hover:bg-royal/8"
        >
          <Pencil className="size-4" /> Edit
        </button>
      </div>
      <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.label} className="flex items-center gap-4">
            <IconTile icon={f.icon} size="md" />
            <div className="min-w-0">
              <dt className="text-sm font-medium text-deep-cobalt/80">{f.label}</dt>
              <dd className="truncate text-base font-medium text-deep-cobalt animate-fade-in sm:text-lg" key={f.value}>
                {f.value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

/* ---------------- My Profile ---------------- */

export function ProfileInfoTab() {
  const { merchant } = useDashboard();
  const [editing, setEditing] = useState<"personal" | "business" | null>(null);

  return (
    <>
      <InfoSection
        title="Personal Information"
        onEdit={() => setEditing("personal")}
        fields={[
          { label: "Name", value: merchant.ownerName, icon: UserRound },
          { label: "Email", value: merchant.email, icon: Mail },
          { label: "Phone Number", value: merchant.phone, icon: Phone },
          { label: "NID Number", value: merchant.nid, icon: IdCard },
        ]}
      />
      <InfoSection
        title="Business Information"
        onEdit={() => setEditing("business")}
        fields={[
          { label: "Store Name", value: merchant.storeName, icon: Store },
          { label: "Business Type", value: merchant.businessType, icon: LayoutGrid },
          { label: "Address", value: merchant.address, icon: MapPin },
          { label: "Joined ProtiPay", value: formatDate(merchant.joinedAt), icon: CalendarDays },
        ]}
      />
      <EditPersonalDialog open={editing === "personal"} onOpenChange={(o) => setEditing(o ? "personal" : null)} />
      <EditBusinessDialog open={editing === "business"} onOpenChange={(o) => setEditing(o ? "business" : null)} />
    </>
  );
}

/* ---------------- Store Details ---------------- */

export function StoreDetailsTab() {
  const { merchant, toast } = useDashboard();
  const [editing, setEditing] = useState(false);
  const { qrRef, download } = useQrActions();

  return (
    <>
      <InfoSection
        title="Store & Settlement"
        onEdit={() => setEditing(true)}
        fields={[
          { label: "Business Hours", value: merchant.businessHours, icon: Clock3 },
          { label: "Settlement Method", value: merchant.settlementMethod, icon: Landmark },
          { label: "Settlement Account", value: merchant.settlementAccount, icon: Smartphone },
          { label: "Settlement Time", value: "Every night at 11 PM", icon: CalendarDays },
        ]}
      />
      <Panel className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="rounded-2xl border border-border p-3">
          <QrCodeGraphic ref={qrRef} value={`${merchant.merchantId}:`} className="size-36" />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <PanelTitle>Store QR Code</PanelTitle>
          <p className="mt-1 text-sm text-muted-foreground">
            Print this and keep it at your counter. Customers can pay from any bKash, Nagad or bank app.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1 text-sm font-semibold text-success">
            <Check className="size-4" /> Active
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3 sm:justify-start">
            <ActionButton onClick={download}>
              <Download className="size-4" /> Download QR
            </ActionButton>
            <ActionButton
              variant="secondary"
              onClick={async () => toast((await copyText(merchant.merchantId)) ? "Merchant ID copied" : "Couldn't copy", "info")}
            >
              <Copy className="size-4" /> Copy Merchant ID
            </ActionButton>
          </div>
        </div>
      </Panel>
      <EditStoreDialog open={editing} onOpenChange={setEditing} />
    </>
  );
}

/* ---------------- Security ---------------- */

function ChangePinForm() {
  const { notify, toast } = useDashboard();
  const [values, setValues] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState<Partial<typeof values>>({});
  const set = (k: keyof typeof values, v: string) => {
    setValues((s) => ({ ...s, [k]: v.replace(/\D/g, "").slice(0, 6) }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Partial<typeof values> = {};
    if (values.current.length < 4) errs.current = "Enter your current PIN.";
    if (!/^\d{4,6}$/.test(values.next)) errs.next = "PIN must be 4 to 6 digits.";
    else if (/^(\d)\1+$/.test(values.next) || "0123456789".includes(values.next))
      errs.next = "Avoid repeated or sequential digits.";
    else if (values.next === values.current) errs.next = "New PIN must be different.";
    if (values.confirm !== values.next) errs.confirm = "PINs don't match.";
    if (Object.keys(errs).length) return setErrors(errs);
    setValues({ current: "", next: "", confirm: "" });
    notify("security", "PIN changed", "Your ProtiPay PIN was changed. If this wasn't you, contact support.");
    toast("PIN changed successfully");
  };

  const pinInput = (k: keyof typeof values, label: string) => (
    <Field label={label} error={errors[k]}>
      {(p) => (
        <TextInput
          {...p}
          type="password"
          inputMode="numeric"
          autoComplete={k === "current" ? "current-password" : "new-password"}
          value={values[k]}
          onChange={(e) => set(k, e.target.value)}
          placeholder="••••"
          className="tracking-[0.3em]"
        />
      )}
    </Field>
  );

  return (
    <form onSubmit={submit} noValidate className="mt-5 grid gap-4 sm:grid-cols-3 sm:items-start">
      {pinInput("current", "Current PIN")}
      {pinInput("next", "New PIN")}
      {pinInput("confirm", "Confirm new PIN")}
      <ActionButton type="submit" className="sm:col-span-3 sm:justify-self-start">
        <KeyRound className="size-4" /> Update PIN
      </ActionButton>
    </form>
  );
}

export function SecurityTab() {
  const { security, updateSecurity, toast } = useDashboard();

  const toggles: { key: "twoStep" | "loginAlerts" | "paymentSounds"; title: string; body: string }[] = [
    { key: "twoStep", title: "Two-step verification", body: "Ask for an SMS code when signing in on a new device." },
    { key: "loginAlerts", title: "Login alerts", body: "Get an SMS whenever someone signs in to your account." },
    { key: "paymentSounds", title: "Payment sound", body: "Play a sound when a QR payment arrives." },
  ];

  return (
    <>
      <Panel>
        <PanelTitle>Change PIN</PanelTitle>
        <p className="mt-1 text-sm text-muted-foreground">Your PIN is used to sign in and confirm settlements.</p>
        <ChangePinForm />
      </Panel>

      <Panel>
        <PanelTitle>Security preferences</PanelTitle>
        <ul className="mt-4 divide-y divide-border">
          {toggles.map((t) => (
            <li key={t.key} className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="font-semibold text-deep-cobalt">{t.title}</p>
                <p className="text-sm text-muted-foreground">{t.body}</p>
              </div>
              <Switch
                label={t.title}
                checked={security[t.key]}
                onCheckedChange={(v) => {
                  updateSecurity({ [t.key]: v });
                  toast(`${t.title} ${v ? "turned on" : "turned off"}`, "info");
                }}
              />
            </li>
          ))}
        </ul>
      </Panel>

      <Panel>
        <PanelTitle>Signed-in devices</PanelTitle>
        <ul className="mt-4 divide-y divide-border">
          {security.devices.map((d) => (
            <li key={d.id} className="flex items-center gap-4 py-4 animate-fade-in">
              <IconTile icon={d.name.includes("Android") || d.name.includes("iPhone") ? Smartphone : Monitor} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-deep-cobalt">
                  {d.name}
                  {d.current && (
                    <span className="ml-2 rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
                      This device
                    </span>
                  )}
                </p>
                <p className="text-sm text-muted-foreground">
                  {d.location} · {d.lastActive}
                </p>
              </div>
              {!d.current && (
                <button
                  type="button"
                  onClick={() => {
                    updateSecurity({ devices: security.devices.filter((x) => x.id !== d.id) });
                    toast(`Signed out of ${d.name}`, "info");
                  }}
                  className="min-h-11 rounded-lg px-3 text-sm font-semibold text-tangerine-ink transition-colors hover:bg-tangerine/10"
                >
                  Sign out
                </button>
              )}
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}

/* ---------------- Help & Support ---------------- */

const FAQS = [
  {
    q: "When do QR payments reach my account?",
    a: "QR payments are settled every night at 11 PM to the bKash, Nagad or bank account in Store Details. Until then they show as Pending.",
  },
  {
    q: "Does ProtiPay charge a fee?",
    a: "Recording cash sales and keeping your ledger is free. QR payments follow your settlement partner's standard merchant rate.",
  },
  {
    q: "How is my loan limit calculated?",
    a: "Partner lenders look at your recorded sales history. The more regularly you record sales, the stronger your financial profile becomes.",
  },
  {
    q: "Can I use one account for more than one store?",
    a: "Yes. Each store gets its own QR code and Merchant ID, and you can switch stores from the menu at the top right.",
  },
];

function SupportForm() {
  const { toast, notify } = useDashboard();
  const [topic, setTopic] = useState("Payments");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string>();

  return (
    <form
      noValidate
      className="mt-5 flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (message.trim().length < 10) return setError("Please describe the issue in at least 10 characters.");
        const ticket = `#${Date.now().toString().slice(-5)}`;
        notify("report", `Support ticket ${ticket} opened`, `We'll reply about "${topic}" within 24 hours.`);
        toast(`Message sent — ticket ${ticket}`);
        setMessage("");
      }}
    >
      <Field label="Topic">
        {(p) => (
          <NativeSelect {...p} value={topic} onChange={(e) => setTopic(e.target.value)}>
            {["Payments", "Settlement", "Loan & Credit", "Account & Security", "Something else"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </NativeSelect>
        )}
      </Field>
      <Field label="Message" error={error}>
        {(p) => (
          <TextArea
            {...p}
            value={message}
            maxLength={500}
            onChange={(e) => {
              setMessage(e.target.value);
              setError(undefined);
            }}
            placeholder="Tell us what happened…"
          />
        )}
      </Field>
      <ActionButton type="submit" className="self-start">
        <MessageSquare className="size-4" /> Send message
      </ActionButton>
    </form>
  );
}

export function HelpTab() {
  const { resetDemo, toast } = useDashboard();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <>
      <Panel>
        <PanelTitle>Frequently asked questions</PanelTitle>
        <Accordion className="mt-3">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Panel>

      <Panel>
        <PanelTitle>Contact support</PanelTitle>
        <p className="mt-1 text-sm text-muted-foreground">We usually reply within a few hours.</p>
        <SupportForm />
      </Panel>

      <Panel className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <PanelTitle className="text-base sm:text-lg">Reset demo data</PanelTitle>
          <p className="text-sm text-muted-foreground">Remove your test sales and edits and start fresh.</p>
        </div>
        {confirmReset ? (
          <div className="flex gap-2 animate-fade-in">
            <ActionButton variant="secondary" onClick={() => setConfirmReset(false)}>
              Cancel
            </ActionButton>
            <ActionButton
              variant="danger"
              onClick={() => {
                resetDemo();
                setConfirmReset(false);
                toast("Demo data reset", "info");
              }}
            >
              Yes, reset
            </ActionButton>
          </div>
        ) : (
          <ActionButton variant="secondary" onClick={() => setConfirmReset(true)}>
            <RotateCcw className="size-4" /> Reset
          </ActionButton>
        )}
      </Panel>
    </>
  );
}
