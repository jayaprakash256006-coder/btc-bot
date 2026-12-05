import { decide, type LegPhase, type Side } from "@/lib/latch/strategy";
import { pullFeed } from "@/lib/latch/feed";
import {
  KEY_LOCAL,
  KEY_SESSION,
  pushTape,
  readHistory,
  readStoredSettings,
  recordFill,
  refreshMarks,
  useDesk,
  type Quote,
  type WalletMode,
} from "@/lib/latch/store";

const MAX_ATTEMPTS = 8;
const POLL_MS = 500;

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
  placeMarketOrder: (args: {
    assetId: string;
    side: unknown;
    amount: string;
    maxSpend: string;
    maxPrice: string;
    orderType: unknown;
  }) => Promise<OrderResponse>;
  cancelOrder: (args: { orderId: string }) => Promise<unknown>;
};

type Tokens = { up: string; down: string };

type Runtime = {
  stopped: boolean;
  poll: number;
  tokens: Tokens | null;
  slug: string;
  clip1: LegPhase;
  clip2: LegPhase;
  firstSide: Side | null;
  firstSpent: number | null;
  attempts: { 1: number; 2: number };
  shooting: { 1: boolean; 2: boolean };
  skipNoted: { 1: string; 2: string };
  client: Secure | null;
  clientKey: string;
  up: Quote;
  down: Quote;
  pulling: boolean;
  failNoted: string;
};

const rt: Runtime = {
  stopped: false,
  poll: 0,
  tokens: null,
  slug: "",
  clip1: "idle",
  clip2: "idle",
  firstSide: null,
  firstSpent: null,
  attempts: { 1: 0, 2: 0 },
  shooting: { 1: false, 2: false },
  skipNoted: { 1: "", 2: "" },
  client: null,
  clientKey: "",
  up: { bid: null, ask: null },
  down: { bid: null, ask: null },
  pulling: false,
  failNoted: "",
};

let secret = "";

export function setSecret(value: string) {
  secret = value.trim();
  rt.client = null;
  rt.clientKey = "";
  const on = secret.length > 0;
  useDesk.setState({ keySet: on, session: on ? "idle" : "idle", sessionDetail: "" });
  const remember = useDesk.getState().rememberKey;
  try {
    if (!on) {
      sessionStorage.removeItem(KEY_SESSION);
      localStorage.removeItem(KEY_LOCAL);
      return;
    }
    sessionStorage.setItem(KEY_SESSION, secret);
    if (remember) localStorage.setItem(KEY_LOCAL, secret);
    else localStorage.removeItem(KEY_LOCAL);
  } catch {
    /* storage blocked */
  }
}

export function setRemember(remember: boolean) {
  try {
    if (remember && secret) localStorage.setItem(KEY_LOCAL, secret);
    else localStorage.removeItem(KEY_LOCAL);
  } catch {
    /* storage blocked */
  }
}

export function forgetSecret() {
  secret = "";
  rt.client = null;
  rt.clientKey = "";
  try {
    sessionStorage.removeItem(KEY_SESSION);
    localStorage.removeItem(KEY_LOCAL);
  } catch {
    /* ignore */
  }
  useDesk.setState({ keySet: false, session: "idle", sessionDetail: "" });
}

export function startEngine() {
  rt.stopped = false;
  const stored = readStoredSettings();
  let keySet = false;
  try {
    const remembered = stored?.rememberKey ? localStorage.getItem(KEY_LOCAL) : null;
    const session = sessionStorage.getItem(KEY_SESSION);
    secret = (remembered || session || "").trim();
    keySet = secret.length > 0;
    if (keySet && stored?.rememberKey) localStorage.setItem(KEY_LOCAL, secret);
  } catch {
    secret = "";
  }
  useDesk.getState().hydrate({ ...(stored ?? {}), keySet, history: readHistory() });
  void pollOnce();
  rt.poll = window.setInterval(() => {
    if (!rt.stopped) void pollOnce();
  }, POLL_MS);
  const pulse = window.setInterval(() => {
    const current = useDesk.getState().market;
    if (!rt.stopped && current && useDesk.getState().armed) void consider(current.endMs);
  }, 100);

  return () => {
    rt.stopped = true;
    window.clearInterval(rt.poll);
    window.clearInterval(pulse);
  };
}

export async function warmSession() {
  if (!secret) {
    useDesk.setState({ session: "error", sessionDetail: "Add the private key before going live." });
    return false;
  }
  useDesk.setState({ session: "warming", sessionDetail: "Deriving the API session…" });
  try {
    await ensureClient();
    useDesk.setState({ session: "ready", sessionDetail: "Session is hot. Orders skip the login round-trip." });
    return true;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not open a trading session.";
    useDesk.setState({ session: "error", sessionDetail: message });
    pushTape({ tone: "hot", title: "Session failed", detail: message });
    return false;
  }
}

function nowMs() {
  return Date.now() + useDesk.getState().clockOffset;
}

async function pollOnce() {
  if (rt.stopped || rt.pulling) return;
  rt.pulling = true;
  try {
    const snap = await pullFeed();
    if (rt.stopped) return;
    const offset = snap.serverMs - Date.now();
    const changed = snap.window.slug !== rt.slug;
    const previous = rt.slug;
    rt.slug = snap.window.slug;
    rt.tokens = { up: snap.window.up, down: snap.window.down };
    rt.up = snap.up;
    rt.down = snap.down;
    rt.failNoted = "";
    if (changed) {
      rt.clip1 = "idle";
      rt.clip2 = "idle";
      rt.firstSide = null;
      rt.firstSpent = null;
      rt.attempts = { 1: 0, 2: 0 };
      rt.skipNoted = { 1: "", 2: "" };
      if (previous) refreshMarks(snap.window.slug, snap.up.bid, snap.down.bid, previous);
      pushTape({
        tone: "muted",
        title: "New window",
        detail: snap.window.title,
      });
    } else {
      refreshMarks(snap.window.slug, snap.up.bid, snap.down.bid);
    }
    useDesk.setState({
      feed: "live",
      clockOffset: offset,
      up: snap.up,
      down: snap.down,
      lastTickMs: Date.now(),
      ...(changed
        ? {
            clip1: "idle" as const,
            clip2: "idle" as const,
            firstSide: null,
            secondSide: null,
            firstUsd: null,
            secondUsd: null,
          }
        : {}),
      market: {
        slug: snap.window.slug,
        title: snap.window.title,
        endMs: snap.window.endMs,
        startMs: snap.window.startMs,
        minShares: snap.window.minShares,
        tick: snap.window.tick,
        accepting: snap.window.accepting,
      },
    });
    if (useDesk.getState().armed) void consider(snap.window.endMs);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch market data.";
    useDesk.setState({ feed: "down" });
    if (rt.failNoted !== message) {
      rt.failNoted = message;
      pushTape({ tone: "warn", title: "Market feed", detail: message });
    }
  } finally {
    rt.pulling = false;
  }
}

async function consider(endMs: number) {
  const desk = useDesk.getState();
  if (!desk.armed || !desk.market?.accepting) return;
  const decision = decide({
    now: nowMs(),
    endMs,
    yes: rt.up,
    no: rt.down,
    clip1: rt.clip1,
    clip2: rt.clip2,
    firstSide: rt.firstSide,
    firstSpent: rt.firstSpent,
    cfg: {
      stake: desk.stake,
      firstCents: desk.yesCents,
      secondCents: desk.noCents,
      multiplier: desk.multiplier,
      windowMs: desk.windowSec * 1000,
      maxSpreadCents: 99,
    },
  });
  if (decision.kind === "none") return;
  if (decision.kind === "skip") {
    if (rt.skipNoted[decision.clip] === decision.reason) return;
    rt.skipNoted[decision.clip] = decision.reason;
    pushTape({
      tone: "warn",
      title: decision.clip === 1 ? "Trade 1 skipped" : "Trade 2 skipped",
      detail: decision.reason,
    });
    return;
  }
  if (rt.shooting[decision.clip] || rt[decision.clip === 1 ? "clip1" : "clip2"] !== "idle") return;
  rt.shooting[decision.clip] = true;
  rt[decision.clip === 1 ? "clip1" : "clip2"] = "inflight";
  useDesk.setState(decision.clip === 1 ? { clip1: "working" } : { clip2: "working" });
  void shoot(decision.clip, endMs).finally(() => {
    rt.shooting[decision.clip] = false;
    if (rt[decision.clip === 1 ? "clip1" : "clip2"] === "inflight") {
      rt[decision.clip === 1 ? "clip1" : "clip2"] = "idle";
      useDesk.setState(decision.clip === 1 ? { clip1: "idle" } : { clip2: "idle" });
    }
  });
}

async function shoot(clip: 1 | 2, endMs: number) {
  const started = performance.now();
  while (!rt.stopped && useDesk.getState().armed) {
    const desk = useDesk.getState();
    const market = desk.market;
    if (!market) return;
    const phase = clip === 1 ? rt.clip1 : rt.clip2;
    if (phase === "done" || phase === "blocked") return;
    if (rt.attempts[clip] >= MAX_ATTEMPTS) {
      rt[clip === 1 ? "clip1" : "clip2"] = "blocked";
      useDesk.setState(clip === 1 ? { clip1: "blocked" } : { clip2: "blocked" });
      pushTape({
        tone: "warn",
        title: clip === 1 ? "Trade 1 paused" : "Trade 2 paused",
        detail: `Stopped after ${MAX_ATTEMPTS} misses this window.`,
      });
      return;
    }
    const decision = decide({
      now: nowMs(),
      endMs,
      yes: rt.up,
      no: rt.down,
      clip1: clip === 1 ? "idle" : rt.clip1,
      clip2: clip === 2 ? "idle" : rt.clip2,
      firstSide: rt.firstSide,
      firstSpent: rt.firstSpent,
      cfg: {
        stake: desk.stake,
        firstCents: desk.yesCents,
        secondCents: desk.noCents,
        multiplier: desk.multiplier,
        windowMs: desk.windowSec * 1000,
      maxSpreadCents: 99,
      },
    });
    if (decision.kind !== "buy" || decision.clip !== clip) return;
    rt.attempts[clip] += 1;
    const assetId = decision.side === "yes" ? rt.tokens?.up : rt.tokens?.down;
    if (!assetId) return;
    const label = decision.side === "yes" ? "Up / YES" : "Down / NO";

    if (desk.mode === "paper") {
      const ms = Math.round(performance.now() - started);
      rememberFill(clip, decision.side, decision.usd, decision.ask, decision.usd / decision.ask, "paper");
      pushTape({
        tone: decision.side === "yes" ? "up" : "down",
        title: `Paper trade ${clip} · ${label}`,
        detail: `Bought $${decision.usd.toFixed(2)} at ${fmtCents(decision.ask)}.`,
        ms,
      });
      return;
    }

    try {
      const client = await ensureClient();
      const { OrderSide, OrderType } = await import("@polymarket/client");
      const sent = performance.now();
      const response = await client.placeMarketOrder({
        assetId,
        side: OrderSide.BUY,
        amount: decision.usd.toFixed(2),
        maxSpend: decision.usd.toFixed(2),
        maxPrice: decision.maxPrice.toFixed(2),
        orderType: OrderType.FAK,
      });
      const ms = Math.round(performance.now() - sent);
      if (response.ok && response.status === "live") {
        try {
          if (response.orderId) await client.cancelOrder({ orderId: response.orderId });
        } catch {
          /* already gone */
        }
        pushTape({
          tone: "warn",
          title: `Trade ${clip} rested`,
          detail: "FAK came back live and was cancelled. Retrying while the window is open.",
          ms,
        });
        continue;
      }
      if (response.ok && (response.status === "matched" || response.status === "delayed")) {
        const spent = Number(response.makingAmount);
        const usd = Number.isFinite(spent) && spent > 0 ? spent : decision.usd;
        const shares = Number(response.takingAmount);
        rememberFill(
          clip,
          decision.side,
          usd,
          decision.ask,
          Number.isFinite(shares) && shares > 0 ? shares : usd / decision.ask,
          "live",
        );
        pushTape({
          tone: decision.side === "yes" ? "up" : "down",
          title: `Trade ${clip} · ${label} ${response.status}`,
          detail: `Spent $${usd.toFixed(2)} · shares ${response.takingAmount}.`,
          ms,
        });
        return;
      }
      const code = response.ok ? response.status : response.code;
      const message = response.ok ? response.status : response.message;
      if (code === "insufficient_balance_or_allowance") {
        rt[clip === 1 ? "clip1" : "clip2"] = "blocked";
        useDesk.setState(clip === 1 ? { clip1: "blocked" } : { clip2: "blocked" });
        pushTape({
          tone: "hot",
          title: `Trade ${clip} rejected`,
          detail: "Not enough pUSD or allowance on the funder wallet.",
          ms,
        });
        return;
      }
      pushTape({
        tone: "warn",
        title: `Trade ${clip} missed`,
        detail: String(message),
        ms,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Order failed";
      pushTape({ tone: "hot", title: `Trade ${clip} error`, detail: message });
      if (/balance|allowance|private key|funder|wallet/i.test(message)) {
        rt[clip === 1 ? "clip1" : "clip2"] = "blocked";
        useDesk.setState(clip === 1 ? { clip1: "blocked" } : { clip2: "blocked" });
        return;
      }
    }
  }
}

function rememberFill(
  clip: 1 | 2,
  side: Side,
  usd: number,
  ask: number,
  shares: number,
  mode: "paper" | "live",
) {
  const market = useDesk.getState().market;
  const mark = side === "yes" ? rt.up.bid : rt.down.bid;
  if (clip === 1) {
    rt.clip1 = "done";
    rt.firstSide = side;
    rt.firstSpent = usd;
  } else {
    rt.clip2 = "done";
  }
  useDesk.setState(
    clip === 1
      ? { clip1: "filled", firstSide: side, firstUsd: usd }
      : { clip2: "filled", secondSide: side, secondUsd: usd },
  );
  if (!market) return;
  recordFill({
    at: Date.now(),
    slug: market.slug,
    title: market.title,
    endMs: market.endMs,
    clip,
    side,
    usd,
    ask,
    shares,
    mode,
    mark,
  });
}

async function ensureClient(): Promise<Secure> {
  const desk = useDesk.getState();
  const stamp = `${secret}:${desk.walletMode}:${desk.funder.trim().toLowerCase()}`;
  if (rt.client && rt.clientKey === stamp) return rt.client;
  const { createSecureClient } = await import("@polymarket/client");
  const { privateKey: makeSigner } = await import("@polymarket/client/viem");
  const { privateKeyToAccount } = await import("viem/accounts");
  const pk = normalizeKey(secret);
  const account = privateKeyToAccount(pk);
  const wallet = resolveWallet(desk.walletMode, desk.funder, account.address);
  const client = (await createSecureClient({
    signer: makeSigner(pk),
    ...(wallet ? { wallet } : {}),
  })) as Secure;
  rt.client = client;
  rt.clientKey = stamp;
  useDesk.setState({ session: "ready", sessionDetail: `Signing as ${shortAddr(wallet || account.address)}.` });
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

function fmtCents(price: number): string {
  return `${Math.round(price * 100)}¢`;
}

function shortAddr(addr: string): string {
  return addr.length > 10 ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : addr;
}
