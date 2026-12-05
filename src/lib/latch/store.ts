import { create } from "zustand";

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
  setSettings: (patch: Partial<DeskSettings>) => void;
  hydrate: (patch: Partial<DeskSettings> & { keySet?: boolean; history?: TradeFill[] }) => void;
};

const SETTINGS_KEY = "latch-settings-v1";
const HISTORY_KEY = "latch-history-v1";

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
