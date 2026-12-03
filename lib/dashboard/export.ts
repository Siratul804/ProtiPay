import { PAYMENT_TYPE_LABELS, type Merchant, type Transaction } from "@/lib/constants/dashboard";
import { formatDateTime, formatTaka } from "@/lib/format";

const esc = (v: string | number) => {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function transactionsToCsv(rows: Transaction[]) {
  const header = ["Reference ID", "Date & Time", "Type", "Direction", "Amount (BDT)", "Status", "Note"];
  const lines = rows.map((t) =>
    [t.id, formatDateTime(t.timestamp), PAYMENT_TYPE_LABELS[t.type], t.direction === "in" ? "In" : "Out", t.amount, t.status, t.note ?? ""]
      .map(esc)
      .join(",")
  );
  return [header.join(","), ...lines].join("\n");
}

export function receiptText(t: Transaction, merchant: Merchant) {
  return [
    "ProtiPay — Payment Receipt",
    "==========================",
    `Store:        ${merchant.storeName}`,
    `Merchant ID:  ${merchant.merchantId}`,
    "",
    `Reference ID: ${t.id}`,
    `Date & Time:  ${formatDateTime(t.timestamp)}`,
    `Type:         ${PAYMENT_TYPE_LABELS[t.type]}`,
    `Amount:       ${t.direction === "out" ? "-" : ""}${formatTaka(t.amount)}`,
    `Status:       ${t.status === "received" ? "Received" : "Pending settlement"}`,
    t.note ? `Note:         ${t.note}` : "",
    "",
    "Thank you for using ProtiPay.",
  ]
    .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
    .join("\n");
}
