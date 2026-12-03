import { PAYMENT_TYPE_LABELS, type Merchant, type Transaction } from "@/lib/constants/dashboard";
import { formatDateTime } from "@/lib/format";
import type { MessageKey } from "@/lib/i18n/messages";

const esc = (v: string | number) => {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** CSV export stays in English with plain numbers so spreadsheets and accounting tools can read it. */
export function transactionsToCsv(rows: Transaction[]) {
  const header = ["Reference ID", "Date & Time", "Type", "Direction", "Amount (BDT)", "Status", "Note"];
  const lines = rows.map((t) =>
    [t.id, formatDateTime(t.timestamp), PAYMENT_TYPE_LABELS[t.type], t.direction === "in" ? "In" : "Out", t.amount, t.status, t.note ?? ""]
      .map(esc)
      .join(",")
  );
  return [header.join(","), ...lines].join("\n");
}

/** Plain-text receipt in the current language. */
export function receiptText(
  t: Transaction,
  merchant: Merchant,
  i18n: {
    t: (key: MessageKey) => string;
    fmt: { taka: (n: number) => string; dateTime: (iso: string) => string };
    note: (t: Transaction) => string | undefined;
  }
) {
  const { t: tr, fmt } = i18n;
  const note = i18n.note(t);
  return [
    tr("receipt.title"),
    "==========================",
    `${tr("sheet.store")}: ${merchant.storeName}`,
    `${tr("receipt.merchantId")}: ${merchant.merchantId}`,
    "",
    `${tr("sheet.ref")}: ${t.id}`,
    `${tr("sheet.date")}: ${fmt.dateTime(t.timestamp)}`,
    `${tr("receipt.type")}: ${tr(`ptype.${t.type}`)}`,
    `${tr("receipt.amount")}: ${t.direction === "out" ? "-" : ""}${fmt.taka(t.amount)}`,
    `${tr("receipt.status")}: ${t.status === "received" ? tr("status.received") : tr("receipt.pending")}`,
    note ? `${tr("sheet.note")}: ${note}` : "",
    "",
    tr("receipt.thanks"),
  ]
    .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
    .join("\n");
}
