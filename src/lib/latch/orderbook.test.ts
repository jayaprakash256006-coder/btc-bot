import assert from "node:assert/strict";
import test from "node:test";
import {
  applyBestBidAsk,
  applyPriceChanges,
  applySnapshot,
  bookReady,
  createBook,
  quoteOf,
} from "./orderbook.ts";

test("book snapshots become ready and expose top of book", () => {
  const book = createBook("up");
  assert.equal(bookReady(book), false);
  assert.deepEqual(quoteOf(book), { bid: null, ask: null });

  const result = applySnapshot(
    book,
    [
      { price: "0.47", size: "12" },
      { price: "0.48", size: "8" },
    ],
    [
      { price: "0.51", size: "7" },
      { price: "0.5", size: "4" },
    ],
    { receivedAt: 1_000, exchangeTs: 990 },
  );

  assert.equal(result.accepted, true);
  assert.equal(bookReady(book), true);
  assert.deepEqual(quoteOf(book), { bid: 0.48, ask: 0.5 });
  assert.equal(book.bids.size, 2);
  assert.equal(book.asks.size, 2);
});

test("price changes move, remove, and preserve levels", () => {
  const book = createBook("up");
  applySnapshot(
    book,
    [{ price: "0.48", size: "10" }],
    [{ price: "0.5", size: "10" }],
    { receivedAt: 1_000 },
  );

  let result = applyPriceChanges(
    book,
    [{ price: "0.49", size: "3", side: "BUY", bestBid: "0.49", bestAsk: "0.5" }],
    { receivedAt: 1_001 },
  );
  assert.equal(result.bestChanged, true);
  assert.deepEqual(quoteOf(book), { bid: 0.49, ask: 0.5 });

  result = applyPriceChanges(book, [{ price: "0.49", size: "0", side: "BUY" }], {
    receivedAt: 1_002,
  });
  assert.equal(result.bestChanged, true);
  assert.deepEqual(quoteOf(book), { bid: 0.48, ask: 0.5 });

  result = applyPriceChanges(book, [{ price: "0.52", size: "2", side: "SELL" }], {
    receivedAt: 1_003,
  });
  assert.equal(result.bestChanged, false);
  assert.deepEqual(quoteOf(book), { bid: 0.48, ask: 0.5 });
});

test("top-of-book events are authoritative and snapshots can be one-sided", () => {
  const book = createBook("down");
  applySnapshot(book, [], [{ price: "0.54", size: "9" }], { receivedAt: 1_000 });
  assert.deepEqual(quoteOf(book), { bid: null, ask: 0.54 });

  applyBestBidAsk(book, "0.49", "0.54", { receivedAt: 1_001 });
  assert.deepEqual(quoteOf(book), { bid: 0.49, ask: 0.54 });

  applyBestBidAsk(book, null, "0.54", { receivedAt: 1_002 });
  assert.deepEqual(quoteOf(book), { bid: null, ask: 0.54 });
});

test("invalid levels are ignored rather than poisoning the book", () => {
  const book = createBook("up");
  applySnapshot(
    book,
    [
      { price: "0.48", size: "10" },
      { price: "0", size: "5" },
      { price: "1", size: "5" },
      { price: "0.49", size: "0" },
    ],
    [
      { price: "0.5", size: "5" },
      { price: "bad", size: "5" },
    ],
    { receivedAt: 1_000 },
  );
  assert.deepEqual(quoteOf(book), { bid: 0.48, ask: 0.5 });
});

test("incremental updates before a snapshot do not make a book tradeable", () => {
  const book = createBook("up");
  applyPriceChanges(book, [{ price: "0.49", size: "3", side: "BUY" }], {
    receivedAt: 1_000,
  });
  assert.equal(bookReady(book), false);
  assert.deepEqual(quoteOf(book), { bid: null, ask: null });
});
