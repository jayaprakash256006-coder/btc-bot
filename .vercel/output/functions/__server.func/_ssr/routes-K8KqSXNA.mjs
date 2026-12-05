import { i as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, q as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as create } from "../_libs/zustand.mjs";
import { i as ArrowDownRight, n as Radio, r as ArrowUpRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-K8KqSXNA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var CAP = .99;
function centsToPrice(cents) {
	return Math.round(cents) / 100;
}
function inTradeWindow(now, endMs, windowMs) {
	return now >= endMs - windowMs && now < endMs;
}
function roundUsd(amount) {
	return Math.round(Math.max(0, amount) * 100) / 100;
}
/** Whole cents, matching the price shown on the desk. */
function shownCents(ask) {
	if (ask == null || !(ask > 0) || ask >= 1) return null;
	return Math.round(ask * 100);
}
function opposite(side) {
	return side === "yes" ? "no" : "yes";
}
/**
* Trade 1 watches Up and Down. The side whose ask prints the configured cent
* is bought for the amount you set — $1 is $1, nothing is added for share minimums.
* Trade 2 watches only the other side, and buys when its ask is at that trigger
* or any price above it. Size is the first fill times the multiplier.
*/
function decide(input) {
	const { cfg } = input;
	if (!inTradeWindow(input.now, input.endMs, cfg.windowMs)) return { kind: "none" };
	if (input.clip1 === "idle") {
		const yesAsk = shownCents(input.yes.ask) === Math.round(cfg.firstCents) ? input.yes.ask : null;
		const noAsk = shownCents(input.no.ask) === Math.round(cfg.firstCents) ? input.no.ask : null;
		const side = yesAsk != null ? "yes" : noAsk != null ? "no" : null;
		if (side) {
			const ask = side === "yes" ? yesAsk : noAsk;
			const usd = roundUsd(cfg.stake);
			if (!(usd > 0)) return {
				kind: "skip",
				clip: 1,
				side,
				reason: "Amount is zero."
			};
			return {
				kind: "buy",
				clip: 1,
				side,
				maxPrice: Math.min(CAP, centsToPrice(cfg.firstCents)),
				usd,
				ask
			};
		}
	}
	if (input.clip1 === "done" && input.clip2 === "idle" && input.firstSide) {
		const side = opposite(input.firstSide);
		const ask = side === "yes" ? input.yes.ask : input.no.ask;
		const cents = shownCents(ask);
		if (ask != null && cents != null && cents >= Math.round(cfg.secondCents)) {
			const usd = roundUsd((input.firstSpent != null && input.firstSpent > 0 ? input.firstSpent : cfg.stake) * cfg.multiplier);
			if (!(usd > 0)) return {
				kind: "skip",
				clip: 2,
				side,
				reason: "Amount is zero."
			};
			return {
				kind: "buy",
				clip: 2,
				side,
				maxPrice: CAP,
				usd,
				ask
			};
		}
	}
	return { kind: "none" };
}
var SETTINGS_KEY = "latch-settings-v1";
var HISTORY_KEY = "latch-history-v1";
var defaultSettings = {
	stake: 1,
	yesCents: 99,
	noCents: 45,
	multiplier: 1,
	windowSec: 120,
	liftToMin: false,
	mode: "paper",
	walletMode: "proxy",
	funder: "",
	rememberKey: false
};
var useDesk = create((set) => ({
	...defaultSettings,
	hydrated: false,
	armed: false,
	feed: "connecting",
	clockOffset: 0,
	market: null,
	up: {
		bid: null,
		ask: null
	},
	down: {
		bid: null,
		ask: null
	},
	lastTickMs: 0,
	keySet: false,
	session: "idle",
	sessionDetail: "",
	clip1: "idle",
	clip2: "idle",
	firstSide: null,
	secondSide: null,
	firstUsd: null,
	secondUsd: null,
	history: [],
	tape: [],
	setSettings: (patch) => set((s) => {
		persistSettings({
			...s,
			...patch
		});
		return patch;
	}),
	hydrate: (patch) => set({
		...patch,
		hydrated: true
	})
}));
function persistSettings(s) {
	try {
		const payload = {
			stake: s.stake,
			yesCents: s.yesCents,
			noCents: s.noCents,
			multiplier: s.multiplier,
			windowSec: s.windowSec,
			liftToMin: s.liftToMin,
			mode: s.mode,
			walletMode: s.walletMode,
			funder: s.funder,
			rememberKey: s.rememberKey
		};
		localStorage.setItem(SETTINGS_KEY, JSON.stringify(payload));
	} catch {}
}
function readStoredSettings() {
	try {
		const raw = localStorage.getItem(SETTINGS_KEY);
		if (!raw) return null;
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
function readHistory() {
	try {
		const raw = localStorage.getItem(HISTORY_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.slice(0, 80) : [];
	} catch {
		return [];
	}
}
function persistHistory(rows) {
	try {
		localStorage.setItem(HISTORY_KEY, JSON.stringify(rows.slice(0, 80)));
	} catch {}
}
function recordFill(fill) {
	const row = {
		...fill,
		id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
		closed: false
	};
	useDesk.setState((s) => {
		const history = [row, ...s.history].slice(0, 80);
		persistHistory(history);
		return { history };
	});
	return row;
}
function refreshMarks(slug, upBid, downBid, closeSlug) {
	useDesk.setState((s) => {
		let changed = false;
		const history = s.history.map((trade) => {
			if (closeSlug && trade.slug === closeSlug && !trade.closed) {
				changed = true;
				return {
					...trade,
					closed: true
				};
			}
			if (trade.slug !== slug || trade.closed) return trade;
			const mark = trade.side === "yes" ? upBid : downBid;
			if (mark == null) return trade;
			if (trade.mark != null && Math.abs(trade.mark - mark) < .005) return trade;
			changed = true;
			return {
				...trade,
				mark
			};
		});
		if (!changed) return {};
		persistHistory(history);
		return { history };
	});
}
function fillPnl(trade, up, down, liveSlug) {
	const mark = trade.slug === liveSlug && !trade.closed ? (trade.side === "yes" ? up.bid : down.bid) ?? trade.mark : trade.mark;
	if (mark == null || !(trade.shares > 0)) return null;
	return trade.shares * mark - trade.usd;
}
function pushTape(item) {
	const row = {
		id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
		at: item.at ?? Date.now(),
		tone: item.tone,
		title: item.title,
		detail: item.detail,
		ms: item.ms
	};
	useDesk.setState((s) => ({ tape: [row, ...s.tape].slice(0, 40) }));
}
var KEY_SESSION = "latch-key-session";
var KEY_LOCAL = "latch-key-local";
function Desk() {
	const desk = useDesk();
	const [now, setNow] = (0, import_react.useState)(0);
	const [tab, setTab] = (0, import_react.useState)("desk");
	const [keyDraft, setKeyDraft] = (0, import_react.useState)("");
	const [showKey, setShowKey] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let stop = () => {};
		let alive = true;
		import("./engine-Dk3FX1Ot.mjs").then((mod) => {
			if (!alive) return;
			stop = mod.startEngine();
		});
		const tick = window.setInterval(() => setNow(Date.now()), 200);
		return () => {
			alive = false;
			stop();
			window.clearInterval(tick);
		};
	}, []);
	const endMs = desk.market?.endMs ?? 0;
	const synced = now ? now + desk.clockOffset : 0;
	const remain = endMs && synced ? Math.max(0, endMs - synced) : 0;
	const windowMs = desk.windowSec * 1e3;
	const inWindow = Boolean(endMs && synced && remain > 0 && remain <= windowMs);
	const armsIn = endMs && synced && remain > windowMs ? remain - windowMs : 0;
	const upCents = shownCents(desk.up.ask);
	const downCents = shownCents(desk.down.ask);
	const upFirst = upCents === desk.yesCents;
	const downFirst = downCents === desk.yesCents;
	const opposite = desk.firstSide === "yes" ? "no" : desk.firstSide === "no" ? "yes" : null;
	const upSecond = desk.clip1 === "filled" && opposite === "yes" && upCents != null && upCents >= desk.noCents;
	const downSecond = desk.clip1 === "filled" && opposite === "no" && downCents != null && downCents >= desk.noCents;
	const openFills = desk.history.filter((trade) => trade.slug === desk.market?.slug);
	const openPnl = openFills.reduce((sum, trade) => {
		const pnl = fillPnl(trade, desk.up, desk.down, desk.market?.slug ?? null);
		return pnl == null ? sum : sum + pnl;
	}, 0);
	const secondUsd = Math.round((desk.firstUsd ?? desk.stake) * desk.multiplier * 100) / 100;
	const feedLabel = desk.feed === "live" ? "Book live" : desk.feed === "connecting" ? "Connecting" : "Feed down";
	const sessionLine = (0, import_react.useMemo)(() => {
		if (desk.mode === "paper") return "Paper watches the real book and does not send orders.";
		if (!desk.keySet) return "Live needs the key that signs for your Polymarket wallet.";
		return desk.sessionDetail || "Key is loaded. Arm to derive the session before the window.";
	}, [
		desk.mode,
		desk.keySet,
		desk.sessionDetail
	]);
	async function arm() {
		if (desk.armed) {
			useDesk.setState({ armed: false });
			return;
		}
		if (desk.mode === "live") {
			const mod = await import("./engine-Dk3FX1Ot.mjs");
			if (keyDraft.trim()) mod.setSecret(keyDraft.trim());
			if (!await mod.warmSession()) return;
		}
		useDesk.setState({ armed: true });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-screen w-full max-w-6xl px-4 py-5 sm:px-6 sm:py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-wrap items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-widest text-lime",
					children: "LATCH"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 text-2xl font-semibold tracking-tight sm:text-3xl",
					children: "Bitcoin, last two minutes"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-xl text-sm leading-relaxed text-muted",
					children: "The first clip buys whichever side prints your price. The second clip buys only the other side, once that ask is at your trigger or higher."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex rounded-full border border-line bg-surface p-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
						active: tab === "desk",
						onClick: () => setTab("desk"),
						children: "Desk"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
						active: tab === "history",
						onClick: () => setTab("history"),
						children: "History"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: desk.feed === "live" ? "size-4 text-lime" : "size-4 text-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs",
						children: feedLabel
					})]
				})]
			})]
		}), tab === "history" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, {
			history: desk.history,
			up: desk.up,
			down: desk.down,
			liveSlug: desk.market?.slug ?? null
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-6 grid gap-4 lg:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-line bg-surface p-4 sm:p-5 lg:col-span-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs uppercase tracking-widest text-muted",
							children: "Current window"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 text-base font-medium leading-snug",
							children: desk.market?.title ?? "Finding the live 5-minute Bitcoin market…"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-3xl font-medium tabular-nums tracking-tight sm:text-4xl",
							children: endMs ? formatRemain(remain) : "——"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 h-2 overflow-hidden rounded-full bg-raised",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: inWindow ? "h-full bg-lime" : "h-full bg-muted",
							style: { width: progressWidth(desk.market?.startMs ?? 0, endMs, synced) }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-mono text-xs text-muted",
						children: inWindow ? "Trade window is open." : armsIn ? `Arms in ${formatRemain(armsIn)}.` : desk.market ? "Rolling into the next window." : "Syncing the clock with Polymarket."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceTile, {
							kicker: "Up · YES",
							quote: desk.up,
							hot: (upFirst || upSecond) && inWindow,
							tone: "up",
							note: sideNote("yes", upFirst, upSecond, desk.yesCents, desk.noCents, opposite)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceTile, {
							kicker: "Down · NO",
							quote: desk.down,
							hot: (downFirst || downSecond) && inWindow,
							tone: "down",
							note: sideNote("no", downFirst, downSecond, desk.yesCents, desk.noCents, opposite)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-4 grid grid-cols-2 gap-3 font-mono text-xs text-muted sm:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Trade 1" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-sm text-fg",
								children: clipLabel(desk.clip1, desk.firstSide, desk.firstUsd)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Trade 2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-sm text-fg",
								children: clipLabel(desk.clip2, desk.secondSide, desk.secondUsd)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Spent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1 text-sm text-fg",
								children: openFills.length ? `$${openFills.reduce((s, t) => s + t.usd, 0).toFixed(2)}` : "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Current PnL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: `mt-1 text-sm ${pnlClass(openFills.length ? openPnl : null)}`,
								children: openFills.length ? formatPnl(openPnl) : "—"
							})] })
						]
					}),
					openFills.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 divide-y divide-line rounded-xl border border-line",
						children: [1, 2].map((clip) => {
							const trade = openFills.find((row) => row.clip === clip);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-baseline justify-between gap-3 px-3 py-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted",
									children: ["Trade ", clip]
								}), trade ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-right font-mono text-fg",
									children: [
										sideName(trade.side),
										" $",
										trade.usd.toFixed(2),
										" @ ",
										Math.round(trade.ask * 100),
										"¢",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `ml-2 ${pnlClass(fillPnl(trade, desk.up, desk.down, desk.market?.slug ?? null))}`,
											children: formatPnl(fillPnl(trade, desk.up, desk.down, desk.market?.slug ?? null))
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-muted",
									children: "Not taken"
								})]
							}, clip);
						})
					}) : null
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 sm:p-5 lg:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Amount, USD",
								hint: "Trade 1, even $1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono",
									inputMode: "decimal",
									min: .01,
									step: .01,
									type: "number",
									value: desk.stake,
									onChange: (e) => desk.setSettings({ stake: clamp(Number(e.target.value), .01, 5e3) })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "1st price, ¢",
								hint: "Either side",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono",
									inputMode: "numeric",
									max: 99,
									min: 1,
									step: 1,
									type: "number",
									value: desk.yesCents,
									onChange: (e) => desk.setSettings({ yesCents: clamp(Math.round(Number(e.target.value)), 1, 99) })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "2nd trigger, ¢",
								hint: "Opposite, or higher",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono",
									inputMode: "numeric",
									max: 99,
									min: 1,
									step: 1,
									type: "number",
									value: desk.noCents,
									onChange: (e) => desk.setSettings({ noCents: clamp(Math.round(Number(e.target.value)), 1, 99) })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Multiplier",
								hint: "Times trade 1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono",
									inputMode: "decimal",
									max: 20,
									min: .1,
									step: .1,
									type: "number",
									value: desk.multiplier,
									onChange: (e) => desk.setSettings({ multiplier: clamp(Number(e.target.value), .1, 20) })
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Only during the last",
						hint: "Seconds",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono",
							inputMode: "numeric",
							max: 300,
							min: 5,
							step: 1,
							type: "number",
							value: desk.windowSec,
							onChange: (e) => desk.setSettings({ windowSec: clamp(Math.round(Number(e.target.value)), 5, 300) })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "rounded-xl bg-raised px-3 py-3 text-sm leading-relaxed text-muted",
						children: [
							"Trade 1 spends ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-fg",
								children: ["$", desk.stake.toFixed(2)]
							}),
							" on Up or Down, whichever ask prints ",
							desk.yesCents,
							"¢. Trade 2 then spends",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-fg",
								children: ["$", secondUsd.toFixed(2)]
							}),
							" on the other side if that ask is ",
							desk.noCents,
							"¢ or higher. The amount you type is the amount used."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeButton, {
							active: desk.mode === "paper",
							onClick: () => setMode("paper"),
							children: "Paper"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeButton, {
							active: desk.mode === "live",
							onClick: () => setMode("live"),
							children: "Live"
						})]
					}),
					desk.mode === "live" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 rounded-xl border border-line p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs uppercase tracking-widest text-muted",
								children: ["Wallet that holds pUSD", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: "mt-2 h-11 w-full rounded-xl border border-line bg-bg px-3 text-sm text-fg",
									value: desk.walletMode,
									onChange: (e) => desk.setSettings({ walletMode: e.target.value }),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "proxy",
											children: "Polymarket proxy or safe"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "eoa",
											children: "This key’s own address"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "deposit",
											children: "Deposit wallet"
										})
									]
								})]
							}),
							desk.walletMode === "proxy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								autoComplete: "off",
								className: "h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono text-sm",
								placeholder: "0x funder address",
								spellCheck: false,
								value: desk.funder,
								onChange: (e) => desk.setSettings({ funder: e.target.value.trim() })
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs uppercase tracking-widest text-muted",
								children: ["Private key", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									autoComplete: "off",
									className: "mt-2 h-11 w-full rounded-xl border border-line bg-bg px-3 font-mono text-sm",
									placeholder: desk.keySet ? "Key loaded for this tab" : "0x…",
									spellCheck: false,
									type: showKey ? "text" : "password",
									value: keyDraft,
									onChange: (e) => setKeyDraft(e.target.value),
									onBlur: () => {
										if (!keyDraft.trim()) return;
										import("./engine-Dk3FX1Ot.mjs").then((mod) => mod.setSecret(keyDraft.trim()));
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-muted underline",
									onClick: () => setShowKey((v) => !v),
									children: showKey ? "Hide key" : "Show key"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										checked: desk.rememberKey,
										className: "size-4 accent-lime",
										type: "checkbox",
										onChange: (e) => {
											const rememberKey = e.target.checked;
											desk.setSettings({ rememberKey });
											import("./engine-Dk3FX1Ot.mjs").then((mod) => mod.setRemember(rememberKey));
										}
									}), "Remember on this device"]
								})]
							}),
							desk.keySet ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-left text-sm text-hot",
								onClick: () => {
									setKeyDraft("");
									import("./engine-Dk3FX1Ot.mjs").then((mod) => mod.forgetSecret());
								},
								children: "Forget key"
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs leading-relaxed text-muted",
								children: "The key stays in this browser and signs against Polymarket directly. It is never sent to Latch’s server."
							})
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-muted",
						children: sessionLine
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: desk.armed ? "h-12 rounded-xl bg-hot font-semibold text-ink" : "h-12 rounded-xl bg-lime font-semibold text-ink",
						onClick: () => void arm(),
						children: desk.armed ? "Disarm" : desk.mode === "live" ? "Arm live" : "Arm paper"
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-4 rounded-2xl border border-line bg-surface",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-line px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-medium",
					children: "Execution tape"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs text-muted",
					children: "Signal to ack, milliseconds"
				})]
			}), desk.tape.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "px-4 py-8 text-sm leading-relaxed text-muted",
				children: [
					"Nothing fired yet. Arm the desk, then wait for the last ",
					desk.windowSec,
					" seconds. Trade 1 buys the side whose ask is ",
					desk.yesCents,
					"¢. Trade 2 buys the opposite side at ",
					desk.noCents,
					"¢ or higher."
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "divide-y divide-line",
				children: desk.tape.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid gap-1 px-4 py-3 sm:grid-cols-[8.5rem_1fr_auto] sm:items-baseline",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
							className: "font-mono text-xs text-muted",
							children: formatClock(row.at)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: toneClass(row.tone),
							children: row.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-muted",
							children: row.detail
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs text-fg",
							children: row.ms != null ? `${row.ms} ms` : ""
						})
					]
				}, row.id))
			})]
		})] })]
	});
}
function History({ history, up, down, liveSlug }) {
	const groups = (0, import_react.useMemo)(() => {
		const order = [];
		const bySlug = /* @__PURE__ */ new Map();
		for (const trade of history) {
			const rows = bySlug.get(trade.slug);
			if (rows) rows.push(trade);
			else {
				order.push(trade.slug);
				bySlug.set(trade.slug, [trade]);
			}
		}
		return order.map((slug) => ({
			slug,
			rows: bySlug.get(slug) ?? []
		}));
	}, [history]);
	if (groups.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mt-6 rounded-2xl border border-line bg-surface px-4 py-10 text-sm leading-relaxed text-muted",
		children: "No trades yet. After you arm, each window keeps both clips here with the amount and PnL."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mt-6 flex flex-col gap-3",
		children: groups.map((group) => {
			const first = group.rows.find((row) => row.clip === 1) ?? null;
			const second = group.rows.find((row) => row.clip === 2) ?? null;
			const sample = first ?? second;
			const total = [first, second].reduce((sum, trade) => {
				if (!trade) return sum;
				const pnl = fillPnl(trade, up, down, liveSlug);
				return pnl == null ? sum : sum + pnl;
			}, 0);
			const priced = [first, second].some((trade) => trade && fillPnl(trade, up, down, liveSlug) != null);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-medium",
							children: sample?.title ?? group.slug
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `font-mono text-sm ${pnlClass(priced ? total : null)}`,
							children: priced ? formatPnl(total) : "—"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 font-mono text-xs text-muted",
						children: [sample ? formatClock(sample.at) : "", sample && !sample.closed ? " · open" : ""]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-2 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryTrade, {
							clip: 1,
							trade: first,
							up,
							down,
							liveSlug
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryTrade, {
							clip: 2,
							trade: second,
							up,
							down,
							liveSlug
						})]
					})
				]
			}, group.slug);
		})
	});
}
function HistoryTrade({ clip, trade, up, down, liveSlug }) {
	const pnl = trade ? fillPnl(trade, up, down, liveSlug) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-line bg-bg px-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs uppercase tracking-widest text-muted",
			children: ["Trade ", clip]
		}), trade ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 font-mono text-sm text-fg",
				children: [
					sideName(trade.side),
					" · $",
					trade.usd.toFixed(2)
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 font-mono text-xs text-muted",
				children: [
					"Ask ",
					Math.round(trade.ask * 100),
					"¢ · ",
					trade.shares.toFixed(2),
					" shares · ",
					trade.mode
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-2 font-mono text-sm ${pnlClass(pnl)}`,
				children: formatPnl(pnl)
			})
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 font-mono text-sm text-muted",
			children: "Not taken"
		})]
	});
}
function sideNote(side, first, second, firstCents, secondCents, opposite) {
	if (first) return `Ask is the 1st price, ${firstCents}¢`;
	if (second) return `Opposite side is at or above ${secondCents}¢`;
	if (opposite === side) return `2nd buy at ${secondCents}¢ or higher`;
	return `1st buy if the ask is ${firstCents}¢`;
}
function sideName(side) {
	return side === "yes" ? "Up / YES" : "Down / NO";
}
function clipLabel(leg, side, usd) {
	if (leg === "working") return "Sending";
	if (leg === "blocked") return "Held";
	if (leg === "filled" && side && usd != null) return `${side === "yes" ? "Up" : "Down"} $${usd.toFixed(2)}`;
	if (leg === "filled") return "Filled";
	return "Waiting";
}
function formatPnl(pnl) {
	if (pnl == null || !Number.isFinite(pnl)) return "—";
	return `${pnl > .004 ? "+" : pnl < -.004 ? "−" : ""}$${Math.abs(pnl).toFixed(2)}`;
}
function pnlClass(pnl) {
	if (pnl == null) return "text-fg";
	if (pnl > .004) return "text-lime";
	if (pnl < -.004) return "text-hot";
	return "text-fg";
}
function setMode(mode) {
	const armed = useDesk.getState().armed;
	useDesk.getState().setSettings({ mode });
	if (armed && mode === "live") useDesk.setState({ armed: false });
}
function PriceTile({ kicker, quote, hot, tone, note }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: hot ? "rounded-xl border border-lime bg-raised p-4" : "rounded-xl border border-line bg-bg p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-widest text-muted",
					children: kicker
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(tone === "up" ? ArrowUpRight : ArrowDownRight, { className: tone === "up" ? "size-4 text-lime" : "size-4 text-hot" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 font-mono text-4xl font-medium tabular-nums tracking-tight",
				children: quote.ask == null ? "—" : `${Math.round(quote.ask * 100)}¢`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 font-mono text-xs text-muted",
				children: [
					"Bid ",
					quote.bid == null ? "—" : `${Math.round(quote.bid * 100)}¢`,
					" · ",
					note
				]
			})
		]
	});
}
function Field({ label, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-xs uppercase tracking-widest text-muted",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-baseline justify-between gap-2",
			children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-sans normal-case tracking-normal",
				children: hint
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2",
			children
		})]
	});
}
function ModeButton({ active, children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: active ? "h-11 rounded-xl bg-fg font-medium text-bg" : "h-11 rounded-xl border border-line bg-bg font-medium text-fg",
		onClick,
		children
	});
}
function TabButton({ active, children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: active ? "h-9 rounded-full bg-fg px-4 text-sm font-medium text-bg" : "h-9 rounded-full px-4 text-sm font-medium text-muted",
		onClick,
		children
	});
}
function clamp(n, min, max) {
	if (!Number.isFinite(n)) return min;
	return Math.min(max, Math.max(min, n));
}
function formatRemain(ms) {
	const total = Math.ceil(ms / 1e3);
	return `${Math.floor(total / 60)}:${(total % 60).toString().padStart(2, "0")}`;
}
function formatClock(at) {
	return new Date(at).toLocaleTimeString([], {
		hour12: false,
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit"
	});
}
function progressWidth(startMs, endMs, now) {
	if (!startMs || !endMs || !now || endMs <= startMs) return "0%";
	const p = Math.min(1, Math.max(0, (now - startMs) / (endMs - startMs)));
	return `${Math.round(p * 100)}%`;
}
function toneClass(tone) {
	if (tone === "up") return "text-sm font-medium text-lime";
	if (tone === "down" || tone === "hot") return "text-sm font-medium text-hot";
	if (tone === "warn") return "text-sm font-medium text-fg";
	return "text-sm font-medium text-muted";
}
var routes_exports = /* @__PURE__ */ __exportAll({ component: () => SplitComponent });
var SplitComponent = Desk;
//#endregion
export { readHistory as a, refreshMarks as c, pushTape as i, useDesk as l, KEY_LOCAL as n, readStoredSettings as o, KEY_SESSION as r, recordFill as s, routes_exports as t, decide as u };
