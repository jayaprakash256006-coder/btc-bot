export type LegPhase = "idle" | "inflight" | "done" | "blocked";

export type Side = "yes" | "no";

export type BookSide = {
  bid: number | null;
  ask: number | null;
};

export type StrategyConfig = {
  stake: number;
  firstCents: number;
  secondCents: number;
  multiplier: number;
  windowMs: number;
  maxSpreadCents: number;
};

export type BuyDecision = {
  kind: "buy";
  clip: 1 | 2;
  side: Side;
  maxPrice: number;
  usd: number;
  ask: number;
};

export type SkipDecision = {
  kind: "skip";
  clip: 1 | 2;
  side: Side;
  reason: string;
};

export type Decision = { kind: "none" } | BuyDecision | SkipDecision;

const CAP = 0.99;
export const FIRST_TRADE_LOCKOUT_MS = 15_000;

export function centsToPrice(cents: number): number {
  return Math.round(cents) / 100;
}

export function inTradeWindow(now: number, endMs: number, windowMs: number): boolean {
  return now >= endMs - windowMs && now < endMs;
}

export function roundUsd(amount: number): number {
  return Math.round(Math.max(0, amount) * 100) / 100;
}

/** Whole cents, matching the price shown on the desk. */
export function shownCents(ask: number | null): number | null {
  if (ask == null || !(ask > 0) || ask >= 1) return null;
  return Math.round(ask * 100);
}

export function opposite(side: Side): Side {
  return side === "yes" ? "no" : "yes";
}

export function spreadCents(book: BookSide): number | null {
  if (book.bid == null || book.ask == null) return null;
  const cents = Math.round((book.ask - book.bid) * 100);
  return cents < 0 ? 0 : cents;
}

/** Sell price when the bought side has reached the stop, or gapped through it. */
export function shouldStop(book: BookSide, stopCents: number): number | null {
  if (!(stopCents > 0)) return null;
  const bidC = shownCents(book.bid);
  const askC = shownCents(book.ask);
  const hit = (bidC != null && bidC <= stopCents) || (askC != null && askC <= stopCents);
  if (!hit) return null;
  return book.bid ?? book.ask;
}

function spreadAllows(book: BookSide, maxSpreadCents: number, clip: 1 | 2, side: Side): Decision | null {
  const spread = spreadCents(book);
  if (spread == null) {
    return { kind: "skip", clip, side, reason: "No two-sided book, so the spread is unknown." };
  }
  if (spread > maxSpreadCents) {
    return {
      kind: "skip",
      clip,
      side,
      reason: `Spread is ${spread}¢, wider than ${maxSpreadCents}¢.`,
    };
  }
  return null;
}

/**
 * Trade 1 watches Up and Down. The side whose ask prints the configured cent
 * is bought for the amount you set, but only when that side's spread is within
 * the max. Trade 2 watches only the other side, and buys when its ask is at
 * the trigger or higher, with the same spread rule.
 */
export function decide(input: {
  now: number;
  endMs: number;
  yes: BookSide;
  no: BookSide;
  clip1: LegPhase;
  clip2: LegPhase;
  firstSide: Side | null;
  firstSpent: number | null;
  cfg: StrategyConfig;
}): Decision {
  const { cfg } = input;
  if (!inTradeWindow(input.now, input.endMs, cfg.windowMs)) return { kind: "none" };

  if (input.clip1 === "idle") {
    const yesAsk = shownCents(input.yes.ask) === Math.round(cfg.firstCents) ? input.yes.ask : null;
    const noAsk = shownCents(input.no.ask) === Math.round(cfg.firstCents) ? input.no.ask : null;
    const side: Side | null = yesAsk != null ? "yes" : noAsk != null ? "no" : null;
    if (side && input.now >= input.endMs - FIRST_TRADE_LOCKOUT_MS) {
      return {
        kind: "skip",
        clip: 1,
        side,
        reason: "Trade 1 is locked out during the final 15 seconds.",
      };
    }
    if (side) {
      const ask = (side === "yes" ? yesAsk : noAsk) as number;
      const blocked = spreadAllows(side === "yes" ? input.yes : input.no, cfg.maxSpreadCents, 1, side);
      if (blocked) return blocked;
      const usd = roundUsd(cfg.stake);
      if (!(usd > 0)) return { kind: "skip", clip: 1, side, reason: "Amount is zero." };
      return {
        kind: "buy",
        clip: 1,
        side,
        maxPrice: Math.min(CAP, centsToPrice(cfg.firstCents)),
        usd,
        ask,
      };
    }
  }

  if (input.clip1 === "done" && input.clip2 === "idle" && input.firstSide) {
    const side = opposite(input.firstSide);
    const ask = side === "yes" ? input.yes.ask : input.no.ask;
    const cents = shownCents(ask);
    if (ask != null && cents != null && cents >= Math.round(cfg.secondCents)) {
      const blocked = spreadAllows(side === "yes" ? input.yes : input.no, cfg.maxSpreadCents, 2, side);
      if (blocked) return blocked;
      const base = input.firstSpent != null && input.firstSpent > 0 ? input.firstSpent : cfg.stake;
      const usd = roundUsd(base * cfg.multiplier);
      if (!(usd > 0)) return { kind: "skip", clip: 2, side, reason: "Amount is zero." };
      return {
        kind: "buy",
        clip: 2,
        side,
        maxPrice: CAP,
        usd,
        ask,
      };
    }
  }

  return { kind: "none" };
}
