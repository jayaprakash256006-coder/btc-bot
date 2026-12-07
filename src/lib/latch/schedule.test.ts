import assert from "node:assert/strict";
import test from "node:test";
import { isoAt, nextCycleBoundary, STRATEGY_CYCLE_MS } from "./schedule.ts";

test("strategy cycles are five minutes", () => {
  assert.equal(STRATEGY_CYCLE_MS, 300_000);
});

test("next cycle boundary rounds up to the next five-minute mark", () => {
  assert.equal(nextCycleBoundary(1), STRATEGY_CYCLE_MS);
  assert.equal(nextCycleBoundary(STRATEGY_CYCLE_MS - 1), STRATEGY_CYCLE_MS);
  assert.equal(nextCycleBoundary(STRATEGY_CYCLE_MS), STRATEGY_CYCLE_MS * 2);
  assert.equal(nextCycleBoundary(STRATEGY_CYCLE_MS + 1), STRATEGY_CYCLE_MS * 2);
  assert.equal(nextCycleBoundary(0), 0);
});

test("isoAt only formats real timestamps", () => {
  assert.equal(isoAt(null), null);
  assert.equal(isoAt(0), null);
  assert.equal(isoAt(Number.NaN), null);
  assert.equal(isoAt(1_000), new Date(1_000).toISOString());
});
