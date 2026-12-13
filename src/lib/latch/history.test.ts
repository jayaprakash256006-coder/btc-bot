import assert from "node:assert/strict";
import test from "node:test";
import { mergeTradeHistory, tradeHistoryCsv } from "./history.ts";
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
