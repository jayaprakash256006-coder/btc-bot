#!/usr/bin/env node
import { performance } from "node:perf_hooks";
import WebSocket from "ws";
import {
  applyBestBidAsk,
  applyPriceChanges,
  applySnapshot,
  bookReady,
  createBook,
  quoteOf,
} from "../src/lib/latch/orderbook.ts";
import { decide, shownCents } from "../src/lib/latch/strategy.ts";

const WS_URL = "wss://ws-subscriptions-clob.polymarket.com/ws/market";
const GAMMA = "https://gamma-api.polymarket.com";
const CLOB = "https://clob.polymarket.com";
const WINDOW_SEC = 300;

function arg(name, fallback) {
  const index = process.argv.indexOf(`--${name}`);
  if (index >= 0 && process.argv[index + 1]) return process.argv[index + 1];
  return fallback;
}

const region = arg("region", "local");
const seconds = Math.max(5, Number(arg("seconds", "30")) || 30);
const triggerArg = arg("trigger", "45");
const autoTrigger = triggerArg === "auto";
const triggerCents = autoTrigger
  ? null
  : Math.max(1, Math.min(99, Number(triggerArg) || 45));
const outFile = arg("json", "");

const samples = new Map();
function record(name, value) {
  const rows = samples.get(name) ?? [];
  rows.push(value);
  samples.set(name, rows);
}

function percentile(values, p) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil(sorted.length * p) - 1));
  return Math.round(sorted[index] * 10) / 10;
}

function parseList(value) {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value !== "string" || !value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

async function getServerMs() {
  try {
    const response = await fetch(`${CLOB}/time`, { signal: AbortSignal.timeout(4000) });
    const text = await response.text();
    const value = Number(text.trim()) * 1000;
    return Number.isFinite(value) && value > 1_000_000_000_000 ? value : Date.now();
  } catch {
    return Date.now();
  }
}

async function loadWindow(serverMs) {
  const startSec = Math.floor(serverMs / 1000 / WINDOW_SEC) * WINDOW_SEC;
  for (const candidate of [startSec, startSec - WINDOW_SEC, startSec + WINDOW_SEC]) {
    const slug = `btc-updown-5m-${candidate}`;
    try {
      const response = await fetch(`${GAMMA}/events/slug/${encodeURIComponent(slug)}`, {
        signal: AbortSignal.timeout(6000),
      });
      if (!response.ok) continue;
      const event = await response.json();
      const market = Array.isArray(event?.markets) ? event.markets[0] : null;
      const outcomes = parseList(market?.outcomes);
      const ids = parseList(market?.clobTokenIds);
      if (ids.length < 2) continue;
      const upIndex = Math.max(0, outcomes.findIndex((outcome) => /up|yes/i.test(outcome)));
      const downIndex = outcomes.findIndex((outcome) => /down|no/i.test(outcome));
      const up = ids[upIndex] ?? ids[0];
      const down = ids[downIndex >= 0 ? downIndex : 1] ?? ids[1];
      if (!up || !down) continue;
      return {
        slug,
        startMs: candidate * 1000,
        endMs: Date.parse(String(market?.endDate || event?.endDate || "")) || (candidate + WINDOW_SEC) * 1000,
        up,
        down,
      };
    } catch {
      continue;
    }
  }
  throw new Error("Could not load a live Bitcoin 5-minute window.");
}

function exchangeMs(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value >= 1_000_000_000_000 ? value : value * 1000;
  }
  if (typeof value === "string") {
    const numeric = Number(value);
    if (Number.isFinite(numeric) && numeric > 0) {
      return numeric >= 1_000_000_000_000 ? numeric : numeric * 1000;
    }
  }
  return null;
}

const serverMs = await getServerMs();
const clockOffset = serverMs - Date.now();
const window = await loadWindow(serverMs);
const books = new Map([
  [window.up, createBook(window.up)],
  [window.down, createBook(window.down)],
]);

let subscribeAt = 0;
let firstBookAt = 0;
let events = 0;
let snapshots = 0;
let changes = 0;
const decisions = [];
const socket = new WebSocket(WS_URL, {
  origin: "https://polymarket.com",
  headers: { "user-agent": "LatchBench/1.0" },
  handshakeTimeout: 8000,
});
const startedAt = performance.now();
const connectMs = await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error("WebSocket connect timed out.")), 10000);
  socket.once("open", () => {
    clearTimeout(timer);
    socket.send(
      JSON.stringify({
        assets_ids: [window.up, window.down],
        type: "market",
        custom_feature_enabled: true,
      }),
    );
    subscribeAt = performance.now();
    resolve(Math.round(subscribeAt - startedAt));
  });
  socket.once("error", (error) => {
    clearTimeout(timer);
    reject(error);
  });
});

const heartbeat = setInterval(() => {
  if (socket.readyState === WebSocket.OPEN) socket.send("PING");
}, 10000);

function maybeDecide(receivedAt) {
  if (decisions.length >= 8) return;
  const yesBook = books.get(window.up);
  const noBook = books.get(window.down);
  if (!bookReady(yesBook) || !bookReady(noBook)) return;
  const yesAsk = quoteOf(yesBook).ask;
  const noAsk = quoteOf(noBook).ask;
  for (const [side, ask] of [
    ["yes", yesAsk],
    ["no", noAsk],
  ]) {
    const target = autoTrigger ? shownCents(ask) : triggerCents;
    if (target == null || shownCents(ask) !== target) continue;
    const oppositeSide = side === "yes" ? "no" : "yes";
    const started = performance.now();
    const decision = decide({
      now: Date.now() + clockOffset,
      endMs: window.endMs,
      yes: quoteOf(yesBook),
      no: quoteOf(noBook),
      clip1: "done",
      clip2: "idle",
      firstSide: oppositeSide,
      firstSpent: 1,
      cfg: {
        stake: 1,
        firstCents: 99,
        secondCents: target,
        multiplier: 2,
        windowMs: 120_000,
        maxSpreadCents: 1,
      },
    });
    decisions.push({
      side,
      ask,
      trigger_cents: target,
      kind: decision.kind,
      trigger_detected_at: receivedAt,
      decision_ms: Math.round((performance.now() - started) * 100) / 100,
    });
  }
}

socket.on("message", (data) => {
  const started = performance.now();
  const text = data.toString();
  if (!text || text === "PONG" || text === "PING") return;
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    return;
  }
  const receivedAt = Date.now();
  events += 1;
  const rows = Array.isArray(parsed) ? parsed : [parsed];
  let touched = false;
  let exchangeTs = null;
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const type = String(row.event_type ?? "");
    const assetId = String(row.asset_id ?? "");
    const book = books.get(assetId);
    const rowTs = exchangeMs(row.timestamp);
    if (rowTs != null) exchangeTs = rowTs;
    if (type === "book" && book) {
      const result = applySnapshot(book, row.bids, row.asks, { receivedAt, exchangeTs: rowTs });
      if (result.accepted) {
        snapshots += 1;
        touched = true;
        if (!firstBookAt && Array.from(books.values()).every(bookReady)) {
          firstBookAt = performance.now();
        }
      }
    } else if (type === "price_change") {
      const byAsset = new Map();
      const list = Array.isArray(row.price_changes) ? row.price_changes : [];
      for (const change of list) {
        if (!change || typeof change !== "object") continue;
        const changeAsset = String(change.asset_id ?? "");
        const changeBook = books.get(changeAsset);
        if (!changeBook) continue;
        const group = byAsset.get(changeBook) ?? [];
        group.push({
          price: change.price,
          size: change.size,
          side: change.side,
          bestBid: change.best_bid,
          bestAsk: change.best_ask,
        });
        byAsset.set(changeBook, group);
      }
      for (const [changeBook, group] of byAsset) {
        const result = applyPriceChanges(changeBook, group, { receivedAt, exchangeTs: rowTs });
        if (result.accepted) {
          changes += 1;
          touched = true;
        }
      }
    } else if (type === "best_bid_ask" && book) {
      applyBestBidAsk(book, row.best_bid, row.best_ask, { receivedAt, exchangeTs: rowTs });
      touched = true;
    }
  }
  if (exchangeTs != null) {
    const delta = receivedAt - exchangeTs;
    if (Math.abs(delta) < 60_000) record("feed_delay_ms", delta);
  }
  record("apply_us", Math.round((performance.now() - started) * 100) / 100);
  if (touched) maybeDecide(receivedAt);
});

await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
clearInterval(heartbeat);
socket.close();

const feedDelays = samples.get("feed_delay_ms") ?? [];
const applyUs = samples.get("apply_us") ?? [];
const skewEstimate = feedDelays.length ? Math.min(...feedDelays) : null;
const p50Feed = percentile(feedDelays, 0.5);
const p95Feed = percentile(feedDelays, 0.95);
const report = {
  region,
  measured_from: "local-process",
  ws_url: WS_URL,
  slug: window.slug,
  seconds,
  trigger_mode: autoTrigger ? "auto" : String(triggerCents),
  simulated: true,
  note: "Feed and decision timings only. Live order signing and submission were not exercised (paper-only deployment).",
  connect_ms: connectMs,
  first_book_ms: firstBookAt ? Math.round(firstBookAt - subscribeAt) : null,
  events,
  snapshots,
  price_changes: changes,
  feed_delay_ms: {
    samples: feedDelays.length,
    p50: p50Feed,
    p95: p95Feed,
    min: skewEstimate,
    max: feedDelays.length ? Math.max(...feedDelays) : null,
    clock_skew_estimate_ms: skewEstimate,
    network_p50_ms: p50Feed != null && skewEstimate != null ? Math.round((p50Feed - skewEstimate) * 10) / 10 : null,
    network_p95_ms: p95Feed != null && skewEstimate != null ? Math.round((p95Feed - skewEstimate) * 10) / 10 : null,
  },
  book_apply_us: {
    samples: applyUs.length,
    p50: percentile(applyUs, 0.5),
    p95: percentile(applyUs, 0.95),
  },
  decisions,
  measured_at: new Date().toISOString(),
};

console.log(JSON.stringify(report, null, 2));
if (outFile) {
  const { writeFile } = await import("node:fs/promises");
  await writeFile(outFile, `${JSON.stringify(report, null, 2)}\n`);
}
