import assert from "node:assert/strict";
import test from "node:test";
import { legsFromHistory, mergeTradeHistory, tradeHistoryCsv } from "./history.ts";
import type { TradeFill } from "./store.ts";

function trade(patch: Partial<TradeFill> = {}): TradeFill {
  return {
    id: "t1",
    at: 1_000,
    slug: "btc-updown-5m-1000",
    title: "Bitcoin Up or Down",
    endMs: 2_000,
    clip: 1,
    side: "yes",
    usd: 1,
    ask: 0.99,
    shares: 1.0101,
    mode: "paper",
    mark: 0.99,
    exit: null,
    closed: true,
    ...patch,
  };
}

test("legs from history rebuild both fills for a live window", () => {
  const history = [
    trade({ id: "two", clip: 2, side: "no", usd: 2, at: 2_000 }),
    trade({ id: "one", clip: 1, side: "yes", usd: 1, at: 1_000 }),
  ];
  assert.deepEqual(legsFromHistory(history, "btc-updown-5m-1000"), {
    clip1: "done",
    clip2: "done",
    firstSide: "yes",
    secondSide: "no",
    firstUsd: 1,
    secondUsd: 2,
    stopped: false,
  });
});

test("legs from history keep Trade 2 armed after a mid-window restart", () => {
  const history = [trade({ id: "one", clip: 1, side: "no", usd: 1, at: 1_000 })];
  const legs = legsFromHistory(history, "btc-updown-5m-1000");
  assert.equal(legs.clip1, "done");
  assert.equal(legs.clip2, null);
  assert.equal(legs.firstSide, "no");
  assert.equal(legs.secondSide, null);
  assert.equal(legs.firstUsd, 1);
  assert.equal(legs.stopped, false);
});

test("legs from history ignore other windows and read a stop exit", () => {
  const history = [
    trade({ id: "other", slug: "btc-updown-5m-2000", clip: 1 }),
    trade({ id: "one", clip: 1, side: "yes", exit: 0.2 }),
  ];
  const legs = legsFromHistory(history, "btc-updown-5m-1000");
  assert.equal(legs.clip1, "done");
  assert.equal(legs.firstSide, "yes");
  assert.equal(legs.stopped, true);
});

test("merge keeps the server copy for the same trade and sorts newest first", () => {
  const archived = [
    trade({ id: "a", at: 1_000, mark: 0.98 }),
    trade({ id: "b", at: 3_000, slug: "newer" }),
  ];
  const server = [
    trade({ id: "a", at: 1_000, mark: 0.99 }),
    trade({ id: "c", at: 2_000, slug: "middle" }),
  ];
  const merged = mergeTradeHistory(server, archived, 10_000);
  assert.deepEqual(
    merged.map((row) => row.id),
    ["b", "c", "a"],
  );
  assert.equal(merged.find((row) => row.id === "a")?.mark, 0.99);
});

test("merge closes archived trades whose window has ended", () => {
  const archived = [trade({ id: "old", endMs: 1_000, closed: false })];
  const merged = mergeTradeHistory([], archived, 5_000);
  assert.equal(merged[0]?.closed, true);
});

test("merge keeps open trades whose window is still live", () => {
  const live = trade({ id: "live", endMs: 20_000, closed: false });
  const merged = mergeTradeHistory([live], [], 5_000);
  assert.equal(merged[0]?.closed, false);
});

test("merge respects the archive limit", () => {
  const rows = Array.from({ length: 8 }, (_, index) => trade({ id: `t${index}`, at: index }));
  const merged = mergeTradeHistory([], rows, 5_000, 3);
  assert.equal(merged.length, 3);
  assert.deepEqual(
    merged.map((row) => row.id),
    ["t7", "t6", "t5"],
  );
});

test("csv export escapes text and includes mark-based pnl", () => {
  const csv = tradeHistoryCsv([
    trade({ id: "one", title: 'Bitcoin, "Up" or Down', mark: 0.98, shares: 1.0101 }),
  ]);
  const lines = csv.split("\r\n");
  assert.equal(
    lines[0],
    "id,at,at_iso,slug,title,clip,side,mode,usd,ask,shares,mark,exit,closed,pnl",
  );
  assert.match(lines[1] ?? "", /"Bitcoin, ""Up"" or Down"/);
  assert.match(lines[1] ?? "", /,-0\.0101$/);
});
