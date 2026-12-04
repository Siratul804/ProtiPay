"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";

import {
  INITIAL_NOTIFICATIONS,
  INITIAL_SECURITY,
  MERCHANT,
  MOCK_NOW,
  type AppNotification,
  type Merchant,
  type NotificationKey,
  type NotificationKind,
  type SecuritySettings,
  type Transaction,
} from "@/lib/constants/dashboard";
import { clearStorage, readStorage, writeStorage } from "@/lib/dashboard/browser";
import { NEXT_TXN_NUMBER, formatTxnId, generateTransactions } from "@/lib/dashboard/generate";
import { toLocalIso } from "@/lib/format";

// v2: notifications store message keys instead of English text.
const STORAGE_KEY = "protipay-demo-v2";
const GENERATED = generateTransactions();

/* ---------------- state ---------------- */

interface PersistedState {
  added: Transaction[];
  merchant: Merchant;
  notifications: AppNotification[];
  security: SecuritySettings;
  nextNumber: number;
}

const INITIAL: PersistedState = {
  added: [],
  merchant: MERCHANT,
  notifications: INITIAL_NOTIFICATIONS,
  security: INITIAL_SECURITY,
  nextNumber: NEXT_TXN_NUMBER,
};

type Action =
  | { type: "hydrate"; state: PersistedState }
  | { type: "reset" }
  | { type: "addTransaction"; txn: Transaction; notification?: AppNotification }
  | { type: "updateMerchant"; patch: Partial<Merchant> }
  | { type: "updateSecurity"; patch: Partial<SecuritySettings> }
  | { type: "notify"; notification: AppNotification }
  | { type: "markRead"; id: string }
  | { type: "markAllRead" }
  | { type: "clearNotifications" };

function reducer(state: PersistedState, action: Action): PersistedState {
  switch (action.type) {
    case "hydrate":
      return { ...INITIAL, ...action.state };
    case "reset":
      return INITIAL;
    case "addTransaction":
      return {
        ...state,
        added: [action.txn, ...state.added],
        nextNumber: state.nextNumber + 1,
        notifications: action.notification ? [action.notification, ...state.notifications] : state.notifications,
      };
    case "updateMerchant":
      return { ...state, merchant: { ...state.merchant, ...action.patch } };
    case "updateSecurity":
      return { ...state, security: { ...state.security, ...action.patch } };
    case "notify":
      return { ...state, notifications: [action.notification, ...state.notifications] };
    case "markRead":
      return {
        ...state,
        notifications: state.notifications.map((n) => (n.id === action.id ? { ...n, read: true } : n)),
      };
    case "markAllRead":
      return { ...state, notifications: state.notifications.map((n) => ({ ...n, read: true })) };
    case "clearNotifications":
      return { ...state, notifications: [] };
  }
}

/* ---------------- toasts ---------------- */

export interface Toast {
  id: number;
  message: string;
  tone: "success" | "info" | "error";
}

/* ---------------- dialogs ---------------- */

export type DialogName = "accept" | "record" | "loan" | "more" | "logout" | null;

/* ---------------- context ---------------- */

interface DashboardContextValue {
  transactions: Transaction[];
  merchant: Merchant;
  notifications: AppNotification[];
  security: SecuritySettings;
  unreadCount: number;
  /** Demo "now" with the browser's current clock time, for newly created records. */
  nowTimestamp: () => string;
  addTransaction: (t: Omit<Transaction, "id" | "timestamp">) => Transaction;
  updateMerchant: (patch: Partial<Merchant>) => void;
  updateSecurity: (patch: Partial<SecuritySettings>) => void;
  notify: (kind: NotificationKind, key: NotificationKey, params?: AppNotification["params"]) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  clearNotifications: () => void;
  resetDemo: () => void;
  toasts: Toast[];
  toast: (message: string, tone?: Toast["tone"]) => void;
  dismissToast: (id: number) => void;
  dialog: DialogName;
  openDialog: (name: DialogName) => void;
  selectedTxn: Transaction | null;
  openTransaction: (t: Transaction | null) => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used inside <DashboardProvider>");
  return ctx;
}

function nowTimestamp() {
  const now = new Date();
  const base = new Date(MOCK_NOW);
  return toLocalIso(base, now.getHours() * 60 + now.getMinutes());
}

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastSeq = useRef(0);
  const [dialog, setDialog] = useState<DialogName>(null);
  const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);

  // Restore saved demo changes after the first render (keeps server and client HTML identical).
  useEffect(() => {
    const saved = readStorage<PersistedState>(STORAGE_KEY);
    if (saved) dispatch({ type: "hydrate", state: saved });
  }, []);

  // Never write the untouched defaults: on first mount they'd overwrite saved data before it loads.
  useEffect(() => {
    if (state !== INITIAL) writeStorage(STORAGE_KEY, state);
  }, [state]);

  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const toast = useCallback(
    (message: string, tone: Toast["tone"] = "success") => {
      const id = ++toastSeq.current;
      setToasts((t) => [...t.slice(-2), { id, message, tone }]);
      setTimeout(() => dismissToast(id), 3500);
    },
    [dismissToast]
  );

  const addTransaction = useCallback(
    (t: Omit<Transaction, "id" | "timestamp">) => {
      const txn: Transaction = { ...t, id: formatTxnId(state.nextNumber), timestamp: nowTimestamp() };
      dispatch({ type: "addTransaction", txn });
      return txn;
    },
    [state.nextNumber]
  );

  const notify = useCallback((kind: NotificationKind, key: NotificationKey, params?: AppNotification["params"]) => {
    dispatch({
      type: "notify",
      notification: { id: `n${Date.now()}`, kind, key, params, timestamp: nowTimestamp(), read: false },
    });
  }, []);

  const resetDemo = useCallback(() => {
    clearStorage(STORAGE_KEY);
    dispatch({ type: "reset" });
  }, []);

  const transactions = useMemo(() => [...state.added, ...GENERATED], [state.added]);

  const value: DashboardContextValue = {
    transactions,
    merchant: state.merchant,
    notifications: state.notifications,
    security: state.security,
    unreadCount: state.notifications.filter((n) => !n.read).length,
    nowTimestamp,
    addTransaction,
    updateMerchant: (patch) => dispatch({ type: "updateMerchant", patch }),
    updateSecurity: (patch) => dispatch({ type: "updateSecurity", patch }),
    notify,
    markRead: (id) => dispatch({ type: "markRead", id }),
    markAllRead: () => dispatch({ type: "markAllRead" }),
    clearNotifications: () => dispatch({ type: "clearNotifications" }),
    resetDemo,
    toasts,
    toast,
    dismissToast,
    dialog,
    openDialog: setDialog,
    selectedTxn,
    openTransaction: setSelectedTxn,
  };

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}
