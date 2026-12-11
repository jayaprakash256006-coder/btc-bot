import WebSocket from "ws";
import {
  applyBestBidAsk,
  applyLastTrade,
  applyPriceChanges,
  applySnapshot,
  applyTickSize,
  bookReady,
  createBook,
  quoteOf,
  type PriceChangeInput,
  type QuoteBook,
} from "@/lib/latch/orderbook";
import type { Side } from "@/lib/latch/strategy";

const WS_URL = "wss://ws-subscriptions-clob.polymarket.com/ws/market";
const HEARTBEAT_MS = 10_000;
const SILENCE_LIMIT_MS = 15_000;

export type MarketStreamState = "idle" | "connecting" | "live" | "reconnecting" | "down";

export type MarketStreamUpdate = {
  side: Side;
  quote: { bid: number | null; ask: number | null };
  receivedAt: number;
  exchangeTs: number | null;
  type: string;
  ready: boolean;
  bestChanged: boolean;
};

export type MarketStreamHealth = {
  state: MarketStreamState;
  connected: boolean;
  ready: boolean;
  fresh: boolean;
  connectedAt: number | null;
  lastMessageAt: number | null;
  lastMessageAgeMs: number | null;
  lastPongAt: number | null;
  lastEventAt: number | null;
  connections: number;
  reconnects: number;
  lastError: string | null;
  nextRetryAt: number | null;
  bookReady: { yes: boolean; no: boolean };
  bookUpdates: { yes: number; no: number };
  bookReceivedAt: { yes: number | null; no: number | null };
};

type Handlers = {
  onUpdate: (update: MarketStreamUpdate) => void;
  onState: (state: MarketStreamState) => void;
  onError: (message: string) => void;
  onRecovered?: () => void;
};

export class MarketStream {
  private socket: WebSocket | null = null;
  private tokens: { yes: string; no: string } | null = null;
  private books = new Map<string, QuoteBook>();
  private tokenSides = new Map<string, Side>();
  private state: MarketStreamState = "idle";
  private started = false;
  private initialSent = false;
  private connectedAt: number | null = null;
  private lastMessageAt: number | null = null;
  private lastPongAt: number | null = null;
  private lastEventAt: number | null = null;
  private lastError: string | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private heartbeat: ReturnType<typeof setInterval> | null = null;
  private watchdog: ReturnType<typeof setInterval> | null = null;
  private attempt = 0;
  private connections = 0;
  private nextRetryAt: number | null = null;
  private hadConnection = false;

  constructor(private handlers: Handlers) {}

  start() {
    if (this.started) return;
    this.started = true;
    this.watchdog = setInterval(() => this.checkSilence(), 1_000);
    this.heartbeat = setInterval(() => this.sendHeartbeat(), HEARTBEAT_MS);
    this.ensureConnected();
  }

  stop() {
    this.started = false;
    this.setState("idle");
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    if (this.heartbeat) clearInterval(this.heartbeat);
    if (this.watchdog) clearInterval(this.watchdog);
    this.reconnectTimer = null;
    this.heartbeat = null;
    this.watchdog = null;
    this.nextRetryAt = null;
    const socket = this.socket;
    this.socket = null;
    if (socket) {
      socket.removeAllListeners();
      try {
        socket.close(1000, "shutdown");
      } catch {
        socket.terminate();
      }
    }
  }

  setTokens(yes: string, no: string) {
    const normalized = normalizeTokens(yes, no);
    if (!normalized) return;
    const previous = this.tokens;
    if (previous && previous.yes === normalized.yes && previous.no === normalized.no) return;
    const previousTokens = previous ? [previous.yes, previous.no] : [];
    this.tokens = normalized;
    this.books = new Map([
      [normalized.yes, createBook(normalized.yes)],
      [normalized.no, createBook(normalized.no)],
    ]);
    this.tokenSides = new Map([
      [normalized.yes, "yes"],
      [normalized.no, "no"],
    ]);
    if (!this.started) return;
    if (this.socket?.readyState === WebSocket.OPEN) {
      if (!this.initialSent) {
        this.sendInitial();
      } else if (previous) {
        this.send({ assets_ids: [normalized.yes, normalized.no], operation: "subscribe" });
        const removed = previousTokens.filter(
          (token) => token !== normalized.yes && token !== normalized.no,
        );
        if (removed.length > 0) {
          this.send({ assets_ids: removed, operation: "unsubscribe" });
        }
      }
    } else {
      this.ensureConnected();
    }
  }

  quote(side: Side) {
    if (!this.tokens) return { bid: null, ask: null };
    return quoteOf(this.books.get(side === "yes" ? this.tokens.yes : this.tokens.no));
  }

  isFresh(now = Date.now()): boolean {
    if (!this.tokens || this.socket?.readyState !== WebSocket.OPEN) return false;
    const yes = this.books.get(this.tokens.yes);
    const no = this.books.get(this.tokens.no);
    if (!bookReady(yes) || !bookReady(no)) return false;
    const since = this.lastMessageAt ?? this.connectedAt;
    return since != null && now - since <= SILENCE_LIMIT_MS;
  }

  health(now = Date.now()): MarketStreamHealth {
    const yesBook = this.tokens ? this.books.get(this.tokens.yes) : undefined;
    const noBook = this.tokens ? this.books.get(this.tokens.no) : undefined;
    const lastMessageAt = this.lastMessageAt;
    return {
      state: this.state,
      connected: this.socket?.readyState === WebSocket.OPEN,
      ready: Boolean(bookReady(yesBook) && bookReady(noBook)),
      fresh: this.isFresh(now),
      connectedAt: this.connectedAt,
      lastMessageAt,
      lastMessageAgeMs: lastMessageAt != null ? now - lastMessageAt : null,
      lastPongAt: this.lastPongAt,
      lastEventAt: this.lastEventAt,
      connections: this.connections,
      reconnects: Math.max(0, this.connections - 1),
      lastError: this.lastError,
      nextRetryAt: this.nextRetryAt,
      bookReady: { yes: bookReady(yesBook), no: bookReady(noBook) },
      bookUpdates: { yes: yesBook?.updates ?? 0, no: noBook?.updates ?? 0 },
      bookReceivedAt: {
        yes: yesBook?.receivedAt || null,
        no: noBook?.receivedAt || null,
      },
    };
  }

  private ensureConnected() {
    if (!this.started || !this.tokens || this.socket || this.reconnectTimer) return;
    this.setState(this.hadConnection ? "reconnecting" : "connecting");
    const socket = new WebSocket(WS_URL, {
      origin: "https://polymarket.com",
      headers: { "user-agent": "LatchDesk/2.0" },
      handshakeTimeout: 5_000,
    });
    this.socket = socket;
    this.initialSent = false;
    socket.on("open", () => this.onOpen(socket));
    socket.on("message", (data) => this.onMessage(data, socket));
    socket.on("error", (err) => this.onSocketError(err, socket));
    socket.on("close", (code, reason) => this.onClose(code, reason, socket));
    socket.on("unexpected-response", (_request, response) => {
      this.lastError = `Market stream rejected the handshake (${response.statusCode}).`;
      this.handlers.onError(this.lastError);
      socket.terminate();
    });
  }

  private onOpen(socket: WebSocket) {
    if (socket !== this.socket) return;
    this.connectedAt = Date.now();
    this.lastMessageAt = this.connectedAt;
    this.lastError = null;
    this.attempt = 0;
    this.nextRetryAt = null;
    this.connections += 1;
    this.hadConnection = true;
    this.setState("live");
    this.sendInitial();
    if (this.connections > 1) this.handlers.onRecovered?.();
  }

  private sendInitial() {
    if (!this.tokens || this.socket?.readyState !== WebSocket.OPEN) return;
    this.send({
      assets_ids: [this.tokens.yes, this.tokens.no],
      type: "market",
      custom_feature_enabled: true,
    });
    this.initialSent = true;
  }

  private onMessage(raw: WebSocket.RawData, socket: WebSocket) {
    if (socket !== this.socket) return;
    const receivedAt = Date.now();
    const text = raw.toString();
    if (!text) return;
    if (text === "PONG") {
      this.lastPongAt = receivedAt;
      this.lastMessageAt = receivedAt;
      return;
    }
    if (text === "PING") {
      this.lastMessageAt = receivedAt;
      this.send("PONG");
      return;
    }
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      this.lastError = "Market stream returned a non-JSON message.";
      return;
    }
    this.lastMessageAt = receivedAt;
    const rows = Array.isArray(parsed) ? parsed : [parsed];
    for (const row of rows) {
      if (!row || typeof row !== "object") continue;
      this.applyEvent(row as Record<string, unknown>, receivedAt);
    }
  }

  private applyEvent(event: Record<string, unknown>, receivedAt: number) {
    const type = String(event.event_type ?? "");
    const exchangeTs = readExchangeTs(event.timestamp);
    if (type === "book") {
      const book = this.bookFor(event.asset_id);
      if (!book) return;
      const result = applySnapshot(book, event.bids, event.asks, {
        receivedAt,
        exchangeTs,
        hash: typeof event.hash === "string" ? event.hash : null,
      });
      if (!result.accepted) return;
      this.lastEventAt = receivedAt;
      this.emit(book, "book", receivedAt, exchangeTs, true);
      return;
    }

    if (type === "price_change") {
      const changes = Array.isArray(event.price_changes) ? event.price_changes : [];
      const byAsset = new Map<QuoteBook, PriceChangeInput[]>();
      for (const change of changes) {
        if (!change || typeof change !== "object") continue;
        const row = change as Record<string, unknown>;
        const book = this.bookFor(row.asset_id);
        if (!book) continue;
        const rows = byAsset.get(book) ?? [];
        rows.push({
          price: row.price,
          size: row.size,
          side: row.side,
          bestBid: row.best_bid,
          bestAsk: row.best_ask,
        });
        byAsset.set(book, rows);
      }
      for (const [book, rows] of byAsset) {
        const result = applyPriceChanges(book, rows, { receivedAt, exchangeTs });
        if (!result.accepted) continue;
        this.lastEventAt = receivedAt;
        this.emit(book, "price_change", receivedAt, exchangeTs, result.bestChanged);
      }
      return;
    }

    if (type === "best_bid_ask") {
      const book = this.bookFor(event.asset_id);
      if (!book) return;
      const result = applyBestBidAsk(book, event.best_bid, event.best_ask, {
        receivedAt,
        exchangeTs,
      });
      if (!result.accepted) return;
      this.lastEventAt = receivedAt;
      this.emit(book, "best_bid_ask", receivedAt, exchangeTs, result.bestChanged);
      return;
    }

    if (type === "tick_size_change") {
      const book = this.bookFor(event.asset_id);
      if (book) applyTickSize(book, event.new_tick_size, receivedAt);
      return;
    }

    if (type === "last_trade_price") {
      const book = this.bookFor(event.asset_id);
      if (book) applyLastTrade(book, event.price, receivedAt);
    }
  }

  private emit(
    book: QuoteBook,
    type: string,
    receivedAt: number,
    exchangeTs: number | null,
    bestChanged: boolean,
  ) {
    const side = this.tokenSides.get(book.assetId);
    if (!side) return;
    this.handlers.onUpdate({
      side,
      quote: quoteOf(book),
      receivedAt,
      exchangeTs,
      type,
      ready: bookReady(book),
      bestChanged,
    });
  }

  private bookFor(assetId: unknown): QuoteBook | null {
    if (typeof assetId !== "string") return null;
    return this.books.get(assetId) ?? null;
  }

  private sendHeartbeat() {
    if (this.socket?.readyState === WebSocket.OPEN) this.send("PING");
  }

  private checkSilence() {
    if (!this.started || this.socket?.readyState !== WebSocket.OPEN) return;
    const since = this.lastMessageAt ?? this.connectedAt;
    if (since != null && Date.now() - since > SILENCE_LIMIT_MS) {
      this.lastError = "Market stream went silent.";
      this.socket.terminate();
    }
  }

  private send(payload: unknown) {
    if (this.socket?.readyState !== WebSocket.OPEN) return;
    this.socket.send(typeof payload === "string" ? payload : JSON.stringify(payload));
  }

  private onSocketError(err: Error, socket: WebSocket) {
    if (socket !== this.socket) return;
    this.lastError = err.message || "Market stream connection failed.";
    this.handlers.onError(this.lastError);
  }

  private onClose(code: number, reason: Buffer, socket: WebSocket) {
    if (socket !== this.socket) return;
    this.socket = null;
    this.initialSent = false;
    if (!this.started) {
      this.setState("idle");
      return;
    }
    if (!this.lastError) {
      const detail = reason.toString();
      this.lastError = `Market stream closed (${code}${detail ? `: ${detail}` : ""}).`;
    }
    this.setState("reconnecting");
    this.scheduleReconnect();
  }

  private scheduleReconnect() {
    if (!this.started || this.reconnectTimer) return;
    const delay = Math.min(5_000, 250 * 2 ** Math.min(this.attempt, 4));
    this.attempt += 1;
    this.nextRetryAt = Date.now() + delay;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.nextRetryAt = null;
      this.ensureConnected();
    }, delay);
  }

  private setState(next: MarketStreamState) {
    if (this.state === next) return;
    this.state = next;
    this.handlers.onState(next);
  }
}

function normalizeTokens(yes: string, no: string) {
  const a = String(yes ?? "").trim();
  const b = String(no ?? "").trim();
  if (!a || !b || a === b) return null;
  return { yes: a, no: b };
}

function readExchangeTs(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value >= 1_000_000_000_000 ? value : value * 1000;
  }
  if (typeof value === "string") {
    const numeric = Number(value);
    if (Number.isFinite(numeric)) {
      return numeric >= 1_000_000_000_000 ? numeric : numeric * 1000;
    }
    const parsed = Date.parse(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}
