import type { TradeFill } from "@/lib/latch/store";

export const HISTORY_SERVER_LIMIT = 80;
export const HISTORY_ARCHIVE_LIMIT = 500;

function tradeKey(trade: TradeFill): string {
  return trade.id || `${trade.slug}:${trade.clip}:${trade.at}`;
}

export function mergeTradeHistory(
  server: TradeFill[],
  archived: TradeFill[],
  now: number,
  limit = HISTORY_ARCHIVE_LIMIT,
): TradeFill[] {
  const byKey = new Map<string, TradeFill>();
  for (const trade of archived) byKey.set(tradeKey(trade), trade);
  for (const trade of server) byKey.set(tradeKey(trade), trade);
  return [...byKey.values()]
    .map((trade) =>
      !trade.closed && trade.endMs > 0 && trade.endMs <= now ? { ...trade, closed: true } : trade,
    )
    .sort((a, b) => b.at - a.at)
    .slice(0, limit);
}

function csvCell(value: string | number | null | undefined): string {
  if (value == null) return "";
  const text = String(value);
  if (!/[",\r\n]/.test(text)) return text;
  return `"${text.replace(/"/g, '""')}"`;
}

function markPnl(trade: TradeFill): number | null {
  const mark = trade.exit ?? trade.mark;
  if (mark == null || !(trade.shares > 0)) return null;
  return trade.shares * mark - trade.usd;
}

export function tradeHistoryCsv(history: TradeFill[]): string {
  const header = [
    "id",
    "at",
    "at_iso",
    "slug",
    "title",
    "clip",
    "side",
    "mode",
    "usd",
    "ask",
    "shares",
    "mark",
    "exit",
    "closed",
    "pnl",
  ];
  const lines = history.map((trade) => {
    const pnl = markPnl(trade);
    return [
      trade.id,
      trade.at,
      Number.isFinite(trade.at) ? new Date(trade.at).toISOString() : "",
      trade.slug,
      trade.title,
      trade.clip,
      trade.side,
      trade.mode,
      trade.usd.toFixed(2),
      trade.ask.toFixed(4),
      trade.shares.toFixed(4),
      trade.mark == null ? "" : trade.mark.toFixed(4),
      trade.exit == null ? "" : trade.exit.toFixed(4),
      trade.closed ? "yes" : "no",
      pnl == null ? "" : pnl.toFixed(4),
    ]
      .map(csvCell)
      .join(",");
  });
  return [header.join(","), ...lines].join("\r\n");
}
