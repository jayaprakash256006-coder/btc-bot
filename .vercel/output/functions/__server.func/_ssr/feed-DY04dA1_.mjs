import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/feed-DY04dA1_.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var GAMMA = "https://gamma-api.polymarket.com";
var CLOB = "https://clob.polymarket.com";
var WINDOW_SEC = 300;
var windowCache = /* @__PURE__ */ new Map();
async function loadSnapshot() {
	const serverMs = await readClock();
	const window = await loadWindow(Math.floor(serverMs / 1e3 / WINDOW_SEC) * WINDOW_SEC);
	const books = await loadBooks([window.up, window.down]);
	return {
		serverMs,
		window,
		up: books[window.up] ?? {
			bid: null,
			ask: null
		},
		down: books[window.down] ?? {
			bid: null,
			ask: null
		}
	};
}
async function readClock() {
	const text = await getText(`${CLOB}/time`);
	const server = Number(text.trim()) * 1e3;
	if (!Number.isFinite(server) || server < 0xe8d4a51000) throw new Error("Polymarket clock did not return a timestamp.");
	return server;
}
async function loadWindow(startSec) {
	const slug = `btc-updown-5m-${startSec}`;
	const cached = windowCache.get(slug);
	if (cached && Date.now() - cached.at < 4e3) return cached.window;
	const market = await findMarket(slug);
	const outcomes = parseList(market.outcomes);
	const ids = parseList(market.clobTokenIds);
	const upIndex = Math.max(0, outcomes.findIndex((o) => /up|yes/i.test(o)));
	const downIndex = outcomes.findIndex((o) => /down|no/i.test(o));
	const up = ids[upIndex] ?? ids[0];
	const down = ids[downIndex >= 0 ? downIndex : 1] ?? ids[1];
	if (!up || !down) throw new Error("Missing Up/Down token ids for this window.");
	const event = asRecord(market.event);
	const endMs = Date.parse(String(market.endDate || event?.endDate || "")) || (startSec + WINDOW_SEC) * 1e3;
	const window = {
		slug,
		title: String(event?.title || market.question || "Bitcoin Up or Down"),
		endMs,
		startMs: startSec * 1e3,
		minShares: Number(market.orderMinSize) || 5,
		tick: Number(market.orderPriceMinTickSize) || .01,
		accepting: market.acceptingOrders !== false,
		up,
		down
	};
	windowCache.set(slug, {
		at: Date.now(),
		window
	});
	return window;
}
async function findMarket(slug) {
	const errors = [];
	try {
		const direct = asRecord(await getJson(`${GAMMA}/events/slug/${encodeURIComponent(slug)}`));
		const market = firstMarket(direct);
		if (market) return {
			...market,
			event: direct
		};
		errors.push("event slug had no market");
	} catch (err) {
		errors.push(messageOf(err));
	}
	try {
		const event = eventFromList(await getJson(`${GAMMA}/events?slug=${encodeURIComponent(slug)}`));
		const market = firstMarket(event);
		if (market) return {
			...market,
			event
		};
		errors.push("event list had no market");
	} catch (err) {
		errors.push(messageOf(err));
	}
	throw new Error(`Could not load ${slug}. ${errors.filter(Boolean).join(" · ") || "Lookup failed."}`);
}
function eventFromList(listed) {
	if (Array.isArray(listed)) return asRecord(listed[0]);
	const events = asRecord(listed)?.events;
	if (Array.isArray(events)) return asRecord(events[0]);
	return null;
}
function firstMarket(event) {
	if (!event) return null;
	const markets = event.markets;
	if (!Array.isArray(markets)) return null;
	const market = asRecord(markets[0]);
	if (!market || parseList(market.clobTokenIds).length < 2) return null;
	return market;
}
async function loadBooks(tokenIds) {
	const payload = await getJson(`${CLOB}/books`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(tokenIds.map((token_id) => ({ token_id })))
	});
	const rows = Array.isArray(payload) ? payload : [];
	const out = {};
	rows.forEach((row, index) => {
		const book = asRecord(row);
		if (!book) return;
		const id = String(book.asset_id || tokenIds[index] || "");
		if (!id) return;
		out[id] = {
			bid: bestOf(book.bids, "bid"),
			ask: bestOf(book.asks, "ask")
		};
	});
	if (!tokenIds.every((id) => out[id])) throw new Error("Order book came back without both Up and Down.");
	return out;
}
function bestOf(levels, side) {
	if (!Array.isArray(levels) || levels.length === 0) return null;
	let best = side === "ask" ? Number.POSITIVE_INFINITY : 0;
	for (const level of levels) {
		const row = asRecord(level);
		if (!row) continue;
		const price = Number(row.price);
		if (!(Number(row.size) > 0) || !(price > 0) || price >= 1) continue;
		if (side === "ask") best = Math.min(best, price);
		else best = Math.max(best, price);
	}
	if (side === "ask") return Number.isFinite(best) ? best : null;
	return best > 0 ? best : null;
}
function parseList(value) {
	if (Array.isArray(value)) return value.map(String);
	if (typeof value !== "string" || !value) return [];
	try {
		const parsed = JSON.parse(value);
		return Array.isArray(parsed) ? parsed.map(String) : [];
	} catch {
		return [];
	}
}
async function getJson(url, init) {
	const res = await request(url, init);
	const text = await res.text();
	try {
		return JSON.parse(text);
	} catch {
		throw new Error(`Polymarket returned a non-JSON ${res.status} from ${pathOf(url)}.`);
	}
}
async function getText(url) {
	return (await request(url)).text();
}
async function request(url, init) {
	let last = "Failed to fetch Polymarket data.";
	for (let attempt = 0; attempt < 2; attempt += 1) try {
		const res = await fetch(url, {
			...init,
			headers: {
				accept: "application/json",
				"user-agent": "LatchDesk/1.0",
				...init?.headers ?? {}
			}
		});
		if (!res.ok) {
			last = `Polymarket ${res.status} on ${pathOf(url)}.`;
			if (res.status >= 500 && attempt === 0) continue;
			throw new Error(last);
		}
		return res;
	} catch (err) {
		last = err instanceof Error ? err.message : last;
		if (attempt === 0 && /fetch|network|timeout/i.test(last)) continue;
		throw err instanceof Error ? err : new Error(last);
	}
	throw new Error(last);
}
function pathOf(url) {
	try {
		return new URL(url).pathname;
	} catch {
		return url;
	}
}
function asRecord(value) {
	return value && typeof value === "object" ? value : null;
}
function messageOf(err) {
	return err instanceof Error ? err.message : "Lookup failed";
}
/** Browser → our server → Polymarket. The desk never calls Gamma or the CLOB itself. */
var pullFeed_createServerFn_handler = createServerRpc({
	id: "03d93e4ee37c5bfc35f424ec38f624a393e9d35a6c487020d85da3e4766c161a",
	name: "pullFeed",
	filename: "src/lib/latch/feed.ts"
}, (opts) => pullFeed.__executeServer(opts));
var pullFeed = createServerFn({ method: "POST" }).handler(pullFeed_createServerFn_handler, async () => {
	return loadSnapshot();
});
//#endregion
export { pullFeed_createServerFn_handler };
