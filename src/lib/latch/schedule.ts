export const STRATEGY_CYCLE_MS = 300_000;

export function nextCycleBoundary(nowMs: number, cycleMs = STRATEGY_CYCLE_MS): number {
  if (!Number.isFinite(nowMs) || nowMs <= 0) return 0;
  const next = Math.ceil(nowMs / cycleMs) * cycleMs;
  return next > nowMs ? next : next + cycleMs;
}

export function isoAt(ms: number | null | undefined): string | null {
  return typeof ms === "number" && Number.isFinite(ms) && ms > 0
    ? new Date(ms).toISOString()
    : null;
}
