const GAMMA = "https://gamma-api.polymarket.com";
const CLOB = "https://clob.polymarket.com";
const WINDOW_SEC = 300;

export type Quote = { bid: number | null; ask: number | null };

export type WindowInfo = {
  slug: string;
  title: string;
  endMs: number;
  startMs: number;
  minShares: number;
  tick: number;
  accepting: boolean;
  up: string;
  down: string;
};

export type FeedSnapshot = {
  serverMs: number;
  window: WindowInfo;
  up: Quote;
  down: Quote;
};

export type ClockInfo = {
  offsetMs: number;
  syncedAt: number | null;
  ageMs: number | null;
  source: "exchange" | "local";
};

export type MarketSnapshot = {
  serverMs: number;
  window: WindowInfo;
  clock: ClockInfo;
};

const windowCache = new Map<string, WindowInfo>();
let clockSamples: number[] = [];
let clockOffset = 0;
let clockAt = 0;
let clockSource: "exchange" | "local" = "local";
let lastGood: FeedSnapshot | null = null;

export async function loadMarket(): Promise<MarketSnapshot> {
  const serverMs = await readClock();
  const clock = clockHealth();
  const startSec = Math.floor(serverMs / 1000 / WINDOW_SEC) * WINDOW_SEC;
  const window =
    (await loadWindow(startSec)) ??
    (await loadWindow(startSec - WINDOW_SEC)) ??
    (await loadWindow(startSec + WINDOW_SEC));
  if (!window) throw new Error("Could not load the Bitcoin window.");
  return { serverMs, window, clock };
}

export async function loadQuotes(window: WindowInfo): Promise<{
  up: Quote;
  down: Quote;
}> {
  const books = await loadBooks([window.up, window.down]);
  return {
    up: books[window.up] ?? { bid: null, ask: null },
    down: books[window.down] ?? { bid: null, ask: null },
  };
}

export async function loadSnapshot(): Promise<FeedSnapshot> {
  const market = await loadMarket();
  const { serverMs, window } = market;
  const same = lastGood?.window.slug === window.slug ? lastGood : null;
  let up = same?.up ?? { bid: null, ask: null };
  let down = same?.down ?? { bid: null, ask: null };
  try {
    const books = await loadBooks([window.up, window.down]);
    if (books[window.up]) up = books[window.up];
    if (books[window.down]) down = books[window.down];
  } catch (err) {
    if (!same) {
      if (lastGood && serverMs - lastGood.serverMs < 20_000) return { ...lastGood, serverMs };
      throw err;
    }
  }
  const snap = { serverMs, window, up, down };
  lastGood = snap;
  return snap;
}

export function estimateServerNow(): number {
  if (clockAt && Date.now() - clockAt < 120_000) return Date.now() + clockOffset;
  return Date.now();
}

export function clockHealth(): ClockInfo {
  return {
    offsetMs: Math.round(clockOffset),
    syncedAt: clockAt || null,
    ageMs: clockAt ? Date.now() - clockAt : null,
    source: clockSource,
  };
}

async function readClock(): Promise<number> {
  if (clockAt && Date.now() - clockAt < 20_000) return Date.now() + clockOffset;
  try {
    const text = await getText(`${CLOB}/time`);
    const server = Number(text.trim()) * 1000;
    if (!Number.isFinite(server) || server < 1_000_000_000_000) {
      throw new Error("Polymarket clock did not return a timestamp.");
    }
    // /time floors to whole seconds, so every sample reads early. The best
    // estimate in a short window is the highest offset (least truncated).
    clockSamples = [...clockSamples, server - Date.now()].slice(-8);
    clockOffset = Math.max(...clockSamples);
    clockAt = Date.now();
    clockSource = "exchange";
    return server;
  } catch (err) {
    if (clockAt) return Date.now() + clockOffset;
    if (lastGood) {
      clockSource = "local";
      return Date.now();
    }
    throw err;
  }
}

async function loadWindow(startSec: number): Promise<WindowInfo | null> {
  const slug = `btc-updown-5m-${startSec}`;
  const cached = windowCache.get(slug);
  const now = Date.now();
  if (cached && cached.endMs - now > 8_000) return cached;
  try {
    const window = await fetchWindow(slug, startSec);
    windowCache.set(slug, window);
    return window;
  } catch {
    return cached ?? null;
  }
}

async function fetchWindow(slug: string, startSec: number): Promise<WindowInfo> {
  const market = await findMarket(slug);
  const outcomes = parseList(market.outcomes);
  const ids = parseList(market.clobTokenIds);
  const upIndex = Math.max(
    0,
    outcomes.findIndex((o) => /up|yes/i.test(o)),
  );
  const downIndex = outcomes.findIndex((o) => /down|no/i.test(o));
  const up = ids[upIndex] ?? ids[0];
  const down = ids[downIndex >= 0 ? downIndex : 1] ?? ids[1];
  if (!up || !down) throw new Error("Missing Up/Down token ids for this window.");

  const event = asRecord(market.event);
  const endMs =
    Date.parse(String(market.endDate || event?.endDate || "")) || (startSec + WINDOW_SEC) * 1000;
  return {
    slug,
    title: String(event?.title || market.question || "Bitcoin Up or Down"),
    endMs,
    startMs: startSec * 1000,
    minShares: Number(market.orderMinSize) || 5,
    tick: Number(market.orderPriceMinTickSize) || 0.01,
    accepting: market.acceptingOrders !== false,
    up,
    down,
  };
}

async function findMarket(slug: string): Promise<Record<string, unknown>> {
  const errors: string[] = [];

  try {
    const direct = asRecord(await getJson(`${GAMMA}/events/slug/${encodeURIComponent(slug)}`));
    const market = firstMarket(direct);
    if (market) return { ...market, event: direct };
    errors.push("event slug had no market");
  } catch (err) {
    errors.push(messageOf(err));
  }

  try {
    const listed = await getJson(`${GAMMA}/events?slug=${encodeURIComponent(slug)}`);
    const event = eventFromList(listed);
    const market = firstMarket(event);
    if (market) return { ...market, event };
    errors.push("event list had no market");
  } catch (err) {
    errors.push(messageOf(err));
  }

  throw new Error(
    `Could not load ${slug}. ${errors.filter(Boolean).join(" · ") || "Lookup failed."}`,
  );
}

function eventFromList(listed: unknown): Record<string, unknown> | null {
  if (Array.isArray(listed)) return asRecord(listed[0]);
  const events = asRecord(listed)?.events;
  if (Array.isArray(events)) return asRecord(events[0]);
  return null;
}

function firstMarket(event: Record<string, unknown> | null): Record<string, unknown> | null {
  if (!event) return null;
  const markets = event.markets;
  if (!Array.isArray(markets)) return null;
  const market = asRecord(markets[0]);
  if (!market || parseList(market.clobTokenIds).length < 2) return null;
  return market;
}

async function loadBooks(tokenIds: string[]): Promise<Record<string, Quote>> {
  const payload = await getJson(`${CLOB}/books`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(tokenIds.map((token_id) => ({ token_id }))),
  });
  const rows = Array.isArray(payload) ? payload : [];
  const out: Record<string, Quote> = {};
  rows.forEach((row, index) => {
    const book = asRecord(row);
    if (!book) return;
    const id = String(book.asset_id || tokenIds[index] || "");
    if (!id) return;
    out[id] = {
      bid: bestOf(book.bids, "bid"),
      ask: bestOf(book.asks, "ask"),
    };
  });
  if (!tokenIds.some((id) => out[id])) {
    throw new Error("Order book came back empty.");
  }
  return out;
}

export function bestOf(levels: unknown, side: "bid" | "ask"): number | null {
  if (!Array.isArray(levels) || levels.length === 0) return null;
  let best = side === "ask" ? Number.POSITIVE_INFINITY : 0;
  for (const level of levels) {
    const row = asRecord(level);
    if (!row) continue;
    const price = Number(row.price);
    const size = Number(row.size);
    if (!(size > 0) || !(price > 0) || price >= 1) continue;
    if (side === "ask") best = Math.min(best, price);
    else best = Math.max(best, price);
  }
  if (side === "ask") return Number.isFinite(best) ? best : null;
  return best > 0 ? best : null;
}

function parseList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value !== "string" || !value) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

async function getJson(url: string, init?: RequestInit): Promise<unknown> {
  const res = await request(url, init);
  const text = await res.text();
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new Error(`Polymarket returned a non-JSON ${res.status} from ${pathOf(url)}.`);
  }
}

async function getText(url: string): Promise<string> {
  const res = await request(url);
  return res.text();
}

async function request(url: string, init?: RequestInit): Promise<Response> {
  let last = "Failed to fetch Polymarket data.";
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const timeout = AbortSignal.timeout(4000);
    const signal = init?.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
    try {
      const res = await fetch(url, {
        ...init,
        signal,
        headers: {
          accept: "application/json",
          "user-agent": "LatchDesk/1.0",
          ...(init?.headers ?? {}),
        },
      });
      if (res.status === 429 || res.status >= 500) {
        last = `Polymarket ${res.status} on ${pathOf(url)}.`;
        if (attempt < 2) {
          const delay = backoffMs(attempt);
          logRetry(url, last, attempt + 1, delay);
          await wait(delay);
          continue;
        }
      }
      if (!res.ok) throw new Error(`Polymarket ${res.status} on ${pathOf(url)}.`);
      return res;
    } catch (err) {
      last = err instanceof Error ? err.message : last;
      if (attempt < 2 && /fetch|network|timeout|abort|429|50[234]/i.test(last)) {
        const delay = backoffMs(attempt);
        logRetry(url, last, attempt + 1, delay);
        await wait(delay);
        continue;
      }
      throw err instanceof Error ? err : new Error(last);
    }
  }
  throw new Error(last);
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function backoffMs(attempt: number): number {
  return Math.min(3_000, 300 * 2 ** attempt) + Math.floor(Math.random() * 200);
}

let lastRetryLogAt = 0;

function logRetry(url: string, reason: string, attempt: number, delay: number) {
  const now = Date.now();
  if (now - lastRetryLogAt < 5_000) return;
  lastRetryLogAt = now;
  console.warn(
    `[latch] ${new Date().toISOString()} Polymarket retry ${attempt}/3 in ${delay}ms (${pathOf(url)}): ${reason}`,
  );
}

function pathOf(url: string): string {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : null;
}

function messageOf(err: unknown): string {
  return err instanceof Error ? err.message : "Lookup failed";
}
