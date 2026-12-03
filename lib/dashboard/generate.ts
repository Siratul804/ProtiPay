import { MOCK_NOW, type Transaction } from "@/lib/constants/dashboard";
import { toLocalIso } from "@/lib/format";

/** Small seeded PRNG so server and client generate identical data. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DAYS = 61; // 1 Oct → 30 Nov, so "This Month" can compare against last month
const FIRST_ID = 84273921;

export function formatTxnId(n: number) {
  return `PP${n}`;
}

/**
 * Generates ~2 months of realistic-looking sales that grow over time.
 * Today's late QR payments stay "pending" until settlement.
 */
export function generateTransactions(): Transaction[] {
  const rand = mulberry32(20261130);
  const now = new Date(MOCK_NOW);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const rows: Omit<Transaction, "id">[] = [];

  for (let daysAgo = DAYS - 1; daysAgo >= 0; daysAgo--) {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo);
    const growth = 1 + ((DAYS - 1 - daysAgo) / (DAYS - 1)) * 0.7;
    const weekend = day.getDay() === 5; // Friday is the busiest day
    const count = Math.round((4 + rand() * 4) * growth * (weekend ? 1.3 : 1));

    for (let i = 0; i < count; i++) {
      const minutes = 8 * 60 + Math.floor(rand() * 13.5 * 60);
      if (daysAgo === 0 && minutes > nowMinutes) continue;
      const isQr = rand() < 0.76;
      const amount = Math.max(100, Math.round((120 + rand() * rand() * 2900) / 50) * 50);
      rows.push({
        type: isQr ? "qr" : "cash",
        timestamp: toLocalIso(day, minutes),
        amount,
        direction: "in",
        status: isQr && daysAgo === 0 && minutes > 14 * 60 ? "pending" : "received",
      });
    }

    if (daysAgo % 6 === 1) {
      rows.push({
        type: "supplier",
        timestamp: toLocalIso(day, 14 * 60 + 35),
        amount: Math.round((1500 + rand() * 4500) / 100) * 100,
        direction: "out",
        status: "received",
        note: "Stock purchase",
      });
    }
  }

  rows.sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1));
  return rows.map((r, i) => ({ ...r, id: formatTxnId(FIRST_ID - i) }));
}

export const NEXT_TXN_NUMBER = FIRST_ID + 1;
