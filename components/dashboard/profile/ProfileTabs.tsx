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
import { useI18n } from "@/components/i18n/LanguageProvider";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { copyText } from "@/lib/dashboard/browser";
import { normalizeDigits } from "@/lib/format";
import type { MessageKey } from "@/lib/i18n/messages";

type Field = { label: string; value: string; icon: LucideIcon };

function InfoSection({ title, fields, onEdit }: { title: string; fields: Field[]; onEdit: () => void }) {
  const { t } = useI18n();
  return (
    <Panel>
      <div className="flex items-center justify-between border-b border-border pb-4">
        <PanelTitle>{title}</PanelTitle>
        <button
          type="button"
          onClick={onEdit}
          className="-mr-3 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-royal transition-colors hover:bg-royal/8"
        >
          <Pencil className="size-4" /> {t("common.edit")}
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
  const { t, fmt, bizType } = useI18n();
  const [editing, setEditing] = useState<"personal" | "business" | null>(null);

  return (
    <>
      <InfoSection
        title={t("profile.personal")}
        onEdit={() => setEditing("personal")}
        fields={[
          { label: t("field.name"), value: merchant.ownerName, icon: UserRound },
          { label: t("field.email"), value: merchant.email, icon: Mail },
          { label: t("field.phone"), value: merchant.phone, icon: Phone },
          { label: t("field.nid"), value: merchant.nid, icon: IdCard },
        ]}
      />
      <InfoSection
        title={t("profile.business")}
        onEdit={() => setEditing("business")}
        fields={[
          { label: t("field.storeName"), value: merchant.storeName, icon: Store },
          { label: t("field.businessType"), value: bizType(merchant.businessType), icon: LayoutGrid },
          { label: t("field.address"), value: merchant.address, icon: MapPin },
          { label: t("field.joined"), value: fmt.date(merchant.joinedAt), icon: CalendarDays },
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
  const { t, settle } = useI18n();
  const [editing, setEditing] = useState(false);
  const { qrRef, download } = useQrActions();

  return (
    <>
      <InfoSection
        title={t("store.section")}
        onEdit={() => setEditing(true)}
        fields={[
          { label: t("field.hours"), value: merchant.businessHours, icon: Clock3 },
          { label: t("field.settleMethod"), value: settle(merchant.settlementMethod), icon: Landmark },
          { label: t("field.settleAccount"), value: merchant.settlementAccount, icon: Smartphone },
          { label: t("field.settleTime"), value: t("store.settleTimeValue"), icon: CalendarDays },
        ]}
      />
      <Panel className="flex flex-col items-center gap-6 sm:flex-row">
        <div className="rounded-2xl border border-border p-3">
          <QrCodeGraphic ref={qrRef} value={`${merchant.merchantId}:`} className="size-36" />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <PanelTitle>{t("store.qr.title")}</PanelTitle>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("store.qr.desc")}
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1 text-sm font-semibold text-success">
            <Check className="size-4" /> {t("store.qr.active")}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3 sm:justify-start">
            <ActionButton onClick={download}>
              <Download className="size-4" /> {t("store.qr.download")}
            </ActionButton>
            <ActionButton
              variant="secondary"
              onClick={async () => toast((await copyText(merchant.merchantId)) ? t("profile.merchantIdCopied") : t("common.copyFailed"), "info")}
            >
              <Copy className="size-4" /> {t("store.qr.copyId")}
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
  const { t } = useI18n();
  const [values, setValues] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState<Partial<typeof values>>({});
  const set = (k: keyof typeof values, v: string) => {
    setValues((s) => ({ ...s, [k]: normalizeDigits(v).replace(/\D/g, "").slice(0, 6) }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Partial<typeof values> = {};
    if (values.current.length < 4) errs.current = t("security.pin.err.current");
    if (!/^\d{4,6}$/.test(values.next)) errs.next = t("security.pin.err.length");
    else if (/^(\d)\1+$/.test(values.next) || "0123456789".includes(values.next))
      errs.next = t("security.pin.err.weak");
    else if (values.next === values.current) errs.next = t("security.pin.err.same");
    if (values.confirm !== values.next) errs.confirm = t("security.pin.err.match");
    if (Object.keys(errs).length) return setErrors(errs);
    setValues({ current: "", next: "", confirm: "" });
    notify("security", "pinChanged");
    toast(t("security.pin.changed"));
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
      {pinInput("current", t("security.pin.current"))}
      {pinInput("next", t("security.pin.new"))}
      {pinInput("confirm", t("security.pin.confirm"))}
      <ActionButton type="submit" className="sm:col-span-3 sm:justify-self-start">
        <KeyRound className="size-4" /> {t("security.pin.update")}
      </ActionButton>
    </form>
  );
}

export function SecurityTab() {
  const { security, updateSecurity, toast } = useDashboard();
  // `tr` is used inside loops whose item variable is also named `t`.
  const { t, t: tr } = useI18n();

  const toggles = (["twoStep", "loginAlerts", "paymentSounds"] as const).map((key) => ({
    key,
    title: t(`security.${key}.title`),
    body: t(`security.${key}.body`),
  }));

  const lastSeen = (hours: number) =>
    hours === 0
      ? t("device.activeNow")
      : hours < 24
        ? t("device.hoursAgo", { n: hours })
        : t("device.daysAgo", { n: Math.round(hours / 24) });

  return (
    <>
      <Panel>
        <PanelTitle>{t("security.pin.title")}</PanelTitle>
        <p className="mt-1 text-sm text-muted-foreground">{t("security.pin.desc")}</p>
        <ChangePinForm />
      </Panel>

      <Panel>
        <PanelTitle>{t("security.prefs")}</PanelTitle>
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
                  toast(tr(v ? "security.on" : "security.off", { name: t.title }), "info");
                }}
              />
            </li>
          ))}
        </ul>
      </Panel>

      <Panel>
        <PanelTitle>{tr("security.devices")}</PanelTitle>
        <ul className="mt-4 divide-y divide-border">
          {security.devices.map((d) => (
            <li key={d.id} className="flex items-center gap-4 py-4 animate-fade-in">
              <IconTile icon={d.name.includes("Android") || d.name.includes("iPhone") ? Smartphone : Monitor} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-deep-cobalt">
                  {d.name}
                  {d.current && (
                    <span className="ml-2 rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
                      {tr("security.thisDevice")}
                    </span>
                  )}
                </p>
                <p className="text-sm text-muted-foreground">
                  {d.location} · {lastSeen(d.lastSeenHours)}
                </p>
              </div>
              {!d.current && (
                <button
                  type="button"
                  onClick={() => {
                    updateSecurity({ devices: security.devices.filter((x) => x.id !== d.id) });
                    toast(tr("security.signedOut", { name: d.name }), "info");
                  }}
                  className="min-h-11 rounded-lg px-3 text-sm font-semibold text-tangerine-ink transition-colors hover:bg-tangerine/10"
                >
                  {tr("security.signOut")}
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

const FAQS = [1, 2, 3, 4] as const;

const TOPICS = ["payments", "settlement", "loan", "account", "other"] as const;
type Topic = (typeof TOPICS)[number];

function SupportForm() {
  const { toast, notify } = useDashboard();
  const { t } = useI18n();
  const [topic, setTopic] = useState<Topic>("payments");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string>();

  return (
    <form
      noValidate
      className="mt-5 flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (message.trim().length < 10) return setError(t("help.messageErr"));
        const ticket = `#${Date.now().toString().slice(-5)}`;
        notify("report", "ticket", { ticket, topic });
        toast(t("help.sent", { ticket }));
        setMessage("");
      }}
    >
      <Field label={t("help.topic")}>
        {(p) => (
          <NativeSelect {...p} value={topic} onChange={(e) => setTopic(e.target.value as Topic)}>
            {TOPICS.map((topicKey) => (
              <option key={topicKey} value={topicKey}>
                {t(`help.topic.${topicKey}`)}
              </option>
            ))}
          </NativeSelect>
        )}
      </Field>
      <Field label={t("help.message")} error={error}>
        {(p) => (
          <TextArea
            {...p}
            value={message}
            maxLength={500}
            onChange={(e) => {
              setMessage(e.target.value);
              setError(undefined);
            }}
            placeholder={t("help.messagePlaceholder")}
          />
        )}
      </Field>
      <ActionButton type="submit" className="self-start">
        <MessageSquare className="size-4" /> {t("help.send")}
      </ActionButton>
    </form>
  );
}

export function HelpTab() {
  const { resetDemo, toast } = useDashboard();
  const { t } = useI18n();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <>
      <Panel>
        <PanelTitle>{t("help.faq")}</PanelTitle>
        <Accordion className="mt-3">
          {FAQS.map((n) => (
            <AccordionItem key={n} value={`faq-${n}`}>
              <AccordionTrigger>{t(`faq.${n}.q` as MessageKey)}</AccordionTrigger>
              <AccordionContent>{t(`faq.${n}.a` as MessageKey)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Panel>

      <Panel>
        <PanelTitle>{t("help.contact")}</PanelTitle>
        <p className="mt-1 text-sm text-muted-foreground">{t("help.contactDesc")}</p>
        <SupportForm />
      </Panel>

      <Panel className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <PanelTitle className="text-base sm:text-lg">{t("help.reset.title")}</PanelTitle>
          <p className="text-sm text-muted-foreground">{t("help.reset.desc")}</p>
        </div>
        {confirmReset ? (
          <div className="flex gap-2 animate-fade-in">
            <ActionButton variant="secondary" onClick={() => setConfirmReset(false)}>
              {t("common.cancel")}
            </ActionButton>
            <ActionButton
              variant="danger"
              onClick={() => {
                resetDemo();
                setConfirmReset(false);
                toast(t("demo.resetDone"), "info");
              }}
            >
              {t("help.reset.confirm")}
            </ActionButton>
          </div>
        ) : (
          <ActionButton variant="secondary" onClick={() => setConfirmReset(true)}>
            <RotateCcw className="size-4" /> {t("common.reset")}
          </ActionButton>
        )}
      </Panel>
    </>
  );
}
