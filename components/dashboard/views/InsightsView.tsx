"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  AudioLines,
  BarChart3,
  Banknote,
  CalendarDays,
  Check,
  Clock3,
  Lightbulb,
  Mic,
  Plus,
  ScanLine,
  Sparkles,
  X,
} from "lucide-react";

import { BarChart } from "@/components/dashboard/BarChart";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { Panel, PeriodSelect } from "@/components/dashboard/primitives";
import { RecentPayments } from "@/components/dashboard/RecentPayments";
import { useI18n } from "@/components/i18n/LanguageProvider";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { labelStep, salesSeries, summarize, transactionsInPeriod, type Period, type SeriesPoint } from "@/lib/dashboard/analytics";
import { cn } from "@/lib/utils";

interface SavedInsight {
  id: string;
  question: string;
  title: string;
  explanation: string;
  recommendation: string;
  period: Period;
  chart: SeriesPoint[];
  sales: number;
  change: number;
  count: number;
  createdAt: string;
}

interface SpeechResult {
  readonly results: ArrayLike<{
    readonly 0: { readonly transcript: string };
    readonly isFinal: boolean;
  }>;
}

interface SpeechRecognizer {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechResult) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}

interface SpeechWindow extends Window {
  SpeechRecognition?: new () => SpeechRecognizer;
  webkitSpeechRecognition?: new () => SpeechRecognizer;
}

export function InsightsView() {
  const { transactions } = useDashboard();
  const { t, lang, fmt } = useI18n();
  const [period, setPeriod] = useState<Period>("month");
  const [question, setQuestion] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState("");
  const [result, setResult] = useState<SavedInsight | null>(null);
  const [savedInsights, setSavedInsights] = useState<SavedInsight[]>([]);
  const recognition = useRef<SpeechRecognizer | null>(null);
  const analysisTimeout = useRef<number | null>(null);
  const summary = useMemo(() => summarize(transactions, period), [transactions, period]);
  const chart = useMemo(() => salesSeries(transactions, period, lang), [transactions, period, lang]);
  const periodTransactions = useMemo(() => transactionsInPeriod(transactions, period), [transactions, period]);
  const recent = useMemo(() => transactions.filter((txn) => txn.direction === "in").slice(0, 3), [transactions]);

  const copy =
    lang === "bn"
      ? {
          title: "আপনার ব্যবসার অন্তর্দৃষ্টি",
          assistantLabel: "এআই আর্থিক সহায়ক",
          subtitle: "একটি প্রশ্ন করুন, লেনদেনের তথ্য থেকে চার্টসহ সহজবোধ্য বিশ্লেষণ পান।",
          ask: "এআই-কে জিজ্ঞাসা করুন",
          saved: "আপনার অন্তর্দৃষ্টি",
          savedDesc: "আপনার তৈরি করা বিশ্লেষণগুলো এখানে সাজানো থাকবে।",
          noInsights: "এখনো কোনো অন্তর্দৃষ্টি সংরক্ষণ করা হয়নি",
          noInsightsDesc: "এআই-কে একটি প্রশ্ন করুন। তৈরি বিশ্লেষণটি এখানে যোগ করতে পারবেন।",
          newInsight: "নতুন বিশ্লেষণ",
          sales: "মোট বিক্রি",
          received: "প্রাপ্ত অর্থ",
          pending: "বাকি পেমেন্ট",
          trend: "বিক্রির প্রবণতা",
          recent: "সাম্প্রতিক পেমেন্ট",
          askTitle: "আপনি কী জানতে চান?",
          askDesc: "আপনার প্রশ্ন লিখুন অথবা কণ্ঠে বলুন। লেনদেনের সারাংশ ব্যবহার করে একটি ডেমো বিশ্লেষণ তৈরি হবে।",
          placeholder: "যেমন: এই মাসে আমার বিক্রি কেমন চলছে?",
          tryAsk: "এটি চেষ্টা করুন",
          analyze: "বিশ্লেষণ তৈরি করুন",
          analyzing: "বিশ্লেষণ তৈরি হচ্ছে…",
          speak: "কণ্ঠে বলুন",
          listening: "শুনছি…",
          voiceUnsupported: "এই ব্রাউজারে কণ্ঠে লেখার সুবিধা নেই। প্রশ্নটি লিখে দিন।",
          voiceError: "কণ্ঠ শনাক্ত করা যায়নি। আবার চেষ্টা করুন বা প্রশ্নটি লিখুন।",
          result: "আপনার বিশ্লেষণ",
          chartTitle: "বিক্রির ধরণ",
          explanation: "এর মানে কী",
          recommendation: "সুপারিশ",
          save: "অন্তর্দৃষ্টিতে যোগ করুন",
          back: "প্রশ্ন সম্পাদনা করুন",
          basedOn: "{count}টি লেনদেন · {period}",
          periodLabel: "সময়কাল",
          questionLabel: "আপনার প্রশ্ন",
          emptyQuestion: "বিশ্লেষণ তৈরি করতে একটি প্রশ্ন লিখুন।",
          salesTitle: "বিক্রির বিশ্লেষণ",
          cashTitle: "ক্যাশ ফ্লো বিশ্লেষণ",
          salesExplanation: "এই সময়ে মোট বিক্রি {sales}। আগের সময়ের তুলনায় বিক্রি {change}% {direction} হয়েছে।",
          cashExplanation: "এই সময়ে {received} টাকা পেয়েছেন এবং {pending} টাকা পেমেন্ট বাকি আছে।",
          salesRecommendation: "বিক্রির প্রবণতা দেখে ব্যস্ত সময়ে পণ্য মজুত রাখুন এবং বিক্রির চ্যানেলগুলো নিয়মিত পর্যবেক্ষণ করুন।",
          cashRecommendation: "বাকি পেমেন্টগুলো পর্যালোচনা করুন এবং পরবর্তী সরবরাহকারী পরিশোধের জন্য ক্যাশ ব্যালেন্স পরিকল্পনা করুন।",
          up: "বেড়েছে",
          down: "কমেছে",
          flat: "একই রয়েছে",
          suggested: ["এই মাসে আমার বিক্রি কেমন চলছে?", "কত টাকা পেমেন্ট এখনো বাকি?", "আমার ক্যাশ ফ্লো কেমন?"],
          today: "আজ",
          week: "এই সপ্তাহ",
          month: "এই মাস",
        }
      : {
          title: "Business insights",
          assistantLabel: "AI financial assistant",
          subtitle: "Ask a question and get a clear, chart-backed analysis of your transaction data.",
          ask: "Ask AI about your business",
          saved: "Your insights",
          savedDesc: "Analyses you create will be organized here for easy reference.",
          noInsights: "No saved insights yet",
          noInsightsDesc: "Ask AI a question. Your generated analysis can be added here.",
          newInsight: "New analysis",
          sales: "Total sales",
          received: "Received",
          pending: "Pending payments",
          trend: "Sales trend",
          recent: "Recent payments",
          askTitle: "What would you like to know?",
          askDesc: "Type a question or use your voice. A demo analysis will be generated from your transaction summary.",
          placeholder: "For example: How are my sales doing this month?",
          tryAsk: "Try asking",
          analyze: "Generate analysis",
          analyzing: "Preparing analysis…",
          speak: "Use voice",
          listening: "Listening…",
          voiceUnsupported: "Voice input is not available in this browser. Please type your question.",
          voiceError: "Couldn't recognize speech. Try again or type your question.",
          result: "Your analysis",
          chartTitle: "Sales breakdown",
          explanation: "What this means",
          recommendation: "Recommendation",
          save: "Add to insights",
          back: "Edit question",
          basedOn: "{count} transactions · {period}",
          periodLabel: "Time period",
          questionLabel: "Your question",
          emptyQuestion: "Enter a question to generate an analysis.",
          salesTitle: "Sales performance",
          cashTitle: "Cash flow overview",
          salesExplanation: "Recorded sales totaled {sales}. Compared with the previous period, sales are {direction} {change}%.",
          cashExplanation: "{received} has been received so far, with {pending} in payments still pending.",
          salesRecommendation: "Use this sales trend to plan stock for busy periods and keep tracking which payment channels are performing.",
          cashRecommendation: "Review pending payments and plan your available balance around upcoming supplier costs.",
          up: "up",
          down: "down",
          flat: "unchanged",
          suggested: ["How are my sales doing this month?", "How much is still awaiting payment?", "How is my cash flow?"],
          today: "Today",
          week: "This week",
          month: "This month",
        };
  const periodName = period === "today" ? copy.today : period === "week" ? copy.week : copy.month;
  const pendingTransactions = periodTransactions.filter((txn) => txn.direction === "in" && txn.status === "pending");
  const pendingAmount = pendingTransactions.reduce((sum, txn) => sum + txn.amount, 0);

  useEffect(() => {
    return () => {
      recognition.current?.stop();
      if (analysisTimeout.current) window.clearTimeout(analysisTimeout.current);
    };
  }, []);

  function startVoiceInput() {
    const speechWindow = window as SpeechWindow;
    const SpeechRecognitionApi = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!SpeechRecognitionApi) {
      setVoiceMessage(copy.voiceUnsupported);
      return;
    }
    recognition.current?.stop();
    const instance = new SpeechRecognitionApi();
    instance.lang = lang === "bn" ? "bn-BD" : "en-US";
    instance.interimResults = false;
    instance.continuous = false;
    const existingQuestion = question.trim();
    instance.onresult = (event) => {
      const transcript = Array.from(event.results)
        .filter((result) => result.isFinal)
        .map((result) => result[0].transcript.trim())
        .filter(Boolean)
        .join(" ");
      if (transcript) setQuestion(`${existingQuestion}${existingQuestion ? " " : ""}${transcript}`);
    };
    instance.onerror = () => {
      setListening(false);
      setVoiceMessage(copy.voiceError);
    };
    instance.onend = () => setListening(false);
    recognition.current = instance;
    setVoiceMessage("");
    setListening(true);
    instance.start();
  }

  function generateAnalysis() {
    if (!question.trim()) {
      setVoiceMessage(copy.emptyQuestion);
      return;
    }
    setAnalyzing(true);
    analysisTimeout.current = window.setTimeout(() => {
      const normalizedQuestion = question.toLowerCase();
      const isCashQuestion = /cash|flow|pending|payment|ক্যাশ|বাকি|পেমেন্ট/.test(normalizedQuestion);
      const direction = summary.change.sales > 0 ? copy.up : summary.change.sales < 0 ? copy.down : copy.flat;
      setResult({
        id: `insight-${Date.now()}`,
        question: question.trim(),
        title: isCashQuestion ? copy.cashTitle : copy.salesTitle,
        explanation: isCashQuestion
          ? copy.cashExplanation
              .replace("{received}", fmt.taka(summary.received))
              .replace("{pending}", fmt.taka(pendingAmount))
          : copy.salesExplanation
              .replace("{sales}", fmt.taka(summary.sales))
              .replace("{direction}", direction)
              .replace("{change}", fmt.num(Math.abs(summary.change.sales))),
        recommendation: isCashQuestion ? copy.cashRecommendation : copy.salesRecommendation,
        period,
        chart,
        sales: summary.sales,
        change: summary.change.sales,
        count: periodTransactions.length,
        createdAt: new Date().toISOString(),
      });
      setAnalyzing(false);
    }, 650);
  }

  function saveAnalysis() {
    if (!result) return;
    setSavedInsights((current) => [result, ...current]);
    setResult(null);
    setQuestion("");
    setDialogOpen(false);
  }

  function openAnalysis(insight: SavedInsight) {
    setQuestion(insight.question);
    setResult(insight);
    setDialogOpen(true);
  }

  const openNewAnalysis = () => {
    setQuestion("");
    setResult(null);
    setVoiceMessage("");
    setDialogOpen(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-5 rounded-3xl bg-linear-to-br from-deep-cobalt to-royal p-5 text-white shadow-[0_12px_36px_rgba(23,43,77,0.12)] sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90">
            <Sparkles className="size-4 text-[#ffd194]" />
            {copy.assistantLabel}
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{copy.title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">{copy.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={openNewAnalysis}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-deep-cobalt shadow-sm transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-royal"
        >
          <Sparkles className="size-4 text-royal" />
          {copy.ask}
        </button>
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(250px,0.6fr)]">
        <Panel>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-deep-cobalt">{copy.saved}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{copy.savedDesc}</p>
            </div>
            <button
              type="button"
              onClick={openNewAnalysis}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border px-3.5 text-sm font-semibold text-royal transition hover:bg-royal/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            >
              <Plus className="size-4" />
              {copy.newInsight}
            </button>
          </div>

          {savedInsights.length === 0 ? (
            <div className="mt-5 flex flex-col items-center rounded-2xl border border-dashed border-border bg-canvas/60 px-5 py-8 text-center">
              <span className="grid size-12 place-items-center rounded-2xl bg-royal/8 text-royal">
                <Lightbulb className="size-6" />
              </span>
              <p className="mt-3 font-semibold text-deep-cobalt">{copy.noInsights}</p>
              <p className="mt-1 max-w-md text-sm leading-6 text-muted-foreground">{copy.noInsightsDesc}</p>
              <button
                type="button"
                onClick={openNewAnalysis}
                className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-royal px-4 text-sm font-semibold text-white transition hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
              >
                <Sparkles className="size-4" />
                {copy.ask}
              </button>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {savedInsights.map((insight) => (
                <li key={insight.id} className="py-4 first:pt-2 last:pb-0">
                  <button
                    type="button"
                    onClick={() => openAnalysis(insight)}
                    className="group flex w-full items-start gap-3 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                  >
                    <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-royal/8 text-royal">
                      <BarChart3 className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-deep-cobalt">{insight.title}</span>
                        <span className="rounded-full bg-canvas px-2.5 py-1 text-xs font-medium text-muted-foreground">
                          {insight.period === "today" ? copy.today : insight.period === "week" ? copy.week : copy.month}
                        </span>
                        <span className="text-xs text-muted-foreground">{fmt.dateTime(insight.createdAt)}</span>
                      </span>
                      <span className="mt-1 block truncate text-sm text-muted-foreground">{insight.question}</span>
                      <span className="mt-2 block text-sm leading-5 text-deep-cobalt/80">{insight.explanation}</span>
                    </span>
                    <span className="mt-2 hidden shrink-0 items-center gap-1 text-sm font-semibold text-royal sm:inline-flex">
                      <span>{fmt.taka(insight.sales)}</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-deep-cobalt">{t(`summary.${period}`)}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{copy.periodLabel}</p>
            </div>
            <PeriodSelect
              value={period}
              onChange={setPeriod}
              className="w-36"
              icon={<CalendarDays className="size-4 text-royal" />}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              { label: copy.sales, value: summary.sales, icon: BarChart3, tone: "blue" },
              { label: copy.received, value: summary.received, icon: Banknote, tone: "green" },
              { label: copy.pending, value: summary.pending, icon: Clock3, tone: "orange" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3 rounded-2xl bg-canvas px-3.5 py-3">
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-xl",
                      item.tone === "green"
                        ? "bg-emerald-50 text-success"
                        : item.tone === "orange"
                          ? "bg-orange-50 text-tangerine-ink"
                          : "bg-royal/8 text-royal"
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-muted-foreground">{item.label}</span>
                    <span className="mt-0.5 block truncate font-bold tabular-nums text-deep-cobalt">{fmt.taka(item.value)}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(300px,0.8fr)]">
        <Panel>
          <div className="mb-2 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-deep-cobalt">{copy.trend}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{periodName}</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-royal/8 px-3 py-1.5 text-sm font-semibold text-royal">
              {summary.change.sales >= 0 ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}
              {fmt.num(Math.abs(summary.change.sales))}%
            </span>
          </div>
          <BarChart
            className="mt-4"
            variant="stacked"
            data={chart.map((point) => ({ label: point.label, values: [point.qr, point.cash] }))}
            labelEvery={labelStep(period)}
          />
          <div className="mt-3 flex flex-wrap gap-4 border-t border-border pt-3 text-xs font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="size-2.5 rounded-sm bg-royal" /> {t("stat.qrPayments")}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-2.5 rounded-sm bg-[#bcd2fb]" /> {t("stat.cashSales")}
            </span>
          </div>
        </Panel>
        <RecentPayments title={copy.recent} layout="inline" transactions={recent} />
      </div>

      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) {
            setResult(null);
            setAnalyzing(false);
            if (analysisTimeout.current) window.clearTimeout(analysisTimeout.current);
            recognition.current?.stop();
          }
        }}
      >
        <DialogContent
          title={result ? copy.result : copy.askTitle}
          description={result ? result.question : copy.askDesc}
          className="sm:max-w-3xl"
        >
          {result ? (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-royal/8 px-3 py-1.5 text-xs font-semibold text-royal">
                  <Sparkles className="size-3.5" />
                  {result.period === "today" ? copy.today : result.period === "week" ? copy.week : copy.month}
                </span>
                <span className="text-xs text-muted-foreground">
                  {copy.basedOn
                    .replace("{count}", fmt.num(result.count))
                    .replace(
                      "{period}",
                      result.period === "today" ? copy.today : result.period === "week" ? copy.week : copy.month
                    )}
                </span>
              </div>
              <section className="rounded-2xl border border-border p-4 sm:p-5" aria-labelledby="insight-chart-title">
                <h3 id="insight-chart-title" className="font-bold text-deep-cobalt">{copy.chartTitle}</h3>
                <BarChart
                  className="mt-4"
                  variant="stacked"
                  data={result.chart.map((point) => ({ label: point.label, values: [point.qr, point.cash] }))}
                  labelEvery={labelStep(result.period)}
                />
                <div className="mt-2 flex flex-wrap gap-4 text-xs font-medium text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <span className="size-2.5 rounded-sm bg-royal" /> {t("stat.qrPayments")}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="size-2.5 rounded-sm bg-[#bcd2fb]" /> {t("stat.cashSales")}
                  </span>
                </div>
              </section>
              <div className="grid gap-3 sm:grid-cols-2">
                <section className="rounded-2xl bg-canvas p-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-deep-cobalt">
                    <BarChart3 className="size-4 text-royal" />
                    {copy.explanation}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{result.explanation}</p>
                </section>
                <section className="rounded-2xl bg-amber-50/80 p-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-deep-cobalt">
                    <Lightbulb className="size-4 text-amber-700" />
                    {copy.recommendation}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{result.recommendation}</p>
                </section>
              </div>
              <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-4 text-sm font-semibold text-deep-cobalt transition hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                >
                  <X className="size-4" />
                  {copy.back}
                </button>
                <button
                  type="button"
                  onClick={saveAnalysis}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-royal px-4 text-sm font-bold text-white transition hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
                >
                  <Check className="size-4" />
                  {copy.save}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <label htmlFor="insights-question" className="text-sm font-semibold text-deep-cobalt">
                {copy.questionLabel}
              </label>
              <div className="relative">
                <textarea
                  id="insights-question"
                  value={question}
                  onChange={(event) => {
                    setQuestion(event.target.value);
                    setVoiceMessage("");
                  }}
                  placeholder={copy.placeholder}
                  rows={4}
                  className="w-full resize-y rounded-2xl border border-border bg-white px-4 py-3 pr-14 text-sm leading-6 text-deep-cobalt placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                />
                <button
                  type="button"
                  onClick={listening ? () => recognition.current?.stop() : startVoiceInput}
                  aria-label={listening ? copy.listening : copy.speak}
                  className={cn(
                    "absolute bottom-3 right-3 grid size-10 place-items-center rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal",
                    listening ? "bg-rose-100 text-rose-700" : "bg-royal/8 text-royal hover:bg-royal/15"
                  )}
                >
                  {listening ? <AudioLines className="size-5 animate-pulse" /> : <Mic className="size-5" />}
                </button>
              </div>
              <p aria-live="polite" className={cn("min-h-5 text-xs", voiceMessage ? "text-amber-800" : "text-muted-foreground")}>
                {voiceMessage || (listening ? copy.listening : copy.speak)}
              </p>
              <div className="-mt-1">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{copy.tryAsk}</p>
                <div className="flex flex-wrap gap-2">
                  {copy.suggested.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => {
                        setQuestion(prompt);
                        setVoiceMessage("");
                      }}
                      className="min-h-9 rounded-full border border-border px-3 text-xs font-medium text-deep-cobalt transition hover:border-royal/40 hover:bg-royal/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-end border-t border-border pt-4">
                <button
                  type="button"
                  onClick={generateAnalysis}
                  disabled={analyzing}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-royal px-5 text-sm font-bold text-white transition hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
                >
                  <Sparkles className={cn("size-4", analyzing && "animate-pulse")} />
                  {analyzing ? copy.analyzing : copy.analyze}
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
