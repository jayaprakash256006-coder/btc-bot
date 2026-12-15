import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { SignedOrder } from "@polymarket/client";
import { legsFromHistory } from "@/lib/latch/history";
import { MarketStream, type MarketStreamUpdate } from "@/lib/latch/market-stream.server";
import {
  loadMarket,
  loadQuotes,
  type ClockInfo,
  type WindowInfo,
} from "@/lib/latch/polymarket";
import { isoAt, nextCycleBoundary, STRATEGY_CYCLE_MS } from "@/lib/latch/schedule";
import {
  decide,
  opposite,
  shownCents,
  shouldStop,
  type LegPhase,
  type Side,
} from "@/lib/latch/strategy";
import {
  defaultDiagnostics,
  defaultSettings,
  type DeskSettings,
  type FeedSource,
  type FeedState,
  type LatencyDiagnostics,
  type LatencyTrace,
  type LegView,
  type MarketView,
  type Quote,
  type TapeItem,
  type TradeFill,
  type WalletMode,
} from "@/lib/latch/store";

const POLL_MS = 500;
const STATE_FILE = join(process.cwd(), "data", "latch-state.json");
const PAPER_ONLY = true;
const STALE_MS = 15_000;
const CYCLE_GRACE_MS = 30_000;
const ABSOLUTE_MAX_PRICE = 0.99;
const MAX_TRACES = 24;
const WEBHOOK_TIMEOUT_MS = 5_000;
const QUOTE_MAX_AGE_MS = 4_000;
const REST_REFRESH_MS = 1_000;
const PERIODIC_EVAL_MS = 1_000;
const REST_SKIP_TOLERANCE_MS = 2_000;

function readTradeWebhook(): string {
  const raw = (process.env.LATCH_TRADE_WEBHOOK_URL ?? "").trim();
  if (!raw) return "";
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : "";
  } catch {
    return "";
  }
}

const TRADE_WEBHOOK_URL = readTradeWebhook();

function stamp() {
  return new Date().toISOString();
}

function logInfo(message: string) {
  console.log(`[latch] ${stamp()} ${message}`);
}

function logError(message: string, err?: unknown) {
  const detail = err instanceof Error ? err.message : err === undefined ? "" : String(err);
  console.error(`[latch] ${stamp()} ${message}${detail ? `: ${detail}` : ""}`);
}

type Memory = {
  settings: DeskSettings;
  armed: boolean;
  feed: FeedState;
  market: MarketView | null;
  up: Quote;
  down: Quote;
  quoteAt: { yes: number; no: number };
  serverMs: number;
  clock: ClockInfo;
  clockCheckedAt: number;
  streamClockSamples: number[];
  streamClockOffset: number | null;
  streamClockAt: number;
  lastTickMs: number;
  slug: string;
  clip1: LegPhase;
  clip2: LegPhase;
  firstSide: Side | null;
  secondSide: Side | null;
  firstUsd: number | null;
  secondUsd: number | null;
  secondPeak: number;
  attempts: { 1: number; 2: number };
  skipNoted: { 1: string; 2: string };
  history: TradeFill[];
  tape: TapeItem[];
  failNoted: string;
  sessionDetail: string;
  secret: string;
  stopped: boolean;
  tokens: { up: string; down: string } | null;
  window: WindowInfo | null;
  client: Secure | null;
  clientKey: string;
  misses: number;
  orderBusy: boolean;
  lastCycleAt: number;
  nextCycleAt: number;
  feedSource: FeedSource;
  lastMarketPollAt: number;
  lastQuotePollAt: number;
  lastRestQuoteAt: number;
  lastPeriodicConsiderAt: number;
  latencies: LatencyTrace[];
  latencyCount: number;
  lastErrorMessage: string;
  lastErrorAt: number;
  consecutiveFailures: number;
  healthChecks: number;
  lastHealthCheckAt: number;
  lastShutdownReason: string;
  lastShutdownAt: number;
  lastSavedAt: number;
  saveCount: number;
  lastSaveError: string;
  mirrorSent: number;
  mirrorFailed: number;
  mirrorLastAt: number;
  mirrorLastError: string;
};

type OrderResponse = {
  ok: boolean;
  status?: string;
  orderId?: string;
  makingAmount?: string;
  takingAmount?: string;
  code?: string;
  message?: string;
};

type Secure = {
  placeMarketOrder: (args: Record<string, unknown>) => Promise<OrderResponse>;
  createMarketOrder: (args: Record<string, unknown>) => Promise<SignedOrder>;
  postOrder: (order: SignedOrder) => Promise<OrderResponse>;
  cancelOrder: (args: { orderId: string }) => Promise<unknown>;
};

export type DeskSnapshot = DeskSettings & {
  armed: boolean;
  feed: FeedState;
  serverNow: number;
  serverMs: number;
  lastTickMs: number;
  market: MarketView | null;
  up: Quote;
  down: Quote;
  clip1: LegView;
  clip2: LegView;
  firstSide: Side | null;
  secondSide: Side | null;
  firstUsd: number | null;
  secondUsd: number | null;
  history: TradeFill[];
  tape: TapeItem[];
  keySet: boolean;
  sessionDetail: string;
  diagnostics: LatencyDiagnostics;
};

type Slot = {
  timer?: ReturnType<typeof setInterval>;
  boot?: Promise<void>;
  mem?: Memory;
  ticking?: boolean;
  tickStarted: number;
  startedAt?: number;
  restored?: boolean;
  shuttingDown?: boolean;
  signalsInstalled?: boolean;
  saveChain?: Promise<void>;
  stream?: MarketStream;
};

const slot: Slot = ((globalThis as { __latch?: Slot }).__latch ??= { tickStarted: 0 });

function mem(): Memory {
  slot.mem ??= {
    settings: { ...defaultSettings },
    armed: true,
    feed: "connecting",
    market: null,
    up: { bid: null, ask: null },
    down: { bid: null, ask: null },
    quoteAt: { yes: 0, no: 0 },
    serverMs: Date.now(),
    clock: { offsetMs: 0, syncedAt: null, ageMs: null, source: "local" },
    clockCheckedAt: 0,
    streamClockSamples: [],
    streamClockOffset: null,
    streamClockAt: 0,
    lastTickMs: 0,
    slug: "",
    clip1: "idle",
    clip2: "idle",
    firstSide: null,
    secondSide: null,
    firstUsd: null,
    secondUsd: null,
    secondPeak: 0,
    attempts: { 1: 0, 2: 0 },
    skipNoted: { 1: "", 2: "" },
    history: [],
    tape: [],
    failNoted: "",
    sessionDetail: "",
    secret: "",
    stopped: false,
    tokens: null,
    window: null,
    client: null,
    clientKey: "",
    misses: 0,
    orderBusy: false,
    lastCycleAt: 0,
    nextCycleAt: 0,
    feedSource: "none",
    lastMarketPollAt: 0,
    lastQuotePollAt: 0,
    lastRestQuoteAt: 0,
    lastPeriodicConsiderAt: 0,
    latencies: [],
    latencyCount: 0,
    lastErrorMessage: "",
    lastErrorAt: 0,
    consecutiveFailures: 0,
    healthChecks: 0,
    lastHealthCheckAt: 0,
    lastShutdownReason: "",
    lastShutdownAt: 0,
    lastSavedAt: 0,
    saveCount: 0,
    lastSaveError: "",
    mirrorSent: 0,
    mirrorFailed: 0,
    mirrorLastAt: 0,
    mirrorLastError: "",
  };
  return slot.mem;
}

function effectiveClock(): {
  offsetMs: number;
  source: "exchange" | "ws" | "local";
  at: number | null;
} {
  const m = mem();
  const now = Date.now();
  const wsOffset =
    m.streamClockOffset != null && m.streamClockAt > 0 && now - m.streamClockAt < 120_000
      ? Math.round(m.streamClockOffset)
      : null;
  const exchangeOffset =
    m.clock.source === "exchange" &&
    m.clock.syncedAt != null &&
    m.clockCheckedAt > 0 &&
    now - m.clockCheckedAt < 120_000
      ? m.clock.offsetMs
      : null;
  // Both sources can only read the exchange clock early (network delay,
  // stale event stamps, whole-second /time), so the larger offset is the
  // tighter bound on the real skew.
  if (wsOffset != null && exchangeOffset != null) {
    return wsOffset >= exchangeOffset
      ? { offsetMs: wsOffset, source: "ws", at: m.streamClockAt }
      : { offsetMs: exchangeOffset, source: "exchange", at: m.clockCheckedAt };
  }
  if (wsOffset != null) {
    return { offsetMs: wsOffset, source: "ws", at: m.streamClockAt };
  }
  if (exchangeOffset != null) {
    return { offsetMs: exchangeOffset, source: "exchange", at: m.clockCheckedAt };
  }
  return { offsetMs: 0, source: "local", at: null };
}

function serverNow(): number {
  return Date.now() + effectiveClock().offsetMs;
}

function view(phase: LegPhase): LegView {
  if (phase === "inflight") return "working";
  if (phase === "done") return "filled";
  if (phase === "blocked") return "blocked";
  return "idle";
}

export function snapshot(): DeskSnapshot {
  const m = mem();
  return {
    ...m.settings,
    armed: m.armed,
    feed: m.feed,
    serverNow: serverNow(),
    serverMs: m.serverMs,
    lastTickMs: m.lastTickMs,
    market: m.market,
    up: m.up,
    down: m.down,
    clip1: view(m.clip1),
    clip2: view(m.clip2),
    firstSide: m.firstSide,
    secondSide: m.secondSide,
    firstUsd: m.firstUsd,
    secondUsd: m.secondUsd,
    history: m.history,
    tape: m.tape,
    keySet: m.secret.trim().length > 0,
    sessionDetail: m.sessionDetail,
    diagnostics: diagnosticsView(),
  };
}

function diagnosticsView(): LatencyDiagnostics {
  const m = mem();
  const now = Date.now();
  const stream = slot.stream?.health(now);
  const clock = effectiveClock();
  const clockAge = clock.at != null ? now - clock.at : null;
  const restAge = m.lastTickMs > 0 ? now - m.lastTickMs : null;
  const feed =
    m.feedSource === "rest"
      ? {
          source: m.feedSource,
          state: (m.feed === "live" ? "live" : m.feed === "connecting" ? "connecting" : "down") as
            | "connecting"
            | "live"
            | "down",
          connected: true,
          ready: Boolean(m.tokens),
          fresh: m.feed === "live" && restAge != null && restAge <= STALE_MS,
          lastMessageAgeMs: restAge,
          reconnects: 0,
          bookReady: {
            yes: Boolean(m.up.bid != null || m.up.ask != null),
            no: Boolean(m.down.bid != null || m.down.ask != null),
          },
          lastError: m.lastErrorMessage || null,
          clockOffsetMs: clock.offsetMs,
          clockAgeMs: clockAge,
          clockSource: clock.source,
        }
      : stream
        ? {
            source: m.feedSource,
            state: stream.state,
            connected: stream.connected,
            ready: stream.ready,
            fresh: stream.fresh,
            lastMessageAgeMs: stream.lastMessageAgeMs,
            reconnects: stream.reconnects,
            bookReady: stream.bookReady,
            lastError: stream.lastError,
            clockOffsetMs: clock.offsetMs,
            clockAgeMs: clockAge,
            clockSource: clock.source,
          }
        : {
            ...defaultDiagnostics.feed,
            source: m.feedSource,
            state: m.feed,
            lastError: m.lastErrorMessage || null,
            clockOffsetMs: clock.offsetMs,
            clockAgeMs: clockAge,
            clockSource: clock.source,
          };
  const fills = m.latencies
    .map((trace) => trace.trigger_to_fill_ms)
    .filter((value): value is number => value != null)
    .sort((a, b) => a - b);
  return {
    feed,
    count: m.latencyCount,
    last: m.latencies[0] ?? null,
    recent: m.latencies.slice(0, 8),
    p50TriggerToFillMs: percentile(fills, 0.5),
    p95TriggerToFillMs: percentile(fills, 0.95),
  };
}

function percentile(values: number[], p: number): number | null {
  if (values.length === 0) return null;
  const index = Math.min(values.length - 1, Math.max(0, Math.ceil(values.length * p) - 1));
  return Math.round(values[index] * 10) / 10;
}

function pickSettings(input: Partial<DeskSettings>): DeskSettings {
  const base = { ...defaultSettings, ...mem().settings };
  const num = (value: unknown, min: number, max: number, fallback: number) => {
    const n = typeof value === "number" ? value : Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  };
  return {
    stake: Math.round(num(input.stake ?? base.stake, 0.01, 5000, base.stake) * 100) / 100,
    yesCents: Math.round(num(input.yesCents ?? base.yesCents, 1, 99, base.yesCents)),
    noCents: Math.round(num(input.noCents ?? base.noCents, 1, 99, base.noCents)),
    multiplier: num(input.multiplier ?? base.multiplier, 0.1, 20, base.multiplier),
    windowSec: Math.round(num(input.windowSec ?? base.windowSec, 5, 300, base.windowSec)),
    maxSpreadCents: Math.round(
      num(input.maxSpreadCents ?? base.maxSpreadCents, 0, 20, base.maxSpreadCents),
    ),
    stopCents: Math.round(num(input.stopCents ?? base.stopCents, 0, 99, base.stopCents)),
    liftToMin: false,
    mode: "paper",
    walletMode:
      input.walletMode === "eoa" || input.walletMode === "deposit" || input.walletMode === "proxy"
        ? input.walletMode
        : base.walletMode,
    funder: typeof input.funder === "string" ? input.funder.slice(0, 80) : base.funder,
    rememberKey: Boolean(input.rememberKey ?? base.rememberKey),
  };
}

export function updateSettings(input: Partial<DeskSettings>) {
  const m = mem();
  const prev = `${m.settings.walletMode}:${m.settings.funder}`;
  m.settings = pickSettings(input);
  const next = `${m.settings.walletMode}:${m.settings.funder}`;
  if (prev !== next) {
    m.client = null;
    m.clientKey = "";
  }
  void persist();
}

export function updateSecret(_value: string) {
  const m = mem();
  m.secret = "";
  m.client = null;
  m.clientKey = "";
  m.sessionDetail = "Paper-only deployment. Live trading is disabled.";
  void persist();
}

export function updateArmed(armed: boolean) {
  mem().armed = armed;
  tape(
    armed ? "hot" : "muted",
    armed ? "Armed on the server" : "Disarmed",
    armed ? "It keeps running if this page is closed." : "The server will not open new clips.",
  );
  logInfo(`bot state=${armed ? "active" : "idle"} (server persistent)`);
  void persist();
}

function tape(tone: TapeItem["tone"], title: string, detail: string, ms?: number) {
  const row: TapeItem = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    at: Date.now(),
    tone,
    title,
    detail,
    ms,
  };
  const m = mem();
  m.tape = [row, ...m.tape].slice(0, 40);
}

function resetWindow(nextSlug: string, title: string, endMs: number) {
  const m = mem();
  const previous = m.slug;
  if (previous && m.clip1 === "done") {
    const rows = m.history.filter((trade) => trade.slug === previous);
    const first = rows.find((trade) => trade.clip === 1) ?? null;
    const second = rows.find((trade) => trade.clip === 2) ?? null;
    if (first && !second) {
      const need = m.settings.noCents;
      if (m.secondPeak >= need) {
        tape(
          "warn",
          "Trade 2 missed",
          `The desk saw the opposite ask at ${m.secondPeak}¢ (trigger ${need}¢) but no second fill was recorded.`,
        );
        logError(
          `trade 2 missed slug=${previous} peak=${m.secondPeak} trigger=${need} feedSource=${m.feedSource}`,
        );
      } else if (m.stopped) {
        tape(
          "muted",
          "Trade 2 not taken",
          m.secondPeak > 0
            ? `Trade 1 was stopped out; the opposite ask peaked at ${m.secondPeak}¢ (trigger ${need}¢).`
            : `Trade 1 was stopped out; the opposite ask never reached ${need}¢.`,
        );
      } else if (m.secondPeak > 0) {
        tape(
          "muted",
          "Trade 2 not taken",
          `The desk saw the opposite ask peak at ${m.secondPeak}¢; the trigger is ${need}¢.`,
        );
      } else {
        tape("muted", "Trade 2 not taken", "No second fill was recorded for this window.");
      }
    }
  }
  m.slug = nextSlug;
  m.lastCycleAt = Date.now();
  m.nextCycleAt = endMs > m.lastCycleAt ? endMs : nextCycleBoundary(m.lastCycleAt);
  m.clip1 = "idle";
  m.clip2 = "idle";
  m.firstSide = null;
  m.secondSide = null;
  m.firstUsd = null;
  m.secondUsd = null;
  m.secondPeak = 0;
  m.lastPeriodicConsiderAt = 0;
  m.attempts = { 1: 0, 2: 0 };
  m.skipNoted = { 1: "", 2: "" };
  m.stopped = false;
  m.tokens = null;
  m.window = null;
  m.up = { bid: null, ask: null };
  m.down = { bid: null, ask: null };
  m.quoteAt = { yes: 0, no: 0 };
  if (previous) {
    m.history = m.history.map((trade) =>
      trade.slug === previous ? { ...trade, closed: true } : trade,
    );
  }
  tape("muted", "New window", title);
  logInfo(
    `strategy cycle start slug=${nextSlug} armed=${m.armed} paperOnly=${PAPER_ONLY} next=${isoAt(m.nextCycleAt)}`,
  );
  void persist();
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function withTimeout<T>(promise: Promise<T>, ms: number, message: string): Promise<T> {
  return Promise.race([
    promise,
    wait(ms).then(() => {
      throw new Error(message);
    }),
  ]);
}

function mirrorText(trade: TradeFill): string {
  const side = trade.side === "yes" ? "Up / YES" : "Down / NO";
  return `Latch ${trade.mode} buy · Trade ${trade.clip} · ${side} · $${trade.usd.toFixed(2)} at ${Math.round(trade.ask * 100)}¢ · ${trade.title}`;
}

async function deliverTradeMirror(body: string) {
  const m = mem();
  let lastError = "";
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);
    try {
      const response = await fetch(TRADE_WEBHOOK_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body,
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      m.mirrorSent += 1;
      m.mirrorLastAt = Date.now();
      m.mirrorLastError = "";
      logInfo(`trade mirrored attempt=${attempt}`);
      return;
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      if (attempt < 3) await wait(attempt * 750);
    } finally {
      clearTimeout(timer);
    }
  }
  m.mirrorFailed += 1;
  m.mirrorLastAt = Date.now();
  m.mirrorLastError = lastError.slice(0, 200);
  logError("trade webhook failed", lastError);
}

function mirrorTrade(trade: TradeFill) {
  if (!TRADE_WEBHOOK_URL) return;
  const text = mirrorText(trade);
  const body = JSON.stringify({
    content: text,
    text,
    event: "latch.trade",
    trade: { ...trade, atIso: new Date(trade.at).toISOString() },
  });
  void deliverTradeMirror(body);
}

function ensureStream(): MarketStream {
  slot.stream ??= new MarketStream({
    onUpdate: handleStreamUpdate,
    onState: handleStreamState,
    onError: handleStreamError,
    onRecovered: () => logInfo("market stream recovered"),
  });
  slot.stream.start();
  return slot.stream;
}

function noteSecondPeak() {
  const m = mem();
  if (m.clip1 !== "done" || !m.firstSide || m.clip2 !== "idle") return;
  const side = opposite(m.firstSide);
  const ask = side === "yes" ? m.up.ask : m.down.ask;
  const cents = shownCents(ask);
  if (cents == null) return;
  if (cents > m.secondPeak) {
    m.secondPeak = cents;
  }
}

function handleStreamUpdate(update: MarketStreamUpdate) {
  const m = mem();
  m.lastTickMs = Math.max(m.lastTickMs, update.receivedAt);
  if (update.exchangeTs != null && update.type === "price_change") {
    const sample = update.receivedAt - update.exchangeTs;
    if (Math.abs(sample) < 10_000) {
      const samples = [...m.streamClockSamples, sample].slice(-31).sort((a, b) => a - b);
      m.streamClockSamples = samples;
      const start = samples.length >= 5 ? 1 : 0;
      const lower = samples.slice(start, start + 3);
      m.streamClockOffset = -Math.round(
        lower.reduce((sum, value) => sum + value, 0) / lower.length,
      );
      m.streamClockAt = update.receivedAt;
    }
  }
  m.serverMs = serverNow();
  if (update.ready) {
    const localEventAt =
      update.exchangeTs != null && m.streamClockOffset != null
        ? update.exchangeTs - m.streamClockOffset
        : update.receivedAt;
    const olderThanRestSnapshot =
      m.lastRestQuoteAt > 0 && localEventAt + REST_SKIP_TOLERANCE_MS < m.lastRestQuoteAt;
    if (!olderThanRestSnapshot) {
      if (update.side === "yes") {
        m.up = update.quote;
        m.quoteAt.yes = update.receivedAt;
      } else {
        m.down = update.quote;
        m.quoteAt.no = update.receivedAt;
      }
      noteSecondPeak();
    }
  }
  m.feed = "live";
  m.feedSource = "ws";
  m.misses = 0;
  clearFeedFailure();
  if (!update.ready || !update.bestChanged) return;
  markHistory();
  scheduleConsider(update.receivedAt, update.exchangeTs, "ws");
}

function handleStreamState(state: string) {
  const m = mem();
  if (state === "connecting" || state === "reconnecting") {
    if (!slot.stream?.isFresh()) m.feed = m.market ? "connecting" : "down";
  } else if (state === "live") {
    m.feedSource = "ws";
  } else if (state === "idle") {
    if (m.feedSource === "ws" && m.feed === "live") m.feed = "connecting";
  }
}

let lastStreamErrorAt = 0;

function handleStreamError(message: string) {
  const now = Date.now();
  if (now - lastStreamErrorAt < 5_000) return;
  lastStreamErrorAt = now;
  logError("market stream error", message);
}

function clearFeedFailure() {
  const m = mem();
  if (m.consecutiveFailures > 0) {
    if (m.feed === "down") {
      logInfo(`market feed recovered after ${m.consecutiveFailures} failed attempt(s)`);
    }
    m.consecutiveFailures = 0;
    m.lastErrorMessage = "";
    m.lastErrorAt = 0;
  }
  m.failNoted = "";
}

function markHistory() {
  const m = mem();
  const slug = m.market?.slug;
  if (!slug) return;
  m.history = m.history.map((trade) => {
    if (trade.slug !== slug || trade.closed || trade.exit != null) return trade;
    const mark = trade.side === "yes" ? m.up.bid : m.down.bid;
    if (mark == null || (trade.mark != null && Math.abs(trade.mark - mark) < 0.005)) return trade;
    return { ...trade, mark };
  });
}

function applyWindow(market: { serverMs: number; window: WindowInfo; clock: ClockInfo }) {
  const m = mem();
  const { window } = market;
  const changed = window.slug !== m.slug;
  m.serverMs = market.serverMs;
  m.clock = market.clock;
  m.clockCheckedAt = Date.now();
  m.window = window;
  m.market = {
    slug: window.slug,
    title: window.title,
    endMs: window.endMs,
    startMs: window.startMs,
    minShares: window.minShares,
    tick: window.tick,
    accepting: window.accepting,
  };
  if (window.slug !== m.slug) resetWindow(window.slug, window.title, window.endMs);
  if (m.nextCycleAt <= Date.now()) {
    m.nextCycleAt =
      window.endMs > Date.now() ? window.endMs : nextCycleBoundary(Date.now());
  }
  m.tokens = { up: window.up, down: window.down };
  ensureStream().setTokens(window.up, window.down);
  if (changed) warmExecution();
}

let executionWarm: Promise<void> | null = null;

function warmExecution() {
  if (PAPER_ONLY || mem().settings.mode !== "live" || !mem().secret.trim()) return;
  if (executionWarm) return;
  executionWarm = (async () => {
    const m = mem();
    const tokens = m.tokens;
    if (!tokens) return;
    const client = await ensureClient();
    const { OrderSide, OrderType } = await import("@polymarket/client");
    const usd = Math.max(0.01, m.settings.stake);
    const maxPrice = Math.min(ABSOLUTE_MAX_PRICE, m.settings.yesCents / 100, m.settings.noCents / 100);
    await Promise.allSettled(
      [tokens.up, tokens.down].map((assetId) =>
        client.createMarketOrder({
          assetId,
          side: OrderSide.BUY,
          amount: usd.toFixed(2),
          maxSpend: usd.toFixed(2),
          maxPrice: maxPrice.toFixed(2),
          orderType: OrderType.FAK,
        }),
      ),
    );
    logInfo(`execution caches warmed slug=${m.slug}`);
  })()
    .catch((err) => logError("execution warm-up failed", err))
    .finally(() => {
      executionWarm = null;
    });
}

function scheduleConsider(
  bookReceivedAt: number,
  exchangeTs: number | null,
  source: FeedSource,
) {
  const m = mem();
  if (!m.armed || !m.market || m.orderBusy) return;
  const now = serverNow();
  if (now >= m.market.endMs) return;
  m.orderBusy = true;
  void consider(now, m.market.endMs, { bookReceivedAt, exchangeTs, source })
    .catch((err) => logError("strategy tick failed", err))
    .finally(() => {
      mem().orderBusy = false;
    });
}

async function tick() {
  if (slot.ticking || slot.shuttingDown) return;
  slot.ticking = true;
  slot.tickStarted = Date.now();
  const m = mem();
  try {
    const startedAt = Date.now();
    const before = slot.stream?.health(startedAt);
    if (before?.lastMessageAt) m.lastTickMs = Math.max(m.lastTickMs, before.lastMessageAt);
    const streamFresh = slot.stream?.isFresh(startedAt) ?? false;
    const pollMs = streamFresh ? 2_000 : 1_000;
    const nearBoundary = Boolean(m.window && m.window.endMs - startedAt < 2_500);
    const marketDue =
      !m.window || nearBoundary || startedAt - m.lastMarketPollAt >= pollMs;

    if (marketDue) {
      try {
        const market = await withTimeout(loadMarket(), 6_000, "Market metadata timed out.");
        m.lastMarketPollAt = Date.now();
        applyWindow(market);
      } catch (err) {
        if (!(slot.stream?.isFresh())) throw err;
      }
    }

    const fresh = slot.stream?.isFresh() ?? false;
    const nowSrv = serverNow();
    const windowEnd = m.market?.endMs ?? 0;
    const inWindow = Boolean(
      m.armed &&
        m.market &&
        nowSrv >= windowEnd - m.settings.windowSec * 1000 &&
        nowSrv < windowEnd,
    );
    if (fresh) {
      const health = slot.stream?.health();
      if (health?.lastMessageAt) m.lastTickMs = Math.max(m.lastTickMs, health.lastMessageAt);
      m.feed = "live";
      m.feedSource = "ws";
      m.serverMs = nowSrv;
      m.misses = 0;
      clearFeedFailure();
      if (!inWindow) return;
      const quoteStale =
        startedAt - m.quoteAt.yes > QUOTE_MAX_AGE_MS ||
        startedAt - m.quoteAt.no > QUOTE_MAX_AGE_MS;
      if (!quoteStale) {
        if (startedAt - m.lastPeriodicConsiderAt >= PERIODIC_EVAL_MS) {
          m.lastPeriodicConsiderAt = startedAt;
          markHistory();
          scheduleConsider(health?.lastEventAt ?? startedAt, null, "ws");
        }
        return;
      }
      // Heartbeats keep the socket "fresh" even when the book stopped
      // printing, so refresh through REST whenever a side goes quiet.
      if (startedAt - m.lastQuotePollAt < REST_REFRESH_MS) return;
    }

    if (!m.window) throw new Error("Could not load the Bitcoin window.");
    const pollStartedAt = Date.now();
    m.lastQuotePollAt = pollStartedAt;
    const quotes = await withTimeout(
      loadQuotes(m.window),
      5_000,
      "Market order books timed out.",
    );
    m.lastRestQuoteAt = pollStartedAt;
    const receivedAt = Date.now();
    m.up = quotes.up;
    m.down = quotes.down;
    m.quoteAt = { yes: receivedAt, no: receivedAt };
    m.lastTickMs = receivedAt;
    m.feed = "live";
    m.feedSource = "rest";
    m.serverMs = serverNow();
    m.misses = 0;
    clearFeedFailure();
    noteSecondPeak();
    markHistory();
    scheduleConsider(receivedAt, null, "rest");
  } catch (err) {
    m.misses += 1;
    m.consecutiveFailures += 1;
    m.lastErrorAt = Date.now();
    const message = err instanceof Error ? err.message : "Failed to fetch market data.";
    m.lastErrorMessage = message;
    if (m.market && m.misses < 8) return;
    m.feed = "down";
    m.feedSource = "none";
    if (m.failNoted !== message) {
      m.failNoted = message;
      logError(`market feed error (${m.consecutiveFailures})`, message);
      tape("warn", "Market feed", message);
    } else if (m.consecutiveFailures % 20 === 0) {
      logError(`market feed still down (${m.consecutiveFailures})`, message);
    }
  } finally {
    slot.ticking = false;
  }
}

type FeedTiming = {
  bookReceivedAt: number | null;
  exchangeTs: number | null;
  source: FeedSource;
};

async function consider(now: number, endMs: number, feed: FeedTiming) {
  if (slot.shuttingDown) return;
  const m = mem();
  if (!m.market) return;
  if (await tryStop()) return;
  const triggerDetectedAt = Date.now();
  const decision = decide({
    now,
    endMs,
    yes: m.up,
    no: m.down,
    clip1: m.clip1,
    clip2: m.clip2,
    firstSide: m.firstSide,
    firstSpent: m.firstUsd,
    cfg: {
      stake: m.settings.stake,
      firstCents: m.settings.yesCents,
      secondCents: m.settings.noCents,
      multiplier: m.settings.multiplier,
      windowMs: m.settings.windowSec * 1000,
      maxSpreadCents: m.settings.maxSpreadCents,
    },
  });
  if (decision.kind === "none") return;
  if (decision.kind === "skip") {
    if (m.skipNoted[decision.clip] === decision.reason) return;
    m.skipNoted[decision.clip] = decision.reason;
    logInfo(
      `trade ${decision.clip} skipped slug=${m.slug} reason=${decision.reason} paperOnly=${PAPER_ONLY}`,
    );
    tape("warn", decision.clip === 1 ? "Trade 1 skipped" : "Trade 2 skipped", decision.reason);
    return;
  }
  const phase = decision.clip === 1 ? m.clip1 : m.clip2;
  if (phase !== "idle") return;
  if (PAPER_ONLY || m.settings.mode === "paper") {
    const preparedAt = Date.now();
    const shares = decision.usd / decision.ask;
    const submittedAt = Date.now();
    const fillAt = Date.now();
    rememberBuy(
      decision.clip,
      decision.side,
      decision.usd,
      decision.ask,
      shares,
      Math.round(fillAt - triggerDetectedAt),
    );
    recordLatency({
      triggerDetectedAt,
      bookReceivedAt: feed.bookReceivedAt,
      exchangeTs: feed.exchangeTs,
      preparedAt,
      submittedAt,
      ackAt: null,
      fillAt,
      clip: decision.clip,
      side: decision.side,
      price: decision.ask,
      usd: decision.usd,
      shares,
      source: feed.source,
      simulated: true,
      status: "filled",
    });
    return;
  }
  if (!m.secret.trim()) {
    noteLiveKey();
    return;
  }
  await liveBuy(decision.clip, decision.side, decision.usd, decision.ask, decision.maxPrice, {
    triggerDetectedAt,
    bookReceivedAt: feed.bookReceivedAt,
    exchangeTs: feed.exchangeTs,
    source: feed.source,
  });
}

function recordLatency(input: {
  triggerDetectedAt: number;
  bookReceivedAt: number | null;
  exchangeTs: number | null;
  preparedAt: number;
  submittedAt: number;
  ackAt: number | null;
  fillAt: number | null;
  clip: 1 | 2;
  side: Side;
  price: number;
  usd: number;
  shares: number | null;
  source: FeedSource;
  simulated: boolean;
  status: LatencyTrace["status"];
}) {
  const m = mem();
  const receivedServer =
    input.bookReceivedAt != null ? input.bookReceivedAt + effectiveClock().offsetMs : null;
  const feedDelay =
    receivedServer != null && input.exchangeTs != null
      ? Math.round(receivedServer - input.exchangeTs)
      : null;
  const triggerProcessing = Math.max(
    0,
    input.triggerDetectedAt - (input.bookReceivedAt ?? input.triggerDetectedAt),
  );
  const trace: LatencyTrace = {
    id: `${input.triggerDetectedAt.toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    at: input.triggerDetectedAt,
    slug: m.slug,
    clip: input.clip,
    side: input.side,
    mode: m.settings.mode,
    source: input.source,
    price: input.price,
    usd: input.usd,
    shares: input.shares,
    status: input.status,
    simulated: input.simulated,
    book_received_at: input.bookReceivedAt ?? input.triggerDetectedAt,
    trigger_detected_at: input.triggerDetectedAt,
    order_prepared_at: input.preparedAt,
    order_submitted_at: input.submittedAt,
    exchange_ack_at: input.ackAt,
    fill_at: input.fillAt,
    exchange_ts: input.exchangeTs,
    feed_delay_ms: feedDelay,
    trigger_processing_ms: triggerProcessing,
    order_preparation_ms: Math.max(0, input.preparedAt - input.triggerDetectedAt),
    submit_to_ack_ms:
      input.ackAt != null ? Math.max(0, input.ackAt - input.submittedAt) : null,
    trigger_to_fill_ms:
      input.fillAt != null ? Math.max(0, input.fillAt - input.triggerDetectedAt) : null,
  };
  m.latencies = [trace, ...m.latencies].slice(0, MAX_TRACES);
  m.latencyCount += 1;
  logInfo(
    `latency ${JSON.stringify({
      slug: trace.slug,
      clip: trace.clip,
      side: trace.side,
      status: trace.status,
      simulated: trace.simulated,
      source: trace.source,
      feed_delay_ms: trace.feed_delay_ms,
      trigger_processing_ms: trace.trigger_processing_ms,
      order_preparation_ms: trace.order_preparation_ms,
      submit_to_ack_ms: trace.submit_to_ack_ms,
      trigger_to_fill_ms: trace.trigger_to_fill_ms,
      book_received_at: trace.book_received_at,
      trigger_detected_at: trace.trigger_detected_at,
      order_prepared_at: trace.order_prepared_at,
      order_submitted_at: trace.order_submitted_at,
      exchange_ack_at: trace.exchange_ack_at,
      fill_at: trace.fill_at,
    })}`,
  );
}

async function tryStop(): Promise<boolean> {
  const m = mem();
  if (m.stopped || m.clip1 !== "done" || !m.firstSide) return false;
  const book = m.firstSide === "yes" ? m.up : m.down;
  const price = shouldStop(book, m.settings.stopCents);
  if (price == null) return false;
  const open = m.history.find(
    (trade) => trade.slug === m.slug && trade.clip === 1 && trade.exit == null,
  );
  if (!open) {
    m.stopped = true;
    return true;
  }
  if (m.settings.mode === "paper" || open.mode === "paper") {
    closeFirst(price);
    return true;
  }
  if (!m.secret.trim()) {
    noteLiveKey();
    return false;
  }
  return liveSell(open.side, open.shares, price);
}

function closeFirst(price: number) {
  const m = mem();
  m.stopped = true;
  m.history = m.history.map((trade) =>
    trade.slug === m.slug && trade.clip === 1 && trade.exit == null
      ? { ...trade, exit: price, mark: price }
      : trade,
  );
  logInfo(`stop closed trade 1 slug=${m.slug} price=${price.toFixed(4)}`);
  tape(
    "hot",
    "Stop closed trade 1",
    `Sold at ${Math.round(price * 100)}¢, the price that was available.`,
  );
  void persist();
}

function rememberBuy(
  clip: 1 | 2,
  side: Side,
  usd: number,
  ask: number,
  shares: number,
  latencyMs?: number,
) {
  const m = mem();
  if (!m.market) return;
  const mark = side === "yes" ? m.up.bid : m.down.bid;
  const label = side === "yes" ? "Up / YES" : "Down / NO";
  if (clip === 1) {
    m.clip1 = "done";
    m.firstSide = side;
    m.firstUsd = usd;
  } else {
    m.clip2 = "done";
    m.secondSide = side;
    m.secondUsd = usd;
  }
  const row: TradeFill = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    at: Date.now(),
    slug: m.market.slug,
    title: m.market.title,
    endMs: m.market.endMs,
    clip,
    side,
    usd,
    ask,
    shares,
    mode: m.settings.mode,
    mark,
    exit: null,
    closed: false,
  };
  m.history = [row, ...m.history].slice(0, 80);
  logInfo(
    `${m.settings.mode} buy clip=${clip} side=${side} usd=${usd.toFixed(2)} ask=${ask.toFixed(4)} slug=${m.market.slug}`,
  );
  const title =
    m.settings.mode === "paper"
      ? `Paper trade ${clip} · ${label}`
      : `Live trade ${clip} · ${label}`;
  tape(
    side === "yes" ? "up" : "down",
    title,
    `Bought $${usd.toFixed(2)} at ${Math.round(ask * 100)}¢.`,
    latencyMs,
  );
  mirrorTrade(row);
  void persist();
}

function noteLiveKey() {
  const m = mem();
  const detail = "Add the private key. Live will not send orders until it is saved on the server.";
  if (m.sessionDetail === detail) return;
  m.sessionDetail = detail;
  tape("warn", "Live needs a key", detail);
}

async function liveBuy(
  clip: 1 | 2,
  side: Side,
  usd: number,
  ask: number,
  maxPrice: number,
  timing: {
    triggerDetectedAt: number;
    bookReceivedAt: number | null;
    exchangeTs: number | null;
    source: FeedSource;
  },
) {
  if (PAPER_ONLY) return;
  const m = mem();
  const trace = (input: {
    preparedAt: number;
    submittedAt: number;
    ackAt: number | null;
    fillAt: number | null;
    shares: number | null;
    status: LatencyTrace["status"];
  }) =>
    recordLatency({
      ...timing,
      ...input,
      clip,
      side,
      price: ask,
      usd,
      simulated: false,
    });
  const asset = side === "yes" ? m.tokens?.up : m.tokens?.down;
  if (!asset) {
    trace({
      preparedAt: timing.triggerDetectedAt,
      submittedAt: timing.triggerDetectedAt,
      ackAt: null,
      fillAt: null,
      shares: null,
      status: "error",
    });
    return;
  }
  if (m.attempts[clip] >= 8) {
    if (clip === 1) m.clip1 = "blocked";
    else m.clip2 = "blocked";
    tape("warn", `Trade ${clip} paused`, "Stopped after 8 live misses this window.");
    trace({
      preparedAt: timing.triggerDetectedAt,
      submittedAt: timing.triggerDetectedAt,
      ackAt: null,
      fillAt: null,
      shares: null,
      status: "error",
    });
    return;
  }
  m.attempts[clip] += 1;
  if (clip === 1) m.clip1 = "inflight";
  else m.clip2 = "inflight";
  let preparedAt = timing.triggerDetectedAt;
  let submittedAt = timing.triggerDetectedAt;
  try {
    const client = await ensureClient();
    const { OrderSide, OrderType } = await import("@polymarket/client");
    const signed = await client.createMarketOrder({
      assetId: asset,
      side: OrderSide.BUY,
      amount: usd.toFixed(2),
      maxSpend: usd.toFixed(2),
      maxPrice: Math.min(maxPrice, ABSOLUTE_MAX_PRICE).toFixed(2),
      orderType: OrderType.FAK,
    });
    preparedAt = Date.now();
    submittedAt = Date.now();
    const response = await client.postOrder(signed);
    const ackAt = Date.now();
    if (response.ok && response.status === "live") {
      if (response.orderId) {
        try {
          await client.cancelOrder({ orderId: response.orderId });
        } catch {
          /* already gone */
        }
      }
      if (clip === 1) m.clip1 = "idle";
      else m.clip2 = "idle";
      tape("warn", `Trade ${clip} rested`, "FAK came back live and was cancelled. Retrying.");
      trace({ preparedAt, submittedAt, ackAt, fillAt: null, shares: null, status: "missed" });
      return;
    }
    if (response.ok && (response.status === "matched" || response.status === "delayed")) {
      const spent = Number(response.makingAmount);
      const got = Number(response.takingAmount);
      const filled = Number.isFinite(spent) && spent > 0 ? spent : usd;
      const shares = Number.isFinite(got) && got > 0 ? got : filled / ask;
      rememberBuy(clip, side, filled, ask, shares, Math.round(ackAt - timing.triggerDetectedAt));
      trace({ preparedAt, submittedAt, ackAt, fillAt: ackAt, shares, status: "filled" });
      m.sessionDetail = "Live order matched.";
      return;
    }
    if (clip === 1) m.clip1 = "idle";
    else m.clip2 = "idle";
    const message = response.ok ? response.status : response.message;
    if ((response.ok ? response.status : response.code) === "insufficient_balance_or_allowance") {
      if (clip === 1) m.clip1 = "blocked";
      else m.clip2 = "blocked";
      m.sessionDetail = "Not enough pUSD or allowance on the funder wallet.";
      tape("hot", `Trade ${clip} rejected`, m.sessionDetail);
      trace({ preparedAt, submittedAt, ackAt, fillAt: null, shares: null, status: "error" });
      return;
    }
    tape("warn", `Trade ${clip} missed`, String(message ?? "Order was not filled."));
    trace({ preparedAt, submittedAt, ackAt, fillAt: null, shares: null, status: "missed" });
  } catch (err) {
    if (clip === 1 && m.clip1 === "inflight") m.clip1 = "idle";
    if (clip === 2 && m.clip2 === "inflight") m.clip2 = "idle";
    const message = err instanceof Error ? err.message : "Order failed";
    m.sessionDetail = message;
    tape("hot", `Trade ${clip} error`, message);
    trace({
      preparedAt,
      submittedAt,
      ackAt: null,
      fillAt: null,
      shares: null,
      status: "error",
    });
  }
}

async function liveSell(side: Side, shares: number, price: number): Promise<boolean> {
  if (PAPER_ONLY) return false;
  const m = mem();
  const asset = side === "yes" ? m.tokens?.up : m.tokens?.down;
  if (!asset || !(shares > 0)) return false;
  try {
    const client = await ensureClient();
    const { OrderSide, OrderType } = await import("@polymarket/client");
    const response = await client.placeMarketOrder({
      assetId: asset,
      side: OrderSide.SELL,
      shares: shares.toFixed(4),
      minPrice: "0.01",
      orderType: OrderType.FAK,
    });
    if (response.ok && response.status === "live") {
      if (response.orderId) {
        try {
          await client.cancelOrder({ orderId: response.orderId });
        } catch {
          /* already gone */
        }
      }
      tape(
        "warn",
        "Stop rested",
        "The sell came back live and was cancelled. Retrying at the next price.",
      );
      return false;
    }
    if (response.ok && (response.status === "matched" || response.status === "delayed")) {
      closeFirst(price);
      return true;
    }
    tape("warn", "Stop missed", String(response.ok ? response.status : response.message));
    return false;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Stop failed";
    m.sessionDetail = message;
    tape("hot", "Stop error", message);
    return false;
  }
}

async function ensureClient(): Promise<Secure> {
  if (PAPER_ONLY) throw new Error("Live trading is disabled on this deployment.");
  const m = mem();
  const stamp = `${m.secret}:${m.settings.walletMode}:${m.settings.funder.trim().toLowerCase()}`;
  if (m.client && m.clientKey === stamp) return m.client;
  const { createSecureClient } = await import("@polymarket/client");
  const { privateKey: makeSigner } = await import("@polymarket/client/viem");
  const { privateKeyToAccount } = await import("viem/accounts");
  const pk = normalizeKey(m.secret);
  const account = privateKeyToAccount(pk);
  const wallet = resolveWallet(m.settings.walletMode, m.settings.funder, account.address);
  const client = (await createSecureClient({
    signer: makeSigner(pk),
    ...(wallet ? { wallet } : {}),
  })) as unknown as Secure;
  m.client = client;
  m.clientKey = stamp;
  m.sessionDetail = `Signing as ${shortAddr(wallet || account.address)}.`;
  return client;
}

function resolveWallet(mode: WalletMode, funder: string, eoa: string): string | undefined {
  if (mode === "eoa") return eoa;
  if (mode === "deposit") return undefined;
  const addr = funder.trim();
  if (!/^0x[0-9a-fA-F]{40}$/.test(addr)) {
    throw new Error("Paste the Polymarket wallet address that holds pUSD.");
  }
  return addr;
}

function normalizeKey(raw: string): `0x${string}` {
  const trimmed = raw.trim();
  if (!trimmed) throw new Error("Private key is empty.");
  const hex = trimmed.startsWith("0x") || trimmed.startsWith("0X") ? trimmed : `0x${trimmed}`;
  if (!/^0x[0-9a-fA-F]{64}$/.test(hex)) throw new Error("Private key must be 64 hex characters.");
  return hex as `0x${string}`;
}

function shortAddr(addr: string): string {
  return addr.length > 10 ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : addr;
}

function persist(): Promise<void> {
  const m = mem();
  const payload = {
    version: 2,
    settings: m.settings,
    armed: m.armed,
    history: m.history,
    tape: m.tape,
    slug: m.slug,
    clip1: m.clip1,
    clip2: m.clip2,
    firstSide: m.firstSide,
    secondSide: m.secondSide,
    firstUsd: m.firstUsd,
    secondUsd: m.secondUsd,
    stopped: m.stopped,
    secret: "",
    market: m.market,
    up: m.up,
    down: m.down,
    serverMs: m.serverMs,
    lastTickMs: m.lastTickMs,
    lastCycleAt: m.lastCycleAt,
    nextCycleAt: m.nextCycleAt,
    lastShutdownReason: slot.shuttingDown ? m.lastShutdownReason : "",
    lastShutdownAt: slot.shuttingDown ? m.lastShutdownAt : 0,
  };
  const run = async () => {
    try {
      await mkdir(dirname(STATE_FILE), { recursive: true });
      const tmp = `${STATE_FILE}.tmp`;
      await writeFile(tmp, JSON.stringify(payload));
      await rename(tmp, STATE_FILE);
      m.lastSavedAt = Date.now();
      m.saveCount += 1;
      m.lastSaveError = "";
    } catch (err) {
      m.lastSaveError = err instanceof Error ? err.message : "Could not save state.";
      logError("could not save state", err);
    }
  };
  slot.saveChain = (slot.saveChain ?? Promise.resolve()).catch(() => undefined).then(run);
  return slot.saveChain;
}

async function restore() {
  const m = mem();
  let loaded = false;
  try {
    const raw = (await readFile(STATE_FILE, "utf8")).replace(/^\uFEFF/, "");
    const parsed = JSON.parse(raw) as Partial<Memory> & { settings?: Partial<DeskSettings> };
    if (parsed.settings) m.settings = pickSettings(parsed.settings);
    if (typeof parsed.armed === "boolean") m.armed = parsed.armed;
    if (Array.isArray(parsed.history)) m.history = parsed.history.slice(0, 80);
    if (Array.isArray(parsed.tape)) m.tape = parsed.tape.slice(0, 40);
    if (typeof parsed.slug === "string") m.slug = parsed.slug;
    if (parsed.clip1 === "idle" || parsed.clip1 === "done" || parsed.clip1 === "blocked")
      m.clip1 = parsed.clip1;
    if (parsed.clip2 === "idle" || parsed.clip2 === "done" || parsed.clip2 === "blocked")
      m.clip2 = parsed.clip2;
    if (parsed.firstSide === "yes" || parsed.firstSide === "no") m.firstSide = parsed.firstSide;
    if (parsed.secondSide === "yes" || parsed.secondSide === "no") m.secondSide = parsed.secondSide;
    if (typeof parsed.firstUsd === "number") m.firstUsd = parsed.firstUsd;
    if (typeof parsed.secondUsd === "number") m.secondUsd = parsed.secondUsd;
    if (typeof parsed.stopped === "boolean") m.stopped = parsed.stopped;
    if (parsed.market && typeof parsed.market === "object") m.market = parsed.market;
    if (parsed.up && typeof parsed.up === "object") m.up = parsed.up;
    if (parsed.down && typeof parsed.down === "object") m.down = parsed.down;
    if (typeof parsed.serverMs === "number") m.serverMs = parsed.serverMs;
    if (typeof parsed.lastTickMs === "number") m.lastTickMs = parsed.lastTickMs;
    if (typeof parsed.lastCycleAt === "number") m.lastCycleAt = parsed.lastCycleAt;
    if (typeof parsed.nextCycleAt === "number") m.nextCycleAt = parsed.nextCycleAt;
    if (typeof parsed.lastShutdownReason === "string") {
      m.lastShutdownReason = parsed.lastShutdownReason.slice(0, 40);
    }
    if (typeof parsed.lastShutdownAt === "number") m.lastShutdownAt = parsed.lastShutdownAt;
    m.history = m.history.map((trade) => ({ ...trade, exit: trade.exit ?? null }));
    loaded = true;
  } catch {
    /* first boot uses defaults, armed */
  }
  m.settings.mode = "paper";
  m.secret = "";
  m.client = null;
  m.clientKey = "";
  m.tokens = null;
  m.window = null;
  m.up = { bid: null, ask: null };
  m.down = { bid: null, ask: null };
  m.quoteAt = { yes: 0, no: 0 };
  m.feed = "connecting";
  m.feedSource = "none";
  m.latencies = [];
  m.latencyCount = 0;
  m.orderBusy = false;
  m.consecutiveFailures = 0;
  m.lastErrorMessage = "";
  m.lastErrorAt = 0;
  m.secondPeak = 0;
  m.lastQuotePollAt = 0;
  m.lastRestQuoteAt = 0;
  m.lastPeriodicConsiderAt = 0;
  if (loaded) {
    const now = Date.now();
    const liveSlug = m.market && m.market.endMs > now ? m.market.slug : "";
    if (liveSlug) {
      // A restart inside a live window must keep the first leg, or Trade 2
      // can never fire for that window. Rebuild it from the saved fills.
      const legs = legsFromHistory(m.history, liveSlug);
      if (legs.clip1 === "done") {
        m.clip1 = "done";
        m.firstSide = legs.firstSide;
        m.firstUsd = legs.firstUsd;
        m.stopped = m.stopped || legs.stopped;
      }
      if (legs.clip2 === "done") {
        m.clip2 = "done";
        m.secondSide = legs.secondSide;
        m.secondUsd = legs.secondUsd;
      }
      if (m.clip1 !== "done") {
        if (m.clip1 !== "blocked") m.clip1 = "idle";
        m.firstSide = null;
        m.firstUsd = null;
      }
      if (m.clip2 !== "done") {
        if (m.clip2 !== "blocked") m.clip2 = "idle";
        m.secondSide = null;
        m.secondUsd = null;
      }
      m.history = m.history.map((trade) => ({
        ...trade,
        closed: trade.closed || trade.endMs <= now,
      }));
      tape(
        "muted",
        "Paper state restored",
        m.clip1 === "done"
          ? m.clip2 === "done"
            ? "Restart kept both paper legs for the live window."
            : "Restart kept Trade 1 and left Trade 2 armed for the live window."
          : "Restart restored the server state; the live window has no paper legs yet.",
      );
    } else {
      m.clip1 = "idle";
      m.clip2 = "idle";
      m.firstSide = null;
      m.secondSide = null;
      m.firstUsd = null;
      m.secondUsd = null;
      m.stopped = false;
      m.history = m.history.map((trade) => ({ ...trade, closed: true }));
      tape(
        "muted",
        "Paper state restored",
        "Restart reset open paper legs; history was closed at its last mark.",
      );
    }
    logInfo(
      `state restored history=${m.history.length} armed=${m.armed} clip1=${m.clip1} clip2=${m.clip2} firstSide=${m.firstSide ?? "-"} window=${liveSlug || "none"} previousShutdown=${m.lastShutdownReason || "unknown"} at=${isoAt(m.lastShutdownAt) ?? "unknown"}`,
    );
  } else {
    logInfo("state initialized with defaults (paper only, armed)");
  }
  slot.restored = true;
  await persist();
}

function installSignalHandlers() {
  if (slot.signalsInstalled) return;
  slot.signalsInstalled = true;
  const shutdown = (signal: "SIGTERM" | "SIGINT") => {
    if (slot.shuttingDown) return;
    slot.shuttingDown = true;
    if (slot.timer) clearInterval(slot.timer);
    slot.timer = undefined;
    slot.stream?.stop();
    const m = slot.mem;
    if (m) {
      m.lastShutdownReason = signal;
      m.lastShutdownAt = Date.now();
    }
    logInfo(
      `shutdown requested signal=${signal} state=${m?.armed ? "active" : "idle"} restored=${Boolean(slot.restored)}`,
    );
    if (!slot.restored) {
      logInfo("shutdown before state restore; nothing to save");
      process.exit(0);
    }
    const force = setTimeout(() => {
      logError("shutdown save timed out; exiting");
      process.exit(1);
    }, 5_000);
    force.unref();
    void persist().finally(() => {
      clearTimeout(force);
      logInfo(`shutdown complete signal=${signal}`);
      process.exit(0);
    });
  };
  process.once("SIGTERM", () => shutdown("SIGTERM"));
  process.once("SIGINT", () => shutdown("SIGINT"));
}

export function startDaemon() {
  installSignalHandlers();
  if (slot.timer) return;
  slot.startedAt ??= Date.now();
  slot.boot ??= restore()
    .then(() => {
      if (slot.timer || slot.shuttingDown) return;
      const m = mem();
      const now = Date.now();
      if (!(m.nextCycleAt > now) || m.nextCycleAt > now + STRATEGY_CYCLE_MS) {
        m.nextCycleAt = m.market && m.market.endMs > now ? m.market.endMs : nextCycleBoundary(now);
      }
      if (!m.lastCycleAt || m.lastCycleAt < now - STRATEGY_CYCLE_MS) m.lastCycleAt = now;
      void tick();
      slot.timer = setInterval(() => void tick(), POLL_MS);
      logInfo(
        `daemon running (PAPER ONLY, pid ${process.pid}) state=${m.armed ? "active" : "idle"} next=${isoAt(m.nextCycleAt)} persistence=ephemeral-file tradeLog=${TRADE_WEBHOOK_URL ? "durable-webhook" : "off"}`,
      );
    })
    .catch((err) => {
      slot.boot = undefined;
      logError("daemon failed to start", err);
    });
}

export async function whenReady() {
  startDaemon();
  await slot.boot;
}

export type LatchHealth = {
  status: "ok" | "degraded";
  http: "ok" | "unavailable";
  httpStatus: 200 | 503;
  ready: boolean;
  paperOnly: boolean;
  active: boolean;
  state: "active" | "idle" | "stopped";
  lastExecutionAt: number;
  lastExecutionAtIso: string;
  nextExecutionAt: number;
  nextExecutionAtIso: string;
  schedule: {
    cycleMs: number;
    pollMs: number;
    lastCycleAt: number;
    nextCycleAt: number;
    lastCycleAgeMs: number | null;
    cycleOverdue: boolean;
    lastPollAt: number;
    lastPollAgeMs: number | null;
  };
  server: {
    now: number;
    startedAt: number;
    uptimeMs: number;
    pid: number;
    node: string;
  };
  restart: {
    reason: string | null;
    at: number | null;
    atIso: string | null;
  };
  persistence: {
    backend: "ephemeral-json-file";
    durable: false;
    path: string;
    lastSavedAt: number | null;
    lastSavedAtIso: string | null;
    saveCount: number;
    lastError: string | null;
    tradeLog: {
      durable: boolean;
      sent: number;
      failed: number;
      lastAt: number | null;
      lastError: string | null;
    };
  };
  engine: {
    running: boolean;
    healthy: boolean;
    mode: "paper";
    armed: boolean;
    feed: FeedState;
    feedSource: FeedSource;
    diagnostics: LatencyDiagnostics;
    lastTickMs: number;
    lastTickAgeMs: number | null;
    stale: boolean;
    slug: string;
    market: MarketView | null;
    up: Quote;
    down: Quote;
    historyCount: number;
    openTrades: number;
    lastError: string | null;
    lastErrorAt: number | null;
    consecutiveFailures: number;
    healthChecks: number;
    lastHealthCheckAt: number | null;
  };
};

export function health(): LatchHealth {
  const m = mem();
  const now = Date.now();
  const lastTickAgeMs = m.lastTickMs > 0 ? now - m.lastTickMs : null;
  const lastCycleAgeMs = m.lastCycleAt > 0 ? now - m.lastCycleAt : null;
  const stale = lastTickAgeMs == null || lastTickAgeMs > STALE_MS;
  const running = Boolean(slot.timer);
  const cycleOverdue = m.nextCycleAt > 0 && m.nextCycleAt + CYCLE_GRACE_MS < now;
  const diagnostics = diagnosticsView();
  const healthy =
    running &&
    m.feed === "live" &&
    !stale &&
    diagnostics.feed.fresh &&
    Boolean(m.market) &&
    !cycleOverdue;
  const state = !running ? "stopped" : m.armed ? "active" : "idle";
  const lastExecutionAt = m.lastCycleAt || m.lastTickMs || slot.startedAt || now;
  let nextExecutionAt = m.nextCycleAt;
  if (!(nextExecutionAt > now) || nextExecutionAt > now + STRATEGY_CYCLE_MS) {
    nextExecutionAt = m.market && m.market.endMs > now ? m.market.endMs : nextCycleBoundary(now);
  }
  return {
    status: healthy ? "ok" : "degraded",
    http: running ? "ok" : "unavailable",
    httpStatus: running ? 200 : 503,
    ready: running,
    paperOnly: PAPER_ONLY,
    active: running && m.armed,
    state,
    lastExecutionAt,
    lastExecutionAtIso: isoAt(lastExecutionAt) ?? new Date(now).toISOString(),
    nextExecutionAt,
    nextExecutionAtIso: isoAt(nextExecutionAt) ?? new Date(now).toISOString(),
    schedule: {
      cycleMs: STRATEGY_CYCLE_MS,
      pollMs: POLL_MS,
      lastCycleAt: m.lastCycleAt,
      nextCycleAt: nextExecutionAt,
      lastCycleAgeMs,
      cycleOverdue,
      lastPollAt: m.lastTickMs,
      lastPollAgeMs: lastTickAgeMs,
    },
    server: {
      now,
      startedAt: slot.startedAt ?? 0,
      uptimeMs: slot.startedAt ? now - slot.startedAt : 0,
      pid: process.pid,
      node: process.version,
    },
    restart: {
      reason: m.lastShutdownReason || null,
      at: m.lastShutdownAt || null,
      atIso: isoAt(m.lastShutdownAt),
    },
    persistence: {
      backend: "ephemeral-json-file",
      durable: false,
      path: "data/latch-state.json",
      lastSavedAt: m.lastSavedAt || null,
      lastSavedAtIso: isoAt(m.lastSavedAt),
      saveCount: m.saveCount,
      lastError: m.lastSaveError || null,
      tradeLog: {
        durable: Boolean(TRADE_WEBHOOK_URL),
        sent: m.mirrorSent,
        failed: m.mirrorFailed,
        lastAt: m.mirrorLastAt || null,
        lastError: m.mirrorLastError || null,
      },
    },
    engine: {
      running,
      healthy,
      mode: "paper",
    armed: m.armed,
    feed: m.feed,
    feedSource: m.feedSource,
    diagnostics,
    lastTickMs: m.lastTickMs,
    lastTickAgeMs,
    stale,
    slug: m.slug,
      market: m.market,
      up: m.up,
      down: m.down,
      historyCount: m.history.length,
      openTrades: m.history.filter((trade) => !trade.closed && trade.exit == null).length,
      lastError: m.lastErrorMessage || null,
      lastErrorAt: m.lastErrorAt || null,
      consecutiveFailures: m.consecutiveFailures,
      healthChecks: m.healthChecks,
      lastHealthCheckAt: m.lastHealthCheckAt || null,
    },
  };
}

export function noteHealthCheck(source: string): LatchHealth {
  const m = mem();
  m.healthChecks += 1;
  m.lastHealthCheckAt = Date.now();
  const report = health();
  logInfo(
    `health check source=${source} http=${report.httpStatus} status=${report.status} state=${report.state} feed=${report.engine.feed} running=${report.engine.running} last=${report.lastExecutionAtIso} next=${report.nextExecutionAtIso}`,
  );
  return report;
}
