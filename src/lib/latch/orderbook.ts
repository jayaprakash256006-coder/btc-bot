export type BookLevel = {
  price: number;
  size: number;
};

export type QuoteBook = {
  assetId: string;
  bids: Map<string, BookLevel>;
  asks: Map<string, BookLevel>;
  bestBid: number | null;
  bestAsk: number | null;
  snapshotAt: number | null;
  receivedAt: number;
  exchangeTs: number | null;
  updates: number;
  tick: number | null;
  lastTrade: number | null;
  hash: string | null;
};

export type BookMeta = {
  receivedAt: number;
  exchangeTs?: number | null;
  hash?: string | null;
};

export type PriceChangeInput = {
  price: unknown;
  size: unknown;
  side: unknown;
  bestBid?: unknown;
  bestAsk?: unknown;
};

export type ApplyResult = {
  accepted: boolean;
  bestChanged: boolean;
};

export function createBook(assetId: string): QuoteBook {
  return {
    assetId,
    bids: new Map(),
    asks: new Map(),
    bestBid: null,
    bestAsk: null,
    snapshotAt: null,
    receivedAt: 0,
    exchangeTs: null,
    updates: 0,
    tick: null,
    lastTrade: null,
    hash: null,
  };
}

export function applySnapshot(
  book: QuoteBook,
  rawBids: unknown,
  rawAsks: unknown,
  meta: BookMeta,
): ApplyResult {
  const bids = parseLevels(rawBids);
  const asks = parseLevels(rawAsks);
  if (!bids || !asks) return { accepted: false, bestChanged: false };
  const previousBid = book.bestBid;
  const previousAsk = book.bestAsk;
  book.bids = bids;
  book.asks = asks;
  book.bestBid = bestLevel(bids, "bid");
  book.bestAsk = bestLevel(asks, "ask");
  book.snapshotAt = meta.receivedAt;
  book.receivedAt = meta.receivedAt;
  book.exchangeTs = meta.exchangeTs ?? null;
  book.hash = meta.hash ?? null;
  book.updates += 1;
  return {
    accepted: true,
    bestChanged: book.bestBid !== previousBid || book.bestAsk !== previousAsk,
  };
}

export function applyPriceChanges(
  book: QuoteBook,
  changes: PriceChangeInput[],
  meta: BookMeta,
): ApplyResult {
  if (!Array.isArray(changes) || changes.length === 0) {
    return { accepted: false, bestChanged: false };
  }
  const previousBid = book.bestBid;
  const previousAsk = book.bestAsk;
  let accepted = false;
  let nextBid: number | null | undefined;
  let nextAsk: number | null | undefined;

  for (const change of changes) {
    const side = String(change.side ?? "").toUpperCase();
    const price = validPrice(change.price);
    const size = validSize(change.size);
    if (price == null || size == null) continue;
    if (side !== "BUY" && side !== "SELL") continue;
    const levels = side === "BUY" ? book.bids : book.asks;
    const key = priceKey(price);
    if (size > 0) levels.set(key, { price, size });
    else levels.delete(key);
    accepted = true;
    if (change.bestBid !== undefined) nextBid = levelBound(change.bestBid, "bid");
    if (change.bestAsk !== undefined) nextAsk = levelBound(change.bestAsk, "ask");
  }

  if (!accepted) return { accepted: false, bestChanged: false };

  book.bestBid = nextBid === undefined ? bestLevel(book.bids, "bid") : nextBid;
  book.bestAsk = nextAsk === undefined ? bestLevel(book.asks, "ask") : nextAsk;
  book.receivedAt = meta.receivedAt;
  book.exchangeTs = meta.exchangeTs ?? book.exchangeTs;
  book.updates += 1;
  return {
    accepted: true,
    bestChanged: book.bestBid !== previousBid || book.bestAsk !== previousAsk,
  };
}

export function applyBestBidAsk(
  book: QuoteBook,
  bestBid: unknown,
  bestAsk: unknown,
  meta: BookMeta,
): ApplyResult {
  const previousBid = book.bestBid;
  const previousAsk = book.bestAsk;
  if (bestBid !== undefined) book.bestBid = levelBound(bestBid, "bid");
  if (bestAsk !== undefined) book.bestAsk = levelBound(bestAsk, "ask");
  book.receivedAt = meta.receivedAt;
  book.exchangeTs = meta.exchangeTs ?? book.exchangeTs;
  book.updates += 1;
  return {
    accepted: true,
    bestChanged: book.bestBid !== previousBid || book.bestAsk !== previousAsk,
  };
}

export function applyTickSize(book: QuoteBook, tick: unknown, receivedAt: number) {
  const value = validPrice(tick);
  if (value == null) return;
  book.tick = value;
  book.receivedAt = receivedAt;
}

export function applyLastTrade(book: QuoteBook, price: unknown, receivedAt: number) {
  const value = validPrice(price);
  if (value == null) return;
  book.lastTrade = value;
  book.receivedAt = receivedAt;
}

export function bookReady(book: QuoteBook | null | undefined): boolean {
  return Boolean(book && book.snapshotAt != null);
}

export function quoteOf(book: QuoteBook | null | undefined) {
  return {
    bid: bookReady(book) ? (book as QuoteBook).bestBid : null,
    ask: bookReady(book) ? (book as QuoteBook).bestAsk : null,
  };
}

export function bestLevel(levels: Map<string, BookLevel>, side: "bid" | "ask"): number | null {
  let best: number | null = null;
  for (const level of levels.values()) {
    if (!(level.size > 0)) continue;
    if (best == null) best = level.price;
    else if (side === "bid" ? level.price > best : level.price < best) best = level.price;
  }
  return best;
}

function parseLevels(raw: unknown): Map<string, BookLevel> | null {
  if (!Array.isArray(raw)) return null;
  const levels = new Map<string, BookLevel>();
  for (const row of raw) {
    if (!row || typeof row !== "object") continue;
    const record = row as Record<string, unknown>;
    const price = validPrice(record.price);
    const size = validSize(record.size);
    if (price == null || size == null || !(size > 0)) continue;
    levels.set(priceKey(price), { price, size });
  }
  return levels;
}

function validPrice(value: unknown): number | null {
  const price = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(price) || !(price > 0) || price >= 1) return null;
  return price;
}

function validSize(value: unknown): number | null {
  const size = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(size) || size < 0) return null;
  return size;
}

function levelBound(value: unknown, side: "bid" | "ask"): number | null {
  if (value == null || value === "") return null;
  const price = Number(value);
  if (!Number.isFinite(price) || !(price > 0) || price >= 1) return null;
  if (side === "ask" && price <= 0) return null;
  return price;
}

function priceKey(price: number): string {
  return price.toFixed(4);
}
