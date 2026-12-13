import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, Radio } from "lucide-react";
import { shownCents, spreadCents } from "@/lib/latch/strategy";
import { archiveServerHistory, fillPnl, historyCsv, queueArm, settingsLocked, useDesk, type LatencyDiagnostics, type RunMode, type Side, type TradeFill, type WalletMode } from "@/lib/latch/store";
import { forgetKey, getDesk, saveKey } from "@/lib/latch/remote";

type Tab = "desk" | "history";

export function Desk() {
  const desk = useDesk();
  const [now, setNow] = useState(0);
  const [tab, setTab] = useState<Tab>("desk");
  const [keyDraft, setKeyDraft] = useState("");
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    let stop = false;
    let pulling = false;
    const pull = async () => {
      if (pulling) return;
      pulling = true;
      try {
        const snap = await getDesk();
        if (stop || !snap) return;
        const local = useDesk.getState();
        const keep = settingsLocked();
        const keepBook = !snap.market && local.market;
        const history = archiveServerHistory(snap.history);
        useDesk.setState({
          ...snap,
          history,
          ...(keepBook
            ? { market: local.market, up: local.up, down: local.down, feed: "live" as const }
            : {}),
          ...(keep
            ? {
                stake: local.stake,
                yesCents: local.yesCents,
                noCents: local.noCents,
                multiplier: local.multiplier,
                windowSec: local.windowSec,
                maxSpreadCents: local.maxSpreadCents,
                stopCents: local.stopCents,
                liftToMin: local.liftToMin,
                mode: local.mode,
                walletMode: local.walletMode,
                funder: local.funder,
                rememberKey: local.rememberKey,
                armed: local.armed,
              }
            : {}),
          clockOffset: snap.serverNow
            ? snap.serverNow - Date.now()
            : snap.serverMs
              ? snap.serverMs - Date.now()
              : local.clockOffset,
          hydrated: true,
        });
      } catch {
        const local = useDesk.getState();
        if (!stop && !local.market) useDesk.setState({ feed: "down" });
      } finally {
        pulling = false;
      }
    };
    void pull();
    const tick = window.setInterval(() => void pull(), 1000);
    const clock = window.setInterval(() => setNow(Date.now()), 200);
    return () => {
      stop = true;
      window.clearInterval(tick);
      window.clearInterval(clock);
    };
  }, []);

  const endMs = desk.market?.endMs ?? 0;
  const synced = now ? now + desk.clockOffset : 0;
  const remain = endMs && synced ? Math.max(0, endMs - synced) : 0;
  const windowMs = desk.windowSec * 1000;
  const inWindow = Boolean(endMs && synced && remain > 0 && remain <= windowMs);
  const armsIn = endMs && synced && remain > windowMs ? remain - windowMs : 0;

  const upCents = shownCents(desk.up.ask);
  const downCents = shownCents(desk.down.ask);
  const upFirst = upCents === desk.yesCents;
  const downFirst = downCents === desk.yesCents;
  const opposite: Side | null = desk.firstSide === "yes" ? "no" : desk.firstSide === "no" ? "yes" : null;
  const upSecond = desk.clip1 === "filled" && opposite === "yes" && upCents != null && upCents >= desk.noCents;
  const downSecond = desk.clip1 === "filled" && opposite === "no" && downCents != null && downCents >= desk.noCents;

  const openFills = desk.history.filter((trade) => trade.slug === desk.market?.slug);
  const openPnl = openFills.reduce((sum, trade) => {
    const pnl = fillPnl(trade, desk.up, desk.down, desk.market?.slug ?? null);
    return pnl == null ? sum : sum + pnl;
  }, 0);
  const secondUsd = Math.round((desk.firstUsd ?? desk.stake) * desk.multiplier * 100) / 100;

  const feedDiag = desk.diagnostics.feed;
  const feedStale = Boolean(desk.market && !feedDiag.fresh);
  const feedLabel =
    desk.feed === "down"
      ? "Feed down"
      : !desk.market
        ? "Connecting"
        : feedStale
          ? "Feed stale"
          : feedDiag.source === "ws"
            ? "Book live · WS"
            : feedDiag.source === "rest"
              ? "Book live · REST"
              : "Book live";

  const sessionLine = useMemo(() => {
    if (desk.mode === "paper") {
      return "Paper runs on the server; live trading is disabled on this deployment. Closing this tab does not stop it.";
    }
    if (!desk.keySet) return "Live needs the key saved here. Orders still go out after you close the tab.";
    return desk.sessionDetail || "Live is ready on the server.";
  }, [desk.mode, desk.keySet, desk.sessionDetail]);

  async function arm() {
    queueArm(!desk.armed);
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-5 sm:px-6 sm:py-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-widest text-lime">LATCH</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Bitcoin, last two minutes
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            Armed paper keeps trading on the server. This deployment is paper-only: live orders are
            disabled in the backend. Switching tabs, closing this page, or shutting the laptop does
            not stop the loop while the instance is awake.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-line bg-surface p-1">
            <TabButton active={tab === "desk"} onClick={() => setTab("desk")}>
              Desk
            </TabButton>
            <TabButton active={tab === "history"} onClick={() => setTab("history")}>
              History
            </TabButton>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-2">
            <Radio className={!feedStale && desk.feed === "live" ? "size-4 text-lime" : "size-4 text-muted"} />
            <span className="font-mono text-xs">{feedLabel}</span>
          </div>
        </div>
      </header>

      {tab === "history" ? (
        <History history={desk.history} up={desk.up} down={desk.down} liveSlug={desk.market?.slug ?? null} />
      ) : (
        <>
          <section className="mt-6 grid gap-4 lg:grid-cols-5">
            <article className="rounded-2xl border border-line bg-surface p-4 sm:p-5 lg:col-span-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted">Current window</p>
                  <h2 className="mt-1 text-base font-medium leading-snug">
                    {desk.market?.title ?? "Finding the live 5-minute Bitcoin market…"}
                  </h2>
                </div>
                <p className="font-mono text-3xl font-medium tabular-nums tracking-tight sm:text-4xl">
                  {endMs ? formatRemain(remain) : "——"}
                </p>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-raised">
                <div
                  className={inWindow && !feedStale ? "h-full bg-lime" : "h-full bg-muted"}
                  style={{ width: progressWidth(desk.market?.startMs ?? 0, endMs, synced) }}
                />
              </div>
              <p className="mt-2 font-mono text-xs text-muted">
                {feedStale
                  ? "Feed down — waiting for the next Polymarket quote."
                  : inWindow
                    ? "Trade window is open."
                    : armsIn
                      ? `Arms in ${formatRemain(armsIn)}.`
                      : desk.market
                        ? "Rolling into the next window."
                        : "Syncing the clock with Polymarket."}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <PriceTile
                  kicker="Up · YES"
                  quote={desk.up}
                  hot={(upFirst || upSecond) && inWindow && !feedStale}
                  tone="up"
                  note={sideNote("yes", upFirst, upSecond, desk.yesCents, desk.noCents, opposite)}
                  spread={spreadCents(desk.up)}
                  spreadMax={desk.maxSpreadCents}
                />
                <PriceTile
                  kicker="Down · NO"
                  quote={desk.down}
                  hot={(downFirst || downSecond) && inWindow && !feedStale}
                  tone="down"
                  note={sideNote("no", downFirst, downSecond, desk.yesCents, desk.noCents, opposite)}
                  spread={spreadCents(desk.down)}
                  spreadMax={desk.maxSpreadCents}
                />
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs text-muted sm:grid-cols-4">
                <div>
                  <dt>Trade 1</dt>
                  <dd className="mt-1 text-sm text-fg">{clipLabel(desk.clip1, desk.firstSide, desk.firstUsd)}</dd>
                </div>
                <div>
                  <dt>Trade 2</dt>
                  <dd className="mt-1 text-sm text-fg">{clipLabel(desk.clip2, desk.secondSide, desk.secondUsd)}</dd>
                </div>
                <div>
                  <dt>Spent</dt>
                  <dd className="mt-1 text-sm text-fg">
                    {openFills.length ? `$${openFills.reduce((s, t) => s + t.usd, 0).toFixed(2)}` : "—"}
                  </dd>
                </div>
                <div>
                  <dt>Current PnL</dt>
                  <dd className={`mt-1 text-sm ${pnlClass(openFills.length ? openPnl : null)}`}>
                    {openFills.length ? formatPnl(openPnl) : "—"}
                  </dd>
                </div>
              </dl>

              {openFills.length > 0 ? (
                <ul className="mt-4 divide-y divide-line rounded-xl border border-line">
                  {[1, 2].map((clip) => {
                    const trade = openFills.find((row) => row.clip === clip);
                    return (
                      <li key={clip} className="flex items-baseline justify-between gap-3 px-3 py-2 text-sm">
                        <span className="text-muted">Trade {clip}</span>
                        {trade ? (
                          <span className="text-right font-mono text-fg">
                            {sideName(trade.side)} ${trade.usd.toFixed(2)} @ {Math.round(trade.ask * 100)}¢
                            <span className={`ml-2 ${pnlClass(fillPnl(trade, desk.up, desk.down, desk.market?.slug ?? null))}`}>
                              {formatPnl(fillPnl(trade, desk.up, desk.down, desk.market?.slug ?? null))}
                            </span>
                          </span>
                        ) : (
                          <span className="font-mono text-muted">Not taken</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </article>

            <article className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 sm:p-5 lg:col-span-2">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Amount, USD" hint="Trade 1, even $1">
                  <input
                    className="h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono"
                    inputMode="decimal"
                    min={0.01}
                    step={0.01}
                    type="number"
                    value={desk.stake}
                    onChange={(e) => desk.setSettings({ stake: clamp(Number(e.target.value), 0.01, 5000) })}
                  />
                </Field>
                <Field label="1st price, ¢" hint="Either side">
                  <input
                    className="h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono"
                    inputMode="numeric"
                    max={99}
                    min={1}
                    step={1}
                    type="number"
                    value={desk.yesCents}
                    onChange={(e) => desk.setSettings({ yesCents: clamp(Math.round(Number(e.target.value)), 1, 99) })}
                  />
                </Field>
                <Field label="2nd trigger, ¢" hint="Opposite, best ask">
                  <input
                    className="h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono"
                    inputMode="numeric"
                    max={99}
                    min={1}
                    step={1}
                    type="number"
                    value={desk.noCents}
                    onChange={(e) => desk.setSettings({ noCents: clamp(Math.round(Number(e.target.value)), 1, 99) })}
                  />
                </Field>
                <Field label="Multiplier" hint="Times trade 1">
                  <input
                    className="h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono"
                    inputMode="decimal"
                    max={20}
                    min={0.1}
                    step={0.1}
                    type="number"
                    value={desk.multiplier}
                    onChange={(e) => desk.setSettings({ multiplier: clamp(Number(e.target.value), 0.1, 20) })}
                  />
                </Field>
                <Field label="Max spread, ¢" hint="Trade 1 skips if wider">
                  <input
                    className="h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono"
                    inputMode="numeric"
                    max={20}
                    min={0}
                    step={1}
                    type="number"
                    value={desk.maxSpreadCents}
                    onChange={(e) =>
                      desk.setSettings({ maxSpreadCents: clamp(Math.round(Number(e.target.value)), 0, 20) })
                    }
                  />
                </Field>
                <Field label="Stop, ¢" hint="Trade 1, 0 is off">
                  <input
                    className="h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono"
                    inputMode="numeric"
                    max={99}
                    min={0}
                    step={1}
                    type="number"
                    value={desk.stopCents}
                    onChange={(e) => desk.setSettings({ stopCents: clamp(Math.round(Number(e.target.value)), 0, 99) })}
                  />
                </Field>
              </div>

              <Field label="Only during the last" hint="Seconds">
                <input
                  className="h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono"
                  inputMode="numeric"
                  max={300}
                  min={5}
                  step={1}
                  type="number"
                  value={desk.windowSec}
                  onChange={(e) => desk.setSettings({ windowSec: clamp(Math.round(Number(e.target.value)), 5, 300) })}
                />
              </Field>

              <p className="rounded-xl bg-raised px-3 py-3 text-sm leading-relaxed text-muted">
                Trade 1 spends <span className="font-mono text-fg">${desk.stake.toFixed(2)}</span> on
                Up or Down, whichever ask prints {desk.yesCents}¢. Trade 2 then spends{" "}
                <span className="font-mono text-fg">${secondUsd.toFixed(2)}</span> on the other side
                at the best available ask once its ask reaches {desk.noCents}¢. Trade 1 is skipped
                when its spread is wider than {desk.maxSpreadCents}¢; Trade 2 ignores the spread.
                Trade 1 sells if its price reaches{" "}
                {desk.stopCents > 0 ? `${desk.stopCents}¢` : "the stop"}
                {desk.stopCents > 0 ? ", or any price through it." : " (set 0 to leave it off)."}
              </p>

              <div className="grid grid-cols-2 gap-2">
                <ModeButton active={desk.mode === "paper"} onClick={() => setMode("paper")}>
                  Paper
                </ModeButton>
                <ModeButton active={false} disabled onClick={() => {}}>
                  Live off
                </ModeButton>
              </div>
              <p className="text-xs leading-relaxed text-muted">
                Live trading is disabled by the server on this deployment. Paper mode cannot be
                switched off.
              </p>

              {desk.mode === "live" ? (
                <div className="flex flex-col gap-3 rounded-xl border border-line p-3">
                  <label className="text-xs uppercase tracking-widest text-muted">
                    Wallet that holds pUSD
                    <select
                      className="mt-2 h-11 w-full rounded-xl border border-line bg-bg px-3 text-sm text-fg"
                      value={desk.walletMode}
                      onChange={(e) => desk.setSettings({ walletMode: e.target.value as WalletMode })}
                    >
                      <option value="proxy">Polymarket proxy or safe</option>
                      <option value="eoa">This key’s own address</option>
                      <option value="deposit">Deposit wallet</option>
                    </select>
                  </label>
                  {desk.walletMode === "proxy" ? (
                    <input
                      autoComplete="off"
                      className="h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono text-sm"
                      placeholder="0x funder address"
                      spellCheck={false}
                      value={desk.funder}
                      onChange={(e) => desk.setSettings({ funder: e.target.value.trim() })}
                    />
                  ) : null}
                  <label className="text-xs uppercase tracking-widest text-muted">
                    Private key
                    <input
                      autoComplete="off"
                      className="mt-2 h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono text-sm"
                      placeholder={desk.keySet ? "Key saved on the server" : "0x…"}
                      spellCheck={false}
                      type={showKey ? "text" : "password"}
                      value={keyDraft}
                      onChange={(e) => setKeyDraft(e.target.value)}
                      onBlur={() => {
                        if (!keyDraft.trim()) return;
                        void saveKey({ data: { secret: keyDraft.trim() } });
                      }}
                    />
                  </label>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <button type="button" className="text-muted underline" onClick={() => setShowKey((v) => !v)}>
                      {showKey ? "Hide key" : "Show key"}
                    </button>
                    <label className="flex items-center gap-2">
                      <input
                        checked={desk.rememberKey}
                        className="size-4 accent-lime"
                        type="checkbox"
                        onChange={(e) => desk.setSettings({ rememberKey: e.target.checked })}
                      />
                      Remember on this device
                    </label>
                  </div>
                  {desk.keySet ? (
                    <button
                      type="button"
                      className="text-left text-sm text-hot"
                      onClick={() => {
                        setKeyDraft("");
                        void forgetKey();
                      }}
                    >
                      Forget key
                    </button>
                  ) : null}
                  <p className="text-xs leading-relaxed text-muted">
                    The key is saved on this server so live orders still go out after you close the tab.
                    It is not shown again.
                  </p>
                </div>
              ) : null}

              <p className="text-sm leading-relaxed text-muted">{sessionLine}</p>

              <button
                type="button"
                className={
                  desk.armed
                    ? "h-12 rounded-xl bg-hot font-semibold text-ink"
                    : "h-12 rounded-xl bg-lime font-semibold text-ink"
                }
                onClick={() => void arm()}
              >
                {desk.armed ? "Disarm" : desk.mode === "live" ? "Arm live" : "Arm paper"}
              </button>
            </article>
          </section>

          <LatencyPanel diag={desk.diagnostics} />

          <section className="mt-4 rounded-2xl border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <h2 className="text-sm font-medium">Execution tape</h2>
              <p className="font-mono text-xs text-muted">Trigger to fill, milliseconds</p>
            </div>
            {desk.tape.length === 0 ? (
              <p className="px-4 py-8 text-sm leading-relaxed text-muted">
                Nothing fired yet. Arm the desk, then wait for the last {desk.windowSec} seconds.
                Trade 1 buys the side whose ask is {desk.yesCents}¢. Trade 2 buys the opposite side
                at the best available ask once its ask reaches {desk.noCents}¢.
              </p>
            ) : (
              <ol className="divide-y divide-line">
                {desk.tape.map((row) => (
                  <li key={row.id} className="grid gap-1 px-4 py-3 sm:grid-cols-[8.5rem_1fr_auto] sm:items-baseline">
                    <time className="font-mono text-xs text-muted">{formatClock(row.at)}</time>
                    <div className="min-w-0">
                      <p className={toneClass(row.tone)}>{row.title}</p>
                      <p className="break-words text-sm leading-relaxed text-muted">{row.detail}</p>
                    </div>
                    <p className="font-mono text-xs text-fg">{row.ms != null ? `${row.ms} ms` : ""}</p>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </>
      )}
    </main>
  );
}

function LatencyPanel({ diag }: { diag: LatencyDiagnostics }) {
  const feed = diag.feed;
  const last = diag.last;
  const source =
    feed.source === "ws" ? "WebSocket" : feed.source === "rest" ? "REST fallback" : "No feed";
  return (
    <section className="mt-4 rounded-2xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <div>
          <h2 className="text-sm font-medium">Feed & latency</h2>
          <p className="mt-0.5 text-xs text-muted">
            Order-book path and simulated paper timing, measured on the server.
          </p>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <span className={`size-1.5 rounded-full ${feed.fresh ? "bg-lime" : "bg-hot"}`} />
          <span>{feed.fresh ? "Fresh" : "Stale"}</span>
          <span>·</span>
          <span>{source}</span>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-px border-b border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
        <Diag label="Feed state" value={`${feed.state} · ${feed.reconnects} reconnects`} />
        <Diag label="Last message" value={formatAge(feed.lastMessageAgeMs)} />
        <Diag
          label="Books"
          value={`YES ${feed.bookReady.yes ? "ready" : "waiting"} · NO ${feed.bookReady.no ? "ready" : "waiting"}`}
        />
        <Diag
          label="Clock offset"
          value={`${formatSignedMs(feed.clockOffsetMs)} · ${feed.clockSource}`}
        />
        <Diag label="Trigger → fill p50" value={formatMs(diag.p50TriggerToFillMs)} />
        <Diag label="Trigger → fill p95" value={formatMs(diag.p95TriggerToFillMs)} />
      </dl>

      {last ? (
        <div className="border-b border-line px-4 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm">
              Last fill
              <span className="ml-2 font-mono text-xs text-muted">
                {last.mode} · trade {last.clip} · {sideName(last.side)} · {last.status}
              </span>
            </p>
            <p className="font-mono text-xs text-muted">
              {last.simulated ? "Simulated paper fill" : "Live order"}
            </p>
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-6">
            <Diag label="Trigger → fill" value={formatMs(last.trigger_to_fill_ms)} />
            <Diag label="Feed delay" value={formatSignedMs(last.feed_delay_ms)} />
            <Diag label="Trigger processing" value={formatMs(last.trigger_processing_ms)} />
            <Diag label="Order preparation" value={formatMs(last.order_preparation_ms)} />
            <Diag label="Submit → ack" value={formatMs(last.submit_to_ack_ms)} />
            <Diag label="Source" value={last.source === "ws" ? "WebSocket" : "REST"} />
          </dl>
        </div>
      ) : (
        <p className="border-b border-line px-4 py-5 text-sm leading-relaxed text-muted">
          No latency sample yet. Arm the desk; the next paper fill records the full trigger-to-fill
          path here.
        </p>
      )}

      {diag.recent.length > 0 ? (
        <ol className="divide-y divide-line">
          {diag.recent.slice(0, 4).map((trace) => (
            <li
              key={trace.id}
              className="grid grid-cols-[5.5rem_1fr_auto] items-baseline gap-2 px-4 py-2 font-mono text-xs"
            >
              <time className="text-muted">{formatClock(trace.at)}</time>
              <span className="min-w-0 truncate text-muted">
                Trade {trace.clip} · {sideName(trace.side)} · {trace.source.toUpperCase()} ·{" "}
                {trace.simulated ? "paper" : "live"}
              </span>
              <span className="text-fg">
                {trace.status} · {formatMs(trace.trigger_to_fill_ms)}
              </span>
            </li>
          ))}
        </ol>
      ) : null}
      {feed.lastError ? (
        <p className="border-t border-line px-4 py-2 font-mono text-xs text-hot">{feed.lastError}</p>
      ) : null}
    </section>
  );
}

function Diag({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface px-4 py-3">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 font-mono text-sm text-fg">{value}</dd>
    </div>
  );
}

function History({
  history,
  up,
  down,
  liveSlug,
}: {
  history: TradeFill[];
  up: { bid: number | null; ask: number | null };
  down: { bid: number | null; ask: number | null };
  liveSlug: string | null;
}) {
  const [visibleGroups, setVisibleGroups] = useState(12);
  const groups = useMemo(() => {
    const order: string[] = [];
    const bySlug = new Map<string, TradeFill[]>();
    for (const trade of history) {
      const rows = bySlug.get(trade.slug);
      if (rows) rows.push(trade);
      else {
        order.push(trade.slug);
        bySlug.set(trade.slug, [trade]);
      }
    }
    return order.map((slug) => ({ slug, rows: bySlug.get(slug) ?? [] }));
  }, [history]);
  const shown = groups.slice(0, visibleGroups);

  function exportCsv() {
    if (history.length === 0) return;
    const blob = new Blob([`\uFEFF${historyCsv(history)}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `latch-trades-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
  }

  return (
    <section className="mt-6 flex flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3">
        <div>
          <h2 className="text-base font-medium">Trade history</h2>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {history.length} trades. The server keeps the latest 80; this browser archives longer.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={history.length === 0}
          className="rounded-full border border-line bg-raised px-3 py-1.5 font-mono text-xs text-fg transition hover:border-lime hover:text-lime disabled:cursor-not-allowed disabled:opacity-40"
        >
          Export CSV
        </button>
      </div>
      {groups.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface px-4 py-10 text-sm leading-relaxed text-muted">
          No trades yet. After you arm, each window keeps both clips here with the amount and PnL.
        </div>
      ) : null}
      {shown.map((group) => {
        const first = group.rows.find((row) => row.clip === 1) ?? null;
        const second = group.rows.find((row) => row.clip === 2) ?? null;
        const sample = first ?? second;
        const total = [first, second].reduce((sum, trade) => {
          if (!trade) return sum;
          const pnl = fillPnl(trade, up, down, liveSlug);
          return pnl == null ? sum : sum + pnl;
        }, 0);
        const priced = [first, second].some((trade) => trade && fillPnl(trade, up, down, liveSlug) != null);
        return (
          <article key={group.slug} className="rounded-2xl border border-line bg-surface p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-medium">{sample?.title ?? group.slug}</h2>
              <p className={`font-mono text-sm ${pnlClass(priced ? total : null)}`}>
                {priced ? formatPnl(total) : "—"}
              </p>
            </div>
            <p className="mt-1 font-mono text-xs text-muted">
              {sample ? formatClock(sample.at) : ""}
              {sample && !sample.closed ? " · open" : ""}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <HistoryTrade clip={1} trade={first} up={up} down={down} liveSlug={liveSlug} />
              <HistoryTrade clip={2} trade={second} up={up} down={down} liveSlug={liveSlug} />
            </div>
          </article>
        );
      })}
      {groups.length > visibleGroups ? (
        <div className="flex flex-wrap justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setVisibleGroups((count) => count + 12)}
            className="rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs text-fg transition hover:border-lime hover:text-lime"
          >
            Show 12 older
          </button>
          <button
            type="button"
            onClick={() => setVisibleGroups(groups.length)}
            className="rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs text-muted transition hover:border-lime hover:text-lime"
          >
            Show all
          </button>
        </div>
      ) : null}
    </section>
  );
}

function HistoryTrade({
  clip,
  trade,
  up,
  down,
  liveSlug,
}: {
  clip: 1 | 2;
  trade: TradeFill | null;
  up: { bid: number | null; ask: number | null };
  down: { bid: number | null; ask: number | null };
  liveSlug: string | null;
}) {
  const pnl = trade ? fillPnl(trade, up, down, liveSlug) : null;
  return (
    <div className="rounded-xl border border-line bg-bg px-3 py-3">
      <p className="text-xs uppercase tracking-widest text-muted">Trade {clip}</p>
      {trade ? (
        <>
          <p className="mt-2 font-mono text-sm text-fg">
            {sideName(trade.side)} · ${trade.usd.toFixed(2)}
          </p>
          <p className="mt-1 font-mono text-xs text-muted">
            Ask {Math.round(trade.ask * 100)}¢ · {trade.shares.toFixed(2)} shares · {trade.mode}
            {trade.exit != null ? ` · stopped ${Math.round(trade.exit * 100)}¢` : ""}
          </p>
          <p className={`mt-2 font-mono text-sm ${pnlClass(pnl)}`}>{formatPnl(pnl)}</p>
        </>
      ) : (
        <p className="mt-2 font-mono text-sm text-muted">Not taken</p>
      )}
    </div>
  );
}

function sideNote(
  side: Side,
  first: boolean,
  second: boolean,
  firstCents: number,
  secondCents: number,
  opposite: Side | null,
) {
  if (first) return `Ask is the 1st price, ${firstCents}¢`;
  if (second) return `Opposite ask reached ${secondCents}¢ · best price`;
  if (opposite === side) return `2nd buy when the ask hits ${secondCents}¢`;
  return `1st buy if the ask is ${firstCents}¢`;
}

function sideName(side: Side) {
  return side === "yes" ? "Up / YES" : "Down / NO";
}

function clipLabel(leg: "idle" | "working" | "filled" | "blocked", side: Side | null, usd: number | null) {
  if (leg === "working") return "Sending";
  if (leg === "blocked") return "Held";
  if (leg === "filled" && side && usd != null) return `${side === "yes" ? "Up" : "Down"} $${usd.toFixed(2)}`;
  if (leg === "filled") return "Filled";
  return "Waiting";
}

function formatPnl(pnl: number | null) {
  if (pnl == null || !Number.isFinite(pnl)) return "—";
  const sign = pnl > 0.004 ? "+" : pnl < -0.004 ? "−" : "";
  return `${sign}$${Math.abs(pnl).toFixed(2)}`;
}

function pnlClass(pnl: number | null) {
  if (pnl == null) return "text-fg";
  if (pnl > 0.004) return "text-lime";
  if (pnl < -0.004) return "text-hot";
  return "text-fg";
}

function setMode(mode: RunMode) {
  useDesk.getState().setSettings({ mode });
}

function PriceTile({
  kicker,
  quote,
  hot,
  tone,
  note,
  spread,
  spreadMax,
}: {
  kicker: string;
  quote: { bid: number | null; ask: number | null };
  hot: boolean;
  tone: "up" | "down";
  note: string;
  spread: number | null;
  spreadMax: number;
}) {
  const Icon = tone === "up" ? ArrowUpRight : ArrowDownRight;
  const wide = spread != null && spread > spreadMax;
  return (
    <div className={hot ? "rounded-xl border border-lime bg-raised p-4" : "rounded-xl border border-line bg-bg p-4"}>
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-widest text-muted">{kicker}</p>
        <Icon className={tone === "up" ? "size-4 text-lime" : "size-4 text-hot"} />
      </div>
      <p className="mt-3 font-mono text-4xl font-medium tabular-nums tracking-tight">
        {quote.ask == null ? "—" : `${Math.round(quote.ask * 100)}¢`}
      </p>
      <p className={wide ? "mt-1 font-mono text-sm text-hot" : "mt-1 font-mono text-sm text-fg"}>
        {spread == null ? "Spread —" : `Spread ${spread}¢`}
      </p>
      <p className="mt-1 font-mono text-xs text-muted">
        Bid {quote.bid == null ? "—" : `${Math.round(quote.bid * 100)}¢`} · {note}
      </p>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint: string; children: ReactNode }) {
  return (
    <label className="block text-xs uppercase tracking-widest text-muted">
      <span className="flex items-baseline justify-between gap-2">
        {label}
        <span className="font-sans normal-case tracking-normal">{hint}</span>
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function ModeButton({
  active,
  disabled = false,
  children,
  onClick,
}: {
  active: boolean;
  disabled?: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={
        disabled
          ? "h-11 cursor-not-allowed rounded-xl border border-line bg-bg font-medium text-muted opacity-60"
          : active
            ? "h-11 rounded-xl bg-fg font-medium text-bg"
            : "h-11 rounded-xl border border-line bg-bg font-medium text-fg"
      }
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function TabButton({ active, children, onClick }: { active: boolean; children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      className={
        active
          ? "h-9 rounded-full bg-fg px-4 text-sm font-medium text-bg"
          : "h-9 rounded-full px-4 text-sm font-medium text-muted"
      }
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function clamp(n: number, min: number, max: number) {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function formatRemain(ms: number) {
  const total = Math.ceil(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatClock(at: number) {
  return new Date(at).toLocaleTimeString([], { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function formatMs(value: number | null) {
  if (value == null) return "—";
  return `${Math.round(value * 10) / 10} ms`;
}

function formatSignedMs(value: number | null) {
  if (value == null) return "—";
  if (Math.abs(value) < 0.05) return "0 ms";
  return `${value > 0 ? "+" : "-"}${formatMs(Math.abs(value))}`;
}

function formatAge(value: number | null) {
  if (value == null) return "—";
  if (value < 1000) return `${Math.max(0, Math.round(value))} ms`;
  return `${(value / 1000).toFixed(value < 10_000 ? 1 : 0)} s`;
}

function progressWidth(startMs: number, endMs: number, now: number) {
  if (!startMs || !endMs || !now || endMs <= startMs) return "0%";
  const p = Math.min(1, Math.max(0, (now - startMs) / (endMs - startMs)));
  return `${Math.round(p * 100)}%`;
}

function toneClass(tone: "up" | "down" | "warn" | "muted" | "hot") {
  if (tone === "up") return "text-sm font-medium text-lime";
  if (tone === "down" || tone === "hot") return "text-sm font-medium text-hot";
  if (tone === "warn") return "text-sm font-medium text-fg";
  return "text-sm font-medium text-muted";
}
