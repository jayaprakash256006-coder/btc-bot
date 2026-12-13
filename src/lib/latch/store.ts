import { create } from "zustand";
import {
  HISTORY_ARCHIVE_LIMIT,
  mergeTradeHistory,
  tradeHistoryCsv,
} from "./history.ts";

export type FeedState = "connecting" | "live" | "down";
export type RunMode = "paper" | "live";
export type WalletMode = "proxy" | "eoa" | "deposit";
export type SessionState = "idle" | "warming" | "ready" | "error";
export type LegView = "idle" | "working" | "filled" | "blocked";
export type Side = "yes" | "no";

export type MarketView = {
  slug: string;
  title: string;
  endMs: number;
  startMs: number;
  minShares: number;
  tick: number;
  accepting: boolean;
};

export type Quote = { bid: number | null; ask: number | null };

export type FeedSource = "none" | "ws" | "rest";

export type LatencyTrace = {
  id: string;
  at: number;
  slug: string;
  clip: 1 | 2;
  side: Side;
  mode: RunMode;
  source: FeedSource;
  price: number;
  usd: number;
  shares: number | null;
  status: "filled" | "missed" | "error";
  simulated: boolean;
  book_received_at: number;
  trigger_detected_at: number;
  order_prepared_at: number;
  order_submitted_at: number;
  exchange_ack_at: number | null;
  fill_at: number | null;
  exchange_ts: number | null;
  feed_delay_ms: number | null;
  trigger_processing_ms: number;
  order_preparation_ms: number;
  submit_to_ack_ms: number | null;
  trigger_to_fill_ms: number | null;
};

export type FeedDiagnostics = {
  source: FeedSource;
  state: "idle" | "connecting" | "live" | "reconnecting" | "down";
  connected: boolean;
  ready: boolean;
  fresh: boolean;
  lastMessageAgeMs: number | null;
  reconnects: number;
  bookReady: { yes: boolean; no: boolean };
  lastError: string | null;
  clockOffsetMs: number;
  clockAgeMs: number | null;
  clockSource: "exchange" | "ws" | "local";
};

export type LatencyDiagnostics = {
  feed: FeedDiagnostics;
  count: number;
  last: LatencyTrace | null;
  recent: LatencyTrace[];
  p50TriggerToFillMs: number | null;
  p95TriggerToFillMs: number | null;
};

export type TapeTone = "up" | "down" | "warn" | "muted" | "hot";

export type TapeItem = {
  id: string;
  at: number;
  tone: TapeTone;
  title: string;
  detail: string;
  ms?: number;
};

export type TradeFill = {
  id: string;
  at: number;
  slug: string;
  title: string;
  endMs: number;
  clip: 1 | 2;
  side: Side;
  usd: number;
  ask: number;
  shares: number;
  mode: RunMode;
  mark: number | null;
  exit: number | null;
  closed: boolean;
};

export type DeskSettings = {
  stake: number;
  yesCents: number;
  noCents: number;
  multiplier: number;
  windowSec: number;
  maxSpreadCents: number;
  stopCents: number;
  liftToMin: boolean;
  mode: RunMode;
  walletMode: WalletMode;
  funder: string;
  rememberKey: boolean;
};

type DeskState = DeskSettings & {
  hydrated: boolean;
  armed: boolean;
  feed: FeedState;
  clockOffset: number;
  market: MarketView | null;
  up: Quote;
  down: Quote;
  lastTickMs: number;
  keySet: boolean;
  session: SessionState;
  sessionDetail: string;
  clip1: LegView;
  clip2: LegView;
  firstSide: Side | null;
  secondSide: Side | null;
  firstUsd: number | null;
  secondUsd: number | null;
  history: TradeFill[];
  tape: TapeItem[];
  diagnostics: LatencyDiagnostics;
  setSettings: (patch: Partial<DeskSettings>) => void;
  hydrate: (patch: Partial<DeskSettings> & { keySet?: boolean; history?: TradeFill[] }) => void;
};

const SETTINGS_KEY = "latch-settings-v1";
const HISTORY_KEY = "latch-history-v1";

export const defaultDiagnostics: LatencyDiagnostics = {
  feed: {
    source: "none",
    state: "idle",
    connected: false,
    ready: false,
    fresh: false,
    lastMessageAgeMs: null,
    reconnects: 0,
    bookReady: { yes: false, no: false },
    lastError: null,
    clockOffsetMs: 0,
    clockAgeMs: null,
    clockSource: "local",
  },
  count: 0,
  last: null,
  recent: [],
  p50TriggerToFillMs: null,
  p95TriggerToFillMs: null,
};

export const defaultSettings: DeskSettings = {
  stake: 1,
  yesCents: 99,
  noCents: 45,
  multiplier: 1,
  windowSec: 120,
  maxSpreadCents: 1,
  stopCents: 0,
  liftToMin: false,
  mode: "paper",
  walletMode: "proxy",
  funder: "",
  rememberKey: false,
};

export const useDesk = create<DeskState>((set) => ({
  ...defaultSettings,
  hydrated: false,
  armed: false,
  feed: "connecting",
  clockOffset: 0,
  market: null,
  up: { bid: null, ask: null },
  down: { bid: null, ask: null },
  lastTickMs: 0,
  keySet: false,
  session: "idle",
  sessionDetail: "",
  clip1: "idle",
  clip2: "idle",
  firstSide: null,
  secondSide: null,
  firstUsd: null,
  secondUsd: null,
  history: [],
  tape: [],
  diagnostics: defaultDiagnostics,
  setSettings: (patch) =>
    set((s) => {
      const next = { ...s, ...patch };
      persistSettings(next);
      noteLocalEdit();
      queueSync();
      return patch;
    }),
  hydrate: (patch) => set({ ...patch, hydrated: true }),
}));

function persistSettings(s: DeskSettings) {
  try {
    const payload: DeskSettings = {
      stake: s.stake,
      yesCents: s.yesCents,
      noCents: s.noCents,
      multiplier: s.multiplier,
      windowSec: s.windowSec,
      maxSpreadCents: s.maxSpreadCents,
      stopCents: s.stopCents,
      liftToMin: s.liftToMin,
      mode: s.mode,
      walletMode: s.walletMode,
      funder: s.funder,
      rememberKey: s.rememberKey,
    };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(payload));
  } catch {
    /* private mode */
  }
}

export function readStoredSettings(): Partial<DeskSettings> | null {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<DeskSettings>;
  } catch {
    return null;
  }
}

export function readHistory(): TradeFill[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as TradeFill[];
    return Array.isArray(parsed) ? parsed.slice(0, 80) : [];
  } catch {
    return [];
  }
}

const ARCHIVE_KEY = "latch-history-archive-v1";
let archiveCache: TradeFill[] | null = null;
let archiveSignature = "";

function historySignature(rows: TradeFill[]): string {
  return rows
    .map((trade) => `${trade.id}:${trade.mark ?? ""}:${trade.exit ?? ""}:${trade.closed ? 1 : 0}`)
    .join("|");
}

export function readArchivedHistory(): TradeFill[] {
  try {
    const raw = localStorage.getItem(ARCHIVE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as TradeFill[];
    return Array.isArray(parsed) ? parsed.slice(0, HISTORY_ARCHIVE_LIMIT) : [];
  } catch {
    return [];
  }
}

function persistArchive(rows: TradeFill[]) {
  try {
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(rows.slice(0, HISTORY_ARCHIVE_LIMIT)));
  } catch {
    /* private mode */
  }
}

export function archiveServerHistory(server: TradeFill[], now = Date.now()): TradeFill[] {
  const signature = historySignature(server);
  if (archiveCache && signature === archiveSignature) return archiveCache;
  const merged = mergeTradeHistory(server, readArchivedHistory(), now);
  archiveCache = merged;
  archiveSignature = signature;
  persistArchive(merged);
  return merged;
}

export function historyCsv(history: TradeFill[]): string {
  return tradeHistoryCsv(history);
}

function persistHistory(rows: TradeFill[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(rows.slice(0, 80)));
  } catch {
    /* private mode */
  }
}

export function recordFill(fill: Omit<TradeFill, "id" | "closed" | "exit"> & { exit?: number | null }) {
  const row: TradeFill = {
    ...fill,
    exit: fill.exit ?? null,
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    closed: false,
  };
  useDesk.setState((s) => {
    const history = [row, ...s.history].slice(0, 80);
    persistHistory(history);
    return { history };
  });
  return row;
}

export function refreshMarks(slug: string, upBid: number | null, downBid: number | null, closeSlug?: string) {
  useDesk.setState((s) => {
    let changed = false;
    const history = s.history.map((trade) => {
      if (closeSlug && trade.slug === closeSlug && !trade.closed) {
        changed = true;
        return { ...trade, closed: true };
      }
      if (trade.slug !== slug || trade.closed) return trade;
      const mark = trade.side === "yes" ? upBid : downBid;
      if (mark == null) return trade;
      if (trade.mark != null && Math.abs(trade.mark - mark) < 0.005) return trade;
      changed = true;
      return { ...trade, mark };
    });
    if (!changed) return {};
    persistHistory(history);
    return { history };
  });
}

export function fillPnl(trade: TradeFill, up: Quote, down: Quote, liveSlug: string | null): number | null {
  if (trade.exit != null && trade.shares > 0) return trade.shares * trade.exit - trade.usd;
  const live = trade.slug === liveSlug && !trade.closed;
  const mark = live ? ((trade.side === "yes" ? up.bid : down.bid) ?? trade.mark) : trade.mark;
  if (mark == null || !(trade.shares > 0)) return null;
  return trade.shares * mark - trade.usd;
}

export function pushTape(item: Omit<TapeItem, "id" | "at"> & { at?: number }) {
  const row: TapeItem = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    at: item.at ?? Date.now(),
    tone: item.tone,
    title: item.title,
    detail: item.detail,
    ms: item.ms,
  };
  useDesk.setState((s) => ({ tape: [row, ...s.tape].slice(0, 40) }));
}

export const KEY_SESSION = "latch-key-session";
export const KEY_LOCAL = "latch-key-local";

let syncChain = Promise.resolve();
let settingsLockedUntil = 0;

export function noteLocalEdit() {
  settingsLockedUntil = Date.now() + 4000;
}

export function settingsLocked() {
  return Date.now() < settingsLockedUntil;
}

function pickSettings(s: DeskSettings): DeskSettings {
  return {
    stake: s.stake,
    yesCents: s.yesCents,
    noCents: s.noCents,
    multiplier: s.multiplier,
    windowSec: s.windowSec,
    maxSpreadCents: s.maxSpreadCents,
    stopCents: s.stopCents,
    liftToMin: s.liftToMin,
    mode: s.mode,
    walletMode: s.walletMode,
    funder: s.funder,
    rememberKey: s.rememberKey,
  };
}

function queueSync() {
  syncChain = syncChain
    .then(async () => {
      const { saveDesk } = await import("@/lib/latch/remote");
      await saveDesk({ data: pickSettings(useDesk.getState()) });
    })
    .catch(() => {
      /* the next poll shows the server copy */
    });
}

export function queueArm(armed: boolean) {
  noteLocalEdit();
  useDesk.setState({ armed });
  syncChain = syncChain
    .then(async () => {
      const { setDeskArmed } = await import("@/lib/latch/remote");
      await setDeskArmed({ data: { armed: useDesk.getState().armed } });
    })
    .catch(() => {
      /* poll will correct it */
    });
}
