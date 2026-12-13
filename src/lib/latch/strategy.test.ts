import assert from "node:assert/strict";
import test from "node:test";
import { decide, shouldStop, spreadCents, type StrategyConfig } from "./strategy.ts";
import { fillPnl, type TradeFill } from "./store.ts";

const cfg: StrategyConfig = {
  stake: 1,
  firstCents: 99,
  secondCents: 45,
  multiplier: 2,
  windowMs: 120_000,
  maxSpreadCents: 1,
};

function close(actual: number | null, expected: number) {
  assert.ok(actual != null && Math.abs(actual - expected) < 1e-9, `${actual} != ${expected}`);
}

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
    ask: 0.5,
    shares: 2,
    mode: "paper",
    mark: 0.5,
    exit: null,
    closed: false,
    ...patch,
  };
}

test("trade 1 buys the side whose ask prints the first price", () => {
  const now = 1_000_000;
  const decision = decide({
    now,
    endMs: now + 60_000,
    yes: { bid: 0.98, ask: 0.99 },
    no: { bid: 0.4, ask: 0.41 },
    clip1: "idle",
    clip2: "idle",
    firstSide: null,
    firstSpent: null,
    cfg,
  });
  assert.equal(decision.kind, "buy");
  if (decision.kind !== "buy") return;
  assert.equal(decision.clip, 1);
  assert.equal(decision.side, "yes");
  assert.equal(decision.usd, 1);
  assert.equal(decision.ask, 0.99);
});

test("trade 1 is skipped when the spread is wider than the max", () => {
  const now = 1_000_000;
  const decision = decide({
    now,
    endMs: now + 60_000,
    yes: { bid: 0.9, ask: 0.99 },
    no: { bid: 0.4, ask: 0.41 },
    clip1: "idle",
    clip2: "idle",
    firstSide: null,
    firstSpent: null,
    cfg,
  });
  assert.equal(decision.kind, "skip");
  if (decision.kind !== "skip") return;
  assert.equal(decision.clip, 1);
  assert.match(decision.reason, /Spread is 9/);
});

test("trade 1 locks out in the final 15 seconds while trade 2 still runs", () => {
  const now = 1_000_000;
  const blocked = decide({
    now,
    endMs: now + 14_000,
    yes: { bid: 0.98, ask: 0.99 },
    no: { bid: 0.4, ask: 0.41 },
    clip1: "idle",
    clip2: "idle",
    firstSide: null,
    firstSpent: null,
    cfg,
  });
  assert.equal(blocked.kind, "skip");
  if (blocked.kind === "skip") assert.match(blocked.reason, /final 15 seconds/);

  const second = decide({
    now,
    endMs: now + 14_000,
    yes: { bid: 0.9, ask: 0.91 },
    no: { bid: 0.44, ask: 0.45 },
    clip1: "done",
    clip2: "idle",
    firstSide: "yes",
    firstSpent: 1,
    cfg,
  });
  assert.equal(second.kind, "buy");
});

test("trade 2 triggers at its price and takes the best available ask", () => {
  const now = 1_000_000;
  for (const ask of [0.45, 0.46, 0.5, 0.9]) {
    const decision = decide({
      now,
      endMs: now + 60_000,
      yes: { bid: 0.9, ask: 0.91 },
      no: { bid: 0.1, ask },
      clip1: "done",
      clip2: "idle",
      firstSide: "yes",
      firstSpent: 1,
      cfg,
    });
    assert.equal(decision.kind, "buy", `ask ${ask} should trigger`);
    if (decision.kind !== "buy") continue;
    assert.equal(decision.clip, 2);
    assert.equal(decision.side, "no");
    assert.equal(decision.usd, 2);
    assert.equal(decision.ask, ask);
    assert.equal(decision.maxPrice, ask);
  }
});

test("trade 2 ignores the spread gate and one-sided books", () => {
  const now = 1_000_000;
  const wide = decide({
    now,
    endMs: now + 60_000,
    yes: { bid: 0.9, ask: 0.91 },
    no: { bid: 0.04, ask: 0.45 },
    clip1: "done",
    clip2: "idle",
    firstSide: "yes",
    firstSpent: 1,
    cfg,
  });
  assert.equal(wide.kind, "buy");
  if (wide.kind === "buy") assert.equal(wide.maxPrice, 0.45);

  const oneSided = decide({
    now,
    endMs: now + 60_000,
    yes: { bid: 0.9, ask: 0.91 },
    no: { bid: null, ask: 0.45 },
    clip1: "done",
    clip2: "idle",
    firstSide: "yes",
    firstSpent: 1,
    cfg,
  });
  assert.equal(oneSided.kind, "buy");
});

test("trade 2 waits below its trigger and outside the window", () => {
  const now = 1_000_000;
  const below = decide({
    now,
    endMs: now + 60_000,
    yes: { bid: 0.9, ask: 0.91 },
    no: { bid: 0.43, ask: 0.44 },
    clip1: "done",
    clip2: "idle",
    firstSide: "yes",
    firstSpent: 1,
    cfg,
  });
  assert.equal(below.kind, "none");

  const early = decide({
    now,
    endMs: now + 180_000,
    yes: { bid: 0.98, ask: 0.99 },
    no: { bid: 0.49, ask: 0.5 },
    clip1: "idle",
    clip2: "idle",
    firstSide: null,
    firstSpent: null,
    cfg,
  });
  assert.equal(early.kind, "none");
});

test("stop fires at or through the stop price and is off at zero", () => {
  assert.equal(shouldStop({ bid: 0.2, ask: 0.21 }, 25), 0.2);
  assert.equal(shouldStop({ bid: 0.3, ask: 0.31 }, 25), null);
  assert.equal(shouldStop({ bid: 0.01, ask: 0.02 }, 0), null);
});

test("spread uses whole cents and treats a one-sided book as unknown", () => {
  assert.equal(spreadCents({ bid: 0.48, ask: 0.5 }), 2);
  assert.equal(spreadCents({ bid: null, ask: 0.5 }), null);
});

test("paper PnL uses shares times exit, or shares times the live bid", () => {
  close(fillPnl(trade({ exit: 0.6 }), { bid: null, ask: null }, { bid: null, ask: null }, null), 0.2);
  close(
    fillPnl(trade({ mark: 0.5 }), { bid: 0.55, ask: 0.56 }, { bid: 0.4, ask: 0.41 }, "btc-updown-5m-1000"),
    0.1,
  );
  close(
    fillPnl(trade({ mark: 0.5, closed: true }), { bid: 0.55, ask: 0.56 }, { bid: 0.4, ask: 0.41 }, "btc-updown-5m-1000"),
    0,
  );
});

test("paper fill math: usd / ask shares, then marked at the bid", () => {
  const usd = 1;
  const ask = 0.5;
  const shares = usd / ask;
  const fill = trade({ usd, ask, shares, mark: 0.52 });
  assert.equal(shares, 2);
  close(fillPnl(fill, { bid: 0.52, ask: 0.53 }, { bid: 0.4, ask: 0.41 }, fill.slug), 0.04);
});
