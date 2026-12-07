import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { loadSnapshot } from "@/lib/latch/polymarket";
import { isoAt, nextCycleBoundary, STRATEGY_CYCLE_MS } from "@/lib/latch/schedule";
import { decide, shouldStop, type LegPhase, type Side } from "@/lib/latch/strategy";
import {
  defaultSettings,
  type DeskSettings,
  type FeedState,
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
const STALE_MS = 5_000;
const CYCLE_GRACE_MS = 30_000;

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
  serverMs: number;
  lastTickMs: number;
  slug: string;
  clip1: LegPhase;
  clip2: LegPhase;
  firstSide: Side | null;
  secondSide: Side | null;
  firstUsd: number | null;
  secondUsd: number | null;
  attempts: { 1: number; 2: number };
  skipNoted: { 1: string; 2: string };
  history: TradeFill[];
  tape: TapeItem[];
  failNoted: string;
  sessionDetail: string;
  secret: string;
  stopped: boolean;
  tokens: { up: string; down: string } | null;
  client: Secure | null;
  clientKey: string;
  misses: number;
  orderBusy: boolean;
  lastCycleAt: number;
  nextCycleAt: number;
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
    serverMs: Date.now(),
    lastTickMs: 0,
    slug: "",
    clip1: "idle",
    clip2: "idle",
    firstSide: null,
    secondSide: null,
    firstUsd: null,
    secondUsd: null,
    attempts: { 1: 0, 2: 0 },
    skipNoted: { 1: "", 2: "" },
    history: [],
    tape: [],
    failNoted: "",
    sessionDetail: "",
    secret: "",
    stopped: false,
    tokens: null,
    client: null,
    clientKey: "",
    misses: 0,
    orderBusy: false,
    lastCycleAt: 0,
    nextCycleAt: 0,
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
  };
  return slot.mem;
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
    serverNow: Date.now(),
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
  };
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

function tape(tone: TapeItem["tone"], title: string, detail: string) {
  const row: TapeItem = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    at: Date.now(),
    tone,
    title,
    detail,
  };
  const m = mem();
  m.tape = [row, ...m.tape].slice(0, 40);
}

function resetWindow(nextSlug: string, title: string, endMs: number) {
  const m = mem();
  const previous = m.slug;
  m.slug = nextSlug;
  m.lastCycleAt = Date.now();
  m.nextCycleAt = endMs > m.lastCycleAt ? endMs : nextCycleBoundary(m.lastCycleAt);
  m.clip1 = "idle";
  m.clip2 = "idle";
  m.firstSide = null;
  m.secondSide = null;
  m.firstUsd = null;
  m.secondUsd = null;
  m.attempts = { 1: 0, 2: 0 };
  m.skipNoted = { 1: "", 2: "" };
  m.stopped = false;
  m.tokens = null;
  if (previous) {
    m.history = m.history.map((trade) =>
      trade.slug === previous ? { ...trade, closed: true } : trade,
    );
  }
  tape("muted", "New window", title);
  logInfo(
    `strategy cycle start slug=${nextSlug} armed=${m.armed} paperOnly=${PAPER_ONLY} next=${isoAt(m.nextCycleAt)}`,
  );
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function tick() {
  if (slot.ticking || slot.shuttingDown) return;
  slot.ticking = true;
  slot.tickStarted = Date.now();
  const m = mem();
  try {
    const wasDown = m.feed === "down";
    const snap = await Promise.race([
      loadSnapshot(),
      wait(8_000).then(() => {
        throw new Error("Market feed timed out.");
      }),
    ]);
    m.serverMs = snap.serverMs;
    m.lastTickMs = Date.now();
    m.feed = "live";
    m.failNoted = "";
    if (m.consecutiveFailures > 0) {
      if (wasDown) {
        logInfo(`market feed recovered after ${m.consecutiveFailures} failed attempt(s)`);
      }
      m.consecutiveFailures = 0;
      m.lastErrorMessage = "";
      m.lastErrorAt = 0;
    }
    m.up = snap.up;
    m.down = snap.down;
    m.market = {
      slug: snap.window.slug,
      title: snap.window.title,
      endMs: snap.window.endMs,
      startMs: snap.window.startMs,
      minShares: snap.window.minShares,
      tick: snap.window.tick,
      accepting: snap.window.accepting,
    };
    if (snap.window.slug !== m.slug)
      resetWindow(snap.window.slug, snap.window.title, snap.window.endMs);
    if (m.nextCycleAt <= Date.now())
      m.nextCycleAt =
        snap.window.endMs > Date.now() ? snap.window.endMs : nextCycleBoundary(Date.now());
    m.tokens = { up: snap.window.up, down: snap.window.down };
    m.misses = 0;
    m.feed = "live";
    m.history = m.history.map((trade) => {
      if (trade.slug !== snap.window.slug || trade.closed || trade.exit != null) return trade;
      const mark = trade.side === "yes" ? snap.up.bid : snap.down.bid;
      if (mark == null || (trade.mark != null && Math.abs(trade.mark - mark) < 0.005)) return trade;
      return { ...trade, mark };
    });
    if (m.armed && snap.serverMs < snap.window.endMs && !m.orderBusy) {
      m.orderBusy = true;
      void consider(snap.serverMs, snap.window.endMs)
        .catch((err) => logError("strategy tick failed", err))
        .finally(() => {
          mem().orderBusy = false;
        });
    }
  } catch (err) {
    m.misses += 1;
    m.consecutiveFailures += 1;
    m.lastErrorAt = Date.now();
    const message = err instanceof Error ? err.message : "Failed to fetch market data.";
    m.lastErrorMessage = message;
    if (m.market && m.misses < 8) return;
    m.feed = "down";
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

async function consider(now: number, endMs: number) {
  if (slot.shuttingDown) return;
  const m = mem();
  if (!m.market) return;
  if (await tryStop()) return;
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
    rememberBuy(
      decision.clip,
      decision.side,
      decision.usd,
      decision.ask,
      decision.usd / decision.ask,
    );
    return;
  }
  if (!m.secret.trim()) {
    noteLiveKey();
    return;
  }
  await liveBuy(decision.clip, decision.side, decision.usd, decision.ask, decision.maxPrice);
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
    `Sold at ${Math.round(price * 100)}A�, the price that was available.`,
  );
  void persist();
}

function rememberBuy(clip: 1 | 2, side: Side, usd: number, ask: number, shares: number) {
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
  m.history = [
    {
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
    },
    ...m.history,
  ].slice(0, 80);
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
  );
  void persist();
}

function noteLiveKey() {
  const m = mem();
  const detail = "Add the private key. Live will not send orders until it is saved on the server.";
  if (m.sessionDetail === detail) return;
  m.sessionDetail = detail;
  tape("warn", "Live needs a key", detail);
}

async function liveBuy(clip: 1 | 2, side: Side, usd: number, ask: number, maxPrice: number) {
  if (PAPER_ONLY) return;
  const m = mem();
  const asset = side === "yes" ? m.tokens?.up : m.tokens?.down;
  if (!asset) return;
  if (m.attempts[clip] >= 8) {
    if (clip === 1) m.clip1 = "blocked";
    else m.clip2 = "blocked";
    tape("warn", `Trade ${clip} paused`, "Stopped after 8 live misses this window.");
    return;
  }
  m.attempts[clip] += 1;
  if (clip === 1) m.clip1 = "inflight";
  else m.clip2 = "inflight";
  try {
    const client = await ensureClient();
    const { OrderSide, OrderType } = await import("@polymarket/client");
    const response = await client.placeMarketOrder({
      assetId: asset,
      side: OrderSide.BUY,
      amount: usd.toFixed(2),
      maxSpend: usd.toFixed(2),
      maxPrice: maxPrice.toFixed(2),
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
      if (clip === 1) m.clip1 = "idle";
      else m.clip2 = "idle";
      tape("warn", `Trade ${clip} rested`, "FAK came back live and was cancelled. Retrying.");
      return;
    }
    if (response.ok && (response.status === "matched" || response.status === "delayed")) {
      const spent = Number(response.makingAmount);
      const got = Number(response.takingAmount);
      const filled = Number.isFinite(spent) && spent > 0 ? spent : usd;
      const shares = Number.isFinite(got) && got > 0 ? got : filled / ask;
      rememberBuy(clip, side, filled, ask, shares);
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
      return;
    }
    tape("warn", `Trade ${clip} missed`, String(message ?? "Order was not filled."));
  } catch (err) {
    if (clip === 1 && m.clip1 === "inflight") m.clip1 = "idle";
    if (clip === 2 && m.clip2 === "inflight") m.clip2 = "idle";
    const message = err instanceof Error ? err.message : "Order failed";
    m.sessionDetail = message;
    tape("hot", `Trade ${clip} error`, message);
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
  m.feed = "connecting";
  m.orderBusy = false;
  m.consecutiveFailures = 0;
  m.lastErrorMessage = "";
  m.lastErrorAt = 0;
  if (loaded) {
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
    logInfo(
      `state restored history=${m.history.length} armed=${m.armed} previousShutdown=${m.lastShutdownReason || "unknown"} at=${isoAt(m.lastShutdownAt) ?? "unknown"}`,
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
        `daemon running (PAPER ONLY, pid ${process.pid}) state=${m.armed ? "active" : "idle"} next=${isoAt(m.nextCycleAt)} persistence=ephemeral-file`,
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
  };
  engine: {
    running: boolean;
    healthy: boolean;
    mode: "paper";
    armed: boolean;
    feed: FeedState;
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
  const healthy = running && m.feed === "live" && !stale && Boolean(m.market) && !cycleOverdue;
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
    },
    engine: {
      running,
      healthy,
      mode: "paper",
      armed: m.armed,
      feed: m.feed,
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
