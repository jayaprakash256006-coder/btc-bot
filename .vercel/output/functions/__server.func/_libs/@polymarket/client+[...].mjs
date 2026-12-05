import { n as __exportAll } from "../../_runtime.mjs";
import { $ as on$2, $i as v$1, $n as R$6, $r as vn$1, $t as jr, A as Ho$1, Ai as ne$1, An as bn$1, Ar as tn, At as Lr, B as Zt$2, Bi as I$4, Bn as Et$3, Br as A$5, Bt as Vt$1, C as se$4, Ci as ct$1, Cn as An$1, Cr as nr$1, Ct as Dr, D as Co, Di as h$1, Dn as Pt, Dr as rr$1, Dt as Ir, E as Ce$2, Ei as gt$1, En as Nn$1, Er as rn, Et as Ht, F as Ro, Fi as yt, Fn as yn$2, Fr as w$3, Ft as Rr$1, G as ge$1, Gi as S, Gn as Gt$3, Gr as Tn, Gt as Yt$1, H as ao, Hi as N$3, Hn as Ft$1, Hr as En$1, Ht as Xr, I as So$1, Ii as zt$1, In as Ce$3, Ir as wr$1, It as Tr, J as jo$1, Ji as b$2, Jn as Nr$2, Jr as hn$1, Jt as br$1, K as ht, Ki as T, Kn as Kt$1, Kr as bn, Kt as Zt$1, L as To$1, Li as A$4, Ln as D$1, Lr as xr$1, Lt as Tt, M as Lo$1, Mi as te$2, Mn as qn$1, Mr as un$1, Mt as Or, N as No, Ni as u$2, Nn as un$2, Nr as ur$1, Nt as Qr, O as Eo$1, Oi as it$1, On as Un$1, Or as s$2, Ot as Jt, P as Qo$1, Pi as ut$1, Pn as xn$1, Pr as vr, Pt as Qt$1, Q as no, Qi as s$1, Qn as Pr, Qr as se$1, Qt as ir$1, R as Vo$1, Ri as B$1, Rn as Dr$1, Rr as yn$1, Rt as Ur$1, S as re$2, Sa as NEVER, Si as ce, Sn as $n$1, Sr as mr$2, St as Ar, T as Ao$1, Ti as ge, Tn as Ie$1, Tr as pe$1, Tt as Gt$1, U as bo$1, Ui as P$2, Un as G$3, Ur as In, Ut as Xt$1, V as _e$1, Vi as K$2, Vn as Fr$1, Vr as D, Vt as Wt$1, W as eo$1, Wi as R$4, Wn as Gr, Wr as Sn, Wt as Yr$1, X as lo$1, Xi as n, Xn as Or$1, Xr as mn, Xt as fr$1, Y as jt$1, Yi as k$1, Yn as Nt$2, Yr as kn$1, Yt as ce$1, Z as mo$1, Zi as r, Zn as Pn, Zr as on$1, Zt as io$1, _ as g$1, _a as strictObject, _i as Xt, _n as U$2, _r as hn$2, _t as c$2, a as Nr$1, aa as array, ai as Gt$2, an as po$1, ar as Vt$2, at as to, b as k$2, ba as union, bi as b$5, bn as u$1, br as ln, bt as m$3, c as B, ca as custom, ci as Ie$2, cn as ro$2, cr as Ye, ct as wt$1, d as Le$2, da as intersection, di as Nt$1, dn as A$3, dr as _n$1, dt as F$1, ea as x$2, ei as se$2, en as kr, er as Rr$2, et as oo$1, f as O$2, fa as literal, fi as Q$1, fn as De$1, fr as cn$1, ft as G$2, g as fe, ga as object, gi as X$1, gn as Qe, gr as er, gt as b$3, h as f$1, ha as number, hi as W$2, hn as Le$1, hr as en, ht as R$5, i as Fr, ia as _undefined, ii as Et$1, in as or, ir as Vr, it as so$1, j as Io$1, ji as ot$1, jn as kt, jr as tr, jt as Oe$1, k as Fo$1, ki as me$1, kn as _n$2, kr as se$3, kt as Kt, l as De$2, la as date, li as J$1, ln as xr, lr as Yr$2, lt as ye$1, m as Qe$1, ma as never, mi as Vt$3, mn as Je, mr as dn, mt as N$2, n as Cr$1, na as date$1, ni as At$1, nn as no$1, nr as Tr$2, nt as qt$2, o as Tr$1, oa as bigint, oi as H$2, on as pr, or as Xt$2, ot as ue, p as Oe$2, pa as looseObject, pi as R$7, pn as Fe$2, pr as cr, pt as L$1, q as io, qi as a, qn as Lt$1, qr as he$1, qt as _r, r as Er$1, ra as _enum, ri as C$2, rn as oo$2, rr as Ur$2, rt as ro$1, s as b$4, sa as boolean, si as I$5, sn as qt$1, sr as Y$1, st as wo$1, t as Ar$1, ta as y$1, ti as $$1, tn as mr$1, tr as S$1, tt as qo, u as G$4, ua as discriminatedUnion, ui as Mt, un as m$2, ur as Zt$4, ut as E$1, v as ge$2, va as string, vi as Zt$3, vn as We$1, vr as ir$2, vt as f$2, w as $e, wi as ee$1, wn as Ce$4, wr as oe$1, wt as Et$2, x as ne$2, xa as unknown, xi as bt, xn as z$1, xr as lr, xt as $t$1, y as h$2, ya as tuple, yi as _t$1, yn as Xe$1, yr as kr$1, yt as j$2, z as Zo$1, zi as C$1, zn as Dt, zr as z$2, zt as Vr$1 } from "./bindings+[...].mjs";
import { t as secp256k1 } from "../noble__curves+noble__hashes.mjs";
import { n as keccak_256$1, r as keccak_256, t as sha256$1 } from "../noble__hashes.mjs";
import { t as encode$3 } from "../msgpack__msgpack.mjs";
//#region node_modules/@polymarket/client/dist/chunk-XUX2UYIW.js
var L = /^[$A-Z_a-z][$\w]*$/;
function p(t) {
	let r = d(t.issues);
	return r.length === 0 ? "It was not possible to determine a more specific reason." : ["Fix the following issues:", c$1(r)].join(`
`);
}
function u(t, r) {
	let e = d(t.issues);
	return e.length === 0 ? [
		"Received an incompatible API response.",
		`Endpoint: ${r.endpoint}`,
		"This usually means the API response shape changed in a breaking way or the SDK is outdated.",
		"It was not possible to determine a more specific reason."
	].join(`
`) : [
		"Received an incompatible API response.",
		`Endpoint: ${r.endpoint}`,
		"This usually means the API response shape changed in a breaking way or the SDK is outdated.",
		"Fix the following issues:",
		c$1(e)
	].join(`
`);
}
function c$1(t) {
	return t.map((e) => e.path === null ? `- ${e.message}` : `- ${e.path}: ${e.message}`).join(`
`);
}
function d(t) {
	return l(t).slice(0, 99);
}
function l(t, r = []) {
	return b$1(t.flatMap((o) => {
		let a = [...r, ...o.path];
		return o.code === "invalid_union" ? o.errors.flatMap((T) => l(T, a)) : [{
			code: o.code,
			message: o.message,
			path: a.length === 0 ? null : j$1(a)
		}];
	}));
}
function b$1(t) {
	let r = /* @__PURE__ */ new Set(), e = [];
	for (let o of t) {
		let a = `${o.code}:${o.path ?? ""}:${o.message}`;
		r.has(a) || (r.add(a), e.push(o));
	}
	return e.sort(G$1);
}
function G$1(t, r) {
	return t.path === null && r.path !== null ? -1 : t.path !== null && r.path === null ? 1 : (t.path ?? "").localeCompare(r.path ?? "");
}
function j$1(t) {
	return t.reduce((r, e) => typeof e == "number" ? `${r}[${e.toString()}]` : typeof e != "string" ? r : e.includes("\"") ? `${r}["${e.replaceAll("\"", "\\\"")}"]` : L.test(e) ? r.length === 0 ? e : `${r}.${e}` : `${r}["${e}"]`, "");
}
var m$1 = class t extends s$1 {
	name = "UserInputError";
	constructor(r, e = {}) {
		super(r, e);
	}
	static fromZodError(r) {
		return new t(p(r), { cause: r });
	}
};
var y = class extends s$1 {
	name = "PaginationLimitError";
	constructor(r, e = {}) {
		super(r, e);
	}
};
var f = class t extends s$1 {
	name = "UnexpectedResponseError";
	constructor(r, e = {}) {
		super(r, e);
	}
	static fromZodError(r, e) {
		return new t(u(r, e), { cause: r });
	}
};
var E = class t extends s$1 {
	name = "TransportError";
	constructor(r, e = {}) {
		super(r, e);
	}
	static fromError(r) {
		return new t(r instanceof Error ? r.message : "Request failed", { cause: r });
	}
};
var g = class extends s$1 {
	name = "RequestAbortedError";
	constructor(r, e = {}) {
		super(r, e);
	}
};
var w$2 = ((s) => (s[s.NormalClosure = 1e3] = "NormalClosure", s[s.GoingAway = 1001] = "GoingAway", s[s.ProtocolError = 1002] = "ProtocolError", s[s.UnsupportedData = 1003] = "UnsupportedData", s[s.NoStatusReceived = 1005] = "NoStatusReceived", s[s.AbnormalClosure = 1006] = "AbnormalClosure", s[s.InvalidFramePayload = 1007] = "InvalidFramePayload", s[s.PolicyViolation = 1008] = "PolicyViolation", s[s.MessageTooBig = 1009] = "MessageTooBig", s[s.InternalError = 1011] = "InternalError", s[s.ServiceRestart = 1012] = "ServiceRestart", s[s.TryAgainLater = 1013] = "TryAgainLater", s))(w$2 || {});
var x$1 = class extends s$1 {
	name = "ConnectionLostError";
	code;
	reason;
	constructor(r, e) {
		super(r, e), this.code = e.code, this.reason = e.reason;
	}
};
var M$1 = ((e) => (e.RESTARTING = "restarting", e.POST_ONLY = "post_only", e))(M$1 || {});
var i = class extends s$1 {
	name = "RequestRejectedError";
	status;
	code;
	retryAfter;
	restriction;
	constructor(r, e) {
		super(r, e), this.status = e.status, this.code = e.code, this.retryAfter = e.retryAfter, this.restriction = e.restriction;
	}
};
var I$3 = class extends i {
	name = "OrderHeartbeatMismatchError";
	heartbeatId;
	constructor(r) {
		super("Invalid Heartbeat ID", { status: 400 }), this.heartbeatId = r;
	}
};
var h = class extends s$1 {
	name = "RateLimitError";
	retryAfter;
	rateLimit;
	constructor(r, e = {}) {
		super(r, e), this.retryAfter = e.retryAfter, this.rateLimit = e.rateLimit;
	}
};
var R$3 = class extends s$1 {
	name = "TimeoutError";
	constructor(r, e = {}) {
		super(r, e);
	}
};
var O$1 = class t extends s$1 {
	name = "OperationAbortedError";
	constructor(r, e = {}) {
		super(r, e);
	}
	static fromReason(r) {
		return new t("Operation was aborted.", { cause: r });
	}
};
var v = class extends s$1 {
	name = "TransactionFailedError";
	constructor(r, e = {}) {
		super(r, e);
	}
};
var $ = class t extends s$1 {
	name = "CancelledSigningError";
	constructor(r, e = {}) {
		super(r, e);
	}
	static fromError(r) {
		return new t(r.message, { cause: r });
	}
};
var A$2 = class extends s$1 {
	name = "InsufficientLiquidityError";
	constructor(r, e = {}) {
		super(r, e);
	}
};
var P$1 = class extends s$1 {
	name = "AutoCancelDailyLimitError";
	constructor(r, e = {}) {
		super(r, e);
	}
};
var U$1 = class extends s$1 {
	name = "PerpsCancelRetryError";
	results;
	pendingIndexes;
	constructor(r, e) {
		super(r, e), this.results = [...e.results], this.pendingIndexes = [...e.pendingIndexes];
	}
};
var Z$1 = class t extends s$1 {
	name = "SigningError";
	constructor(r, e = {}) {
		super(r, e);
	}
	static fromError(r, e) {
		let o = e ?? (r instanceof Error ? r.message : "Signing failed");
		return new t(o, { cause: r });
	}
};
//#endregion
//#region node_modules/abitype/dist/esm/version.js
var version$2 = "1.3.0";
//#endregion
//#region node_modules/abitype/dist/esm/errors.js
var BaseError$2 = class BaseError$2 extends Error {
	constructor(shortMessage, args = {}) {
		const details = args.cause instanceof BaseError$2 ? args.cause.details : args.cause?.message ? args.cause.message : args.details;
		const docsPath = args.cause instanceof BaseError$2 ? args.cause.docsPath || args.docsPath : args.docsPath;
		const message = [
			shortMessage || "An error occurred.",
			"",
			...args.metaMessages ? [...args.metaMessages, ""] : [],
			...docsPath ? [`Docs: https://abitype.dev${docsPath}`] : [],
			...details ? [`Details: ${details}`] : [],
			`Version: abitype@${version$2}`
		].join("\n");
		super(message);
		Object.defineProperty(this, "details", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "docsPath", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "metaMessages", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "shortMessage", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "AbiTypeError"
		});
		if (args.cause) this.cause = args.cause;
		this.details = details;
		this.docsPath = docsPath;
		this.metaMessages = args.metaMessages;
		this.shortMessage = shortMessage;
	}
};
//#endregion
//#region node_modules/abitype/dist/esm/regex.js
function execTyped$1(regex, string) {
	return regex.exec(string)?.groups;
}
var bytesRegex$2 = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/;
var integerRegex$2 = /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;
var isTupleRegex = /^\(.+?\).*?$/;
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/formatAbiParameter.js
var tupleRegex$1 = /^tuple(?<array>(\[(\d*)\])*)$/;
/**
* Formats {@link AbiParameter} to human-readable ABI parameter.
*
* @param abiParameter - ABI parameter
* @returns Human-readable ABI parameter
*
* @deprecated Human-readable ABI utilities are moving to Ox.
* Install [`ox`](https://oxlib.sh) and use [`AbiParameter.format`](https://oxlib.sh/api/AbiParameter/format) instead:
* `import { AbiParameter } from 'ox'`.
*
* @example
* const result = formatAbiParameter({ type: 'address', name: 'from' })
* //    ^? const result: 'address from'
*/
function formatAbiParameter$1(abiParameter) {
	let type = abiParameter.type;
	if (tupleRegex$1.test(abiParameter.type) && "components" in abiParameter) {
		type = "(";
		const length = abiParameter.components.length;
		for (let i = 0; i < length; i++) {
			const component = abiParameter.components[i];
			type += formatAbiParameter$1(component);
			if (i < length - 1) type += ", ";
		}
		const result = execTyped$1(tupleRegex$1, abiParameter.type);
		type += `)${result?.array || ""}`;
		return formatAbiParameter$1({
			...abiParameter,
			type
		});
	}
	if ("indexed" in abiParameter && abiParameter.indexed) type = `${type} indexed`;
	if (abiParameter.name) return `${type} ${abiParameter.name}`;
	return type;
}
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/formatAbiParameters.js
/**
* Formats {@link AbiParameter}s to human-readable ABI parameters.
*
* @param abiParameters - ABI parameters
* @returns Human-readable ABI parameters
*
* @deprecated Human-readable ABI utilities are moving to Ox.
* Install [`ox`](https://oxlib.sh) and use [`AbiParameters.format`](https://oxlib.sh/api/AbiParameters/format) instead:
* `import { AbiParameters } from 'ox'`.
*
* @example
* const result = formatAbiParameters([
*   //  ^? const result: 'address from, uint256 tokenId'
*   { type: 'address', name: 'from' },
*   { type: 'uint256', name: 'tokenId' },
* ])
*/
function formatAbiParameters$1(abiParameters) {
	let params = "";
	const length = abiParameters.length;
	for (let i = 0; i < length; i++) {
		const abiParameter = abiParameters[i];
		params += formatAbiParameter$1(abiParameter);
		if (i !== length - 1) params += ", ";
	}
	return params;
}
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/formatAbiItem.js
/**
* Formats ABI item (e.g. error, event, function) into human-readable ABI item
*
* @param abiItem - ABI item
* @returns Human-readable ABI item
*
* @deprecated Human-readable ABI utilities are moving to Ox.
* Install [`ox`](https://oxlib.sh) and use [`AbiItem.format`](https://oxlib.sh/api/AbiItem/format) instead:
* `import { AbiItem } from 'ox'`.
*/
function formatAbiItem$2(abiItem) {
	if (abiItem.type === "function") return `function ${abiItem.name}(${formatAbiParameters$1(abiItem.inputs)})${abiItem.stateMutability && abiItem.stateMutability !== "nonpayable" ? ` ${abiItem.stateMutability}` : ""}${abiItem.outputs?.length ? ` returns (${formatAbiParameters$1(abiItem.outputs)})` : ""}`;
	if (abiItem.type === "event") return `event ${abiItem.name}(${formatAbiParameters$1(abiItem.inputs)})`;
	if (abiItem.type === "error") return `error ${abiItem.name}(${formatAbiParameters$1(abiItem.inputs)})`;
	if (abiItem.type === "constructor") return `constructor(${formatAbiParameters$1(abiItem.inputs)})${abiItem.stateMutability === "payable" ? " payable" : ""}`;
	if (abiItem.type === "fallback") return `fallback() external${abiItem.stateMutability === "payable" ? " payable" : ""}`;
	return "receive() external payable";
}
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/runtime/signatures.js
var errorSignatureRegex = /^error (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/;
function isErrorSignature(signature) {
	return errorSignatureRegex.test(signature);
}
function execErrorSignature(signature) {
	return execTyped$1(errorSignatureRegex, signature);
}
var eventSignatureRegex = /^event (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/;
function isEventSignature(signature) {
	return eventSignatureRegex.test(signature);
}
function execEventSignature(signature) {
	return execTyped$1(eventSignatureRegex, signature);
}
var functionSignatureRegex = /^function (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)(?: (?<scope>external|public{1}))?(?: (?<stateMutability>pure|view|nonpayable|payable{1}))?(?: returns\s?\((?<returns>.*?)\))?$/;
function isFunctionSignature(signature) {
	return functionSignatureRegex.test(signature);
}
function execFunctionSignature(signature) {
	return execTyped$1(functionSignatureRegex, signature);
}
var structSignatureRegex = /^struct (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*) \{(?<properties>.*?)\}$/;
function isStructSignature(signature) {
	return structSignatureRegex.test(signature);
}
function execStructSignature(signature) {
	return execTyped$1(structSignatureRegex, signature);
}
var constructorSignatureRegex = /^constructor\((?<parameters>.*?)\)(?:\s(?<stateMutability>payable{1}))?$/;
function isConstructorSignature(signature) {
	return constructorSignatureRegex.test(signature);
}
function execConstructorSignature(signature) {
	return execTyped$1(constructorSignatureRegex, signature);
}
var fallbackSignatureRegex = /^fallback\(\) external(?:\s(?<stateMutability>payable{1}))?$/;
function isFallbackSignature(signature) {
	return fallbackSignatureRegex.test(signature);
}
function execFallbackSignature(signature) {
	return execTyped$1(fallbackSignatureRegex, signature);
}
var receiveSignatureRegex = /^receive\(\) external payable$/;
function isReceiveSignature(signature) {
	return receiveSignatureRegex.test(signature);
}
var eventModifiers = /* @__PURE__ */ new Set(["indexed"]);
var functionModifiers = /* @__PURE__ */ new Set([
	"calldata",
	"memory",
	"storage"
]);
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/errors/abiItem.js
var InvalidAbiItemError = class extends BaseError$2 {
	constructor({ signature }) {
		super("Failed to parse ABI item.", {
			details: `parseAbiItem(${JSON.stringify(signature, null, 2)})`,
			docsPath: "/api/human#parseabiitem-1"
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "InvalidAbiItemError"
		});
	}
};
var UnknownTypeError = class extends BaseError$2 {
	constructor({ type }) {
		super("Unknown type.", { metaMessages: [`Type "${type}" is not a valid ABI type. Perhaps you forgot to include a struct signature?`] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "UnknownTypeError"
		});
	}
};
var UnknownSolidityTypeError = class extends BaseError$2 {
	constructor({ type }) {
		super("Unknown type.", { metaMessages: [`Type "${type}" is not a valid ABI type.`] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "UnknownSolidityTypeError"
		});
	}
};
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/errors/abiParameter.js
var InvalidParameterError = class extends BaseError$2 {
	constructor({ param }) {
		super("Invalid ABI parameter.", { details: param });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "InvalidParameterError"
		});
	}
};
var SolidityProtectedKeywordError = class extends BaseError$2 {
	constructor({ param, name }) {
		super("Invalid ABI parameter.", {
			details: param,
			metaMessages: [`"${name}" is a protected Solidity keyword. More info: https://docs.soliditylang.org/en/latest/cheatsheet.html`]
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "SolidityProtectedKeywordError"
		});
	}
};
var InvalidModifierError = class extends BaseError$2 {
	constructor({ param, type, modifier }) {
		super("Invalid ABI parameter.", {
			details: param,
			metaMessages: [`Modifier "${modifier}" not allowed${type ? ` in "${type}" type` : ""}.`]
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "InvalidModifierError"
		});
	}
};
var InvalidFunctionModifierError = class extends BaseError$2 {
	constructor({ param, type, modifier }) {
		super("Invalid ABI parameter.", {
			details: param,
			metaMessages: [`Modifier "${modifier}" not allowed${type ? ` in "${type}" type` : ""}.`, `Data location can only be specified for array, struct, or mapping types, but "${modifier}" was given.`]
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "InvalidFunctionModifierError"
		});
	}
};
var InvalidAbiTypeParameterError = class extends BaseError$2 {
	constructor({ abiParameter }) {
		super("Invalid ABI parameter.", {
			details: JSON.stringify(abiParameter, null, 2),
			metaMessages: ["ABI parameter type is invalid."]
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "InvalidAbiTypeParameterError"
		});
	}
};
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/errors/signature.js
var InvalidSignatureError = class extends BaseError$2 {
	constructor({ signature, type }) {
		super(`Invalid ${type} signature.`, { details: signature });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "InvalidSignatureError"
		});
	}
};
var UnknownSignatureError = class extends BaseError$2 {
	constructor({ signature }) {
		super("Unknown signature.", { details: signature });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "UnknownSignatureError"
		});
	}
};
var InvalidStructSignatureError = class extends BaseError$2 {
	constructor({ signature }) {
		super("Invalid struct signature.", {
			details: signature,
			metaMessages: ["No properties exist."]
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "InvalidStructSignatureError"
		});
	}
};
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/errors/struct.js
var CircularReferenceError = class extends BaseError$2 {
	constructor({ type }) {
		super("Circular reference detected.", { metaMessages: [`Struct "${type}" is a circular reference.`] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "CircularReferenceError"
		});
	}
};
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/errors/splitParameters.js
var InvalidParenthesisError = class extends BaseError$2 {
	constructor({ current, depth }) {
		super("Unbalanced parentheses.", {
			metaMessages: [`"${current.trim()}" has too many ${depth > 0 ? "opening" : "closing"} parentheses.`],
			details: `Depth "${depth}"`
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "InvalidParenthesisError"
		});
	}
};
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/runtime/cache.js
/**
* Gets {@link parameterCache} cache key namespaced by {@link type} and {@link structs}. This prevents parameters from being accessible to types that don't allow them (e.g. `string indexed foo` not allowed outside of `type: 'event'`) and ensures different struct definitions with the same name are cached separately.
* @param param ABI parameter string
* @param type ABI parameter type
* @param structs Struct definitions to include in cache key
* @returns Cache key for {@link parameterCache}
*/
function getParameterCacheKey(param, type, structs) {
	let structKey = "";
	if (structs) for (const struct of Object.entries(structs)) {
		if (!struct) continue;
		let propertyKey = "";
		for (const property of struct[1]) propertyKey += `[${property.type}${property.name ? `:${property.name}` : ""}]`;
		structKey += `(${struct[0]}{${propertyKey}})`;
	}
	if (type) return `${type}:${param}${structKey}`;
	return `${param}${structKey}`;
}
/**
* Basic cache seeded with common ABI parameter strings.
*
* **Note: When seeding more parameters, make sure you benchmark performance. The current number is the ideal balance between performance and having an already existing cache.**
*/
var parameterCache = /* @__PURE__ */ new Map([
	["address", { type: "address" }],
	["bool", { type: "bool" }],
	["bytes", { type: "bytes" }],
	["bytes32", { type: "bytes32" }],
	["int", { type: "int256" }],
	["int256", { type: "int256" }],
	["string", { type: "string" }],
	["uint", { type: "uint256" }],
	["uint8", { type: "uint8" }],
	["uint16", { type: "uint16" }],
	["uint24", { type: "uint24" }],
	["uint32", { type: "uint32" }],
	["uint64", { type: "uint64" }],
	["uint96", { type: "uint96" }],
	["uint112", { type: "uint112" }],
	["uint160", { type: "uint160" }],
	["uint192", { type: "uint192" }],
	["uint256", { type: "uint256" }],
	["address owner", {
		type: "address",
		name: "owner"
	}],
	["address to", {
		type: "address",
		name: "to"
	}],
	["bool approved", {
		type: "bool",
		name: "approved"
	}],
	["bytes _data", {
		type: "bytes",
		name: "_data"
	}],
	["bytes data", {
		type: "bytes",
		name: "data"
	}],
	["bytes signature", {
		type: "bytes",
		name: "signature"
	}],
	["bytes32 hash", {
		type: "bytes32",
		name: "hash"
	}],
	["bytes32 r", {
		type: "bytes32",
		name: "r"
	}],
	["bytes32 root", {
		type: "bytes32",
		name: "root"
	}],
	["bytes32 s", {
		type: "bytes32",
		name: "s"
	}],
	["string name", {
		type: "string",
		name: "name"
	}],
	["string symbol", {
		type: "string",
		name: "symbol"
	}],
	["string tokenURI", {
		type: "string",
		name: "tokenURI"
	}],
	["uint tokenId", {
		type: "uint256",
		name: "tokenId"
	}],
	["uint8 v", {
		type: "uint8",
		name: "v"
	}],
	["uint256 balance", {
		type: "uint256",
		name: "balance"
	}],
	["uint256 tokenId", {
		type: "uint256",
		name: "tokenId"
	}],
	["uint256 value", {
		type: "uint256",
		name: "value"
	}],
	["event:address indexed from", {
		type: "address",
		name: "from",
		indexed: true
	}],
	["event:address indexed to", {
		type: "address",
		name: "to",
		indexed: true
	}],
	["event:uint indexed tokenId", {
		type: "uint256",
		name: "tokenId",
		indexed: true
	}],
	["event:uint256 indexed tokenId", {
		type: "uint256",
		name: "tokenId",
		indexed: true
	}]
]);
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/runtime/utils.js
function parseSignature(signature, structs = {}) {
	if (isFunctionSignature(signature)) return parseFunctionSignature(signature, structs);
	if (isEventSignature(signature)) return parseEventSignature(signature, structs);
	if (isErrorSignature(signature)) return parseErrorSignature(signature, structs);
	if (isConstructorSignature(signature)) return parseConstructorSignature(signature, structs);
	if (isFallbackSignature(signature)) return parseFallbackSignature(signature);
	if (isReceiveSignature(signature)) return {
		type: "receive",
		stateMutability: "payable"
	};
	throw new UnknownSignatureError({ signature });
}
function parseFunctionSignature(signature, structs = {}) {
	const match = execFunctionSignature(signature);
	if (!match) throw new InvalidSignatureError({
		signature,
		type: "function"
	});
	const inputParams = splitParameters(match.parameters);
	const inputs = [];
	const inputLength = inputParams.length;
	for (let i = 0; i < inputLength; i++) inputs.push(parseAbiParameter(inputParams[i], {
		modifiers: functionModifiers,
		structs,
		type: "function"
	}));
	const outputs = [];
	if (match.returns) {
		const outputParams = splitParameters(match.returns);
		const outputLength = outputParams.length;
		for (let i = 0; i < outputLength; i++) outputs.push(parseAbiParameter(outputParams[i], {
			modifiers: functionModifiers,
			structs,
			type: "function"
		}));
	}
	return {
		name: match.name,
		type: "function",
		stateMutability: match.stateMutability ?? "nonpayable",
		inputs,
		outputs
	};
}
function parseEventSignature(signature, structs = {}) {
	const match = execEventSignature(signature);
	if (!match) throw new InvalidSignatureError({
		signature,
		type: "event"
	});
	const params = splitParameters(match.parameters);
	const abiParameters = [];
	const length = params.length;
	for (let i = 0; i < length; i++) abiParameters.push(parseAbiParameter(params[i], {
		modifiers: eventModifiers,
		structs,
		type: "event"
	}));
	return {
		name: match.name,
		type: "event",
		inputs: abiParameters
	};
}
function parseErrorSignature(signature, structs = {}) {
	const match = execErrorSignature(signature);
	if (!match) throw new InvalidSignatureError({
		signature,
		type: "error"
	});
	const params = splitParameters(match.parameters);
	const abiParameters = [];
	const length = params.length;
	for (let i = 0; i < length; i++) abiParameters.push(parseAbiParameter(params[i], {
		structs,
		type: "error"
	}));
	return {
		name: match.name,
		type: "error",
		inputs: abiParameters
	};
}
function parseConstructorSignature(signature, structs = {}) {
	const match = execConstructorSignature(signature);
	if (!match) throw new InvalidSignatureError({
		signature,
		type: "constructor"
	});
	const params = splitParameters(match.parameters);
	const abiParameters = [];
	const length = params.length;
	for (let i = 0; i < length; i++) abiParameters.push(parseAbiParameter(params[i], {
		structs,
		type: "constructor"
	}));
	return {
		type: "constructor",
		stateMutability: match.stateMutability ?? "nonpayable",
		inputs: abiParameters
	};
}
function parseFallbackSignature(signature) {
	const match = execFallbackSignature(signature);
	if (!match) throw new InvalidSignatureError({
		signature,
		type: "fallback"
	});
	return {
		type: "fallback",
		stateMutability: match.stateMutability ?? "nonpayable"
	};
}
var abiParameterWithoutTupleRegex = /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*(?:\spayable)?)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/;
var abiParameterWithTupleRegex = /^\((?<type>.+?)\)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/;
var dynamicIntegerRegex = /^u?int$/;
function parseAbiParameter(param, options) {
	const parameterCacheKey = getParameterCacheKey(param, options?.type, options?.structs);
	if (parameterCache.has(parameterCacheKey)) return parameterCache.get(parameterCacheKey);
	const isTuple = isTupleRegex.test(param);
	const match = execTyped$1(isTuple ? abiParameterWithTupleRegex : abiParameterWithoutTupleRegex, param);
	if (!match) throw new InvalidParameterError({ param });
	if (match.name && isSolidityKeyword(match.name)) throw new SolidityProtectedKeywordError({
		param,
		name: match.name
	});
	const name = match.name ? { name: match.name } : {};
	const indexed = match.modifier === "indexed" ? { indexed: true } : {};
	const structs = options?.structs ?? {};
	let type;
	let components = {};
	if (isTuple) {
		type = "tuple";
		const params = splitParameters(match.type);
		const components_ = [];
		const length = params.length;
		for (let i = 0; i < length; i++) components_.push(parseAbiParameter(params[i], { structs }));
		components = { components: components_ };
	} else if (match.type in structs) {
		type = "tuple";
		components = { components: structs[match.type] };
	} else if (dynamicIntegerRegex.test(match.type)) type = `${match.type}256`;
	else if (match.type === "address payable") type = "address";
	else {
		type = match.type;
		if (!(options?.type === "struct") && !isSolidityType$2(type)) throw new UnknownSolidityTypeError({ type });
	}
	if (match.modifier) {
		if (!options?.modifiers?.has?.(match.modifier)) throw new InvalidModifierError({
			param,
			type: options?.type,
			modifier: match.modifier
		});
		if (functionModifiers.has(match.modifier) && !isValidDataLocation(type, !!match.array)) throw new InvalidFunctionModifierError({
			param,
			type: options?.type,
			modifier: match.modifier
		});
	}
	const abiParameter = {
		type: `${type}${match.array ?? ""}`,
		...name,
		...indexed,
		...components
	};
	parameterCache.set(parameterCacheKey, abiParameter);
	return abiParameter;
}
function splitParameters(params, result = [], current = "", depth = 0) {
	const length = params.trim().length;
	for (let i = 0; i < length; i++) {
		const char = params[i];
		const tail = params.slice(i + 1);
		switch (char) {
			case ",": return depth === 0 ? splitParameters(tail, [...result, current.trim()]) : splitParameters(tail, result, `${current}${char}`, depth);
			case "(": return splitParameters(tail, result, `${current}${char}`, depth + 1);
			case ")": return splitParameters(tail, result, `${current}${char}`, depth - 1);
			default: return splitParameters(tail, result, `${current}${char}`, depth);
		}
	}
	if (current === "") return result;
	if (depth !== 0) throw new InvalidParenthesisError({
		current,
		depth
	});
	result.push(current.trim());
	return result;
}
function isSolidityType$2(type) {
	return type === "address" || type === "bool" || type === "function" || type === "string" || bytesRegex$2.test(type) || integerRegex$2.test(type);
}
var protectedKeywordsRegex = /^(?:after|alias|anonymous|apply|auto|byte|calldata|case|catch|constant|copyof|default|defined|error|event|external|false|final|function|immutable|implements|in|indexed|inline|internal|let|mapping|match|memory|mutable|null|of|override|partial|private|promise|public|pure|reference|relocatable|return|returns|sizeof|static|storage|struct|super|supports|switch|this|true|try|typedef|typeof|var|view|virtual)$/;
/** @internal */
function isSolidityKeyword(name) {
	return name === "address" || name === "bool" || name === "function" || name === "string" || name === "tuple" || bytesRegex$2.test(name) || integerRegex$2.test(name) || protectedKeywordsRegex.test(name);
}
/** @internal */
function isValidDataLocation(type, isArray) {
	return isArray || type === "bytes" || type === "string" || type === "tuple";
}
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/runtime/structs.js
function parseStructs(signatures) {
	const shallowStructs = {};
	const signaturesLength = signatures.length;
	for (let i = 0; i < signaturesLength; i++) {
		const signature = signatures[i];
		if (!isStructSignature(signature)) continue;
		const match = execStructSignature(signature);
		if (!match) throw new InvalidSignatureError({
			signature,
			type: "struct"
		});
		const properties = match.properties.split(";");
		const components = [];
		const propertiesLength = properties.length;
		for (let k = 0; k < propertiesLength; k++) {
			const trimmed = properties[k].trim();
			if (!trimmed) continue;
			const abiParameter = parseAbiParameter(trimmed, { type: "struct" });
			components.push(abiParameter);
		}
		if (!components.length) throw new InvalidStructSignatureError({ signature });
		shallowStructs[match.name] = components;
	}
	const resolvedStructs = {};
	const entries = Object.entries(shallowStructs);
	const entriesLength = entries.length;
	for (let i = 0; i < entriesLength; i++) {
		const [name, parameters] = entries[i];
		resolvedStructs[name] = resolveStructs(parameters, shallowStructs);
	}
	return resolvedStructs;
}
var typeWithoutTupleRegex = /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*)(?<array>(?:\[\d*?\])+?)?$/;
function resolveStructs(abiParameters = [], structs = {}, ancestors = /* @__PURE__ */ new Set()) {
	const components = [];
	const length = abiParameters.length;
	for (let i = 0; i < length; i++) {
		const abiParameter = abiParameters[i];
		if (isTupleRegex.test(abiParameter.type)) components.push(abiParameter);
		else {
			const match = execTyped$1(typeWithoutTupleRegex, abiParameter.type);
			if (!match?.type) throw new InvalidAbiTypeParameterError({ abiParameter });
			const { array, type } = match;
			if (type in structs) {
				if (ancestors.has(type)) throw new CircularReferenceError({ type });
				components.push({
					...abiParameter,
					type: `tuple${array ?? ""}`,
					components: resolveStructs(structs[type], structs, /* @__PURE__ */ new Set([...ancestors, type]))
				});
			} else if (isSolidityType$2(type)) components.push(abiParameter);
			else throw new UnknownTypeError({ type });
		}
	}
	return components;
}
//#endregion
//#region node_modules/abitype/dist/esm/human-readable/parseAbiItem.js
/**
* Parses human-readable ABI item (e.g. error, event, function) into {@link Abi} item
*
* @param signature - Human-readable ABI item
* @returns Parsed {@link Abi} item
*
* @deprecated Human-readable ABI utilities are moving to Ox.
* Install [`ox`](https://oxlib.sh) and use [`AbiItem.from`](https://oxlib.sh/api/AbiItem/from) instead:
* `import { AbiItem } from 'ox'`.
*
* @example
* const abiItem = parseAbiItem('function balanceOf(address owner) view returns (uint256)')
* //    ^? const abiItem: { name: "balanceOf"; type: "function"; stateMutability: "view";...
*
* @example
* const abiItem = parseAbiItem([
*   //  ^? const abiItem: { name: "foo"; type: "function"; stateMutability: "view"; inputs:...
*   'function foo(Baz bar) view returns (string)',
*   'struct Baz { string name; }',
* ])
*/
function parseAbiItem(signature) {
	let abiItem;
	if (typeof signature === "string") abiItem = parseSignature(signature);
	else {
		const structs = parseStructs(signature);
		const length = signature.length;
		for (let i = 0; i < length; i++) {
			const signature_ = signature[i];
			if (isStructSignature(signature_)) continue;
			abiItem = parseSignature(signature_, structs);
			break;
		}
	}
	if (!abiItem) throw new InvalidAbiItemError({ signature });
	return abiItem;
}
//#endregion
//#region node_modules/ox/_esm/core/version.js
/** @internal */
var version$1 = "0.1.1";
//#endregion
//#region node_modules/ox/_esm/core/internal/errors.js
/** @internal */
function getVersion() {
	return version$1;
}
//#endregion
//#region node_modules/ox/_esm/core/Errors.js
/**
* Base error class inherited by all errors thrown by ox.
*
* @example
* ```ts
* import { Errors } from 'ox'
* throw new Errors.BaseError('An error occurred')
* ```
*/
var BaseError$1 = class BaseError$1 extends Error {
	static setStaticOptions(options) {
		BaseError$1.prototype.docsOrigin = options.docsOrigin;
		BaseError$1.prototype.showVersion = options.showVersion;
		BaseError$1.prototype.version = options.version;
	}
	constructor(shortMessage, options = {}) {
		const details = (() => {
			if (options.cause instanceof BaseError$1) {
				if (options.cause.details) return options.cause.details;
				if (options.cause.shortMessage) return options.cause.shortMessage;
			}
			if (options.cause && "details" in options.cause && typeof options.cause.details === "string") return options.cause.details;
			if (options.cause?.message) return options.cause.message;
			return options.details;
		})();
		const docsPath = (() => {
			if (options.cause instanceof BaseError$1) return options.cause.docsPath || options.docsPath;
			return options.docsPath;
		})();
		const docsBaseUrl = options.docsOrigin ?? BaseError$1.prototype.docsOrigin;
		const docs = `${docsBaseUrl}${docsPath ?? ""}`;
		const showVersion = Boolean(options.version ?? BaseError$1.prototype.showVersion);
		const version = options.version ?? BaseError$1.prototype.version;
		const message = [
			shortMessage || "An error occurred.",
			...options.metaMessages ? ["", ...options.metaMessages] : [],
			...details || docsPath || showVersion ? [
				"",
				details ? `Details: ${details}` : void 0,
				docsPath ? `See: ${docs}` : void 0,
				showVersion ? `Version: ${version}` : void 0
			] : []
		].filter((x) => typeof x === "string").join("\n");
		super(message, options.cause ? { cause: options.cause } : void 0);
		Object.defineProperty(this, "details", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "docs", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "docsOrigin", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "docsPath", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "shortMessage", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "showVersion", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "version", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "cause", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "BaseError"
		});
		this.cause = options.cause;
		this.details = details;
		this.docs = docs;
		this.docsOrigin = docsBaseUrl;
		this.docsPath = docsPath;
		this.shortMessage = shortMessage;
		this.showVersion = showVersion;
		this.version = version;
	}
	walk(fn) {
		return walk$1(this, fn);
	}
};
Object.defineProperty(BaseError$1, "defaultStaticOptions", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: {
		docsOrigin: "https://oxlib.sh",
		showVersion: false,
		version: `ox@${getVersion()}`
	}
});
(() => {
	BaseError$1.setStaticOptions(BaseError$1.defaultStaticOptions);
})();
/** @internal */
function walk$1(err, fn) {
	if (fn?.(err)) return err;
	if (err && typeof err === "object" && "cause" in err && err.cause) return walk$1(err.cause, fn);
	return fn ? null : err;
}
//#endregion
//#region node_modules/ox/_esm/core/internal/bytes.js
/** @internal */
function assertSize$2(bytes, size_) {
	if (size$2(bytes) > size_) throw new SizeOverflowError$1({
		givenSize: size$2(bytes),
		maxSize: size_
	});
}
/** @internal */
function assertStartOffset$2(value, start) {
	if (typeof start === "number" && start > 0 && start > size$2(value) - 1) throw new SliceOffsetOutOfBoundsError$1({
		offset: start,
		position: "start",
		size: size$2(value)
	});
}
/** @internal */
function assertEndOffset$2(value, start, end) {
	if (typeof start === "number" && typeof end === "number" && size$2(value) !== end - start) throw new SliceOffsetOutOfBoundsError$1({
		offset: end,
		position: "end",
		size: size$2(value)
	});
}
/** @internal */
var charCodeMap$1 = {
	zero: 48,
	nine: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
/** @internal */
function charCodeToBase16$1(char) {
	if (char >= charCodeMap$1.zero && char <= charCodeMap$1.nine) return char - charCodeMap$1.zero;
	if (char >= charCodeMap$1.A && char <= charCodeMap$1.F) return char - (charCodeMap$1.A - 10);
	if (char >= charCodeMap$1.a && char <= charCodeMap$1.f) return char - (charCodeMap$1.a - 10);
}
/** @internal */
function pad$2(bytes, options = {}) {
	const { dir, size = 32 } = options;
	if (size === 0) return bytes;
	if (bytes.length > size) throw new SizeExceedsPaddingSizeError$1({
		size: bytes.length,
		targetSize: size,
		type: "Bytes"
	});
	const paddedBytes = new Uint8Array(size);
	for (let i = 0; i < size; i++) {
		const padEnd = dir === "right";
		paddedBytes[padEnd ? i : size - i - 1] = bytes[padEnd ? i : bytes.length - i - 1];
	}
	return paddedBytes;
}
/** @internal */
function trim$1(value, options = {}) {
	const { dir = "left" } = options;
	let data = value;
	let sliceLength = 0;
	for (let i = 0; i < data.length - 1; i++) if (data[dir === "left" ? i : data.length - i - 1].toString() === "0") sliceLength++;
	else break;
	data = dir === "left" ? data.slice(sliceLength) : data.slice(0, data.length - sliceLength);
	return data;
}
//#endregion
//#region node_modules/ox/_esm/core/internal/hex.js
/** @internal */
function assertSize$1(hex, size_) {
	if (size$3(hex) > size_) throw new SizeOverflowError$2({
		givenSize: size$3(hex),
		maxSize: size_
	});
}
/** @internal */
function assertStartOffset$1(value, start) {
	if (typeof start === "number" && start > 0 && start > size$3(value) - 1) throw new SliceOffsetOutOfBoundsError$2({
		offset: start,
		position: "start",
		size: size$3(value)
	});
}
/** @internal */
function assertEndOffset$1(value, start, end) {
	if (typeof start === "number" && typeof end === "number" && size$3(value) !== end - start) throw new SliceOffsetOutOfBoundsError$2({
		offset: end,
		position: "end",
		size: size$3(value)
	});
}
/** @internal */
function pad$1(hex_, options = {}) {
	const { dir, size = 32 } = options;
	if (size === 0) return hex_;
	const hex = hex_.replace("0x", "");
	if (hex.length > size * 2) throw new SizeExceedsPaddingSizeError$2({
		size: Math.ceil(hex.length / 2),
		targetSize: size,
		type: "Hex"
	});
	return `0x${hex[dir === "right" ? "padEnd" : "padStart"](size * 2, "0")}`;
}
//#endregion
//#region node_modules/ox/_esm/core/Json.js
var bigIntSuffix = "#__bigint";
/**
* Stringifies a value to its JSON representation, with support for `bigint`.
*
* @example
* ```ts twoslash
* import { Json } from 'ox'
*
* const json = Json.stringify({
*   foo: 'bar',
*   baz: 69420694206942069420694206942069420694206942069420n,
* })
* // @log: '{"foo":"bar","baz":"69420694206942069420694206942069420694206942069420#__bigint"}'
* ```
*
* @param value - The value to stringify.
* @param replacer - A function that transforms the results. It is passed the key and value of the property, and must return the value to be used in the JSON string. If this function returns `undefined`, the property is not included in the resulting JSON string.
* @param space - A string or number that determines the indentation of the JSON string. If it is a number, it indicates the number of spaces to use as indentation; if it is a string (e.g. `'\t'`), it uses the string as the indentation character.
* @returns The JSON string.
*/
function stringify$1(value, replacer, space) {
	return JSON.stringify(value, (key, value) => {
		if (typeof replacer === "function") return replacer(key, value);
		if (typeof value === "bigint") return value.toString() + bigIntSuffix;
		return value;
	}, space);
}
//#endregion
//#region node_modules/ox/_esm/core/Hex.js
var encoder$3 = /*#__PURE__*/ new TextEncoder();
var hexes$1 = /*#__PURE__*/ Array.from({ length: 256 }, (_v, i) => i.toString(16).padStart(2, "0"));
var hexRegex = /^0x[0-9a-fA-F]*$/;
/**
* Asserts if the given value is {@link ox#Hex.Hex}.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.assert('abc')
* // @error: InvalidHexValueTypeError:
* // @error: Value `"abc"` of type `string` is an invalid hex type.
* // @error: Hex types must be represented as `"0x\${string}"`.
* ```
*
* @param value - The value to assert.
* @param options - Options.
*/
function assert$5(value, options = {}) {
	const { even = false, strict = false } = options;
	if (!value) throw new InvalidHexTypeError(value);
	if (typeof value !== "string") throw new InvalidHexTypeError(value);
	if (strict) {
		if (!hexRegex.test(value)) throw new InvalidHexValueError$1(value);
	}
	if (!value.startsWith("0x")) throw new InvalidHexValueError$1(value);
	if (even && value.length % 2 !== 0) throw new InvalidLengthError(value);
}
/**
* Concatenates two or more {@link ox#Hex.Hex}.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.concat('0x123', '0x456')
* // @log: '0x123456'
* ```
*
* @param values - The {@link ox#Hex.Hex} values to concatenate.
* @returns The concatenated {@link ox#Hex.Hex} value.
*/
function concat$2(...values) {
	return `0x${values.reduce((acc, x) => acc + x.replace("0x", ""), "")}`;
}
/**
* Instantiates a {@link ox#Hex.Hex} value from a hex string or {@link ox#Bytes.Bytes} value.
*
* :::tip
*
* To instantiate from a **Boolean**, **String**, or **Number**, use one of the following:
*
* - `Hex.fromBoolean`
*
* - `Hex.fromString`
*
* - `Hex.fromNumber`
*
* :::
*
* @example
* ```ts twoslash
* import { Bytes, Hex } from 'ox'
*
* Hex.from('0x48656c6c6f20576f726c6421')
* // @log: '0x48656c6c6f20576f726c6421'
*
* Hex.from(Bytes.from([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33]))
* // @log: '0x48656c6c6f20576f726c6421'
* ```
*
* @param value - The {@link ox#Bytes.Bytes} value to encode.
* @returns The encoded {@link ox#Hex.Hex} value.
*/
function from$6(value) {
	if (value instanceof Uint8Array) return fromBytes$1(value);
	if (Array.isArray(value)) return fromBytes$1(new Uint8Array(value));
	return value;
}
/**
* Encodes a boolean into a {@link ox#Hex.Hex} value.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.fromBoolean(true)
* // @log: '0x1'
*
* Hex.fromBoolean(false)
* // @log: '0x0'
*
* Hex.fromBoolean(true, { size: 32 })
* // @log: '0x0000000000000000000000000000000000000000000000000000000000000001'
* ```
*
* @param value - The boolean value to encode.
* @param options - Options.
* @returns The encoded {@link ox#Hex.Hex} value.
*/
function fromBoolean(value, options = {}) {
	const hex = `0x${Number(value)}`;
	if (typeof options.size === "number") {
		assertSize$1(hex, options.size);
		return padLeft$1(hex, options.size);
	}
	return hex;
}
/**
* Encodes a {@link ox#Bytes.Bytes} value into a {@link ox#Hex.Hex} value.
*
* @example
* ```ts twoslash
* import { Bytes, Hex } from 'ox'
*
* Hex.fromBytes(Bytes.from([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33]))
* // @log: '0x48656c6c6f20576f726c6421'
* ```
*
* @param value - The {@link ox#Bytes.Bytes} value to encode.
* @param options - Options.
* @returns The encoded {@link ox#Hex.Hex} value.
*/
function fromBytes$1(value, options = {}) {
	let string = "";
	for (let i = 0; i < value.length; i++) string += hexes$1[value[i]];
	const hex = `0x${string}`;
	if (typeof options.size === "number") {
		assertSize$1(hex, options.size);
		return padRight$1(hex, options.size);
	}
	return hex;
}
/**
* Encodes a number or bigint into a {@link ox#Hex.Hex} value.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.fromNumber(420)
* // @log: '0x1a4'
*
* Hex.fromNumber(420, { size: 32 })
* // @log: '0x00000000000000000000000000000000000000000000000000000000000001a4'
* ```
*
* @param value - The number or bigint value to encode.
* @param options - Options.
* @returns The encoded {@link ox#Hex.Hex} value.
*/
function fromNumber$1(value, options = {}) {
	const { signed, size } = options;
	const value_ = BigInt(value);
	let maxValue;
	if (size) {
		if (signed) maxValue = (1n << BigInt(size) * 8n - 1n) - 1n;
		else maxValue = 2n ** (BigInt(size) * 8n) - 1n;
	} else if (typeof value === "number") maxValue = BigInt(Number.MAX_SAFE_INTEGER);
	const minValue = size && typeof maxValue === "bigint" && signed ? -maxValue - 1n : 0;
	if (maxValue && value_ > maxValue || value_ < minValue) {
		const suffix = typeof value === "bigint" ? "n" : "";
		throw new IntegerOutOfRangeError$1({
			max: maxValue ? `${maxValue}${suffix}` : void 0,
			min: `${minValue}${suffix}`,
			signed,
			size,
			value: `${value}${suffix}`
		});
	}
	const hex = `0x${(signed && value_ < 0 ? BigInt.asUintN(size * 8, BigInt(value_)) : value_).toString(16)}`;
	if (size) return padLeft$1(hex, size);
	return hex;
}
/**
* Encodes a string into a {@link ox#Hex.Hex} value.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
* Hex.fromString('Hello World!')
* // '0x48656c6c6f20576f726c6421'
*
* Hex.fromString('Hello World!', { size: 32 })
* // '0x48656c6c6f20576f726c64210000000000000000000000000000000000000000'
* ```
*
* @param value - The string value to encode.
* @param options - Options.
* @returns The encoded {@link ox#Hex.Hex} value.
*/
function fromString$1(value, options = {}) {
	return fromBytes$1(encoder$3.encode(value), options);
}
/**
* Pads a {@link ox#Hex.Hex} value to the left with zero bytes until it reaches the given `size` (default: 32 bytes).
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.padLeft('0x1234', 4)
* // @log: '0x00001234'
* ```
*
* @param value - The {@link ox#Hex.Hex} value to pad.
* @param size - The size (in bytes) of the output hex value.
* @returns The padded {@link ox#Hex.Hex} value.
*/
function padLeft$1(value, size) {
	return pad$1(value, {
		dir: "left",
		size
	});
}
/**
* Pads a {@link ox#Hex.Hex} value to the right with zero bytes until it reaches the given `size` (default: 32 bytes).
*
* @example
* ```ts
* import { Hex } from 'ox'
*
* Hex.padRight('0x1234', 4)
* // @log: '0x12340000'
* ```
*
* @param value - The {@link ox#Hex.Hex} value to pad.
* @param size - The size (in bytes) of the output hex value.
* @returns The padded {@link ox#Hex.Hex} value.
*/
function padRight$1(value, size) {
	return pad$1(value, {
		dir: "right",
		size
	});
}
/**
* Returns a section of a {@link ox#Bytes.Bytes} value given a start/end bytes offset.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.slice('0x0123456789', 1, 4)
* // @log: '0x234567'
* ```
*
* @param value - The {@link ox#Hex.Hex} value to slice.
* @param start - The start offset (in bytes).
* @param end - The end offset (in bytes).
* @param options - Options.
* @returns The sliced {@link ox#Hex.Hex} value.
*/
function slice$2(value, start, end, options = {}) {
	const { strict } = options;
	assertStartOffset$1(value, start);
	const value_ = `0x${value.replace("0x", "").slice((start ?? 0) * 2, (end ?? value.length) * 2)}`;
	if (strict) assertEndOffset$1(value_, start, end);
	return value_;
}
/**
* Retrieves the size of a {@link ox#Hex.Hex} value (in bytes).
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.size('0xdeadbeef')
* // @log: 4
* ```
*
* @param value - The {@link ox#Hex.Hex} value to get the size of.
* @returns The size of the {@link ox#Hex.Hex} value (in bytes).
*/
function size$3(value) {
	return Math.ceil((value.length - 2) / 2);
}
/**
* Decodes a {@link ox#Hex.Hex} value into a BigInt.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.toBigInt('0x1a4')
* // @log: 420n
*
* Hex.toBigInt('0x00000000000000000000000000000000000000000000000000000000000001a4', { size: 32 })
* // @log: 420n
* ```
*
* @param hex - The {@link ox#Hex.Hex} value to decode.
* @param options - Options.
* @returns The decoded BigInt.
*/
function toBigInt$1(hex, options = {}) {
	const { signed } = options;
	if (options.size) assertSize$1(hex, options.size);
	const value = BigInt(hex);
	if (!signed) return value;
	const max_unsigned = (1n << BigInt(size$3(hex)) * 8n) - 1n;
	if (value <= max_unsigned >> 1n) return value;
	return value - max_unsigned - 1n;
}
/**
* Decodes a {@link ox#Hex.Hex} value into a number.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.toNumber('0x1a4')
* // @log: 420
*
* Hex.toNumber('0x00000000000000000000000000000000000000000000000000000000000001a4', { size: 32 })
* // @log: 420
* ```
*
* @param hex - The {@link ox#Hex.Hex} value to decode.
* @param options - Options.
* @returns The decoded number.
*/
function toNumber$1(hex, options = {}) {
	const { signed, size } = options;
	if (!signed && !size) return Number(hex);
	return Number(toBigInt$1(hex, options));
}
/**
* Checks if the given value is {@link ox#Hex.Hex}.
*
* @example
* ```ts twoslash
* import { Bytes, Hex } from 'ox'
*
* Hex.validate('0xdeadbeef')
* // @log: true
*
* Hex.validate(Bytes.from([1, 2, 3]))
* // @log: false
* ```
*
* @param value - The value to check.
* @param options - Options.
* @returns `true` if the value is a {@link ox#Hex.Hex}, `false` otherwise.
*/
function validate$2(value, options = {}) {
	const { even = false, strict = false } = options;
	try {
		assert$5(value, {
			even,
			strict
		});
		return true;
	} catch {
		return false;
	}
}
/**
* Thrown when the provided integer is out of range, and cannot be represented as a hex value.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.fromNumber(420182738912731283712937129)
* // @error: Hex.IntegerOutOfRangeError: Number \`4.2018273891273126e+26\` is not in safe unsigned integer range (`0` to `9007199254740991`)
* ```
*/
var IntegerOutOfRangeError$1 = class extends BaseError$1 {
	constructor({ max, min, signed, size, value }) {
		super(`Number \`${value}\` is not in safe${size ? ` ${size * 8}-bit` : ""}${signed ? " signed" : " unsigned"} integer range ${max ? `(\`${min}\` to \`${max}\`)` : `(above \`${min}\`)`}`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.IntegerOutOfRangeError"
		});
	}
};
/**
* Thrown when the provided value is not a valid hex type.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.assert(1)
* // @error: Hex.InvalidHexTypeError: Value `1` of type `number` is an invalid hex type.
* ```
*/
var InvalidHexTypeError = class extends BaseError$1 {
	constructor(value) {
		super(`Value \`${typeof value === "object" ? stringify$1(value) : value}\` of type \`${typeof value}\` is an invalid hex type.`, { metaMessages: ["Hex types must be represented as `\"0x${string}\"`."] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.InvalidHexTypeError"
		});
	}
};
/**
* Thrown when the provided hex value is invalid.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.assert('0x0123456789abcdefg')
* // @error: Hex.InvalidHexValueError: Value `0x0123456789abcdefg` is an invalid hex value.
* // @error: Hex values must start with `"0x"` and contain only hexadecimal characters (0-9, a-f, A-F).
* ```
*/
var InvalidHexValueError$1 = class extends BaseError$1 {
	constructor(value) {
		super(`Value \`${value}\` is an invalid hex value.`, { metaMessages: ["Hex values must start with `\"0x\"` and contain only hexadecimal characters (0-9, a-f, A-F)."] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.InvalidHexValueError"
		});
	}
};
/**
* Thrown when the provided hex value is an odd length.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.fromHex('0xabcde')
* // @error: Hex.InvalidLengthError: Hex value `"0xabcde"` is an odd length (5 nibbles).
* ```
*/
var InvalidLengthError = class extends BaseError$1 {
	constructor(value) {
		super(`Hex value \`"${value}"\` is an odd length (${value.length - 2} nibbles).`, { metaMessages: ["It must be an even length."] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.InvalidLengthError"
		});
	}
};
/**
* Thrown when the size of the value exceeds the expected max size.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.fromString('Hello World!', { size: 8 })
* // @error: Hex.SizeOverflowError: Size cannot exceed `8` bytes. Given size: `12` bytes.
* ```
*/
var SizeOverflowError$2 = class extends BaseError$1 {
	constructor({ givenSize, maxSize }) {
		super(`Size cannot exceed \`${maxSize}\` bytes. Given size: \`${givenSize}\` bytes.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.SizeOverflowError"
		});
	}
};
/**
* Thrown when the slice offset exceeds the bounds of the value.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.slice('0x0123456789', 6)
* // @error: Hex.SliceOffsetOutOfBoundsError: Slice starting at offset `6` is out-of-bounds (size: `5`).
* ```
*/
var SliceOffsetOutOfBoundsError$2 = class extends BaseError$1 {
	constructor({ offset, position, size }) {
		super(`Slice ${position === "start" ? "starting" : "ending"} at offset \`${offset}\` is out-of-bounds (size: \`${size}\`).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.SliceOffsetOutOfBoundsError"
		});
	}
};
/**
* Thrown when the size of the value exceeds the pad size.
*
* @example
* ```ts twoslash
* import { Hex } from 'ox'
*
* Hex.padLeft('0x1a4e12a45a21323123aaa87a897a897a898a6567a578a867a98778a667a85a875a87a6a787a65a675a6a9', 32)
* // @error: Hex.SizeExceedsPaddingSizeError: Hex size (`43`) exceeds padding size (`32`).
* ```
*/
var SizeExceedsPaddingSizeError$2 = class extends BaseError$1 {
	constructor({ size, targetSize, type }) {
		super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} size (\`${size}\`) exceeds padding size (\`${targetSize}\`).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Hex.SizeExceedsPaddingSizeError"
		});
	}
};
//#endregion
//#region node_modules/ox/_esm/core/Bytes.js
var decoder = /*#__PURE__*/ new TextDecoder();
var encoder$2 = /*#__PURE__*/ new TextEncoder();
/**
* Asserts if the given value is {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.assert('abc')
* // @error: Bytes.InvalidBytesTypeError:
* // @error: Value `"abc"` of type `string` is an invalid Bytes value.
* // @error: Bytes values must be of type `Uint8Array`.
* ```
*
* @param value - Value to assert.
*/
function assert$4(value) {
	if (value instanceof Uint8Array) return;
	if (!value) throw new InvalidBytesTypeError(value);
	if (typeof value !== "object") throw new InvalidBytesTypeError(value);
	if (!("BYTES_PER_ELEMENT" in value)) throw new InvalidBytesTypeError(value);
	if (value.BYTES_PER_ELEMENT !== 1 || value.constructor.name !== "Uint8Array") throw new InvalidBytesTypeError(value);
}
/**
* Concatenates two or more {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const bytes = Bytes.concat(
*   Bytes.from([1]),
*   Bytes.from([69]),
*   Bytes.from([420, 69]),
* )
* // @log: Uint8Array [ 1, 69, 420, 69 ]
* ```
*
* @param values - Values to concatenate.
* @returns Concatenated {@link ox#Bytes.Bytes}.
*/
function concat$1(...values) {
	let length = 0;
	for (const arr of values) length += arr.length;
	const result = new Uint8Array(length);
	for (let i = 0, index = 0; i < values.length; i++) {
		const arr = values[i];
		result.set(arr, index);
		index += arr.length;
	}
	return result;
}
/**
* Instantiates a {@link ox#Bytes.Bytes} value from a `Uint8Array`, a hex string, or an array of unsigned 8-bit integers.
*
* :::tip
*
* To instantiate from a **Boolean**, **String**, or **Number**, use one of the following:
*
* - `Bytes.fromBoolean`
*
* - `Bytes.fromString`
*
* - `Bytes.fromNumber`
*
* :::
*
* @example
* ```ts twoslash
* // @noErrors
* import { Bytes } from 'ox'
*
* const data = Bytes.from([255, 124, 5, 4])
* // @log: Uint8Array([255, 124, 5, 4])
*
* const data = Bytes.from('0xdeadbeef')
* // @log: Uint8Array([222, 173, 190, 239])
* ```
*
* @param value - Value to convert.
* @returns A {@link ox#Bytes.Bytes} instance.
*/
function from$5(value) {
	if (value instanceof Uint8Array) return value;
	if (typeof value === "string") return fromHex$1(value);
	return fromArray(value);
}
/**
* Converts an array of unsigned 8-bit integers into {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromArray([255, 124, 5, 4])
* // @log: Uint8Array([255, 124, 5, 4])
* ```
*
* @param value - Value to convert.
* @returns A {@link ox#Bytes.Bytes} instance.
*/
function fromArray(value) {
	return value instanceof Uint8Array ? value : new Uint8Array(value);
}
/**
* Encodes a {@link ox#Hex.Hex} value into {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromHex('0x48656c6c6f20776f726c6421')
* // @log: Uint8Array([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33])
* ```
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromHex('0x48656c6c6f20776f726c6421', { size: 32 })
* // @log: Uint8Array([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
* ```
*
* @param value - {@link ox#Hex.Hex} value to encode.
* @param options - Encoding options.
* @returns Encoded {@link ox#Bytes.Bytes}.
*/
function fromHex$1(value, options = {}) {
	const { size } = options;
	let hexString = value.slice(2);
	if (hexString.length % 2) hexString = `0${hexString}`;
	if (size) {
		assertSize$1(value, size);
		hexString = hexString.padEnd(size * 2, "0");
	}
	const length = hexString.length / 2;
	const bytes = new Uint8Array(length);
	for (let index = 0, j = 0; index < length; index++) {
		const nibbleLeft = charCodeToBase16$1(hexString.charCodeAt(j++));
		const nibbleRight = charCodeToBase16$1(hexString.charCodeAt(j++));
		if (nibbleLeft === void 0 || nibbleRight === void 0) throw new BaseError$1(`Invalid byte sequence ("${hexString[j - 2]}${hexString[j - 1]}" in "${hexString}").`);
		bytes[index] = nibbleLeft << 4 | nibbleRight;
	}
	return bytes;
}
/**
* Encodes a number value into {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromNumber(420)
* // @log: Uint8Array([1, 164])
* ```
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromNumber(420, { size: 4 })
* // @log: Uint8Array([0, 0, 1, 164])
* ```
*
* @param value - Number value to encode.
* @param options - Encoding options.
* @returns Encoded {@link ox#Bytes.Bytes}.
*/
function fromNumber(value, options) {
	return fromHex$1(fromNumber$1(value, options));
}
/**
* Encodes a string into {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromString('Hello world!')
* // @log: Uint8Array([72, 101, 108, 108, 111, 32, 119, 111, 114, 108, 100, 33])
* ```
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.fromString('Hello world!', { size: 32 })
* // @log: Uint8Array([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
* ```
*
* @param value - String to encode.
* @param options - Encoding options.
* @returns Encoded {@link ox#Bytes.Bytes}.
*/
function fromString(value, options = {}) {
	const { size } = options;
	const bytes = encoder$2.encode(value);
	if (typeof size === "number") {
		assertSize$2(bytes, size);
		return padRight(bytes, size);
	}
	return bytes;
}
/**
* Pads a {@link ox#Bytes.Bytes} value to the left with zero bytes until it reaches the given `size` (default: 32 bytes).
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.padLeft(Bytes.from([1]), 4)
* // @log: Uint8Array([0, 0, 0, 1])
* ```
*
* @param value - {@link ox#Bytes.Bytes} value to pad.
* @param size - Size to pad the {@link ox#Bytes.Bytes} value to.
* @returns Padded {@link ox#Bytes.Bytes} value.
*/
function padLeft(value, size) {
	return pad$2(value, {
		dir: "left",
		size
	});
}
/**
* Pads a {@link ox#Bytes.Bytes} value to the right with zero bytes until it reaches the given `size` (default: 32 bytes).
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.padRight(Bytes.from([1]), 4)
* // @log: Uint8Array([1, 0, 0, 0])
* ```
*
* @param value - {@link ox#Bytes.Bytes} value to pad.
* @param size - Size to pad the {@link ox#Bytes.Bytes} value to.
* @returns Padded {@link ox#Bytes.Bytes} value.
*/
function padRight(value, size) {
	return pad$2(value, {
		dir: "right",
		size
	});
}
/**
* Retrieves the size of a {@link ox#Bytes.Bytes} value.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.size(Bytes.from([1, 2, 3, 4]))
* // @log: 4
* ```
*
* @param value - {@link ox#Bytes.Bytes} value.
* @returns Size of the {@link ox#Bytes.Bytes} value.
*/
function size$2(value) {
	return value.length;
}
/**
* Returns a section of a {@link ox#Bytes.Bytes} value given a start/end bytes offset.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.slice(
*   Bytes.from([1, 2, 3, 4, 5, 6, 7, 8, 9]),
*   1,
*   4,
* )
* // @log: Uint8Array([2, 3, 4])
* ```
*
* @param value - The {@link ox#Bytes.Bytes} value.
* @param start - Start offset.
* @param end - End offset.
* @param options - Slice options.
* @returns Sliced {@link ox#Bytes.Bytes} value.
*/
function slice$1(value, start, end, options = {}) {
	const { strict } = options;
	assertStartOffset$2(value, start);
	const value_ = value.slice(start, end);
	if (strict) assertEndOffset$2(value_, start, end);
	return value_;
}
/**
* Decodes a {@link ox#Bytes.Bytes} into a bigint.
*
* @example
* ```ts
* import { Bytes } from 'ox'
*
* Bytes.toBigInt(Bytes.from([1, 164]))
* // @log: 420n
* ```
*
* @param bytes - The {@link ox#Bytes.Bytes} to decode.
* @param options - Decoding options.
* @returns Decoded bigint.
*/
function toBigInt(bytes, options = {}) {
	const { size } = options;
	if (typeof size !== "undefined") assertSize$2(bytes, size);
	return toBigInt$1(fromBytes$1(bytes, options), options);
}
/**
* Decodes a {@link ox#Bytes.Bytes} into a boolean.
*
* @example
* ```ts
* import { Bytes } from 'ox'
*
* Bytes.toBoolean(Bytes.from([1]))
* // @log: true
* ```
*
* @param bytes - The {@link ox#Bytes.Bytes} to decode.
* @param options - Decoding options.
* @returns Decoded boolean.
*/
function toBoolean(bytes, options = {}) {
	const { size } = options;
	let bytes_ = bytes;
	if (typeof size !== "undefined") {
		assertSize$2(bytes_, size);
		bytes_ = trimLeft(bytes_);
	}
	if (bytes_.length > 1 || bytes_[0] > 1) throw new InvalidBytesBooleanError$1(bytes_);
	return Boolean(bytes_[0]);
}
/**
* Encodes a {@link ox#Bytes.Bytes} value into a {@link ox#Hex.Hex} value.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.toHex(Bytes.from([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33]))
* // '0x48656c6c6f20576f726c6421'
* ```
*
* @param value - The {@link ox#Bytes.Bytes} to decode.
* @param options - Options.
* @returns Decoded {@link ox#Hex.Hex} value.
*/
function toHex$3(value, options = {}) {
	return fromBytes$1(value, options);
}
/**
* Decodes a {@link ox#Bytes.Bytes} into a number.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.toNumber(Bytes.from([1, 164]))
* // @log: 420
* ```
*/
function toNumber(bytes, options = {}) {
	const { size } = options;
	if (typeof size !== "undefined") assertSize$2(bytes, size);
	return toNumber$1(fromBytes$1(bytes, options), options);
}
/**
* Decodes a {@link ox#Bytes.Bytes} into a string.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* const data = Bytes.toString(Bytes.from([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33]))
* // @log: 'Hello world'
* ```
*
* @param bytes - The {@link ox#Bytes.Bytes} to decode.
* @param options - Options.
* @returns Decoded string.
*/
function toString(bytes, options = {}) {
	const { size } = options;
	let bytes_ = bytes;
	if (typeof size !== "undefined") {
		assertSize$2(bytes_, size);
		bytes_ = trimRight(bytes_);
	}
	return decoder.decode(bytes_);
}
/**
* Trims leading zeros from a {@link ox#Bytes.Bytes} value.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.trimLeft(Bytes.from([0, 0, 0, 0, 1, 2, 3]))
* // @log: Uint8Array([1, 2, 3])
* ```
*
* @param value - {@link ox#Bytes.Bytes} value.
* @returns Trimmed {@link ox#Bytes.Bytes} value.
*/
function trimLeft(value) {
	return trim$1(value, { dir: "left" });
}
/**
* Trims trailing zeros from a {@link ox#Bytes.Bytes} value.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.trimRight(Bytes.from([1, 2, 3, 0, 0, 0, 0]))
* // @log: Uint8Array([1, 2, 3])
* ```
*
* @param value - {@link ox#Bytes.Bytes} value.
* @returns Trimmed {@link ox#Bytes.Bytes} value.
*/
function trimRight(value) {
	return trim$1(value, { dir: "right" });
}
/**
* Checks if the given value is {@link ox#Bytes.Bytes}.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.validate('0x')
* // @log: false
*
* Bytes.validate(Bytes.from([1, 2, 3]))
* // @log: true
* ```
*
* @param value - Value to check.
* @returns `true` if the value is {@link ox#Bytes.Bytes}, otherwise `false`.
*/
function validate$1(value) {
	try {
		assert$4(value);
		return true;
	} catch {
		return false;
	}
}
/**
* Thrown when the bytes value cannot be represented as a boolean.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.toBoolean(Bytes.from([5]))
* // @error: Bytes.InvalidBytesBooleanError: Bytes value `[5]` is not a valid boolean.
* // @error: The bytes array must contain a single byte of either a `0` or `1` value.
* ```
*/
var InvalidBytesBooleanError$1 = class extends BaseError$1 {
	constructor(bytes) {
		super(`Bytes value \`${bytes}\` is not a valid boolean.`, { metaMessages: ["The bytes array must contain a single byte of either a `0` or `1` value."] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Bytes.InvalidBytesBooleanError"
		});
	}
};
/**
* Thrown when a value cannot be converted to bytes.
*
* @example
* ```ts twoslash
* // @noErrors
* import { Bytes } from 'ox'
*
* Bytes.from('foo')
* // @error: Bytes.InvalidBytesTypeError: Value `foo` of type `string` is an invalid Bytes value.
* ```
*/
var InvalidBytesTypeError = class extends BaseError$1 {
	constructor(value) {
		super(`Value \`${typeof value === "object" ? stringify$1(value) : value}\` of type \`${typeof value}\` is an invalid Bytes value.`, { metaMessages: ["Bytes values must be of type `Bytes`."] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Bytes.InvalidBytesTypeError"
		});
	}
};
/**
* Thrown when a size exceeds the maximum allowed size.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.fromString('Hello World!', { size: 8 })
* // @error: Bytes.SizeOverflowError: Size cannot exceed `8` bytes. Given size: `12` bytes.
* ```
*/
var SizeOverflowError$1 = class extends BaseError$1 {
	constructor({ givenSize, maxSize }) {
		super(`Size cannot exceed \`${maxSize}\` bytes. Given size: \`${givenSize}\` bytes.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Bytes.SizeOverflowError"
		});
	}
};
/**
* Thrown when a slice offset is out-of-bounds.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.slice(Bytes.from([1, 2, 3]), 4)
* // @error: Bytes.SliceOffsetOutOfBoundsError: Slice starting at offset `4` is out-of-bounds (size: `3`).
* ```
*/
var SliceOffsetOutOfBoundsError$1 = class extends BaseError$1 {
	constructor({ offset, position, size }) {
		super(`Slice ${position === "start" ? "starting" : "ending"} at offset \`${offset}\` is out-of-bounds (size: \`${size}\`).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Bytes.SliceOffsetOutOfBoundsError"
		});
	}
};
/**
* Thrown when a the padding size exceeds the maximum allowed size.
*
* @example
* ```ts twoslash
* import { Bytes } from 'ox'
*
* Bytes.padLeft(Bytes.fromString('Hello World!'), 8)
* // @error: [Bytes.SizeExceedsPaddingSizeError: Bytes size (`12`) exceeds padding size (`8`).
* ```
*/
var SizeExceedsPaddingSizeError$1 = class extends BaseError$1 {
	constructor({ size, targetSize, type }) {
		super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} size (\`${size}\`) exceeds padding size (\`${targetSize}\`).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Bytes.SizeExceedsPaddingSizeError"
		});
	}
};
//#endregion
//#region node_modules/ox/_esm/core/Hash.js
/**
* Calculates the [Keccak256](https://en.wikipedia.org/wiki/SHA-3) hash of a {@link ox#Bytes.Bytes} or {@link ox#Hex.Hex} value.
*
* This function is a re-export of `keccak_256` from [`@noble/hashes`](https://github.com/paulmillr/noble-hashes), an audited & minimal JS hashing library.
*
* @example
* ```ts twoslash
* import { Hash } from 'ox'
*
* Hash.keccak256('0xdeadbeef')
* // @log: '0xd4fd4e189132273036449fc9e11198c739161b4c0116a9a2dccdfa1c492006f1'
* ```
*
* @example
* ### Calculate Hash of a String
*
* ```ts twoslash
* import { Hash, Hex } from 'ox'
*
* Hash.keccak256(Hex.fromString('hello world'))
* // @log: '0x3ea2f1d0abf3fc66cf29eebb70cbd4e7fe762ef8a09bcc06c8edf641230afec0'
* ```
*
* @example
* ### Configure Return Type
*
* ```ts twoslash
* import { Hash } from 'ox'
*
* Hash.keccak256('0xdeadbeef', { as: 'Bytes' })
* // @log: Uint8Array [...]
* ```
*
* @param value - {@link ox#Bytes.Bytes} or {@link ox#Hex.Hex} value.
* @param options - Options.
* @returns Keccak256 hash.
*/
function keccak256$1(value, options = {}) {
	const { as = typeof value === "string" ? "Hex" : "Bytes" } = options;
	const bytes = keccak_256(from$5(value));
	if (as === "Bytes") return bytes;
	return fromBytes$1(bytes);
}
//#endregion
//#region node_modules/ox/_esm/core/internal/lru.js
/**
* @internal
*
* Map with a LRU (Least recently used) policy.
* @see https://en.wikipedia.org/wiki/Cache_replacement_policies#LRU
*/
var LruMap$1 = class extends Map {
	constructor(size) {
		super();
		Object.defineProperty(this, "maxSize", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.maxSize = size;
	}
	get(key) {
		const value = super.get(key);
		if (super.has(key) && value !== void 0) {
			this.delete(key);
			super.set(key, value);
		}
		return value;
	}
	set(key, value) {
		super.set(key, value);
		if (this.maxSize && this.size > this.maxSize) {
			const firstKey = this.keys().next().value;
			if (firstKey) this.delete(firstKey);
		}
		return this;
	}
};
//#endregion
//#region node_modules/ox/_esm/core/internal/caches.js
/**
* Global caches, cleared together by `Caches.clear`.
* Only `checksum` is public (`Caches.checksum`).
*/
var caches = {
	checksum: /*#__PURE__*/ new LruMap$1(8192),
	signatureHash: /*#__PURE__*/ new LruMap$1(8192)
};
//#endregion
//#region node_modules/ox/_esm/core/Caches.js
var checksum$1 = caches.checksum;
//#endregion
//#region node_modules/ox/_esm/core/PublicKey.js
/**
* Asserts that a {@link ox#PublicKey.PublicKey} is valid.
*
* @example
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* PublicKey.assert({
*   prefix: 4,
*   y: 49782753348462494199823712700004552394425719014458918871452329774910450607807n,
* })
* // @error: PublicKey.InvalidError: Value \`{"y":"1"}\` is not a valid public key.
* // @error: Public key must contain:
* // @error: - an `x` and `prefix` value (compressed)
* // @error: - an `x`, `y`, and `prefix` value (uncompressed)
* ```
*
* @param publicKey - The public key object to assert.
*/
function assert$3(publicKey, options = {}) {
	const { compressed } = options;
	const { prefix, x, y } = publicKey;
	if (compressed === false || typeof x === "bigint" && typeof y === "bigint") {
		if (prefix !== 4) throw new InvalidPrefixError({
			prefix,
			cause: new InvalidUncompressedPrefixError()
		});
		return;
	}
	if (compressed === true || typeof x === "bigint" && typeof y === "undefined") {
		if (prefix !== 3 && prefix !== 2) throw new InvalidPrefixError({
			prefix,
			cause: new InvalidCompressedPrefixError()
		});
		return;
	}
	throw new InvalidError({ publicKey });
}
/**
* Instantiates a typed {@link ox#PublicKey.PublicKey} object from a {@link ox#PublicKey.PublicKey}, {@link ox#Bytes.Bytes}, or {@link ox#Hex.Hex}.
*
* @example
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.from({
*   prefix: 4,
*   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
*   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* })
* // @log: {
* // @log:   prefix: 4,
* // @log:   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
* // @log:   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* // @log: }
* ```
*
* @example
* ### From Serialized
*
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.from('0x048318535b54105d4a7aae60c08fc45f9687181b4fdfc625bd1a753fa7397fed753547f11ca8696646f2f3acb08e31016afac23e630c5d11f59f61fef57b0d2aa5')
* // @log: {
* // @log:   prefix: 4,
* // @log:   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
* // @log:   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* // @log: }
* ```
*
* @param value - The public key value to instantiate.
* @returns The instantiated {@link ox#PublicKey.PublicKey}.
*/
function from$4(value) {
	const publicKey = (() => {
		if (validate$2(value)) return fromHex(value);
		if (validate$1(value)) return fromBytes(value);
		const { prefix, x, y } = value;
		if (typeof x === "bigint" && typeof y === "bigint") return {
			prefix: prefix ?? 4,
			x,
			y
		};
		return {
			prefix,
			x
		};
	})();
	assert$3(publicKey);
	return publicKey;
}
/**
* Deserializes a {@link ox#PublicKey.PublicKey} from a {@link ox#Bytes.Bytes} value.
*
* @example
* ```ts twoslash
* // @noErrors
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.fromBytes(new Uint8Array([128, 3, 131, ...]))
* // @log: {
* // @log:   prefix: 4,
* // @log:   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
* // @log:   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* // @log: }
* ```
*
* @param publicKey - The serialized public key.
* @returns The deserialized public key.
*/
function fromBytes(publicKey) {
	return fromHex(fromBytes$1(publicKey));
}
/**
* Deserializes a {@link ox#PublicKey.PublicKey} from a {@link ox#Hex.Hex} value.
*
* @example
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.fromHex('0x8318535b54105d4a7aae60c08fc45f9687181b4fdfc625bd1a753fa7397fed753547f11ca8696646f2f3acb08e31016afac23e630c5d11f59f61fef57b0d2aa5')
* // @log: {
* // @log:   prefix: 4,
* // @log:   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
* // @log:   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* // @log: }
* ```
*
* @example
* ### Deserializing a Compressed Public Key
*
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.fromHex('0x038318535b54105d4a7aae60c08fc45f9687181b4fdfc625bd1a753fa7397fed75')
* // @log: {
* // @log:   prefix: 3,
* // @log:   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
* // @log: }
* ```
*
* @param publicKey - The serialized public key.
* @returns The deserialized public key.
*/
function fromHex(publicKey) {
	if (publicKey.length !== 132 && publicKey.length !== 130 && publicKey.length !== 68) throw new InvalidSerializedSizeError$1({ publicKey });
	if (publicKey.length === 130) return {
		prefix: 4,
		x: BigInt(slice$2(publicKey, 0, 32)),
		y: BigInt(slice$2(publicKey, 32, 64))
	};
	if (publicKey.length === 132) return {
		prefix: Number(slice$2(publicKey, 0, 1)),
		x: BigInt(slice$2(publicKey, 1, 33)),
		y: BigInt(slice$2(publicKey, 33, 65))
	};
	return {
		prefix: Number(slice$2(publicKey, 0, 1)),
		x: BigInt(slice$2(publicKey, 1, 33))
	};
}
/**
* Serializes a {@link ox#PublicKey.PublicKey} to {@link ox#Hex.Hex}.
*
* @example
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* const publicKey = PublicKey.from({
*   prefix: 4,
*   x: 59295962801117472859457908919941473389380284132224861839820747729565200149877n,
*   y: 24099691209996290925259367678540227198235484593389470330605641003500238088869n,
* })
*
* const hex = PublicKey.toHex(publicKey) // [!code focus]
* // @log: '0x048318535b54105d4a7aae60c08fc45f9687181b4fdfc625bd1a753fa7397fed753547f11ca8696646f2f3acb08e31016afac23e630c5d11f59f61fef57b0d2aa5'
* ```
*
* @param publicKey - The public key to serialize.
* @returns The serialized public key.
*/
function toHex$2(publicKey, options = {}) {
	assert$3(publicKey);
	const { prefix, x, y } = publicKey;
	const { includePrefix = true } = options;
	return concat$2(includePrefix ? fromNumber$1(prefix, { size: 1 }) : "0x", fromNumber$1(x, { size: 32 }), typeof y === "bigint" ? fromNumber$1(y, { size: 32 }) : "0x");
}
/**
* Thrown when a public key is invalid.
*
* @example
* ```ts twoslash
* import { PublicKey } from 'ox'
*
* PublicKey.assert({ y: 1n })
* // @error: PublicKey.InvalidError: Value `{"y":1n}` is not a valid public key.
* // @error: Public key must contain:
* // @error: - an `x` and `prefix` value (compressed)
* // @error: - an `x`, `y`, and `prefix` value (uncompressed)
* ```
*/
var InvalidError = class extends BaseError$1 {
	constructor({ publicKey }) {
		super(`Value \`${stringify$1(publicKey)}\` is not a valid public key.`, { metaMessages: [
			"Public key must contain:",
			"- an `x` and `prefix` value (compressed)",
			"- an `x`, `y`, and `prefix` value (uncompressed)"
		] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "PublicKey.InvalidError"
		});
	}
};
/** Thrown when a public key has an invalid prefix. */
var InvalidPrefixError = class extends BaseError$1 {
	constructor({ prefix, cause }) {
		super(`Prefix "${prefix}" is invalid.`, { cause });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "PublicKey.InvalidPrefixError"
		});
	}
};
/** Thrown when the public key has an invalid prefix for a compressed public key. */
var InvalidCompressedPrefixError = class extends BaseError$1 {
	constructor() {
		super("Prefix must be 2 or 3 for compressed public keys.");
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "PublicKey.InvalidCompressedPrefixError"
		});
	}
};
/** Thrown when the public key has an invalid prefix for an uncompressed public key. */
var InvalidUncompressedPrefixError = class extends BaseError$1 {
	constructor() {
		super("Prefix must be 4 for uncompressed public keys.");
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "PublicKey.InvalidUncompressedPrefixError"
		});
	}
};
/** Thrown when the public key has an invalid serialized size. */
var InvalidSerializedSizeError$1 = class extends BaseError$1 {
	constructor({ publicKey }) {
		super(`Value \`${publicKey}\` is an invalid public key size.`, { metaMessages: ["Expected: 33 bytes (compressed + prefix), 64 bytes (uncompressed) or 65 bytes (uncompressed + prefix).", `Received ${size$3(from$6(publicKey))} bytes.`] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "PublicKey.InvalidSerializedSizeError"
		});
	}
};
//#endregion
//#region node_modules/ox/_esm/core/Address.js
var addressRegex$1 = /^0x[a-fA-F0-9]{40}$/;
/**
* Asserts that the given value is a valid {@link ox#Address.Address}.
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.assert('0xA0Cf798816D4b9b9866b5330EEa46a18382f251e')
* ```
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.assert('0xdeadbeef')
* // @error: InvalidAddressError: Address "0xdeadbeef" is invalid.
* ```
*
* @param value - Value to assert if it is a valid address.
* @param options - Assertion options.
*/
function assert$2(value, options = {}) {
	const { strict = true } = options;
	if (!addressRegex$1.test(value)) throw new InvalidAddressError$1({
		address: value,
		cause: new InvalidInputError()
	});
	if (strict) {
		if (value.toLowerCase() === value) return;
		if (checksum(value) !== value) throw new InvalidAddressError$1({
			address: value,
			cause: new InvalidChecksumError()
		});
	}
}
/**
* Computes the checksum address for the given {@link ox#Address.Address}.
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.checksum('0xa0cf798816d4b9b9866b5330eea46a18382f251e')
* // @log: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e'
* ```
*
* @param address - The address to compute the checksum for.
* @returns The checksummed address.
*/
function checksum(address) {
	if (checksum$1.has(address)) return checksum$1.get(address);
	assert$2(address, { strict: false });
	const hexAddress = address.substring(2).toLowerCase();
	const hash = keccak256$1(fromString(hexAddress), { as: "Bytes" });
	const characters = hexAddress.split("");
	for (let i = 0; i < 40; i += 2) {
		if (hash[i >> 1] >> 4 >= 8 && characters[i]) characters[i] = characters[i].toUpperCase();
		if ((hash[i >> 1] & 15) >= 8 && characters[i + 1]) characters[i + 1] = characters[i + 1].toUpperCase();
	}
	const result = `0x${characters.join("")}`;
	checksum$1.set(address, result);
	return result;
}
/**
* Converts a stringified address to a typed (optionally checksummed) {@link ox#Address.Address}.
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.from('0xa0cf798816d4b9b9866b5330eea46a18382f251e')
* // @log: '0xa0cf798816d4b9b9866b5330eea46a18382f251e'
* ```
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.from('0xa0cf798816d4b9b9866b5330eea46a18382f251e', {
*   checksum: true
* })
* // @log: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e'
* ```
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.from('hello')
* // @error: InvalidAddressError: Address "0xa" is invalid.
* ```
*
* @param address - An address string to convert to a typed Address.
* @param options - Conversion options.
* @returns The typed Address.
*/
function from$3(address, options = {}) {
	const { checksum: checksumVal = false } = options;
	assert$2(address);
	if (checksumVal) return checksum(address);
	return address;
}
/**
* Converts an ECDSA public key to an {@link ox#Address.Address}.
*
* @example
* ```ts twoslash
* import { Address, PublicKey } from 'ox'
*
* const publicKey = PublicKey.from(
*   '0x048318535b54105d4a7aae60c08fc45f9687181b4fdfc625bd1a753fa7397fed753547f11ca8696646f2f3acb08e31016afac23e630c5d11f59f61fef57b0d2aa5',
* )
* const address = Address.fromPublicKey(publicKey)
* // @log: '0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266'
* ```
*
* @example
* ### Compressed Public Keys
*
* The address is derived from both coordinates, so a compressed public key throws.
*
* ```ts twoslash
* import { Address, PublicKey } from 'ox'
*
* const publicKey = PublicKey.from(
*   '0x038318535b54105d4a7aae60c08fc45f9687181b4fdfc625bd1a753fa7397fed75'
* )
* const address = Address.fromPublicKey(publicKey)
* // @error: PublicKey.InvalidPrefixError: Prefix "3" is invalid.
* ```
*
* @param publicKey - The uncompressed ECDSA public key to convert to an {@link ox#Address.Address}.
* @param options - Conversion options.
* @returns The {@link ox#Address.Address} corresponding to the public key.
*/
function fromPublicKey(publicKey, options = {}) {
	assert$3(publicKey, { compressed: false });
	return from$3(`0x${keccak256$1(`0x${toHex$2(publicKey).slice(4)}`).substring(26)}`, options);
}
/**
* Checks if the given address is a valid {@link ox#Address.Address}.
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.validate('0xA0Cf798816D4b9b9866b5330EEa46a18382f251e')
* // @log: true
* ```
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.validate('0xdeadbeef')
* // @log: false
* ```
*
* @param address - Value to check if it is a valid address.
* @param options - Check options.
* @returns Whether the address is a valid address.
*/
function validate(address, options = {}) {
	const { strict = true } = options ?? {};
	try {
		assert$2(address, { strict });
		return true;
	} catch {
		return false;
	}
}
/**
* Thrown when an address is invalid.
*
* @example
* ```ts twoslash
* import { Address } from 'ox'
*
* Address.from('0x123')
* // @error: Address.InvalidAddressError: Address `0x123` is invalid.
* ```
*/
var InvalidAddressError$1 = class extends BaseError$1 {
	constructor({ address, cause }) {
		super(`Address "${address}" is invalid.`, { cause });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Address.InvalidAddressError"
		});
	}
};
/** Thrown when an address is not a 20 byte (40 hexadecimal character) value. */
var InvalidInputError = class extends BaseError$1 {
	constructor() {
		super("Address is not a 20 byte (40 hexadecimal character) value.");
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Address.InvalidInputError"
		});
	}
};
/** Thrown when an address does not match its checksum counterpart. */
var InvalidChecksumError = class extends BaseError$1 {
	constructor() {
		super("Address does not match its checksum counterpart.");
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Address.InvalidChecksumError"
		});
	}
};
//#endregion
//#region node_modules/ox/_esm/core/internal/cursor.js
var staticCursor$1 = {
	bytes: /* @__PURE__ */ new Uint8Array(),
	dataView: /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(0)),
	position: 0,
	positionReadCount: /* @__PURE__ */ new Map(),
	readSize: 0,
	readSizeLimit: Number.POSITIVE_INFINITY,
	recursiveReadCount: 0,
	recursiveReadLimit: Number.POSITIVE_INFINITY,
	assertReadLimit() {
		if (this.recursiveReadCount >= this.recursiveReadLimit) throw new RecursiveReadLimitExceededError$1({
			count: this.recursiveReadCount + 1,
			limit: this.recursiveReadLimit
		});
	},
	assertReadSize(length) {
		this.readSize += length;
		if (this.readSize > this.readSizeLimit) throw new ReadSizeLimitExceededError({
			limit: this.readSizeLimit,
			size: this.readSize
		});
	},
	assertPosition(position) {
		if (position < 0 || position > this.bytes.length - 1) throw new PositionOutOfBoundsError$1({
			length: this.bytes.length,
			position
		});
	},
	decrementPosition(offset) {
		if (offset < 0) throw new NegativeOffsetError$1({ offset });
		const position = this.position - offset;
		this.assertPosition(position);
		this.position = position;
	},
	getReadCount(position) {
		return this.positionReadCount.get(position || this.position) || 0;
	},
	incrementPosition(offset) {
		if (offset < 0) throw new NegativeOffsetError$1({ offset });
		const position = this.position + offset;
		this.assertPosition(position);
		this.position = position;
	},
	inspectByte(position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position);
		return this.bytes[position];
	},
	inspectBytes(length, position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position + length - 1);
		return this.bytes.subarray(position, position + length);
	},
	inspectUint8(position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position);
		return this.bytes[position];
	},
	inspectUint16(position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position + 1);
		return this.dataView.getUint16(position);
	},
	inspectUint24(position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position + 2);
		return (this.dataView.getUint16(position) << 8) + this.dataView.getUint8(position + 2);
	},
	inspectUint32(position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position + 3);
		return this.dataView.getUint32(position);
	},
	pushByte(byte) {
		this.assertPosition(this.position);
		this.bytes[this.position] = byte;
		this.position++;
	},
	pushBytes(bytes) {
		this.assertPosition(this.position + bytes.length - 1);
		this.bytes.set(bytes, this.position);
		this.position += bytes.length;
	},
	pushUint8(value) {
		this.assertPosition(this.position);
		this.bytes[this.position] = value;
		this.position++;
	},
	pushUint16(value) {
		this.assertPosition(this.position + 1);
		this.dataView.setUint16(this.position, value);
		this.position += 2;
	},
	pushUint24(value) {
		this.assertPosition(this.position + 2);
		this.dataView.setUint16(this.position, value >> 8);
		this.dataView.setUint8(this.position + 2, value & 255);
		this.position += 3;
	},
	pushUint32(value) {
		this.assertPosition(this.position + 3);
		this.dataView.setUint32(this.position, value);
		this.position += 4;
	},
	readByte() {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectByte();
		this.assertReadSize(1);
		this.position++;
		return value;
	},
	readBytes(length, size) {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectBytes(length);
		this.assertReadSize(length);
		this.position += size ?? length;
		return value;
	},
	readUint8() {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectUint8();
		this.assertReadSize(1);
		this.position += 1;
		return value;
	},
	readUint16() {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectUint16();
		this.assertReadSize(2);
		this.position += 2;
		return value;
	},
	readUint24() {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectUint24();
		this.assertReadSize(3);
		this.position += 3;
		return value;
	},
	readUint32() {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectUint32();
		this.assertReadSize(4);
		this.position += 4;
		return value;
	},
	get remaining() {
		return this.bytes.length - this.position;
	},
	setPosition(position) {
		const oldPosition = this.position;
		this.assertPosition(position);
		this.position = position;
		return () => this.position = oldPosition;
	},
	_touch() {
		if (this.recursiveReadLimit === Number.POSITIVE_INFINITY) return;
		const count = this.getReadCount();
		this.positionReadCount.set(this.position, count + 1);
		if (count > 0) this.recursiveReadCount++;
	}
};
/** @internal */
function create(bytes, { recursiveReadLimit = 8192 } = {}) {
	const cursor = Object.create(staticCursor$1);
	cursor.bytes = bytes;
	cursor.dataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	cursor.positionReadCount = /* @__PURE__ */ new Map();
	cursor.recursiveReadLimit = recursiveReadLimit;
	cursor.readSizeLimit = 32 * (bytes.length + recursiveReadLimit);
	return cursor;
}
/** @internal */
var NegativeOffsetError$1 = class extends BaseError$1 {
	constructor({ offset }) {
		super(`Offset \`${offset}\` cannot be negative.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Cursor.NegativeOffsetError"
		});
	}
};
/** @internal */
var PositionOutOfBoundsError$1 = class extends BaseError$1 {
	constructor({ length, position }) {
		super(`Position \`${position}\` is out of bounds (\`0 < position < ${length}\`).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Cursor.PositionOutOfBoundsError"
		});
	}
};
/** @internal */
var ReadSizeLimitExceededError = class extends BaseError$1 {
	constructor({ limit, size }) {
		super(`Read size limit of \`${limit}\` bytes exceeded (read size: \`${size}\` bytes).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Cursor.ReadSizeLimitExceededError"
		});
	}
};
/** @internal */
var RecursiveReadLimitExceededError$1 = class extends BaseError$1 {
	constructor({ count, limit }) {
		super(`Recursive read limit of \`${limit}\` exceeded (recursive read count: \`${count}\`).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Cursor.RecursiveReadLimitExceededError"
		});
	}
};
//#endregion
//#region node_modules/ox/_esm/core/Solidity.js
var arrayRegex = /^(.*)\[([0-9]*)\]$/;
var bytesRegex$1 = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/;
var integerRegex$1 = /^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;
2n ** (8n - 1n) - 1n;
2n ** (16n - 1n) - 1n;
2n ** (24n - 1n) - 1n;
2n ** (32n - 1n) - 1n;
2n ** (40n - 1n) - 1n;
2n ** (48n - 1n) - 1n;
2n ** (56n - 1n) - 1n;
2n ** (64n - 1n) - 1n;
2n ** (72n - 1n) - 1n;
2n ** (80n - 1n) - 1n;
2n ** (88n - 1n) - 1n;
2n ** (96n - 1n) - 1n;
2n ** (104n - 1n) - 1n;
2n ** (112n - 1n) - 1n;
2n ** (120n - 1n) - 1n;
2n ** (128n - 1n) - 1n;
2n ** (136n - 1n) - 1n;
2n ** (144n - 1n) - 1n;
2n ** (152n - 1n) - 1n;
2n ** (160n - 1n) - 1n;
2n ** (168n - 1n) - 1n;
2n ** (176n - 1n) - 1n;
2n ** (184n - 1n) - 1n;
2n ** (192n - 1n) - 1n;
2n ** (200n - 1n) - 1n;
2n ** (208n - 1n) - 1n;
2n ** (216n - 1n) - 1n;
2n ** (224n - 1n) - 1n;
2n ** (232n - 1n) - 1n;
2n ** (240n - 1n) - 1n;
2n ** (248n - 1n) - 1n;
2n ** (256n - 1n) - 1n;
-(2n ** (8n - 1n));
-(2n ** (16n - 1n));
-(2n ** (24n - 1n));
-(2n ** (32n - 1n));
-(2n ** (40n - 1n));
-(2n ** (48n - 1n));
-(2n ** (56n - 1n));
-(2n ** (64n - 1n));
-(2n ** (72n - 1n));
-(2n ** (80n - 1n));
-(2n ** (88n - 1n));
-(2n ** (96n - 1n));
-(2n ** (104n - 1n));
-(2n ** (112n - 1n));
-(2n ** (120n - 1n));
-(2n ** (128n - 1n));
-(2n ** (136n - 1n));
-(2n ** (144n - 1n));
-(2n ** (152n - 1n));
-(2n ** (160n - 1n));
-(2n ** (168n - 1n));
-(2n ** (176n - 1n));
-(2n ** (184n - 1n));
-(2n ** (192n - 1n));
-(2n ** (200n - 1n));
-(2n ** (208n - 1n));
-(2n ** (216n - 1n));
-(2n ** (224n - 1n));
-(2n ** (232n - 1n));
-(2n ** (240n - 1n));
-(2n ** (248n - 1n));
-(2n ** (256n - 1n));
var maxUint256$1 = 2n ** 256n - 1n;
//#endregion
//#region node_modules/ox/_esm/core/AbiParameters.js
function decode(parameters, data, options = {}) {
	const { as = "Array", checksumAddress = false } = options;
	const bytes = typeof data === "string" ? fromHex$1(data) : data;
	const cursor = create(bytes);
	if (size$2(bytes) === 0 && parameters.length > 0) throw new ZeroDataError();
	if (size$2(bytes) && size$2(bytes) < 32) throw new DataSizeTooSmallError({
		data: typeof data === "string" ? data : fromBytes$1(data),
		parameters,
		size: size$2(bytes)
	});
	let consumed = 0;
	const values = as === "Array" ? [] : {};
	for (let i = 0; i < parameters.length; ++i) {
		const param = parameters[i];
		if (consumed < bytes.length) cursor.setPosition(consumed);
		const [data, consumed_] = decodeParameter$1(cursor, param, {
			checksumAddress,
			staticPosition: 0
		});
		consumed += consumed_;
		if (as === "Array") values.push(data);
		else values[param.name ?? i] = data;
	}
	return values;
}
/**
* Encodes primitive values into ABI encoded data as per the [Application Binary Interface (ABI) Specification](https://docs.soliditylang.org/en/latest/abi-spec).
*
* @example
* ```ts twoslash
* import { AbiParameters } from 'ox'
*
* const data = AbiParameters.encode(
*   AbiParameters.from(['string', 'uint', 'bool']),
*   ['wagmi', 420n, true],
* )
* ```
*
* @example
* ### JSON Parameters
*
* Specify **JSON ABI** Parameters as schema:
*
* ```ts twoslash
* import { AbiParameters } from 'ox'
*
* const data = AbiParameters.encode(
*   [
*     { type: 'string', name: 'name' },
*     { type: 'uint', name: 'age' },
*     { type: 'bool', name: 'isOwner' },
*   ],
*   ['wagmi', 420n, true],
* )
* ```
*
* @param parameters - The set of ABI parameters to encode, in the shape of the `inputs` or `outputs` attribute of an ABI Item. These parameters must include valid [ABI types](https://docs.soliditylang.org/en/latest/types.html).
* @param values - The set of primitive values that correspond to the ABI types defined in `parameters`.
* @returns ABI encoded data.
*/
function encode$2(parameters, values, options) {
	const { checksumAddress = false } = options ?? {};
	if (parameters.length !== values.length) throw new LengthMismatchError({
		expectedLength: parameters.length,
		givenLength: values.length
	});
	const data = encode$1(prepareParameters({
		checksumAddress,
		parameters,
		values
	}));
	if (data.length === 0) return "0x";
	return data;
}
/**
* Encodes an array of primitive values to a [packed ABI encoding](https://docs.soliditylang.org/en/latest/abi-spec.html#non-standard-packed-mode).
*
* @example
* ```ts twoslash
* import { AbiParameters } from 'ox'
*
* const encoded = AbiParameters.encodePacked(
*   ['address', 'string'],
*   ['0xd8da6bf26964af9d7eed9e03e53415d37aa96045', 'hello world'],
* )
* // @log: '0xd8da6bf26964af9d7eed9e03e53415d37aa9604568656c6c6f20776f726c64'
* ```
*
* @param types - Set of ABI types to pack encode.
* @param values - The set of primitive values that correspond to the ABI types defined in `types`.
* @returns The encoded packed data.
*/
function encodePacked(types, values) {
	if (types.length !== values.length) throw new LengthMismatchError({
		expectedLength: types.length,
		givenLength: values.length
	});
	const data = [];
	for (let i = 0; i < types.length; i++) {
		const type = types[i];
		const value = values[i];
		data.push(encodePacked.encode(type, value));
	}
	return concat$2(...data);
}
(function(encodePacked) {
	function encode(type, value, isArray = false) {
		if (type === "address") {
			const address = value;
			assert$2(address);
			return padLeft$1(address.toLowerCase(), isArray ? 32 : 0);
		}
		if (type === "string") return fromString$1(value);
		if (type === "bytes") return value;
		if (type === "bool") return padLeft$1(fromBoolean(value), isArray ? 32 : 1);
		const intMatch = type.match(integerRegex$1);
		if (intMatch) {
			const [_type, baseType, bits = "256"] = intMatch;
			const size = Number.parseInt(bits, 10) / 8;
			return fromNumber$1(value, {
				size: isArray ? 32 : size,
				signed: baseType === "int"
			});
		}
		const bytesMatch = type.match(bytesRegex$1);
		if (bytesMatch) {
			const [_type, size] = bytesMatch;
			if (Number.parseInt(size, 10) !== (value.length - 2) / 2) throw new BytesSizeMismatchError$2({
				expectedSize: Number.parseInt(size, 10),
				value
			});
			return padRight$1(value, isArray ? 32 : 0);
		}
		const arrayMatch = type.match(arrayRegex);
		if (arrayMatch && Array.isArray(value)) {
			const [_type, childType] = arrayMatch;
			const data = [];
			for (let i = 0; i < value.length; i++) data.push(encode(childType, value[i], true));
			if (data.length === 0) return "0x";
			return concat$2(...data);
		}
		throw new InvalidTypeError$1(type);
	}
	encodePacked.encode = encode;
})(encodePacked || (encodePacked = {}));
/**
* Throws when the data size is too small for the given parameters.
*
* @example
* ```ts twoslash
* import { AbiParameters } from 'ox'
*
* AbiParameters.decode([{ type: 'uint256' }], '0x010f')
* //                                             ↑ ❌ 2 bytes
* // @error: AbiParameters.DataSizeTooSmallError: Data size of 2 bytes is too small for given parameters.
* // @error: Params: (uint256)
* // @error: Data:   0x010f (2 bytes)
* ```
*
* ### Solution
*
* Pass a valid data size.
*
* ```ts twoslash
* import { AbiParameters } from 'ox'
*
* AbiParameters.decode([{ type: 'uint256' }], '0x00000000000000000000000000000000000000000000000000000000000010f')
* //                                             ↑ ✅ 32 bytes
* ```
*/
var DataSizeTooSmallError = class extends BaseError$1 {
	constructor({ data, parameters, size }) {
		super(`Data size of ${size} bytes is too small for given parameters.`, { metaMessages: [`Params: (${formatAbiParameters$1(parameters)})`, `Data:   ${data} (${size} bytes)`] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "AbiParameters.DataSizeTooSmallError"
		});
	}
};
/**
* Throws when zero data is provided, but data is expected.
*
* @example
* ```ts twoslash
* import { AbiParameters } from 'ox'
*
* AbiParameters.decode([{ type: 'uint256' }], '0x')
* //                                           ↑ ❌ zero data
* // @error: AbiParameters.DataSizeTooSmallError: Data size of 2 bytes is too small for given parameters.
* // @error: Params: (uint256)
* // @error: Data:   0x010f (2 bytes)
* ```
*
* ### Solution
*
* Pass valid data.
*
* ```ts twoslash
* import { AbiParameters } from 'ox'
*
* AbiParameters.decode([{ type: 'uint256' }], '0x00000000000000000000000000000000000000000000000000000000000010f')
* //                                             ↑ ✅ 32 bytes
* ```
*/
var ZeroDataError = class extends BaseError$1 {
	constructor() {
		super("Cannot decode zero data (\"0x\") with ABI parameters.");
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "AbiParameters.ZeroDataError"
		});
	}
};
/**
* The length of the array value does not match the length specified in the corresponding ABI parameter.
*
* ### Example
*
* ```ts twoslash
* // @noErrors
* import { AbiParameters } from 'ox'
* // ---cut---
* AbiParameters.encode(AbiParameters.from('uint256[3]'), [[69n, 420n]])
* //                                               ↑ expected: 3  ↑ ❌ length: 2
* // @error: AbiParameters.ArrayLengthMismatchError: ABI encoding array length mismatch
* // @error: for type `uint256[3]`. Expected: `3`. Given: `2`.
* ```
*
* ### Solution
*
* Pass an array of the correct length.
*
* ```ts twoslash
* import { AbiParameters } from 'ox'
* // ---cut---
* AbiParameters.encode(AbiParameters.from(['uint256[3]']), [[69n, 420n, 69n]])
* //                                                         ↑ ✅ length: 3
* ```
*/
var ArrayLengthMismatchError = class extends BaseError$1 {
	constructor({ expectedLength, givenLength, type }) {
		super(`Array length mismatch for type \`${type}\`. Expected: \`${expectedLength}\`. Given: \`${givenLength}\`.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "AbiParameters.ArrayLengthMismatchError"
		});
	}
};
/**
* The size of the bytes value does not match the size specified in the corresponding ABI parameter.
*
* ### Example
*
* ```ts twoslash
* // @noErrors
* import { AbiParameters } from 'ox'
* // ---cut---
* AbiParameters.encode(AbiParameters.from('bytes8'), [['0xdeadbeefdeadbeefdeadbeef']])
* //                                            ↑ expected: 8 bytes  ↑ ❌ size: 12 bytes
* // @error: BytesSizeMismatchError: Size of bytes "0xdeadbeefdeadbeefdeadbeef"
* // @error: (bytes12) does not match expected size (bytes8).
* ```
*
* ### Solution
*
* Pass a bytes value of the correct size.
*
* ```ts twoslash
* import { AbiParameters } from 'ox'
* // ---cut---
* AbiParameters.encode(AbiParameters.from(['bytes8']), ['0xdeadbeefdeadbeef'])
* //                                                       ↑ ✅ size: 8 bytes
* ```
*/
var BytesSizeMismatchError$2 = class extends BaseError$1 {
	constructor({ expectedSize, value }) {
		super(`Size of bytes "${value}" (bytes${size$3(value)}) does not match expected size (bytes${expectedSize}).`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "AbiParameters.BytesSizeMismatchError"
		});
	}
};
/**
* The length of the values to encode does not match the length of the ABI parameters.
*
* ### Example
*
* ```ts twoslash
* // @noErrors
* import { AbiParameters } from 'ox'
* // ---cut---
* AbiParameters.encode(AbiParameters.from(['string', 'uint256']), ['hello'])
* // @error: LengthMismatchError: ABI encoding params/values length mismatch.
* // @error: Expected length (params): 2
* // @error: Given length (values): 1
* ```
*
* ### Solution
*
* Pass the correct number of values to encode.
*
* ### Solution
*
* Pass a [valid ABI type](https://docs.soliditylang.org/en/develop/abi-spec.html#types).
*/
var LengthMismatchError = class extends BaseError$1 {
	constructor({ expectedLength, givenLength }) {
		super([
			"ABI encoding parameters/values length mismatch.",
			`Expected length (parameters): ${expectedLength}`,
			`Given length (values): ${givenLength}`
		].join("\n"));
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "AbiParameters.LengthMismatchError"
		});
	}
};
/**
* The value provided is not a valid array as specified in the corresponding ABI parameter.
*
* ### Example
*
* ```ts twoslash
* // @noErrors
* import { AbiParameters } from 'ox'
* // ---cut---
* AbiParameters.encode(AbiParameters.from(['uint256[3]']), [69])
* ```
*
* ### Solution
*
* Pass an array value.
*/
var InvalidArrayError$1 = class extends BaseError$1 {
	constructor(value) {
		super(`Value \`${value}\` is not a valid array.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "AbiParameters.InvalidArrayError"
		});
	}
};
/**
* Throws when the ABI parameter type is invalid.
*
* @example
* ```ts twoslash
* import { AbiParameters } from 'ox'
*
* AbiParameters.decode([{ type: 'lol' }], '0x00000000000000000000000000000000000000000000000000000000000010f')
* //                             ↑ ❌ invalid type
* // @error: AbiParameters.InvalidTypeError: Type `lol` is not a valid ABI Type.
* ```
*/
var InvalidTypeError$1 = class extends BaseError$1 {
	constructor(type) {
		super(`Type \`${type}\` is not a valid ABI Type.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "AbiParameters.InvalidTypeError"
		});
	}
};
//#endregion
//#region node_modules/ox/_esm/core/internal/abiParameters.js
/** @internal */
function decodeParameter$1(cursor, param, options) {
	const { checksumAddress, staticPosition } = options;
	const arrayComponents = getArrayComponents$1(param.type);
	if (arrayComponents) {
		const [length, type] = arrayComponents;
		return decodeArray$1(cursor, {
			...param,
			type
		}, {
			checksumAddress,
			length,
			staticPosition
		});
	}
	if (param.type === "tuple") return decodeTuple$1(cursor, param, {
		checksumAddress,
		staticPosition
	});
	if (param.type === "address") return decodeAddress$1(cursor, { checksum: checksumAddress });
	if (param.type === "bool") return decodeBool$1(cursor);
	if (param.type.startsWith("bytes")) return decodeBytes$1(cursor, param, { staticPosition });
	if (param.type.startsWith("uint") || param.type.startsWith("int")) return decodeNumber$1(cursor, param);
	if (param.type === "string") return decodeString$1(cursor, { staticPosition });
	throw new InvalidTypeError$1(param.type);
}
var sizeOfLength$1 = 32;
var sizeOfOffset$1 = 32;
/** @internal */
function decodeAddress$1(cursor, options = {}) {
	const { checksum: checksum$2 = false } = options;
	const value = cursor.readBytes(32);
	for (let i = 0; i < 12; i++) if (value[i] !== 0) throw new InvalidAddressError$1({
		address: fromBytes$1(value),
		cause: new InvalidInputError()
	});
	const wrap = (address) => checksum$2 ? checksum(address) : address;
	return [wrap(fromBytes$1(slice$1(value, -20))), 32];
}
/** @internal */
function decodeArray$1(cursor, param, options) {
	const { checksumAddress, length, staticPosition } = options;
	if (length === null) {
		const start = staticPosition + toNumber(cursor.readBytes(sizeOfOffset$1));
		const startOfData = start + sizeOfLength$1;
		cursor.setPosition(start);
		const length = toNumber(cursor.readBytes(sizeOfLength$1));
		const dynamicChild = hasDynamicChild$1(param);
		let consumed = 0;
		const value = [];
		for (let i = 0; i < length; ++i) {
			cursor.setPosition(startOfData + (dynamicChild ? i * 32 : consumed));
			const [data, consumed_] = decodeParameter$1(cursor, param, {
				checksumAddress,
				staticPosition: startOfData
			});
			consumed += consumed_;
			value.push(data);
			if (consumed_ === 0) {
				cursor.assertReadLimit();
				cursor._touch();
			}
		}
		cursor.setPosition(staticPosition + 32);
		return [value, 32];
	}
	if (hasDynamicChild$1(param)) {
		const start = staticPosition + toNumber(cursor.readBytes(sizeOfOffset$1));
		const value = [];
		for (let i = 0; i < length; ++i) {
			cursor.setPosition(start + i * 32);
			const [data] = decodeParameter$1(cursor, param, {
				checksumAddress,
				staticPosition: start
			});
			value.push(data);
		}
		cursor.setPosition(staticPosition + 32);
		return [value, 32];
	}
	let consumed = 0;
	const value = [];
	for (let i = 0; i < length; ++i) {
		const [data, consumed_] = decodeParameter$1(cursor, param, {
			checksumAddress,
			staticPosition: staticPosition + consumed
		});
		consumed += consumed_;
		value.push(data);
		if (consumed_ === 0) {
			cursor.assertReadLimit();
			cursor._touch();
		}
	}
	return [value, consumed];
}
/** @internal */
function decodeBool$1(cursor) {
	return [toBoolean(cursor.readBytes(32), { size: 32 }), 32];
}
/** @internal */
function decodeBytes$1(cursor, param, { staticPosition }) {
	const [_, size] = param.type.split("bytes");
	if (!size) {
		const offset = toNumber(cursor.readBytes(32));
		cursor.setPosition(staticPosition + offset);
		const length = toNumber(cursor.readBytes(32));
		if (length === 0) {
			cursor.setPosition(staticPosition + 32);
			return ["0x", 32];
		}
		const data = cursor.readBytes(length);
		cursor.setPosition(staticPosition + 32);
		return [fromBytes$1(data), 32];
	}
	return [fromBytes$1(cursor.readBytes(32).subarray(0, Number.parseInt(size, 10))), 32];
}
/** @internal */
function decodeNumber$1(cursor, param) {
	const signed = param.type.startsWith("int");
	const size = Number.parseInt(param.type.split("int")[1] || "256", 10);
	const value = toBigInt(cursor.readBytes(32), { signed });
	if (size < 256) {
		const max = (1n << BigInt(signed ? size - 1 : size)) - 1n;
		const min = signed ? -max - 1n : 0n;
		if (value > max || value < min) throw new IntegerOutOfRangeError$1({
			max: max.toString(),
			min: min.toString(),
			signed,
			size: size / 8,
			value: value.toString()
		});
	}
	return [size > 48 ? value : Number(value), 32];
}
/** @internal */
function decodeTuple$1(cursor, param, options) {
	const { checksumAddress, staticPosition } = options;
	const hasUnnamedChild = param.components.length === 0 || param.components.some(({ name }) => !name);
	const value = hasUnnamedChild ? [] : {};
	let consumed = 0;
	if (hasDynamicChild$1(param)) {
		const start = staticPosition + toNumber(cursor.readBytes(sizeOfOffset$1));
		for (let i = 0; i < param.components.length; ++i) {
			const component = param.components[i];
			cursor.setPosition(start + consumed);
			const [data, consumed_] = decodeParameter$1(cursor, component, {
				checksumAddress,
				staticPosition: start
			});
			consumed += consumed_;
			value[hasUnnamedChild ? i : component?.name] = data;
		}
		cursor.setPosition(staticPosition + 32);
		return [value, 32];
	}
	for (let i = 0; i < param.components.length; ++i) {
		const component = param.components[i];
		const [data, consumed_] = decodeParameter$1(cursor, component, {
			checksumAddress,
			staticPosition
		});
		value[hasUnnamedChild ? i : component?.name] = data;
		consumed += consumed_;
	}
	return [value, consumed];
}
/** @internal */
function decodeString$1(cursor, { staticPosition }) {
	const start = staticPosition + toNumber(cursor.readBytes(32));
	cursor.setPosition(start);
	const length = toNumber(cursor.readBytes(32));
	if (length === 0) {
		cursor.setPosition(staticPosition + 32);
		return ["", 32];
	}
	const value = toString(trimLeft(cursor.readBytes(length, 32)));
	cursor.setPosition(staticPosition + 32);
	return [value, 32];
}
/** @internal */
function prepareParameters({ checksumAddress, parameters, values }) {
	const preparedParameters = [];
	for (let i = 0; i < parameters.length; i++) preparedParameters.push(prepareParameter({
		checksumAddress,
		parameter: parameters[i],
		value: values[i]
	}));
	return preparedParameters;
}
/** @internal */
function prepareParameter({ checksumAddress = false, parameter: parameter_, value }) {
	const parameter = parameter_;
	const arrayComponents = getArrayComponents$1(parameter.type);
	if (arrayComponents) {
		const [length, type] = arrayComponents;
		return encodeArray$1(value, {
			checksumAddress,
			length,
			parameter: {
				...parameter,
				type
			}
		});
	}
	if (parameter.type === "tuple") return encodeTuple$1(value, {
		checksumAddress,
		parameter
	});
	if (parameter.type === "address") return encodeAddress$1(value, { checksum: checksumAddress });
	if (parameter.type === "bool") return encodeBoolean(value);
	if (parameter.type.startsWith("uint") || parameter.type.startsWith("int")) {
		const signed = parameter.type.startsWith("int");
		const [, , size = "256"] = integerRegex$1.exec(parameter.type) ?? [];
		return encodeNumber$1(value, {
			signed,
			size: Number(size)
		});
	}
	if (parameter.type.startsWith("bytes")) return encodeBytes$1(value, { type: parameter.type });
	if (parameter.type === "string") return encodeString$1(value);
	throw new InvalidTypeError$1(parameter.type);
}
/** @internal */
function encode$1(preparedParameters) {
	let staticSize = 0;
	for (let i = 0; i < preparedParameters.length; i++) {
		const { dynamic, encoded } = preparedParameters[i];
		if (dynamic) staticSize += 32;
		else staticSize += size$3(encoded);
	}
	const staticParameters = [];
	const dynamicParameters = [];
	let dynamicSize = 0;
	for (let i = 0; i < preparedParameters.length; i++) {
		const { dynamic, encoded } = preparedParameters[i];
		if (dynamic) {
			staticParameters.push(fromNumber$1(staticSize + dynamicSize, { size: 32 }));
			dynamicParameters.push(encoded);
			dynamicSize += size$3(encoded);
		} else staticParameters.push(encoded);
	}
	return concat$2(...staticParameters, ...dynamicParameters);
}
/** @internal */
function encodeAddress$1(value, options) {
	const { checksum = false } = options;
	assert$2(value, { strict: checksum });
	return {
		dynamic: false,
		encoded: padLeft$1(value.toLowerCase())
	};
}
/** @internal */
function encodeArray$1(value, options) {
	const { checksumAddress, length, parameter } = options;
	const dynamic = length === null;
	if (!Array.isArray(value)) throw new InvalidArrayError$1(value);
	if (!dynamic && value.length !== length) throw new ArrayLengthMismatchError({
		expectedLength: length,
		givenLength: value.length,
		type: `${parameter.type}[${length}]`
	});
	let dynamicChild = value.length === 0 && hasDynamicChild$1(parameter);
	const preparedParameters = [];
	for (let i = 0; i < value.length; i++) {
		const preparedParam = prepareParameter({
			checksumAddress,
			parameter,
			value: value[i]
		});
		if (preparedParam.dynamic) dynamicChild = true;
		preparedParameters.push(preparedParam);
	}
	if (dynamic || dynamicChild) {
		const data = encode$1(preparedParameters);
		if (dynamic) {
			const length = fromNumber$1(preparedParameters.length, { size: 32 });
			return {
				dynamic: true,
				encoded: preparedParameters.length > 0 ? concat$2(length, data) : length
			};
		}
		if (dynamicChild) return {
			dynamic: true,
			encoded: data
		};
	}
	return {
		dynamic: false,
		encoded: concat$2(...preparedParameters.map(({ encoded }) => encoded))
	};
}
/** @internal */
function encodeBytes$1(value, { type }) {
	const [, parametersize] = type.split("bytes");
	const bytesSize = size$3(value);
	if (!parametersize) {
		if (value.length % 2 !== 0) throw new InvalidLengthError(value);
		let value_ = value;
		if (bytesSize % 32 !== 0) value_ = padRight$1(value_, Math.ceil((value.length - 2) / 2 / 32) * 32);
		return {
			dynamic: true,
			encoded: concat$2(padLeft$1(fromNumber$1(bytesSize, { size: 32 })), value_)
		};
	}
	if (bytesSize !== Number.parseInt(parametersize, 10)) throw new BytesSizeMismatchError$2({
		expectedSize: Number.parseInt(parametersize, 10),
		value
	});
	if (value.length % 2 !== 0) throw new InvalidLengthError(value);
	return {
		dynamic: false,
		encoded: padRight$1(value)
	};
}
/** @internal */
function encodeBoolean(value) {
	if (typeof value !== "boolean") throw new BaseError$1(`Invalid boolean value: "${value}" (type: ${typeof value}). Expected: \`true\` or \`false\`.`);
	return {
		dynamic: false,
		encoded: padLeft$1(fromBoolean(value))
	};
}
/** @internal */
function encodeNumber$1(value, { signed, size }) {
	if (typeof size === "number") {
		const max = 2n ** (BigInt(size) - (signed ? 1n : 0n)) - 1n;
		const min = signed ? -max - 1n : 0n;
		if (value > max || value < min) throw new IntegerOutOfRangeError$1({
			max: max.toString(),
			min: min.toString(),
			signed,
			size: size / 8,
			value: value.toString()
		});
	}
	return {
		dynamic: false,
		encoded: fromNumber$1(value, {
			size: 32,
			signed
		})
	};
}
/** @internal */
function encodeString$1(value) {
	const hexValue = fromString$1(value);
	const partsLength = Math.ceil(size$3(hexValue) / 32);
	const parts = [];
	for (let i = 0; i < partsLength; i++) parts.push(padRight$1(slice$2(hexValue, i * 32, (i + 1) * 32)));
	return {
		dynamic: true,
		encoded: concat$2(padRight$1(fromNumber$1(size$3(hexValue), { size: 32 })), ...parts)
	};
}
/** @internal */
function encodeTuple$1(value, options) {
	const { checksumAddress, parameter } = options;
	let dynamic = false;
	const preparedParameters = [];
	for (let i = 0; i < parameter.components.length; i++) {
		const param_ = parameter.components[i];
		const preparedParam = prepareParameter({
			checksumAddress,
			parameter: param_,
			value: value[Array.isArray(value) ? i : param_.name]
		});
		preparedParameters.push(preparedParam);
		if (preparedParam.dynamic) dynamic = true;
	}
	return {
		dynamic,
		encoded: dynamic ? encode$1(preparedParameters) : concat$2(...preparedParameters.map(({ encoded }) => encoded))
	};
}
/** @internal */
function getArrayComponents$1(type) {
	const matches = type.match(/^(.*)\[(\d+)?\]$/);
	return matches ? [matches[2] ? Number(matches[2]) : null, matches[1]] : void 0;
}
/** @internal */
function hasDynamicChild$1(param) {
	const { type } = param;
	if (type === "string") return true;
	if (type === "bytes") return true;
	if (type.endsWith("[]")) return true;
	if (type === "tuple") return param.components?.some(hasDynamicChild$1);
	const arrayComponents = getArrayComponents$1(param.type);
	if (arrayComponents && hasDynamicChild$1({
		...param,
		type: arrayComponents[1]
	})) return true;
	return false;
}
//#endregion
//#region node_modules/ox/_esm/core/internal/abiItem.js
/** @internal */
function normalizeSignature$1(signature) {
	let active = true;
	let current = "";
	let level = 0;
	let result = "";
	let valid = false;
	for (let i = 0; i < signature.length; i++) {
		const char = signature[i];
		if ([
			"(",
			")",
			","
		].includes(char)) active = true;
		if (char === "(") level++;
		if (char === ")") level--;
		if (!active) continue;
		if (level === 0) {
			if (char === " " && [
				"event",
				"function",
				"error",
				""
			].includes(result)) result = "";
			else {
				result += char;
				if (char === ")") {
					valid = true;
					break;
				}
			}
			continue;
		}
		if (char === " ") {
			if (!current.endsWith(",") && !current.endsWith("(")) {
				current = "";
				active = false;
			}
			continue;
		}
		result += char;
		current += char;
	}
	if (!valid) throw new BaseError$1("Unable to normalize signature.");
	return result;
}
/**
* `(u)int<M>` regex: (un)signed integer type of `M` bits, `0 < M <= 256`,
* `M % 8 == 0`. Hoisted to module scope; the prior literal at the call
* site was recompiled per overload-resolution iteration.
*
* @internal
*/
var integerTypeRegex = /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;
/**
* `bytes<M>` regex: binary type of `M` bytes, `0 < M <= 32`.
*
* @internal
*/
var fixedBytesTypeRegex = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/;
/** @internal */
function isArgOfType$1(arg, abiParameter) {
	const argType = typeof arg;
	const abiParameterType = abiParameter.type;
	switch (abiParameterType) {
		case "address": return validate(arg, { strict: false });
		case "bool": return argType === "boolean";
		case "function": return argType === "string";
		case "string": return argType === "string";
		default: {
			if (abiParameterType === "tuple" && "components" in abiParameter) return Object.values(abiParameter.components).every((component, index) => {
				return argType === "object" && isArgOfType$1(getComponentValue$1(arg, component, index), component);
			});
			const integerMatch = integerTypeRegex.exec(abiParameterType);
			if (integerMatch) {
				if (typeof arg !== "bigint" && typeof arg !== "number") return false;
				if (typeof arg === "number" && !Number.isInteger(arg)) return false;
				const signed = abiParameterType.startsWith("int");
				const bits = Number.parseInt(integerMatch[1] ?? "256", 10);
				const max = 2n ** (BigInt(bits) - (signed ? 1n : 0n)) - 1n;
				return arg >= (signed ? -max - 1n : 0n) && arg <= max;
			}
			if (fixedBytesTypeRegex.test(abiParameterType)) {
				if (typeof arg !== "string" && !(arg instanceof Uint8Array)) return false;
				const bytes = abiParameterType.slice(5);
				if (!bytes) return arg instanceof Uint8Array || validate$2(arg);
				if (arg instanceof Uint8Array) return arg.length === Number.parseInt(bytes, 10);
				if (!validate$2(arg)) return false;
				return size$3(arg) === Number.parseInt(bytes, 10);
			}
			const arrayComponents = getArrayComponents$1(abiParameterType);
			if (arrayComponents) {
				const [length, type] = arrayComponents;
				return Array.isArray(arg) && (length === null || arg.length === length) && arg.every((x) => isArgOfType$1(x, {
					...abiParameter,
					type
				}));
			}
			return false;
		}
	}
}
/** @internal */
function getAmbiguousTypes$1(sourceParameters, targetParameters, args) {
	for (const parameterIndex in sourceParameters) {
		const sourceParameter = sourceParameters[parameterIndex];
		const targetParameter = targetParameters[parameterIndex];
		if (!targetParameter) continue;
		if (sourceParameter.type === "tuple" && targetParameter.type === "tuple" && "components" in sourceParameter && "components" in targetParameter) {
			const value = args[parameterIndex];
			const types = getAmbiguousTypes$1(sourceParameter.components, targetParameter.components, sourceParameter.components.map((component, index) => getComponentValue$1(value, component, index)));
			if (types) return types;
			continue;
		}
		const sourceArray = getArrayComponents$1(sourceParameter.type);
		const targetArray = getArrayComponents$1(targetParameter.type);
		if (sourceArray && targetArray) {
			const types = getAmbiguousTypes$1([{
				...sourceParameter,
				type: sourceArray[1]
			}], [{
				...targetParameter,
				type: targetArray[1]
			}], [args[parameterIndex]?.[0]]);
			if (types) return types;
			if (sourceArray[1] === targetArray[1] && sourceParameter.type !== targetParameter.type) return [sourceParameter.type, targetParameter.type];
			continue;
		}
		const types = [sourceParameter.type, targetParameter.type];
		const value = args[parameterIndex];
		if ((() => {
			if (types.includes("address") && (types.includes("string") || types.includes("bytes"))) return value === void 0 || validate(value, { strict: false });
			return sourceParameter.type !== targetParameter.type;
		})()) return types;
	}
}
function getComponentValue$1(arg, component, index) {
	if (Array.isArray(arg)) return arg[index];
	return arg?.[component.name];
}
//#endregion
//#region node_modules/ox/_esm/core/AbiItem.js
/**
* Parses an arbitrary **JSON ABI Item** or **Human Readable ABI Item** into a typed {@link ox#AbiItem.AbiItem}.
*
* @example
* ### JSON ABIs
*
* ```ts twoslash
* import { AbiItem } from 'ox'
*
* const abiItem = AbiItem.from({
*   type: 'function',
*   name: 'approve',
*   stateMutability: 'nonpayable',
*   inputs: [
*     {
*       name: 'spender',
*       type: 'address',
*     },
*     {
*       name: 'amount',
*       type: 'uint256',
*     },
*   ],
*   outputs: [{ type: 'bool' }],
* })
*
* abiItem
* //^?
*
*
*
*
*
*
*
*
*
*
*
*
* ```
*
* @example
* ### Human Readable ABIs
*
* A Human Readable ABI can be parsed into a typed ABI object:
*
* ```ts twoslash
* import { AbiItem } from 'ox'
*
* const abiItem = AbiItem.from(
*   'function approve(address spender, uint256 amount) returns (bool)' // [!code hl]
* )
*
* abiItem
* //^?
*
*
*
*
*
*
*
*
*
*
*
*
*
* ```
*
* @example
* It is possible to specify `struct`s along with your definitions:
*
* ```ts twoslash
* import { AbiItem } from 'ox'
*
* const abiItem = AbiItem.from([
*   'struct Foo { address spender; uint256 amount; }', // [!code hl]
*   'function approve(Foo foo) returns (bool)',
* ])
*
* abiItem
* //^?
*
*
*
*
*
*
*
*
*
*
*
*
* ```
*
*
*
* @param abiItem - The ABI Item to parse.
* @returns The typed ABI Item.
*/
function from$2(abiItem, options = {}) {
	const { prepare = true } = options;
	const item = (() => {
		if (Array.isArray(abiItem)) return parseAbiItem(abiItem);
		if (typeof abiItem === "string") return parseAbiItem(abiItem);
		return abiItem;
	})();
	return {
		...item,
		...prepare ? { hash: getSignatureHash(item) } : {}
	};
}
/**
* Extracts an {@link ox#AbiItem.AbiItem} from an {@link ox#Abi.Abi} given a name and optional arguments.
*
* @example
* ABI Items can be extracted by their name using the `name` option:
*
* ```ts twoslash
* import { Abi, AbiItem } from 'ox'
*
* const abi = Abi.from([
*   'function foo()',
*   'event Transfer(address owner, address to, uint256 tokenId)',
*   'function bar(string a) returns (uint256 x)',
* ])
*
* const item = AbiItem.fromAbi(abi, 'Transfer') // [!code focus]
* //    ^?
*
*
*
*
*
*
* ```
*
* @example
* ### Extracting by Selector
*
* ABI Items can be extract by their selector when {@link ox#Hex.Hex} is provided to `name`.
*
* ```ts twoslash
* import { Abi, AbiItem } from 'ox'
*
* const abi = Abi.from([
*   'function foo()',
*   'event Transfer(address owner, address to, uint256 tokenId)',
*   'function bar(string a) returns (uint256 x)',
* ])
* const item = AbiItem.fromAbi(abi, '0x095ea7b3') // [!code focus]
* //    ^?
*
*
*
*
*
*
*
*
*
*
*
*
*
* ```
*
* :::note
*
* Extracting via a hex selector is useful when extracting an ABI Item from an `eth_call` RPC response,
* a Transaction `input`, or from Event Log `topics`.
*
* :::
*
* @param abi - The ABI to extract from.
* @param name - The name (or selector) of the ABI item to extract.
* @param options - Extraction options.
* @returns The ABI item.
*/
function fromAbi$1(abi, name, options) {
	const { args = [], prepare = true } = options ?? {};
	const isSelector = validate$2(name, { strict: false });
	const abiItems = abi.filter((abiItem) => {
		if (isSelector) {
			if (abiItem.type === "function" || abiItem.type === "error") return getSelector$1(abiItem) === slice$2(name, 0, 4);
			if (abiItem.type === "event") return getSignatureHash(abiItem) === name;
			return false;
		}
		return "name" in abiItem && abiItem.name === name;
	});
	if (abiItems.length === 0) throw new NotFoundError({ name });
	if (abiItems.length === 1) return {
		...abiItems[0],
		...prepare ? { hash: getSignatureHash(abiItems[0]) } : {}
	};
	let matchedAbiItem;
	let zeroArgAbiItem;
	for (const abiItem of abiItems) {
		if (!("inputs" in abiItem)) continue;
		if (!args || args.length === 0) {
			if (!zeroArgAbiItem && (!abiItem.inputs || abiItem.inputs.length === 0)) zeroArgAbiItem = abiItem;
			continue;
		}
		if (!abiItem.inputs) continue;
		if (abiItem.inputs.length === 0) continue;
		if (abiItem.inputs.length !== args.length) continue;
		if (args.every((arg, index) => {
			const abiParameter = "inputs" in abiItem && abiItem.inputs[index];
			if (!abiParameter) return false;
			return isArgOfType$1(arg, abiParameter);
		})) {
			if (matchedAbiItem && "inputs" in matchedAbiItem && matchedAbiItem.inputs) {
				const ambiguousTypes = getAmbiguousTypes$1(abiItem.inputs, matchedAbiItem.inputs, args);
				if (ambiguousTypes) throw new AmbiguityError({
					abiItem,
					type: ambiguousTypes[0]
				}, {
					abiItem: matchedAbiItem,
					type: ambiguousTypes[1]
				});
			}
			matchedAbiItem = abiItem;
		}
	}
	const abiItem = (() => {
		if (matchedAbiItem) return matchedAbiItem;
		const chosen = zeroArgAbiItem ?? abiItems[0];
		const overloads = abiItems.filter((item) => item !== chosen);
		return {
			...chosen,
			overloads
		};
	})();
	if (!abiItem) throw new NotFoundError({ name });
	return {
		...abiItem,
		...prepare ? { hash: getSignatureHash(abiItem) } : {}
	};
}
function getSelector$1(...parameters) {
	return slice$2(getSignatureHash((() => {
		if (Array.isArray(parameters[0])) {
			const [abi, name] = parameters;
			return fromAbi$1(abi, name);
		}
		return parameters[0];
	})()), 0, 4);
}
function getSignature(...parameters) {
	const abiItem = (() => {
		if (Array.isArray(parameters[0])) {
			const [abi, name] = parameters;
			return fromAbi$1(abi, name);
		}
		return parameters[0];
	})();
	return normalizeSignature$1((() => {
		if (typeof abiItem === "string") return abiItem;
		return formatAbiItem$2(abiItem);
	})());
}
function getSignatureHash(...parameters) {
	const abiItem = (() => {
		if (Array.isArray(parameters[0])) {
			const [abi, name] = parameters;
			return fromAbi$1(abi, name);
		}
		return parameters[0];
	})();
	if (typeof abiItem !== "string" && "hash" in abiItem && abiItem.hash) return abiItem.hash;
	const signature = getSignature(abiItem);
	const cached = caches.signatureHash.get(signature);
	if (cached) return cached;
	const hash = keccak256$1(fromString$1(signature));
	caches.signatureHash.set(signature, hash);
	return hash;
}
/**
* Throws when ambiguous types are found on overloaded ABI items.
*
* @example
* ```ts twoslash
* import { Abi, AbiFunction } from 'ox'
*
* const foo = Abi.from(['function foo(address)', 'function foo(bytes20)'])
* AbiFunction.fromAbi(foo, 'foo', {
*   args: ['0xA0Cf798816D4b9b9866b5330EEa46a18382f251e'],
* })
* // @error: AbiItem.AmbiguityError: Found ambiguous types in overloaded ABI Items.
* // @error: `bytes20` in `foo(bytes20)`, and
* // @error: `address` in `foo(address)`
* // @error: These types encode differently and cannot be distinguished at runtime.
* // @error: Remove one of the ambiguous items in the ABI.
* ```
*
* ### Solution
*
* Remove one of the ambiguous types from the ABI.
*
* ```ts twoslash
* import { Abi, AbiFunction } from 'ox'
*
* const foo = Abi.from([
*   'function foo(address)',
*   'function foo(bytes20)' // [!code --]
* ])
* AbiFunction.fromAbi(foo, 'foo', {
*   args: ['0xA0Cf798816D4b9b9866b5330EEa46a18382f251e'],
* })
* // @error: AbiItem.AmbiguityError: Found ambiguous types in overloaded ABI Items.
* // @error: `bytes20` in `foo(bytes20)`, and
* // @error: `address` in `foo(address)`
* // @error: These types encode differently and cannot be distinguished at runtime.
* // @error: Remove one of the ambiguous items in the ABI.
* ```
*/
var AmbiguityError = class extends BaseError$1 {
	constructor(x, y) {
		super("Found ambiguous types in overloaded ABI Items.", { metaMessages: [
			`\`${x.type}\` in \`${normalizeSignature$1(formatAbiItem$2(x.abiItem))}\`, and`,
			`\`${y.type}\` in \`${normalizeSignature$1(formatAbiItem$2(y.abiItem))}\``,
			"",
			"These types encode differently and cannot be distinguished at runtime.",
			"Remove one of the ambiguous items in the ABI."
		] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "AbiItem.AmbiguityError"
		});
	}
};
/**
* Throws when an ABI item is not found in the ABI.
*
* @example
* ```ts twoslash
* // @noErrors
* import { Abi, AbiFunction } from 'ox'
*
* const foo = Abi.from([
*   'function foo(address)',
*   'function bar(uint)'
* ])
* AbiFunction.fromAbi(foo, 'baz')
* // @error: AbiItem.NotFoundError: ABI function with name "baz" not found.
* ```
*
* ### Solution
*
* Ensure the ABI item exists on the ABI.
*
* ```ts twoslash
* // @noErrors
* import { Abi, AbiFunction } from 'ox'
*
* const foo = Abi.from([
*   'function foo(address)',
*   'function bar(uint)',
*   'function baz(bool)' // [!code ++]
* ])
* AbiFunction.fromAbi(foo, 'baz')
* ```
*/
var NotFoundError = class extends BaseError$1 {
	constructor({ name, data, type = "item" }) {
		const selector = (() => {
			if (name) return ` with name "${name}"`;
			if (data) return ` with data "${data}"`;
			return "";
		})();
		super(`ABI ${type}${selector} not found.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "AbiItem.NotFoundError"
		});
	}
};
//#endregion
//#region node_modules/ox/_esm/core/AbiFunction.js
function decodeResult(...parameters) {
	const [abiFunction, data, options = {}] = (() => {
		if (Array.isArray(parameters[0])) {
			const [abi, name, data, options] = parameters;
			return [
				fromAbi(abi, name),
				data,
				options
			];
		}
		return parameters;
	})();
	const values = decode(abiFunction.outputs, data, options);
	if (values && Object.keys(values).length === 0) return void 0;
	if (values && Object.keys(values).length === 1) {
		if (Array.isArray(values)) return values[0];
		return Object.values(values)[0];
	}
	return values;
}
function encodeData$2(...parameters) {
	const [abiFunction, args = []] = (() => {
		if (Array.isArray(parameters[0])) {
			const [abi, name, args] = parameters;
			return [fromAbi(abi, name, { args }), args];
		}
		const [abiFunction, args] = parameters;
		return [abiFunction, args];
	})();
	const { overloads } = abiFunction;
	const item = overloads ? fromAbi([abiFunction, ...overloads], abiFunction.name, { args }) : abiFunction;
	const selector = getSelector(item);
	const data = args.length > 0 ? encode$2(item.inputs, args) : void 0;
	return data ? concat$2(selector, data) : selector;
}
/**
* Parses an arbitrary **JSON ABI Function** or **Human Readable ABI Function** into a typed {@link ox#AbiFunction.AbiFunction}.
*
* @example
* ### JSON ABIs
*
* ```ts twoslash
* import { AbiFunction } from 'ox'
*
* const approve = AbiFunction.from({
*   type: 'function',
*   name: 'approve',
*   stateMutability: 'nonpayable',
*   inputs: [
*     {
*       name: 'spender',
*       type: 'address',
*     },
*     {
*       name: 'amount',
*       type: 'uint256',
*     },
*   ],
*   outputs: [{ type: 'bool' }],
* })
*
* approve
* //^?
*
*
*
*
*
*
*
*
*
*
*
*
* ```
*
* @example
* ### Human Readable ABIs
*
* A Human Readable ABI can be parsed into a typed ABI object:
*
* ```ts twoslash
* import { AbiFunction } from 'ox'
*
* const approve = AbiFunction.from(
*   'function approve(address spender, uint256 amount) returns (bool)' // [!code hl]
* )
*
* approve
* //^?
*
*
*
*
*
*
*
*
*
*
*
*
*
* ```
*
* @example
* It is possible to specify `struct`s along with your definitions:
*
* ```ts twoslash
* import { AbiFunction } from 'ox'
*
* const approve = AbiFunction.from([
*   'struct Foo { address spender; uint256 amount; }', // [!code hl]
*   'function approve(Foo foo) returns (bool)',
* ])
*
* approve
* //^?
*
*
*
*
*
*
*
*
*
*
*
*
* ```
*
*
*
* @param abiFunction - The ABI Function to parse.
* @returns Typed ABI Function.
*/
function from$1(abiFunction, options = {}) {
	return from$2(abiFunction, options);
}
/**
* Extracts an {@link ox#AbiFunction.AbiFunction} from an {@link ox#Abi.Abi} given a name and optional arguments.
*
* @example
* ### Extracting by Name
*
* ABI Functions can be extracted by their name using the `name` option:
*
* ```ts twoslash
* import { Abi, AbiFunction } from 'ox'
*
* const abi = Abi.from([
*   'function foo()',
*   'event Transfer(address owner, address to, uint256 tokenId)',
*   'function bar(string a) returns (uint256 x)',
* ])
*
* const item = AbiFunction.fromAbi(abi, 'foo') // [!code focus]
* //    ^?
*
*
*
*
*
*
* ```
*
* @example
* ### Extracting by Selector
*
* ABI Functions can be extract by their selector when {@link ox#Hex.Hex} is provided to `name`.
*
* ```ts twoslash
* import { Abi, AbiFunction } from 'ox'
*
* const abi = Abi.from([
*   'function foo()',
*   'event Transfer(address owner, address to, uint256 tokenId)',
*   'function bar(string a) returns (uint256 x)',
* ])
* const item = AbiFunction.fromAbi(abi, '0x095ea7b3') // [!code focus]
* //    ^?
*
*
*
*
*
*
*
*
*
* ```
*
* :::note
*
* Extracting via a hex selector is useful when extracting an ABI Function from an `eth_call` RPC response or
* from a Transaction `input`.
*
* :::
*
* @param abi - The ABI to extract from.
* @param name - The name (or selector) of the ABI item to extract.
* @param options - Extraction options.
* @returns The ABI item.
*/
function fromAbi(abi, name, options) {
	const item = fromAbi$1(abi, name, options);
	if (item.type !== "function") throw new NotFoundError({
		name,
		type: "function"
	});
	return item;
}
/**
* Computes the [4-byte selector](https://solidity-by-example.org/function-selector/) for an {@link ox#AbiFunction.AbiFunction}.
*
* Useful for computing function selectors for calldata.
*
* @example
* ```ts twoslash
* import { AbiFunction } from 'ox'
*
* const selector = AbiFunction.getSelector('function ownerOf(uint256 tokenId)')
* // @log: '0x6352211e'
* ```
*
* @example
* ```ts twoslash
* import { AbiFunction } from 'ox'
*
* const selector = AbiFunction.getSelector({
*   inputs: [{ type: 'uint256' }],
*   name: 'ownerOf',
*   outputs: [],
*   stateMutability: 'view',
*   type: 'function'
* })
* // @log: '0x6352211e'
* ```
*
* @param abiItem - The ABI item to compute the selector for.
* @returns The first 4 bytes of the {@link ox#Hash.(keccak256:function)} hash of the function signature.
*/
function getSelector(abiItem) {
	return getSelector$1(abiItem);
}
//#endregion
//#region node_modules/ox/_esm/core/ContractAddress.js
/**
* Computes contract address via [CREATE2](https://eips.ethereum.org/EIPS/eip-1014) opcode.
*
* @example
* ```ts twoslash
* import { ContractAddress, Hex } from 'ox'
*
* ContractAddress.fromCreate2({
*   from: '0x1a1e021a302c237453d3d45c7b82b19ceeb7e2e6',
*   bytecode: '0x6394198df16000526103ff60206004601c335afa6040516060f3',
*   salt: Hex.fromString('hello world'),
* })
* // @log: '0x59fbB593ABe27Cb193b6ee5C5DC7bbde312290aB'
* ```
*
* @param options - Options for retrieving address.
* @returns Contract Address.
*/
function fromCreate2(options) {
	const from = fromHex$1(from$3(options.from));
	const salt = padLeft(validate$1(options.salt) ? options.salt : fromHex$1(options.salt), 32);
	const bytecodeHash = (() => {
		if ("bytecodeHash" in options) {
			if (validate$1(options.bytecodeHash)) return options.bytecodeHash;
			return fromHex$1(options.bytecodeHash);
		}
		return keccak256$1(options.bytecode, { as: "Bytes" });
	})();
	return from$3(slice$2(keccak256$1(concat$1(fromHex$1("0xff"), from, salt, bytecodeHash), { as: "Hex" }), 12));
}
//#endregion
//#region node_modules/ky/distribution/errors/HTTPError.js
var HTTPError = class extends Error {
	response;
	request;
	options;
	constructor(response, request, options) {
		const status = `${response.status || response.status === 0 ? response.status : ""} ${response.statusText ?? ""}`.trim();
		const reason = status ? `status code ${status}` : "an unknown error";
		super(`Request failed with ${reason}: ${request.method} ${request.url}`);
		this.name = "HTTPError";
		this.response = response;
		this.request = request;
		this.options = options;
	}
};
//#endregion
//#region node_modules/ky/distribution/errors/NonError.js
/**
Wrapper for non-Error values that were thrown.

In JavaScript, any value can be thrown (not just Error instances). This class wraps such values to ensure consistent error handling.
*/
var NonError = class extends Error {
	name = "NonError";
	value;
	constructor(value) {
		let message = "Non-error value was thrown";
		try {
			if (typeof value === "string") message = value;
			else if (value && typeof value === "object" && "message" in value && typeof value.message === "string") message = value.message;
		} catch {}
		super(message);
		this.value = value;
	}
};
//#endregion
//#region node_modules/ky/distribution/errors/ForceRetryError.js
/**
Internal error used to signal a forced retry from afterResponse hooks.
This is thrown when a user returns ky.retry() from an afterResponse hook.
*/
var ForceRetryError = class extends Error {
	name = "ForceRetryError";
	customDelay;
	code;
	customRequest;
	constructor(options) {
		const cause = options?.cause ? options.cause instanceof Error ? options.cause : new NonError(options.cause) : void 0;
		super(options?.code ? `Forced retry: ${options.code}` : "Forced retry", cause ? { cause } : void 0);
		this.customDelay = options?.delay;
		this.code = options?.code;
		this.customRequest = options?.request;
	}
};
//#endregion
//#region node_modules/ky/distribution/core/constants.js
var supportsRequestStreams = (() => {
	let duplexAccessed = false;
	let hasContentType = false;
	const supportsReadableStream = typeof globalThis.ReadableStream === "function";
	const supportsRequest = typeof globalThis.Request === "function";
	if (supportsReadableStream && supportsRequest) try {
		hasContentType = new globalThis.Request("https://empty.invalid", {
			body: new globalThis.ReadableStream(),
			method: "POST",
			get duplex() {
				duplexAccessed = true;
				return "half";
			}
		}).headers.has("Content-Type");
	} catch (error) {
		if (error instanceof Error && error.message === "unsupported BodyInit type") return false;
		throw error;
	}
	return duplexAccessed && !hasContentType;
})();
var supportsAbortController = typeof globalThis.AbortController === "function";
var supportsAbortSignal = typeof globalThis.AbortSignal === "function" && typeof globalThis.AbortSignal.any === "function";
var supportsResponseStreams = typeof globalThis.ReadableStream === "function";
var supportsFormData = typeof globalThis.FormData === "function";
var requestMethods = [
	"get",
	"post",
	"put",
	"patch",
	"head",
	"delete"
];
var responseTypes = {
	json: "application/json",
	text: "text/*",
	formData: "multipart/form-data",
	arrayBuffer: "*/*",
	blob: "*/*",
	bytes: "*/*"
};
var maxSafeTimeout = 2147483647;
var usualFormBoundarySize = new TextEncoder().encode("------WebKitFormBoundaryaxpyiPgbbPti10Rw").length;
var stop = Symbol("stop");
/**
Marker returned by ky.retry() to signal a forced retry from afterResponse hooks.
*/
var RetryMarker = class {
	options;
	constructor(options) {
		this.options = options;
	}
};
/**
Force a retry from an `afterResponse` hook.

This allows you to retry a request based on the response content, even if the response has a successful status code. The retry will respect the `retry.limit` option and skip the `shouldRetry` check. The forced retry is observable in `beforeRetry` hooks, where the error will be a `ForceRetryError`.

@param options - Optional configuration for the retry.

@example
```
import ky, {isForceRetryError} from 'ky';

const api = ky.extend({
hooks: {
afterResponse: [
async (request, options, response) => {
// Retry based on response body content
if (response.status === 200) {
const data = await response.clone().json();

// Simple retry with default delay
if (data.error?.code === 'TEMPORARY_ERROR') {
return ky.retry();
}

// Retry with custom delay from API response
if (data.error?.code === 'RATE_LIMIT') {
return ky.retry({
delay: data.error.retryAfter * 1000,
code: 'RATE_LIMIT'
});
}

// Retry with a modified request (e.g., fallback endpoint)
if (data.error?.code === 'FALLBACK_TO_BACKUP') {
return ky.retry({
request: new Request('https://backup-api.com/endpoint', {
method: request.method,
headers: request.headers,
}),
code: 'BACKUP_ENDPOINT'
});
}

// Retry with refreshed authentication
if (data.error?.code === 'TOKEN_REFRESH' && data.newToken) {
return ky.retry({
request: new Request(request, {
headers: {
...Object.fromEntries(request.headers),
'Authorization': `Bearer ${data.newToken}`
}
}),
code: 'TOKEN_REFRESHED'
});
}

// Retry with cause to preserve error chain
try {
validateResponse(data);
} catch (error) {
return ky.retry({
code: 'VALIDATION_FAILED',
cause: error
});
}
}
}
],
beforeRetry: [
({error, retryCount}) => {
// Observable in beforeRetry hooks
if (isForceRetryError(error)) {
console.log(`Forced retry #${retryCount}: ${error.message}`);
// Example output: "Forced retry #1: Forced retry: RATE_LIMIT"
}
}
]
}
});

const response = await api.get('https://example.com/api');
```
*/
var retry = (options) => new RetryMarker(options);
var kyOptionKeys = {
	json: true,
	parseJson: true,
	stringifyJson: true,
	searchParams: true,
	prefixUrl: true,
	retry: true,
	timeout: true,
	hooks: true,
	throwHttpErrors: true,
	onDownloadProgress: true,
	onUploadProgress: true,
	fetch: true,
	context: true
};
var vendorSpecificOptions = { next: true };
var requestOptionsRegistry = {
	method: true,
	headers: true,
	body: true,
	mode: true,
	credentials: true,
	cache: true,
	redirect: true,
	referrer: true,
	referrerPolicy: true,
	integrity: true,
	keepalive: true,
	signal: true,
	window: true,
	duplex: true
};
//#endregion
//#region node_modules/ky/distribution/utils/body.js
var getBodySize = (body) => {
	if (!body) return 0;
	if (body instanceof FormData) {
		let size = 0;
		for (const [key, value] of body) {
			size += usualFormBoundarySize;
			size += new TextEncoder().encode(`Content-Disposition: form-data; name="${key}"`).length;
			size += typeof value === "string" ? new TextEncoder().encode(value).length : value.size;
		}
		return size;
	}
	if (body instanceof Blob) return body.size;
	if (body instanceof ArrayBuffer) return body.byteLength;
	if (typeof body === "string") return new TextEncoder().encode(body).length;
	if (body instanceof URLSearchParams) return new TextEncoder().encode(body.toString()).length;
	if ("byteLength" in body) return body.byteLength;
	if (typeof body === "object" && body !== null) try {
		const jsonString = JSON.stringify(body);
		return new TextEncoder().encode(jsonString).length;
	} catch {
		return 0;
	}
	return 0;
};
var withProgress = (stream, totalBytes, onProgress) => {
	let previousChunk;
	let transferredBytes = 0;
	return stream.pipeThrough(new TransformStream({
		transform(currentChunk, controller) {
			controller.enqueue(currentChunk);
			if (previousChunk) {
				transferredBytes += previousChunk.byteLength;
				let percent = totalBytes === 0 ? 0 : transferredBytes / totalBytes;
				if (percent >= 1) percent = 1 - Number.EPSILON;
				onProgress?.({
					percent,
					totalBytes: Math.max(totalBytes, transferredBytes),
					transferredBytes
				}, previousChunk);
			}
			previousChunk = currentChunk;
		},
		flush() {
			if (previousChunk) {
				transferredBytes += previousChunk.byteLength;
				onProgress?.({
					percent: 1,
					totalBytes: Math.max(totalBytes, transferredBytes),
					transferredBytes
				}, previousChunk);
			}
		}
	}));
};
var streamResponse = (response, onDownloadProgress) => {
	if (!response.body) return response;
	if (response.status === 204) return new Response(null, {
		status: response.status,
		statusText: response.statusText,
		headers: response.headers
	});
	const totalBytes = Math.max(0, Number(response.headers.get("content-length")) || 0);
	return new Response(withProgress(response.body, totalBytes, onDownloadProgress), {
		status: response.status,
		statusText: response.statusText,
		headers: response.headers
	});
};
var streamRequest = (request, onUploadProgress, originalBody) => {
	if (!request.body) return request;
	const totalBytes = getBodySize(originalBody ?? request.body);
	return new Request(request, {
		duplex: "half",
		body: withProgress(request.body, totalBytes, onUploadProgress)
	});
};
//#endregion
//#region node_modules/ky/distribution/utils/is.js
var isObject = (value) => value !== null && typeof value === "object";
//#endregion
//#region node_modules/ky/distribution/utils/merge.js
var validateAndMerge = (...sources) => {
	for (const source of sources) if ((!isObject(source) || Array.isArray(source)) && source !== void 0) throw new TypeError("The `options` argument must be an object");
	return deepMerge({}, ...sources);
};
var mergeHeaders = (source1 = {}, source2 = {}) => {
	const result = new globalThis.Headers(source1);
	const isHeadersInstance = source2 instanceof globalThis.Headers;
	const source = new globalThis.Headers(source2);
	for (const [key, value] of source.entries()) if (isHeadersInstance && value === "undefined" || value === void 0) result.delete(key);
	else result.set(key, value);
	return result;
};
function newHookValue(original, incoming, property) {
	return Object.hasOwn(incoming, property) && incoming[property] === void 0 ? [] : deepMerge(original[property] ?? [], incoming[property] ?? []);
}
var mergeHooks = (original = {}, incoming = {}) => ({
	beforeRequest: newHookValue(original, incoming, "beforeRequest"),
	beforeRetry: newHookValue(original, incoming, "beforeRetry"),
	afterResponse: newHookValue(original, incoming, "afterResponse"),
	beforeError: newHookValue(original, incoming, "beforeError")
});
var appendSearchParameters = (target, source) => {
	const result = new URLSearchParams();
	for (const input of [target, source]) {
		if (input === void 0) continue;
		if (input instanceof URLSearchParams) for (const [key, value] of input.entries()) result.append(key, value);
		else if (Array.isArray(input)) for (const pair of input) {
			if (!Array.isArray(pair) || pair.length !== 2) throw new TypeError("Array search parameters must be provided in [[key, value], ...] format");
			result.append(String(pair[0]), String(pair[1]));
		}
		else if (isObject(input)) {
			for (const [key, value] of Object.entries(input)) if (value !== void 0) result.append(key, String(value));
		} else {
			const parameters = new URLSearchParams(input);
			for (const [key, value] of parameters.entries()) result.append(key, value);
		}
	}
	return result;
};
var deepMerge = (...sources) => {
	let returnValue = {};
	let headers = {};
	let hooks = {};
	let searchParameters;
	const signals = [];
	for (const source of sources) if (Array.isArray(source)) {
		if (!Array.isArray(returnValue)) returnValue = [];
		returnValue = [...returnValue, ...source];
	} else if (isObject(source)) {
		for (let [key, value] of Object.entries(source)) {
			if (key === "signal" && value instanceof globalThis.AbortSignal) {
				signals.push(value);
				continue;
			}
			if (key === "context") {
				if (value !== void 0 && value !== null && (!isObject(value) || Array.isArray(value))) throw new TypeError("The `context` option must be an object");
				returnValue = {
					...returnValue,
					context: value === void 0 || value === null ? {} : {
						...returnValue.context,
						...value
					}
				};
				continue;
			}
			if (key === "searchParams") {
				if (value === void 0 || value === null) searchParameters = void 0;
				else searchParameters = searchParameters === void 0 ? value : appendSearchParameters(searchParameters, value);
				continue;
			}
			if (isObject(value) && key in returnValue) value = deepMerge(returnValue[key], value);
			returnValue = {
				...returnValue,
				[key]: value
			};
		}
		if (isObject(source.hooks)) {
			hooks = mergeHooks(hooks, source.hooks);
			returnValue.hooks = hooks;
		}
		if (isObject(source.headers)) {
			headers = mergeHeaders(headers, source.headers);
			returnValue.headers = headers;
		}
	}
	if (searchParameters !== void 0) returnValue.searchParams = searchParameters;
	if (signals.length > 0) {
		if (signals.length === 1) returnValue.signal = signals[0];
		else if (supportsAbortSignal) returnValue.signal = AbortSignal.any(signals);
		else returnValue.signal = signals.at(-1);
	}
	return returnValue;
};
//#endregion
//#region node_modules/ky/distribution/utils/normalize.js
var normalizeRequestMethod = (input) => requestMethods.includes(input) ? input.toUpperCase() : input;
var defaultRetryOptions = {
	limit: 2,
	methods: [
		"get",
		"put",
		"head",
		"delete",
		"options",
		"trace"
	],
	statusCodes: [
		408,
		413,
		429,
		500,
		502,
		503,
		504
	],
	afterStatusCodes: [
		413,
		429,
		503
	],
	maxRetryAfter: Number.POSITIVE_INFINITY,
	backoffLimit: Number.POSITIVE_INFINITY,
	delay: (attemptCount) => .3 * 2 ** (attemptCount - 1) * 1e3,
	jitter: void 0,
	retryOnTimeout: false
};
var normalizeRetryOptions = (retry = {}) => {
	if (typeof retry === "number") return {
		...defaultRetryOptions,
		limit: retry
	};
	if (retry.methods && !Array.isArray(retry.methods)) throw new Error("retry.methods must be an array");
	retry.methods &&= retry.methods.map((method) => method.toLowerCase());
	if (retry.statusCodes && !Array.isArray(retry.statusCodes)) throw new Error("retry.statusCodes must be an array");
	const normalizedRetry = Object.fromEntries(Object.entries(retry).filter(([, value]) => value !== void 0));
	return {
		...defaultRetryOptions,
		...normalizedRetry
	};
};
//#endregion
//#region node_modules/ky/distribution/errors/TimeoutError.js
var TimeoutError$1 = class extends Error {
	request;
	constructor(request) {
		super(`Request timed out: ${request.method} ${request.url}`);
		this.name = "TimeoutError";
		this.request = request;
	}
};
//#endregion
//#region node_modules/ky/distribution/utils/timeout.js
async function timeout(request, init, abortController, options) {
	return new Promise((resolve, reject) => {
		const timeoutId = setTimeout(() => {
			if (abortController) abortController.abort();
			reject(new TimeoutError$1(request));
		}, options.timeout);
		options.fetch(request, init).then(resolve).catch(reject).then(() => {
			clearTimeout(timeoutId);
		});
	});
}
//#endregion
//#region node_modules/ky/distribution/utils/delay.js
async function delay(ms, { signal }) {
	return new Promise((resolve, reject) => {
		if (signal) {
			signal.throwIfAborted();
			signal.addEventListener("abort", abortHandler, { once: true });
		}
		function abortHandler() {
			clearTimeout(timeoutId);
			reject(signal.reason);
		}
		const timeoutId = setTimeout(() => {
			signal?.removeEventListener("abort", abortHandler);
			resolve();
		}, ms);
	});
}
//#endregion
//#region node_modules/ky/distribution/utils/options.js
var findUnknownOptions = (request, options) => {
	const unknownOptions = {};
	for (const key in options) {
		if (!Object.hasOwn(options, key)) continue;
		if (!(key in requestOptionsRegistry) && !(key in kyOptionKeys) && (!(key in request) || key in vendorSpecificOptions)) unknownOptions[key] = options[key];
	}
	return unknownOptions;
};
var hasSearchParameters = (search) => {
	if (search === void 0) return false;
	if (Array.isArray(search)) return search.length > 0;
	if (search instanceof URLSearchParams) return search.size > 0;
	if (typeof search === "object") return Object.keys(search).length > 0;
	if (typeof search === "string") return search.trim().length > 0;
	return Boolean(search);
};
//#endregion
//#region node_modules/ky/distribution/utils/type-guards.js
/**
Type guard to check if an error is an HTTPError.

@param error - The error to check
@returns `true` if the error is an HTTPError, `false` otherwise

@example
```
import ky, {isHTTPError} from 'ky';
try {
const response = await ky.get('/api/data');
} catch (error) {
if (isHTTPError(error)) {
console.log('HTTP error status:', error.response.status);
}
}
```
*/
function isHTTPError(error) {
	return error instanceof HTTPError || error?.name === HTTPError.name;
}
/**
Type guard to check if an error is a TimeoutError.

@param error - The error to check
@returns `true` if the error is a TimeoutError, `false` otherwise

@example
```
import ky, {isTimeoutError} from 'ky';
try {
const response = await ky.get('/api/data', { timeout: 1000 });
} catch (error) {
if (isTimeoutError(error)) {
console.log('Request timed out:', error.request.url);
}
}
```
*/
function isTimeoutError(error) {
	return error instanceof TimeoutError$1 || error?.name === TimeoutError$1.name;
}
//#endregion
//#region node_modules/ky/distribution/core/Ky.js
var Ky = class Ky {
	static create(input, options) {
		const ky = new Ky(input, options);
		const function_ = async () => {
			if (typeof ky.#options.timeout === "number" && ky.#options.timeout > 2147483647) throw new RangeError(`The \`timeout\` option cannot be greater than ${maxSafeTimeout}`);
			await Promise.resolve();
			let response = await ky.#fetch();
			for (const hook of ky.#options.hooks.afterResponse) {
				const clonedResponse = ky.#decorateResponse(response.clone());
				let modifiedResponse;
				try {
					modifiedResponse = await hook(ky.request, ky.#getNormalizedOptions(), clonedResponse, { retryCount: ky.#retryCount });
				} catch (error) {
					ky.#cancelResponseBody(clonedResponse);
					ky.#cancelResponseBody(response);
					throw error;
				}
				if (modifiedResponse instanceof RetryMarker) {
					ky.#cancelResponseBody(clonedResponse);
					ky.#cancelResponseBody(response);
					throw new ForceRetryError(modifiedResponse.options);
				}
				const nextResponse = modifiedResponse instanceof globalThis.Response ? modifiedResponse : response;
				if (clonedResponse !== nextResponse) ky.#cancelResponseBody(clonedResponse);
				if (response !== nextResponse) ky.#cancelResponseBody(response);
				response = nextResponse;
			}
			ky.#decorateResponse(response);
			if (!response.ok && (typeof ky.#options.throwHttpErrors === "function" ? ky.#options.throwHttpErrors(response.status) : ky.#options.throwHttpErrors)) {
				let error = new HTTPError(response, ky.request, ky.#getNormalizedOptions());
				for (const hook of ky.#options.hooks.beforeError) error = await hook(error, { retryCount: ky.#retryCount });
				throw error;
			}
			if (ky.#options.onDownloadProgress) {
				if (typeof ky.#options.onDownloadProgress !== "function") throw new TypeError("The `onDownloadProgress` option must be a function");
				if (!supportsResponseStreams) throw new Error("Streams are not supported in your environment. `ReadableStream` is missing.");
				const progressResponse = response.clone();
				ky.#cancelResponseBody(response);
				return streamResponse(progressResponse, ky.#options.onDownloadProgress);
			}
			return response;
		};
		const result = ky.#retry(function_).finally(() => {
			const originalRequest = ky.#originalRequest;
			ky.#cancelBody(originalRequest?.body ?? void 0);
			ky.#cancelBody(ky.request.body ?? void 0);
		});
		for (const [type, mimeType] of Object.entries(responseTypes)) {
			if (type === "bytes" && typeof globalThis.Response?.prototype?.bytes !== "function") continue;
			result[type] = async () => {
				ky.request.headers.set("accept", ky.request.headers.get("accept") || mimeType);
				const response = await result;
				if (type === "json") {
					if (response.status === 204) return "";
					const text = await response.text();
					if (text === "") return "";
					if (options.parseJson) return options.parseJson(text);
					return JSON.parse(text);
				}
				return response[type]();
			};
		}
		return result;
	}
	static #normalizeSearchParams(searchParams) {
		if (searchParams && typeof searchParams === "object" && !Array.isArray(searchParams) && !(searchParams instanceof URLSearchParams)) return Object.fromEntries(Object.entries(searchParams).filter(([, value]) => value !== void 0));
		return searchParams;
	}
	request;
	#abortController;
	#retryCount = 0;
	#input;
	#options;
	#originalRequest;
	#userProvidedAbortSignal;
	#cachedNormalizedOptions;
	constructor(input, options = {}) {
		this.#input = input;
		this.#options = {
			...options,
			headers: mergeHeaders(this.#input.headers, options.headers),
			hooks: mergeHooks({
				beforeRequest: [],
				beforeRetry: [],
				beforeError: [],
				afterResponse: []
			}, options.hooks),
			method: normalizeRequestMethod(options.method ?? this.#input.method ?? "GET"),
			prefixUrl: String(options.prefixUrl || ""),
			retry: normalizeRetryOptions(options.retry),
			throwHttpErrors: options.throwHttpErrors ?? true,
			timeout: options.timeout ?? 1e4,
			fetch: options.fetch ?? globalThis.fetch.bind(globalThis),
			context: options.context ?? {}
		};
		if (typeof this.#input !== "string" && !(this.#input instanceof URL || this.#input instanceof globalThis.Request)) throw new TypeError("`input` must be a string, URL, or Request");
		if (this.#options.prefixUrl && typeof this.#input === "string") {
			if (this.#input.startsWith("/")) throw new Error("`input` must not begin with a slash when using `prefixUrl`");
			if (!this.#options.prefixUrl.endsWith("/")) this.#options.prefixUrl += "/";
			this.#input = this.#options.prefixUrl + this.#input;
		}
		if (supportsAbortController && supportsAbortSignal) {
			this.#userProvidedAbortSignal = this.#options.signal ?? this.#input.signal;
			this.#abortController = new globalThis.AbortController();
			this.#options.signal = this.#userProvidedAbortSignal ? AbortSignal.any([this.#userProvidedAbortSignal, this.#abortController.signal]) : this.#abortController.signal;
		}
		if (supportsRequestStreams) this.#options.duplex = "half";
		if (this.#options.json !== void 0) {
			this.#options.body = this.#options.stringifyJson?.(this.#options.json) ?? JSON.stringify(this.#options.json);
			this.#options.headers.set("content-type", this.#options.headers.get("content-type") ?? "application/json");
		}
		const userProvidedContentType = options.headers && new globalThis.Headers(options.headers).has("content-type");
		if (this.#input instanceof globalThis.Request && (supportsFormData && this.#options.body instanceof globalThis.FormData || this.#options.body instanceof URLSearchParams) && !userProvidedContentType) this.#options.headers.delete("content-type");
		this.request = new globalThis.Request(this.#input, this.#options);
		if (hasSearchParameters(this.#options.searchParams)) {
			const searchParams = "?" + (typeof this.#options.searchParams === "string" ? this.#options.searchParams.replace(/^\?/, "") : new URLSearchParams(Ky.#normalizeSearchParams(this.#options.searchParams)).toString());
			const url = this.request.url.replace(/(?:\?.*?)?(?=#|$)/, searchParams);
			this.request = new globalThis.Request(url, this.#options);
		}
		if (this.#options.onUploadProgress) {
			if (typeof this.#options.onUploadProgress !== "function") throw new TypeError("The `onUploadProgress` option must be a function");
			if (!supportsRequestStreams) throw new Error("Request streams are not supported in your environment. The `duplex` option for `Request` is not available.");
			this.request = this.#wrapRequestWithUploadProgress(this.request, this.#options.body ?? void 0);
		}
	}
	#calculateDelay() {
		const retryDelay = this.#options.retry.delay(this.#retryCount);
		let jitteredDelay = retryDelay;
		if (this.#options.retry.jitter === true) jitteredDelay = Math.random() * retryDelay;
		else if (typeof this.#options.retry.jitter === "function") {
			jitteredDelay = this.#options.retry.jitter(retryDelay);
			if (!Number.isFinite(jitteredDelay) || jitteredDelay < 0) jitteredDelay = retryDelay;
		}
		const backoffLimit = this.#options.retry.backoffLimit ?? Number.POSITIVE_INFINITY;
		return Math.min(backoffLimit, jitteredDelay);
	}
	async #calculateRetryDelay(error) {
		this.#retryCount++;
		if (this.#retryCount > this.#options.retry.limit) throw error;
		const errorObject = error instanceof Error ? error : new NonError(error);
		if (errorObject instanceof ForceRetryError) return errorObject.customDelay ?? this.#calculateDelay();
		if (!this.#options.retry.methods.includes(this.request.method.toLowerCase())) throw error;
		if (this.#options.retry.shouldRetry !== void 0) {
			const result = await this.#options.retry.shouldRetry({
				error: errorObject,
				retryCount: this.#retryCount
			});
			if (result === false) throw error;
			if (result === true) return this.#calculateDelay();
		}
		if (isTimeoutError(error) && !this.#options.retry.retryOnTimeout) throw error;
		if (isHTTPError(error)) {
			if (!this.#options.retry.statusCodes.includes(error.response.status)) throw error;
			const retryAfter = error.response.headers.get("Retry-After") ?? error.response.headers.get("RateLimit-Reset") ?? error.response.headers.get("X-RateLimit-Retry-After") ?? error.response.headers.get("X-RateLimit-Reset") ?? error.response.headers.get("X-Rate-Limit-Reset");
			if (retryAfter && this.#options.retry.afterStatusCodes.includes(error.response.status)) {
				let after = Number(retryAfter) * 1e3;
				if (Number.isNaN(after)) after = Date.parse(retryAfter) - Date.now();
				else if (after >= Date.parse("2024-01-01")) after -= Date.now();
				const max = this.#options.retry.maxRetryAfter ?? after;
				return after < max ? after : max;
			}
			if (error.response.status === 413) throw error;
		}
		return this.#calculateDelay();
	}
	#decorateResponse(response) {
		if (this.#options.parseJson) response.json = async () => this.#options.parseJson(await response.text());
		return response;
	}
	#cancelBody(body) {
		if (!body) return;
		body.cancel().catch(() => void 0);
	}
	#cancelResponseBody(response) {
		this.#cancelBody(response.body ?? void 0);
	}
	async #retry(function_) {
		try {
			return await function_();
		} catch (error) {
			const ms = Math.min(await this.#calculateRetryDelay(error), maxSafeTimeout);
			if (this.#retryCount < 1) throw error;
			await delay(ms, this.#userProvidedAbortSignal ? { signal: this.#userProvidedAbortSignal } : {});
			if (error instanceof ForceRetryError && error.customRequest) {
				const managedRequest = this.#options.signal ? new globalThis.Request(error.customRequest, { signal: this.#options.signal }) : new globalThis.Request(error.customRequest);
				this.#assignRequest(managedRequest);
			}
			for (const hook of this.#options.hooks.beforeRetry) {
				const hookResult = await hook({
					request: this.request,
					options: this.#getNormalizedOptions(),
					error,
					retryCount: this.#retryCount
				});
				if (hookResult instanceof globalThis.Request) {
					this.#assignRequest(hookResult);
					break;
				}
				if (hookResult instanceof globalThis.Response) return hookResult;
				if (hookResult === stop) return;
			}
			return this.#retry(function_);
		}
	}
	async #fetch() {
		if (this.#abortController?.signal.aborted) {
			this.#abortController = new globalThis.AbortController();
			this.#options.signal = this.#userProvidedAbortSignal ? AbortSignal.any([this.#userProvidedAbortSignal, this.#abortController.signal]) : this.#abortController.signal;
			this.request = new globalThis.Request(this.request, { signal: this.#options.signal });
		}
		for (const hook of this.#options.hooks.beforeRequest) {
			const result = await hook(this.request, this.#getNormalizedOptions(), { retryCount: this.#retryCount });
			if (result instanceof Response) return result;
			if (result instanceof globalThis.Request) {
				this.#assignRequest(result);
				break;
			}
		}
		const nonRequestOptions = findUnknownOptions(this.request, this.#options);
		this.#originalRequest = this.request;
		this.request = this.#originalRequest.clone();
		if (this.#options.timeout === false) return this.#options.fetch(this.#originalRequest, nonRequestOptions);
		return timeout(this.#originalRequest, nonRequestOptions, this.#abortController, this.#options);
	}
	#getNormalizedOptions() {
		if (!this.#cachedNormalizedOptions) {
			const { hooks, ...normalizedOptions } = this.#options;
			this.#cachedNormalizedOptions = Object.freeze(normalizedOptions);
		}
		return this.#cachedNormalizedOptions;
	}
	#assignRequest(request) {
		this.#cachedNormalizedOptions = void 0;
		this.request = this.#wrapRequestWithUploadProgress(request);
	}
	#wrapRequestWithUploadProgress(request, originalBody) {
		if (!this.#options.onUploadProgress || !request.body) return request;
		return streamRequest(request, this.#options.onUploadProgress, originalBody ?? this.#options.body ?? void 0);
	}
};
//#endregion
//#region node_modules/ky/distribution/index.js
/*! MIT License © Sindre Sorhus */
var createInstance = (defaults) => {
	const ky = (input, options) => Ky.create(input, validateAndMerge(defaults, options));
	for (const method of requestMethods) ky[method] = (input, options) => Ky.create(input, validateAndMerge(defaults, options, { method }));
	ky.create = (newDefaults) => createInstance(validateAndMerge(newDefaults));
	ky.extend = (newDefaults) => {
		if (typeof newDefaults === "function") newDefaults = newDefaults(defaults ?? {});
		return createInstance(validateAndMerge(defaults, newDefaults));
	};
	ky.stop = stop;
	ky.retry = retry;
	return ky;
};
var ky$1 = createInstance();
//#endregion
//#region node_modules/ox/_esm/core/TypedData.js
/**
* Asserts that [EIP-712 Typed Data](https://eips.ethereum.org/EIPS/eip-712) is valid.
*
* @example
* ```ts twoslash
* import { TypedData } from 'ox'
*
* TypedData.assert({
*   domain: {
*     name: 'Ether!',
*     version: '1',
*     chainId: 1,
*     verifyingContract: '0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC',
*   },
*   primaryType: 'Foo',
*   types: {
*     Foo: [
*       { name: 'address', type: 'address' },
*       { name: 'name', type: 'string' },
*       { name: 'foo', type: 'string' },
*     ],
*   },
*   message: {
*     address: '0xb9CAB4F0E46F7F6b1024b5A7463734fa68E633f9',
*     name: 'jxom',
*     foo: '0xb9CAB4F0E46F7F6b1024b5A7463734fa68E633f9',
*   },
* })
* ```
*
* @param value - The Typed Data to validate.
*/
function assert$1(value) {
	const { domain, message, primaryType, types } = value;
	const validateData = (struct, data) => {
		for (const param of struct) {
			const { name, type } = param;
			const value = data[name];
			const integerMatch = type.match(integerRegex$1);
			if (integerMatch && (typeof value === "number" || typeof value === "bigint")) {
				const [, base, size_] = integerMatch;
				fromNumber$1(value, {
					signed: base === "int",
					size: Number.parseInt(size_ ?? "", 10) / 8
				});
			}
			if (type === "address" && typeof value === "string" && !validate(value)) throw new InvalidAddressError$1({
				address: value,
				cause: new InvalidInputError()
			});
			const bytesMatch = type.match(bytesRegex$1);
			if (bytesMatch) {
				const [, size] = bytesMatch;
				if (size && size$3(value) !== Number.parseInt(size, 10)) throw new BytesSizeMismatchError$1({
					expectedSize: Number.parseInt(size, 10),
					givenSize: size$3(value)
				});
				if (size && value.length % 2 !== 0) throw new InvalidLengthError(value);
			}
			if (Object.hasOwn(types, type)) validateData(types[type], value);
		}
	};
	for (const type of Object.keys(types)) validateReference$1(type);
	for (const struct of Object.values(types)) for (const field of struct ?? []) validateField$1(field.type, types);
	if (types.EIP712Domain && domain) {
		if (typeof domain !== "object") throw new InvalidDomainError$1({ domain });
		validateData(types.EIP712Domain, domain);
	}
	if (primaryType !== "EIP712Domain") {
		if (types[primaryType]) validateData(types[primaryType], message);
		else throw new InvalidPrimaryTypeError$1({
			primaryType,
			types
		});
	}
}
/**
* Encodes typed data in [EIP-712 format](https://eips.ethereum.org/EIPS/eip-712): `0x19 ‖ 0x01 ‖ domainSeparator ‖ hashStruct(message)`.
*
* @example
* ```ts twoslash
* import { TypedData, Hash } from 'ox'
*
* const data = TypedData.encode({ // [!code focus:33]
*   domain: {
*     name: 'Ether Mail',
*     version: '1',
*     chainId: 1,
*     verifyingContract: '0x0000000000000000000000000000000000000000',
*   },
*   types: {
*     Person: [
*       { name: 'name', type: 'string' },
*       { name: 'wallet', type: 'address' },
*     ],
*     Mail: [
*       { name: 'from', type: 'Person' },
*       { name: 'to', type: 'Person' },
*       { name: 'contents', type: 'string' },
*     ],
*   },
*   primaryType: 'Mail',
*   message: {
*     from: {
*       name: 'Cow',
*       wallet: '0xCD2a3d9F938E13CD947Ec05AbC7FE734Df8DD826',
*     },
*     to: {
*       name: 'Bob',
*       wallet: '0xbBbBBBBbbBBBbbbBbbBbbbbBBbBbbbbBbBbbBBbB',
*     },
*     contents: 'Hello, Bob!',
*   },
* })
* // @log: '0x19012fdf3441fcaf4f30c7e16292b258a5d7054a4e2e00dbd7b7d2f467f2b8fb9413c52c0ee5d84264471806290a3f2c4cecfc5490626bf912d01f240d7a274b371e'
* // @log: (0x19 ‖ 0x01 ‖ domainSeparator ‖ hashStruct(message))
*
* const hash = Hash.keccak256(data)
* ```
*
* @param value - The Typed Data to encode.
* @returns The encoded Typed Data.
*/
function encode(value) {
	const { domain = {}, message, primaryType } = value;
	const types = {
		EIP712Domain: extractEip712DomainTypes(domain),
		...value.types
	};
	assert$1({
		domain,
		message,
		primaryType,
		types
	});
	const parts = ["0x19", "0x01"];
	if (domain) parts.push(hashDomain$1({
		domain,
		types
	}));
	if (primaryType !== "EIP712Domain") parts.push(hashStruct$1({
		data: message,
		primaryType,
		types
	}));
	return concat$2(...parts);
}
/**
* Encodes [EIP-712 Typed Data](https://eips.ethereum.org/EIPS/eip-712) schema for the provided primaryType.
*
* @example
* ```ts twoslash
* import { TypedData } from 'ox'
*
* TypedData.encodeType({
*   types: {
*     Foo: [
*       { name: 'address', type: 'address' },
*       { name: 'name', type: 'string' },
*       { name: 'foo', type: 'string' },
*     ],
*   },
*   primaryType: 'Foo',
* })
* // @log: 'Foo(address address,string name,string foo)'
* ```
*
* @param value - The Typed Data schema.
* @returns The encoded type.
*/
function encodeType$1(value) {
	const { primaryType, types } = value;
	let result = "";
	const unsortedDeps = findTypeDependencies$1({
		primaryType,
		types
	});
	unsortedDeps.delete(primaryType);
	const deps = [primaryType, ...Array.from(unsortedDeps).sort()];
	for (const type of deps) result += `${type}(${(types[type] ?? []).map(({ name, type: t }) => `${t} ${name}`).join(",")})`;
	return result;
}
/**
* Gets [EIP-712 Typed Data](https://eips.ethereum.org/EIPS/eip-712) schema for EIP-721 domain.
*
* A field is part of the schema when it is present on the domain (not `undefined` or `null`).
*
* @example
* ```ts twoslash
* import { TypedData } from 'ox'
*
* TypedData.extractEip712DomainTypes({
*   name: 'Ether!',
*   version: '1',
*   chainId: 1,
*   verifyingContract: '0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC',
* })
* // @log: [
* // @log:   { 'name': 'name', 'type': 'string' },
* // @log:   { 'name': 'version', 'type': 'string' },
* // @log:   { 'name': 'chainId', 'type': 'uint256' },
* // @log:   { 'name': 'verifyingContract', 'type': 'address' },
* // @log: ]
* ```
*
* @param domain - The EIP-712 domain.
* @returns The EIP-712 domain schema.
*/
function extractEip712DomainTypes(domain) {
	return [
		domain?.name != null && {
			name: "name",
			type: "string"
		},
		domain?.version != null && {
			name: "version",
			type: "string"
		},
		domain?.chainId != null && {
			name: "chainId",
			type: "uint256"
		},
		domain?.verifyingContract != null && {
			name: "verifyingContract",
			type: "address"
		},
		domain?.salt != null && {
			name: "salt",
			type: "bytes32"
		}
	].filter(Boolean);
}
/**
* Gets the payload to use for signing typed data in [EIP-712 format](https://eips.ethereum.org/EIPS/eip-712).
*
* @example
* ```ts twoslash
* import { Secp256k1, TypedData, Hash } from 'ox'
*
* const payload = TypedData.getSignPayload({ // [!code focus:99]
*   domain: {
*     name: 'Ether Mail',
*     version: '1',
*     chainId: 1,
*     verifyingContract: '0x0000000000000000000000000000000000000000',
*   },
*   types: {
*     Person: [
*       { name: 'name', type: 'string' },
*       { name: 'wallet', type: 'address' },
*     ],
*     Mail: [
*       { name: 'from', type: 'Person' },
*       { name: 'to', type: 'Person' },
*       { name: 'contents', type: 'string' },
*     ],
*   },
*   primaryType: 'Mail',
*   message: {
*     from: {
*       name: 'Cow',
*       wallet: '0xCD2a3d9F938E13CD947Ec05AbC7FE734Df8DD826',
*     },
*     to: {
*       name: 'Bob',
*       wallet: '0xbBbBBBBbbBBBbbbBbbBbbbbBBbBbbbbBbBbbBBbB',
*     },
*     contents: 'Hello, Bob!',
*   },
* })
*
* const signature = Secp256k1.sign({ payload, privateKey: '0x...' })
* ```
*
* @param value - The typed data to get the sign payload for.
* @returns The payload to use for signing.
*/
function getSignPayload(value) {
	return keccak256$1(encode(value));
}
/**
* Hashes [EIP-712 Typed Data](https://eips.ethereum.org/EIPS/eip-712) domain.
*
* @example
* ```ts twoslash
* import { TypedData } from 'ox'
*
* TypedData.hashDomain({
*   domain: {
*     name: 'Ether Mail',
*     version: '1',
*     chainId: 1,
*     verifyingContract: '0x0000000000000000000000000000000000000000',
*   },
* })
* // @log: '0x6192106f129ce05c9075d319c1fa6ea9b3ae37cbd0c1ef92e2be7137bb07baa1'
* ```
*
* @param value - The Typed Data domain and types.
* @returns The hashed domain.
*/
function hashDomain$1(value) {
	const { domain, types } = value;
	return hashStruct$1({
		data: domain,
		primaryType: "EIP712Domain",
		types: {
			...types,
			EIP712Domain: types?.EIP712Domain || extractEip712DomainTypes(domain)
		}
	});
}
/**
* Hashes [EIP-712 Typed Data](https://eips.ethereum.org/EIPS/eip-712) struct.
*
* @example
* ```ts twoslash
* import { TypedData } from 'ox'
*
* TypedData.hashStruct({
*   types: {
*     Foo: [
*       { name: 'address', type: 'address' },
*       { name: 'name', type: 'string' },
*       { name: 'foo', type: 'string' },
*     ],
*   },
*   primaryType: 'Foo',
*   data: {
*     address: '0xb9CAB4F0E46F7F6b1024b5A7463734fa68E633f9',
*     name: 'jxom',
*     foo: '0xb9CAB4F0E46F7F6b1024b5A7463734fa68E633f9',
*   },
* })
* // @log: '0x996fb3b6d48c50312d69abdd4c1b6fb02057c85aa86bb8d04c6f023326a168ce'
* ```
*
* @param value - The Typed Data struct to hash.
* @returns The hashed Typed Data struct.
*/
function hashStruct$1(value) {
	const { data, primaryType, types } = value;
	return keccak256$1(encodeData$1({
		data,
		primaryType,
		types
	}));
}
/** Thrown when the bytes size of a typed data value does not match the expected size. */
var BytesSizeMismatchError$1 = class extends BaseError$1 {
	constructor({ expectedSize, givenSize }) {
		super(`Expected bytes${expectedSize}, got bytes${givenSize}.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TypedData.BytesSizeMismatchError"
		});
	}
};
/** Thrown when the domain is invalid. */
var InvalidDomainError$1 = class extends BaseError$1 {
	constructor({ domain }) {
		super(`Invalid domain "${stringify$1(domain)}".`, { metaMessages: ["Must be a valid EIP-712 domain."] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TypedData.InvalidDomainError"
		});
	}
};
/** Thrown when the primary type of a typed data value is invalid. */
var InvalidPrimaryTypeError$1 = class extends BaseError$1 {
	constructor({ primaryType, types }) {
		super(`Invalid primary type \`${primaryType}\` must be one of \`${JSON.stringify(Object.keys(types))}\`.`, { metaMessages: ["Check that the primary type is a key in `types`."] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TypedData.InvalidPrimaryTypeError"
		});
	}
};
/** Thrown when the struct type is not a valid type. */
var InvalidStructTypeError$1 = class extends BaseError$1 {
	constructor({ type }) {
		super(`Struct type "${type}" is invalid.`, { metaMessages: ["Struct type must contain only letters, digits, \"_\", \"$\" and \":\", and must not be a Solidity type."] });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TypedData.InvalidStructTypeError"
		});
	}
};
/** Thrown when a field type is not a valid EIP-712 type. */
var InvalidTypeError = class extends BaseError$1 {
	constructor({ type }) {
		const isAlias = /^u?int(\[[0-9]*\])*$/.test(type);
		super(`Type "${type}" is not a valid EIP-712 type.`, { metaMessages: isAlias ? [`Use "${type.replace(/^(u?int)/, "$&256")}" instead.`] : void 0 });
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "TypedData.InvalidTypeError"
		});
	}
};
/** @internal */
function encodeData$1(value) {
	const { data, primaryType, types } = value;
	const encodedTypes = [{ type: "bytes32" }];
	const encodedValues = [hashType$1({
		primaryType,
		types
	})];
	for (const field of types[primaryType] ?? []) {
		const [type, value] = encodeField$1({
			types,
			name: field.name,
			type: field.type,
			value: data[field.name]
		});
		encodedTypes.push(type);
		encodedValues.push(value);
	}
	return encode$2(encodedTypes, encodedValues);
}
/** @internal */
function hashType$1(value) {
	const { primaryType, types } = value;
	return keccak256$1(fromString$1(encodeType$1({
		primaryType,
		types
	})));
}
/** @internal */
function encodeField$1(properties) {
	let { types, name, type, value } = properties;
	if (types[type] !== void 0) return [{ type: "bytes32" }, keccak256$1(encodeData$1({
		data: value,
		primaryType: type,
		types
	}))];
	if (type === "bytes") {
		value = `0x${(value.length % 2 ? "0" : "") + value.slice(2)}`;
		return [{ type: "bytes32" }, keccak256$1(value, { as: "Hex" })];
	}
	if (type === "string") return [{ type: "bytes32" }, keccak256$1(fromString(value), { as: "Hex" })];
	if (type.lastIndexOf("]") === type.length - 1) {
		const parsedType = type.slice(0, type.lastIndexOf("["));
		const typeValuePairs = value.map((item) => encodeField$1({
			name,
			type: parsedType,
			types,
			value: item
		}));
		return [{ type: "bytes32" }, keccak256$1(encode$2(typeValuePairs.map(([t]) => t), typeValuePairs.map(([, v]) => v)))];
	}
	return [{ type }, value];
}
var arraySuffixRegex = /(\[[0-9]*\])+$/;
var structNameRegex = /^[A-Za-z0-9_$:]+$/;
var solidityTypeNameRegex = /^(u?int|bytes)[0-9]*$/;
/** @internal */
function findTypeDependencies$1(value, results = /* @__PURE__ */ new Set()) {
	const { primaryType: primaryType_, types } = value;
	const primaryType = primaryType_.replace(arraySuffixRegex, "");
	if (results.has(primaryType) || types[primaryType] === void 0) return results;
	results.add(primaryType);
	for (const field of types[primaryType]) findTypeDependencies$1({
		primaryType: field.type,
		types
	}, results);
	return results;
}
/** @internal */
function validateField$1(type, types) {
	const baseType = type.replace(arraySuffixRegex, "");
	if (baseType === "int" || baseType === "uint") throw new InvalidTypeError({ type });
	if (!Object.hasOwn(types, baseType) && !isSolidityType$1(baseType)) throw new InvalidTypeError({ type });
}
/** @internal */
function isSolidityType$1(type) {
	return type === "address" || type === "bool" || type === "string" || bytesRegex$1.test(type) || integerRegex$1.test(type);
}
/** @internal */
function validateReference$1(type) {
	if (!structNameRegex.test(type) || type === "address" || type === "bool" || type === "string" || solidityTypeNameRegex.test(type)) throw new InvalidStructTypeError$1({ type });
}
//#endregion
//#region node_modules/ox/_esm/core/internal/entropy.js
var extraEntropy$1 = false;
//#endregion
//#region node_modules/ox/_esm/core/Secp256k1.js
/**
* Computes the secp256k1 ECDSA public key from a provided private key.
*
* @example
* ```ts twoslash
* import { Secp256k1 } from 'ox'
*
* const publicKey = Secp256k1.getPublicKey({ privateKey: '0x...' })
* ```
*
* @param options - The options to compute the public key.
* @returns The computed public key.
*/
function getPublicKey(options) {
	const { privateKey } = options;
	return from$4(secp256k1.ProjectivePoint.fromPrivateKey(from$6(privateKey).slice(2)));
}
/**
* Generates a random ECDSA private key on the secp256k1 curve.
*
* @example
* ```ts twoslash
* import { Secp256k1 } from 'ox'
*
* const privateKey = Secp256k1.randomPrivateKey()
* ```
*
* @param options - The options to generate the private key.
* @returns The generated private key.
*/
function randomPrivateKey(options = {}) {
	const { as = "Hex" } = options;
	const bytes = secp256k1.utils.randomPrivateKey();
	if (as === "Hex") return fromBytes$1(bytes);
	return bytes;
}
/**
* Signs the payload with the provided private key.
*
* @example
* ```ts twoslash
* import { Secp256k1 } from 'ox'
*
* const signature = Secp256k1.sign({ // [!code focus]
*   payload: '0xdeadbeef', // [!code focus]
*   privateKey: '0x...' // [!code focus]
* }) // [!code focus]
* ```
*
* @param options - The signing options.
* @returns The ECDSA {@link ox#Signature.Signature}.
*/
function sign$1(options) {
	const { extraEntropy = extraEntropy$1, hash, payload, privateKey } = options;
	const { r, s, recovery } = secp256k1.sign(from$5(payload), from$5(privateKey), {
		extraEntropy: typeof extraEntropy === "boolean" ? extraEntropy : from$6(extraEntropy).slice(2),
		lowS: true,
		...hash ? { prehash: true } : {}
	});
	return {
		r,
		s,
		yParity: recovery
	};
}
fromString("ox.secp256k1.fromSeed.v1");
//#endregion
//#region node_modules/ox/_esm/core/Signature.js
/**
* Asserts that a Signature is valid.
*
* @example
* ```ts twoslash
* import { Signature } from 'ox'
*
* Signature.assert({
*   r: -49782753348462494199823712700004552394425719014458918871452329774910450607807n,
*   s: 33726695977844476214676913201140481102225469284307016937915595756355928419768n,
*   yParity: 1,
* })
* // @error: InvalidSignatureRError:
* // @error: Value `-549...n` is an invalid r value.
* // @error: r must be a positive integer less than 2^256.
* ```
*
* @param signature - The signature object to assert.
*/
function assert(signature, options = {}) {
	const { recovered } = options;
	if (typeof signature.r === "undefined") throw new MissingPropertiesError({ signature });
	if (typeof signature.s === "undefined") throw new MissingPropertiesError({ signature });
	if (recovered && (signature.yParity === void 0 || signature.yParity === null)) throw new MissingPropertiesError({ signature });
	if (signature.r < 0n || signature.r > maxUint256$1) throw new InvalidRError({ value: signature.r });
	if (signature.s < 0n || signature.s > maxUint256$1) throw new InvalidSError({ value: signature.s });
	if (signature.yParity !== void 0 && signature.yParity !== 0 && signature.yParity !== 1) throw new InvalidYParityError$1({ value: signature.yParity });
}
/**
* Serializes a {@link ox#Signature.Signature} to {@link ox#Hex.Hex}.
*
* @example
* ```ts twoslash
* import { Signature } from 'ox'
*
* const signature = Signature.toHex({
*   r: 49782753348462494199823712700004552394425719014458918871452329774910450607807n,
*   s: 33726695977844476214676913201140481102225469284307016937915595756355928419768n,
*   yParity: 1
* })
* // @log: '0x6e100a352ec6ad1b70802290e18aeed190704973570f3b8ed42cb9808e2ea6bf4a90a229a244495b41890987806fcbd2d5d23fc0dbe5f5256c2613c039d76db81c'
* ```
*
* @param signature - The signature to serialize.
* @returns The serialized signature.
*/
function toHex$1(signature) {
	assert(signature);
	const r = signature.r;
	const s = signature.s;
	return concat$2(fromNumber$1(r, { size: 32 }), fromNumber$1(s, { size: 32 }), typeof signature.yParity === "number" ? fromNumber$1(yParityToV(signature.yParity), { size: 1 }) : "0x");
}
/**
* Converts a ECDSA `v` value to a `yParity` value.
*
* @example
* ```ts twoslash
* import { Signature } from 'ox'
*
* const v = Signature.yParityToV(1)
* // @log: 28
* ```
*
* @param yParity - The ECDSA `yParity` value to convert.
* @returns The `v` value.
*/
function yParityToV(yParity) {
	if (yParity === 0) return 27;
	if (yParity === 1) return 28;
	throw new InvalidYParityError$1({ value: yParity });
}
/** Thrown when the signature is missing either an `r`, `s`, or `yParity` property. */
var MissingPropertiesError = class extends BaseError$1 {
	constructor({ signature }) {
		super(`Signature \`${stringify$1(signature)}\` is missing either an \`r\`, \`s\`, or \`yParity\` property.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Signature.MissingPropertiesError"
		});
	}
};
/** Thrown when the signature has an invalid `r` value. */
var InvalidRError = class extends BaseError$1 {
	constructor({ value }) {
		super(`Value \`${value}\` is an invalid r value. r must be a positive integer less than 2^256.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Signature.InvalidRError"
		});
	}
};
/** Thrown when the signature has an invalid `s` value. */
var InvalidSError = class extends BaseError$1 {
	constructor({ value }) {
		super(`Value \`${value}\` is an invalid s value. s must be a positive integer less than 2^256.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Signature.InvalidSError"
		});
	}
};
/** Thrown when the signature has an invalid `yParity` value. */
var InvalidYParityError$1 = class extends BaseError$1 {
	constructor({ value }) {
		super(`Value \`${value}\` is an invalid y-parity value. Y-parity must be 0 or 1.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Signature.InvalidYParityError"
		});
	}
};
//#endregion
//#region node_modules/p-defer/index.js
function pDefer() {
	const deferred = {};
	deferred.promise = new Promise((resolve, reject) => {
		deferred.resolve = resolve;
		deferred.reject = reject;
	});
	return deferred;
}
//#endregion
//#region node_modules/it-pushable/dist/src/fifo.js
var FixedFIFO = class {
	buffer;
	mask;
	top;
	btm;
	next;
	constructor(hwm) {
		if (!(hwm > 0) || (hwm - 1 & hwm) !== 0) throw new Error("Max size for a FixedFIFO should be a power of two");
		this.buffer = new Array(hwm);
		this.mask = hwm - 1;
		this.top = 0;
		this.btm = 0;
		this.next = null;
	}
	push(data) {
		if (this.buffer[this.top] !== void 0) return false;
		this.buffer[this.top] = data;
		this.top = this.top + 1 & this.mask;
		return true;
	}
	shift() {
		const last = this.buffer[this.btm];
		if (last === void 0) return;
		this.buffer[this.btm] = void 0;
		this.btm = this.btm + 1 & this.mask;
		return last;
	}
	isEmpty() {
		return this.buffer[this.btm] === void 0;
	}
};
var FIFO = class {
	size;
	hwm;
	head;
	tail;
	constructor(options = {}) {
		this.hwm = options.splitLimit ?? 16;
		this.head = new FixedFIFO(this.hwm);
		this.tail = this.head;
		this.size = 0;
	}
	calculateSize(obj) {
		if (obj?.byteLength != null) return obj.byteLength;
		return 1;
	}
	push(val) {
		if (val?.value != null) this.size += this.calculateSize(val.value);
		if (!this.head.push(val)) {
			const prev = this.head;
			this.head = prev.next = new FixedFIFO(2 * this.head.buffer.length);
			this.head.push(val);
		}
	}
	shift() {
		let val = this.tail.shift();
		if (val === void 0 && this.tail.next != null) {
			const next = this.tail.next;
			this.tail.next = null;
			this.tail = next;
			val = this.tail.shift();
		}
		if (val?.value != null) this.size -= this.calculateSize(val.value);
		return val;
	}
	isEmpty() {
		return this.head.isEmpty();
	}
};
//#endregion
//#region node_modules/it-pushable/dist/src/index.js
/**
* @packageDocumentation
*
* An iterable that you can push values into.
*
* @example
*
* ```js
* import { pushable } from 'it-pushable'
*
* const source = pushable()
*
* setTimeout(() => source.push('hello'), 100)
* setTimeout(() => source.push('world'), 200)
* setTimeout(() => source.end(), 300)
*
* const start = Date.now()
*
* for await (const value of source) {
*   console.log(`got "${value}" after ${Date.now() - start}ms`)
* }
* console.log(`done after ${Date.now() - start}ms`)
*
* // Output:
* // got "hello" after 105ms
* // got "world" after 207ms
* // done after 309ms
* ```
*
* @example
*
* ```js
* import { pushableV } from 'it-pushable'
* import all from 'it-all'
*
* const source = pushableV()
*
* source.push(1)
* source.push(2)
* source.push(3)
* source.end()
*
* console.info(await all(source))
*
* // Output:
* // [ [1, 2, 3] ]
* ```
*/
var AbortError = class extends Error {
	type;
	code;
	constructor(message, code) {
		super(message ?? "The operation was aborted");
		this.type = "aborted";
		this.code = code ?? "ABORT_ERR";
	}
};
function pushable(options = {}) {
	const getNext = (buffer) => {
		const next = buffer.shift();
		if (next == null) return { done: true };
		if (next.error != null) throw next.error;
		return {
			done: next.done === true,
			value: next.value
		};
	};
	return _pushable(getNext, options);
}
function _pushable(getNext, options) {
	options = options ?? {};
	let onEnd = options.onEnd;
	let buffer = new FIFO();
	let pushable;
	let onNext;
	let ended;
	let drain = pDefer();
	const waitNext = async () => {
		try {
			if (!buffer.isEmpty()) return getNext(buffer);
			if (ended) return { done: true };
			return await new Promise((resolve, reject) => {
				onNext = (next) => {
					onNext = null;
					buffer.push(next);
					try {
						resolve(getNext(buffer));
					} catch (err) {
						reject(err);
					}
					return pushable;
				};
			});
		} finally {
			if (buffer.isEmpty()) queueMicrotask(() => {
				drain.resolve();
				drain = pDefer();
			});
		}
	};
	const bufferNext = (next) => {
		if (onNext != null) return onNext(next);
		buffer.push(next);
		return pushable;
	};
	const bufferError = (err) => {
		buffer = new FIFO();
		if (onNext != null) return onNext({ error: err });
		buffer.push({ error: err });
		return pushable;
	};
	const push = (value) => {
		if (ended) return pushable;
		if (options?.objectMode !== true && value?.byteLength == null) throw new Error("objectMode was not true but tried to push non-Uint8Array value");
		return bufferNext({
			done: false,
			value
		});
	};
	const end = (err) => {
		if (ended) return pushable;
		ended = true;
		return err != null ? bufferError(err) : bufferNext({ done: true });
	};
	const _return = () => {
		buffer = new FIFO();
		end();
		return { done: true };
	};
	const _throw = (err) => {
		end(err);
		return { done: true };
	};
	pushable = {
		[Symbol.asyncIterator]() {
			return this;
		},
		next: waitNext,
		return: _return,
		throw: _throw,
		push,
		end,
		get readableLength() {
			return buffer.size;
		},
		onEmpty: async (options) => {
			const signal = options?.signal;
			signal?.throwIfAborted();
			if (buffer.isEmpty()) return;
			let cancel;
			let listener;
			if (signal != null) cancel = new Promise((resolve, reject) => {
				listener = () => {
					reject(new AbortError());
				};
				signal.addEventListener("abort", listener);
			});
			try {
				await Promise.race([drain.promise, cancel]);
			} finally {
				if (listener != null && signal != null) signal?.removeEventListener("abort", listener);
			}
		}
	};
	if (onEnd == null) return pushable;
	const _pushable = pushable;
	pushable = {
		[Symbol.asyncIterator]() {
			return this;
		},
		next() {
			return _pushable.next();
		},
		throw(err) {
			_pushable.throw(err);
			if (onEnd != null) {
				onEnd(err);
				onEnd = void 0;
			}
			return { done: true };
		},
		return() {
			_pushable.return();
			if (onEnd != null) {
				onEnd();
				onEnd = void 0;
			}
			return { done: true };
		},
		push,
		end(err) {
			_pushable.end(err);
			if (onEnd != null) {
				onEnd(err);
				onEnd = void 0;
			}
			return pushable;
		},
		get readableLength() {
			return _pushable.readableLength;
		},
		onEmpty: (opts) => {
			return _pushable.onEmpty(opts);
		}
	};
	return pushable;
}
//#endregion
//#region node_modules/race-signal/dist/src/index.js
/**
* @packageDocumentation
*
* Pass a promise and an abort signal and await the result.
*
* @example Basic usage
*
* ```ts
* import { raceSignal } from 'race-signal'
*
* const controller = new AbortController()
*
* const promise = new Promise((resolve, reject) => {
*   setTimeout(() => {
*     resolve('a value')
*   }, 1000)
* })
*
* setTimeout(() => {
*   controller.abort()
* }, 500)
*
* // throws an AbortError
* const resolve = await raceSignal(promise, controller.signal)
* ```
*
* @example Overriding errors
*
* By default the thrown error is the `.reason` property of the signal but it's
* possible to override this behaviour with the `translateError` option:
*
* ```ts
* import { raceSignal } from 'race-signal'
*
* const controller = new AbortController()
*
* const promise = new Promise((resolve, reject) => {
*   setTimeout(() => {
*     resolve('a value')
*   }, 1000)
* })
*
* setTimeout(() => {
*   controller.abort()
* }, 500)
*
* // throws `Error('Oh no!')`
* const resolve = await raceSignal(promise, controller.signal, {
*   translateError: (signal) => {
*     // use `signal`, or don't
*     return new Error('Oh no!')
*   }
* })
* ```
*/
function defaultTranslate(signal) {
	return signal.reason;
}
function raceSignal(promise, signal, opts) {
	if (signal == null || promise == null) return promise;
	const translateError = opts?.translateError ?? defaultTranslate;
	if (signal.aborted) {
		promise.catch(() => {});
		return Promise.reject(translateError(signal));
	}
	let listener;
	return Promise.race([promise, new Promise((resolve, reject) => {
		listener = () => {
			reject(translateError(signal));
		};
		signal.addEventListener("abort", listener);
	})]).finally(() => {
		if (listener != null) signal.removeEventListener("abort", listener);
	});
}
//#endregion
//#region node_modules/it-queueless-pushable/dist/src/index.js
/**
* @packageDocumentation
*
* A pushable async generator that waits until the current value is consumed
* before allowing a new value to be pushed.
*
* Useful for when you don't want to keep memory usage under control and/or
* allow a downstream consumer to dictate how fast data flows through a pipe,
* but you want to be able to apply a transform to that data.
*
* @example
*
* ```typescript
* import { queuelessPushable } from 'it-queueless-pushable'
*
* const pushable = queuelessPushable<string>()
*
* // run asynchronously
* Promise.resolve().then(async () => {
*   // push a value - the returned promise will not resolve until the value is
*   // read from the pushable
*   await pushable.push('hello')
* })
*
* // read a value
* const result = await pushable.next()
* console.info(result) // { done: false, value: 'hello' }
* ```
*/
var QueuelessPushable = class {
	readNext;
	haveNext;
	ended;
	nextResult;
	error;
	constructor() {
		this.ended = false;
		this.readNext = pDefer();
		this.haveNext = pDefer();
	}
	[Symbol.asyncIterator]() {
		return this;
	}
	async next() {
		if (this.nextResult == null) await this.haveNext.promise;
		if (this.nextResult == null) throw new Error("HaveNext promise resolved but nextResult was undefined");
		const nextResult = this.nextResult;
		this.nextResult = void 0;
		this.readNext.resolve();
		this.readNext = pDefer();
		return nextResult;
	}
	async throw(err) {
		this.ended = true;
		this.error = err;
		if (err != null) {
			this.haveNext.promise.catch(() => {});
			this.haveNext.reject(err);
		}
		return {
			done: true,
			value: void 0
		};
	}
	async return() {
		const result = {
			done: true,
			value: void 0
		};
		this.ended = true;
		this.nextResult = result;
		this.haveNext.resolve();
		return result;
	}
	async push(value, options) {
		await this._push(value, options);
	}
	async end(err, options) {
		if (err != null) await this.throw(err);
		else await this._push(void 0, options);
	}
	async _push(value, options) {
		if (value != null && this.ended) throw this.error ?? /* @__PURE__ */ new Error("Cannot push value onto an ended pushable");
		while (this.nextResult != null) await this.readNext.promise;
		if (value != null) this.nextResult = {
			done: false,
			value
		};
		else {
			this.ended = true;
			this.nextResult = {
				done: true,
				value: void 0
			};
		}
		this.haveNext.resolve();
		this.haveNext = pDefer();
		await raceSignal(this.readNext.promise, options?.signal, options);
	}
};
function queuelessPushable() {
	return new QueuelessPushable();
}
//#endregion
//#region node_modules/it-merge/dist/src/index.js
/**
* @packageDocumentation
*
* Merge several (async)iterables into one, yield values as they arrive.
*
* Nb. sources are iterated over in parallel so the order of emitted items is not guaranteed.
*
* @example
*
* ```javascript
* import merge from 'it-merge'
* import all from 'it-all'
*
* // This can also be an iterator, generator, etc
* const values1 = [0, 1, 2, 3, 4]
* const values2 = [5, 6, 7, 8, 9]
*
* const arr = all(merge(values1, values2))
*
* console.info(arr) // 0, 1, 2, 3, 4, 5, 6, 7, 8, 9
* ```
*
* Async sources must be awaited:
*
* ```javascript
* import merge from 'it-merge'
* import all from 'it-all'
*
* // This can also be an iterator, async iterator, generator, etc
* const values1 = async function * () {
*   yield * [0, 1, 2, 3, 4]
* }
* const values2 = async function * () {
*   yield * [5, 6, 7, 8, 9]
* }
*
* const arr = await all(merge(values1(), values2()))
*
* console.info(arr) // 0, 1, 5, 6, 2, 3, 4, 7, 8, 9  <- nb. order is not guaranteed
* ```
*/
function isAsyncIterable(thing) {
	return thing[Symbol.asyncIterator] != null;
}
async function addAllToPushable(iterators, output, signal) {
	try {
		await Promise.all(iterators.map(async (iterator) => {
			while (true) {
				const { value, done } = await iterator.next();
				if (done === true) break;
				await output.push(value, { signal });
				signal.throwIfAborted();
			}
		}));
		await output.end(void 0, { signal });
	} catch (err) {
		await output.end(err, { signal }).catch(() => {});
	}
}
async function* mergeSources(sources) {
	const controller = new AbortController();
	const output = queuelessPushable();
	const iterators = sources.map((source) => isAsyncIterable(source) ? source[Symbol.asyncIterator]() : source[Symbol.iterator]());
	addAllToPushable(iterators, output, controller.signal).catch(() => {});
	try {
		yield* output;
	} finally {
		controller.abort();
		for (const iterator of iterators) try {
			Promise.resolve(iterator.return?.()).catch(() => {});
		} catch {}
	}
}
function* mergeSyncSources(syncSources) {
	for (const source of syncSources) yield* source;
}
function merge(...sources) {
	const syncSources = [];
	for (const source of sources) if (!isAsyncIterable(source)) syncSources.push(source);
	if (syncSources.length === sources.length) return mergeSyncSources(syncSources);
	return mergeSources(sources);
}
//#endregion
//#region node_modules/@polymarket/client/dist/chunk-6SG4PPCD.js
function m(e, r) {
	let t = r.safeParse(e);
	if (t.success) return t.data;
	throw m$1.fromZodError(t.error);
}
var qn = bigint().positive().max((1n << 256n) - 1n);
var au = string().regex(/^0x02[0-9a-fA-F]{60}(?:00)?$/, "Expected a protocol V2 neg-risk condition ID (bytes31 or zero-padded bytes32)").refine((e) => it$1.safeParse(e.slice(0, 60)).success, "Condition ID must encode a valid neg-risk event").refine((e) => Number.parseInt(e.slice(60, 64), 16) <= Number.parseInt(e.slice(36, 40), 16), "Condition index must be at most the event arity (the Other index)").transform((e) => e.slice(0, 64).toLowerCase());
var rt = strictObject({
	conditionId: au,
	amount: qn
});
var tt = object({
	protocolEventId: it$1,
	amount: qn
});
var vn = tt.extend({ conditionIndex: number().int().min(0).max(65535) }).refine(({ protocolEventId: e, conditionIndex: r }) => r <= Number.parseInt(e.slice(36, 40), 16), {
	path: ["conditionIndex"],
	message: "Condition index must be at most the event arity (the Other index)"
});
var cu = 64;
var du = /^0x[0-9a-fA-F]{62}$/;
var uu = /^0x[0-9a-fA-F]{64}$/;
var as = "0x0000000000000000000000000000000000000000000000000000000000000000";
var lu = from$1("function approve(address spender, uint256 amount)");
var An = from$1("function allowance(address owner, address spender) view returns (uint256)");
var mu = from$1("function transfer(address recipient, uint256 amount)");
var fu = from$1("function authorizeSessionSigner(address sessionSigner, uint256 validUntil)");
var yu = from$1("function revokeSessionSigner(address sessionSigner)");
var Pu = from$1("function deposit(address token, uint256 amount, address to)");
var Ru = from$1("function setApprovalForAll(address operator, bool approved)");
var On = from$1("function isApprovedForAll(address account, address operator) view returns (bool)");
var kn = from$1("function balanceOf(address account, uint256 id) view returns (uint256)");
var wn = from$1("function balanceOfBatch(address[] accounts, uint256[] ids) view returns (uint256[])");
var gu = from$1("function splitPosition(address collateralToken, bytes32 parentCollectionId, bytes32 conditionId, uint256[] partition, uint256 amount)");
var Eu = from$1("function mergePositions(address collateralToken, bytes32 parentCollectionId, bytes32 conditionId, uint256[] partition, uint256 amount)");
var hu = from$1("function redeemPositions(address collateralToken, bytes32 parentCollectionId, bytes32 conditionId, uint256[] indexSets)");
var Su = from$1("function split(bytes31 conditionId, uint256 amount)");
var Tu = from$1("function convert(bytes29 eventId, uint16 conditionIndex, uint256 amount)");
var xu = from$1("function horizontalSplit(bytes29 eventId, uint256 amount)");
var Cu = from$1("function horizontalMerge(bytes29 eventId, uint256 amount)");
var bu = from$1("function merge(bytes31 conditionId, uint256 amount)");
var Iu = from$1("function redeem(bytes31 conditionId, uint256 outcomeIndex, uint256 amount)");
var qu = from$1("function prepareCondition(uint256[] legs) returns (bytes31)");
var vu = from$1("function multiSend(bytes)");
var Au = from$1("function proxy((uint8 typeCode, address to, uint256 value, bytes data)[] calls) returns (bytes[])");
var Ln = [1n, 2n];
var Ou = [1n, 2n];
var re$1 = (1n << 256n) - 1n;
function st(e, r, t) {
	if (t < 0n) throw new m$1("Approval amount must be non-negative");
	if (t > re$1) throw new m$1("Approval amount exceeds uint256 range");
	return {
		data: ku(r, t),
		to: e
	};
}
function Fn(e, r, t) {
	return {
		data: encodeData$2(An, [r, t]),
		to: e
	};
}
function Bn(e) {
	return decodeResult(An, e);
}
function ot(e, r, t) {
	return {
		data: wu(r, t),
		to: e
	};
}
function Mn(e, r, t) {
	return {
		data: encodeData$2(On, [r, t]),
		to: e
	};
}
function Un(e) {
	return decodeResult(On, e);
}
function Dn(e, r, t) {
	return {
		data: encodeData$2(kn, [r, Ae$1(BigInt(t), "Position ID")]),
		to: e
	};
}
function _n(e) {
	return decodeResult(kn, e);
}
function nt(e, r, t) {
	return {
		data: encodeData$2(wn, [t.map(() => r), t.map((s) => Ae$1(BigInt(s), "id"))]),
		to: e
	};
}
function it(e) {
	return decodeResult(wn, e);
}
function ps(e, r, t) {
	if (t < 0n) throw new m$1("Transfer amount must be non-negative");
	if (t > re$1) throw new m$1("Transfer amount exceeds uint256 range");
	return {
		data: Lu(r, t),
		to: e
	};
}
function zn(e, r, t) {
	return {
		data: encodeData$2(fu, [r, Ae$1(t, "Session key expiry")]),
		to: e
	};
}
function jn(e, r) {
	return {
		data: encodeData$2(yu, [r]),
		to: e
	};
}
function Wn(e, r, t, s) {
	if (t <= 0n) throw new m$1("Perps deposit amount must be positive");
	return {
		data: encodeData$2(Pu, [
			r,
			Ae$1(t, "Perps deposit amount"),
			s
		]),
		to: e
	};
}
function Hn(e, r, t, s) {
	return {
		data: Fu(r, t, s),
		to: e
	};
}
function Nn(e, r, t, s) {
	return {
		data: Bu(r, t, s),
		to: e
	};
}
function Gn(e, r, t) {
	return {
		data: Mu(r, t),
		to: e
	};
}
function Kn(e, r, t, s) {
	let o = m({
		protocolEventId: r,
		conditionIndex: t,
		amount: s
	}, vn);
	return {
		to: e,
		data: encodeData$2(Tu, [
			o.protocolEventId,
			o.conditionIndex,
			o.amount
		])
	};
}
function $n(e, r, t) {
	let s = m({
		protocolEventId: r,
		amount: t
	}, tt);
	return {
		to: e,
		data: encodeData$2(xu, [s.protocolEventId, s.amount])
	};
}
function Vn(e, r, t) {
	let s = m({
		protocolEventId: r,
		amount: t
	}, tt);
	return {
		to: e,
		data: encodeData$2(Cu, [s.protocolEventId, s.amount])
	};
}
function cs(e, r, t) {
	return {
		data: encodeData$2(Su, [ls(r), Ae$1(t, "Split amount")]),
		to: e
	};
}
function ds(e, r, t) {
	return {
		data: encodeData$2(bu, [ls(r), Ae$1(t, "Merge amount")]),
		to: e
	};
}
function at(e, r, t, s) {
	return {
		data: encodeData$2(Iu, [
			ls(r),
			BigInt(Uu(t)),
			Ae$1(s, "Redeem amount")
		]),
		to: e
	};
}
function us(e, r) {
	return {
		data: encodeData$2(qu, [r.map((t) => Ae$1(t, "Leg position ID"))]),
		to: e
	};
}
function ku(e, r$2) {
	return r(r$2 >= 0n, "Approval amount must be non-negative"), encodeData$2(lu, [e, r$2]);
}
function wu(e, r) {
	return encodeData$2(Ru, [e, r]);
}
function Lu(e, r) {
	return encodeData$2(mu, [e, r]);
}
function Fu(e, r, t) {
	return encodeData$2(gu, [
		e,
		as,
		r,
		Ln,
		Ae$1(t, "Split amount")
	]);
}
function Bu(e, r, t) {
	return encodeData$2(Eu, [
		e,
		as,
		r,
		Ln,
		Ae$1(t, "Merge amount")
	]);
}
function Mu(e, r) {
	return encodeData$2(hu, [
		e,
		as,
		r,
		Ou
	]);
}
function Ae$1(e, r) {
	if (e < 0n) throw new m$1(`${r} must be non-negative`);
	if (e > re$1) throw new m$1(`${r} exceeds uint256 range`);
	return e;
}
function ls(e) {
	if (du.test(e)) return e.toLowerCase();
	if (uu.test(e)) {
		let r = e.toLowerCase();
		if (r.endsWith("00") || r.endsWith("01")) return r.slice(0, cu);
	}
	throw new m$1("Protocol v2 condition ID must be bytes31, or bytes32 with a binary outcome byte");
}
function Uu(e) {
	if (e !== 0 && e !== 1) throw new m$1("Protocol v2 outcome index must be 0 or 1");
	return e;
}
function Yn(e) {
	return encodeData$2(Au, [e.map((r) => ({
		typeCode: 1,
		to: r.to,
		value: r.value ?? 0n,
		data: r.data
	}))]);
}
function Zn(e) {
	let r = e.map((t) => Du(t));
	return encodeData$2(vu, [r.length === 0 ? "0x" : encodePacked(Array.from({ length: r.length }, () => "bytes"), r)]);
}
function Du(e) {
	let r = e.value ?? 0n;
	return encodePacked([
		"uint8",
		"address",
		"uint256",
		"uint256",
		"bytes"
	], [
		0,
		e.to,
		r,
		BigInt((e.data.length - 2) / 2),
		e.data
	]);
}
var w$1 = number().int().positive();
function q$2(e, r, t = []) {
	function s() {
		return {
			async firstPage() {
				return {
					items: t,
					hasMore: false
				};
			},
			from() {
				return s();
			},
			async *[Symbol.asyncIterator]() {}
		};
	}
	function o(n = r) {
		return {
			async firstPage() {
				return e(n);
			},
			from(i) {
				return i === void 0 ? s() : o(i);
			},
			async *[Symbol.asyncIterator]() {
				let i = n, c$1 = new Set(n === void 0 ? [] : [n]);
				for (;;) {
					let y = await e(i);
					if (yield y, !y.hasMore || y.limitReached) return;
					if (y.nextCursor === void 0) throw new f("Paginated response reported more items without a next cursor.");
					if (c$1.has(y.nextCursor)) throw new f("Paginated response repeated a cursor that was already requested.");
					c$1.add(y.nextCursor), i = y.nextCursor;
				}
			}
		};
	}
	return o();
}
function he(e) {
	return ut$1(_u(JSON.stringify(e)));
}
function pe(e, r, t = "Invalid pagination cursor") {
	try {
		return r.parse(JSON.parse(Jn(e)));
	} catch (s) {
		throw new m$1(t, { cause: s });
	}
}
function pt(e) {
	try {
		return JSON.parse(Jn(e));
	} catch {
		return;
	}
}
function _u(e) {
	return btoa(String.fromCharCode(...new TextEncoder().encode(e)));
}
function Jn(e) {
	return new TextDecoder().decode(Uint8Array.from(atob(e), (r) => r.charCodeAt(0)));
}
var Xn = strictObject({
	offset: number().int().min(0),
	pageSize: w$1
});
function te$1(e) {
	return he(Xn.parse(e));
}
function ye(e, r, t = {}) {
	return e === void 0 ? {
		offset: 0,
		pageSize: r
	} : fs(pe(e, unknown()), t);
}
function fs(e, r = {}) {
	let t = Xn.safeParse(e);
	if (!t.success) throw new m$1("Invalid pagination cursor", { cause: t.error });
	let s = t.data;
	if (r.maxPageSize !== void 0 && s.pageSize > r.maxPageSize) throw new m$1(`Pagination cursor page size must be at most ${r.maxPageSize}`);
	if (r.maxOffset !== void 0 && s.offset > r.maxOffset) throw new y(`Pagination reached this listing's supported depth limit (${r.maxOffset}); whether more items exist cannot be established.`);
	return s;
}
var zu = object({
	kind: literal("keyset"),
	fingerprint: string(),
	cursor: string().min(1)
});
function ct(e, r) {
	return he({
		kind: "keyset",
		fingerprint: ei$1(r),
		cursor: e
	});
}
function dt(e, r) {
	if (!ju(e)) return;
	let t = zu.safeParse(e);
	if (!t.success) throw new m$1("Invalid pagination cursor", { cause: t.error });
	if (r === void 0 || t.data.fingerprint !== ei$1(r)) throw new m$1("Pagination cursor was created for a different query");
	return ut$1(t.data.cursor);
}
function ju(e) {
	return typeof e == "object" && e !== null && "kind" in e && e.kind === "keyset";
}
function ei$1(e) {
	return JSON.stringify(ms(e));
}
function ms(e) {
	return Array.isArray(e) ? e.map(ms) : typeof e == "object" && e !== null ? Object.fromEntries(Object.entries(e).filter(([, r]) => r !== void 0).sort(([r], [t]) => r < t ? -1 : r > t ? 1 : 0).map(([r, t]) => [r, ms(t)])) : e;
}
var wr = 3e4;
var Wu = object({ retries: number().int().min(0).max(5).default(2) });
function R$2(e) {
	se(e.signal);
	let { retries: r } = m({ retries: e.retries }, Wu);
	return {
		signal: e.signal,
		timeout: e.timeout,
		retries: r
	};
}
function se(e$1) {
	if (e$1?.aborted) throw new g("Request aborted", { cause: e$1.reason });
}
function oe(e$1, r) {
	return r === void 0 ? Promise.resolve(e$1) : new Promise((t, s) => {
		function o() {
			r?.removeEventListener("abort", n);
		}
		function n() {
			o(), s(new g("Request aborted", { cause: r?.reason }));
		}
		Promise.resolve(e$1).then((i) => {
			o(), r.aborted ? n() : t(i);
		}, (i) => {
			o(), r.aborted ? n() : s(i);
		}), r.addEventListener("abort", n, { once: true }), r.aborted && n();
	});
}
var ut = union([boolean(), literal("any")]);
function C(e, r) {
	if (Nu(r)) return Gu(e, r.exceptions);
	let t = new URLSearchParams();
	for (let [s, o] of Object.entries(r)) {
		let n = e[s];
		if (n !== void 0) {
			if (Ps(n)) {
				for (let i of n) t.append(o, mr(i));
				continue;
			}
			t.append(o, mr(n));
		}
	}
	return t;
}
function I$2(e = {}) {
	return {
		format: "snake_case",
		exceptions: e
	};
}
var Xe = union([number().int().min(0), date()]).transform((e) => e instanceof Date ? Math.floor(e.getTime() / 1e3) : e);
var fr = union([literal("full"), object({
	start: Xe.optional(),
	end: Xe.optional()
}).refine((e) => !e.end || e.end >= (e.start ?? 0), "end must not precede start")]).transform((e) => e === "full" ? { start: 1 } : e);
var ys = Nt$1.refine((e) => /^[1-9]\d*$/.test(e) && BigInt(e) <= 2147483647n, "Expected a positive 32-bit event ID");
function Se(e, r) {
	return array(e).min(1).transform((t) => [...new Map(t.map((s) => [s.toLowerCase(), s])).values()]).refine((t) => t.length <= r, `At most ${r} distinct ids`);
}
function z(e) {
	let r = new URLSearchParams();
	for (let [t, s] of Object.entries(e)) {
		if (s === void 0) continue;
		let o = ti(t);
		if (Ps(s)) {
			r.append(o, s.map(mr).join(","));
			continue;
		}
		r.append(o, mr(s));
	}
	return r;
}
function Nu(e) {
	return "format" in e;
}
function Gu(e, r) {
	let t = new URLSearchParams();
	for (let [s, o] of Object.entries(e)) {
		if (o === void 0) continue;
		let n = r[s] ?? ti(s);
		if (Ps(o)) {
			for (let i of o) t.append(n, mr(i));
			continue;
		}
		t.append(n, mr(o));
	}
	return t;
}
function Ps(e) {
	return Array.isArray(e);
}
function ti(e) {
	return e.replace(/[A-Z]/g, (r) => `_${r.toLowerCase()}`);
}
function mr(e) {
	return String(e);
}
var oi = ((c) => (c.Volume = "volume", c.Volume24Hr = "volume_24hr", c.Liquidity = "liquidity", c.Competitive = "competitive", c.ClosedTime = "closed_time", c.StartDate = "start_date", c.EndDate = "end_date", c))(oi || {});
var si$1 = 100;
var Vu = object({
	q: string().trim().min(1),
	ascending: boolean().optional(),
	cache: boolean().optional(),
	cursor: Xt.optional(),
	eventsStatus: string().min(1).optional(),
	eventsTag: array(string()).optional(),
	excludeTagIds: array(number().int()).optional(),
	keepClosedMarkets: number().int().optional(),
	optimized: boolean().optional(),
	pageSize: w$1.default(10),
	presets: array(string()).optional(),
	recurrence: _enum([
		"daily",
		"weekly",
		"monthly"
	]).optional(),
	searchProfiles: boolean().optional(),
	searchTags: boolean().optional(),
	sort: _enum(oi).optional()
});
function qb(e, r, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, ...i } = m(r, Vu);
	return q$2((c) => {
		let y = ye(c, n, { maxOffset: si$1 });
		return e.gamma.get("/public-search", {
			schema: Fe$2,
			...s,
			params: C({
				...i,
				limitPerType: y.pageSize,
				page: y.offset
			}, I$2({ excludeTagIds: "exclude_tag_id" }))
		}).then((P) => ({
			items: Yu(P),
			hasMore: P.pagination?.hasMore ?? false,
			limitReached: (P.pagination?.hasMore ?? false) && y.offset + 1 > si$1,
			totalCount: P.pagination?.totalResults ?? void 0,
			nextCursor: P.pagination?.hasMore ? te$1({
				offset: y.offset + 1,
				pageSize: y.pageSize
			}) : void 0
		}));
	}, o ?? te$1({
		offset: 1,
		pageSize: n
	}), {
		events: [],
		profiles: [],
		tags: []
	});
}
function Yu(e) {
	return {
		events: e.events ?? [],
		profiles: e.profiles ?? [],
		tags: e.tags ?? []
	};
}
async function Xu(e, r) {
	return e.clob.post("/auth/api-key", {
		headers: ai$1(r),
		schema: or
	});
}
async function el(e, r) {
	return e.clob.getWorkflow("/auth/derive-api-key", {
		headers: ai$1(r),
		schema: or
	});
}
async function Mb(e, r) {
	try {
		return await Xu(e, r);
	} catch (t) {
		if (!(t instanceof i) || t.status !== 400) throw t;
	}
	return el(e, r);
}
async function Db(e, r = {}) {
	let t = R$2(r);
	return (await e.secureClob.get("/auth/api-keys", {
		...t,
		schema: ir$1
	})).apiKeys;
}
async function zb(e) {
	await e.secureClob.del("/auth/api-key", { schema: literal("OK") });
}
function ai$1(e) {
	return {
		POLY_ADDRESS: e.address,
		POLY_NONCE: `${e.nonce}`,
		POLY_SIGNATURE: e.signature,
		POLY_TIMESTAMP: `${e.timestamp}`
	};
}
var ci$1 = class {
	#r;
	#e;
	constructor({ fetch: r, url: t }) {
		this.#r = r, this.#e = t;
	}
	async ethCall(r, t) {
		let s = await this.#s({
			jsonrpc: "2.0",
			id: 1,
			method: "eth_call",
			params: [{
				to: r.to,
				data: r.data
			}, "latest"]
		}, t);
		if ("error" in s) throw new i(`JSON-RPC eth_call failed: ${s.error.message}`, {
			cause: s.error,
			status: 200
		});
		if (typeof s.result != "string") throw new f("Expected JSON-RPC eth_call result to be a hex string");
		if (!Pi(s.result)) throw new f("Expected JSON-RPC eth_call result to be a hex string");
		return s.result;
	}
	async ethCallBatch(r, t) {
		return r.length === 0 ? [] : this.#o(r, t);
	}
	async ethEstimateGas(r, t) {
		let s = { to: r.to };
		r.data !== void 0 && (s.data = r.data), r.from !== void 0 && (s.from = r.from), r.gasPrice !== void 0 && (s.gasPrice = li(r.gasPrice)), r.value !== void 0 && (s.value = li(r.value));
		let o = await this.#s({
			jsonrpc: "2.0",
			id: 1,
			method: "eth_estimateGas",
			params: [s]
		}, t);
		if ("error" in o) throw new i(`JSON-RPC eth_estimateGas failed: ${o.error.message}`, {
			cause: o.error,
			status: 200
		});
		return BigInt(ui$1(o.result, "eth_estimateGas"));
	}
	async #o(r, t) {
		if (r.length === 1) return [await this.ethCall(r[0], t)];
		try {
			return await this.#i(r, t);
		} catch (s) {
			if (!(s instanceof i) || s.status < 500) throw s;
			let o = Math.ceil(r.length / 2), [n, i$1] = await Promise.all([this.#o(r.slice(0, o), t), this.#o(r.slice(o), t)]);
			return [...n, ...i$1];
		}
	}
	async #i(r, t) {
		let s = await this.#t(r.map((n, i) => ({
			jsonrpc: "2.0",
			id: i + 1,
			method: "eth_call",
			params: [{
				to: n.to,
				data: n.data
			}, "latest"]
		})), t), o = /* @__PURE__ */ new Map();
		for (let n of s) {
			if ("error" in n && n.id === null) throw new i(`JSON-RPC eth_call failed: ${n.error.message}`, {
				cause: n.error,
				status: 200
			});
			n.id !== null && o.set(n.id, n);
		}
		return r.map((n, i$1) => {
			let c$1 = i$1 + 1, y = o.get(c$1);
			if (y === void 0) throw new f("Expected JSON-RPC batch response for every request");
			if ("error" in y) throw new i(`JSON-RPC eth_call failed: ${y.error.message}`, {
				cause: y.error,
				status: 200
			});
			return ui$1(y.result);
		});
	}
	async #s(r, t) {
		se(t?.signal);
		let s;
		try {
			s = await oe(ky$1.post(this.#e, {
				fetch: this.#r,
				signal: t?.signal,
				timeout: t?.timeout ?? wr,
				json: r,
				throwHttpErrors: !1
			}), t?.signal);
		} catch (n) {
			throw n instanceof g ? n : E.fromError(n);
		}
		if (!s.ok) throw new i(`JSON-RPC request to ${this.#e} failed with status ${s.status}`, { status: s.status });
		let o;
		try {
			o = await oe(s.json(), t?.signal);
		} catch (n) {
			throw n instanceof g ? n : new f("Expected JSON-RPC response body to be JSON", { cause: n });
		}
		if (!di$1(o)) throw new f("Unexpected JSON-RPC response shape");
		return o;
	}
	async #t(r, t) {
		se(t?.signal);
		let s;
		try {
			s = await oe(ky$1.post(this.#e, {
				fetch: this.#r,
				signal: t?.signal,
				timeout: t?.timeout ?? wr,
				json: r,
				throwHttpErrors: !1
			}), t?.signal);
		} catch (n) {
			throw n instanceof g ? n : E.fromError(n);
		}
		if (!s.ok) throw new i(`JSON-RPC request to ${this.#e} failed with status ${s.status}`, { status: s.status });
		let o;
		try {
			o = await oe(s.json(), t?.signal);
		} catch (n) {
			throw n instanceof g ? n : new f("Expected JSON-RPC response body to be JSON", { cause: n });
		}
		if (!Array.isArray(o) || !o.every((n) => di$1(n))) throw new f("Unexpected JSON-RPC response shape");
		return o;
	}
};
function mi(e) {
	if (!(e instanceof i) || !fi(e.cause)) return false;
	let r = [e.cause.message, rl(e.cause.data)].join(" ").toLowerCase();
	return (e.cause.code === 3 || e.cause.code === -32e3 || e.cause.code === -32003 || e.cause.code === -32015 || e.cause.code === -32603) && (r.includes("execution reverted") || r.includes("revert") || r.includes("invalid opcode"));
}
function di$1(e) {
	return !yi(e) || e.jsonrpc !== "2.0" ? false : "error" in e ? fi(e.error) : "result" in e;
}
function fi(e) {
	return yi(e) && typeof e.code == "number" && typeof e.message == "string";
}
function yi(e) {
	return typeof e == "object" && e !== null;
}
function Pi(e) {
	return /^0x[a-fA-F0-9]*$/.test(e);
}
function ui$1(e, r = "eth_call") {
	if (typeof e != "string" || !Pi(e)) throw new f(`Expected JSON-RPC ${r} result to be a hex string`);
	return e;
}
function li(e) {
	return `0x${e.toString(16)}`;
}
function rl(e) {
	if (e === void 0) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return "";
	}
}
var Ri = ((t) => (t.OWNER = "OWNER", t.SESSION_KEY = "SESSION_KEY", t))(Ri || {});
var sl = "0x0000000000000000000000000000000000000000000000000000000000000000";
var ol = "0x6492649264926492649264926492649264926492649264926492649264926492";
function tI(e, r, t) {
	return {
		signer: r,
		wallet: t,
		...xl(e, r, t)
	};
}
function we$1(e) {
	switch (e) {
		case A$3.EOA: return m$2.EOA;
		case A$3.POLY_PROXY: return m$2.POLY_PROXY;
		case A$3.GNOSIS_SAFE: return m$2.POLY_GNOSIS_SAFE;
		case A$3.DEPOSIT_WALLET: return m$2.POLY_1271;
	}
}
function Mr(e) {
	let r = we$1(e.walletType);
	return {
		maker: e.wallet,
		signatureType: r,
		signer: r === m$2.POLY_1271 ? e.wallet : e.signer
	};
}
function Rr(e, r) {
	return e.signerType === "OWNER" ? r : nl(e.signer, r);
}
function nl(e, r) {
	let s = encode$2([
		{ type: "bytes32" },
		{ type: "bytes32" },
		{ type: "bytes" }
	], [
		K$2(`0x${e.slice(2).padStart(64, "0")}`),
		sl,
		r
	]);
	return C$1(`${s}${ol.slice(2)}`);
}
var il = "3d3d606380380380913d393d73%s5af4602a57600080fd5b602d8060366000396000f3363d3d373d3d3d363d73%s5af43d82803e903d91602b57fd5bf352e831dd00000000000000000000000000000000000000000000000000000000000000200000000000000000000000000000000000000000000000000000000000000000";
function al(e) {
	let r = il.replace("%s", e.proxyFactory.slice(2).toLowerCase()).replace("%s", e.proxyImplementation.slice(2).toLowerCase());
	return K$2(keccak256$1(`0x${r}`));
}
function pl(e, r) {
	return b$2(fromCreate2({
		bytecodeHash: al(r),
		from: r.proxyFactory,
		salt: keccak256$1(encodePacked(["address"], [e]))
	}));
}
function cl$1(e, r) {
	return b$2(fromCreate2({
		bytecodeHash: r.safeInitCodeHash,
		from: r.safeFactory,
		salt: keccak256$1(encode$2([{
			name: "address",
			type: "address"
		}], [e]))
	}));
}
var dl = "0xcc3735a920a3ca505d382bbc545af43d6000803e6038573d6000fd5b3d6000f3";
var ul = "0x5155f3363d3d373d3d363d7f360894a13ba1a3210667c828492db98dca3e2076";
var ll = 458073961663815386741107n;
function gi(e, r) {
	let t = K$2(`0x${e.slice(2).padStart(64, "0")}`), s = encode$2([{ type: "address" }, { type: "bytes32" }], [r.depositWalletFactory, t]);
	return b$2(fromCreate2({
		bytecodeHash: gl(r.depositWalletImplementation, s),
		from: r.depositWalletFactory,
		salt: keccak256$1(s)
	}));
}
var ml = "0xb3582b35133d50545afa5036515af43d6000803e604d573d6000fd5b3d6000f3";
var fl = "0x1b60e01b36527fa3f0ad74e5423aebfd80d3ef4346578335a9a72aeaee59ff6c";
var yl = "0x60195155f3363d3d373d3d363d602036600436635c60da";
var Pl = 458075474873290183227763n;
var Rl = "0x49493a4d";
function Ei(e, r) {
	let t = K$2(`0x${e.slice(2).padStart(64, "0")}`), s = encode$2([{ type: "address" }, { type: "bytes32" }], [r.depositWalletFactory, t]);
	return b$2(fromCreate2({
		bytecodeHash: El(r.depositWalletBeacon, s),
		from: r.depositWalletFactory,
		salt: keccak256$1(s)
	}));
}
function gl(e, r) {
	let s = ll + (BigInt((r.length - 2) / 2) << 56n);
	return K$2(keccak256$1(concat$1(fromNumber(s, { size: 10 }), fromHex$1(e), fromHex$1("0x6009"), fromHex$1(ul), fromHex$1(dl), fromHex$1(r)), { as: "Hex" }));
}
function El(e, r) {
	let s = Pl + (BigInt((r.length - 2) / 2) << 56n);
	return K$2(keccak256$1(concat$1(fromNumber(s, { size: 10 }), fromHex$1(e), fromHex$1(yl), fromHex$1(fl), fromHex$1(ml), fromHex$1(r)), { as: "Hex" }));
}
async function hl(e, r, t) {
	try {
		return Tl(await e.ethCall({
			to: r,
			data: Rl
		}, t));
	} catch (s) {
		if (mi(s)) return x$2;
		throw s;
	}
}
async function Sl(e, r, t) {
	let s = await hl(e, r, t);
	return !A$4(s, x$2);
}
async function hi(e, r, t, s) {
	return await Sl(e, t.depositWalletFactory, s) ? Ei(r, t) : gi(r, t);
}
function Tl(e) {
	return e.length < 66 ? x$2 : b$2(`0x${e.slice(-40)}`);
}
function xl(e, r, t) {
	if (A$4(t, r)) return {
		signerType: "OWNER",
		walletType: A$3.EOA
	};
	let s = e.walletDerivation;
	return A$4(t, Ei(r, s)) ? {
		signerType: "OWNER",
		walletType: A$3.DEPOSIT_WALLET
	} : A$4(t, gi(r, s)) ? {
		signerType: "OWNER",
		walletType: A$3.DEPOSIT_WALLET
	} : A$4(t, cl$1(r, s)) ? {
		signerType: "OWNER",
		walletType: A$3.GNOSIS_SAFE
	} : A$4(t, pl(r, s)) ? {
		signerType: "OWNER",
		walletType: A$3.POLY_PROXY
	} : {
		signerType: "SESSION_KEY",
		walletType: A$3.DEPOSIT_WALLET
	};
}
function aI(e) {
	return async function(t) {
		let s = await t.next();
		for (; !s.done;) try {
			switch (s.value.kind) {
				case "requestAddress":
					s = await t.next(await e.getAddress());
					break;
				case "signAuthMessage": s = await t.next(await e.signTypedData(s.value.payload));
			}
		} catch (o) {
			s = await t.throw(o);
		}
		return s.value;
	};
}
function j(e) {
	return async function(t) {
		let s = await t.next();
		for (; !s.done;) try {
			switch (s.value.kind) {
				case "requestAddress":
					s = await t.next(await e.getAddress());
					break;
				case "signGaslessTypedData":
				case "signOrder":
					s = await t.next(await e.signTypedData(s.value.payload));
					break;
				case "signGaslessMessage":
					s = await t.next(await e.signMessage(s.value.payload));
					break;
				case "sendErc20ApprovalTransaction":
				case "sendErc1155ApprovalForAllTransaction":
				case "sendErc20TransferTransaction":
				case "sendPerpsDepositTransaction":
				case "sendMergePositionsTransaction":
				case "sendRedeemPositionsTransaction":
				case "sendConvertTransaction":
				case "sendHorizontalSplitTransaction":
				case "sendHorizontalMergeTransaction":
				case "sendSplitPositionTransaction": s = await t.next(await e.sendTransaction(s.value.request));
			}
		} catch (o) {
			s = await t.throw(o);
		}
		return s.value;
	};
}
function Si() {
	return { kind: "requestAddress" };
}
function W$1(e, r) {
	return {
		chainId: e,
		...r
	};
}
var Ll = [{
	name: "chainId",
	type: "uint256"
}, {
	name: "verifyingContract",
	type: "address"
}];
var Fl = [
	{
		name: "to",
		type: "address"
	},
	{
		name: "value",
		type: "uint256"
	},
	{
		name: "data",
		type: "bytes"
	},
	{
		name: "operation",
		type: "uint8"
	},
	{
		name: "safeTxGas",
		type: "uint256"
	},
	{
		name: "baseGas",
		type: "uint256"
	},
	{
		name: "gasPrice",
		type: "uint256"
	},
	{
		name: "gasToken",
		type: "address"
	},
	{
		name: "refundReceiver",
		type: "address"
	},
	{
		name: "nonce",
		type: "uint256"
	}
];
var Bl = "DepositWallet";
var Ml = "1";
var Ul = 600;
var Dl = [
	{
		name: "target",
		type: "address"
	},
	{
		name: "value",
		type: "uint256"
	},
	{
		name: "data",
		type: "bytes"
	}
];
var _l = [
	{
		name: "wallet",
		type: "address"
	},
	{
		name: "nonce",
		type: "uint256"
	},
	{
		name: "deadline",
		type: "uint256"
	},
	{
		name: "calls",
		type: "Call[]"
	}
];
var zl = object({
	address: string(),
	type: _enum(m$3)
});
async function hs(e, r, t = {}) {
	let s = R$2(t), o = m(r, zl);
	return e.relayer.get("/v1/account/transactions/params", {
		...s,
		params: C(o, {
			address: "address",
			type: "type"
		}),
		schema: N$2
	});
}
var jl = object({ transactionId: ge });
var Wl = object({
	wallet: _t$1,
	type: _enum(A$3)
});
async function xI(e, r, t = {}) {
	let s = R$2(t), o = await Hl(e, r, s);
	return o.type === A$3.EOA ? false : e.relayer.get("/deployed", {
		...s,
		params: C({
			address: o.wallet,
			type: o.type === A$3.DEPOSIT_WALLET ? m$3.WALLET : void 0
		}, {
			address: "address",
			type: "type"
		}),
		schema: G$2
	}).then(({ deployed: n }) => n);
}
async function Hl(e, r, t = {}) {
	let s = R$2(t);
	if (r !== void 0) return m(r, Wl);
	if (!e.isSecureClient()) throw new m$1("Gasless readiness inference requires a secure client. Pass a wallet and type when using a public client.");
	return e.account.walletType !== A$3.EOA ? {
		wallet: e.account.wallet,
		type: e.account.walletType
	} : {
		wallet: await hi(e.rpc, e.account.signer, e.environment.walletDerivation, s),
		type: A$3.DEPOSIT_WALLET
	};
}
var V = string().max(500);
var Ti = 10;
async function bI(e) {
	return r(e.supportsGasless, "Deposit Wallet deployment requires a Relayer API Key or Builder API Key in the client configuration."), Ur(e, {
		from: e.account.signer,
		metadata: "Deploy Deposit Wallet",
		to: e.environment.walletDerivation.depositWalletFactory,
		type: m$3.WALLET_CREATE
	});
}
async function Nl(e, r, t = {}) {
	let s = R$2(t), o = m(r, jl);
	return e.relayer.get(`/v1/account/transactions/${o.transactionId}`, {
		...s,
		schema: j$2
	});
}
var Gl = object({
	data: custom(n),
	to: _t$1,
	value: bigint().optional()
});
var Kl = object({
	calls: array(Gl).min(1).transform((e) => P$2(e)),
	metadata: V
});
async function Y(e, r$3) {
	let t = m(r$3, Kl);
	return r(e.supportsGasless, "Gasless transactions require a Relayer API Key or Builder API Key in the client configuration."), r(e.account.walletType === A$3.GNOSIS_SAFE || e.account.walletType === A$3.POLY_PROXY || e.account.walletType === A$3.DEPOSIT_WALLET, "Gasless transaction preparation supports Deposit Wallet, Safe-backed, and proxy-backed accounts"), async function* () {
		let s = b$2(yield Si());
		r(s === e.account.signer, "Wallet client address does not match the authenticated signer");
		for (let o = 0; o <= Ti; o += 1) try {
			switch (e.account.walletType) {
				case A$3.POLY_PROXY: return yield* $l(e, t);
				case A$3.DEPOSIT_WALLET: return yield* Vl(e, t);
				case A$3.GNOSIS_SAFE: return yield* Yl(e, t);
			}
			r(!1, "Unsupported wallet type for gasless transaction");
		} catch (n) {
			if (!bs(n) || o === Ti) throw n;
			await S(e.environment.relayerPollFrequencyMs);
		}
		r(false, "Expected gasless transaction retry loop to return");
	}.call(null);
}
async function* $l(e, r) {
	return Ur(e, yield* Ss(e, r.calls, r.metadata));
}
async function* Ss(e, r, t) {
	let s = await hs(e, {
		address: e.account.signer,
		type: m$3.PROXY
	}), o = e.environment.walletDerivation.proxyFactory, n = Yn(r), i = "0", c = "0", y = (await e.rpc.ethEstimateGas({
		data: n,
		from: e.account.signer,
		to: o
	})).toString(), P = e.environment.contracts.relayHub, E = s.address, b = Xl(e.account.signer, o, n, i, c, y, s.nonce, P, E), O = R$4(yield vi(b));
	return {
		data: n,
		from: e.account.signer,
		...t !== void 0 && { metadata: t },
		nonce: s.nonce,
		proxyWallet: e.account.wallet,
		signature: O,
		signatureParams: {
			gasLimit: y,
			gasPrice: c,
			relay: E,
			relayHub: P,
			relayerFee: i
		},
		to: o,
		type: m$3.PROXY
	};
}
function Ts$1(e) {
	return !(e instanceof i) || e.status !== 400 ? void 0 : /batch nonce\s+\d+\s+does not match on-chain nonce\s+(\d+)/i.exec(e.message)?.[1];
}
async function* Vl(e, r) {
	let t = yield* Er(e, r.calls, r.metadata);
	try {
		return await Ur(e, t);
	} catch (s) {
		let o = Ts$1(s);
		if (o === void 0) throw s;
		return Ur(e, yield* xs$1(e, t, r.calls, o));
	}
}
async function* Er(e, r, t) {
	let s = await hs(e, {
		address: e.account.signer,
		type: m$3.WALLET
	}), o = r.map(Ii), n = `${Math.floor(Date.now() / 1e3) + Ul}`, i = Rr(e.account, R$4(yield Ai(qi({
		calls: o,
		chainId: e.environment.chainId,
		deadline: n,
		nonce: s.nonce,
		wallet: e.account.wallet
	}))));
	return {
		depositWalletParams: {
			calls: o,
			deadline: n,
			depositWallet: e.account.wallet
		},
		from: e.account.signer,
		...t !== void 0 && { metadata: t },
		nonce: s.nonce,
		signature: i,
		to: e.environment.walletDerivation.depositWalletFactory,
		type: m$3.WALLET
	};
}
async function* xs$1(e, r, t, s) {
	let o = Rr(e.account, R$4(yield Ai(qi({
		calls: t.map(Ii),
		chainId: e.environment.chainId,
		deadline: r.depositWalletParams.deadline,
		nonce: s,
		wallet: e.account.wallet
	}))));
	return {
		...r,
		nonce: s,
		signature: o
	};
}
async function* Yl(e, r) {
	return Ur(e, yield* Cs$1(e, r.calls, r.metadata));
}
async function* Cs$1(e, r, t) {
	let s = await hs(e, {
		address: e.account.signer,
		type: m$3.SAFE
	}), o = Zl(r, e.environment.contracts.safeMultisend), n = Jl({
		chainId: e.environment.chainId,
		data: o.data,
		nonce: s.nonce,
		operation: o.operation,
		safeAddress: e.account.wallet,
		to: o.to,
		value: o.value
	}), i = R$4(yield vi(K$2(getSignPayload(n))));
	return {
		data: o.data,
		from: e.account.signer,
		...t !== void 0 && { metadata: t },
		nonce: s.nonce,
		proxyWallet: e.account.wallet,
		signature: em(i),
		signatureParams: Ql(o.operation),
		to: o.to,
		type: m$3.SAFE,
		value: o.value > 0n ? `${o.value}` : void 0
	};
}
async function Ur(e, r) {
	let t = m(r, F$1);
	return new rr(e, await e.relayer.post("/submit", {
		json: t,
		schema: b$3
	}));
}
function bs(e) {
	if (e instanceof h) return true;
	if (!(e instanceof i) || e.status !== 400) return false;
	if (/wallet busy/i.test(e.message) && /active action/i.test(e.message) || /wallet has in-flight action/i.test(e.message)) return true;
	let r = /batch nonce\s+(\d+)\s+does not match on-chain nonce\s+(\d+)/i.exec(e.message);
	if (r === null) return false;
	let t = r[1], s = r[2];
	return t === void 0 || s === void 0 ? false : BigInt(t) < BigInt(s);
}
function Ii(e) {
	return {
		data: e.data,
		target: e.to,
		value: `${e.value ?? 0n}`
	};
}
function qi(e) {
	let r = {
		chainId: e.chainId,
		name: Bl,
		verifyingContract: e.wallet,
		version: Ml
	};
	return {
		domain: r,
		message: {
			calls: e.calls.map((t) => ({
				data: t.data,
				target: t.target,
				value: BigInt(t.value)
			})),
			deadline: BigInt(e.deadline),
			nonce: BigInt(e.nonce),
			wallet: e.wallet
		},
		primaryType: "Batch",
		types: {
			Batch: _l,
			Call: Dl,
			EIP712Domain: extractEip712DomainTypes(r)
		}
	};
}
function Zl(e, r) {
	if (e.length === 1) {
		let [t] = e;
		return {
			data: t.data,
			operation: 0,
			to: t.to,
			value: t.value ?? 0n
		};
	}
	return {
		data: Zn(e),
		operation: 1,
		to: r,
		value: 0n
	};
}
function Ql(e) {
	return {
		baseGas: "0",
		gasPrice: "0",
		gasToken: x$2,
		operation: `${e}`,
		refundReceiver: x$2,
		safeTxnGas: "0"
	};
}
function Jl(e) {
	return {
		domain: {
			chainId: e.chainId,
			verifyingContract: e.safeAddress
		},
		message: {
			baseGas: 0n,
			data: e.data,
			gasPrice: 0n,
			gasToken: x$2,
			nonce: BigInt(e.nonce),
			operation: e.operation,
			refundReceiver: x$2,
			safeTxGas: 0n,
			to: e.to,
			value: e.value
		},
		primaryType: "SafeTx",
		types: {
			EIP712Domain: Ll,
			SafeTx: Fl
		}
	};
}
function vi(e) {
	return {
		kind: "signGaslessMessage",
		payload: e
	};
}
function Ai(e) {
	return {
		kind: "signGaslessTypedData",
		payload: e
	};
}
function Xl(e, r, t, s, o, n, i, c, y) {
	return K$2(keccak256$1(concat$1(fromString("rlx:"), fromHex$1(e), fromHex$1(r), fromHex$1(t), fromNumber(BigInt(s), { size: 32 }), fromNumber(BigInt(o), { size: 32 }), fromNumber(BigInt(n), { size: 32 }), fromNumber(BigInt(i), { size: 32 }), fromHex$1(c), fromHex$1(y)), { as: "Hex" }));
}
function em(e) {
	let r = e.slice(2), t = Number.parseInt(r.slice(128, 130), 16), s = t === 0 || t === 1 ? t + 31 : t === 27 || t === 28 ? t + 4 : t;
	return K$2(`0x${r.slice(0, 128)}${s.toString(16).padStart(2, "0")}`);
}
var rr = class {
	#r;
	transactionHash;
	transactionId;
	constructor(r, t) {
		this.#r = r, this.transactionHash = t.transactionHash, this.transactionId = t.transactionId;
	}
	async wait() {
		let r = 0;
		for (; r < this.#r.environment.relayerMaxPolls;) {
			let t = await Nl(this.#r, { transactionId: this.transactionId });
			if (t.state === R$5.STATE_CONFIRMED) {
				let s = t.transactionHash ?? this.transactionHash;
				if (s === null) throw new f("Expected submitted transaction to have a transaction hash once settled");
				return {
					transactionHash: s,
					transactionId: t.transactionId
				};
			}
			if (t.state === R$5.STATE_FAILED || t.state === R$5.STATE_INVALID) throw new v(t.errorMsg ?? `Transaction ${t.transactionId} reached terminal state ${t.state}`);
			r += 1, await S(this.#r.environment.relayerPollFrequencyMs);
		}
		throw new R$3(`Timed out waiting for transaction ${this.transactionId} to settle`);
	}
};
var Oi = string().transform((e) => e);
function ne(e) {
	return union([object({
		...e,
		assetId: Oi,
		tokenId: never().optional()
	}), object({
		...e,
		assetId: never().optional(),
		tokenId: string()
	})]);
}
function Ue$1(e) {
	return union([object({
		...e,
		assetId: Oi.optional(),
		tokenId: never().optional()
	}), object({
		...e,
		assetId: never().optional(),
		tokenId: string().optional()
	})]);
}
async function NI(e, r = {}) {
	let t = R$2(r);
	return (await e.secureClob.get("/auth/ban-status/closed-only", {
		...t,
		schema: Ht
	})).closedOnly;
}
var gm = Ue$1(object({
	cursor: Xt.optional(),
	id: string().optional(),
	market: string().optional()
}).shape).default({});
function KI(e, r, t = {}) {
	let s = R$2(t), o = m(r, gm), { cursor: n } = o;
	return q$2((i) => e.secureClob.get("/data/orders", {
		schema: Kt,
		...s,
		params: C({
			assetId: o.assetId ?? o.tokenId,
			id: o.id,
			market: o.market,
			nextCursor: i
		}, I$2({ assetId: "asset_id" }))
	}).then((c) => ({
		items: c.data,
		hasMore: c.nextCursor !== Xr,
		nextCursor: c.nextCursor === "LTE=" ? void 0 : ut$1(c.nextCursor)
	})), n);
}
var Em = object({
	assetId: string().optional(),
	market: string().optional(),
	signerAddresses: array(_t$1).min(1).max(50).optional(),
	cursor: Xt.optional()
}).default({});
function VI(e, r, t = {}) {
	if (e.account.walletType !== A$3.DEPOSIT_WALLET) throw new m$1("Wallet-wide orders require a Deposit Wallet.");
	let s = m(r, Em), o = R$2(t);
	return q$2((n) => e.secureClob.get("/data/wallet-open-orders", {
		...o,
		schema: Vt$1,
		params: C({
			assetId: s.assetId,
			market: s.market,
			signerAddresses: s.signerAddresses?.join(","),
			cursor: n
		}, I$2({
			assetId: "asset_id",
			signerAddresses: "session_keys"
		}))
	}).then((i) => ({
		items: i.data,
		hasMore: i.nextCursor !== "",
		nextCursor: i.nextCursor === "" ? void 0 : ut$1(i.nextCursor)
	})), s.cursor);
}
var hm = object({ orderId: string() });
async function ZI(e, r, t = {}) {
	let s = R$2(t), o = m(r, hm);
	return e.secureClob.get(`/data/order/${o.orderId}`, {
		...s,
		schema: Oe$1
	});
}
var Tm = Ue$1({
	after: string().optional(),
	before: string().optional(),
	cursor: Xt.optional(),
	id: string().optional(),
	makerAddress: string().optional(),
	market: string().optional()
}).default({});
function ki(e, r, t = {}) {
	let s = R$2(t), o = m(r, Tm), { cursor: n } = o;
	return q$2((i) => e.secureClob.get("/data/trades", {
		schema: Yt$1,
		...s,
		params: C({
			after: o.after,
			assetId: o.assetId ?? o.tokenId,
			before: o.before,
			id: o.id,
			makerAddress: o.makerAddress,
			market: o.market,
			nextCursor: i
		}, I$2({ assetId: "asset_id" }))
	}).then((c) => ({
		items: c.data,
		hasMore: c.nextCursor !== Xr,
		nextCursor: c.nextCursor === "LTE=" ? void 0 : ut$1(c.nextCursor)
	})), n);
}
var xm = object({ ids: array(string()).min(1) });
async function XI(e, r = {}) {
	let t = R$2(r), s = we$1(e.account.walletType);
	return e.secureClob.get("/notifications", {
		schema: Lr,
		...t,
		params: C({ signatureType: s }, I$2())
	});
}
async function rq(e, r) {
	let t = m(r, xm), s = we$1(e.account.walletType), o = C({
		ids: t.ids.join(","),
		signatureType: s
	}, I$2());
	await e.secureClob.del("/notifications", {
		responseType: "empty",
		params: o
	});
}
var wi = object({ assetType: Zt$1 });
var Cm = Ue$1(wi.shape);
async function Is$1(e, r, t = {}) {
	let s = R$2(t), o = m(r, Cm), n = we$1(e.account.walletType);
	return e.secureClob.get("/balance-allowance", {
		schema: qt$1,
		...s,
		params: C({
			assetType: o.assetType,
			tokenId: o.assetId ?? o.tokenId,
			signatureType: n
		}, I$2())
	});
}
var bm = Ue$1(wi.shape);
async function Li(e, r) {
	let t = m(r, bm), s = we$1(e.account.walletType), o = C({
		assetType: t.assetType,
		tokenId: t.assetId ?? t.tokenId,
		signatureType: s
	}, I$2());
	return await e.secureClob.getWorkflow("/balance-allowance/update", {
		responseType: "empty",
		params: o
	}), Is$1(e, t);
}
var Im = object({ orderId: string() });
async function nq(e, r, t = {}) {
	let s = R$2(t), o = m(r, Im);
	return (await e.secureClob.get("/order-scoring", {
		schema: Wt$1,
		...s,
		params: C(o, I$2())
	})).scoring;
}
var qm = object({ orderIds: array(string()) });
async function aq(e, r, t = {}) {
	let s = R$2(t), n = m(r, qm).orderIds;
	return e.secureClob.postRead("/orders-scoring", {
		schema: Gt$1,
		...s,
		json: n
	});
}
var vm = object({
	cursor: Xt.optional(),
	date: string()
});
function cq(e, r, t = {}) {
	let s = R$2(t), { cursor: o, ...n } = m(r, vm), i = we$1(e.account.walletType);
	return q$2((c) => e.secureClob.get("/rewards/user", {
		schema: Qt$1,
		...s,
		params: C({
			...n,
			nextCursor: c,
			signatureType: i
		}, I$2())
	}).then((y) => ({
		items: y.data,
		hasMore: y.nextCursor !== Xr,
		nextCursor: y.nextCursor === "LTE=" ? void 0 : ut$1(y.nextCursor)
	})), o);
}
var Am = object({
	cursor: Xt.optional(),
	date: string(),
	sponsored: boolean().optional()
});
async function uq(e, r, t = {}) {
	let s = R$2(t), o = m(r, Am), n = we$1(e.account.walletType);
	return e.secureClob.get("/rewards/user/total", {
		schema: $t$1,
		...s,
		params: C({
			...o,
			signatureType: n
		}, I$2())
	});
}
var Om = object({
	cursor: Xt.optional(),
	date: string(),
	noCompetition: boolean().optional(),
	orderBy: string().optional(),
	pageSize: w$1.max(500).default(100),
	position: string().optional()
});
function mq(e, r, t = {}) {
	let s = R$2(t), { cursor: o, ...n } = m(r, Om), i = we$1(e.account.walletType);
	return q$2((c) => e.secureClob.get("/rewards/user/markets", {
		schema: Jt,
		...s,
		params: C({
			...n,
			nextCursor: c,
			signatureType: i
		}, I$2())
	}).then((y) => ({
		items: y.data,
		hasMore: y.nextCursor !== Xr,
		nextCursor: y.nextCursor === "LTE=" ? void 0 : ut$1(y.nextCursor)
	})), o);
}
async function yq(e, r = {}) {
	let t = R$2(r), s = we$1(e.account.walletType);
	return e.secureClob.get("/rewards/user/percentages", {
		schema: Xt$1,
		...t,
		params: C({ signatureType: s }, I$2())
	});
}
var Um = object({
	cursor: Xt.optional(),
	pageSize: w$1.max(1e3).default(100),
	user: _t$1.optional(),
	takerOnly: boolean().optional(),
	filterType: Zt$2.optional(),
	filterAmount: number().min(0).optional(),
	conditionId: union([Mt, Se(Mt, 20)]).optional(),
	eventId: array(Nt$1).min(1).optional(),
	side: Zt$3.optional(),
	window: fr.optional()
}).refine((e) => !(e.conditionId && e.eventId), {
	message: "Provide conditionId or eventId, not both",
	path: ["eventId"]
});
function Iq(e, r = {}, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, window: i, ...c } = m(r, Um);
	return q$2((y) => e.data.get("/v2/trades", {
		schema: So$1,
		...s,
		params: z({
			...c,
			...i,
			limit: n,
			cursor: y
		})
	}), o);
}
var Dm = object({
	cursor: Xt.optional(),
	pageSize: w$1.max(1e3).default(100),
	user: _t$1,
	conditionId: union([Mt, Se(Mt, 20)]).optional(),
	eventId: array(Nt$1).min(1).optional(),
	type: array(jt$1).min(1).optional(),
	side: Zt$3.optional(),
	sortDirection: wt$1.optional(),
	window: fr.optional()
}).refine((e) => !(e.conditionId && e.eventId), {
	message: "Provide conditionId or eventId, not both",
	path: ["eventId"]
});
function vq(e, r, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, window: i, ...c } = m(r, Dm);
	return q$2((y) => e.data.get("/v2/activity", {
		schema: bo$1,
		...s,
		params: z({
			...c,
			...i,
			excludeDepositsWithdrawals: false,
			limit: n,
			cursor: y
		})
	}), o);
}
var _m = object({
	cursor: Xt.optional(),
	pageSize: w$1.max(1e3).default(100),
	user: _t$1,
	conditionId: union([At$1, Se(At$1, 20)]).optional()
});
function Oq(e, r, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, ...i } = m(r, _m);
	return q$2((c) => e.data.get("/v2/activity/combos", {
		schema: Io$1,
		...s,
		params: z({
			...i,
			limit: n,
			cursor: c
		})
	}), o);
}
var Vm = object({
	cursor: Xt.optional(),
	pageSize: w$1.max(1e3).default(100),
	window: No.optional()
});
function Kq(e, r = {}, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, window: i } = m(r, Vm);
	return q$2((c) => e.data.get("/v2/builders/leaderboard", {
		schema: Fo$1,
		...s,
		params: z({
			timePeriod: i,
			limit: n,
			cursor: c
		})
	}), o);
}
var Ym = object({
	interval: Ho$1.optional(),
	bucketLimit: number().int().positive().max(90).optional()
});
async function Vq(e, r = {}, t = {}) {
	let s = R$2(t), { interval: o, bucketLimit: n } = m(r, Ym);
	return e.data.get("/v2/builders/volume", {
		schema: jo$1,
		...s,
		params: z({
			interval: o,
			limit: n
		})
	});
}
var Os$1 = string().min(1);
var Zm = object({
	category: Os$1.optional(),
	cursor: Xt.optional(),
	pageSize: w$1.max(1e3).default(100),
	sortBy: Vo$1.optional(),
	window: No.optional()
});
function Zq(e, r = {}, t = {}) {
	let s = R$2(t), { category: o, cursor: n, pageSize: i, sortBy: c, window: y } = m(r, Zm);
	return q$2((P) => e.data.get("/v2/leaderboard", {
		schema: wo$1,
		...s,
		params: z({
			category: o,
			cursor: P,
			limit: i,
			sortBy: c,
			timePeriod: y
		})
	}), n);
}
var Qm = object({
	category: Os$1.optional(),
	user: _t$1,
	window: No.optional()
});
async function Jq(e, r, t = {}) {
	let s = R$2(t), { category: o, user: n, window: i } = m(r, Qm);
	return e.data.get("/v2/leaderboard", {
		schema: Zo$1,
		...s,
		params: z({
			category: o,
			timePeriod: i,
			user: n
		})
	});
}
var Jm = object({
	category: Os$1.optional(),
	cursor: Xt.optional(),
	pageSize: w$1.max(1e3).default(100),
	window: No.optional()
});
function ev(e, r = {}, t = {}) {
	let s = R$2(t), { category: o, cursor: n, pageSize: i, window: c } = m(r, Jm);
	return q$2((y) => e.data.get("/v2/biggest-winners", {
		schema: qo,
		...s,
		params: z({
			category: o,
			cursor: y,
			limit: i,
			timePeriod: c
		})
	}), n);
}
var yf = object({
	cursor: Xt.optional(),
	pageSize: w$1.max(1e3).default(100),
	user: _t$1.optional(),
	conditionId: union([qt$2, Se(qt$2, 20)]).optional(),
	status: eo$1.optional(),
	eventId: array(Nt$1).min(1).optional(),
	title: string().transform((e) => /^\p{White_Space}*$/u.test(e) ? void 0 : e).refine((e) => e === void 0 || [...e].length <= 200, { message: "title must contain at most 200 characters" }).optional(),
	filterType: oo$1.optional(),
	filterAmount: number().min(0).optional(),
	includeArchived: boolean().optional(),
	sortBy: to.optional(),
	sortDirection: wt$1.optional(),
	window: fr.optional()
}).refine((e) => e.user !== void 0 || e.conditionId, {
	message: "Provide user or conditionId",
	path: ["user"]
}).refine((e) => e.user !== void 0 || !Array.isArray(e.conditionId) || e.conditionId.length === 1, {
	message: "Without user, provide exactly one conditionId",
	path: ["conditionId"]
}).refine((e) => !(e.conditionId && e.eventId), {
	message: "Provide conditionId or eventId, not both",
	path: ["eventId"]
}).refine((e) => e.user !== void 0 || e.eventId === void 0, {
	message: "eventId requires user",
	path: ["eventId"]
}).refine((e) => !(e.includeArchived && e.status === "CLOSED"), {
	message: "includeArchived does not apply to CLOSED positions",
	path: ["includeArchived"]
}).refine((e) => e.status !== ye$1.RedeemableLost || e.user !== void 0, {
	message: "REDEEMABLE_LOST requires user",
	path: ["user"]
});
function Pv(e, r, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, window: i, ...c } = m(r, yf);
	return q$2((y) => e.data.get("/v2/positions", {
		schema: io,
		...s,
		params: z({
			...c,
			...i,
			limit: n,
			cursor: y
		})
	}), o);
}
var Pf = union([_e$1, tuple([_e$1], _e$1).refine((e) => e.length === 1 || !e.includes(ge$1.Redeemable), { message: "REDEEMABLE must be the sole status value" })]);
var gf = object({
	cursor: Xt.optional(),
	pageSize: w$1.max(1e3).default(100),
	user: _t$1,
	conditionId: union([At$1, Se(At$1, 20)]).optional(),
	status: Pf.optional(),
	sortBy: no.optional(),
	sortDirection: wt$1.optional(),
	updatedAfter: Xe.optional(),
	updatedBefore: Xe.optional()
}).refine((e) => e.updatedBefore === void 0 || e.updatedAfter === void 0 || e.updatedBefore >= e.updatedAfter, {
	message: "updatedBefore must not precede updatedAfter",
	path: ["updatedBefore"]
});
function gv(e, r, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, ...i } = m(r, gf);
	return q$2((c) => e.data.get("/v2/positions/combos", {
		schema: mo$1,
		...s,
		params: z({
			...i,
			limit: n,
			cursor: c
		})
	}), o);
}
var Ef = object({
	user: _t$1,
	conditionIds: Se(qt$2, 20).optional()
});
async function hv(e, r, t = {}) {
	let s = R$2(t), { conditionIds: o, ...n } = m(r, Ef);
	return e.data.get("/v2/value", {
		schema: ro$1,
		...s,
		params: z({
			...n,
			condition: o
		})
	});
}
var hf = object({ user: _t$1 });
async function Tv(e, r, t = {}) {
	let s = R$2(t), o = m(r, hf);
	return e.data.get("/v2/user-stats", {
		schema: so$1,
		...s,
		params: z(o)
	});
}
var Sf = object({
	user: _t$1,
	interval: $e.optional(),
	fidelity: ue.optional()
});
async function Cv(e, r, t = {}) {
	let s = R$2(t), o = m(r, Sf);
	return e.data.get("/v2/user-pnl", {
		schema: lo$1,
		...s,
		params: z(o)
	});
}
var Tf = object({
	user: _t$1,
	window: fr.optional()
});
async function Iv(e, r, t = {}) {
	let s = R$2(t), { window: o, ...n } = m(r, Tf);
	return e.data.get("/v2/user-volume", {
		schema: ao,
		...s,
		params: z({
			...n,
			...o
		})
	});
}
var vf = Ue$1(object({
	after: string().optional(),
	before: string().optional(),
	builderCode: Et$1,
	cursor: Xt.optional(),
	id: string().optional(),
	market: string().optional()
}).shape);
function Kv(e, r, t = {}) {
	let s = R$2(t), o = m(r, vf), { cursor: n } = o;
	return q$2((i) => e.clob.get("/builder/trades", {
		...s,
		params: C({
			after: o.after,
			assetId: o.assetId ?? o.tokenId,
			before: o.before,
			builderCode: o.builderCode,
			id: o.id,
			market: o.market,
			nextCursor: i
		}, I$2({
			assetId: "asset_id",
			builderCode: "builder_code"
		})),
		schema: pr
	}).then((c) => ({
		items: c.data,
		hasMore: c.nextCursor !== Xr,
		nextCursor: c.nextCursor === "LTE=" ? void 0 : ut$1(c.nextCursor)
	})), n);
}
var Jf = ne({});
async function nA(e, r, t = {}) {
	let s = R$2(t), o = m(r, Jf);
	return (await e.clob.get("/midpoint", {
		...s,
		params: sr(o),
		schema: kr
	})).mid;
}
var Xf = array(ne({})).min(1);
async function aA(e, r, t = {}) {
	let s = R$2(t), o = m(r, Xf);
	return e.clob.postRead("midpoints", {
		...s,
		json: gt(o),
		schema: Ir
	});
}
ne({});
ne({});
var ty = ne({});
async function Hi(e, r, t = {}) {
	let s = R$2(t), o = m(r, ty);
	return e.clob.get(`/markets-by-token/${o.assetId ?? o.tokenId}`, {
		...s,
		schema: Ar
	});
}
var sy = object({ conditionId: Mt });
async function Ni(e, r, t = {}) {
	let s = R$2(t), o = m(r, sy);
	return e.clob.get(`/clob-markets/${o.conditionId}`, {
		...s,
		schema: Dr
	});
}
var oy = object({ builderCode: Et$1 });
async function Gi(e, r, t = {}) {
	let s = R$2(t), o = m(r, oy);
	return e.clob.get(`/fees/builder-fees/${o.builderCode}`, {
		...s,
		schema: mr$1
	}).catch((n) => {
		throw n instanceof i && n.status === 404 ? new m$1(`Unknown builder code: ${o.builderCode}`, { cause: n }) : n;
	});
}
var ny = ne({ side: Zt$3 });
async function PA(e, r, t = {}) {
	let s = R$2(t), o = m(r, ny);
	return (await e.clob.get("/price", {
		...s,
		params: sr(o),
		schema: _r
	})).price;
}
var iy = array(ne({ side: Zt$3 })).min(1);
async function gA(e, r, t = {}) {
	let s = R$2(t), o = m(r, iy);
	return e.clob.postRead("prices", {
		...s,
		json: yy(o),
		schema: xr
	});
}
var ay = ne({});
async function Rt(e, r, t = {}) {
	let s = R$2(t), o = m(r, ay);
	return e.clob.get("/book", {
		...s,
		params: sr(o),
		schema: jr
	});
}
var py = array(ne({})).min(1);
async function SA(e, r, t = {}) {
	let s = R$2(t), o = m(r, py);
	return e.clob.postRead("books", {
		...s,
		json: gt(o),
		schema: Ur$1
	});
}
var cy = ne({});
async function xA(e, r, t = {}) {
	let s = R$2(t), o = m(r, cy);
	return (await e.clob.get("/spread", {
		...s,
		params: sr(o),
		schema: Tr
	})).spread;
}
var dy = array(ne({})).min(1);
async function bA(e, r, t = {}) {
	let s = R$2(t), o = m(r, dy);
	return e.clob.postRead("spreads", {
		...s,
		json: gt(o),
		schema: Rr$1
	});
}
var uy = ne({});
async function qA(e, r, t = {}) {
	let s = R$2(t), o = m(r, uy);
	return e.clob.get("/last-trade-price", {
		...s,
		params: sr(o),
		schema: br$1
	});
}
var ly = array(ne({})).min(1);
async function AA(e, r, t = {}) {
	let s = R$2(t), o = m(r, ly);
	return e.clob.postRead("last-trades-prices", {
		...s,
		json: gt(o),
		schema: Or
	});
}
var my = object({
	cursor: Xt.optional(),
	sponsored: boolean().optional()
}).default({});
function kA(e, r = {}, t = {}) {
	let s = R$2(t), { cursor: o, ...n } = m(r, my);
	return q$2((i) => e.clob.get("/rewards/markets/current", {
		...s,
		params: C({
			...n,
			nextCursor: i
		}, I$2()),
		schema: ro$2
	}).then((c) => ({
		items: c.data,
		hasMore: c.nextCursor !== Xr,
		nextCursor: c.nextCursor === "LTE=" ? void 0 : ut$1(c.nextCursor)
	})), o);
}
var fy = object({
	conditionId: Mt,
	cursor: Xt.optional(),
	sponsored: boolean().optional()
});
function LA(e, r, t = {}) {
	let s = R$2(t), { cursor: o, ...n } = m(r, fy);
	return q$2((i) => e.clob.get(`rewards/markets/${n.conditionId}`, {
		...s,
		params: C({
			nextCursor: i,
			sponsored: n.sponsored
		}, I$2()),
		schema: oo$2
	}).then((c) => ({
		items: c.data,
		hasMore: c.nextCursor !== Xr,
		nextCursor: c.nextCursor === "LTE=" ? void 0 : ut$1(c.nextCursor)
	})), o);
}
function gt(e) {
	return e.map((r) => ({ token_id: r.assetId ?? r.tokenId }));
}
function yy(e) {
	return e.map((r) => ({
		token_id: r.assetId ?? r.tokenId,
		side: r.side
	}));
}
function sr(e) {
	let { assetId: r, tokenId: t, ...s } = e;
	return C({
		...s,
		tokenId: e.assetId ?? e.tokenId
	}, I$2());
}
var Py = object({
	query: string().optional(),
	tagSlugs: array(string().min(1)).optional(),
	marketId: number().int().positive().optional(),
	eventIds: array(number().int().positive()).optional(),
	eventTitle: string().optional(),
	orderBy: _enum(Et$2).optional(),
	sortDirection: wt$1.optional(),
	minVolume24hr: number().nonnegative().optional(),
	maxVolume24hr: number().nonnegative().optional(),
	minSpread: number().nonnegative().optional(),
	maxSpread: number().nonnegative().optional(),
	minPrice: number().nonnegative().optional(),
	maxPrice: number().nonnegative().optional(),
	pageSize: number().int().min(1).max(500).default(100),
	cursor: Xt.optional()
});
function BA(e, r = {}, t = {}) {
	let s = R$2(t), { cursor: o, ...n } = m(r, Py);
	return q$2((i) => e.clob.get("/rewards/markets/multi", {
		schema: io$1,
		...s,
		params: C({
			...n,
			nextCursor: i
		}, I$2({
			query: "q",
			tagSlugs: "tag_slug",
			minVolume24hr: "min_volume_24hr",
			maxVolume24hr: "max_volume_24hr",
			eventIds: "event_id",
			sortDirection: "position"
		}))
	}).then((c) => ({
		items: c.data,
		hasMore: c.nextCursor !== Xr,
		nextCursor: c.nextCursor === "LTE=" ? void 0 : ut$1(c.nextCursor)
	})), o);
}
var Ry = object({
	date: date$1().refine((e) => !e.startsWith("0000-"), "Expected a calendar date in year 1 or later"),
	makerAddress: _t$1.refine((e) => !/^0x0{40}$/i.test(e), "Expected a nonzero maker address")
});
async function UA(e, r, t = {}) {
	let s = R$2(t), o = m(r, Ry);
	return e.clob.get("/rebates/current", {
		schema: no$1,
		...s,
		params: C(o, I$2())
	});
}
function Et(e, r) {
	let t;
	try {
		t = new URL(e);
	} catch (c) {
		throw new m$1("Expected a valid Polymarket URL.", { cause: c });
	}
	if (t.protocol !== "https:" || t.hostname !== "polymarket.com" && t.hostname !== "www.polymarket.com") throw new m$1("Expected a valid Polymarket URL.");
	let [s, o, ...n] = t.pathname.split("/").filter(Boolean), i = n[0];
	if (r === "market" && s === "event" && o !== void 0 && n.length <= 1) return i ?? o;
	if (s !== r || o === void 0 || n.length > 0) throw new m$1(`Expected a Polymarket ${r} URL.`);
	return o;
}
var Iy = object({
	ascending: boolean().optional(),
	closed: ut.default(false),
	cursor: Xt.optional(),
	pageSize: w$1.optional(),
	cyom: boolean().optional(),
	endDateMax: J$1.optional(),
	endDateMin: J$1.optional(),
	ended: boolean().optional(),
	eventDate: X$1.optional(),
	eventWeek: number().int().optional(),
	excludeTagIds: array(number().int()).optional(),
	featured: boolean().optional(),
	featuredOrder: boolean().optional(),
	gameIds: array(number().int()).optional(),
	ids: array(number().int()).optional(),
	includeBestLines: boolean().optional(),
	includeChat: boolean().optional(),
	includeChildren: boolean().optional(),
	includeTemplate: boolean().optional(),
	liquidityMax: number().optional(),
	liquidityMin: number().optional(),
	live: boolean().optional(),
	locale: string().optional(),
	order: string().optional(),
	parentEventId: number().int().optional(),
	partnerSlug: string().optional(),
	recurrence: _enum([
		"daily",
		"weekly",
		"monthly"
	]).optional(),
	relatedTags: boolean().optional(),
	seriesIds: array(number().int()).optional(),
	slug: array(string()).optional(),
	startDateMax: J$1.optional(),
	startDateMin: J$1.optional(),
	startTimeMax: J$1.optional(),
	startTimeMin: J$1.optional(),
	tagIds: array(number().int()).optional(),
	tagMatch: _enum(["any", "all"]).optional(),
	tagSlug: string().optional(),
	titleSearch: string().optional(),
	version: union([_enum(D), array(_enum(D)).min(1).max(2)]).optional(),
	volumeMax: number().optional(),
	volumeMin: number().optional()
});
var qy = union([
	object({
		id: string(),
		includeBestLines: boolean().optional(),
		includeChat: boolean().optional(),
		includeTemplate: boolean().optional(),
		locale: string().optional()
	}),
	object({
		slug: string(),
		includeBestLines: boolean().optional(),
		includeChat: boolean().optional(),
		includeTemplate: boolean().optional(),
		locale: string().optional()
	}),
	object({
		url: string(),
		includeBestLines: boolean().optional(),
		includeChat: boolean().optional(),
		includeTemplate: boolean().optional(),
		locale: string().optional()
	})
]);
var vy = object({ id: string() });
function JA(e, r = {}, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, ...i } = m(r, Iy);
	return q$2((c) => e.gamma.get("/events/keyset", {
		schema: Tn,
		...s,
		params: Fy({
			...i,
			pageSize: n,
			cursor: c === void 0 ? void 0 : Ay(c, i)
		})
	}).then((y) => ({
		items: y.items,
		hasMore: y.nextCursor !== void 0,
		nextCursor: y.nextCursor === void 0 ? void 0 : ct(y.nextCursor, i)
	})), o);
}
function Ay(e, r) {
	let t = pt(e);
	return t === void 0 ? e : dt(t, r) ?? e;
}
async function eO(e, r, t = {}) {
	let s = R$2(t), o = m(r, qy);
	if ("id" in o) return e.gamma.get(`events/${o.id}`, {
		schema: he$1,
		...s,
		params: By(o)
	});
	let n = "url" in o ? Et(o.url, "event") : o.slug;
	return e.gamma.get(`events/slug/${n}`, {
		schema: he$1,
		...s,
		params: My(o)
	});
}
async function tO(e, r, t = {}) {
	let s = R$2(t), o = m(r, vy);
	return e.gamma.get(`events/${o.id}/tags`, {
		...s,
		schema: vn$1
	});
}
var Oy = array(qt$2).min(1).transform((e) => [...new Set(e)]).refine((e) => e.length <= 20, "At most 20 distinct condition ids");
var ky = array(ys).min(1).transform((e) => [...new Set(e)]).refine((e) => e.length <= 20, "At most 20 distinct event ids");
var wy = union([
	object({
		questionId: ne$1,
		conditionIds: never().optional(),
		eventIds: never().optional()
	}),
	object({
		questionId: never().optional(),
		conditionIds: Oy,
		eventIds: never().optional()
	}),
	object({
		questionId: never().optional(),
		conditionIds: never().optional(),
		eventIds: ky
	})
]);
async function oO(e, r, t = {}) {
	let s = R$2(t), { conditionIds: o, eventIds: n, questionId: i } = m(r, wy);
	return e.data.get("/v2/resolutions", {
		schema: Qo$1,
		...s,
		params: z({
			questionId: i,
			condition: o,
			eventId: n
		})
	});
}
var Ly = object({ eventIds: array(ys).min(1).transform((e) => [...new Set(e)]) });
async function iO(e, r, t = {}) {
	let s = R$2(t), { eventIds: o } = m(r, Ly);
	return e.data.get("/v2/live-volume", {
		schema: To$1,
		...s,
		params: z({ eventId: o })
	});
}
function Fy(e) {
	return C(e, I$2({
		cursor: "after_cursor",
		excludeTagIds: "exclude_tag_id",
		gameIds: "game_id",
		ids: "id",
		pageSize: "limit",
		seriesIds: "series_id",
		tagIds: "tag_id"
	}));
}
function By(e) {
	return C({
		includeBestLines: e.includeBestLines,
		includeChat: e.includeChat,
		includeTemplate: e.includeTemplate,
		locale: e.locale
	}, I$2());
}
function My(e) {
	return C({
		includeBestLines: e.includeBestLines,
		includeChat: e.includeChat,
		includeTemplate: e.includeTemplate,
		locale: e.locale
	}, I$2());
}
var $y = object({
	ascending: boolean().optional(),
	closed: ut.optional(),
	clobTokenIds: array(string()).optional(),
	cursor: Xt.optional(),
	pageSize: w$1.optional(),
	conditionIds: array(Mt).optional(),
	cyom: boolean().optional(),
	decimalized: boolean().optional(),
	endDateMax: J$1.optional(),
	endDateMin: J$1.optional(),
	gameId: string().optional(),
	ids: array(number().int()).optional(),
	includeTag: boolean().optional(),
	liquidityNumMax: number().optional(),
	liquidityNumMin: number().optional(),
	locale: string().optional(),
	order: string().optional(),
	onchainEventIds: array(string()).max(100).optional(),
	positionIds: array(te$2).optional(),
	questionIds: array(string()).optional(),
	relatedTags: boolean().optional(),
	requestIds: array(string()).max(100).optional(),
	resolutionStatus: _enum(se$1).optional(),
	rfqEnabled: boolean().optional(),
	rewardsMinSize: number().optional(),
	slug: array(string()).optional(),
	sportsMarketTypes: array(string()).optional(),
	startDateMax: J$1.optional(),
	startDateMin: J$1.optional(),
	tagId: number().int().optional(),
	tagMatch: _enum(["any", "all"]).optional(),
	umaResolutionStatus: string().optional(),
	version: union([_enum(D), array(_enum(D)).min(1).max(2)]).optional(),
	volumeNumMax: number().optional(),
	volumeNumMin: number().optional()
}).refine((e) => e.closed !== "any" || [
	e.ids,
	e.slug,
	e.clobTokenIds,
	e.positionIds,
	e.conditionIds,
	e.questionIds
].some((r) => r !== void 0 && r.length > 0), {
	message: "closed: 'any' requires at least one identifier filter",
	path: ["closed"]
});
var Vy = object({
	id: string(),
	includeTag: boolean().optional(),
	locale: string().optional()
});
var Yy = object({
	slug: string(),
	includeTag: boolean().optional(),
	locale: string().optional()
});
var Zy = object({
	url: string(),
	includeTag: boolean().optional(),
	locale: string().optional()
});
var Qy = union([
	Vy,
	Yy,
	Zy
]);
var Jy = object({ id: string() });
function Xi(e, r = {}, t = {}) {
	let s = R$2(t), o = m(r, $y);
	return q$2((n) => e.gamma.get("/markets/keyset", {
		schema: mn,
		...s,
		params: pP({
			...o,
			cursor: n ?? o.cursor
		})
	}).then((i) => ({
		items: i.items,
		hasMore: i.nextCursor !== void 0,
		nextCursor: i.nextCursor
	})), o.cursor);
}
var Xy = object({
	cursor: Xt.optional(),
	pageSize: w$1.max(100).optional(),
	exclude: array(Mt).optional()
});
function qO(e, r = {}, t = {}) {
	let s = R$2(t), o = m(r, Xy);
	return q$2((n) => e.rfq.get("/v1/rfq/combo-markets", {
		schema: fe,
		...s,
		params: cP({
			...o,
			cursor: n ?? o.cursor
		})
	}).then((i) => ({
		items: i.markets,
		hasMore: i.nextCursor !== void 0,
		nextCursor: i.nextCursor
	})), o.cursor);
}
async function AO(e, r, t = {}) {
	let s = R$2(t), o = m(r, Qy);
	return "id" in o ? dP(e, o, s) : "url" in o ? Yi(e, {
		includeTag: o.includeTag,
		locale: o.locale,
		slug: Et(o.url, "market")
	}, s) : Yi(e, o, s);
}
async function kO(e, r, t = {}) {
	let s = R$2(t), o = m(r, Jy);
	return e.gamma.get(`markets/${o.id}/tags`, {
		...s,
		schema: hn$1
	});
}
var eP = object({
	conditionIds: Se(qt$2, 20),
	cursor: Xt.optional(),
	includePnl: boolean().optional(),
	minBalance: number().nonnegative().optional(),
	pageSize: w$1.max(1e3).default(100)
}).superRefine(({ conditionIds: e, includePnl: r, pageSize: t }, s) => {
	r && (e.length !== 1 && s.addIssue({
		code: "custom",
		message: "includePnl requires exactly one conditionId",
		path: ["conditionIds"]
	}), t > 100 && s.addIssue({
		code: "custom",
		message: "includePnl supports pageSize at most 100",
		path: ["pageSize"]
	}));
});
function LO(e, r, t = {}) {
	let s = R$2(t), { conditionIds: o, cursor: n, includePnl: i, minBalance: c, pageSize: y } = m(r, eP);
	return q$2((P) => e.data.get("/v2/holders", {
		schema: Ro,
		...s,
		params: z({
			condition: o,
			limit: y,
			cursor: P,
			includePnl: i,
			minBalance: c
		})
	}), n);
}
var rP = 1296e3;
var Ms$1 = Xe.pipe(number().int().positive().max(253402300799));
var ea = string().min(1).pipe(ee$1);
var ra = {
	assetId: ea,
	bucketSeconds: number().int().min(60).max(86400).optional(),
	cursor: Xt.optional(),
	pageSize: w$1.max(1e4).default(1e4)
};
var sP = object({
	...ra,
	interval: Ao$1,
	start: never().optional(),
	end: never().optional(),
	asOf: never().optional()
}).superRefine(({ bucketSeconds: e, interval: r }, t) => {
	let s = r === Ce$2.Max || r === Ce$2.OneMonth ? 600 : r === Ce$2.OneWeek ? 300 : 60;
	e !== void 0 && e < s && t.addIssue({
		code: "custom",
		message: `bucketSeconds must be at least ${s} for this interval`,
		path: ["bucketSeconds"]
	});
});
var oP = object({
	...ra,
	start: Ms$1,
	end: Ms$1.optional(),
	interval: never().optional(),
	asOf: never().optional()
}).superRefine(({ end: e, start: r }, t) => {
	if (e !== void 0 && e < r) {
		t.addIssue({
			code: "custom",
			message: "end must not precede start",
			path: ["end"]
		});
		return;
	}
	(e ?? Math.floor(Date.now() / 1e3)) - r > rP && t.addIssue({
		code: "custom",
		message: "start to end must span at most 15 days",
		path: ["end"]
	});
});
var nP = object({
	assetId: ea,
	asOf: Ms$1,
	interval: never().optional(),
	start: never().optional(),
	end: never().optional(),
	bucketSeconds: never().optional(),
	cursor: never().optional(),
	pageSize: never().optional()
});
var iP = union([
	sP,
	oP,
	nP
]);
function BO(e, r, t = {}) {
	let s = R$2(t), { assetId: o, cursor: n, pageSize: i, ...c } = m(r, iP);
	return q$2((y) => e.data.get("/v2/prices-history", {
		schema: Co,
		...s,
		params: z({
			...c,
			tokenId: o,
			limit: i,
			cursor: y
		})
	}), n);
}
var aP = object({ conditionIds: Se(qt$2, 20).optional() });
async function UO(e, r = {}, t = {}) {
	let s = R$2(t), { conditionIds: o } = m(r, aP);
	return e.data.get("/v2/oi", {
		schema: Eo$1,
		...s,
		params: z({ condition: o })
	});
}
function pP(e) {
	return C(e, I$2({
		cursor: "after_cursor",
		ids: "id",
		pageSize: "limit"
	}));
}
function cP(e) {
	return C({
		cursor: e.cursor,
		exclude: e.exclude?.join(","),
		pageSize: e.pageSize
	}, {
		cursor: "cursor",
		exclude: "exclude",
		pageSize: "limit"
	});
}
async function Yi(e, r, t = {}) {
	let s = R$2(t);
	return e.gamma.get(`markets/slug/${r.slug}`, {
		schema: on$1,
		...s,
		params: C({
			includeTag: r.includeTag,
			locale: r.locale
		}, I$2())
	});
}
async function dP(e, r, t = {}) {
	let s = R$2(t);
	return e.gamma.get(`markets/${r.id}`, {
		schema: on$1,
		...s,
		params: C({
			includeTag: r.includeTag,
			locale: r.locale
		}, I$2())
	});
}
function zr(e) {
	if (!(e instanceof i)) return e;
	let r = uP(e);
	return r === void 0 ? e : new i(e.message, {
		cause: e,
		...e.code !== void 0 ? { code: e.code } : {},
		restriction: r,
		...e.retryAfter !== void 0 ? { retryAfter: e.retryAfter } : {},
		status: e.status
	});
}
function uP(e) {
	if (e.status === 425) return "restarting";
	if (e.status === 503 && e.code === "post_only_mode") return "post_only";
}
var fP = object({ orderId: string() });
var yP = object({ orderIds: array(string()).min(1).max(3e3) });
var RP = Ue$1(object({ market: string().optional() }).shape).refine((e) => e.market !== void 0 || e.assetId !== void 0 || e.tokenId !== void 0, {
	message: "At least one of market or assetId is required.",
	path: ["market"]
});
async function ZO(e, r) {
	return Cr(e, "/order", { orderID: m(r, fP).orderId });
}
async function JO(e, r) {
	return Cr(e, "/orders", m(r, yP).orderIds);
}
function ta(e) {
	if (e.account.walletType !== A$3.DEPOSIT_WALLET || e.account.signerType !== "OWNER") throw new m$1("Wallet-wide cancellation requires the Deposit Wallet owner.");
}
var gP = strictObject({ orderIds: array(string().regex(/^0x[0-9a-fA-F]{64}$/)).min(1).max(1e3) });
async function ek(e, r) {
	ta(e);
	return Cr(e, "/cancel-wallet-orders", { order_ids: m(r, gP).orderIds });
}
async function tk(e) {
	return ta(e), Cr(e, "/cancel-wallet-orders", { all: true });
}
async function ok(e) {
	return Cr(e, "/cancel-all");
}
async function ik(e, r) {
	let t = m(r, RP);
	return Cr(e, "/cancel-market-orders", {
		asset_id: t.assetId ?? t.tokenId,
		market: t.market
	});
}
async function Cr(e, r, t) {
	return e.secureClob.del(r, {
		json: t,
		rateLimitBucket: "cancel",
		schema: fr$1
	}).catch((s) => {
		throw zr(s);
	});
}
var He = object({
	assetId: ee$1,
	tokenId: never().optional()
});
var Ne = object({
	assetId: never().optional(),
	tokenId: ee$1
});
var aa = object({ orderType: union([literal(C$2.FAK), literal(C$2.FOK)]).default(C$2.FOK) });
var oa = aa.extend({
	side: literal(h$1.BUY),
	amount: me$1
});
var na = aa.extend({
	side: literal(h$1.SELL),
	shares: me$1
});
var hP = union([
	oa.extend(He.shape),
	oa.extend(Ne.shape),
	na.extend(He.shape),
	na.extend(Ne.shape)
]).transform(({ assetId: e, tokenId: r, ...t }) => ({
	...t,
	assetId: e ?? r
}));
async function hk(e, r, t = {}) {
	let s = R$2(t), o = m(r, hP);
	return SP(e, {
		amount: o.side === h$1.BUY ? o.amount : o.shares,
		assetId: o.assetId,
		orderType: o.orderType,
		side: o.side
	}, s);
}
async function SP(e, r, t = {}) {
	let s = R$2(t), o = await Rt(e, { assetId: r.assetId }, s);
	return Us$1({
		amount: r.amount,
		orderBook: o,
		orderType: r.orderType,
		side: r.side
	});
}
function Us$1(e) {
	let { orderBook: r$4 } = e, t = e.side === h$1.BUY ? xP(r$4.asks, e.amount, e.orderType) : CP(r$4.bids, e.amount, e.orderType);
	return r(TP(t, r$4.tickSize), `Resolved market price fell outside the valid range for tick size ${r$4.tickSize}.`), t;
}
function TP(e, r) {
	return e >= r && e <= 1 - r;
}
function xP(e, r, t) {
	if (e.length === 0) throw new A$2("No resting liquidity.");
	let s = 0;
	for (let n = e.length - 1; n >= 0; n -= 1) {
		let i = e[n];
		if (i !== void 0 && (s += Number.parseFloat(i.size) * Number.parseFloat(i.price), s >= r)) return Number.parseFloat(i.price);
	}
	if (t === C$2.FOK) throw new A$2("Insufficient liquidity for full fill.");
	let o = e[0];
	return Number.parseFloat(o.price);
}
function CP(e, r, t) {
	if (e.length === 0) throw new A$2("No resting liquidity.");
	let s = 0;
	for (let n = e.length - 1; n >= 0; n -= 1) {
		let i = e[n];
		if (i !== void 0 && (s += Number.parseFloat(i.size), s >= r)) return Number.parseFloat(i.price);
	}
	if (t === C$2.FOK) throw new A$2("Insufficient liquidity for full fill.");
	let o = e[0];
	return Number.parseFloat(o.price);
}
var vP = BigInt(Number.MAX_SAFE_INTEGER);
var AP = string().refine(kP, { message: "Order salt must be a non-negative JavaScript-safe integer." });
var ca = looseObject({ salt: AP });
var OP = array(ca).min(1).max(15);
function Ct(e) {
	return async function(t) {
		m(t, ca);
		let s = da(e, t);
		return e.secureClob.post("/order", {
			json: s,
			rateLimitBucket: "order",
			schema: Tt
		}).catch((o) => {
			throw zr(o);
		});
	};
}
function kk(e) {
	return async function(t) {
		m(t, OP);
		let s = t.map((o) => da(e, o));
		return e.secureClob.post("/orders", {
			json: s,
			rateLimitBucket: "order",
			schema: Qr
		}).catch((o) => {
			throw zr(o);
		});
	};
}
function da(e, r$5) {
	return r(r$5.postOnly !== true || r$5.orderType === C$2.GTC || r$5.orderType === C$2.GTD, "Post-only orders are only supported for GTC and GTD order types."), {
		deferExec: false,
		order: {
			builder: r$5.builder,
			expiration: `${r$5.expiration}`,
			maker: r$5.maker,
			makerAmount: r$5.makerAmount,
			metadata: r$5.metadata,
			salt: Number(BigInt(r$5.salt)),
			side: r$5.side,
			signature: r$5.signature,
			signatureType: r$5.signatureType,
			signer: r$5.signer,
			takerAmount: r$5.takerAmount,
			timestamp: r$5.timestamp,
			tokenId: r$5.tokenId
		},
		orderType: r$5.orderType,
		owner: e.credentials.key,
		...r$5.postOnly === true ? { postOnly: true } : {}
	};
}
function kP(e) {
	try {
		let r = BigInt(e);
		return r >= 0n && r <= vP;
	} catch {
		return false;
	}
}
function _s$1(e) {
	return {
		kind: "signOrder",
		payload: e
	};
}
var fa = 32;
var FP = 1n;
var BP = 2n;
var ya = 3n;
var la = 50;
var MP = (1n << 256n) - 1n;
var UP = (1n << 64n) - 1n << 40n;
function js(e) {
	let t = keccak256$1(encode$2([{
		name: "moduleId",
		type: "uint256"
	}, {
		name: "data",
		type: "bytes"
	}], [ya, encode$2([{
		name: "legs",
		type: "uint256[]"
	}], [e])])), s = ct$1(`0x03${t.slice(34)}0000000000000000000000000000`);
	return {
		conditionId: s,
		positionIds: [$$1(BigInt(`${s}00`).toString()), $$1(BigInt(`${s}01`).toString())]
	};
}
function Ws$1(e) {
	if (e.length === 0 || e.length > la) throw new m$1(`Combo legs must include 1 to ${la} position IDs`);
	let r = e.map((t) => {
		let s = Hs$1(t), o = s.toString(16).padStart(fa * 2, "0"), n = Number.parseInt(o.slice(0, 2), 16), i = Number.parseInt(o.slice(-2), 16);
		if (n !== 1 && n !== 2 || i > 1) throw new m$1("Combo legs must be binary or neg-risk YES/NO position IDs");
		return {
			value: s,
			conditionId: o.slice(0, -2)
		};
	});
	r.sort((t, s) => t.value < s.value ? -1 : t.value > s.value ? 1 : 0);
	for (let t = 1; t < r.length; t += 1) {
		let s = r[t - 1], o = r[t];
		if (s === void 0 || o === void 0) throw new m$1("Invalid combo leg set");
		if (s.value === o.value) throw new m$1("Combo legs must not contain duplicate position IDs");
		if (s.conditionId === o.conditionId) throw new m$1("Combo legs must not contain both outcomes for the same condition");
	}
	return r.map((t) => t.value);
}
function Ge(e) {
	try {
		return (Hs$1(e) & UP) === 0n;
	} catch {
		return false;
	}
}
function Pa(e) {
	let t = Hs$1(e).toString(16).padStart(fa * 2, "0"), s = BigInt(`0x${t.slice(0, 2)}`), o = Number.parseInt(t.slice(-2), 16);
	if (s !== FP && s !== BP && s !== ya) throw new m$1("Position ID must use a supported protocol v2 module");
	if (o !== 0 && o !== 1) throw new m$1("Protocol v2 position ID must be a YES/NO position ID");
	return {
		conditionId: gt$1(`0x${t.slice(0, -2)}`),
		outcomeIndex: o
	};
}
function Hs$1(e) {
	let r = e.trim(), t;
	if (r.length === 0) throw new m$1("Position ID must be a uint256 value");
	try {
		t = BigInt(r);
	} catch {
		throw new m$1("Position ID must be a uint256 value");
	}
	if (t < 0n || t > MP) throw new m$1("Position ID must be a uint256 value");
	return t;
}
var Ce$1 = 1000000n;
var DP = 8 * Number.EPSILON;
var Ns$1 = 6;
var _P = 8 * Number.EPSILON;
function Gs$1(e) {
	let r = e * Number(Ce$1), t = Math.round(r), s = _P * Math.max(1, Math.abs(r)), o = Math.abs(r - t) <= s ? t : Math.trunc(r);
	return BigInt(o);
}
function br(e) {
	let r = Math.round(e * Number(Ce$1)), t = r / Number(Ce$1);
	if (!Number.isSafeInteger(r) || Math.abs(e - t) > DP) throw new m$1("has unsupported precision.");
	return BigInt(r);
}
function Ks$1(e) {
	return Number(e) / Number(Ce$1);
}
function It(e) {
	return r(Number.isInteger(e) && e >= 0 && e <= Ns$1, `Decimal places must be an integer between 0 and ${Ns$1}.`), 10n ** BigInt(Ns$1 - e);
}
function qt(e, r$6, t, s) {
	r(e >= 0n, "Value must be non-negative."), r(r$6 >= 0n, "Multiplier must be non-negative."), r(t > 0n, "Denominator must be positive.");
	let o = e * r$6, n = o / t;
	return s === "up" && o % t !== 0n ? n + 1n : n;
}
function $s$1(e, r, t) {
	let s = It(r);
	return qt(e, 1n, s, t) * s;
}
function Vs$1(e) {
	switch (e) {
		case .1: return {
			amount: 3,
			size: 2
		};
		case .01: return {
			amount: 4,
			size: 2
		};
		case .005: return {
			amount: 5,
			size: 2
		};
		case .0025: return {
			amount: 6,
			size: 2
		};
		case .001: return {
			amount: 5,
			size: 2
		};
		case 1e-4: return {
			amount: 6,
			size: 2
		};
	}
	r(false, `Unsupported tick size: ${e}`);
}
function vt(e, r) {
	let t = br(e), s = br(r);
	if (t < s || t > Ce$1 - s) throw new m$1(`must be between ${r} and ${1 - r} for tick size ${r}.`);
	if (t % s !== 0n) throw new m$1(`${e} must be a multiple of tick size ${r}.`);
	return t;
}
function jP(e, r) {
	return r ? e.environment.contracts.negRiskExchange : e.environment.contracts.standardExchange;
}
function nr(e, r, t) {
	return Ge(r) ? e.environment.contracts.exchangeV3 : jP(e, t);
}
function Ys$1(e, r, t, s) {
	let o = It(t);
	return qt(e, r, Ce$1 * o, s) * o;
}
function WP(e, r, t, s) {
	let o = It(t);
	return qt(e, Ce$1, r * o, s) * o;
}
function ga(e) {
	let r = Vs$1(e.tickSize), t = $s$1(Gs$1(e.size), r.size, "down");
	return e.side === h$1.BUY ? {
		offeredAmount: Ys$1(t, e.price, r.amount, "down"),
		requestedAmount: t
	} : {
		offeredAmount: t,
		requestedAmount: Ys$1(t, e.price, r.amount, "down")
	};
}
function Zs$1(e) {
	let r = Vs$1(e.tickSize), t = $s$1(Gs$1(e.amount), r.size, "down");
	return e.side === h$1.BUY ? {
		offeredAmount: t,
		requestedAmount: WP(t, e.price, r.amount, "down")
	} : {
		offeredAmount: t,
		requestedAmount: Ys$1(t, e.price, r.amount, "down")
	};
}
var Qs = 6e5;
var Js$1 = Number.POSITIVE_INFINITY;
var Xs$1 = class {
	#r;
	#e = /* @__PURE__ */ new Map();
	#o = /* @__PURE__ */ new Map();
	#i = /* @__PURE__ */ new Map();
	constructor(r) {
		this.#r = r;
	}
	async resolveMarket(r) {
		let t = await this.#s(r);
		return {
			feeInfo: t.feeInfo,
			negRisk: t.negRisk,
			tickSize: t.tickSize
		};
	}
	async resolveBuilderTakerFeeRate(r) {
		return r === void 0 ? 0 : At(this.#e, r, Qs, () => this.#r.fetchBuilderTakerFeeRate(r));
	}
	async fetchCurrentMarket(r) {
		let t = await At(this.#o, r, Js$1, () => this.#r.resolveCondition(r)), s = await this.#a(t);
		return this.#t(r, t, s), this.#i.set(t, Ea(s, Qs)), {
			feeInfo: s.feeInfo,
			negRisk: s.negRisk,
			tickSize: s.tickSize
		};
	}
	async #s(r) {
		let t = await At(this.#o, r, Js$1, () => this.#r.resolveCondition(r)), s = await At(this.#i, t, Qs, () => this.#a(t));
		return this.#t(r, t, s), s;
	}
	#t(r, t, s) {
		if (!s.assetIds.has(r)) throw this.#o.delete(r), this.#i.delete(t), new f(`Market ${t} does not include asset ${r}.`);
	}
	async #a(r) {
		let t = await this.#r.fetchMarket(r), s = new Set(t.tokens.map(({ assetId: o }) => o));
		for (let o of s) this.#o.set(o, Ea(r));
		return {
			feeInfo: t.feeInfo,
			negRisk: t.negRisk,
			tickSize: t.tickSize,
			assetIds: s
		};
	}
};
function At(e, r, t, s) {
	let o = e.get(r);
	if (o !== void 0 && (o.expiresAt === void 0 || o.expiresAt > Date.now())) return o.promise;
	let n = { promise: s() };
	return n.promise.then(() => {
		n.expiresAt = Date.now() + t;
	}, () => {
		e.get(r) === n && e.delete(r);
	}), e.set(r, n), n.promise;
}
function Ea(e, r = Js$1) {
	return {
		expiresAt: Date.now() + r,
		promise: Promise.resolve(e)
	};
}
var ha = /* @__PURE__ */ new WeakMap();
function ir(e, r) {
	return ro(e).resolveMarket(r);
}
function Ot(e, r) {
	return ro(e).fetchCurrentMarket(r);
}
function eo(e, r) {
	return ro(e).resolveBuilderTakerFeeRate(r);
}
function ro(e) {
	let r = ha.get(e);
	if (r !== void 0) return r;
	let t = new Xs$1({
		fetchBuilderTakerFeeRate: async (s) => (await Gi(e, { builderCode: s })).taker,
		fetchMarket: (s) => Ni(e, { conditionId: s }),
		resolveCondition: (s) => Hi(e, { assetId: s })
	});
	return ha.set(e, t), t;
}
var GP = 180;
var xa = strictObject({
	price: me$1,
	size: me$1,
	side: Zt$3,
	builderCode: Et$1.optional(),
	postOnly: boolean().default(false),
	expiration: number().int().nonnegative().optional()
});
var ba = union([xa.extend(He.shape), xa.extend(Ne.shape)]).superRefine((e, r) => {
	if (e.expiration !== void 0) {
		let t = Math.floor(Date.now() / 1e3) + GP;
		e.expiration < t && r.addIssue({
			code: "custom",
			message: "Expiration must be at least 3 minutes in the future.",
			path: ["expiration"]
		});
	}
}).transform(({ assetId: e, tokenId: r, ...t }) => ({
	...t,
	assetId: e ?? r
}));
async function Ia(e, r) {
	let t = await KP(e, {
		assetId: r.assetId,
		price: r.price
	}), s = ga({
		price: t.price,
		side: r.side,
		size: r.size,
		tickSize: t.tickSize
	});
	return {
		assetId: r.assetId,
		builderCode: r.builderCode,
		chainId: e.environment.chainId,
		exchangeAddress: t.exchangeAddress,
		expiration: r.expiration ?? 0,
		funderAddress: t.funderAddress,
		offeredAmount: s.offeredAmount,
		orderType: r.expiration === void 0 ? C$2.GTC : C$2.GTD,
		side: r.side,
		signer: t.signerAddress,
		requestedAmount: s.requestedAmount
	};
}
async function KP(e, r) {
	let t = await ir(e, r.assetId);
	try {
		return Ca(e, r, t);
	} catch (s) {
		if (!(s instanceof m$1)) throw s;
		return Ca(e, r, await Ot(e, r.assetId));
	}
}
function Ca(e, r, t) {
	let s = $P(r.price, t.tickSize);
	return {
		exchangeAddress: nr(e, r.assetId, t.negRisk),
		funderAddress: e.account.wallet,
		price: s,
		signerAddress: e.account.signer,
		tickSize: t.tickSize
	};
}
function $P(e, r) {
	try {
		return vt(e, r);
	} catch (t) {
		throw t instanceof m$1 ? new m$1(`Price ${t.message}`, { cause: t }) : t;
	}
}
var La = object({
	builderCode: Et$1.optional(),
	orderType: union([literal(C$2.FAK), literal(C$2.FOK)]).default(C$2.FAK)
});
var va = La.extend({
	side: literal(h$1.BUY),
	amount: me$1,
	maxSpend: me$1.optional(),
	maxPrice: me$1.optional()
});
var Aa = La.extend({
	side: literal(h$1.SELL),
	shares: me$1,
	minPrice: me$1.optional()
});
var Fa = union([
	va.extend(He.shape),
	va.extend(Ne.shape),
	Aa.extend(He.shape),
	Aa.extend(Ne.shape)
]).transform(({ assetId: e, tokenId: r, ...t }) => ({
	...t,
	assetId: e ?? r
}));
async function Ba(e, r) {
	let t = await YP(e, r, r.assetId);
	return {
		assetId: r.assetId,
		builderCode: r.builderCode,
		chainId: e.environment.chainId,
		exchangeAddress: t.exchangeAddress,
		expiration: 0,
		funderAddress: t.funderAddress,
		offeredAmount: t.amounts.offeredAmount,
		orderType: r.orderType,
		side: r.side,
		signer: t.signerAddress,
		requestedAmount: t.amounts.requestedAmount
	};
}
async function YP(e, r, t) {
	return tR(r) ? ZP(e, r, t) : XP(e, r, t);
}
async function ZP(e, r, t) {
	let { amounts: s, metadata: o } = await QP(r, {
		resolveMarket: () => ir(e, t),
		fetchCurrentMarket: () => Ot(e, t),
		resolveBuilderTakerFeeRate: () => eo(e, r.builderCode)
	});
	return {
		amounts: s,
		exchangeAddress: nr(e, t, o.negRisk),
		funderAddress: e.account.wallet,
		signerAddress: e.account.signer
	};
}
async function QP(e, r) {
	let [t, s] = await Promise.all([r.resolveMarket(), e.side === h$1.BUY && e.maxSpend !== void 0 ? r.resolveBuilderTakerFeeRate() : 0]), o;
	try {
		return {
			amounts: Oa(e, t, s),
			metadata: t
		};
	} catch (i) {
		if (!(i instanceof m$1)) throw i;
		o = i;
	}
	if (t.tickSize === 1e-4) throw o;
	let n;
	try {
		n = await r.fetchCurrentMarket();
	} catch (i) {
		throw new m$1(o.message, { cause: i });
	}
	return {
		amounts: Oa(e, n, s),
		metadata: n
	};
}
var JP = br(zt$1);
function Oa(e, r, t) {
	let s = rR(e, r.tickSize), o = e.side === h$1.BUY ? e.amount : e.shares;
	e.side === h$1.BUY && e.maxSpend !== void 0 && (o = Ma({
		amount: o,
		builderTakerFeeRate: t,
		maxSpend: e.maxSpend,
		platformFeeExponent: r.feeInfo.exponent,
		platformFeeRate: r.feeInfo.rate,
		price: Ks$1(s)
	}));
	let n = Zs$1({
		amount: o,
		price: s,
		side: e.side,
		tickSize: r.tickSize
	});
	if (e.side === h$1.BUY) {
		if (n.offeredAmount <= 0n || n.requestedAmount <= 0n) throw new m$1("Protected BUY amount rounds to zero; increase amount and, if set, maxSpend.");
		if (n.offeredAmount * Ce$1 >= n.requestedAmount * (s + JP)) throw new m$1("Cannot preserve maxPrice with this BUY amount and tick precision; increase amount and, if set, maxSpend, or choose a different maxPrice.");
	}
	return n;
}
async function XP(e, r, t) {
	let s = r.side === h$1.BUY ? r.amount : r.shares, o = r.side === h$1.BUY && r.maxSpend !== void 0 ? sR(e, t, r.builderCode) : void 0, [n, i] = await Promise.all([Rt(e, { assetId: t }), o]);
	if (n.assetId !== t) throw new f(`Order book returned asset ${n.assetId} for requested asset ${t}.`);
	let c$1 = br(Us$1({
		amount: s,
		orderBook: n,
		orderType: r.orderType,
		side: r.side
	}));
	return {
		exchangeAddress: nr(e, t, n.negRisk),
		funderAddress: e.account.wallet,
		amounts: Zs$1({
			amount: eR(r, s, Ks$1(c$1), i),
			price: c$1,
			side: r.side,
			tickSize: n.tickSize
		}),
		signerAddress: e.account.signer
	};
}
function eR(e, r, t, s) {
	return e.side !== h$1.BUY || e.maxSpend === void 0 || s === void 0 ? r : Ma({
		amount: r,
		builderTakerFeeRate: s.builderTakerFeeRate,
		maxSpend: e.maxSpend,
		platformFeeExponent: s.market.feeInfo.exponent,
		platformFeeRate: s.market.feeInfo.rate,
		price: t
	});
}
function rR(e, r$7) {
	return e.side === h$1.BUY ? (r(e.maxPrice !== void 0, "Protected BUY market order requires maxPrice."), ka("maxPrice", e.maxPrice, r$7)) : (r(e.minPrice !== void 0, "Protected SELL market order requires minPrice."), ka("minPrice", e.minPrice, r$7));
}
function ka(e, r, t) {
	try {
		return vt(r, t);
	} catch (s) {
		throw s instanceof m$1 ? new m$1(`${e} ${s.message}`, { cause: s }) : s;
	}
}
function tR(e) {
	return e.side === h$1.BUY && e.maxPrice !== void 0 || e.side === h$1.SELL && e.minPrice !== void 0;
}
async function sR(e, r, t) {
	let [s, o] = await Promise.all([ir(e, r), eo(e, t)]);
	return {
		builderTakerFeeRate: o,
		market: s
	};
}
function Ma(e) {
	let r = e.platformFeeRate * (e.price * (1 - e.price)) ** e.platformFeeExponent, t = e.amount / e.price * r, s = e.amount + t + e.amount * e.builderTakerFeeRate;
	return e.maxSpend <= s ? e.maxSpend / (1 + r / e.price + e.builderTakerFeeRate) : e.amount;
}
var Da = "Polymarket CTF Exchange";
var nR = "DepositWallet";
var iR = "1";
var so = "0x0000000000000000000000000000000000000000000000000000000000000000";
var oo = "Order(uint256 salt,address maker,address signer,uint256 tokenId,uint256 makerAmount,uint256 takerAmount,uint8 side,uint8 signatureType,uint256 timestamp,bytes32 metadata,bytes32 builder)";
var aR = keccak256$1(fromString(oo), { as: "Hex" });
var pR = keccak256$1(fromString("EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"), { as: "Hex" });
var cR = keccak256$1(fromString(Da), { as: "Hex" });
var _a$1 = [
	{
		name: "name",
		type: "string"
	},
	{
		name: "version",
		type: "string"
	},
	{
		name: "chainId",
		type: "uint256"
	},
	{
		name: "verifyingContract",
		type: "address"
	}
];
var za$1 = [
	{
		name: "salt",
		type: "uint256"
	},
	{
		name: "maker",
		type: "address"
	},
	{
		name: "signer",
		type: "address"
	},
	{
		name: "tokenId",
		type: "uint256"
	},
	{
		name: "makerAmount",
		type: "uint256"
	},
	{
		name: "takerAmount",
		type: "uint256"
	},
	{
		name: "side",
		type: "uint8"
	},
	{
		name: "signatureType",
		type: "uint8"
	},
	{
		name: "timestamp",
		type: "uint256"
	},
	{
		name: "metadata",
		type: "bytes32"
	},
	{
		name: "builder",
		type: "bytes32"
	}
];
var dR = [
	{
		name: "contents",
		type: "Order"
	},
	{
		name: "name",
		type: "string"
	},
	{
		name: "version",
		type: "string"
	},
	{
		name: "chainId",
		type: "uint256"
	},
	{
		name: "verifyingContract",
		type: "address"
	},
	{
		name: "salt",
		type: "bytes32"
	}
];
function wt(e) {
	let r = uR(e.domain, e.order);
	return e.order.signatureType !== m$2.POLY_1271 ? r : {
		domain: Ha$1(e.domain),
		message: {
			chainId: e.domain.chainId,
			contents: r.message,
			name: nR,
			salt: so,
			verifyingContract: e.order.signer,
			version: iR
		},
		primaryType: "TypedDataSign",
		types: {
			EIP712Domain: _a$1,
			Order: za$1,
			TypedDataSign: dR
		}
	};
}
function Lt(e) {
	if (e.order.signatureType !== m$2.POLY_1271) return e.signature;
	let r = toHex$3(fromString(oo)), t = oo.length.toString(16).padStart(4, "0");
	return I$4(`0x${e.signature.slice(2)}${lR(e.domain).slice(2)}${mR(e.order).slice(2)}${r.slice(2)}${t}`);
}
function ja$1(e) {
	return {
		chainId: e.chainId,
		exchange: e.exchange,
		protocolVersion: "3"
	};
}
function Tw(e, r, t) {
	return e === h$1.SELL ? t.toString() : ((r * t + 999999n) / 1000000n).toString();
}
function xw(e, r, t) {
	return e === h$1.SELL ? (r * t / 1000000n).toString() : t.toString();
}
function Wa$1(e) {
	return {
		builder: e.builder ?? so,
		maker: e.maker,
		makerAmount: BigInt(e.makerAmount),
		metadata: e.metadata ?? so,
		salt: BigInt(e.salt),
		side: po(e.side),
		signatureType: e.signatureType,
		signer: e.signer,
		takerAmount: BigInt(e.takerAmount),
		timestamp: BigInt(e.timestamp),
		tokenId: BigInt(e.tokenId)
	};
}
function uR(e, r) {
	return {
		domain: Ha$1(e),
		message: Wa$1(r),
		primaryType: "Order",
		types: {
			EIP712Domain: _a$1,
			Order: za$1
		}
	};
}
function Ha$1(e) {
	return {
		chainId: e.chainId,
		name: Da,
		verifyingContract: e.exchange,
		version: e.protocolVersion
	};
}
function lR(e) {
	return K$2(keccak256$1(encode$2([
		{ type: "bytes32" },
		{ type: "bytes32" },
		{ type: "bytes32" },
		{ type: "uint256" },
		{ type: "address" }
	], [
		pR,
		cR,
		fR(e.protocolVersion),
		BigInt(e.chainId),
		e.exchange
	]), { as: "Hex" }));
}
function mR(e) {
	let r = Wa$1(e);
	return K$2(keccak256$1(encode$2([
		{ type: "bytes32" },
		{ type: "uint256" },
		{ type: "address" },
		{ type: "address" },
		{ type: "uint256" },
		{ type: "uint256" },
		{ type: "uint256" },
		{ type: "uint8" },
		{ type: "uint8" },
		{ type: "uint256" },
		{ type: "bytes32" },
		{ type: "bytes32" }
	], [
		aR,
		r.salt,
		r.maker,
		r.signer,
		r.tokenId,
		r.makerAmount,
		r.takerAmount,
		r.side,
		r.signatureType,
		r.timestamp,
		r.metadata,
		r.builder
	]), { as: "Hex" }));
}
function fR(e) {
	return K$2(keccak256$1(fromString(e), { as: "Hex" }));
}
function po(e) {
	return e === 0 || e === 1 ? e : e === h$1.BUY ? 0 : 1;
}
var Na$1 = "0x0000000000000000000000000000000000000000000000000000000000000000";
function co(e, r) {
	let t = Mr(r);
	return {
		builder: e.builderCode ?? Na$1,
		chainId: e.chainId,
		exchangeAddress: e.exchangeAddress,
		expiration: e.expiration,
		maker: t.maker,
		makerAmount: e.offeredAmount.toString(),
		metadata: Na$1,
		orderType: e.orderType,
		protocolVersion: Ge(e.assetId) ? "3" : "2",
		salt: yR().toString(),
		side: e.side,
		signatureType: t.signatureType,
		signer: t.signer,
		takerAmount: e.requestedAmount.toString(),
		timestamp: Date.now().toString(),
		tokenId: e.assetId
	};
}
function uo(e, r) {
	let { chainId: t, exchangeAddress: s, protocolVersion: o, ...n } = e;
	return {
		...n,
		signature: r
	};
}
function yR() {
	let e = /* @__PURE__ */ new Uint8Array(8);
	return globalThis.crypto.getRandomValues(e), BigInt(`0x${Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("")}`) & (1n << 53n) - 1n;
}
function lo(e) {
	return wt({
		domain: Ga(e),
		order: e
	});
}
function mo(e, r) {
	return Lt({
		domain: Ga(e),
		order: e,
		signature: r
	});
}
function Ga(e) {
	return {
		chainId: e.chainId,
		exchange: e.exchangeAddress,
		protocolVersion: e.protocolVersion
	};
}
async function fo(e, r) {
	let t = m(r, Fa);
	return async function* () {
		let o = co(await Ba(e, t), e.account), n = R$4(yield _s$1(lo(o)));
		return uo(o, Rr(e.account, mo(o, n)));
	}.call(null);
}
async function yo(e, r) {
	let t = m(r, ba);
	return async function* () {
		let o = co(await Ia(e, t), e.account), n = R$4(yield _s$1(lo(o))), i = uo(o, Rr(e.account, mo(o, n)));
		return t.postOnly === true ? {
			...i,
			postOnly: true
		} : i;
	}.call(null);
}
var hR = 250;
var SR = 3e4;
var TR = { timeoutMs: number().int().positive().optional() };
var xR = object(TR).default({});
function CR(e) {
	return e.status === I$5.Confirmed || e.status === I$5.Failed;
}
function Va$1(e) {
	return e.status === I$5.Failed;
}
async function Jw(e, r, t) {
	let { timeoutMs: s = SR } = m(t, xR), o = [...new Set(r.tradeIds)];
	if (o.length === 0) return [...r.transactionsHashes];
	let n$1 = /* @__PURE__ */ new Map(), i = Date.now() + s;
	for (; n$1.size < o.length;) {
		let y = o.filter((E) => !n$1.has(E)), P = await Promise.all(y.map((E) => ki(e, { id: E }).firstPage()));
		for (let E of P) for (let b of E.items) o.includes(b.id) && CR(b) && n$1.set(b.id, b);
		if (n$1.size === o.length) break;
		if (Date.now() >= i) throw new R$3(`Timed out waiting for trades to settle: ${o.filter((b) => !n$1.has(b)).join(", ")}`);
		await S(hR);
	}
	let c = [...n$1.values()];
	if (c.every(Va$1)) throw new v(`Every fill of order ${r.orderId} failed execution: ${o.join(", ")}`);
	return [...new Set(c.filter((y) => !Va$1(y)).map((y) => y.transactionHash))].map((y) => ce.parse(y));
}
function H$1(e, r$8 = "Expected a TransactionHandle") {
	return r(typeof e == "object" && e !== null && "transactionHash" in e && "transactionId" in e && "wait" in e && typeof e.wait == "function", r$8), e;
}
function Qa$1(e, r, t, s) {
	if (e.address.toLowerCase() !== r.toLowerCase() || e.chainId !== t) throw new f("Approval snapshot does not match the requested wallet and chain");
	function o(n, i) {
		let c$1 = e.contracts.filter((P) => P.token.toLowerCase() === n.toLowerCase() && P.spender.toLowerCase() === i.toLowerCase()), y = c$1[0];
		if (c$1.length !== 1 || !y) throw new f("Expected exactly one approval row for each required token and spender");
		return y;
	}
	return {
		erc20: s.erc20.filter((n) => {
			let i = o(n.tokenAddress, n.spenderAddress);
			if (i.standard !== ht.Erc20) throw new f("Expected an ERC-20 approval row");
			return !i.approved || i.amount !== "max" && i.amount < n.amount;
		}),
		erc1155: s.erc1155.filter((n) => {
			let i = o(n.tokenAddress, n.operatorAddress);
			if (i.standard !== ht.Erc1155) throw new f("Expected an ERC-1155 approval row");
			return !i.approved;
		})
	};
}
var qR = object({
	amount: union([bigint(), literal("max")]),
	metadata: V.optional(),
	spenderAddress: _t$1,
	tokenAddress: _t$1
});
async function vR(e, r) {
	let t = m(r, qR), s = t.amount === "max" ? re$1 : t.amount;
	return async function* () {
		return e.account.walletType === A$3.EOA ? H$1(yield rp(W$1(e.environment.chainId, st(t.tokenAddress, t.spenderAddress, s)))) : yield* await Y(e, {
			calls: [st(t.tokenAddress, t.spenderAddress, s)],
			metadata: t.metadata ?? `Approve ${t.amount} of ${t.tokenAddress} to ${t.spenderAddress}`
		});
	}.call(null);
}
function Ja(e, r) {
	return vR(e, r).then(j(e.signer));
}
var AR = object({
	approved: boolean().default(true),
	metadata: V.optional(),
	operatorAddress: _t$1,
	tokenAddress: _t$1
});
async function OR(e, r) {
	let t = m(r, AR);
	return async function* () {
		return e.account.walletType === A$3.EOA ? H$1(yield tp(W$1(e.environment.chainId, ot(t.tokenAddress, t.operatorAddress, t.approved)))) : yield* await Y(e, {
			calls: [ot(t.tokenAddress, t.operatorAddress, t.approved)],
			metadata: t.metadata ?? `${t.approved ? "Approve" : "Revoke"} ${t.operatorAddress} on ${t.tokenAddress}`
		});
	}.call(null);
}
function Xa(e, r) {
	return OR(e, r).then(j(e.signer));
}
var kR = object({ user: _t$1 });
async function I0(e, r, t = {}) {
	let s = R$2(t), { user: o } = m(r, kR), i = Qa$1(await e.data.get("/v2/approvals", {
		...s,
		params: z({ user: o }),
		schema: Lo$1
	}), o, e.environment.chainId, ep(e));
	return {
		isFullyApproved: i.erc20.length === 0 && i.erc1155.length === 0,
		missing: i
	};
}
async function wR(e) {
	let r = await LR(e, e.account.wallet), t = r.erc20.map((o) => st(o.tokenAddress, o.spenderAddress, o.amount)), s = r.erc1155.map((o) => ot(o.tokenAddress, o.operatorAddress, true));
	return async function* () {
		if (t.length === 0 && s.length === 0) return;
		if (e.account.walletType === A$3.EOA) {
			for (let n of t) await H$1(yield rp(W$1(e.environment.chainId, n))).wait();
			for (let n of s) await H$1(yield tp(W$1(e.environment.chainId, n))).wait();
			return;
		}
		await (yield* await Y(e, {
			calls: [...t, ...s],
			metadata: "Trading setup approvals"
		})).wait();
	}.call(null);
}
function v0(e) {
	return wR(e).then(j(e.signer)).then(() => {});
}
async function LR(e, r) {
	let t = ep(e), s = [...t.erc20.map((c) => Fn(c.tokenAddress, r, c.spenderAddress)), ...t.erc1155.map((c) => Mn(c.tokenAddress, r, c.operatorAddress))], o = await e.rpc.ethCallBatch(s), n = o.slice(0, t.erc20.length), i = o.slice(t.erc20.length);
	try {
		return {
			erc20: t.erc20.filter((c, y) => Bn(n[y]) < c.amount),
			erc1155: t.erc1155.filter((c, y) => !Un(i[y]))
		};
	} catch (c$1) {
		throw new f("Expected JSON-RPC approval checks to return ABI-encoded values", { cause: c$1 });
	}
}
function ep(e) {
	let { contracts: r } = e.environment;
	return {
		erc20: [
			{
				amount: re$1,
				spenderAddress: r.standardExchange,
				tokenAddress: r.collateralToken
			},
			{
				amount: re$1,
				spenderAddress: r.negRiskExchange,
				tokenAddress: r.collateralToken
			},
			{
				amount: re$1,
				spenderAddress: r.collateralAdapter,
				tokenAddress: r.collateralToken
			},
			{
				amount: re$1,
				spenderAddress: r.negRiskCollateralAdapter,
				tokenAddress: r.collateralToken
			},
			{
				amount: re$1,
				spenderAddress: r.protocolV2Router,
				tokenAddress: r.collateralToken
			},
			{
				amount: re$1,
				spenderAddress: r.exchangeV3,
				tokenAddress: r.collateralToken
			},
			{
				amount: re$1,
				spenderAddress: r.perpsDepositContract,
				tokenAddress: r.collateralToken
			}
		],
		erc1155: [
			{
				operatorAddress: r.standardExchange,
				tokenAddress: r.conditionalTokens
			},
			{
				operatorAddress: r.negRiskExchange,
				tokenAddress: r.conditionalTokens
			},
			{
				operatorAddress: r.collateralAdapter,
				tokenAddress: r.conditionalTokens
			},
			{
				operatorAddress: r.negRiskCollateralAdapter,
				tokenAddress: r.conditionalTokens
			},
			{
				operatorAddress: r.autoRedeemOperator,
				tokenAddress: r.conditionalTokens
			},
			{
				operatorAddress: r.binaryModule,
				tokenAddress: r.conditionalTokens
			},
			{
				operatorAddress: r.negRiskModule,
				tokenAddress: r.conditionalTokens
			},
			{
				operatorAddress: r.protocolV2Router,
				tokenAddress: r.positionManager
			},
			{
				operatorAddress: r.exchangeV3,
				tokenAddress: r.positionManager
			},
			{
				operatorAddress: r.autoRedeemOperator,
				tokenAddress: r.positionManager
			}
		]
	};
}
function rp(e) {
	return {
		kind: "sendErc20ApprovalTransaction",
		request: e
	};
}
function tp(e) {
	return {
		kind: "sendErc1155ApprovalForAllTransaction",
		request: e
	};
}
function Eo(e, r) {
	return e === h$1.BUY ? ce$1.COLLATERAL : Ge(r) ? ce$1.CONDITIONAL_V2 : ce$1.CONDITIONAL;
}
async function op(e, r) {
	let t = Eo(r.side, r.assetId), { allowances: s } = await Is$1(e, r.side === h$1.BUY ? { assetType: t } : {
		assetType: t,
		assetId: r.assetId
	});
	return BR(s, r.spenderAddress);
}
function BR(e, r) {
	return Object.entries(e).find(([s]) => A$4(s, r))?.[1] ?? 0n;
}
function MR(e, r) {
	return fo(e, r).then(j(e.signer));
}
function Y0(e, r) {
	return MR(e, r).then((t) => ip(e, t));
}
function UR(e, r) {
	return yo(e, r).then(j(e.signer));
}
function J0(e, r) {
	return UR(e, r).then((t) => ip(e, t));
}
async function ip(e, r) {
	let t = Ct(e);
	try {
		return await t(r);
	} catch (s) {
		if (!_R(s)) throw s;
		let o = await DR(e, r, t);
		if (o === void 0) throw s;
		return o;
	}
}
async function DR(e, r, t) {
	return await zR(e, r) ? t(r) : void 0;
}
function _R(e) {
	return e instanceof i && e.status === 400 && e.message.includes("allowance is not enough");
}
async function zR(e, r) {
	let t = r.tokenId, o = nr(e, t, (await ir(e, t)).negRisk), n = BigInt(r.makerAmount);
	return await op(e, {
		assetId: t,
		spenderAddress: o,
		side: r.side
	}) >= n ? false : (await (r.side === h$1.BUY ? await Ja(e, {
		amount: "max",
		spenderAddress: o,
		tokenAddress: e.environment.contracts.collateralToken
	}) : await Xa(e, {
		operatorAddress: o,
		tokenAddress: Ge(t) ? e.environment.contracts.positionManager : e.environment.contracts.conditionalTokens
	})).wait(), await Li(e, {
		assetType: Eo(r.side, t),
		tokenId: r.side === h$1.SELL ? t : void 0
	}), true);
}
var WR = array(string().trim()).transform((e) => e.filter((r) => r !== "")).pipe(array(string().regex(/^[0-9]+$/).transform((e) => e.replace(/^0+/, "") || "0").refine((e) => e.length <= 78, "At most 78 decimal digits after leading zeros are stripped"))).transform((e) => [...new Set(e)]).refine((e) => e.length > 0 && e.length <= 50, "Provide between 1 and 50 distinct asset IDs");
var HR = array(string().trim()).transform((e) => e.filter((r) => r !== "")).pipe(array(string().regex(/^0x(?:[0-9a-fA-F]{62}|[0-9a-fA-F]{64})$/).transform((e) => e.toLowerCase()))).transform((e) => [...new Set(e)]).refine((e) => e.length > 0 && e.length <= 10, "Provide between 1 and 10 distinct condition IDs");
var NR = union([object({
	assetIds: WR,
	conditionIds: never().optional()
}), object({
	assetIds: never().optional(),
	conditionIds: HR
})]);
async function aL(e, r, t = {}) {
	let s = R$2(t), { assetIds: o, conditionIds: n } = m(r, NR);
	return e.data.get("/v2/tokens", {
		schema: on$2,
		...s,
		params: z({
			tokenId: o,
			condition: n
		})
	});
}
var So = 100;
var To = 200;
var dp = {
	maxOffset: To,
	maxPageSize: So
};
var ZR = object({
	ascending: boolean().optional(),
	cursor: Xt.optional(),
	pageSize: w$1.max(So).default(20),
	getPositions: boolean().optional(),
	holdersOnly: boolean().optional(),
	order: string().optional(),
	parentEntityId: union([Nt$1, A$5]),
	parentEntityType: Gt$2
});
var QR = object({
	getPositions: boolean().optional(),
	id: bt
});
var JR = object({
	address: string(),
	ascending: boolean().optional(),
	cursor: Xt.optional(),
	order: string().optional(),
	pageSize: w$1.max(So).default(20)
});
var XR = _enum(["id", "createdAt"]);
function eg(e) {
	if (e.holdersOnly === true || e.getPositions === true) return;
	if (e.order === void 0) return {
		ascending: false,
		order: "createdAt",
		parentEntityId: e.parentEntityId,
		parentEntityType: e.parentEntityType
	};
	let r = XR.safeParse(e.order);
	if (r.success) return {
		ascending: e.ascending ?? true,
		order: r.data,
		parentEntityId: e.parentEntityId,
		parentEntityType: e.parentEntityType
	};
}
function gL(e, r, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, ...i } = m(r, ZR), c = eg(i);
	return q$2((y) => {
		if (y === void 0) return c === void 0 ? ap(e, i, {
			offset: 0,
			pageSize: n
		}, s) : pp(e, c, n, void 0, s);
		let P = pt(y);
		if (P === void 0) throw new m$1("Invalid pagination cursor");
		let E = dt(P, c);
		return E === void 0 || c === void 0 ? ap(e, i, fs(P, dp), s) : pp(e, c, n, E, s);
	}, o);
}
function ap(e, r, t, s = {}) {
	let o = R$2(s);
	return e.gamma.get("/comments", {
		schema: En$1,
		...o,
		params: C({
			ascending: r.ascending,
			getPositions: r.getPositions,
			holdersOnly: r.holdersOnly,
			limit: t.pageSize,
			offset: t.offset,
			order: r.order,
			parentEntityId: r.parentEntityId,
			parentEntityType: r.parentEntityType
		}, I$2())
	}).then((n) => {
		let c = n.filter((y) => y.parentCommentID == null).length >= t.pageSize;
		return {
			items: n,
			hasMore: c,
			limitReached: c && t.offset + t.pageSize > To,
			nextCursor: c ? te$1({
				offset: t.offset + t.pageSize,
				pageSize: t.pageSize
			}) : void 0
		};
	});
}
function pp(e, r, t, s, o = {}) {
	let n = R$2(o);
	return e.gamma.get("/comments/keyset", {
		schema: kn$1,
		...n,
		params: C({
			afterCursor: s,
			ascending: r.ascending,
			limit: t,
			order: r.order,
			parentEntityId: r.parentEntityId,
			parentEntityType: r.parentEntityType
		}, I$2())
	}).then((i) => ({
		items: i.items,
		hasMore: i.nextCursor !== void 0,
		nextCursor: i.nextCursor === void 0 ? void 0 : ct(i.nextCursor, r)
	}));
}
async function hL(e, r, t = {}) {
	let s = R$2(t), o = m(r, QR);
	return e.gamma.get(`comments/${o.id}`, {
		schema: En$1,
		...s,
		params: C({ getPositions: o.getPositions }, I$2())
	});
}
function TL(e, r, t = {}) {
	let s = R$2(t), { address: o, cursor: n, pageSize: i, ...c } = m(r, JR);
	return q$2((y) => {
		let P = ye(y, i, dp);
		return e.gamma.get(`comments/user_address/${o}`, {
			schema: En$1,
			...s,
			params: C({
				ascending: c.ascending,
				limit: P.pageSize,
				offset: P.offset,
				order: c.order
			}, I$2())
		}).then((E) => {
			let b = E.length >= P.pageSize;
			return {
				items: E,
				hasMore: b,
				limitReached: b && P.offset + P.pageSize > To,
				nextCursor: b ? te$1({
					offset: P.offset + P.pageSize,
					pageSize: P.pageSize
				}) : void 0
			};
		});
	}, n);
}
var sg = object({
	marketId: union([string(), array(string())]).optional(),
	eventId: union([string(), array(string())]).optional(),
	questionId: union([string(), array(string())]).optional(),
	state: union([_enum(z$1), array(_enum(z$1))]).optional(),
	showInFrontend: boolean().optional(),
	txHash: string().optional(),
	order: string().optional(),
	ascending: boolean().optional(),
	cursor: Xt.optional(),
	pageSize: w$1.max(100).default(20)
});
function LL(e, r = {}, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, ...i } = m(r, sg);
	return q$2((c) => {
		let y = ye(c, n);
		return e.gamma.get("/market-clarifications", {
			schema: Le$1,
			...s,
			params: C({
				...i,
				limit: y.pageSize,
				offset: y.offset
			}, I$2())
		}).then((P) => {
			let E = P.length >= y.pageSize;
			return {
				items: P,
				hasMore: E,
				nextCursor: E ? te$1({
					offset: y.offset + y.pageSize,
					pageSize: y.pageSize
				}) : void 0
			};
		});
	}, o);
}
var ng = object({ address: string() });
async function WL(e, r, t = {}) {
	let s = R$2(t), o = m(r, ng);
	return e.gamma.get("/public-profile", {
		schema: De$1,
		...s,
		params: C(o, I$2())
	}).catch((n) => {
		if (n instanceof i && n.status === 404) return null;
		throw n;
	});
}
var cg = object({
	ascending: boolean().optional(),
	closed: boolean().optional(),
	cursor: Xt.optional(),
	excludeEvents: boolean().optional(),
	locale: string().optional(),
	order: string().optional(),
	pageSize: w$1.max(50).default(20),
	recurrence: _enum([
		"daily",
		"weekly",
		"monthly"
	]).optional(),
	slug: array(string()).optional()
});
var dg = object({
	id: string(),
	locale: string().optional()
});
function XL(e, r = {}, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, ...i } = m(r, cg);
	return q$2((c) => {
		let y = ye(c, n);
		return e.gamma.get("/series", {
			schema: We$1,
			...s,
			params: C({
				...i,
				limit: y.pageSize,
				offset: y.offset
			}, I$2())
		}).then((P) => {
			let E = P.length >= y.pageSize;
			return {
				items: P,
				hasMore: E,
				nextCursor: E ? te$1({
					offset: y.offset + y.pageSize,
					pageSize: y.pageSize
				}) : void 0
			};
		});
	}, o);
}
async function rF(e, r, t = {}) {
	let s = R$2(t), o = m(r, dg);
	return e.gamma.get(`series/${o.id}`, {
		schema: U$2,
		...s,
		params: C({ locale: o.locale }, I$2())
	});
}
async function aF(e, r = {}) {
	let t = R$2(r);
	return e.gamma.get("/sports", {
		...t,
		schema: Sn
	});
}
async function cF(e, r = {}) {
	let t = R$2(r);
	return e.gamma.get("/sports/market-types", {
		...t,
		schema: In
	});
}
var yg = object({
	ascending: boolean().optional(),
	cursor: Xt.optional(),
	includeTemplate: boolean().optional(),
	isCarousel: boolean().optional(),
	locale: string().optional(),
	order: string().optional(),
	pageSize: w$1.max(100).default(20)
});
var Pg = union([object({
	id: string(),
	includeTemplate: boolean().optional(),
	locale: string().optional()
}), object({
	slug: string(),
	locale: string().optional()
})]);
var Rg = object({
	id: string(),
	omitEmpty: boolean().optional(),
	status: _enum([
		"active",
		"closed",
		"all"
	]).optional()
});
var gg = object({ slug: string() });
var Eg = object({
	id: string(),
	locale: string().optional(),
	omitEmpty: boolean().optional(),
	status: _enum([
		"active",
		"closed",
		"all"
	]).optional()
});
var hg = object({
	locale: string().optional(),
	slug: string(),
	omitEmpty: boolean().optional(),
	status: _enum([
		"active",
		"closed",
		"all"
	]).optional()
});
function hF(e, r = {}, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, ...i } = m(r, yg);
	return q$2((c) => {
		let y = ye(c, n);
		return e.gamma.get("/tags", {
			schema: Qe,
			...s,
			params: C({
				...i,
				limit: y.pageSize,
				offset: y.offset
			}, I$2())
		}).then((P) => {
			let E = P.length >= y.pageSize;
			return {
				items: P,
				hasMore: E,
				nextCursor: E ? te$1({
					offset: y.offset + y.pageSize,
					pageSize: y.pageSize
				}) : void 0
			};
		});
	}, o);
}
async function TF(e, r, t = {}) {
	let s = R$2(t), o = m(r, Pg);
	return "id" in o ? e.gamma.get(`tags/${o.id}`, {
		schema: u$1,
		...s,
		params: C({
			includeTemplate: o.includeTemplate,
			locale: o.locale
		}, I$2())
	}) : e.gamma.get(`tags/slug/${o.slug}`, {
		schema: u$1,
		...s,
		params: C({ locale: o.locale }, I$2())
	});
}
async function CF(e, r, t = {}) {
	let s = R$2(t);
	if ("id" in r) {
		let n = m(r, Rg);
		return e.gamma.get(`tags/${n.id}/related-tags`, {
			schema: Xe$1,
			...s,
			params: C({
				omitEmpty: n.omitEmpty,
				status: n.status
			}, I$2())
		});
	}
	let o = m(r, gg);
	return e.gamma.get(`tags/slug/${o.slug}/related-tags`, {
		...s,
		schema: Xe$1
	});
}
async function IF(e, r, t = {}) {
	let s = R$2(t);
	if ("id" in r) {
		let n = m(r, Eg);
		return e.gamma.get(`tags/${n.id}/related-tags/tags`, {
			schema: Je,
			...s,
			params: C({
				locale: n.locale,
				omitEmpty: n.omitEmpty,
				status: n.status
			}, I$2())
		});
	}
	let o = m(r, hg);
	return e.gamma.get(`tags/slug/${o.slug}/related-tags/tags`, {
		schema: Je,
		...s,
		params: C({
			locale: o.locale,
			omitEmpty: o.omitEmpty,
			status: o.status
		}, I$2())
	});
}
var xg = object({
	abbreviation: array(string()).optional(),
	ascending: boolean().optional(),
	cursor: Xt.optional(),
	league: array(string()).optional(),
	name: array(string()).optional(),
	order: string().optional(),
	pageSize: w$1.max(100).default(20),
	providerId: array(number().int()).optional()
});
function UF(e, r = {}, t = {}) {
	let s = R$2(t), { cursor: o, pageSize: n, ...i } = m(r, xg);
	return q$2((c) => {
		let y = ye(c, n);
		return e.gamma.get("/teams", {
			schema: bn,
			...s,
			params: C({
				...i,
				limit: y.pageSize,
				offset: y.offset
			}, I$2({ providerId: "provider_id" }))
		}).then((P) => {
			let E = P.length >= y.pageSize;
			return {
				items: P,
				hasMore: E,
				nextCursor: E ? te$1({
					offset: y.offset + y.pageSize,
					pageSize: y.pageSize
				}) : void 0
			};
		});
	}, o);
}
var Ft = string().regex(/^\d+(?:\.\d{1,28})?$/, "Expected a non-negative fixed-point fee rate with at most 28 fractional digits.");
var Rp = object({
	builderAddress: _t$1,
	feeRate: Ft
});
function xo(e, r) {
	let [t, s = ""] = e.split("."), [o, n = ""] = r.split("."), i = Math.max(s.length, n.length);
	return BigInt(`${t}${s.padEnd(i, "0")}`) < BigInt(`${o}${n.padEnd(i, "0")}`) ? e : r;
}
function Sp(e) {
	let r = getSignPayload(Nr(e));
	return R$4(toHex$1(sign$1({
		payload: r,
		privateKey: e.privateKey
	})));
}
function Nr(e) {
	let r = {
		chainId: e.chainId,
		name: "Polymarket",
		version: "1"
	};
	return {
		domain: r,
		message: {
			data: keccak256$1(encode$3(Tp(e.op)), { as: "Hex" }),
			salt: BigInt(e.salt),
			ts: BigInt(e.timestamp)
		},
		primaryType: "Op",
		types: {
			EIP712Domain: extractEip712DomainTypes(r),
			Op: [
				{
					name: "data",
					type: "bytes32"
				},
				{
					name: "salt",
					type: "uint64"
				},
				{
					name: "ts",
					type: "uint64"
				}
			]
		}
	};
}
function Tp(e) {
	return Array.isArray(e) ? e.filter((r) => r !== void 0).map(Tp) : e;
}
function dr() {
	let [e] = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1));
	return r(e !== void 0, "Expected crypto.getRandomValues to return a salt."), e;
}
var Og = object({ address: _t$1 });
async function rB(e, r, t = {}) {
	let s = R$2(t), o = m(r, Og);
	return e.perps.get("/v1/info/builder", {
		schema: mr$2,
		...s,
		params: C(o, I$2())
	});
}
var kg = strictObject({
	builder: _t$1,
	maxFeeRate: Ft,
	approvalVersion: number().int().positive().max(Number.MAX_SAFE_INTEGER)
});
var bo = strictObject({
	builderAddress: _t$1.optional(),
	maxFeeRate: Ft
});
async function xp(e, r, t) {
	let s$1 = m(t, bo);
	if (s$1.builderAddress === void 0) throw new m$1("A builder address is required when the session has no builder attribution.");
	let o = wg(await r.fetchBuilderApprovals({ builder: s$1.builderAddress }), s$1.builderAddress), i = {
		...m({
			builder: s$1.builderAddress,
			maxFeeRate: s$1.maxFeeRate,
			approvalVersion: o
		}, kg),
		chainId: e.environment.chainId,
		salt: dr(),
		timestamp: Date.now()
	}, c;
	try {
		c = await e.signer.signTypedData(Lg(i));
	} catch (y) {
		throw Z$1.fromError(y, "Could not sign builder consent");
	}
	return e.perps.post("/v1/account/builder-approvals", {
		schema: Ye,
		json: Fg(i, c)
	});
}
function wg(e, r) {
	return (e.find((s) => s.builder.toLowerCase() === r.toLowerCase())?.approvalVersion ?? 0) + 1;
}
function Lg(e) {
	return Nr({
		chainId: e.chainId,
		op: ["approveBuilder", [
			e.builder,
			e.maxFeeRate,
			e.approvalVersion
		]],
		salt: e.salt,
		timestamp: e.timestamp
	});
}
function Fg(e, r) {
	return {
		op: {
			type: "approveBuilder",
			args: {
				builder: e.builder,
				max_fee_rate: e.maxFeeRate,
				approval_version: e.approvalVersion
			}
		},
		salt: e.salt,
		sig: r,
		ts: e.timestamp
	};
}
var Cp = {
	activeInstrumentIds: array(number().int().min(0).max(4294967295)).max(20).optional(),
	historyFills: array(strictObject({
		instrumentId: number().int().min(0).max(4294967295),
		tradeId: string().regex(/^[0-9]{1,20}$/).refine((e) => /^[0-9]{1,20}$/.test(e) && BigInt(e) <= 18446744073709551615n),
		timestamp: number().int().min(0).max(18446744073709)
	})).max(4).optional()
};
function bp(e) {
	let r = e.activeInstrumentIds ?? [], t = e.historyFills ?? [];
	return r.length + t.length > 0 && new Set(r).size === r.length && t.every((s) => /^[0-9]{1,20}$/.test(s.tradeId)) && new Set(t.map((s) => `${s.instrumentId}:${BigInt(s.tradeId)}`)).size === t.length;
}
var Dg = strictObject(Cp).refine(bp, "Select at least one item without duplicate instruments or fills");
var _g = strictObject({
	address: _t$1,
	...Cp
}).refine(bp, "Select at least one item without duplicate instruments or fills");
async function uB(e, r, t = {}) {
	let s = R$2(t), o = m(r, _g);
	return qp(e.perps, o, s);
}
async function Ip(e, r) {
	let t = m(r, Dg), s = await e.get("/v1/account/credentials", { schema: rr$1 });
	return qp(e, {
		...t,
		address: s.address
	});
}
async function qp(e, r, t = {}) {
	let s = R$2(t);
	return e.postRead("/v1/info/position-snapshots", {
		schema: Tr$1,
		...s,
		json: {
			address: r.address,
			...r.activeInstrumentIds === void 0 ? {} : { active_instrument_ids: r.activeInstrumentIds },
			...r.historyFills === void 0 ? {} : { history_fills: r.historyFills.map((o) => ({
				instrument_id: o.instrumentId,
				trade_id: o.tradeId,
				timestamp: o.timestamp
			})) }
		}
	});
}
function Io(e, r) {
	let t = vp(e.get("Poly-RateLimit-Remaining"), /^-?\d+$/), s = vp(e.get("Poly-RateLimit-Reset"), /^\d+$/), o = zg(e.get("Poly-RateLimit-Tier")), n = e.get("Poly-RateLimit-Warning")?.trim().toLowerCase() === "true";
	if (!(t === void 0 && s === void 0 && o === void 0 && !n)) return {
		...r === void 0 ? {} : { bucket: r },
		remaining: t,
		reset: s,
		tier: o,
		warning: n
	};
}
function vp(e, r) {
	let t = e?.trim();
	if (t === void 0 || !r.test(t)) return;
	let s = Number(t);
	return Number.isSafeInteger(s) ? s : void 0;
}
function zg(e) {
	if (!(e === null || e.trim() === "")) return e;
}
function Ap(e, r, t) {
	try {
		let s = r.safeParse(t);
		if (s.success) return s.data;
		throw f.fromZodError(s.error, { endpoint: e });
	} catch (s) {
		throw s instanceof f ? s : new f(`Could not validate response from ${e}`, { cause: s });
	}
}
var Hg = object({
	responseType: _enum([
		"json",
		"blob",
		"arrayBuffer",
		"text",
		"empty",
		"raw"
	]).optional(),
	schema: unknown().optional()
}).refine(({ responseType: e, schema: r }) => r === void 0 || e === void 0 || e === "json", {
	path: ["schema"],
	message: "Schemas are supported only with JSON responses"
});
var kp = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
var vo = `(?<month>${kp.join("|")})`;
var Ao = "(?<hour>\\d{2}):(?<minute>\\d{2}):(?<second>\\d{2})";
var Ng = [
	new RegExp(`^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (?<day>\\d{2}) ${vo} (?<year>\\d{4}) ${Ao} GMT$`),
	new RegExp(`^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (?<day>\\d{2})-${vo}-(?<year>\\d{2}) ${Ao} GMT$`),
	new RegExp(`^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) ${vo} (?<day> \\d|\\d{2}) ${Ao} (?<year>\\d{4})$`)
];
var Gg = 157788e7;
function Kg(e, r) {
	let t;
	for (let O of Ng) if (t = O.exec(e)?.groups, t !== void 0) break;
	if (t === void 0) return;
	let s = kp.indexOf(t.month ?? "");
	if (s < 0) return;
	let o = Number(t.day), n = Number(t.hour), i = Number(t.minute), c = Number(t.second);
	if (n > 23 || i > 59 || c > 59) return;
	let y = t.year ?? "", P = Number(y);
	y.length === 2 && (P += Math.floor(new Date(r).getUTCFullYear() / 100) * 100, Date.UTC(P, s, o, n, i, c) - r > Gg && (P -= 100));
	let E = Date.UTC(P, s, o, n, i, c), b = new Date(E);
	if (!(b.getUTCFullYear() !== P || b.getUTCMonth() !== s || b.getUTCDate() !== o)) return E;
}
var Ut = class {
	#r;
	#e;
	#o;
	#i;
	constructor(r) {
		let { root: t, headers: s, resolveHeaders: o, onRateLimitUpdate: n, fetch: i, retryMutations: c } = r;
		t !== void 0 && (this.#r = ky$1.create({
			prefixUrl: t,
			timeout: wr,
			throwHttpErrors: false,
			...i === void 0 ? {} : { fetch: i },
			...c === false && { retry: { methods: ["get"] } }
		})), this.#e = s, this.#o = o, this.#i = n;
	}
	get(r, t = {}) {
		return this.#t("GET", r, t, true);
	}
	getWorkflow(r, t) {
		return this.#t("GET", r, t);
	}
	postRead(r, t) {
		return this.#t("POST", r, t, true);
	}
	post(r, t = {}) {
		return this.#t("POST", r, t);
	}
	patch(r, t = {}) {
		return this.#t("PATCH", r, t);
	}
	del(r, t = {}) {
		return this.#t("DELETE", r, t);
	}
	#s(r) {
		return r.startsWith("/") ? r.slice(1) : r;
	}
	async #t(r, t, s, o = false) {
		let n = s.signal;
		try {
			se(n), m({
				responseType: s.responseType,
				schema: s.schema
			}, Hg);
			let i$1 = o ? R$2(s).retries : void 0, c = await this.#d(r, t, s, i$1);
			se(n);
			let y = Io(c.headers, s.rateLimitBucket);
			if (y !== void 0 && this.#f(y), s.responseType === "raw") return c;
			if (!c.ok) {
				let P = this.#n(c);
				if (c.status === 429) throw new h(`Request to ${c.url} was rate limited`, {
					rateLimit: y,
					retryAfter: P
				});
				let { code: E, message: b, heartbeatId: O, retryAfter: fe } = await oe(this.#p(c, t), n);
				throw O !== void 0 ? new I$3(O) : new i(b, {
					code: E,
					retryAfter: P ?? fe,
					status: c.status
				});
			}
			return await this.#a(c, s);
		} catch (i$1) {
			throw se(n), i$1 instanceof g || i$1 instanceof h || i$1 instanceof i || i$1 instanceof f || i$1 instanceof m$1 || i$1 instanceof E ? i$1 : E.fromError(i$1);
		}
	}
	async #a(r, t) {
		let s = t.responseType ?? "json";
		se(t.signal);
		let o;
		try {
			switch (s) {
				case "blob":
					o = await oe(r.blob(), t.signal);
					break;
				case "arrayBuffer":
					o = await oe(r.arrayBuffer(), t.signal);
					break;
				case "text":
					o = await oe(r.text(), t.signal);
					break;
				case "empty":
					await oe(r.arrayBuffer(), t.signal), o = void 0;
					break;
				case "json": o = await oe(r.json(), t.signal);
			}
		} catch (n) {
			if (se(t.signal), n instanceof g) throw n;
			throw new f(s === "json" ? `Received non-JSON response from ${r.url}` : `Received unreadable ${s === "blob" || s === "arrayBuffer" ? "binary" : s} response from ${r.url}`);
		}
		if (se(t.signal), s === "json" && t.schema !== void 0) {
			let n = Ap(r.url, t.schema, o);
			return se(t.signal), n;
		}
		return o;
	}
	async #d(r, t, s, o) {
		se(s.signal);
		let n = this.#r;
		if (n === void 0) throw new m$1("This service client has no configured endpoint");
		let i = this.#u(r, t, s), c = await oe(Promise.resolve(this.#o?.(i)), s.signal);
		se(s.signal);
		let y = this.#m(this.#e, i.headers, c);
		return i.body !== void 0 && !y.has("content-type") && y.set("content-type", "application/json"), oe(n(this.#s(t), {
			body: i.body,
			headers: y,
			method: r,
			searchParams: i.params,
			signal: s.signal,
			...s.timeout !== void 0 && { timeout: s.timeout },
			..."retry" in s && s.retry === false && { retry: 0 },
			...o !== void 0 && {
				retry: {
					limit: o,
					methods: [r.toLowerCase()]
				},
				hooks: { afterResponse: [(P, E, b, { retryCount: O }) => {
					if (s.responseType === "raw" || b.status !== 429 || O >= o) return;
					let fe = this.#n(b) ?? 1;
					if (fe > 5) return;
					let Or = Io(b.headers, s.rateLimitBucket);
					return Or !== void 0 && this.#f(Or), ky$1.retry({ delay: fe * 1e3 });
				}] }
			}
		}), s.signal);
	}
	#u(r, t, s) {
		return {
			signal: s.signal,
			body: "json" in s ? this.#l(s.json) : void 0,
			headers: s.headers,
			json: "json" in s ? s.json : void 0,
			method: r,
			params: "params" in s ? s.params : void 0,
			path: t
		};
	}
	#l(r) {
		if (r !== void 0) return JSON.stringify(r);
	}
	#m(...r) {
		let t = new Headers();
		for (let s of r) if (s !== void 0) for (let [o, n] of new Headers(s).entries()) t.set(o, n);
		return t;
	}
	#f(r) {
		try {
			Promise.resolve(this.#i?.(r)).catch(() => {});
		} catch {}
	}
	#n(r) {
		let t = r.headers.get("retry-after");
		if (t === null) return;
		if (/^\d+$/.test(t)) return Number(t);
		let s = Date.now(), o = Kg(t, s);
		if (o !== void 0) return Math.max(0, Math.ceil((o - s) / 1e3));
	}
	async #p(r, t) {
		let s = r.headers.get("content-type")?.toLowerCase();
		if (s?.includes("application/json")) {
			let n = await r.clone().json().catch(() => {});
			if (r.status === 400 && this.#s(t) === "v1/heartbeats") {
				let c = Yr$1.safeParse(n);
				if (c.success) return {
					message: c.data.error_msg,
					heartbeatId: c.data.heartbeat_id
				};
			}
			let i = se$2.safeParse(n);
			if (i.success) {
				let { message: c, code: y, retryAfter: P } = i.data, E = y === void 0 && r.status !== 400 && /^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$/.test(c) ? c : void 0;
				return {
					message: `${c} (${r.url})`,
					code: y ?? E,
					retryAfter: P
				};
			}
		}
		if (s?.includes("text/plain")) {
			let n = await r.clone().text().then((i) => i.trim(), () => "");
			if (n) return { message: `${n} (${r.url})` };
		}
		return r.headers.get("server")?.toLowerCase()?.includes("cloudflare") ? { message: `Request to ${r.url} was blocked by Cloudflare with status ${r.status}` } : s?.includes("text/html") || s?.includes("application/xhtml+xml") ? { message: `Request to ${r.url} failed with status ${r.status} and an unexpected HTML response body` } : { message: `Request to ${r.url} failed with status ${r.status} and unreadable response body` };
	}
};
var Jg = object({ builder: _t$1.optional() }).default({});
async function Lp(e, r) {
	let t = m(r, Jg);
	return (await e.get("/v1/account/builder-approvals", {
		schema: cr,
		params: C(t, I$2())
	})).data;
}
var Xg = 7776e6;
var Oo = number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
var Fp = object({
	start: Oo.optional(),
	end: Oo.optional(),
	asOfSequence: Oo.optional()
}).refine(({ start: e, end: r }) => e === void 0 || r === void 0 || e <= r, {
	message: "end must not precede start",
	path: ["end"]
}).refine(({ start: e, end: r }) => e === void 0 || r === void 0 || r - e <= Xg, {
	message: "The reporting window must not exceed 90 days",
	path: ["end"]
}).default({});
function Mp(e, r) {
	let t = m(r, Fp);
	return q$2((s) => e.get("/v1/account/builder-earnings", {
		schema: lr,
		params: s === void 0 ? C(t, {
			start: "start_timestamp",
			end: "end_timestamp",
			asOfSequence: "as_of_sequence"
		}) : new URLSearchParams({ cursor: s })
	}).then((o) => {
		if (!o.more) return {
			items: o.data,
			hasMore: false
		};
		if (o.cursor === void 0 || o.cursor === s) throw new f("Builder earnings pagination did not return a new cursor");
		return {
			items: o.data,
			hasMore: true,
			nextCursor: ut$1(o.cursor)
		};
	}));
}
async function Dp(e, r) {
	let t = m(r, Fp);
	return e.get("/v1/account/builder-earnings-summary", {
		schema: ur$1,
		params: C(t, {
			start: "start_timestamp",
			end: "end_timestamp",
			asOfSequence: "as_of_sequence"
		})
	});
}
var wo = Ce$3.transform((e, r) => {
	let t = /^(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(e);
	if (!t) return r.addIssue({
		code: "custom",
		message: "Expected a nonnegative decimal"
	}), NEVER;
	let s = t[1] ?? "0", o = t[2] ?? "", n = Number(t[3] ?? "0");
	if (!Number.isSafeInteger(n) || Math.abs(n) > 100) return r.addIssue({
		code: "custom",
		message: "Decimal exceeds supported precision"
	}), NEVER;
	let i = s + o, c = s.length + n, [P = "0", E = ""] = (c <= 0 ? `0.${"0".repeat(-c)}${i}` : c >= i.length ? i.padEnd(c, "0") : `${i.slice(0, c)}.${i.slice(c)}`).split("."), b = E.replace(/0+$/, "");
	return b.length > 28 || BigInt(P + b) > 79228162514264337593543950335n ? (r.addIssue({
		code: "custom",
		message: "Decimal exceeds supported precision"
	}), NEVER) : b ? `${P}.${b}` : P;
});
function _p(e) {
	let [r = "0", t = ""] = e.split(".");
	return BigInt(`${r}${t.padEnd(28, "0")}`);
}
var pE = object({
	instrumentId: number().int().min(0).max(4294967295),
	side: Zt$3,
	quantity: wo.refine((e) => _p(e) > 0n, "quantity must be positive"),
	limitPrice: wo.optional(),
	maxDistance: wo.optional(),
	maxDistanceBps: number().int().min(1).max(1e3).optional(),
	postOnly: boolean().default(true),
	reduceOnly: boolean().default(false),
	clientOrderId: z$2.optional(),
	expiresAt: number().int().positive().max(Number.MAX_SAFE_INTEGER).optional()
}).superRefine((e, r) => {
	_p(e.maxDistance ?? "0") !== 0n && e.maxDistanceBps !== void 0 && r.addIssue({
		code: "custom",
		path: ["maxDistanceBps"],
		message: "Use maxDistance or maxDistanceBps, not both"
	});
});
async function zp(e, r, t) {
	let s = m(t, pE), o = {
		iid: s.instrumentId,
		buy: s.side === h$1.BUY,
		qty: s.quantity,
		lim: s.limitPrice,
		max_dist: s.maxDistance,
		max_dist_bps: s.maxDistanceBps,
		po: s.postOnly,
		ro: s.reduceOnly,
		c: s.clientOrderId
	}, n = ["createChase", [
		o.iid,
		o.buy,
		o.qty,
		o.lim,
		o.max_dist,
		o.max_dist_bps,
		o.po,
		o.ro,
		o.c
	]], i$1 = await e.post("/v1/trade/chases", {
		schema: xr$1,
		retry: false,
		json: {
			...r(n, s.expiresAt),
			op: {
				type: "createChase",
				args: o
			}
		}
	});
	if ("status" in i$1) throw new i(i$1.error, { status: 200 });
	return i$1;
}
async function jp(e) {
	return await e.get("/v1/account/chases", { schema: Pr });
}
var uE = object({
	chaseId: D$1,
	expiresAt: number().int().positive().max(Number.MAX_SAFE_INTEGER).optional()
});
async function Wp(e, r, t) {
	let s = m(t, uE), o = ["cancelChase", [s.chaseId]], n = await e.del("/v1/trade/chases", {
		schema: cn$1,
		retry: false,
		json: {
			...r(o, s.expiresAt),
			op: {
				type: "cancelChase",
				args: { chid: s.chaseId }
			}
		}
	});
	if (n.status === "err") throw new i(n.error, { status: 200 });
}
var Nt = object({
	instrumentId: s$2,
	side: Zt$3,
	quantity: Ce$3,
	reduceOnly: boolean().default(false),
	clientOrderId: z$2.optional(),
	gtdExpiry: never().optional()
});
var hE = Nt.extend({
	price: Ce$3,
	timeInForce: literal(oe$1.GTC),
	postOnly: boolean().default(false)
});
var SE = Nt.extend({
	price: Ce$3,
	timeInForce: literal(oe$1.GTD),
	postOnly: boolean().default(false),
	gtdExpiry: number().int().positive().max(18446744073709).refine((e) => e > Date.now(), "Order expiration must be strictly in the future.")
});
var TE = Nt.extend({
	price: Ce$3.optional(),
	timeInForce: literal(oe$1.IOC),
	postOnly: never().optional()
});
var xE = Nt.extend({
	price: Ce$3.optional(),
	timeInForce: literal(oe$1.FOK),
	postOnly: never().optional()
});
var Do = discriminatedUnion("timeInForce", [
	hE,
	SE,
	TE,
	xE
]);
var Lo = object({
	triggerPrice: Ce$3,
	trailingBps: never().optional(),
	activationPrice: never().optional(),
	gtdExpiry: never().optional(),
	limitPrice: Ce$3.optional()
});
var Jp = Ce$3.refine((e) => /^\d+(?:\.\d{1,28})?$/.test(e) && BigInt(e.replace(".", "")) > 0n && BigInt(e.replace(".", "")) <= 79228162514264337593543950335n, "Expected a positive, exactly representable decimal quantity (96-bit coefficient, at most 28 decimal places). Use a fixed-point string without exponent notation.").optional();
var Fo = object({
	triggerPrice: Ce$3,
	trailingBps: never().optional(),
	activationPrice: never().optional(),
	gtdExpiry: never().optional(),
	quantity: Jp
});
var Xp = object({
	trailingBps: number().int().min(10).max(2e3),
	activationPrice: Ce$3.refine((e) => /^\d+(?:\.\d{1,28})?$/.test(e) && BigInt(e.replace(".", "")) > 0n && BigInt(e.replace(".", "")) <= 79228162514264337593543950335n, "Expected a positive, exactly representable fixed-point activation price.").optional(),
	triggerPrice: never().optional(),
	limitPrice: never().optional(),
	gtdExpiry: never().optional()
});
var Gp = union([Lo, Xp]);
var Kp = union([Fo, Xp.extend({ quantity: Jp })]);
var CE = union([object({
	takeProfit: Lo,
	stopLoss: Gp.optional()
}), object({
	takeProfit: Lo.optional(),
	stopLoss: Gp
})]);
var bE = object({
	orders: array(Do).min(1),
	expiresAt: number().int().positive().optional()
});
async function ec$1(e, r) {
	let t = m(r, bE), s = e.builderAttribution;
	return await e.executeCommand({
		op: ["createOrders", t.orders.map((o) => _o(o, s))],
		expiresAt: t.expiresAt
	}, array(dn));
}
var IE = intersection(Do, intersection(CE, object({
	clientOrderId: z$2.default(Pc$1),
	expiresAt: number().int().positive().optional()
})));
var qE = intersection(Do, object({
	clientOrderId: z$2.default(Pc$1),
	expiresAt: number().int().positive().optional(),
	takeProfit: never().optional(),
	stopLoss: never().optional()
}));
var rc$1 = array(dn).min(1).refine((e) => e.every((r) => r.status === "ok"), "Expected successful Perps order acknowledgements.");
function vE(e) {
	return e.takeProfit !== void 0 || e.stopLoss !== void 0;
}
async function tc$1(e, r) {
	if (vE(r)) return await AE(e, r);
	let t = m(r, qE), s = e.builderAttribution, [, o] = await e.executeCommandWithEvent({
		op: ["createOrders", [_o(t, s)]],
		expiresAt: t.expiresAt
	}, rc$1, Rc$1(t.clientOrderId));
	return { order: o.payload };
}
async function AE(e, r) {
	let t = m(r, IE), s = e.builderAttribution, o = [_o(t, s)], n = t.side === h$1.SELL;
	t.takeProfit !== void 0 && o.push(Wt({
		buy: n,
		instrumentId: t.instrumentId,
		kind: se$3.TakeProfit,
		quantity: u$2(t.quantity),
		builderAttribution: s,
		trigger: t.takeProfit
	})), t.stopLoss !== void 0 && o.push(Wt({
		buy: n,
		instrumentId: t.instrumentId,
		kind: se$3.StopLoss,
		quantity: u$2(t.quantity),
		builderAttribution: s,
		trigger: t.stopLoss
	}));
	let [i, c] = await e.executeCommandWithEvent({
		op: [
			"createOrders",
			o,
			pe$1.Order
		],
		expiresAt: t.expiresAt
	}, rc$1, Rc$1(t.clientOrderId)), y = 1, P = {};
	return t.takeProfit !== void 0 && (P.takeProfit = jt(k$1(i[y++], "Expected Perps take-profit acknowledgement."))), t.stopLoss !== void 0 && (P.stopLoss = jt(k$1(i[y], "Expected Perps stop-loss acknowledgement."))), {
		order: c.payload,
		tpSl: P
	};
}
var OE = union([object({
	takeProfit: Fo,
	stopLoss: Kp.optional()
}), object({
	takeProfit: Fo.optional(),
	stopLoss: Kp
})]);
var kE = intersection(OE, object({
	instrumentId: s$2,
	expiresAt: number().int().positive().optional()
}));
async function sc(e, r) {
	let t = m(r, kE), s = e.builderAttribution, o = VE(await e.fetchPortfolio(), t.instrumentId), n = [];
	t.takeProfit !== void 0 && n.push(Wt({
		buy: o,
		instrumentId: t.instrumentId,
		kind: se$3.TakeProfit,
		quantity: t.takeProfit.quantity ?? "0",
		builderAttribution: s,
		trigger: t.takeProfit
	})), t.stopLoss !== void 0 && n.push(Wt({
		buy: o,
		instrumentId: t.instrumentId,
		kind: se$3.StopLoss,
		quantity: t.stopLoss.quantity ?? "0",
		builderAttribution: s,
		trigger: t.stopLoss
	}));
	let i$1 = await e.executeCommand({
		op: [
			"createOrders",
			n,
			pe$1.Position
		],
		expiresAt: t.expiresAt
	}, array(dn));
	for (let P of i$1) if (P.status === "err") throw new i(P.error, { status: 200 });
	let c = 0, y = {};
	return t.takeProfit !== void 0 && (y.takeProfit = jt(k$1(i$1[c++], "Expected Perps take-profit acknowledgement."))), t.stopLoss !== void 0 && (y.stopLoss = jt(k$1(i$1[c], "Expected Perps stop-loss acknowledgement."))), { tpSl: y };
}
var Bo = 4;
var Mo = 2e3;
var wE = 100;
var LE = 1e3;
var FE = object({
	maxAttempts: number().int().positive().default(Bo),
	maxElapsedMs: number().int().positive().default(Mo)
}).default({
	maxAttempts: Bo,
	maxElapsedMs: Mo
});
var _t = object({
	expiresAt: number().int().positive().optional(),
	retry: union([literal(false), FE]).default({
		maxAttempts: Bo,
		maxElapsedMs: Mo
	}),
	signal: custom((e) => e instanceof AbortSignal, "Expected an AbortSignal.").optional()
});
var BE = union([_t.extend({
	orderId: S$1,
	clientOrderId: _undefined().optional()
}), _t.extend({
	clientOrderId: z$2,
	orderId: _undefined().optional()
})]);
async function oc$1(e, r) {
	let t = m(r, BE), [s] = t.orderId !== void 0 ? await zt(e, {
		orderIds: [t.orderId],
		expiresAt: t.expiresAt,
		retry: t.retry,
		signal: t.signal
	}) : await zt(e, {
		clientOrderIds: [t.clientOrderId],
		expiresAt: t.expiresAt,
		retry: t.retry,
		signal: t.signal
	});
	return k$1(s, "Expected Perps cancel order result.");
}
var ME = union([_t.extend({
	orderIds: array(S$1).min(1),
	clientOrderIds: _undefined().optional()
}), _t.extend({
	clientOrderIds: array(z$2).min(1),
	orderIds: _undefined().optional()
})]);
async function zt(e, r) {
	let t = m(r, ME);
	return t.orderIds !== void 0 ? await $p(t.orderIds, t, async (s) => await e.executeCommand({
		op: ["cancelOrders", s],
		expiresAt: t.expiresAt
	}, array(ln))) : await $p(t.clientOrderIds, t, async (s) => await e.executeCommand({
		op: ["cancelOrdersCOID", s],
		expiresAt: t.expiresAt
	}, array(ln)));
}
async function $p(e, r$1, t) {
	let s = r$1.retry === false ? 1 : r$1.retry.maxAttempts, o = r$1.retry === false ? Number.POSITIVE_INFINITY : Math.min(Date.now() + r$1.retry.maxElapsedMs, r$1.expiresAt ?? Number.POSITIVE_INFINITY), n = new Array(e.length), i$1 = e.map((y, P) => ({
		identifier: y,
		resultIndex: P
	})), c$1 = 0;
	for (zE(r$1.signal); i$1.length > 0;) {
		if (c$1 > 0) {
			let E = o - Date.now(), b = DE(c$1);
			if (E <= 0 || b >= E || !await _E(b, r$1.signal) || r$1.signal?.aborted || Date.now() >= o) break;
		}
		let y;
		try {
			y = await t(i$1.map(({ identifier: b }) => b));
			let E = UE(y);
			if (E !== void 0) throw new i(E, { status: 200 });
			if (y.length !== i$1.length) throw new f("Perps cancel response did not include one result per requested order.");
		} catch (E) {
			throw c$1 === 0 ? E : new U$1("Perps cancellation retry failed.", {
				cause: E,
				results: n.map((b) => k$1(b, "Expected a previous Perps cancel result.")),
				pendingIndexes: i$1.map(({ resultIndex: b }) => b)
			});
		}
		c$1 += 1;
		let P = [];
		for (let [E, b] of y.entries()) {
			let O = k$1(i$1[E], "Expected a pending Perps cancellation.");
			n[O.resultIndex] = b, c$1 < s && b.status === "err" && b.error === Ft$1.OrderInFlight && P.push(O);
		}
		i$1 = P;
	}
	return n.map((y) => k$1(y, "Expected a final Perps cancel result."));
}
function UE(e) {
	let [r] = e;
	if (!(e.length !== 1 || r?.status !== "err" || r.orderId !== void 0 || r.clientOrderId !== void 0)) return r.error;
}
function DE(e) {
	let r = Math.min(wE * 2 ** (e - 1), LE);
	return Math.random() * r;
}
function _E(e, r) {
	if (r?.aborted) return Promise.resolve(false);
	if (e <= 0) return Promise.resolve(true);
	if (r === void 0) return new Promise((s) => v$1(() => s(true), e));
	let t = r;
	return new Promise((s) => {
		let o = v$1(() => {
			t.removeEventListener("abort", n), s(true);
		}, e);
		function n() {
			clearTimeout(o), s(false);
		}
		t.addEventListener("abort", n, { once: true });
	});
}
function zE(e) {
	if (e?.aborted) throw O$1.fromReason(e.reason);
}
var jE = object({
	instrumentId: s$2.optional(),
	expiresAt: number().int().positive().optional()
}).default({});
async function nc(e, r) {
	let t = m(r, jE), s = ["cancelAll", t.instrumentId === void 0 ? [] : [t.instrumentId]];
	await e.executeDeleteCommand({
		path: "/v1/trade/orders/all",
		op: s,
		responseSchema: un$1,
		expiresAt: t.expiresAt
	});
}
var WE = 5e3;
var HE = object({
	cancelAt: number().int().positive(),
	expiresAt: number().int().positive().optional()
}).superRefine((e, r) => {
	let t = Date.now() + WE;
	e.cancelAt < t && r.addIssue({
		code: "custom",
		message: "cancelAt must be at least 5 seconds in the future.",
		path: ["cancelAt"]
	});
});
var NE = "auto_cancel_daily_limit_reached";
async function ac(e, r, t) {
	let s = m(t, HE), o = ["autoCancel", [s.cancelAt]], n = r(o, s.expiresAt);
	await e.patch("/v1/trade/auto-cancel", {
		schema: Ar$1,
		json: {
			...n,
			op: Kr(o)
		}
	}).catch((i$1) => {
		throw i$1 instanceof i && i$1.message.startsWith(`${NE} (`) ? new P$1("Auto-cancel daily trigger limit reached.", { cause: i$1 }) : i$1;
	});
}
var GE = object({ expiresAt: number().int().positive().optional() }).default({});
async function pc$1(e, r, t) {
	let s = m(t, GE), o = ["autoCancel", [0]], n = r(o, s.expiresAt);
	await e.patch("/v1/trade/auto-cancel", {
		schema: Ar$1,
		json: {
			...n,
			op: Kr(o)
		}
	});
}
var cc = object({
	instrumentId: s$2,
	leverage: number().int().positive(),
	crossMargin: boolean()
});
async function uc(e, r) {
	let t = m(r, cc);
	return await e.executeCommand({ op: ["updateLeverage", [
		t.instrumentId,
		t.leverage,
		t.crossMargin
	]] }, Et$3);
}
var KE = object({ updates: array(cc.extend({
	instrumentId: number().int().nonnegative().max(4294967295),
	leverage: number().int().positive().max(4294967295)
})).min(1).max(100).superRefine((e, r) => {
	let t = /* @__PURE__ */ new Set();
	for (let [s, o] of e.entries()) t.has(o.instrumentId) && r.addIssue({
		code: "custom",
		message: "Expected each instrumentId to be unique",
		path: [s, "instrumentId"]
	}), t.add(o.instrumentId);
}) });
async function mc$1(e, r) {
	let t = m(r, KE), s = await e.executeCommand({ op: ["updateLeverages", t.updates.map((o) => [
		o.instrumentId,
		o.leverage,
		o.crossMargin
	])] }, array(_n$1));
	if (s.length !== t.updates.length || s.some((o, n) => o.instrumentId !== t.updates[n]?.instrumentId)) throw new f("Perps batch leverage results did not match the requested instruments.");
	return s;
}
var $E = object({
	instrumentId: s$2,
	amount: Ce$3
});
async function yc$1(e, r) {
	let t = m(r, $E), s = u$2(t.amount), o = await e.executeCommand({ op: ["updateMargin", [t.instrumentId, s]] }, cn$1);
	if (o.status === "err") throw new i(o.error, { status: 200 });
}
function Pc$1() {
	let e = globalThis.crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	return z$2.parse(Array.from(e, (r) => r.toString(16).padStart(2, "0")).join(""));
}
function Rc$1(e) {
	return (r) => r.type === "order" && r.payload.clientOrderId === e;
}
function jt(e) {
	if (e.status === "err") throw new i(e.error, { status: 200 });
	return { orderId: e.orderId };
}
function VE(e, r) {
	let t = e.positions.find((o) => o.instrumentId === r), s = t === void 0 ? 0 : YE(t.size);
	if (s === 0) throw new m$1(`No open Perps position for instrument ${r}.`);
	return s < 0;
}
function YE(e) {
	let r = e.trim(), t = r.replace(/^[+-]/, "").replace(".", "");
	return /^0*$/.test(t) ? 0 : r.startsWith("-") ? -1 : 1;
}
function _o(e, r) {
	return [
		e.instrumentId,
		e.side === h$1.BUY,
		e.price === void 0 ? void 0 : u$2(e.price),
		u$2(e.quantity),
		e.timeInForce,
		e.postOnly ?? false,
		e.reduceOnly === true ? true : void 0,
		e.clientOrderId,
		void 0,
		e.gtdExpiry,
		r === void 0 ? void 0 : [r.builderAddress, r.feeRate]
	];
}
function Wt(e) {
	return [
		e.instrumentId,
		e.buy,
		e.trigger.limitPrice === void 0 ? void 0 : u$2(e.trigger.limitPrice),
		e.quantity,
		void 0,
		false,
		true,
		void 0,
		e.trigger.trailingBps === void 0 ? [
			e.trigger.limitPrice === void 0 ? true : void 0,
			u$2(e.trigger.triggerPrice),
			e.kind
		] : [
			true,
			void 0,
			e.kind,
			e.trigger.trailingBps,
			e.trigger.activationPrice === void 0 ? void 0 : u$2(e.trigger.activationPrice)
		],
		void 0,
		e.builderAttribution == null ? void 0 : [e.builderAttribution.builderAddress, e.builderAttribution.feeRate]
	];
}
function Kr(e) {
	let [r$9, t, s] = e;
	switch (r$9) {
		case "createOrders": return JE({
			args: t.map(ZE),
			type: r$9
		}, s);
		case "cancelOrders":
		case "cancelOrdersCOID": return {
			type: r$9,
			args: t
		};
		case "autoCancel": {
			let [o] = t;
			return {
				type: r$9,
				args: { time: o }
			};
		}
		case "cancelAll": {
			let [o] = t;
			return {
				type: r$9,
				args: o === void 0 ? {} : { iid: o }
			};
		}
		case "updateLeverage": {
			let [o, n, i] = t;
			return {
				type: r$9,
				args: {
					cross: i,
					iid: o,
					lev: n
				}
			};
		}
		case "updateLeverages": return {
			type: r$9,
			args: t.map(([n, i, c]) => ({
				cross: c,
				iid: n,
				lev: i
			}))
		};
		case "updateMargin": {
			let [o, n] = t;
			return {
				type: r$9,
				args: {
					amt: n,
					iid: o
				}
			};
		}
		default: r(false, `Unsupported Perps command: ${String(r$9)}`);
	}
}
function ZE(e) {
	let r = {
		iid: e[0],
		buy: e[1],
		po: e[5],
		qty: e[3]
	};
	return e[4] !== void 0 && (r.tif = e[4]), e[6] && (r.ro = e[6]), e[2] !== void 0 && (r.p = e[2]), e[7] !== void 0 && (r.c = e[7]), e[8] !== void 0 && (r.tr = QE(e[8])), e[9] !== void 0 && (r.gtd_expiry = e[9]), e[10] !== void 0 && (r.builder = {
		address: e[10][0],
		fee_rate: e[10][1]
	}), r;
}
function QE(e) {
	let r = { tpsl: e[2] };
	return e[1] !== void 0 && (r.trp = e[1]), e[3] !== void 0 && (r.trail_bps = e[3]), e[4] !== void 0 && (r.act = e[4]), e[0] !== void 0 && (r.market = e[0]), r;
}
function JE(e, r) {
	return r !== void 0 && (e.grp = r), e;
}
var zo = Ce$3.transform((e, r) => {
	let t = /^(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(e);
	if (!t) return r.addIssue({
		code: "custom",
		message: "Expected a nonnegative decimal"
	}), NEVER;
	let s = t[1] ?? "0", o = t[2] ?? "", n = Number(t[3] ?? "0");
	if (!Number.isSafeInteger(n) || Math.abs(n) > 100) return r.addIssue({
		code: "custom",
		message: "Decimal exceeds supported precision"
	}), NEVER;
	let i = s + o, c = s.length + n, [P = "0", E = ""] = (c <= 0 ? `0.${"0".repeat(-c)}${i}` : c >= i.length ? i.padEnd(c, "0") : `${i.slice(0, c)}.${i.slice(c)}`).split("."), b = E.replace(/0+$/, "");
	return b.length > 28 || BigInt(P + b) > 79228162514264337593543950335n ? (r.addIssue({
		code: "custom",
		message: "Decimal exceeds supported precision"
	}), NEVER) : b ? `${P}.${b}` : P;
});
function jo(e) {
	let [r = "0", t = ""] = e.split(".");
	return BigInt(`${r}${t.padEnd(28, "0")}`);
}
var ih = object({
	instrumentId: number().int().min(0).max(4294967295),
	side: Zt$3,
	quantity: zo.refine((e) => jo(e) > 0n, "quantity must be positive"),
	durationMs: number().int().min(3e5).max(864e5),
	intervalMs: number().int().nonnegative().optional(),
	randomize: boolean().default(false),
	slippageBps: number().int().min(0).max(1e4).default(0),
	minPrice: zo.optional(),
	maxPrice: zo.optional(),
	reduceOnly: boolean().default(false),
	clientOrderId: z$2.optional(),
	expiresAt: number().int().positive().max(Number.MAX_SAFE_INTEGER).optional()
}).superRefine((e, r) => {
	let t = e.intervalMs;
	t !== void 0 && t !== 0 && (t < 3e4 || t > e.durationMs || e.durationMs % t !== 0) && r.addIssue({
		code: "custom",
		path: ["intervalMs"],
		message: "intervalMs must be at least 30000 and divide durationMs exactly"
	});
	let s = jo(e.minPrice ?? "0"), o = jo(e.maxPrice ?? "0");
	s !== 0n && o !== 0n && s >= o && r.addIssue({
		code: "custom",
		path: ["maxPrice"],
		message: "maxPrice must exceed minPrice when both bounds are set"
	});
});
async function gc(e, r, t) {
	let s = m(t, ih), o = {
		iid: s.instrumentId,
		buy: s.side === h$1.BUY,
		qty: s.quantity,
		dur: s.durationMs,
		ivl: s.intervalMs,
		rnd: s.randomize,
		slip_bps: s.slippageBps,
		min_px: s.minPrice,
		max_px: s.maxPrice,
		ro: s.reduceOnly,
		c: s.clientOrderId
	}, n = ["createTwap", [
		o.iid,
		o.buy,
		o.qty,
		o.dur,
		o.ivl,
		o.rnd,
		o.slip_bps,
		o.min_px,
		o.max_px,
		o.ro,
		o.c
	]], i$1 = await e.post("/v1/trade/twaps", {
		schema: Nr$1,
		retry: false,
		json: {
			...r(n, s.expiresAt),
			op: {
				type: "createTwap",
				args: o
			}
		}
	});
	if ("status" in i$1) throw new i(i$1.error, { status: 200 });
	return i$1;
}
async function Ec$1(e) {
	return await e.get("/v1/account/twaps", { schema: Fr });
}
var Ho = object({
	twapId: b$4,
	expiresAt: number().int().positive().max(Number.MAX_SAFE_INTEGER).optional()
});
async function hc(e, r, t) {
	let s = m(t, Ho), o = ["controlTwap", [s.twapId, "pause"]], n = {
		type: "controlTwap",
		args: {
			twid: s.twapId,
			act: "pause"
		}
	}, i$1 = await e.patch("/v1/trade/twaps", {
		schema: cn$1,
		retry: false,
		json: {
			...r(o, s.expiresAt),
			op: n
		}
	});
	if (i$1.status === "err") throw new i(i$1.error, { status: 200 });
}
async function Sc$1(e, r, t) {
	let s = m(t, Ho), o = ["controlTwap", [s.twapId, "resume"]], n = {
		type: "controlTwap",
		args: {
			twid: s.twapId,
			act: "resume"
		}
	}, i$1 = await e.patch("/v1/trade/twaps", {
		schema: cn$1,
		retry: false,
		json: {
			...r(o, s.expiresAt),
			op: n
		}
	});
	if (i$1.status === "err") throw new i(i$1.error, { status: 200 });
}
async function Tc$1(e, r, t) {
	let s = m(t, Ho), o = ["cancelTwap", [s.twapId]], n = {
		type: "cancelTwap",
		args: { twid: s.twapId }
	}, i$1 = await e.del("/v1/trade/twaps", {
		schema: cn$1,
		retry: false,
		json: {
			...r(o, s.expiresAt),
			op: n
		}
	});
	if (i$1.status === "err") throw new i(i$1.error, { status: 200 });
}
var lh = 1e4;
var mh = 3e4;
var fh = 5e3;
var yh = 6e5;
var Ph = 3e4;
var Rh = 25e3;
var gh = 65e3;
var xc$1 = class {
	#r = 0;
	#e;
	start(r) {
		this.stop(), this.#r = Date.now(), this.#e = T(() => {
			r("PING");
		}, lh);
	}
	handleMessage(r) {
		return r !== "PONG" ? false : (this.#r = Date.now(), true);
	}
	isStale(r) {
		return r - this.#r > mh;
	}
	stop() {
		this.#e !== void 0 && (clearInterval(this.#e), this.#e = void 0);
	}
};
var Cc$1 = class {
	#r = 0;
	#e;
	start(r) {
		this.stop(), this.#r = Date.now(), this.#e = T(() => {
			r("PING");
		}, fh);
	}
	handleMessage() {
		return this.#r = Date.now(), false;
	}
	isStale(r) {
		return r - this.#r > yh;
	}
	stop() {
		this.#e !== void 0 && (clearInterval(this.#e), this.#e = void 0);
	}
};
var bc$1 = class {
	#r = 0;
	#e;
	start(r) {
		this.#r = Date.now(), this.#e = r;
	}
	stop() {
		this.#e = void 0;
	}
	handleMessage(r) {
		return r !== "ping" ? false : (this.#r = Date.now(), this.#e?.("pong"), true);
	}
	isStale(r) {
		return r - this.#r > Ph;
	}
};
var Gt = class {
	#r = 0;
	#e;
	start(r) {
		this.stop(), this.#r = Date.now(), this.#e = T(() => {
			r(JSON.stringify({
				id: 0,
				req: "post",
				op: { type: "ping" }
			}));
		}, Rh);
	}
	handleMessage() {
		return this.#r = Date.now(), false;
	}
	isStale(r) {
		return r - this.#r > gh;
	}
	stop() {
		this.#e !== void 0 && (clearInterval(this.#e), this.#e = void 0);
	}
};
var Ic$1 = class {
	#r = 0;
	#e;
	start(r) {
		this.stop(), this.#r = Date.now(), this.#e = T(() => r("{\"op\":\"ping\"}"), 3e4);
	}
	handleMessage(r) {
		return this.#r = Date.now(), false;
	}
	isStale(r) {
		return r - this.#r >= 9e4;
	}
	stop() {
		clearInterval(this.#e), this.#e = void 0;
	}
};
var hh = 5e3;
var Sh = 250;
var Th = 3e4;
var $t = class {
	#r;
	#e = 0;
	get isScheduled() {
		return this.#r !== void 0;
	}
	schedule(r) {
		if (this.#r !== void 0 || !r.shouldReconnect()) return;
		let t = r.delayPolicy?.(this.#e) ?? Ch(this.#e, {
			baseMs: Sh,
			maxMs: Th
		});
		this.#e += 1, this.#r = v$1(() => {
			this.#r = void 0, this.#o(r);
		}, t);
	}
	stop() {
		this.#r !== void 0 && (clearTimeout(this.#r), this.#r = void 0);
	}
	resetBackoff() {
		this.#e = 0, this.stop();
	}
	async #o(r) {
		if (r.shouldReconnect()) try {
			await r.reconnect();
		} catch {
			this.schedule(r);
		}
	}
};
var Vt = class {
	#r;
	#e;
	#o;
	#i;
	#s;
	#t;
	#a;
	constructor(r = {}) {
		this.#r = r.heartbeat, this.#e = r.connectTimeoutMs, this.#o = r.closeTimeoutMs;
	}
	connect(r) {
		if (this.#s?.readyState === WebSocket.OPEN) return Promise.resolve({ reusedOpenSocket: true });
		if (this.#m(), this.#t !== void 0) return this.#t;
		let s = this.#u(r).then(() => ({ reusedOpenSocket: false })).catch((o) => {
			throw this.#t === s && (this.#t = void 0), o;
		});
		return this.#t = s, s;
	}
	send(r) {
		return this.#d(JSON.stringify(r));
	}
	#d(r) {
		return this.#s?.readyState !== WebSocket.OPEN ? false : (this.#s.send(r), true);
	}
	async close() {
		this.#i?.();
		let r = await this.#p();
		this.#n(), r !== void 0 && r.readyState !== WebSocket.CLOSED && await new Promise((t) => {
			let s = this.#o === void 0 ? void 0 : v$1(t, this.#o);
			r.addEventListener("close", () => {
				clearTimeout(s), t();
			}, { once: true }), r.readyState !== WebSocket.CLOSING && r.close();
		});
	}
	async #u(r) {
		let t = await r.prepare?.();
		return new Promise((s, o) => {
			let n = xh(r.url, r.headers), i, c = () => {
				n.removeEventListener("open", y), clearTimeout(i), this.#i = void 0, o(new E("WebSocket connection did not open.")), n.close();
			}, y = () => {
				clearTimeout(i), this.#i = void 0, n.removeEventListener("error", P), this.#l(n), this.#f(), r.onOpen(t), s(n);
			}, P = (E$2) => {
				clearTimeout(i), this.#i = void 0, n.removeEventListener("open", y), o(new E(`WebSocket connection failed: ${r.url}`, { cause: E$2 }));
			};
			n.addEventListener("open", y, { once: true }), this.#e !== void 0 && (this.#i = c, i = v$1(c, this.#e)), n.addEventListener("error", P, { once: true }), n.addEventListener("message", (E) => {
				if (this.#s !== n) return;
				let b = String(E.data);
				if (this.#r?.handleMessage(b)) return;
				let O;
				try {
					O = JSON.parse(b);
				} catch {
					return;
				}
				r.onMessage(O);
			}), n.addEventListener("close", (E) => {
				this.#s === n && (this.#m(), r.onConnectionLost({
					code: E.code || 1005,
					reason: E.reason ?? ""
				}));
			}), n.addEventListener("error", () => r.onError());
		});
	}
	#l(r) {
		this.#s = r, this.#t = void 0;
	}
	#m() {
		this.#n(), this.#s = void 0;
	}
	#f() {
		this.#n();
		let r = this.#r;
		r !== void 0 && (r.start((t) => this.#d(t)), this.#a = T(() => {
			if (!r.isStale(Date.now())) return;
			let t = this.#s;
			t?.readyState === WebSocket.OPEN && t.close();
		}, hh));
	}
	#n() {
		this.#a !== void 0 && (clearInterval(this.#a), this.#a = void 0), this.#r?.stop();
	}
	async #p() {
		let r = this.#s, t = this.#t;
		return this.#s = void 0, this.#t = void 0, r !== void 0 ? r : t?.then(() => this.#s, () => {});
	}
};
function xh(e, r) {
	if (r === void 0) return new WebSocket(e);
	try {
		let t = Reflect.construct(WebSocket, [e, { headers: r }]);
		if (t instanceof WebSocket) return t;
	} catch (t) {
		throw new E("WebSocket headers require a header-capable WebSocket implementation.", { cause: t });
	}
	throw new E("WebSocket headers require a header-capable WebSocket implementation.");
}
function Ch(e, r) {
	let t = Math.min(r.baseMs * 2 ** e, r.maxMs);
	return Math.random() * t;
}
async function qc(e, r, t, s) {
	let o = new Set(t.seenKeys), n = e.filter((E) => !o.has(String(E.transferId)));
	if (!r) return {
		items: n,
		hasMore: false
	};
	let i = e.at(-1);
	if (i === void 0) throw new f("Perps internal-transfer history reported more records without a continuation timestamp.");
	let c$1 = Math.min(t.endTimestamp, i.createdTimestamp + 1), y = e;
	if (c$1 === t.endTimestamp && n.length === 0) {
		let E = await s({
			startTimestamp: Math.max(t.startTimestamp, t.endTimestamp - 1),
			endTimestamp: t.endTimestamp
		});
		if (E.hasMore) throw new f("Perps internal-transfer history cannot continue within a full millisecond without skipping records.");
		if (n = E.transfers.filter((b) => !o.has(String(b.transferId))), c$1 = t.endTimestamp - 1, c$1 < t.startTimestamp) return {
			items: n,
			hasMore: false
		};
		y = E.transfers;
	}
	let P = new Set(c$1 === t.endTimestamp ? t.seenKeys : []);
	for (let E of y) E.createdTimestamp >= c$1 - 1 && P.add(String(E.transferId));
	return {
		items: n,
		hasMore: true,
		nextCursor: ut$1(btoa(JSON.stringify({
			...t,
			endTimestamp: c$1,
			seenKeys: Array.from(P)
		})))
	};
}
var Yt = 864e5;
var Ko = 90 * Yt;
var ae = number().int().nonnegative();
var Zt = object({
	start: ae.optional(),
	end: ae.optional()
});
var wc$1 = object({
	interval: Lt$1,
	start: ae,
	end: ae.optional()
});
var Kh = _enum([
	"perpsFundingPayments",
	"perpsDeposits",
	"perpsWithdrawals"
]);
var $h = _enum(["perpsEquityHistory", "perpsPnlHistory"]);
var $o = object({
	kind: Kh,
	startTimestamp: ae,
	endTimestamp: ae,
	instrumentId: s$2.optional(),
	depositStatus: G$3.optional(),
	withdrawalStatus: Y$1.optional(),
	hash: ce.optional(),
	seenKeys: array(string())
});
var Lc$1 = object({
	kind: $h,
	startTimestamp: ae,
	endTimestamp: ae,
	interval: Lt$1
});
async function Fc$1(e) {
	return await e.get("/v1/account/balances", { schema: Vt$2 });
}
async function Bc(e) {
	return await e.get("/v1/account/portfolio", { schema: Xt$2 });
}
async function Mc$1(e) {
	return await e.get("/v1/account/stats", { schema: Gt$3 });
}
async function Uc(e) {
	return await e.get("/v1/account/auto-cancel", { schema: Cr$1 });
}
var Vh = object({ instrumentId: s$2.optional() }).default({});
async function Dc(e, r) {
	let t = m(r, Vh);
	return await e.get("/v1/account/config", {
		schema: Kt$1,
		params: me(t)
	});
}
var Yh = object({ instrumentId: s$2.optional() }).default({});
async function _c$1(e, r) {
	let t = m(r, Yh);
	return await e.get("/v1/account/open-orders", {
		schema: yn$1,
		params: me(t)
	});
}
var Qh = object({
	orderId: S$1.optional(),
	clientOrderId: z$2.optional(),
	instrumentId: s$2.optional(),
	start: ae.optional(),
	end: ae.optional()
}).default({}).transform(({ end: e, start: r, ...t }) => ({
	...t,
	endTimestamp: e,
	startTimestamp: r
}));
async function zc$1(e, r) {
	let t = m(r, Qh);
	return await e.get("/v1/account/orders", {
		schema: hn$2,
		params: me(t)
	});
}
var Jh = object({
	instrumentId: number().int().min(0).max(4294967295).optional(),
	start: ae.optional(),
	end: ae.optional(),
	sort: Nt$2.optional(),
	cursor: Xt.optional()
});
function jc$1(e, r = {}) {
	let t = m(r, Jh);
	return q$2((s) => e.get("/v1/account/fills", {
		schema: Pn,
		params: me({
			startTimestamp: t.start,
			endTimestamp: t.end,
			instrumentId: t.instrumentId,
			sort: t.sort,
			cursor: s ?? t.cursor
		})
	}).then((o) => {
		let n = o.data.at(-1);
		return !o.more || n === void 0 ? {
			items: o.data,
			hasMore: false
		} : {
			items: o.data,
			hasMore: true,
			nextCursor: ut$1(String(n.tradeId))
		};
	}), t.cursor);
}
var Xh = Zt.extend({
	cursor: Xt.optional(),
	instrumentId: s$2.optional()
});
var eS = object({ cursor: Xt });
var rS = union([Xh.transform(({ cursor: e, ...r }) => ({
	cursor: e,
	params: Qt(r, Yt)
})), eS.transform(({ cursor: e }) => ({
	cursor: e,
	params: void 0
}))]);
function Wc(e, r$10 = {}) {
	let { cursor: t, params: s } = m(r$10, rS);
	return q$2((o) => {
		let n;
		o === void 0 ? (r(s !== void 0, "Expected initial Perps funding payment params."), n = {
			kind: "perpsFundingPayments",
			seenKeys: [],
			...s
		}) : n = pe(o, $o, "Invalid Perps account pagination cursor");
		let { kind: i, seenKeys: c, ...y } = n, P = new Set(n.seenKeys);
		return e.get("/v1/account/funding", {
			schema: Zt$4,
			params: me(y)
		}).then((E) => {
			return Vo({
				getKey: (O) => `${O.instrumentId}:${O.timestamp}:${O.funding}`,
				getTimestamp: (O) => O.timestamp,
				items: E.data.filter((O) => !P.has(`${O.instrumentId}:${O.timestamp}:${O.funding}`)),
				responseData: E.data,
				responseMore: E.more,
				state: n
			});
		});
	}, t);
}
var tS = Zt.extend({
	cursor: Xt.optional(),
	depositStatus: G$3.optional(),
	hash: ce.optional()
});
var sS = object({ cursor: Xt });
var oS = union([tS.transform(({ cursor: e, ...r }) => ({
	cursor: e,
	params: Qt(r, Ko)
})), sS.transform(({ cursor: e }) => ({
	cursor: e,
	params: void 0
}))]);
function Hc$1(e, r$11 = {}) {
	let { cursor: t, params: s } = m(r$11, oS);
	return q$2((o) => {
		let n;
		o === void 0 ? (r(s !== void 0, "Expected initial Perps deposit params."), n = {
			kind: "perpsDeposits",
			seenKeys: [],
			...s
		}) : n = pe(o, $o, "Invalid Perps account pagination cursor");
		let { kind: i, seenKeys: c, ...y } = n, P = new Set(n.seenKeys);
		return e.get("/v1/account/deposits", {
			schema: vr,
			params: me(y)
		}).then((E) => {
			return Vo({
				getKey: (O) => O.hash,
				getTimestamp: IS,
				items: E.data.filter((O) => !P.has(O.hash)),
				responseData: E.data,
				responseMore: E.more,
				state: n
			});
		});
	}, t);
}
var nS = Zt.extend({
	cursor: Xt.optional(),
	withdrawalStatus: Y$1.optional(),
	hash: ce.optional()
});
var iS = object({ cursor: Xt });
var aS = union([nS.transform(({ cursor: e, ...r }) => ({
	cursor: e,
	params: Qt(r, Ko)
})), iS.transform(({ cursor: e }) => ({
	cursor: e,
	params: void 0
}))]);
function Nc$1(e, r$12 = {}) {
	let { cursor: t, params: s } = m(r$12, aS);
	return q$2((o) => {
		let n;
		o === void 0 ? (r(s !== void 0, "Expected initial Perps withdrawal params."), n = {
			kind: "perpsWithdrawals",
			seenKeys: [],
			...s
		}) : n = pe(o, $o, "Invalid Perps account pagination cursor");
		let { kind: i, seenKeys: c, ...y } = n, P = new Set(n.seenKeys);
		return e.get("/v1/account/withdrawals", {
			schema: kr$1,
			params: me(y)
		}).then((E) => {
			return Vo({
				getKey: (O) => String(O.withdrawalId),
				getTimestamp: qS,
				items: E.data.filter((O) => !P.has(String(O.withdrawalId))),
				responseData: E.data,
				responseMore: E.more,
				state: n
			});
		});
	}, t);
}
var pS = Zt.extend({ cursor: Xt.optional() });
var cS = object({
	kind: literal("perpsInternalTransfers"),
	startTimestamp: ae,
	endTimestamp: ae,
	seenKeys: array(string())
});
var dS = object({ cursor: Xt });
var uS = union([pS.transform(({ cursor: e, ...r }) => ({
	cursor: e,
	params: Qt(r, Ko)
})), dS.transform(({ cursor: e }) => ({
	cursor: e,
	params: void 0
}))]);
function Gc(e, r$13 = {}) {
	let { cursor: t, params: s } = m(r$13, uS);
	return q$2((o) => {
		let n;
		o === void 0 ? (r(s !== void 0, "Expected initial Perps internal-transfer params."), n = {
			kind: "perpsInternalTransfers",
			seenKeys: [],
			...s
		}) : n = pe(o, cS, "Invalid Perps account pagination cursor");
		let { kind: i, seenKeys: c, ...y } = n;
		return e.get("/v1/account/internal-transfers", {
			schema: Fr$1,
			params: me(y)
		}).then((P) => qc(P.data, P.more, n, async (E) => {
			let b = await e.get("/v1/account/internal-transfers", {
				schema: Fr$1,
				params: me(E)
			});
			return {
				transfers: b.data,
				hasMore: b.more
			};
		}));
	}, t);
}
var lS = wc$1.extend({ cursor: Xt.optional() });
var mS = object({ cursor: Xt });
var fS = union([lS.transform(({ cursor: e, ...r }) => ({
	cursor: e,
	params: Qc(r)
})), mS.transform(({ cursor: e }) => ({
	cursor: e,
	params: void 0
}))]);
function Kc(e, r$14) {
	let { cursor: t, params: s } = m(r$14, fS);
	return q$2((o) => {
		let n;
		o === void 0 ? (r(s !== void 0, "Expected initial Perps equity history params."), n = {
			kind: "perpsEquityHistory",
			...s
		}) : n = pe(o, Lc$1, "Invalid Perps account pagination cursor");
		let { kind: i, ...c } = n;
		return e.get("/v1/account/equity", {
			schema: er,
			params: me(c)
		}).then((y) => {
			let P = y.data.at(-1), E = y.more && P !== void 0 && P.timestamp < n.endTimestamp;
			return {
				items: y.data,
				hasMore: E,
				nextCursor: E ? he({
					...n,
					startTimestamp: P.timestamp + Jc(n.interval)
				}) : void 0
			};
		});
	}, t);
}
var yS = wc$1.extend({ cursor: Xt.optional() });
var PS = object({ cursor: Xt });
var RS = union([yS.transform(({ cursor: e, ...r }) => ({
	cursor: e,
	params: Qc(r)
})), PS.transform(({ cursor: e }) => ({
	cursor: e,
	params: void 0
}))]);
function $c$1(e, r$15) {
	let { cursor: t, params: s } = m(r$15, RS);
	return q$2((o) => {
		let n;
		o === void 0 ? (r(s !== void 0, "Expected initial Perps PnL history params."), n = {
			kind: "perpsPnlHistory",
			...s
		}) : n = pe(o, Lc$1, "Invalid Perps account pagination cursor");
		let { kind: i, ...c } = n;
		return e.get("/v1/account/pnl", {
			schema: tr,
			params: me(c)
		}).then((y) => {
			let P = y.data.at(-1), E = y.more && P !== void 0 && P.timestamp < n.endTimestamp;
			return {
				items: y.data,
				hasMore: E,
				nextCursor: E ? he({
					...n,
					startTimestamp: P.timestamp + Jc(n.interval)
				}) : void 0
			};
		});
	}, t);
}
var gS = object({
	kind: literal("perpsNotifications"),
	cursor: string().min(1),
	sinceSeq: number().int().nonnegative().optional(),
	limit: number().int().positive().optional()
});
var ES = object({
	sinceSeq: number().int().nonnegative().optional(),
	limit: number().int().positive().optional(),
	cursor: Xt.optional()
});
var hS = object({ cursor: Xt });
var SS = union([ES.transform(({ cursor: e, ...r }) => ({
	cursor: e,
	params: r
})), hS.transform(({ cursor: e }) => ({
	cursor: e,
	params: void 0
}))]);
function Vc$1(e, r$16 = {}) {
	let { cursor: t, params: s } = m(r$16, SS);
	return q$2((o) => {
		let n;
		o === void 0 ? r(s !== void 0, "Expected initial Perps notifications params.") : n = pe(o, gS, "Invalid Perps account pagination cursor");
		let i = n === void 0 ? s?.sinceSeq : n.sinceSeq, c = n === void 0 ? s?.limit : n.limit;
		return e.get("/v1/account/notifications", {
			schema: en,
			params: me({
				cursor: n?.cursor,
				limit: c,
				sinceSeq: i
			})
		}).then((y) => {
			let P = y.has_more && y.next_cursor !== null;
			return {
				items: y.items,
				hasMore: P,
				nextCursor: P && y.next_cursor !== null ? he({
					kind: "perpsNotifications",
					cursor: y.next_cursor,
					limit: c,
					sinceSeq: i
				}) : void 0
			};
		});
	}, t);
}
async function Yc(e) {
	return (await e.get("/v1/account/notifications", {
		schema: tn,
		params: me({ limit: 1 })
	})).unread;
}
var TS = object({ ids: array(string().min(1)).min(1) });
var xS = object({ upTo: object({
	id: string().min(1),
	timestamp: number().int().nonnegative()
}) });
var CS = union([TS.transform(({ ids: e }) => ({ ids: e })), xS.transform(({ upTo: e }) => ({ before: bS(e) }))]);
async function Zc(e, r) {
	let t = m(r, CS), s = await e.post("/v1/account/notifications/read", {
		schema: rn,
		json: t
	});
	if (s.status === "err") throw new i(s.error ?? "Perps notifications read request was rejected.", { status: 200 });
}
function bS(e) {
	return btoa(JSON.stringify({
		ts: e.timestamp,
		id: e.id
	})).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function Qt(e, r) {
	let t = Date.now(), { end: s, start: o, ...n } = e;
	return {
		...n,
		endTimestamp: s ?? t,
		startTimestamp: o ?? t - r
	};
}
function Qc(e) {
	return {
		endTimestamp: e.end ?? Date.now(),
		interval: e.interval,
		startTimestamp: e.start
	};
}
function me(e) {
	return C(e, I$2());
}
function IS(e) {
	return e.confirmedTimestamp ?? e.createdTimestamp;
}
function qS(e) {
	return e.confirmedTimestamp ?? e.createdTimestamp;
}
function Vo(e) {
	let r = e.responseData.at(-1), t = e.items.at(-1), s = (t === void 0 ? void 0 : e.getTimestamp(t)) ?? (r === void 0 ? void 0 : e.getTimestamp(r)), o = e.responseMore && s !== void 0 && s > e.state.startTimestamp;
	if (!o) return {
		items: e.items,
		hasMore: o
	};
	let n = t === void 0 ? s - 1 : s, i = new Set(e.state.endTimestamp === n ? e.state.seenKeys : []);
	for (let c of e.items) e.getTimestamp(c) === n && i.add(e.getKey(c));
	return {
		items: e.items,
		hasMore: o,
		nextCursor: he({
			...e.state,
			endTimestamp: n,
			seenKeys: Array.from(i)
		})
	};
}
function Jc(e) {
	switch (e) {
		case "1h": return 36e5;
		case "4h": return 144e5;
		case "1d": return Yt;
		case "1w": return 7 * Yt;
	}
	r(false, `Unsupported Perps account history interval: ${String(e)}`);
}
var LS = 3e4;
var Yo = 3e4;
var FS = 2e3;
var BS = [
	"balances",
	"portfolio",
	"orders",
	"fills",
	"funding",
	"deposits",
	"withdrawals",
	"notifications",
	"tpsl"
];
var MS = /* @__PURE__ */ new Set(["notifications", "builderFills"]);
var US = object({
	id: number().int().positive().optional(),
	data: unknown().optional()
}).passthrough();
var Zo = union([cn$1, array(cn$1)]).transform((e) => Array.isArray(e) ? e.find((r) => r.status === "err") ?? e[0] : e);
var td = class {
	credentials;
	#r;
	#e;
	#o;
	#i;
	#s;
	#t;
	#a = new Vt({ heartbeat: new Gt() });
	#d = pushable({ objectMode: true });
	#u = /* @__PURE__ */ new Map();
	#l = /* @__PURE__ */ new Set();
	#m = new $t();
	#f = /* @__PURE__ */ new Map();
	#n;
	#p;
	#h = Promise.resolve();
	#S;
	#P = 1;
	#y;
	constructor(r) {
		this.#r = r.approveBuilderFee, this.#S = r.includeBuilderFills ?? false, this.#p = r.builderAttribution === void 0 || typeof r.builderAttribution == "string" ? void 0 : Object.freeze(m(r.builderAttribution, Rp)), this.#n = typeof r.builderAttribution == "string" ? m(r.builderAttribution, _t$1) : this.#p?.builderAddress, this.#e = new Ut({
			fetch: r.fetch,
			headers: r.headers,
			resolveHeaders: async () => this.#v(),
			root: r.restUrl
		}), this.#o = r.chainId, this.credentials = r.credentials, this.#i = r.headers, this.#s = r.onClose, this.#t = r.wsUrl;
	}
	get builderAttribution() {
		return this.#p;
	}
	get closed() {
		return this.#y !== void 0;
	}
	async connect() {
		if (this.#n !== void 0 && this.#p === void 0) {
			let r = await this.#e.getWorkflow("/v1/info/builder", {
				schema: mr$2,
				params: new URLSearchParams({ address: this.#n })
			});
			if (!r.registered || !r.enabled || !r.admissionEnabled) throw new m$1("Builder attribution is not active for this builder address.");
			let s = (await this.fetchBuilderApprovals({ builder: this.#n })).find((n) => n.builder.toLowerCase() === this.#n?.toLowerCase()), o = xo(r.maxFeeRate, s?.maxFeeRate ?? "0");
			this.#p = /[1-9]/.test(o) ? Object.freeze({
				builderAddress: this.#n,
				feeRate: o
			}) : void 0;
		}
		await this.#x(false);
	}
	async close() {
		this.#y === void 0 && (this.#y = this.#A()), await this.#y;
	}
	[Symbol.asyncIterator]() {
		return this.#d[Symbol.asyncIterator]();
	}
	async approveBuilderFee(r) {
		let t = m(r, bo);
		return this.#T(() => ({
			...t,
			builderAddress: t.builderAddress === void 0 ? this.#n : t.builderAddress
		}));
	}
	async revokeBuilderFee(r) {
		return this.#T(() => {
			let t = r ?? this.#n;
			if (t === void 0) throw new m$1("A builder address is required when the session has no active builder attribution.");
			return {
				builderAddress: t,
				maxFeeRate: "0"
			};
		});
	}
	#T(r) {
		let t = this.#h.catch(() => {}).then(async () => {
			if (this.closed) throw new E("Perps session closed.");
			if (this.#r === void 0) throw new m$1("Builder approval requires a session opened with a secure client.");
			let s = await this.#r(this, r());
			if (/^0+(?:\.0+)?$/.test(s.maxFeeRate)) this.#n?.toLowerCase() === s.builder.toLowerCase() && (this.#p = void 0, this.#n = void 0);
			else {
				let o = await this.#e.getWorkflow("/v1/info/builder", {
					schema: mr$2,
					params: new URLSearchParams({ address: s.builder })
				});
				this.#n = s.builder;
				let n = xo(o.maxFeeRate, s.maxFeeRate);
				this.#p = /[1-9]/.test(n) ? Object.freeze({
					builderAddress: s.builder,
					feeRate: n
				}) : void 0;
			}
			return s;
		});
		return this.#h = t, t;
	}
	async fetchBuilderApprovals(r) {
		return await Lp(this.#e, r);
	}
	listBuilderEarnings(r) {
		return Mp(this.#e, r);
	}
	async fetchBuilderEarningsSummary(r) {
		return await Dp(this.#e, r);
	}
	async fetchBalances() {
		return await Fc$1(this.#e);
	}
	async fetchPortfolio() {
		return await Bc(this.#e);
	}
	async fetchPositionSnapshots(r) {
		return Ip(this.#e, r);
	}
	async fetchStats() {
		return await Mc$1(this.#e);
	}
	async fetchAccountConfig(r) {
		return await Dc(this.#e, r);
	}
	async fetchAutoCancelStatus() {
		return await Uc(this.#e);
	}
	async fetchOpenOrders(r) {
		return await _c$1(this.#e, r);
	}
	async fetchOrders(r) {
		return await zc$1(this.#e, r);
	}
	listFills(r = {}) {
		return jc$1(this.#e, r);
	}
	listFundingPayments(r = {}) {
		return Wc(this.#e, r);
	}
	listDeposits(r = {}) {
		return Hc$1(this.#e, r);
	}
	listInternalTransfers(r = {}) {
		return Gc(this.#e, r);
	}
	listWithdrawals(r = {}) {
		return Nc$1(this.#e, r);
	}
	listEquityHistory(r) {
		return Kc(this.#e, r);
	}
	listPnlHistory(r) {
		return $c$1(this.#e, r);
	}
	listNotifications(r = {}) {
		return Vc$1(this.#e, r);
	}
	async fetchUnreadNotificationsCount() {
		return await Yc(this.#e);
	}
	async markNotificationsRead(r) {
		await Zc(this.#e, r);
	}
	async placeOrder(r) {
		return await tc$1(this, r);
	}
	async postOrders(r) {
		return await ec$1(this, r);
	}
	async placePositionTpSl(r) {
		return await sc(this, r);
	}
	async cancelOrder(r) {
		return await oc$1(this, r);
	}
	async cancelOrders(r) {
		return await zt(this, r);
	}
	async cancelAllOrders(r) {
		await nc(this, r);
	}
	async armAutoCancel(r) {
		await ac(this.#e, (t, s) => this.#c(t, s), r);
	}
	async disarmAutoCancel(r) {
		await pc$1(this.#e, (t, s) => this.#c(t, s), r);
	}
	async updateLeverage(r) {
		return await uc(this, r);
	}
	async updateLeverages(r) {
		return await mc$1(this, r);
	}
	async updateMargin(r) {
		await yc$1(this, r);
	}
	async #x(r) {
		await this.#a.connect({
			onConnectionLost: () => this.#w(),
			onError: () => {},
			onMessage: (t) => this.#O(t),
			onOpen: () => {},
			headers: this.#i,
			url: this.#t
		}), await this.#I(), await this.#q(), this.#m.resetBackoff(), r && (this.#f.clear(), this.#d.push({
			reason: "reconnect",
			type: "resync"
		}));
	}
	async #I() {
		await this.#R({
			id: this.#P++,
			op: {
				args: {
					proxy: this.credentials.proxy,
					secret: this.credentials.secret
				},
				type: "auth"
			},
			req: "post"
		}, Zo, LS, "Perps session authentication timed out.");
	}
	async #q() {
		await this.#R({
			id: this.#P++,
			req: "sub",
			chs: BS
		}, Zo, Yo, "Perps session subscription timed out."), this.#S && this.#R({
			id: this.#P++,
			req: "sub",
			chs: ["builderFills"]
		}, Zo, Yo, "Perps builder fills subscription timed out.").catch(() => {});
	}
	#v() {
		return {
			"POLYMARKET-PROXY": this.credentials.proxy,
			"POLYMARKET-SECRET": this.credentials.secret
		};
	}
	async executeCommand(r, t) {
		let s = Kr(r.op), o = this.#c(r.op, r.expiresAt);
		return await this.#R({
			...o,
			id: this.#P++,
			op: s,
			req: "post"
		}, t, Yo, "Perps command response timed out.");
	}
	async executeCommandWithEvent(r, t, s) {
		let o = this.#F(s), n = this.executeCommand(r, t);
		n.then(() => this.#B(o, FS), () => {});
		try {
			let [i, c] = await Promise.all([n, o.promise]);
			return [i, c];
		} finally {
			this.#g(o);
		}
	}
	async executeDeleteCommand(r) {
		let t = this.#c(r.op, r.expiresAt);
		return await this.#e.del(r.path, {
			schema: r.responseSchema,
			json: {
				...t,
				op: Kr(r.op)
			}
		});
	}
	async createChase(r) {
		return await zp(this.#e, this.#c.bind(this), r);
	}
	async cancelChase(r) {
		return await Wp(this.#e, this.#c.bind(this), r);
	}
	async fetchChases() {
		return await jp(this.#e);
	}
	async createTwap(r) {
		return await gc(this.#e, this.#c.bind(this), r);
	}
	async pauseTwap(r) {
		return await hc(this.#e, this.#c.bind(this), r);
	}
	async resumeTwap(r) {
		return await Sc$1(this.#e, this.#c.bind(this), r);
	}
	async cancelTwap(r) {
		return await Tc$1(this.#e, this.#c.bind(this), r);
	}
	async fetchTwaps() {
		return await Ec$1(this.#e);
	}
	#c(r, t) {
		let s$1 = jS(), o = Date.now(), n;
		try {
			n = Sp({
				chainId: this.#o,
				op: r,
				privateKey: this.credentials.privateKey,
				salt: s$1,
				timestamp: o
			});
		} catch (c) {
			throw Z$1.fromError(c, "Could not sign the Perps session command");
		}
		let i = {
			salt: s$1,
			sig: n,
			ts: o
		};
		return t !== void 0 && (i.exp = t), i;
	}
	async #R(r, t, s, o) {
		let n = _S(t);
		this.#u.set(r.id, n);
		let i = v$1(() => {
			n.reject(new E(o));
		}, s);
		try {
			if (!this.#a.send(r)) throw new E("Perps session transport is not open.");
			return await n.promise;
		} finally {
			clearTimeout(i), this.#u.delete(r.id);
		}
	}
	async #A() {
		this.#m.stop(), this.#C(new E("Perps session closed.")), this.#b(new E("Perps session closed.")), this.#d.end(), await this.#a.close(), this.#s(this);
	}
	#O(r) {
		if (this.#k(r)) return;
		let t = bn$1.safeParse(r);
		if (t.success) {
			this.#E(t.data);
			return;
		}
		let s = _n$2.safeParse(r);
		if (!s.success) return;
		let o = s.data;
		this.#L(o), this.#E(o);
	}
	#k(r) {
		let t = US.safeParse(r);
		if (!t.success || t.data.id === void 0) return false;
		let s = this.#u.get(t.data.id);
		if (s === void 0) return true;
		let o = s.schema.safeParse(t.data.data);
		if (!o.success) {
			let n = Qo(t.data.data ?? t.data);
			return n !== void 0 ? s.reject(new i(n.error, { status: 200 })) : s.reject(new E("Perps session unexpected response.")), true;
		}
		return zS(o.data) ? s.reject(new i(o.data.error, { status: 200 })) : s.resolve(o.data), true;
	}
	#w() {
		this.#C(new E("Perps session connection closed.")), this.#b(new E("Perps session connection closed.")), this.#y === void 0 && this.#m.schedule({
			reconnect: () => this.#x(true),
			shouldReconnect: () => this.#y === void 0
		});
	}
	#C(r) {
		for (let t of this.#u.values()) t.reject(r);
		this.#u.clear();
	}
	#L(r) {
		if (MS.has(r.channel)) return;
		let t = this.#f.get(r.channel);
		this.#f.set(r.channel, r.sequence), t !== void 0 && r.sequence !== t + 1 && this.#E({
			channel: r.channel,
			previousSequence: t,
			reason: "sequence_gap",
			sequence: r.sequence,
			type: "resync"
		});
	}
	#E(r) {
		this.#M(r), this.#d.push(r);
	}
	#F(r) {
		let t, s, n = {
			promise: new Promise((i, c) => {
				t = i, s = c;
			}),
			predicate: r,
			reject: s,
			resolve: t
		};
		return this.#l.add(n), n;
	}
	#B(r, t) {
		this.#l.has(r) && (r.timeout = v$1(() => {
			this.#g(r), r.reject(new R$3("Perps event wait timed out."));
		}, t));
	}
	#M(r) {
		for (let t of Array.from(this.#l)) t.predicate(r) && (this.#g(t), t.resolve(r));
	}
	#g(r) {
		this.#l.delete(r) && r.timeout !== void 0 && clearTimeout(r.timeout);
	}
	#b(r) {
		for (let t of Array.from(this.#l)) this.#g(t), t.reject(r);
	}
};
function _S(e) {
	let r, t;
	return {
		promise: new Promise((o, n) => {
			r = o, t = n;
		}),
		reject: t,
		resolve: r,
		schema: e
	};
}
function zS(e) {
	return Array.isArray(e) ? false : Qo(e) !== void 0;
}
function Qo(e) {
	if (Array.isArray(e)) {
		for (let t of e) {
			let s = Qo(t);
			if (s !== void 0) return s;
		}
		return;
	}
	if (typeof e != "object" || e === null) return;
	let r = e;
	if (r.status === "err") return { error: typeof r.error == "string" ? r.error : "Perps command failed." };
}
function jS() {
	let [e] = globalThis.crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1));
	return r(e !== void 0, "Expected crypto.getRandomValues to return a salt."), e;
}
async function sd(e, r) {
	let { label: t, ...s } = r, o = await e.signTransfer(s);
	return e.submitTransfer({
		...s,
		signature: o,
		...t === void 0 ? {} : { label: t }
	});
}
var Fe$1 = number().int().nonnegative();
var id = 864e5;
var aT = object({
	instrumentId: s$2.optional(),
	category: w$3.optional()
}).default({});
async function aU(e, r, t = {}) {
	let s = R$2(t), o = m(r, aT);
	return e.perps.get("/v1/info/instruments", {
		schema: Or$1,
		...s,
		params: C(o, I$2())
	});
}
var pT = object({ instrumentId: s$2 });
async function cU(e, r, t = {}) {
	let s = R$2(t), o = m(r, pT), [n] = await dT(e, o, s);
	if (n === void 0) throw new f(`Perps ticker ${o.instrumentId} was not returned by the API`);
	return n;
}
var cT = object({ instrumentId: s$2.optional() }).default({});
async function dT(e, r, t = {}) {
	let s = R$2(t), n = C(m(r, cT), I$2()), [i, c] = await Promise.all([e.perps.get("/v1/info/tickers", {
		schema: Dr$1,
		...s,
		params: n
	}), e.perps.get("/v1/info/statistics", {
		schema: Nr$2,
		...s,
		params: n
	})]), y = new Map(c.map((P) => [P.instrumentId, P]));
	return i.map((P) => {
		let E = y.get(P.instrumentId);
		return {
			...P,
			openPrice: E?.openPrice,
			volume24h: E?.volume
		};
	});
}
var uT = union([
	literal(10),
	literal(100),
	literal(500),
	literal(1e3)
]);
var lT = object({
	instrumentId: s$2,
	depth: uT.default(100)
});
async function lU(e, r, t = {}) {
	let s = R$2(t), o = m(r, lT);
	return e.perps.get("/v1/info/book", {
		schema: Ur$2,
		...s,
		params: C(o, I$2())
	});
}
var mT = object({
	instrumentId: s$2,
	interval: Dt,
	start: Fe$1.optional(),
	end: Fe$1.optional(),
	cursor: Xt.optional()
});
var fT = object({ cursor: Xt });
var yT = union([mT.transform(({ cursor: e, ...r }) => ({
	cursor: e,
	params: bT(r)
})), fT.transform(({ cursor: e }) => ({
	cursor: e,
	params: void 0
}))]);
function fU(e, r, t = {}) {
	let s = R$2(t), { cursor: o, params: n } = m(r, yT);
	return q$2((i) => {
		let c = i === void 0 ? IT(n) : AT(i);
		return e.perps.get("/v1/info/klines", {
			schema: Yr$2,
			...s,
			params: C({
				endTimestamp: c.endTimestamp,
				instrumentId: c.instrumentId,
				interval: c.interval,
				startTimestamp: c.startTimestamp
			}, I$2())
		}).then((y) => {
			let P = y.data.at(-1), E = y.more && P !== void 0;
			return {
				items: y.data,
				hasMore: E,
				nextCursor: E ? he({
					...c,
					startTimestamp: P.timestamp + wT(c.interval)
				}) : void 0
			};
		});
	}, o);
}
var ad = object({
	instrumentId: s$2,
	start: Fe$1.optional(),
	end: Fe$1.optional()
});
var PT = ad.extend({ cursor: Xt.optional() });
var RT = object({ cursor: Xt });
var gT = union([PT.transform(({ cursor: e, ...r }) => ({
	cursor: e,
	params: pd(r)
})), RT.transform(({ cursor: e }) => ({
	cursor: e,
	params: void 0
}))]);
var ET = ad.extend({ cursor: Xt.optional() });
var hT = object({ cursor: Xt });
function PU(e, r, t = {}) {
	let s = R$2(t), { cursor: o, params: n } = m(r, gT);
	return q$2((i) => {
		let c = i === void 0 ? qT(n) : OT(i);
		return e.perps.get("/v1/info/funding", {
			schema: Vr,
			...s,
			params: C({
				endTimestamp: c.endTimestamp,
				instrumentId: c.instrumentId,
				startTimestamp: c.startTimestamp
			}, I$2())
		}).then((y) => {
			let P = y.data.at(-1), E = y.more && P !== void 0 && P.timestamp > c.startTimestamp;
			return {
				items: y.data,
				hasMore: E,
				nextCursor: E ? he({
					...c,
					endTimestamp: P.timestamp - 1
				}) : void 0
			};
		});
	}, o);
}
var ST = union([ET.transform(({ cursor: e, ...r }) => ({
	cursor: e,
	params: pd(r)
})), hT.transform(({ cursor: e }) => ({
	cursor: e,
	params: void 0
}))]);
function gU(e, r, t = {}) {
	let s = R$2(t), { cursor: o, params: n } = m(r, ST);
	return q$2((i) => {
		let c = i === void 0 ? vT(n) : kT(i), y = new Set(c.seenTradeIds);
		return e.perps.get("/v1/info/trades", {
			schema: wr$1,
			...s,
			params: C({
				endTimestamp: c.endTimestamp,
				instrumentId: c.instrumentId,
				startTimestamp: c.startTimestamp
			}, I$2())
		}).then((P) => {
			let E = P.data.filter((iu) => !y.has(iu.tradeId)), b = P.data.at(-1), O = E.at(-1), fe = O?.timestamp ?? b?.timestamp, Or = P.more && fe !== void 0 && fe > c.startTimestamp;
			return {
				items: E,
				hasMore: Or,
				nextCursor: Or ? he({
					...c,
					endTimestamp: O === void 0 ? fe - 1 : fe,
					seenTradeIds: O === void 0 ? [] : LT(c, E, O)
				}) : void 0
			};
		});
	}, o);
}
async function hU(e, r = {}) {
	let t = R$2(r);
	return (await e.perps.get("/v1/info/fees", {
		schema: Gr,
		...t
	})).feeSchedule;
}
var TT = object({
	kind: literal("perpsCandles"),
	instrumentId: s$2,
	interval: Dt,
	startTimestamp: Fe$1,
	endTimestamp: Fe$1
});
var xT = object({
	kind: literal("perpsFundingHistory"),
	instrumentId: s$2,
	startTimestamp: Fe$1,
	endTimestamp: Fe$1
});
var CT = object({
	kind: literal("perpsTrades"),
	instrumentId: s$2,
	startTimestamp: Fe$1,
	endTimestamp: Fe$1,
	seenTradeIds: array(R$6)
});
function bT(e) {
	let r = Date.now();
	return {
		endTimestamp: e.end ?? r,
		instrumentId: e.instrumentId,
		interval: e.interval,
		startTimestamp: e.start ?? r - id
	};
}
function pd(e) {
	let r = Date.now();
	return {
		endTimestamp: e.end ?? r,
		instrumentId: e.instrumentId,
		startTimestamp: e.start ?? r - id
	};
}
function IT(e) {
	return r(e !== void 0, "Expected initial Perps candles params."), {
		kind: "perpsCandles",
		...e
	};
}
function qT(e) {
	return r(e !== void 0, "Expected initial Perps funding params."), {
		kind: "perpsFundingHistory",
		...e
	};
}
function vT(e) {
	return r(e !== void 0, "Expected initial Perps trades params."), {
		kind: "perpsTrades",
		seenTradeIds: [],
		...e
	};
}
function AT(e) {
	return pe(e, TT, "Invalid Perps pagination cursor");
}
function OT(e) {
	return pe(e, xT, "Invalid Perps pagination cursor");
}
function kT(e) {
	return pe(e, CT, "Invalid Perps pagination cursor");
}
function wT(e) {
	switch (e) {
		case "1s": return 1e3;
		case "1m": return 6e4;
		case "5m": return 3e5;
		case "15m": return 9e5;
		case "1h": return 36e5;
		case "4h": return 144e5;
		case "1d": return 864e5;
		case "1w": return 6048e5;
	}
	r(false, `Unsupported Perps kline interval: ${String(e)}`);
}
function LT(e, r, t) {
	let s = new Set(e.endTimestamp === t.timestamp ? e.seenTradeIds : []);
	for (let o of r) o.timestamp === t.timestamp && s.add(o.tradeId);
	return Array.from(s);
}
var FT = custom((e) => a(e), "Expected a hex-encoded 32-byte private key.");
var BT = object({
	proxy: string().transform((e) => b$2(e)),
	privateKey: FT,
	secret: string().min(1),
	expiresAt: number().int().positive()
});
var UT = strictObject({
	builderAttribution: _t$1.optional(),
	includeBuilderFills: boolean().optional(),
	expiresIn: number().int().positive().default(6048e5),
	label: string().min(1).optional()
});
var DT = strictObject({
	builderAttribution: _t$1.optional(),
	includeBuilderFills: boolean().optional(),
	credentials: BT
});
var _T = union([UT, DT]);
var jT = object({ proxy: string() }).transform((e) => ({ proxy: b$2(e.proxy) }));
var cd = bigint().positive().max(re$1);
var WT = object({
	amount: cd,
	metadata: V.optional()
});
var HT = object({ amount: cd });
var NT = Ce$3.refine((e) => /^\d+(?:\.\d+)?$/.test(e) && /[1-9]/.test(e), "Expected a positive fixed-point decimal amount.");
var GT = string().min(1).refine((e) => new TextEncoder().encode(e).byteLength <= 64, "Expected a label no longer than 64 UTF-8 bytes.");
var KT = object({
	recipient: _t$1,
	amount: NT,
	label: GT.optional()
});
async function qU(e, r = {}) {
	let t = m(r, _T), s = "credentials" in t ? await YT(e, t.credentials) : await VT(e, t);
	return e.webSockets.perpsSession.connect(s, t.builderAttribution, xp.bind(null, e), t.includeBuilderFills);
}
async function vU(e, r) {
	let t = m(r, jT), s = {
		type: "deleteProxy",
		args: { proxy: t.proxy }
	}, o = ["deleteProxy", [t.proxy]], n = dr(), i$1 = Date.now(), c = await ud(e, {
		salt: n,
		signedOp: o,
		timestamp: i$1
	}), y = await e.perps.del("/v1/account/proxy", {
		schema: ir$2,
		json: {
			op: s,
			salt: n,
			sig: c,
			ts: i$1
		}
	});
	if (y.status === "err") throw new i(y.error ?? "Perps credentials revocation was rejected.", { status: 200 });
}
async function $T(e, r) {
	let t = m(r, WT), { contracts: s } = e.environment, o = Wn(s.perpsDepositContract, s.collateralToken, t.amount, e.account.signer);
	return async function* () {
		return e.account.walletType === A$3.EOA ? H$1(yield ox(W$1(e.environment.chainId, o))) : yield* await Y(e, {
			calls: [o],
			metadata: t.metadata ?? `Deposit ${t.amount} of ${s.collateralToken} to Perps`
		});
	}.call(null);
}
function AU(e, r) {
	return $T(e, r).then(j(e.signer));
}
async function OU(e, r) {
	let t = m(r, HT), s = Math.floor(Date.now() / 1e3), o = dr(), n = {
		type: "withdraw",
		args: {
			account: e.account.signer,
			token: e.environment.contracts.collateralToken,
			amount: t.amount.toString(),
			to: e.account.wallet
		}
	}, i$1 = await QT(e, {
		amount: t.amount,
		salt: o,
		timestamp: s
	}), c$1 = await e.perps.post("/v1/account/withdraw", {
		schema: Tr$2,
		json: {
			op: n,
			salt: o,
			sig: i$1,
			ts: s
		}
	});
	if (c$1.status === "err") throw new i(c$1.error ?? "Perps withdrawal was rejected.", { status: 200 });
	if (c$1.withdrawalId === void 0) throw new f("Perps withdrawal response did not include a withdrawal ID.");
	return c$1.withdrawalId;
}
async function kU(e, r) {
	tx(e);
	let t = m(r, KT);
	if (A$4(t.recipient, e.account.signer)) throw new m$1("Perps collateral cannot be transferred to the authenticated account.");
	return sd({
		signTransfer({ account: s, token: o, amount: n, recipient: i, salt: c, timestamp: y }) {
			return ud(e, {
				salt: c,
				signedOp: ["internalTransfer", [
					s,
					o,
					n,
					i
				]],
				timestamp: y
			});
		},
		async submitTransfer(s) {
			let o = {
				op: {
					type: "internalTransfer",
					args: {
						account: s.account,
						token: s.token,
						amount: s.amount,
						to: s.recipient
					}
				},
				salt: s.salt,
				sig: s.signature,
				ts: s.timestamp
			};
			return s.label !== void 0 && (o.label = s.label), (await e.perps.post("/v1/account/internal-transfer", {
				schema: Rr$2,
				json: o
			})).transferId;
		}
	}, {
		account: e.account.signer,
		token: e.environment.contracts.collateralToken,
		amount: t.amount,
		recipient: t.recipient,
		label: t.label,
		salt: dr(),
		timestamp: Date.now()
	});
}
async function VT(e, r) {
	let t = ex(), s = ld(t), o = e.account.signer, n = Date.now() + r.expiresIn, i = Date.now(), c = dr(), E = {
		op: {
			args: {
				expiry: n,
				owner: o,
				proxy: s
			},
			type: "createProxy"
		},
		salt: c,
		sig: await ZT(e, {
			expiresAt: n,
			proxy: s,
			salt: c,
			timestamp: i
		}),
		ts: i
	};
	r.label !== void 0 && (E.label = r.label);
	return dd(e, {
		expiresAt: n,
		privateKey: t,
		proxy: s,
		secret: (await e.perps.post("/v1/account/proxy", {
			schema: nr$1,
			json: E
		})).secret
	});
}
async function YT(e, r) {
	return rx(r), dd(e, r);
}
async function dd(e, r) {
	let t = await e.perps.getWorkflow("/v1/account/credentials", {
		schema: rr$1,
		headers: sx(r)
	});
	if (!A$4(t.address, e.account.signer)) throw new f("Perps credentials belong to a different signer account.");
	let s = t.keys.find((o) => A$4(o.proxy, r.proxy));
	if (s === void 0) throw new f("Perps credentials were not returned by the API.");
	if (s.expiresAt <= Date.now()) throw new f("Perps credentials are expired.");
	return {
		...r,
		expiresAt: s.expiresAt
	};
}
async function ZT(e, r) {
	try {
		return await e.signer.signTypedData(XT({
			chainId: e.environment.chainId,
			...r
		}));
	} catch (t) {
		throw Z$1.fromError(t, "Could not sign the Perps proxy credentials request");
	}
}
async function ud(e, r) {
	try {
		return await e.signer.signTypedData(Nr({
			chainId: e.environment.chainId,
			op: r.signedOp,
			salt: r.salt,
			timestamp: r.timestamp
		}));
	} catch (t) {
		throw Z$1.fromError(t, "Could not sign the Perps operation request");
	}
}
async function QT(e, r) {
	try {
		return await e.signer.signTypedData(JT({
			account: e.account.signer,
			chainId: e.environment.chainId,
			contract: e.environment.contracts.perpsDepositContract,
			token: e.environment.contracts.collateralToken,
			to: e.account.wallet,
			...r
		}));
	} catch (t) {
		throw Z$1.fromError(t, "Could not sign the Perps withdrawal request");
	}
}
function JT(e) {
	let r = {
		chainId: e.chainId,
		name: "Polymarket",
		verifyingContract: e.contract,
		version: "1"
	};
	return {
		domain: r,
		message: {
			account: e.account,
			amount: e.amount,
			fee: 0n,
			salt: e.salt,
			token: e.token,
			to: e.to,
			ts: e.timestamp
		},
		primaryType: "Withdraw",
		types: {
			EIP712Domain: extractEip712DomainTypes(r),
			Withdraw: [
				{
					name: "account",
					type: "address"
				},
				{
					name: "token",
					type: "address"
				},
				{
					name: "amount",
					type: "uint256"
				},
				{
					name: "fee",
					type: "uint256"
				},
				{
					name: "to",
					type: "address"
				},
				{
					name: "salt",
					type: "uint64"
				},
				{
					name: "ts",
					type: "uint64"
				}
			]
		}
	};
}
function XT(e) {
	let r = {
		chainId: e.chainId,
		name: "Polymarket",
		version: "1"
	};
	return {
		domain: r,
		message: {
			addr: e.proxy,
			exp: e.expiresAt,
			salt: e.salt,
			ts: e.timestamp
		},
		primaryType: "CreateProxy",
		types: {
			CreateProxy: [
				{
					name: "addr",
					type: "address"
				},
				{
					name: "exp",
					type: "uint64"
				},
				{
					name: "salt",
					type: "uint64"
				},
				{
					name: "ts",
					type: "uint64"
				}
			],
			EIP712Domain: extractEip712DomainTypes(r)
		}
	};
}
function ex() {
	return N$3(randomPrivateKey(), "Generated invalid Perps proxy key.");
}
function ld(e) {
	return b$2(fromPublicKey(getPublicKey({ privateKey: e })));
}
function rx(e) {
	let r = ld(e.privateKey);
	if (!A$4(r, e.proxy)) throw new m$1("Perps credentials private key does not match the proxy address.");
}
function tx(e) {
	if (e.account.signerType !== "OWNER") throw new m$1("Perps collateral transfers must be signed by the account owner.");
}
function sx(e) {
	return {
		"POLYMARKET-PROXY": e.proxy,
		"POLYMARKET-SECRET": e.secret
	};
}
function ox(e) {
	return {
		kind: "sendPerpsDepositTransaction",
		request: e
	};
}
var px = object({ address: _t$1 });
async function KU(e, r, t = {}) {
	let s = R$2(t), o = m(r, px);
	return e.perps.get("/v1/info/registered", {
		schema: Er$1,
		...s,
		params: C(o, { address: "address" })
	});
}
var sn = class extends s$1 {
	name = "RfqQuoteRejectedError";
	code;
	errorId;
	rfqId;
	constructor(r, t) {
		super(r, t), this.code = t.code, this.errorId = t.errorId, this.rfqId = t.rfqId;
	}
};
var on = class extends s$1 {
	name = "RfqCancelQuoteRejectedError";
	code;
	errorId;
	rfqId;
	quoteId;
	constructor(r, t) {
		super(r, t), this.code = t.code, this.errorId = t.errorId, this.rfqId = t.rfqId, this.quoteId = t.quoteId;
	}
};
var nn = class extends s$1 {
	name = "RfqConfirmationRejectedError";
	code;
	errorId;
	rfqId;
	quoteId;
	constructor(r, t) {
		super(r, t), this.code = t.code, this.errorId = t.errorId, this.rfqId = t.rfqId, this.quoteId = t.quoteId;
	}
};
async function aD(e) {
	return Yr(e), e.webSockets.rfqQuoter.connect();
}
var pn = "/v1/builder/rfq/requests";
var fx = 3e4;
var yx = 3e4;
var Px = 3e4;
var Rx = 500;
var gx = 3e4;
var Ex = 1e3;
var hx = "0x0000000000000000000000000000000000000000000000000000000000000000";
var Ze = class extends s$1 {
	name = "RfqRequestRejectedError";
	status;
	code;
	constructor(r, t) {
		super(r, t), this.status = t.status, this.code = t.code;
	}
};
function cn(e) {
	return e instanceof i ? new Ze(e.message, {
		cause: e,
		code: Sd(e.code),
		status: e.status
	}) : e;
}
var Sx = new Set(Object.values(ne$2));
function Sd(e) {
	return e !== void 0 && Sx.has(e) ? e : ne$2.RequestFailed;
}
function Td(e) {
	if (!e.hasBuilderApiKey) throw new m$1("Combo RFQ requests require a Builder API Key in the client configuration, via builderApiKey(...) or remoteBuilderSigning(...).");
}
var Pd = array(string().regex(/^\d+$/, "Leg position IDs must be numeric strings.").transform((e) => $$1(BigInt(e).toString()))).min(2, "Combo requests require at least 2 legs.").max(50, "Combo requests allow at most 50 legs.").refine((e) => new Set(e).size === e.length, "Leg position IDs must not contain duplicates.").transform((e) => [...e].sort((r, t) => {
	let s = BigInt(r), o = BigInt(t);
	return s < o ? -1 : s > o ? 1 : 0;
}));
var ts = union([number(), string()]).transform((e, r) => {
	let t = /^(\d+)(?:\.(\d*))?$/.exec(String(e));
	if (t === null) return r.addIssue({
		code: "custom",
		message: "Value must be a valid decimal."
	}), NEVER;
	let [, s = "", o = ""] = t;
	if (o.length > 6) return r.addIssue({
		code: "custom",
		message: "Value must have at most 6 decimal places."
	}), NEVER;
	let n = Tx(s, o);
	return n <= 0n ? (r.addIssue({
		code: "custom",
		message: "Value must be greater than 0."
	}), NEVER) : n.toString();
});
function Tx(e, r) {
	return BigInt(e) * 1000000n + BigInt(r.padEnd(6, "0"));
}
var xx = discriminatedUnion("direction", [object({
	amount: ts,
	direction: literal(h$1.BUY),
	legPositionIds: Pd,
	side: literal(h$2.Yes).optional()
}), object({
	direction: literal(h$1.SELL),
	legPositionIds: Pd,
	side: literal(h$2.Yes).optional(),
	size: ts
})]);
async function cD(e, r) {
	Yr(e);
	let t = m(r, xx);
	Td(e);
	let s = Mr(e.account), o = {
		direction: t.direction === h$1.BUY ? f$1.Buy : f$1.Sell,
		leg_position_ids: t.legPositionIds,
		maker_address: s.maker,
		requested_size: t.direction === h$1.BUY ? {
			unit: O$2.Notional,
			value_e6: t.amount
		} : {
			unit: O$2.Shares,
			value_e6: t.size
		},
		side: h$2.Yes,
		signature_type: s.signatureType,
		signer_address: s.signer
	}, n = await e.builderGateway.post(pn, {
		json: o,
		timeout: fx,
		schema: Oe$2
	}).catch((i) => {
		throw cn(i);
	});
	if ("quote" in n) {
		Cx(n, o);
		let i = n.request.direction === f$1.Buy ? h$1.BUY : h$1.SELL, c$1 = {
			blendedPrice: n.quote.blendedPrice,
			builderCode: n.builderCode,
			expiresAt: n.expiresAt,
			makerAmount: n.quote.makerAmount,
			positionId: n.request.yesPositionId,
			quoteId: n.quote.quoteId,
			rfqId: n.rfqId,
			takerAmount: n.quote.takerAmount,
			totalRequired: n.quote.totalRequired
		};
		if (i === h$1.SELL) {
			if (n.quote.netReceive === void 0) throw new f(`SELL quote for RFQ ${n.rfqId} omitted net sell proceeds.`);
			return {
				quote: {
					...c$1,
					direction: i,
					netReceive: n.quote.netReceive
				},
				rfqId: n.rfqId
			};
		}
		return {
			quote: {
				...c$1,
				direction: i
			},
			rfqId: n.rfqId
		};
	}
	return bx(n);
}
function Cx(e, r) {
	let t = e.request, s = [];
	if (t.rfqId !== e.rfqId && s.push("rfq_id"), t.direction !== r.direction && s.push("direction"), t.side !== r.side && s.push("side"), (t.legPositionIds.length !== r.leg_position_ids.length || t.legPositionIds.some((o, n) => o !== r.leg_position_ids[n])) && s.push("leg_position_ids"), (t.requestedSize.unit !== r.requested_size.unit || t.requestedSize.valueE6 !== r.requested_size.value_e6) && s.push("requested_size"), s.length > 0) throw new f(`Builder RFQ response did not echo the submitted ${s.join(", ")}.`);
}
function bx(e) {
	switch (e.error?.code) {
		case G$4.NoQuotes: return {
			quote: null,
			reason: re$2.NoQuotes,
			rfqId: e.rfqId
		};
		case G$4.SizeTooLarge: return {
			quote: null,
			reason: re$2.SizeTooLarge,
			rfqId: e.rfqId
		};
		default: throw new Ze(e.error?.message ?? "The combo quote request failed.", {
			code: Sd(e.error?.code),
			status: 200,
			...e.error === void 0 ? {} : { cause: e.error }
		});
	}
}
var Ix = Zt$3;
var qx = object({
	blendedPrice: string(),
	builderCode: string().regex(/^0x[0-9a-fA-F]{64}$/, "builderCode must be a 32-byte hex string.").transform(R$7),
	direction: Ix,
	expiresAt: number().int().nonnegative(),
	makerAmount: ts.transform(W$2),
	netReceive: string().optional(),
	positionId: string().regex(/^\d+$/, "positionId must be a numeric string.").transform($$1),
	quoteId: string().min(1).transform(Q$1),
	rfqId: string().min(1).transform(H$2),
	takerAmount: ts.transform(W$2),
	totalRequired: string()
});
async function uD(e, r) {
	Yr(e);
	let t = m(r, qx);
	Td(e);
	let n = await wx(e, ja$1({
		chainId: e.environment.chainId,
		exchange: e.environment.contracts.exchangeV3
	}), Ox(e, t)), i = {
		quote_id: t.quoteId,
		signed_order: n
	};
	function c$1() {
		return e.builderGateway.post(`${pn}/${encodeURIComponent(t.rfqId)}/accept`, {
			json: i,
			timeout: yx,
			schema: De$2
		});
	}
	let y;
	try {
		try {
			y = await c$1();
		} catch (O) {
			if (!(O instanceof E || O instanceof f)) throw O;
			y = await c$1();
		}
	} catch (O) {
		let fe = vx(t.rfqId, O);
		if (fe !== void 0) return fe;
		throw cn(O);
	}
	let P = y, E$3 = y.takerOrderHash, b = Date.now() + Px;
	for (; P.status === B.AwaitingMakerConfirmation;) {
		if (Date.now() >= b) throw new R$3(`Timed out waiting for the acceptance outcome of RFQ ${t.rfqId}.`);
		await S(Rx), P = await xd(e, { rfqId: t.rfqId });
	}
	return P.status === B.Failed || P.status === B.Expired || P.status === B.Canceled ? {
		reason: Ax(P.status, P.error?.code),
		rfqId: P.rfqId,
		status: "failed",
		...P.error === void 0 ? {} : { error: P.error }
	} : {
		rfqId: P.rfqId,
		status: "executing",
		...E$3 === void 0 ? {} : { takerOrderHash: E$3 }
	};
}
function vx(e, r) {
	if (r instanceof i && r.code === G$4.ExpiredRfq) return {
		error: {
			code: G$4.ExpiredRfq,
			message: r.message
		},
		reason: se$4.AcceptanceWindowExpired,
		rfqId: e,
		status: "failed"
	};
}
function Ax(e, r) {
	return e === B.Expired || r === G$4.ExpiredRfq ? se$4.AcceptanceWindowExpired : r === G$4.MakerDeclined ? se$4.MakerDeclined : se$4.ExecutionFailed;
}
function Ox(e, r) {
	let t = Mr(e.account);
	return {
		builder: r.builderCode,
		maker: t.maker,
		makerAmount: r.makerAmount,
		metadata: hx,
		salt: kx().toString(),
		side: po(r.direction),
		signatureType: t.signatureType,
		signer: t.signer,
		takerAmount: r.takerAmount,
		timestamp: Math.floor(Date.now() / 1e3).toString(),
		tokenId: r.positionId
	};
}
function kx() {
	let e = /* @__PURE__ */ new Uint8Array(8);
	return globalThis.crypto.getRandomValues(e), BigInt(`0x${Array.from(e, (r) => r.toString(16).padStart(2, "0")).join("")}`);
}
async function wx(e, r, t) {
	let s$1;
	try {
		s$1 = await e.signer.signTypedData(wt({
			domain: r,
			order: t
		}));
	} catch (o$1) {
		throw o$1 instanceof $ ? o$1 : Z$1.fromError(o$1, "Could not sign the combo quote acceptance order.");
	}
	return {
		...t,
		signature: Lt({
			domain: r,
			order: t,
			signature: s$1
		})
	};
}
var Lx = object({
	pollingIntervalMs: number().int().positive().optional(),
	rfqId: string().min(1).transform(H$2),
	timeoutMs: number().int().positive().optional()
});
async function mD(e, r) {
	Yr(e);
	let t = m(r, Lx), s = t.timeoutMs ?? gx, o = t.pollingIntervalMs ?? Ex, n = Date.now() + s;
	for (;;) {
		let i = await xd(e, { rfqId: t.rfqId });
		if (i.status === B.Filled || i.status === g$1.Confirmed) {
			if (i.txHash === void 0) throw new f(`RFQ ${i.rfqId} reached ${i.status} without a transaction hash.`);
			return {
				rfqId: i.rfqId,
				status: B.Filled,
				txHash: i.txHash
			};
		}
		if (i.status === B.Failed || i.status === B.Expired || i.status === B.Canceled) return {
			rfqId: i.rfqId,
			status: i.status,
			...i.error === void 0 ? {} : { error: i.error }
		};
		if (Date.now() >= n) throw new R$3(`Timed out after ${s}ms waiting for RFQ ${t.rfqId} to reach a terminal state.`);
		await S(o);
	}
}
var Fx = object({ rfqId: string().min(1).transform(H$2) });
function xd(e, r, t = {}) {
	let s = R$2(t);
	Yr(e);
	let o = m(r, Fx);
	return e.builderGateway.get(`${pn}/${encodeURIComponent(o.rfqId)}`, {
		...s,
		schema: De$2
	}).catch((n) => {
		throw cn(n);
	});
}
function Yr(e) {
	if (e.account.signerType === "SESSION_KEY") throw new m$1("Combos is not supported with Session Keys");
}
function un(e) {
	if (e.kind === "authorization" ? e.status === E$1.FAILED || e.status === E$1.SUPERSEDED || e.status === E$1.REPAIR_REQUIRED : e.status === c$2.FAILED) throw new v(`Session-key ${e.kind} reached terminal status ${e.status}`);
}
async function qd(e, r = {}) {
	let t = R$2(r);
	fn(e);
	let s = await e.secureClob.get("/v1/user/session-signers", {
		...t,
		schema: po$1
	});
	if (!A$4(s.wallet, e.account.wallet)) throw new f(`Session-key response wallet ${s.wallet} does not match authenticated wallet ${e.account.wallet}`);
	return s.signers.map((o) => ({
		address: b$2(o.address.toLowerCase()),
		scopes: o.scopes,
		validUntil: o.validUntil
	}));
}
var jx = [b$5.ALL];
var Wx = 15534e3;
var vd = 3e5;
var Hx = object({
	address: _t$1,
	idempotencyKey: string().trim().min(1).optional(),
	scopes: array(ot$1).min(1).default(jx)
}).superRefine((e, r) => {
	A$4(e.address, "0x0000000000000000000000000000000000000000") && r.addIssue({
		code: "custom",
		message: "Session key address must not be the zero address.",
		path: ["address"]
	}), e.scopes.includes(b$5.ALL) && e.scopes.some((t) => t !== b$5.ALL) && r.addIssue({
		code: "custom",
		message: "Session key scope ALL cannot be combined with another scope.",
		path: ["scopes"]
	});
}).transform((e) => ({
	...e,
	address: b$2(e.address.toLowerCase())
}));
async function GD(e, r) {
	if (fn(e), !e.supportsGasless) throw new m$1("Session-key authorization requires apiKey: relayerApiKey(...), builderApiKey(...), or remoteBuilderSigning(...).");
	let t = m(r, Hx), s = Math.floor(Date.now() / 1e3) + Wx, o = await j(e.signer)(Er(e, [zn(e.account.wallet, t.address, BigInt(s))])), n = {
		deadline: o.depositWalletParams.deadline,
		nonce: o.nonce,
		scopes: t.scopes,
		sessionSignerAddress: t.address,
		signature: o.signature,
		validUntil: `${s}`,
		walletAddress: e.account.wallet
	}, i = await e.relayer.post("/v1/session-signers/authorizations", {
		headers: { "Idempotency-Key": t.idempotencyKey ?? globalThis.crypto.randomUUID() },
		json: n,
		timeout: vd,
		schema: f$2
	});
	un({
		kind: "authorization",
		status: i.status
	});
	let c = await new rr(e, i).wait();
	return {
		sessionKey: await Kx(e, {
			address: t.address,
			scopes: t.scopes,
			validUntil: s
		}),
		transaction: c
	};
}
var Nx = object({
	address: _t$1,
	idempotencyKey: string().trim().min(1).optional()
}).superRefine((e, r) => {
	A$4(e.address, "0x0000000000000000000000000000000000000000") && r.addIssue({
		code: "custom",
		message: "Session key address must not be the zero address.",
		path: ["address"]
	});
}).transform((e) => ({
	...e,
	address: b$2(e.address.toLowerCase())
}));
async function $D(e, r) {
	if (fn(e), !e.supportsGasless) throw new m$1("Session-key revocation requires apiKey: relayerApiKey(...), builderApiKey(...), or remoteBuilderSigning(...).");
	let t = m(r, Nx), s = await j(e.signer)(Er(e, [jn(e.account.wallet, t.address)])), o = {
		deadline: s.depositWalletParams.deadline,
		nonce: s.nonce,
		sessionSignerAddress: t.address,
		signature: s.signature,
		walletAddress: e.account.wallet
	};
	un({
		kind: "revocation",
		status: (await e.relayer.post("/v1/session-signers/revocations", {
			headers: { "Idempotency-Key": t.idempotencyKey ?? globalThis.crypto.randomUUID() },
			json: o,
			timeout: vd,
			schema: L$1
		})).status
	}), await Gx(e, t.address);
}
async function Gx(e, r) {
	for (let t = 0; t < e.environment.relayerMaxPolls; t += 1) {
		if (!(await qd(e)).some((o) => A$4(o.address, r))) return;
		await S(e.environment.relayerPollFrequencyMs);
	}
	throw new R$3(`Timed out waiting for session key ${r} to be revoked`);
}
async function Kx(e, r) {
	for (let t = 0; t < e.environment.relayerMaxPolls; t += 1) {
		let s = (await qd(e)).find((o) => A$4(o.address, r.address) && o.validUntil === r.validUntil && $x(o.scopes, r.scopes));
		if (s !== void 0) return s;
		await S(e.environment.relayerPollFrequencyMs);
	}
	throw new R$3(`Timed out waiting for session key ${r.address} to become active`);
}
function $x(e, r) {
	let t = new Set(r);
	return new Set(e).size === t.size && e.every((s) => t.has(s));
}
function fn(e) {
	if (e.account.walletType !== A$3.DEPOSIT_WALLET) throw new m$1("Session keys can only be managed for a Deposit Wallet.");
	if (e.account.signerType !== "OWNER") throw new m$1("Session keys can only be managed by the Deposit Wallet owner.");
}
var Ad = string().trim().min(1).max(64).regex(/^[a-zA-Z0-9._:/-]+$/);
var Od = string().max(64).regex(/^[a-z0-9]+usd$/, { error: "Use a canonical lowercase USD pair such as btcusd. Slash-separated symbols and USDT pairs are not supported." });
var kd = ((t) => (t.Update = "update", t.Subscribe = "subscribe", t))(kd || {});
var Vx = discriminatedUnion("topic", [
	strictObject({
		topic: literal("prices.crypto"),
		symbols: array(Od).min(1),
		provider: _enum(kt).optional(),
		onSubscribed: custom((e) => typeof e == "function").optional()
	}),
	strictObject({
		topic: literal("prices.crypto.twap"),
		symbols: array(Od).min(1),
		provider: _enum(kt).optional(),
		onSubscribed: custom((e) => typeof e == "function").optional()
	}),
	strictObject({
		topic: literal("prices.equity"),
		symbol: Ad,
		types: array(_enum(kd)).optional(),
		provider: _enum(kt).optional(),
		onSubscribed: custom((e) => typeof e == "function").optional()
	}),
	strictObject({
		topic: literal("prices.equity.twap"),
		symbol: Ad,
		provider: _enum(kt).optional(),
		onSubscribed: custom((e) => typeof e == "function").optional()
	})
]);
function wd(e) {
	return m(e, Vx);
}
var Ld = ((Z) => (Z.Market = "market", Z.User = "user", Z.Sports = "sports", Z.Crypto = "prices.crypto", Z.Twap = "prices.crypto.twap", Z.Equity = "prices.equity", Z.EquityTwap = "prices.equity.twap", Z.Comments = "comments", Z.LegacyBinance = "prices.crypto.binance", Z.LegacyChainlink = "prices.crypto.chainlink", Z.LegacyTwap = "prices.crypto.chainlink.twap", Z.LegacyEquity = "prices.equity.pyth", Z.PerpsTrades = "perps.trades", Z.PerpsBbo = "perps.bbo", Z.PerpsBook = "perps.book", Z.PerpsCandles = "perps.candles", Z.PerpsTickers = "perps.tickers", Z.PerpsStatistics = "perps.statistics", Z))(Ld || {});
var Qx = object({ topic: _enum(Ld) });
var Jx = object({
	topic: literal("prices.crypto.chainlink.twap"),
	windowSeconds: union([literal(30), literal(60)]),
	symbols: array(string()).optional()
});
var Xx = union([object({
	topic: literal("market"),
	assetIds: array(string()),
	tokenIds: never().optional(),
	customFeatureEnabled: boolean().optional()
}), object({
	topic: literal("market"),
	assetIds: never().optional(),
	tokenIds: array(string()),
	customFeatureEnabled: boolean().optional()
})]);
async function i_(e, r) {
	let t = r.map((i) => {
		switch (m(i, Qx), i.topic) {
			case "prices.crypto":
			case "prices.crypto.twap":
			case "prices.equity":
			case "prices.equity.twap":
				if (!e.isSecureClient()) throw new m$1("This subscription requires a secure client.");
				return wd(i);
			case "prices.crypto.chainlink.twap":
				m(i, Jx);
				break;
			case "market": m(i, Xx);
		}
		return i;
	}), s = await Promise.allSettled(t.map(async (i) => eC(e, i))), o = s.flatMap((i) => i.status === "fulfilled" ? [i.value] : []), n = s.find((i) => i.status === "rejected");
	if (n?.status === "rejected") throw await Promise.allSettled(o.map((i) => i.close())), n.reason;
	return rC(o);
}
function eC(e, r$17) {
	switch (r$17.topic) {
		case "market": return e.webSockets.clobMarket.subscribe(r$17);
		case "sports": return e.webSockets.sports.subscribe(r$17);
		case "prices.crypto":
		case "prices.crypto.twap":
		case "prices.equity":
		case "prices.equity.twap":
			if (!e.isSecureClient()) throw new m$1("This subscription requires a secure client.");
			return e.webSockets.realtime.subscribe(r$17);
		case "comments":
		case "prices.crypto.binance":
		case "prices.crypto.chainlink":
		case "prices.crypto.chainlink.twap":
		case "prices.equity.pyth": return e.webSockets.rtds.subscribe(r$17);
		case "perps.trades":
		case "perps.bbo":
		case "perps.book":
		case "perps.candles":
		case "perps.tickers":
		case "perps.statistics": return e.webSockets.perpsSubscriptions.subscribe(r$17);
		case "user": return r(e.isSecureClient(), "A 'user' subscription requires a secure client instance."), e.webSockets.clobUser.subscribe(r$17);
	}
}
function rC(e) {
	let r;
	async function t() {
		r === void 0 && (r = Promise.all(e.map((o) => o.close())).then(() => {})), await r;
	}
	let s = merge(...e);
	return {
		close: t,
		[Symbol.asyncIterator]() {
			return s[Symbol.asyncIterator]();
		}
	};
}
var sC = object({ heartbeatId: string().default("") });
async function R_(e, r = {}) {
	let { heartbeatId: t } = m(r, sC);
	return e.secureClob.post("/v1/heartbeats", {
		schema: Vr$1,
		json: { heartbeat_id: t },
		retry: false
	});
}
var Ud = 12e4;
async function A_(e) {
	return Dd(e), e.combos.post("/v1/collateral-return/plan", {
		json: { wallet: e.account.wallet },
		timeout: Ud,
		schema: Le$2
	});
}
var uC = object({ plan: Qe$1 });
var Bd = 10;
var yn = "Collateral return";
async function lC(e, r$18) {
	let { plan: t } = m(r$18, uC);
	if (r(e.supportsGasless, "Collateral return execution requires a Relayer API Key or Builder API Key in the client configuration."), Dd(e), !A$4(t.wallet, e.account.wallet)) throw new m$1("The collateral return plan was created for a different wallet than the authenticated account.");
	if (t.chainId !== e.environment.chainId) throw new m$1(`The collateral return plan was created for chain ${t.chainId}, but the client is configured for chain ${e.environment.chainId}.`);
	return async function* () {
		let s = [{
			data: t.routerCall.data,
			to: t.routerCall.to,
			value: 0n
		}];
		for (let o = 0; o <= Bd; o += 1) try {
			let n = yield* mC(e, s);
			try {
				return await Md(e, t.planHash, n);
			} catch (i) {
				let c = Ts$1(i);
				if (c === void 0 || n.type !== m$3.WALLET) throw i;
				let y = yield* xs$1(e, n, s, c);
				return await Md(e, t.planHash, y);
			}
		} catch (n) {
			if (!bs(n) || o === Bd) throw n;
			await S(e.environment.relayerPollFrequencyMs);
		}
		r(false, "Expected collateral return submit retry loop to return");
	}.call(null);
}
function w_(e, r) {
	return lC(e, r).then(j(e.signer));
}
function Dd(e) {
	r(e.account.walletType === A$3.DEPOSIT_WALLET || e.account.walletType === A$3.GNOSIS_SAFE || e.account.walletType === A$3.POLY_PROXY, "Collateral return supports Deposit Wallet, Safe Wallet, and Proxy Wallet accounts");
}
function mC(e, r) {
	switch (e.account.walletType) {
		case A$3.GNOSIS_SAFE: return Cs$1(e, r, yn);
		case A$3.POLY_PROXY: return Ss(e, r, yn);
		default: return Er(e, r, yn);
	}
}
async function Md(e, r, t) {
	return new rr(e, await e.combos.post("/v1/collateral-return/submit", {
		json: {
			envelope: t,
			plan_hash: r
		},
		timeout: Ud,
		schema: b$3
	}));
}
var fC = rt.safeExtend({ metadata: V.optional() });
async function yC(e, r) {
	let t = m(r, fC), s = t.conditionId.slice(0, 60), o = Kn(e.environment.contracts.protocolV2Router, s, Number.parseInt(t.conditionId.slice(60, 64), 16), t.amount);
	return async function* () {
		return e.account.walletType === A$3.EOA ? H$1(yield {
			kind: "sendConvertTransaction",
			request: W$1(e.environment.chainId, o)
		}) : yield* await Y(e, {
			calls: [o],
			metadata: t.metadata ?? `Convert ${t.amount} for condition ${t.conditionId}`
		});
	}.call(null);
}
function K_(e, r) {
	return yC(e, r).then(j(e.signer));
}
var PC = rt.safeExtend({ metadata: V.optional() });
async function RC(e, r) {
	let t = m(r, PC), s = t.conditionId.slice(0, 60), o = $n(e.environment.contracts.protocolV2Router, s, t.amount);
	return async function* () {
		return e.account.walletType === A$3.EOA ? H$1(yield {
			kind: "sendHorizontalSplitTransaction",
			request: W$1(e.environment.chainId, o)
		}) : yield* await Y(e, {
			calls: [o],
			metadata: t.metadata ?? `HorizontalSplit ${t.amount} for event ${s}`
		});
	}.call(null);
}
function Y_(e, r) {
	return RC(e, r).then(j(e.signer));
}
var gC = rt.safeExtend({ metadata: V.optional() });
async function EC(e, r) {
	let t = m(r, gC), s = t.conditionId.slice(0, 60), o = Vn(e.environment.contracts.protocolV2Router, s, t.amount);
	return async function* () {
		return e.account.walletType === A$3.EOA ? H$1(yield {
			kind: "sendHorizontalMergeTransaction",
			request: W$1(e.environment.chainId, o)
		}) : yield* await Y(e, {
			calls: [o],
			metadata: t.metadata ?? `HorizontalMerge ${t.amount} for event ${s}`
		});
	}.call(null);
}
function J_(e, r) {
	return EC(e, r).then(j(e.signer));
}
function _d(e, r) {
	if (!y$1(e.conditionId)) throw new f(`Missing condition ID for ${r}`);
	if (!y$1(e.version)) throw new f(`Missing market version for ${r}`);
	let t = e.outcomes.yes.tokenId, s = e.outcomes.no.tokenId, o = e.outcomes.yes.positionId, n = e.outcomes.no.positionId;
	if (e.version === D.V2) {
		if (y$1(o) !== y$1(n)) throw new f(`Incomplete market position IDs for ${r}`);
		if (!y$1(o) || !y$1(n)) throw new f(`Missing market position IDs for ${r}`);
		return {
			marketId: e.id,
			conditionId: e.conditionId,
			protocol: "v2",
			outcomeIds: [o, n]
		};
	}
	if (y$1(t) !== y$1(s)) throw new f(`Incomplete market token IDs for ${r}`);
	if (y$1(t) && y$1(s)) {
		if (!y$1(e.state.negRisk)) throw new f(`Missing negative-risk flag for ${r}`);
		return {
			marketId: e.id,
			conditionId: e.conditionId,
			protocol: "ctf",
			negRisk: e.state.negRisk,
			outcomeIds: [t, s]
		};
	}
	throw new f(`Missing market token IDs for ${r}`);
}
var jd = object({
	amount: bigint().min(0n),
	conditionId: Mt,
	metadata: V.optional()
});
async function Wd(e, r) {
	let t = m(r, jd), s = await xn(e, { conditionId: t.conditionId }), o = s.protocol === "ctf" ? Hn(s.adapterAddress, e.environment.contracts.collateralToken, s.conditionId, t.amount) : cs(e.environment.contracts.protocolV2Router, s.conditionId, t.amount);
	return async function* () {
		return e.account.walletType === A$3.EOA ? H$1(yield gn(W$1(e.environment.chainId, o))) : yield* await Y(e, {
			calls: [o],
			metadata: t.metadata ?? `Split ${t.amount} positions for market ${s.marketId} (condition ${s.conditionId})`
		});
	}.call(null);
}
var Hd = object({
	amount: bigint().positive(),
	legs: array(te$2).min(1).max(50),
	metadata: V.optional()
});
async function Nd(e, r) {
	let t = m(r, Hd), s = Ws$1(t.legs), o = us(e.environment.contracts.combinatorialModule, s), n = js(s), i = cs(e.environment.contracts.protocolV2Router, n.conditionId, t.amount);
	return async function* () {
		return e.account.walletType === A$3.EOA ? (await H$1(yield gn(W$1(e.environment.chainId, o))).wait(), H$1(yield gn(W$1(e.environment.chainId, i)))) : yield* await Y(e, {
			calls: [o, i],
			metadata: t.metadata ?? `Split ${t.amount} combo positions for condition ${n.conditionId}`
		});
	}.call(null);
}
var TC = union([jd.extend({ legs: never().optional() }), Hd.extend({ conditionId: never().optional() })]);
async function xC(e, r) {
	let t = m(r, TC);
	return t.legs !== void 0 ? Nd(e, t) : Wd(e, t);
}
function C1(e, r) {
	return xC(e, r).then(j(e.signer));
}
var $d = object({
	amount: union([bigint().positive(), literal("max")]),
	conditionId: Mt,
	metadata: V.optional()
});
async function Vd(e, r) {
	let t = m(r, $d), s = await xn(e, { conditionId: t.conditionId }), o = it(await e.rpc.ethCall(nt(s.positionErc1155Address, e.account.wallet, s.outcomeIds))), n = su(s.conditionId, o, t.amount), i = s.protocol === "ctf" ? Nn(s.adapterAddress, e.environment.contracts.collateralToken, s.conditionId, n) : ds(e.environment.contracts.protocolV2Router, s.conditionId, n);
	return async function* () {
		return e.account.walletType === A$3.EOA ? H$1(yield En(W$1(e.environment.chainId, i))) : yield* await Y(e, {
			calls: [i],
			metadata: t.metadata ?? `Merge ${n} positions for market ${s.marketId} (condition ${s.conditionId})`
		});
	}.call(null);
}
var Yd = object({
	amount: union([bigint().positive(), literal("max")]),
	legs: array(te$2).min(1).max(50),
	metadata: V.optional()
});
async function Zd(e, r) {
	let t = m(r, Yd), s = Ws$1(t.legs), o = us(e.environment.contracts.combinatorialModule, s), n = js(s), i = it(await e.rpc.ethCall(nt(e.environment.contracts.positionManager, e.account.wallet, n.positionIds))), c = su(n.conditionId, i, t.amount), y = ds(e.environment.contracts.protocolV2Router, n.conditionId, c);
	return async function* () {
		return e.account.walletType === A$3.EOA ? (await H$1(yield En(W$1(e.environment.chainId, o))).wait(), H$1(yield En(W$1(e.environment.chainId, y)))) : yield* await Y(e, {
			calls: [o, y],
			metadata: t.metadata ?? `Merge ${c} combo positions for condition ${n.conditionId}`
		});
	}.call(null);
}
var CC = union([$d.extend({ legs: never().optional() }), Yd.extend({ conditionId: never().optional() })]);
async function bC(e, r) {
	let t = m(r, CC);
	return t.legs !== void 0 ? Zd(e, t) : Vd(e, t);
}
function k1(e, r) {
	return bC(e, r).then(j(e.signer));
}
var Xd = object({
	conditionId: Mt,
	marketId: never().optional(),
	amount: never().optional(),
	positionId: never().optional(),
	metadata: V.optional()
});
var eu = object({
	conditionId: never().optional(),
	marketId: Vt$3,
	amount: never().optional(),
	positionId: never().optional(),
	metadata: V.optional()
});
var IC = union([Xd, eu]);
async function qC(e, r) {
	let t = m(r, IC), s = await xn(e, t.conditionId !== void 0 ? {
		conditionId: t.conditionId,
		closed: true
	} : {
		marketId: t.marketId,
		closed: true
	}), o = await wC(e, s);
	return async function* () {
		return e.account.walletType === A$3.EOA ? yield* OC(e, o) : yield* await Y(e, {
			calls: o,
			metadata: t.metadata ?? `Redeem positions for market ${s.marketId} (condition ${s.conditionId})`
		});
	}.call(null);
}
var ru = object({
	positionId: te$2,
	conditionId: never().optional(),
	marketId: never().optional(),
	metadata: V.optional()
});
async function tu(e, r) {
	let t = m(r, ru), s = Pa(t.positionId), o = _n(await e.rpc.ethCall(Dn(e.environment.contracts.positionManager, e.account.wallet, t.positionId)));
	if (o === 0n) throw new m$1("Position has no balance to redeem");
	let n = at(e.environment.contracts.protocolV2Router, s.conditionId, s.outcomeIndex, o);
	return async function* () {
		return e.account.walletType === A$3.EOA ? H$1(yield hn(W$1(e.environment.chainId, n))) : yield* await Y(e, {
			calls: [n],
			metadata: t.metadata ?? `Redeem position ${t.positionId}`
		});
	}.call(null);
}
var vC = union([
	Xd,
	eu,
	ru
]);
async function AC(e, r) {
	let t = m(r, vC);
	return t.positionId !== void 0 ? tu(e, t) : qC(e, t);
}
function M1(e, r) {
	return AC(e, r).then(j(e.signer));
}
function gn(e) {
	return {
		kind: "sendSplitPositionTransaction",
		request: e
	};
}
function En(e) {
	return {
		kind: "sendMergePositionsTransaction",
		request: e
	};
}
function hn(e) {
	return {
		kind: "sendRedeemPositionsTransaction",
		request: e
	};
}
async function* OC(e, r$19) {
	let [t, ...s] = r$19;
	r(t !== void 0, "Expected at least one redemption call");
	let o = t;
	for (let n of s) await H$1(yield hn(W$1(e.environment.chainId, o))).wait(), o = n;
	return H$1(yield hn(W$1(e.environment.chainId, o)));
}
async function xn(e, r) {
	let t = r.conditionId !== void 0 ? `condition ${r.conditionId}` : `market ${r.marketId}`, [o] = (await Xi(e, r.conditionId !== void 0 ? {
		conditionIds: [r.conditionId],
		closed: r.closed,
		pageSize: 1
	} : {
		ids: [kC(r.marketId)],
		closed: r.closed,
		pageSize: 1
	}).firstPage()).items;
	if (o === void 0) throw new m$1(`No market found for ${t}`);
	let n = _d(o, t);
	return n.protocol === "v2" ? {
		...n,
		positionErc1155Address: e.environment.contracts.positionManager
	} : {
		...n,
		adapterAddress: n.negRisk ? e.environment.contracts.negRiskCollateralAdapter : e.environment.contracts.collateralAdapter,
		positionErc1155Address: n.negRisk ? e.environment.contracts.negRiskAdapter : e.environment.contracts.conditionalTokens
	};
}
function kC(e) {
	let r = Number(e);
	if (!Number.isInteger(r)) throw new m$1(`Market ID must be an integer, received ${e}`);
	return r;
}
async function wC(e, r$20) {
	if (r$20.protocol === "ctf") return [Gn(r$20.adapterAddress, e.environment.contracts.collateralToken, r$20.conditionId)];
	let t = it(await e.rpc.ethCall(nt(r$20.positionErc1155Address, e.account.wallet, r$20.outcomeIds)));
	if (t.length !== 2) throw new f("Expected two position balances");
	let [s, o] = t;
	r(s !== void 0, "Expected YES position balance"), r(o !== void 0, "Expected NO position balance");
	let n = [];
	if (s > 0n && n.push(at(e.environment.contracts.protocolV2Router, r$20.conditionId, 0, s)), o > 0n && n.push(at(e.environment.contracts.protocolV2Router, r$20.conditionId, 1, o)), n.length === 0) throw new m$1(`Market positions have no balance to redeem for condition ${r$20.conditionId}`);
	return n;
}
function su(e, r, t) {
	let s = LC(r);
	if (s === 0n) throw new m$1(`You have no complementary positions to merge for condition ${e}`);
	if (t === "max") return s;
	if (t > s) throw new m$1(`Requested merge amount ${t} exceeds the maximum mergeable amount ${s} for condition ${e}`);
	return t;
}
function LC(e) {
	if (e.length !== 2) throw new f("Expected two position balances");
	let [r$21, t] = e;
	return r(r$21 !== void 0, "Expected YES position balance"), r(t !== void 0, "Expected NO position balance"), r$21 < t ? r$21 : t;
}
var BC = object({
	amount: bigint(),
	metadata: V.optional(),
	recipientAddress: _t$1,
	tokenAddress: _t$1
});
async function MC(e, r) {
	let t = m(r, BC);
	return async function* () {
		return e.account.walletType === A$3.EOA ? H$1(yield UC(W$1(e.environment.chainId, ps(t.tokenAddress, t.recipientAddress, t.amount)))) : yield* await Y(e, {
			calls: [ps(t.tokenAddress, t.recipientAddress, t.amount)],
			metadata: t.metadata ?? `Transfer ${t.amount} of ${t.tokenAddress} to ${t.recipientAddress}`
		});
	}.call(null);
}
function Y1(e, r) {
	return MC(e, r).then(j(e.signer));
}
function UC(e) {
	return {
		kind: "sendErc20TransferTransaction",
		request: e
	};
}
//#endregion
//#region node_modules/@polymarket/client/dist/index.js
var dist_exports = /* @__PURE__ */ __exportAll({
	OrderSide: () => h$1,
	OrderType: () => C$2,
	accountActions: () => Ce,
	allActions: () => As,
	analyticsActions: () => Ee,
	buildHmacSignature: () => ws,
	createPublicClient: () => di,
	createSecureClient: () => Vc,
	dataActions: () => Ae,
	discoveryActions: () => ke,
	forkEnvironmentConfig: () => ja,
	perpsActions: () => we,
	production: () => Fe,
	rewardsActions: () => Te,
	rfqActions: () => vs,
	sessionKeyActions: () => Cs,
	subscriptionsActions: () => Oe,
	tradingActions: () => Es,
	walletActions: () => xe
});
object({
	POLY_BUILDER_API_KEY: string().min(1),
	POLY_BUILDER_TIMESTAMP: string().min(1),
	POLY_BUILDER_PASSPHRASE: string().min(1),
	POLY_BUILDER_SIGNATURE: string().min(1)
});
function gs(t) {
	let e = {
		chainId: t.chainId,
		name: "ClobAuthDomain",
		version: "1"
	};
	return {
		domain: e,
		message: {
			address: t.address,
			message: "This message attests that I control the given wallet",
			nonce: t.nonce ?? 0,
			timestamp: `${t.timestamp}`
		},
		primaryType: "ClobAuth",
		types: {
			EIP712Domain: extractEip712DomainTypes(e),
			ClobAuth: [
				{
					name: "address",
					type: "address"
				},
				{
					name: "timestamp",
					type: "string"
				},
				{
					name: "nonce",
					type: "uint256"
				},
				{
					name: "message",
					type: "string"
				}
			]
		}
	};
}
var Ka = "0.18.0";
function qs() {
	return `@polymarket/client@${Ka}:${Qa()}`;
}
function Qa() {
	try {
		let t = globalThis;
		if (t.Bun !== void 0) return `bun@${W(t.Bun.version)}`;
		if (t.Deno !== void 0) return `deno@${W(t.Deno.version?.deno)}`;
		if (t.process?.versions?.node !== void 0 || t.process?.release?.name === "node") return `nodejs@${W(t.process?.versions?.node)}`;
		let e = t.navigator?.userAgent;
		if (typeof e == "string") {
			for (let [s, i] of [
				["edge", /\bEdg(?:e|A|iOS)?(?:\/([\d.]+))?/],
				["chrome", /\b(?:HeadlessChrome|Chrome|Chromium|CriOS)(?:\/([\d.]+))?/],
				["firefox", /\b(?:Firefox|FxiOS)(?:\/([\d.]+))?/]
			]) {
				let o = i.exec(e);
				if (o !== null) return `${s}@${W(o[1])}`;
			}
			if (/\bSafari\//.test(e)) return `safari@${W(/\bVersion\/([\d.]+)/.exec(e)?.[1])}`;
		}
		if (t.window !== void 0) return "browser@unknown";
		if (t.self !== void 0 || typeof t.importScripts == "function") return "worker@unknown";
		if (t.navigator !== void 0) return "browser@unknown";
	} catch {}
	return "unknown@unknown";
}
function W(t) {
	return typeof t == "string" && /^[0-9][0-9A-Za-z.+_-]{0,63}$/.test(t) ? t : "unknown";
}
function Ha(t) {
	return {
		listPositions: Pv.bind(null, t),
		listComboPositions: gv.bind(null, t),
		fetchPortfolioValue: hv.bind(null, t),
		fetchTraderLeaderboardStanding: Jq.bind(null, t),
		fetchUserStats: Tv.bind(null, t),
		fetchUserPnl: Cv.bind(null, t),
		fetchUserVolume: Iv.bind(null, t),
		listActivity: vq.bind(null, t),
		listComboActivity: Oq.bind(null, t)
	};
}
function q$1(t, e = {}) {
	return e === null || typeof e != "object" || Array.isArray(e) ? e : {
		...e,
		user: e.user === void 0 ? t.account.wallet : e.user
	};
}
function Ce(t) {
	let e = Ha(t);
	return t.isPublicClient() ? e : {
		...e,
		listPositions: (r, s) => Pv(t, q$1(t, r), s),
		listComboPositions: (r, s) => gv(t, q$1(t, r), s),
		fetchPortfolioValue: (r, s) => hv(t, q$1(t, r), s),
		fetchTraderLeaderboardStanding: (r, s) => Jq(t, q$1(t, r), s),
		fetchUserStats: (r, s) => Tv(t, q$1(t, r), s),
		fetchUserPnl: (r, s) => Cv(t, q$1(t, r), s),
		fetchUserVolume: (r, s) => Iv(t, q$1(t, r), s),
		listActivity: (r, s) => vq(t, q$1(t, r), s),
		listComboActivity: (r, s) => Oq(t, q$1(t, r), s),
		listAccountTrades: ki.bind(null, t),
		fetchNotifications: XI.bind(null, t),
		dropNotifications: rq.bind(null, t),
		fetchClosedOnlyMode: NI.bind(null, t)
	};
}
function Ee(t) {
	return {
		listBuilderTrades: Kv.bind(null, t),
		listBuilderLeaderboard: Kq.bind(null, t),
		fetchBuilderVolume: Vq.bind(null, t),
		listTraderLeaderboard: Zq.bind(null, t),
		listBiggestWinners: ev.bind(null, t)
	};
}
function Ae(t) {
	return {
		fetchTokenReferences: aL.bind(null, t),
		fetchEventLiveVolume: iO.bind(null, t),
		fetchResolutions: oO.bind(null, t),
		fetchMidpoint: nA.bind(null, t),
		fetchMidpoints: aA.bind(null, t),
		fetchPrice: PA.bind(null, t),
		fetchPrices: gA.bind(null, t),
		fetchOrderBook: Rt.bind(null, t),
		fetchOrderBooks: SA.bind(null, t),
		fetchSpread: xA.bind(null, t),
		fetchSpreads: bA.bind(null, t),
		fetchLastTradePrice: qA.bind(null, t),
		fetchLastTradePrices: AA.bind(null, t),
		listPriceHistory: BO.bind(null, t),
		estimateMarketPrice: hk.bind(null, t),
		fetchOpenInterest: UO.bind(null, t),
		listMarketHolders: LO.bind(null, t),
		listTrades: Iq.bind(null, t)
	};
}
function ke(t) {
	return {
		listEvents: JA.bind(null, t),
		fetchEvent: eO.bind(null, t),
		fetchEventTags: tO.bind(null, t),
		listMarkets: Xi.bind(null, t),
		listComboMarkets: qO.bind(null, t),
		fetchMarket: AO.bind(null, t),
		fetchMarketTags: kO.bind(null, t),
		listSeries: XL.bind(null, t),
		fetchSeries: rF.bind(null, t),
		listMarketClarifications: LL.bind(null, t),
		listTags: hF.bind(null, t),
		fetchTag: TF.bind(null, t),
		fetchRelatedTags: CF.bind(null, t),
		fetchRelatedTagResources: IF.bind(null, t),
		search: qb.bind(null, t),
		listSports: aF.bind(null, t),
		fetchSportsMarketTypes: cF.bind(null, t),
		listTeams: UF.bind(null, t),
		fetchPublicProfile: WL.bind(null, t),
		listComments: gL.bind(null, t),
		fetchCommentsById: hL.bind(null, t),
		listCommentsByUserAddress: TL.bind(null, t)
	};
}
function we(t) {
	let e = {
		fetchPerpsPositionSnapshots: uB.bind(null, t),
		fetchPerpsRegistration: KU.bind(null, t),
		fetchPerpsBuilderStatus: rB.bind(null, t),
		fetchPerpsBook: lU.bind(null, t),
		fetchPerpsFees: hU.bind(null, t),
		fetchPerpsInstruments: aU.bind(null, t),
		fetchPerpsTicker: cU.bind(null, t),
		fetchPerpsTickers: dT.bind(null, t),
		listPerpsCandles: fU.bind(null, t),
		listPerpsFundingHistory: PU.bind(null, t),
		listPerpsTrades: gU.bind(null, t)
	};
	return t.isSecureClient() ? {
		...e,
		depositToPerps: (r) => AU(t, r),
		openPerpsSession: (r) => qU(t, r),
		revokePerpsCredentials: (r) => vU(t, r),
		transferPerpsCollateral: kU.bind(null, t),
		withdrawFromPerps: (r) => OU(t, r)
	} : e;
}
function _a(t) {
	return {
		fetchCurrentRebates: UA.bind(null, t),
		listRewardMarkets: BA.bind(null, t),
		listCurrentRewards: kA.bind(null, t),
		listMarketRewards: LA.bind(null, t)
	};
}
function Te(t) {
	let e = _a(t);
	return t.isPublicClient() ? e : {
		...e,
		fetchOrderScoring: nq.bind(null, t),
		fetchOrdersScoring: aq.bind(null, t),
		listUserEarningsForDay: cq.bind(null, t),
		fetchTotalEarningsForUserForDay: uq.bind(null, t),
		listUserEarningsAndMarketsConfig: mq.bind(null, t),
		fetchRewardPercentages: yq.bind(null, t)
	};
}
function vs(t) {
	return {
		openRfqSession() {
			return aD(t);
		},
		requestComboQuote(e) {
			return cD(t, e);
		},
		acceptComboQuote(e) {
			return uD(t, e);
		},
		waitForComboFill(e) {
			return mD(t, e);
		}
	};
}
function Cs(t) {
	return {
		authorizeSessionKey: GD.bind(null, t),
		fetchSessionKeys: qd.bind(null, t),
		revokeSessionKey: $D.bind(null, t)
	};
}
function Oe(t) {
	return t.isSecureClient() ? { subscribe(e) {
		return i_(t, e);
	} } : { subscribe(e) {
		return i_(t, e);
	} };
}
function Es(t) {
	return {
		sendOrderHeartbeat: R_.bind(null, t),
		createMarketOrder: MR.bind(null, t),
		placeMarketOrder: Y0.bind(null, t),
		createLimitOrder: UR.bind(null, t),
		placeLimitOrder: J0.bind(null, t),
		postOrder: Ct(t),
		postOrders: kk(t),
		waitForOrderFillSettlement: Jw.bind(null, t),
		cancelOrder: ZO.bind(null, t),
		cancelOrders: JO.bind(null, t),
		cancelWalletOrders: ek.bind(null, t),
		cancelAllWalletOrders: tk.bind(null, t),
		cancelAll: ok.bind(null, t),
		cancelMarketOrders: ik.bind(null, t),
		listOpenOrders: KI.bind(null, t),
		listWalletOpenOrders: VI.bind(null, t),
		fetchOrder: ZI.bind(null, t)
	};
}
function za(t) {
	return { fetchTradingApprovalsState: I0.bind(null, t) };
}
function xe(t) {
	let e = za(t);
	return t.isPublicClient() ? e : {
		...e,
		fetchTradingApprovalsState: (r) => I0(t, { user: t.account.wallet }, r),
		setupTradingApprovals: v0.bind(null, t),
		approveErc20: Ja.bind(null, t),
		approveErc1155ForAll: Xa.bind(null, t),
		transferErc20: Y1.bind(null, t),
		convert: K_.bind(null, t),
		prepareConvert: yC.bind(null, t),
		horizontalSplit: Y_.bind(null, t),
		prepareHorizontalSplit: RC.bind(null, t),
		horizontalMerge: J_.bind(null, t),
		prepareHorizontalMerge: EC.bind(null, t),
		splitPosition: C1.bind(null, t),
		mergePositions: k1.bind(null, t),
		redeemPositions: M1.bind(null, t),
		planCollateralReturn: A_.bind(null, t),
		executeCollateralReturnPlan: w_.bind(null, t)
	};
}
function As(t) {
	return t.isSecureClient() ? {
		...Ce(t),
		...Ee(t),
		...Ae(t),
		...ke(t),
		...we(t),
		...Te(t),
		...vs(t),
		...Cs(t),
		...Oe(t),
		...Es(t),
		...xe(t)
	} : {
		...Ce(t),
		...Ee(t),
		...Ae(t),
		...ke(t),
		...we(t),
		...Te(t),
		...Oe(t),
		...xe(t)
	};
}
var Fe = {
	name: "production",
	chainId: 137,
	rpc: "https://polygon.drpc.org",
	walletDerivation: {
		depositWalletFactory: b$2("0x00000000000Fb5C9ADea0298D729A0CB3823Cc07"),
		depositWalletBeacon: b$2("0x7A18EDfe055488A3128f01F563e5B479D92ffc3a"),
		depositWalletImplementation: b$2("0x58CA52ebe0DadfdF531Cde7062e76746de4Db1eB"),
		proxyFactory: b$2("0xaB45c5A4B0c941a2F231C04C3f49182e1A254052"),
		proxyImplementation: b$2("0x44e999d5c2F66Ef0861317f9A4805AC2e90aEB4f"),
		safeFactory: b$2("0xaacFeEa03eb1561C4e67d661e40682Bd20E3541b"),
		safeInitCodeHash: "0x2bce2127ff07fb632d16c8347c4ebf501f4841168bed00d9e6ef715ddb6fcecf"
	},
	contracts: {
		collateralToken: b$2("0xC011a7E12a19f7B1f670d46F03B03f3342E82DFB"),
		conditionalTokens: b$2("0x4D97DCd97eC945f40cF65F87097ACe5EA0476045"),
		negRiskAdapter: b$2("0xd91E80cF2E7be2e162c6513ceD06f1dD0dA35296"),
		collateralAdapter: b$2("0xAdA100Db00Ca00073811820692005400218FcE1f"),
		negRiskCollateralAdapter: b$2("0xadA2005600Dec949baf300f4C6120000bDB6eAab"),
		standardExchange: b$2("0xE111180000d2663C0091e4f400237545B87B996B"),
		negRiskExchange: b$2("0xe2222d279d744050d28e00520010520000310F59"),
		exchangeV3: b$2("0xe3333700cA9d93003F00f0F71f8515005F6c00Aa"),
		protocolV2Router: b$2("0x12121212006e4CD160D18e3f00711DA5c3372600"),
		binaryModule: b$2("0x1000008dD9001B968442c1000017eaE6E0dA00Ba"),
		negRiskModule: b$2("0x200000900045e3B6259600682756002200028933"),
		combinatorialModule: b$2("0x30000034706c7d8e12009dab006be20000c031a8"),
		positionManager: b$2("0x006F54F7f9A22e0000CC2AB60031000000ae9fEF"),
		autoRedeemOperator: b$2("0xa1200000d0002264C9a1698e001292D00E1b00af"),
		safeMultisend: b$2("0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761"),
		relayHub: b$2("0xD216153c06E857cD7f72665E0aF1d7D82172F494"),
		perpsDepositContract: b$2("0xDCa4af75705dbB50f62437045afF9921947917d2")
	},
	predictions: { rest: "https://api.defi.polymarket.com" },
	clob: {
		rest: "https://clob.polymarket.com",
		market: { ws: "wss://ws-subscriptions-clob.polymarket.com/ws/market" },
		user: { ws: "wss://ws-subscriptions-clob.polymarket.com/ws/user" }
	},
	relayer: { rest: "https://relayer-v2.polymarket.com" },
	gamma: { rest: "https://gamma-api.polymarket.com" },
	data: { rest: "https://data-api.polymarket.com" },
	combos: {
		rest: "https://combos-rfq-api.polymarket.com",
		ws: "wss://combos-rfq-gateway-quoter.polymarket.com/ws/rfq",
		builderGateway: { rest: "https://combos-rfq-gateway-builder.polymarket.com" },
		collateralReturn: { rest: "https://combos-rfq-collateral-return.polymarket.com" }
	},
	perps: {
		rest: "https://api.perpetuals.polymarket.com",
		ws: "wss://ws.perpetuals.polymarket.com/v1/ws"
	},
	realtime: { ws: "wss://ws-live-v2.polymarket.com/ws" },
	rtds: { ws: "wss://ws-live-data.polymarket.com" },
	sports: { ws: "wss://sports-api.polymarket.com/ws" },
	relayerMaxPolls: 100,
	relayerPollFrequencyMs: 2e3
};
function ja(t, e = Fe) {
	return {
		...e,
		...t,
		walletDerivation: {
			...e.walletDerivation,
			...t.walletDerivation
		},
		contracts: {
			...e.contracts,
			...t.contracts
		},
		clob: {
			...A$1(e.clob, t.clob),
			market: U(e.clob.market, t.clob?.market),
			user: U(e.clob.user, t.clob?.user)
		},
		predictions: A$1(e.predictions, t.predictions),
		relayer: A$1(e.relayer, t.relayer),
		gamma: A$1(e.gamma, t.gamma),
		data: A$1(e.data, t.data),
		combos: {
			...ks(e.combos, t.combos),
			builderGateway: A$1(e.combos.builderGateway, t.combos?.builderGateway),
			collateralReturn: A$1(e.combos.collateralReturn, t.combos?.collateralReturn)
		},
		perps: ks(e.perps, t.perps),
		realtime: U(e.realtime, t.realtime),
		rtds: U(e.rtds, t.rtds),
		sports: U(e.sports, t.sports)
	};
}
function A$1(t, e) {
	return {
		...t,
		...e,
		headers: Me(t.headers, e?.headers)
	};
}
function U(t, e) {
	return {
		...t,
		...e,
		headers: Me(t.headers, e?.headers)
	};
}
function ks(t, e) {
	return {
		...t,
		...e,
		headers: Me(t.headers, e?.headers)
	};
}
function Me(t, e) {
	if (!(t === void 0 && e === void 0)) return {
		...t,
		...e
	};
}
ja({
	name: "preproduction",
	predictions: { rest: "https://api-defi-staging.polymarket.dev" },
	clob: { rest: "https://clob-preprod-int-v2.polymarket.com" },
	data: { rest: "https://data-api-preprod-int.polymarket.com" },
	gamma: { rest: "https://gamma-api-preprod-int.polymarket.com" },
	relayer: { rest: "https://relayer-v2-preprod-int.polymarket.com" }
});
async function ws(t, e, r, s, i) {
	let o = `${e}${r}${s}`;
	i !== void 0 && (o += i);
	let n = await globalThis.crypto.subtle.importKey("raw", Va(t), {
		name: "HMAC",
		hash: "SHA-256"
	}, false, ["sign"]);
	return $a(Na(await globalThis.crypto.subtle.sign("HMAC", n, new TextEncoder().encode(o))));
}
function Va(t) {
	let e = t.replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+/=]/g, ""), r = atob(e), s = new Uint8Array(r.length);
	for (let i = 0; i < r.length; i += 1) s[i] = r.charCodeAt(i);
	return s.buffer;
}
function Na(t) {
	let e = new Uint8Array(t), r = "";
	for (let s of e) r += String.fromCharCode(s);
	return btoa(r);
}
function $a(t) {
	return t.replace(/\+/g, "-").replace(/\//g, "_");
}
function P(t, e) {
	let r;
	return {
		close: () => (r === void 0 && (r = Promise.resolve(t.return()).then(() => e())), r),
		[Symbol.asyncIterator]() {
			return t[Symbol.asyncIterator]();
		}
	};
}
var R$1 = class {
	#e = /* @__PURE__ */ new Set();
	#r;
	constructor(e) {
		this.#r = e?.deriveServerState ?? (() => {});
	}
	add(e, r = {}) {
		let s = { queue: pushable({ objectMode: true }) };
		r.matches !== void 0 && (s.matches = r.matches);
		let i = {
			subscription: e,
			subscriber: s
		};
		return {
			change: this.#t(i),
			entry: i
		};
	}
	#t(e) {
		let r = this.serverState();
		return this.#e.add(e), {
			before: r,
			after: this.serverState()
		};
	}
	remove(e) {
		let r = this.serverState();
		return this.#e.delete(e), e.subscriber.queue.end(), {
			before: r,
			after: this.serverState()
		};
	}
	dispatch(e) {
		for (let { subscriber: r } of this.#e) (r.matches === void 0 || r.matches(e)) && r.queue.push(e);
	}
	hasActiveSubscriptions() {
		return this.#e.size > 0;
	}
	endAll(e) {
		for (let { subscriber: r } of this.#e) r.queue.end(e);
		this.#e.clear();
	}
	serverState() {
		return this.#r(this.#e);
	}
};
function Ie(t, e, r) {
	let s = N(r.assetsIds, e.assetsIds), i = N(e.assetsIds, r.assetsIds);
	s.length > 0 && t(Ts(s, r.customFeatureEnabled));
	let o = r.assetsIds[0];
	s.length === 0 && e.customFeatureEnabled !== r.customFeatureEnabled && o !== void 0 && t(Ts([o], r.customFeatureEnabled)), i.length > 0 && t(Ya(i));
}
function Le(t, e, r) {
	if (r.includeAllMarkets) {
		!e.includeAllMarkets && e.markets.length > 0 && t(xs(e.markets));
		return;
	}
	if (e.includeAllMarkets) {
		r.markets.length > 0 && t(Os(r.markets));
		return;
	}
	let s = N(r.markets, e.markets), i = N(e.markets, r.markets);
	s.length > 0 && t(Os(s)), i.length > 0 && t(xs(i));
}
function Fs(t) {
	let e = /* @__PURE__ */ new Set(), r = false;
	for (let { subscription: s } of t) {
		for (let i of s.assetIds ?? s.tokenIds) e.add(i);
		r ||= s.customFeatureEnabled === true;
	}
	return {
		assetsIds: Array.from(e),
		customFeatureEnabled: r
	};
}
function Ms(t) {
	let e = false, r = /* @__PURE__ */ new Set();
	for (let { subscription: s } of t) {
		if (Us(s)) {
			e = true;
			continue;
		}
		for (let i of s.markets ?? []) r.add(i);
	}
	return {
		includeAllMarkets: e,
		markets: e ? [] : Array.from(r)
	};
}
function Is(t) {
	return {
		assets_ids: t.assetsIds,
		custom_feature_enabled: t.customFeatureEnabled,
		type: "market"
	};
}
function Ts(t, e) {
	return {
		assets_ids: t,
		custom_feature_enabled: e,
		operation: "subscribe"
	};
}
function Ya(t) {
	return {
		assets_ids: t,
		operation: "unsubscribe"
	};
}
function Ls(t, e) {
	let r = {
		auth: {
			apiKey: e.key,
			passphrase: e.passphrase,
			secret: e.secret
		},
		type: "user"
	};
	return t.includeAllMarkets || (r.markets = t.markets), r;
}
function Os(t) {
	return {
		markets: t,
		operation: "subscribe"
	};
}
function xs(t) {
	return {
		markets: t,
		operation: "unsubscribe"
	};
}
function Bs(t) {
	let e = t.assetIds ?? t.tokenIds;
	return (r) => {
		switch (r.type) {
			case "price_change": return r.payload.priceChanges.some((s) => e.includes(s.assetId));
			case "new_market": return t.customFeatureEnabled === true;
			case "market_resolved": return t.customFeatureEnabled === true && (r.payload.assetIds ?? []).some((s) => e.includes(s));
			case "best_bid_ask": return t.customFeatureEnabled === true && e.includes(r.payload.assetId);
			default: return e.includes(r.payload.assetId);
		}
	};
}
function Ws(t) {
	if (Us(t)) return () => true;
	let e = new Set((t.markets ?? []).map((r) => r.toLowerCase()));
	return (r) => e.has(r.payload.market.toLowerCase());
}
function Us(t) {
	return (t.markets?.length ?? 0) === 0;
}
function N(t, e) {
	let r = new Set(e);
	return t.filter((s) => !r.has(s));
}
var k = class {
	#e;
	#r;
	#t;
	#n = new Vt({ heartbeat: new xc$1() });
	#a = new $t();
	#s = new R$1({ deriveServerState: Fs });
	constructor(e) {
		this.#e = e.headers, this.#r = e.url;
	}
	async subscribe(e) {
		let { change: r, entry: s } = this.#s.add(e, { matches: Bs(e) });
		return await this.#i(s, r), P(s.subscriber.queue, () => this.#o(s));
	}
	async #i(e, r) {
		let { before: s, after: i } = r;
		try {
			(await this.#c()).reusedOpenSocket && Ie((n) => this.#n.send(n), s, i);
		} catch (o) {
			throw await this.#o(e), o;
		}
	}
	async #o(e) {
		let { before: r, after: s } = this.#s.remove(e);
		if (!this.#s.hasActiveSubscriptions()) {
			await this.close();
			return;
		}
		Ie((i) => this.#n.send(i), r, s);
	}
	async close() {
		this.#t === void 0 && (this.#t = this.#u().finally(() => {
			this.#t = void 0;
		})), await this.#t;
	}
	async #u() {
		this.#a.stop(), this.#s.endAll(), await this.#n.close();
	}
	#c() {
		return this.#n.connect({
			onConnectionLost: () => this.#l(),
			onError: () => this.#m(),
			onMessage: (e) => this.#d(e),
			onOpen: () => this.#p(),
			headers: this.#e,
			url: this.#r
		});
	}
	#p() {
		this.#a.resetBackoff(), this.#f();
	}
	#d(e) {
		let r = Array.isArray(e) ? e : [e];
		for (let s of r) {
			let i = un$2.safeParse(s);
			i.success && this.#s.dispatch(i.data);
		}
	}
	#l() {
		this.#s.hasActiveSubscriptions() && this.#h();
	}
	#m() {}
	#f() {
		this.#n.send(Is(this.#s.serverState()));
	}
	#h() {
		this.#a.schedule({
			reconnect: () => this.#c(),
			shouldReconnect: () => this.#s.hasActiveSubscriptions()
		});
	}
};
var O = class {
	#e;
	#r;
	#t;
	#n;
	#a = new Vt({ heartbeat: new xc$1() });
	#s = new $t();
	#i = new R$1({ deriveServerState: Ms });
	constructor(e) {
		this.#e = e.credentials, this.#r = e.headers, this.#t = e.url;
	}
	async subscribe(e) {
		let { change: r, entry: s } = this.#i.add(e, { matches: Ws(e) });
		return await this.#o(s, r), P(s.subscriber.queue, () => this.#u(s));
	}
	async #o(e, r) {
		let { before: s, after: i } = r;
		try {
			(await this.#p()).reusedOpenSocket && Le((n) => this.#a.send(n), s, i);
		} catch (o) {
			throw await this.#u(e), o;
		}
	}
	async #u(e) {
		let { before: r, after: s } = this.#i.remove(e);
		if (!this.#i.hasActiveSubscriptions()) {
			await this.close();
			return;
		}
		Le((i) => this.#a.send(i), r, s);
	}
	async close() {
		this.#n === void 0 && (this.#n = this.#c().finally(() => {
			this.#n = void 0;
		})), await this.#n;
	}
	async #c() {
		this.#s.stop(), this.#i.endAll(), await this.#a.close();
	}
	#p() {
		return this.#a.connect({
			onConnectionLost: () => this.#m(),
			onError: () => this.#f(),
			onMessage: (e) => this.#l(e),
			onOpen: (e) => this.#d(e),
			prepare: () => this.#e,
			headers: this.#r,
			url: this.#t
		});
	}
	#d(e) {
		this.#s.resetBackoff(), this.#h(e);
	}
	#l(e) {
		let r = Array.isArray(e) ? e : [e];
		for (let s of r) {
			let i = yn$2.safeParse(s);
			i.success && this.#i.dispatch(i.data);
		}
	}
	#m() {
		this.#i.hasActiveSubscriptions() && this.#y();
	}
	#f() {}
	#h(e) {
		this.#a.send(Ls(this.#i.serverState(), e));
	}
	#y() {
		this.#s.schedule({
			reconnect: () => this.#p(),
			shouldReconnect: () => this.#i.hasActiveSubscriptions()
		});
	}
};
var x = class {
	#e;
	#r;
	#t;
	#n;
	#a;
	#s = /* @__PURE__ */ new Set();
	#i = /* @__PURE__ */ new Set();
	#o = /* @__PURE__ */ new Set();
	#u = false;
	constructor(e) {
		this.#e = e.chainId, this.#r = e.fetch, this.#t = e.headers, this.#n = e.restUrl, this.#a = e.wsUrl;
	}
	connect(e, r, s, i) {
		if (this.#u) return Promise.reject(new E("Perps session manager has been shut down."));
		let o = new td({
			builderAttribution: r,
			approveBuilderFee: s,
			includeBuilderFills: i,
			chainId: this.#e,
			credentials: e,
			fetch: this.#r,
			headers: this.#t,
			onClose: (a) => this.#c(a),
			restUrl: this.#n,
			wsUrl: this.#a
		});
		this.#i.add(o);
		let n;
		return n = (async () => {
			try {
				if (await o.connect(), this.#u) throw await o.close(), new E("Perps session manager has been shut down.");
				return this.#s.add(o), o;
			} catch (a) {
				throw await o.close(), a;
			} finally {
				this.#o.delete(n), this.#i.delete(o);
			}
		})(), this.#o.add(n), n;
	}
	async shutdown() {
		this.#u = true;
		let e = Array.from(this.#s), r = Array.from(this.#i), s = Array.from(this.#o);
		this.#s.clear(), this.#i.clear(), this.#o.clear(), await Promise.allSettled([
			...e.map((i) => i.close()),
			...r.map((i) => i.close()),
			...s.map((i) => i.catch(() => {}))
		]).then(() => {});
	}
	#c(e) {
		this.#s.delete(e), this.#i.delete(e);
	}
};
var w = class {
	#e;
	#r;
	#t;
	#n = 1;
	#a = new Vt({ heartbeat: new Gt() });
	#s = new $t();
	#i = new R$1({ deriveServerState: ec });
	constructor(e) {
		this.#e = e.headers, this.#r = e.url;
	}
	async subscribe(e) {
		let { change: r, entry: s } = this.#i.add(e, { matches: rc(e) });
		return await this.#o(s, r), P(s.subscriber.queue, () => this.#u(s));
	}
	async #o(e, r) {
		try {
			(await this.#p()).reusedOpenSocket && (this.#h(Ds(r.before, r.after)), this.#y(Ks(r.before, r.after)));
		} catch (s) {
			throw await this.#u(e), s;
		}
	}
	async #u(e) {
		let { before: r, after: s } = this.#i.remove(e);
		this.#h(Ds(r, s)), this.#y(Ks(r, s)), this.#i.hasActiveSubscriptions() || await this.close();
	}
	async close() {
		this.#t === void 0 && (this.#t = this.#c().finally(() => {
			this.#t = void 0;
		})), await this.#t;
	}
	async #c() {
		this.#s.stop(), this.#i.endAll(), await this.#a.close();
	}
	#p() {
		return this.#a.connect({
			onConnectionLost: () => this.#m(),
			onError: () => this.#f(),
			onMessage: (e) => this.#l(e),
			onOpen: () => this.#d(),
			headers: this.#e,
			url: this.#r
		});
	}
	#d() {
		this.#s.resetBackoff(), this.#h(Array.from(this.#i.serverState()));
	}
	#l(e) {
		let r = xn$1.safeParse(e);
		r.success && this.#i.dispatch(r.data);
	}
	#m() {
		this.#i.hasActiveSubscriptions() && this.#S();
	}
	#f() {}
	#h(e) {
		e.length !== 0 && this.#a.send(this.#b("sub", e));
	}
	#y(e) {
		e.length !== 0 && this.#a.send(this.#b("unsub", e));
	}
	#b(e, r) {
		return {
			id: this.#n++,
			req: e,
			chs: r
		};
	}
	#S() {
		this.#s.schedule({
			reconnect: () => this.#p(),
			shouldReconnect: () => this.#i.hasActiveSubscriptions()
		});
	}
};
function ec(t) {
	let e = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), i = false, o = false;
	for (let { subscription: n } of t) switch (n.topic) {
		case "perps.tickers":
			n.instrumentId === void 0 ? i = true : r.add(n.instrumentId);
			break;
		case "perps.statistics":
			n.instrumentId === void 0 ? o = true : s.add(n.instrumentId);
			break;
		default: e.add(tc(n));
	}
	if (i) e.add("tickers::all");
	else for (let n of r) e.add(`tickers::${n}`);
	if (o) e.add("statistics::all");
	else for (let n of s) e.add(`statistics::${n}`);
	return e;
}
function Ds(t, e) {
	return Array.from(e).filter((r) => !t.has(r));
}
function Ks(t, e) {
	return Array.from(t).filter((r) => !e.has(r));
}
function tc(t) {
	switch (t.topic) {
		case "perps.trades": return `trades::${t.instrumentId}`;
		case "perps.bbo": return `bbo::${t.instrumentId}`;
		case "perps.book": return `book::${t.instrumentId}`;
		case "perps.candles": return `klines::${t.instrumentId}::${t.interval}`;
		case "perps.tickers": return t.instrumentId === void 0 ? "tickers::all" : `tickers::${t.instrumentId}`;
		case "perps.statistics": return t.instrumentId === void 0 ? "statistics::all" : `statistics::${t.instrumentId}`;
		default: r(false, `Unknown Perps topic: ${String(t)}`);
	}
}
function rc(t) {
	switch (t.topic) {
		case "perps.trades": return (e) => e.topic === "perps.trades" && e.channel === `trades::${t.instrumentId}`;
		case "perps.bbo":
		case "perps.book": return (e) => e.topic === t.topic && e.payload.instrumentId === t.instrumentId;
		case "perps.candles": return (e) => e.topic === "perps.candles" && e.payload.instrumentId === t.instrumentId && e.payload.interval === t.interval;
		case "perps.tickers":
		case "perps.statistics": return (e) => e.topic === t.topic && (t.instrumentId === void 0 || e.payload.instrumentId === t.instrumentId);
		default: r(false, `Unknown Perps topic: ${String(t)}`);
	}
}
function Hs(t) {
	let e = "symbol" in t ? [t.symbol.toLowerCase()] : t.symbols, { provider: r } = t;
	return e.map((s) => t.topic === "prices.crypto.twap" || t.topic === "prices.equity.twap" ? {
		key: JSON.stringify([
			t.topic,
			s,
			60,
			r
		]),
		topic: t.topic,
		symbol: s,
		windowSeconds: 60,
		provider: r
	} : {
		key: JSON.stringify([
			t.topic,
			s,
			r
		]),
		topic: t.topic,
		symbol: s,
		provider: r
	});
}
function _s(t, e) {
	return Math.random() * (t === 4003 ? 1e4 : Math.min(1e3 * 2 ** e, 3e4));
}
var G = class {
	#e;
	#r = new $t();
	#t = /* @__PURE__ */ new Map();
	#n = [];
	#a;
	#s;
	#i = false;
	#o = false;
	#u = false;
	#c = false;
	#p;
	#d = 0;
	#l = 64;
	#m = Number.NEGATIVE_INFINITY;
	constructor(e) {
		this.#e = e;
	}
	get size() {
		return this.#t.size;
	}
	has(e) {
		return this.#t.has(e);
	}
	get closed() {
		return this.#o;
	}
	get keyTarget() {
		return Date.now() - this.#m >= 6e4 ? 64 : this.#l;
	}
	add(e, r) {
		clearTimeout(this.#s);
		let s = this.#t.get(e.key);
		if (s === void 0) {
			let { promise: i, resolve: o, reject: n } = Promise.withResolvers();
			i.catch(() => {}), s = {
				subscription: e,
				listeners: /* @__PURE__ */ new Set(),
				ready: i,
				resolve: o,
				reject: n,
				subscribed: false,
				accepted: false
			}, this.#t.set(e.key, s), this.#i && this.#y("subscribe", [s]);
		}
		return s.listeners.add(r), s.confirmation !== void 0 && r.subscribed?.({ ...s.confirmation }), s.snapshot !== void 0 && r.event(s.snapshot), !this.#i && !this.#c && this.#p === void 0 && !this.#r.isScheduled && this.#f(), ic(s.ready);
	}
	remove(e, r) {
		let s = this.#t.get(e);
		s !== void 0 && (s.listeners.delete(r), !(s.listeners.size > 0) && (this.#t.delete(e), s.reject(new E("Realtime subscription closed.")), this.#i && this.#y("unsubscribe", [s]), this.#t.size === 0 && (this.#s = v$1(() => {
			this.close();
		}, 1e3))));
	}
	#f() {
		if (this.#o || this.#c) return Promise.resolve();
		if (this.#p !== void 0) return this.#p;
		let e = this.#h().catch((r) => {
			this.#C([...this.#t.values()].filter((s) => !s.accepted), E.fromError(r));
		}).finally(() => {
			this.#p === e && (this.#p = void 0), this.#i || this.#v(1006);
		});
		return this.#p = e, e;
	}
	async #h() {
		let e = this.#d;
		if (await this.#e.open({
			subscribed: (r, s) => this.#P(r, s),
			event: (r) => this.#g(r),
			dropped: () => this.#q(),
			disconnected: (r) => this.#k(r)
		}), !(this.#o || e !== this.#d)) try {
			if (await this.#e.authorize(), this.#o || e !== this.#d) return;
			this.#i = !0, this.#y("subscribe", [...this.#t.values()]);
		} catch (r) {
			if (this.#o || e !== this.#d) return;
			r instanceof i && r.code !== Pt.AuthUnavailable ? this.#A(r) : await this.#E(1006);
		}
	}
	#y(e, r) {
		if (r.length === 0) return;
		let s = this.#n.at(-1);
		s?.op === e ? s.keys.push(...r) : this.#n.push({
			op: e,
			keys: r
		}), this.#b();
	}
	#b() {
		this.#a !== void 0 || this.#u || !this.#i || this.#o || (this.#a = v$1(() => {
			this.#a = void 0, this.#S();
		}, 10));
	}
	async #S() {
		if (!this.#i || this.#o) return;
		let e = this.#n.shift();
		if (e === void 0) return;
		let r = [...new Set(e.keys)].filter((i) => e.op === "unsubscribe" || this.#t.get(i.subscription.key) === i);
		if (r.length === 0) {
			this.#b();
			return;
		}
		let s = this.#d;
		this.#u = true;
		try {
			let i = await this.#e.change(e.op, r.map(({ subscription: o }) => o));
			if (s !== this.#d || this.#o) return;
			if (e.op === "unsubscribe" && i.length > 0) {
				let o = i[0];
				if (o !== void 0) throw o.error;
			}
			if (e.op === "subscribe") {
				this.#r.resetBackoff();
				let o = new Set(i.map((n) => n.key));
				for (let n of r) o.has(n.subscription.key) || (n.subscribed = !0, n.accepted = !0, n.resolve());
				for (let { key: n, error: a } of i) {
					let p = r.find((d) => d.subscription.key === n);
					p !== void 0 && this.#C([p], a, !1);
				}
			}
		} catch (i$1) {
			if (s !== this.#d || this.#o) return;
			i$1 instanceof i && e.op === "subscribe" ? this.#C(r, i$1) : await this.#E(1006);
		} finally {
			this.#u = false, this.#b();
		}
	}
	#P(e, r) {
		let s = this.#t.get(e.key);
		if (s?.subscription === e) {
			s.confirmation = { ...r };
			for (let i of [...s.listeners]) i.subscribed?.({ ...r });
		}
	}
	#g(e) {
		for (let r of this.#t.values()) {
			let s = r.subscription;
			if (s.topic !== e.topic) continue;
			let i = e.payload;
			if (i.symbol.toLowerCase() === s.symbol && !((s.topic === "prices.crypto.twap" || s.topic === "prices.equity.twap") && (!("windowSeconds" in i) || i.windowSeconds !== s.windowSeconds))) {
				r.snapshot = oc(r.snapshot, e);
				for (let o of r.listeners) o.event(e);
			}
		}
	}
	#q() {
		let e = Date.now();
		e - this.#m < 5e3 || (this.#l = Math.max(1, Math.floor(this.keyTarget / 2)), this.#m = e);
	}
	#R() {
		this.#d++, this.#i = false, this.#n = [], clearTimeout(this.#a), this.#a = void 0;
		for (let e of this.#t.values()) {
			if (e.snapshot = void 0, e.confirmation = void 0, !e.subscribed) continue;
			let { promise: r, resolve: s, reject: i } = Promise.withResolvers();
			r.catch(() => {}), e.ready = r, e.resolve = s, e.reject = i, e.subscribed = false;
		}
	}
	#k(e) {
		let r = new x$1("Realtime connection closed.", e);
		this.#R(), e.code === 4001 || e.code === 4008 ? this.#A(r) : this.#v(e.code);
	}
	async #E(e) {
		this.#c = true, this.#R();
		try {
			await this.#e.close();
		} finally {
			this.#c = false, this.#v(e);
		}
	}
	#v(e) {
		this.#r.schedule({
			delayPolicy: (r) => _s(e, r),
			shouldReconnect: () => !this.#o && this.#t.size > 0,
			reconnect: () => this.#f()
		});
	}
	#A(e) {
		let r = [...this.#t.values()], s = new Set(r.flatMap((i) => [...i.listeners]));
		for (let i of r) i.reject(e);
		for (let i of s) i.end(e);
		this.close();
	}
	#C(e, r, s = true) {
		let i = e.filter((n) => this.#t.get(n.subscription.key) === n), o = new Set(i.flatMap((n) => [...n.listeners]));
		for (let n of i) this.#t.delete(n.subscription.key), n.reject(r);
		s && this.#i && this.#y("unsubscribe", i);
		for (let n of o) n.end(r);
		this.#t.size === 0 && (this.#s = v$1(() => {
			this.close();
		}, 1e3));
	}
	async close() {
		if (this.#o) return;
		this.#o = true, this.#r.stop(), clearTimeout(this.#s);
		let e = new E("Realtime connection closed.");
		this.#R();
		for (let r of this.#t.values()) r.reject(e);
		this.#t.clear(), await this.#e.close();
	}
};
function ic(t) {
	return new Promise((e, r) => {
		let s = v$1(() => {
			r(new E("Realtime subscription was not accepted within 30 seconds."));
		}, 3e4);
		t.then(() => {
			clearTimeout(s), e();
		}, (i) => {
			clearTimeout(s), r(i);
		});
	});
}
function oc(t, e) {
	if (e.type === "subscribe") return e;
	let { symbol: r, source: s, timestamp: i, value: o } = e.payload, n = t?.type === "subscribe" && t.payload.source === s ? t.payload.data : [];
	if ((n.at(-1)?.timestamp ?? 0) > i) return t?.type === "subscribe" && t.topic === "prices.equity" && e.topic === "prices.equity" && e.payload.marketStatus !== void 0 ? {
		...t,
		payload: {
			...t.payload,
			marketStatus: e.payload.marketStatus
		}
	} : t;
	let a = [...n.filter((p) => p.timestamp > i - 12e4 && p.timestamp < i), {
		timestamp: i,
		value: o
	}];
	return e.topic === "prices.crypto.twap" || e.topic === "prices.equity.twap" ? {
		...e,
		type: "subscribe",
		payload: {
			symbol: r,
			source: s,
			data: a,
			windowSeconds: e.payload.windowSeconds,
			...e.topic === "prices.equity.twap" ? { marketStatus: e.payload.marketStatus } : {}
		}
	} : e.topic === "prices.equity" ? {
		...e,
		type: "subscribe",
		payload: {
			symbol: r,
			source: s,
			data: a,
			marketStatus: e.payload.marketStatus
		}
	} : {
		...e,
		type: "subscribe",
		payload: {
			symbol: r,
			source: s,
			data: a
		}
	};
}
var J = class {
	#e;
	#r = new Vt({
		heartbeat: new Ic$1(),
		connectTimeoutMs: 1e4,
		closeTimeoutMs: 1e3
	});
	#t = /* @__PURE__ */ new Map();
	#n;
	#a = 0;
	#s = 0;
	#i = 0;
	constructor(e) {
		this.#e = e;
	}
	async open(e) {
		this.#n = e;
		let r = this.#i;
		await this.#r.connect({
			url: this.#e.url,
			headers: this.#e.headers,
			onOpen: () => {},
			onError: () => {},
			onConnectionLost: (s) => {
				r === this.#i && (this.#c(new x$1("Realtime connection closed.", s)), e.disconnected(s));
			},
			onMessage: (s) => {
				r === this.#i && this.#u(s);
			}
		});
	}
	async authorize() {
		let { key: e, secret: r, passphrase: s } = this.#e.credentials;
		await this.#o({
			op: "auth",
			auth: {
				apiKey: e,
				secret: r,
				passphrase: s
			}
		}, Ie$1.Authed, []);
	}
	async change(e, r) {
		let s = [], i = 0;
		for (; i < r.length;) {
			let o = [];
			for (; i + o.length < r.length;) {
				let a = r[i + o.length];
				if (a === void 0) break;
				let p = pc(a), d = {
					op: e,
					subscriptions: [...o, p],
					rid: String(this.#a + 1)
				};
				if (o.length > 0 && new TextEncoder().encode(JSON.stringify(d)).length > 6e4) break;
				o.push(p);
			}
			let n = await this.#o({
				op: e,
				subscriptions: o
			}, e === "subscribe" ? Ie$1.Subscribed : Ie$1.Unsubscribed, o.map(({ channel: a }) => a), r.slice(i, i + o.length));
			for (let { index: a, error: p } of n) {
				let d = r[i + a];
				d !== void 0 && s.push({
					key: d.key,
					error: p
				});
			}
			i += o.length;
		}
		return s;
	}
	#o(e, r, s, i = []) {
		let o = String(++this.#a);
		return new Promise((n, a) => {
			let p = {
				op: r,
				channels: [...s],
				subscriptions: i,
				rejections: [],
				resolve: n,
				reject: a
			};
			this.#t.set(o, p), p.sendTimer = v$1(() => {
				p.timer = v$1(() => {
					this.#t.delete(o), a(new E("Realtime acknowledgement timed out after 10 seconds."));
				}, 1e4), this.#s = Date.now();
				try {
					if (!this.#r.send({
						...e,
						rid: o
					})) throw new E("Realtime connection is not open.");
				} catch (d$1) {
					clearTimeout(p.timer), this.#t.delete(o), a(E.fromError(d$1));
				}
			}, Math.max(0, 110 - (Date.now() - this.#s)));
		});
	}
	#u(e) {
		let r = Un$1.safeParse(e);
		if (r.success) {
			let { op: o, rid: n, code: a, channel: p, provider: d } = r.data, c = n === void 0 ? void 0 : this.#t.get(n);
			if (c === void 0) return;
			if (o === Ie$1.Error && a !== void 0) {
				let b = new i(`Realtime subscription rejected: ${a}`, {
					status: 200,
					code: a
				}), f = c.channels.flatMap((m, C) => m === p ? [C] : []);
				if (p === void 0 || f.length !== 1) c.reject(b);
				else {
					let m = f[0];
					if (m === void 0 || (c.channels[m] = void 0, c.rejections.push({
						index: m,
						error: b
					}), c.channels.some((C) => C !== void 0))) return;
					c.resolve(c.rejections);
				}
			} else if (o === c.op) {
				if (c.channels.length > 0) {
					let b = c.channels.findIndex((m) => m !== void 0);
					if (b < 0 || c.channels[b] !== p) return;
					c.channels[b] = void 0;
					let f = c.subscriptions[b];
					if (o === Ie$1.Subscribed && f !== void 0 && this.#n?.subscribed(f, {
						symbol: f.symbol,
						provider: d
					}), c.channels.some((m) => m !== void 0)) return;
				}
				c.resolve(c.rejections);
			} else return;
			clearTimeout(c.timer), n !== void 0 && this.#t.delete(n);
			return;
		}
		let s = qn$1.safeParse(e);
		if (!s.success) return;
		let i$1 = An$1(s.data);
		i$1 !== void 0 && this.#n?.event(i$1), (s.data.dropped ?? 0) > 0 && this.#n?.dropped();
	}
	#c(e) {
		for (let r of this.#t.values()) clearTimeout(r.sendTimer), clearTimeout(r.timer), r.reject(e);
		this.#t.clear();
	}
	async close() {
		this.#i++, this.#n = void 0, this.#c(new E("Realtime connection closed.")), await this.#r.close();
	}
};
function pc(t) {
	switch (t.topic) {
		case "prices.crypto": return {
			channel: Ce$4.Crypto,
			filter: {
				symbol: t.symbol,
				provider: t.provider
			}
		};
		case "prices.crypto.twap": return {
			channel: Ce$4.Twap,
			filter: {
				symbol: t.symbol,
				window_seconds: t.windowSeconds,
				provider: t.provider
			}
		};
		case "prices.equity": return {
			channel: Ce$4.Equity,
			filter: {
				symbol: t.symbol,
				provider: t.provider
			}
		};
		case "prices.equity.twap": return {
			channel: Ce$4.EquityTwap,
			filter: {
				symbol: t.symbol,
				window_seconds: t.windowSeconds,
				provider: t.provider
			}
		};
	}
}
var Z = class {
	#e;
	#r = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Set();
	constructor(e) {
		this.#e = e;
	}
	async subscribe(e) {
		let r = [...new Map(Hs(e).map((d) => [d.key, d])).values()], s = pushable({ objectMode: true }), i = [], o = false, n, a = async () => {
			if (!o) {
				o = true;
				for (let d of i) d();
				n === void 0 ? await s.return() : s.end(n), this.#t.delete(a);
			}
		};
		this.#t.add(a);
		let p = (d$1) => {
			o || (n = E.fromError(d$1), s.end(n), a());
		};
		try {
			let d = r.map((c) => {
				if (o) return Promise.resolve();
				let b = this.#n(c.key, c.provider), f = {
					subscribed(m) {
						if (!(o || !("onSubscribed" in e))) try {
							Promise.resolve(e.onSubscribed?.(m)).catch(p);
						} catch (C) {
							p(C);
						}
					},
					event(m) {
						if (o || "types" in e && e.types !== void 0 && e.types.length > 0 && !e.types.includes(m.type)) return;
						let C = "symbol" in m.payload ? {
							...m.payload,
							symbol: "symbol" in c ? c.symbol : m.payload.symbol
						} : m.payload;
						s.push({
							...m,
							payload: C
						});
					},
					end(m) {
						n = m, s.end(m), a();
					}
				};
				return i.push(() => b.remove(c.key, f)), b.add(c, f);
			});
			for (let c of d) c.catch(() => {});
			if (await Promise.all(d), n !== void 0) throw n;
		} catch (d) {
			throw await a(), n ?? d;
		}
		return {
			close: a,
			async *[Symbol.asyncIterator]() {
				try {
					yield* s;
				} finally {
					await a();
				}
			}
		};
	}
	#n(e, r) {
		for (let i of this.#r.keys()) if (i.closed) this.#r.delete(i);
		else if (i.has(e)) return i;
		for (let [i, o] of this.#r) if (o === r && i.size < i.keyTarget) return i;
		let s = new G(new J(this.#e));
		return this.#r.set(s, r), s;
	}
	async close() {
		await Promise.all([...this.#t].map((r) => r()));
		let e = [...this.#r.keys()];
		this.#r.clear(), await Promise.all(e.map((r) => r.close()));
	}
};
var K$1 = class {
	#e;
	constructor(e) {
		this.#e = new Z(e);
	}
	async subscribe(e) {
		return this.#e.subscribe(e);
	}
	async close() {
		await this.#e.close();
	}
};
function Vs(t, e) {
	return {
		...e,
		quote: (r) => t.quote(e, r)
	};
}
function Ns(t, e) {
	let r = e.rfqId, s = e.quoteId;
	return {
		...e,
		confirm: () => t.respondToConfirmation(r, s, k$2.Confirm),
		decline: () => t.respondToConfirmation(r, s, k$2.Decline)
	};
}
function $s(t) {
	return {
		quoteId: t.quoteId,
		rfqId: t.rfqId
	};
}
function Gs(t) {
	return {
		quoteId: t.quoteId,
		rfqId: t.rfqId
	};
}
function Ys(t) {
	return {
		quoteId: t.quoteId,
		rfqId: t.rfqId
	};
}
function Js(t, e) {
	let r = Mr(t);
	return {
		auth: {
			apiKey: e.key,
			passphrase: e.passphrase,
			secret: e.secret
		},
		identity: {
			maker_address: r.maker,
			signature_type: r.signatureType,
			signer_address: r.signer
		},
		type: "auth"
	};
}
function Zs(t, e) {
	return {
		price_e6: e.price.toString(),
		rfq_id: t.rfqId,
		signed_order: e.signedOrder,
		size_e6: e.size.toString(),
		type: "RFQ_QUOTE"
	};
}
function Xs(t, e, r) {
	let s = Mr(t);
	return {
		maker_address: s.maker,
		quote_id: r,
		rfq_id: e,
		signer_address: s.signer,
		type: "RFQ_QUOTE_CANCEL"
	};
}
function ei(t, e, r) {
	return {
		decision: r,
		quote_id: e,
		rfq_id: t,
		type: "RFQ_CONFIRMATION_RESPONSE"
	};
}
var X = class {
	#e = /* @__PURE__ */ new Map();
	#r;
	constructor(e) {
		this.#r = e;
	}
	waitFor(e, r) {
		let s = lc(), i, o = v$1(() => {
			this.remove(e, i), s.reject(new R$3(r));
		}, this.#r);
		i = s.promise.finally(() => clearTimeout(o));
		let n = this.#e.get(e) ?? [];
		return n.push({
			...s,
			promise: i
		}), this.#e.set(e, n), i;
	}
	resolve(e, r) {
		let s = this.#e.get(e), i = s?.shift();
		i !== void 0 && (s !== void 0 && s.length === 0 && this.#e.delete(e), i.resolve(r));
	}
	reject(e, r) {
		let s = this.#e.get(e), i = s?.shift();
		i !== void 0 && (s !== void 0 && s.length === 0 && this.#e.delete(e), i.reject(r));
	}
	remove(e, r) {
		let s = this.#e.get(e);
		if (s === void 0) return;
		let i = s.filter((o) => o.promise !== r);
		i.length === 0 ? this.#e.delete(e) : this.#e.set(e, i);
	}
	rejectAll(e) {
		for (let r of this.#e.values()) for (let s of r) s.reject(e);
		this.#e.clear();
	}
};
function lc() {
	let t, e;
	return {
		promise: new Promise((s, i) => {
			t = s, e = i;
		}),
		reject: e,
		resolve: t
	};
}
var ri = "0x0000000000000000000000000000000000000000000000000000000000000000";
async function si(t) {
	let e = Mr(t.account), r = ja$1({
		chainId: t.chainId,
		exchange: t.exchange
	}), s$1 = {
		builder: ri,
		maker: e.maker,
		makerAmount: W$2(Tw(t.orderSide, t.orderPrice, t.size)),
		metadata: ri,
		salt: mc().toString(),
		side: po(t.orderSide),
		signatureType: e.signatureType,
		signer: e.signer,
		takerAmount: W$2(xw(t.orderSide, t.orderPrice, t.size)),
		timestamp: Math.floor(Date.now() / 1e3).toString(),
		tokenId: t.tokenId
	}, i;
	try {
		i = await t.signer.signTypedData(wt({
			domain: r,
			order: s$1
		}));
	} catch (o) {
		throw Z$1.fromError(o, "Could not sign the RFQ quote order.");
	}
	return {
		...s$1,
		signature: Lt({
			domain: r,
			order: s$1,
			signature: i
		})
	};
}
function mc() {
	let t = /* @__PURE__ */ new Uint8Array(8);
	return globalThis.crypto.getRandomValues(t), BigInt(`0x${Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("")}`);
}
var ni = Ie$2.transform((t) => pi(t)).refine((t) => t <= BigInt(Number.MAX_SAFE_INTEGER), { message: "Value exceeds the temporary numeric wire limit." });
var yc = strictObject({
	price: ni.refine((t) => t < 1000000n, { message: "Price must be less than 1." }),
	size: ni.optional(),
	source: _enum(["collateral", "inventory"]).default("collateral")
});
function ai(t) {
	return m(t, yc);
}
async function ci(t) {
	let e = t.response.price, r = t.response.size === void 0 ? Pc(t.request.requestedSize, e) : t.response.size;
	return {
		price: e,
		signedOrder: await si({
			account: t.account,
			chainId: t.chainId,
			exchange: t.exchange,
			orderPrice: Sc(t.request, t.response.source, e),
			orderSide: Rc(t.response.source),
			signer: t.signer,
			size: r,
			tokenId: bc(t.request, t.response.source)
		}),
		size: r
	};
}
function bc(t, e) {
	return t.direction === f$1.Buy ? e === "collateral" ? t.noPositionId : t.yesPositionId : e === "collateral" ? t.yesPositionId : t.noPositionId;
}
function Sc(t, e, r) {
	return t.direction === f$1.Buy && e === "collateral" || t.direction === f$1.Sell && e === "inventory" ? 1000000n - r : r;
}
function Rc(t) {
	return t === "collateral" ? h$1.BUY : h$1.SELL;
}
function Pc(t, e) {
	let r = pi(t.value);
	return t.unit === O$2.Shares ? r : r * 1000000n / e;
}
function pi(t) {
	let e = /^(\d+)(?:\.(\d*))?$/.exec(t);
	if (e === null) throw new m$1("Value must be a valid decimal.");
	let [, r = "", s = ""] = e;
	if (s.length > 6) throw new m$1("Value must have at most 6 decimal places.");
	let i = BigInt(r) * 1000000n + BigInt(s.padEnd(6, "0"));
	if (i <= 0n) throw new m$1("Value must be greater than 0.");
	return i;
}
var Cc = 3e4;
var Ec = 3e4;
var F = class {
	#e;
	#r;
	#t;
	#n;
	#a;
	#s;
	#i;
	#o;
	#u;
	#c;
	#p = false;
	constructor(e) {
		this.#e = e.account, this.#r = e.chainId, this.#t = e.credentials, this.#n = e.exchange, this.#a = e.headers, this.#s = e.signer, this.#i = e.url;
	}
	async connect() {
		if (this.#p) throw new E("RFQ quoter manager has been shut down.");
		if (this.#o !== void 0) {
			if (!this.#o.closed) return this.#o;
			this.#o = void 0;
		}
		if (this.#c !== void 0) return this.#c;
		let e = new De({
			account: this.#e,
			chainId: this.#r,
			credentials: this.#t,
			exchange: this.#n,
			headers: this.#a,
			onClose: () => this.#d(e),
			signer: this.#s,
			url: this.#i
		});
		this.#u = e;
		let r;
		return r = (async () => {
			try {
				if (await e.connect(), this.#p) throw await e.close(), new E("RFQ quoter manager has been shut down.");
				return this.#o = e, e;
			} catch (s) {
				throw await e.close(), s;
			} finally {
				this.#c === r && (this.#c = void 0), this.#u === e && (this.#u = void 0);
			}
		})(), this.#c = r, r;
	}
	async shutdown() {
		this.#p = true;
		let e = this.#o, r = this.#u, s = this.#c;
		this.#o = void 0, this.#u = void 0, this.#c = void 0, await Promise.allSettled([
			e?.close(),
			r?.close(),
			s?.catch(() => {})
		]).then(() => {});
	}
	#d(e) {
		this.#o === e && (this.#o = void 0), this.#u === e && (this.#u = void 0);
	}
};
var De = class {
	#e;
	#r;
	#t;
	#n;
	#a;
	#s;
	#i;
	#o;
	#u = new Vt();
	#c = pushable({ objectMode: true });
	#p = new X(Ec);
	#d;
	#l;
	constructor(e) {
		this.#e = e.account, this.#r = e.chainId, this.#t = e.credentials, this.#n = e.exchange, this.#a = e.headers, this.#s = e.onClose, this.#i = e.signer, this.#o = e.url;
	}
	get closed() {
		return this.#d !== void 0;
	}
	async connect() {
		let e = Ac();
		this.#l = e;
		let r = v$1(() => {
			e.reject(new E("RFQ quoter authentication timed out."));
		}, Cc);
		try {
			await this.#u.connect({
				headers: this.#a,
				onConnectionLost: (s) => this.#q(s),
				onError: () => {},
				onMessage: (s) => this.#P(s),
				onOpen: () => this.#S(),
				url: this.#o
			}), await e.promise;
		} finally {
			clearTimeout(r), this.#l = void 0;
		}
	}
	async #m(e) {
		if (!this.#u.send(e)) throw new E("RFQ quoter websocket is not open.");
	}
	async close() {
		this.#d === void 0 && (this.#d = this.#f()), await this.#d;
	}
	[Symbol.asyncIterator]() {
		return this.#c[Symbol.asyncIterator]();
	}
	async #f() {
		let e = new E("RFQ quoter websocket closed.");
		this.#b(e), this.#c.end(), await this.#u.close(), this.#s();
	}
	async #h(e) {
		this.#d === void 0 && (this.#d = this.#y(e)), await this.#d;
	}
	async #y(e) {
		this.#b(e), this.#c.end(e), await this.#u.close(), this.#s();
	}
	#b(e) {
		this.#l?.reject(e), this.#p.rejectAll(e);
	}
	#S() {
		this.#u.send(Js(this.#e, this.#t));
	}
	#P(e) {
		if (this.#d !== void 0) return;
		let r = ge$2.safeParse(e);
		if (!r.success) return;
		let s = r.data;
		switch (s.type) {
			case "auth":
				this.#g(s);
				return;
			case "quote_request":
				this.#c.push(Vs(this, s));
				return;
			case "quote_ack":
				this.#p.resolve(ee(s.rfqId), $s(s));
				return;
			case "quote_cancel_ack":
				this.#p.resolve(We(s.rfqId, s.quoteId), Gs(s));
				return;
			case "confirmation_request":
				this.#c.push(Ns(this, s));
				return;
			case "confirmation_ack":
				this.#p.resolve(Ue(s.rfqId, s.quoteId), Ys(s));
				return;
			case "execution_update":
				this.#c.push(s);
				return;
			case "trade":
				this.#c.push(s);
				return;
			case "rfq_error":
				this.#R(s);
				return;
		}
	}
	#g(e) {
		if (e.success === true) {
			this.#l?.resolve(void 0);
			return;
		}
		this.#l?.reject(new E(`RFQ quoter authentication failed: ${e.error}`));
	}
	#q(e) {
		this.#h(new x$1("RFQ quoter connection lost.", e));
	}
	#R(e) {
		if (e.requestType === "RFQ_QUOTE") {
			if (e.rfqId === void 0) {
				this.#h(new E("Uncorrelated RFQ quoter error."));
				return;
			}
			this.#p.reject(ee(e.rfqId), new sn(e.message, {
				code: e.code,
				errorId: e.errorId,
				rfqId: e.rfqId
			}));
			return;
		}
		if (e.requestType === "RFQ_QUOTE_CANCEL") {
			if (e.rfqId === void 0 || e.quoteId === void 0) {
				this.#h(new E("Uncorrelated RFQ quoter error."));
				return;
			}
			this.#p.reject(We(e.rfqId, e.quoteId), new on(e.message, {
				code: e.code,
				errorId: e.errorId,
				quoteId: e.quoteId,
				rfqId: e.rfqId
			}));
			return;
		}
		if (e.requestType === "RFQ_CONFIRMATION_RESPONSE") {
			if (e.rfqId === void 0 || e.quoteId === void 0) {
				this.#h(new E("Uncorrelated RFQ quoter error."));
				return;
			}
			this.#p.reject(Ue(e.rfqId, e.quoteId), new nn(e.message, {
				code: e.code,
				errorId: e.errorId,
				quoteId: e.quoteId,
				rfqId: e.rfqId
			}));
		}
	}
	async quote(e, r) {
		let s = ai(r), i = await ci({
			account: this.#e,
			chainId: this.#r,
			exchange: this.#n,
			request: e,
			response: s,
			signer: this.#i
		}), o = this.#p.waitFor(ee(e.rfqId), `Timed out waiting for RFQ quote acknowledgement for ${e.rfqId}.`);
		try {
			return await this.#m(Zs(e, i)), await o;
		} catch (n) {
			throw this.#p.remove(ee(e.rfqId), o), n;
		}
	}
	async cancelQuote(e) {
		let r = We(e.rfqId, e.quoteId), s = this.#p.waitFor(r, `Timed out waiting for RFQ quote cancellation acknowledgement for ${e.rfqId}.`);
		try {
			return await this.#m(Xs(this.#e, e.rfqId, e.quoteId)), await s;
		} catch (i) {
			throw this.#p.remove(r, s), i;
		}
	}
	async respondToConfirmation(e, r, s) {
		let i = Ue(e, r), o = this.#p.waitFor(i, `Timed out waiting for RFQ confirmation acknowledgement for ${e}.`);
		try {
			return await this.#m(ei(e, r, s)), await o;
		} catch (n) {
			throw this.#p.remove(i, o), n;
		}
	}
};
function ee(t) {
	return `ACK_RFQ_QUOTE:${t}`;
}
function We(t, e) {
	return `ACK_RFQ_QUOTE_CANCEL:${t}:${e}`;
}
function Ue(t, e) {
	return `ACK_RFQ_CONFIRMATION_RESPONSE:${t}:${e}`;
}
function Ac() {
	let t, e;
	return {
		promise: new Promise((s, i) => {
			t = s, e = i;
		}),
		reject: e,
		resolve: t
	};
}
var M = class {
	#e;
	#r;
	#t;
	#n = new Vt({ heartbeat: new Cc$1() });
	#a = new $t();
	#s = new R$1({ deriveServerState: Oc });
	constructor(e) {
		this.#e = e.headers, this.#r = e.url;
	}
	async subscribe(e) {
		let { change: r, entry: s } = this.#s.add(e, { matches: Lc(e) });
		return await this.#i(s, r), P(s.subscriber.queue, () => this.#o(s));
	}
	async #i(e, r) {
		try {
			if ((await this.#c()).reusedOpenSocket) {
				let { before: i, after: o } = r, n = wc(i, o);
				this.#h(n);
			}
		} catch (s) {
			throw await this.#o(e), s;
		}
	}
	async #o(e) {
		let { before: r, after: s } = this.#s.remove(e), i = Tc(r, s);
		this.#y(i), this.#s.hasActiveSubscriptions() || await this.close();
	}
	async close() {
		this.#t === void 0 && (this.#t = this.#u().finally(() => {
			this.#t = void 0;
		})), await this.#t;
	}
	async #u() {
		this.#a.stop(), this.#s.endAll(), await this.#n.close();
	}
	#c() {
		return this.#n.connect({
			onConnectionLost: () => this.#l(),
			onError: () => this.#m(),
			onMessage: (e) => this.#d(e),
			onOpen: () => this.#p(),
			headers: this.#e,
			url: this.#r
		});
	}
	#p() {
		this.#a.resetBackoff(), this.#f();
	}
	#d(e) {
		let r = Nn$1.safeParse(e);
		r.success && this.#s.dispatch(r.data);
	}
	#l() {
		this.#s.hasActiveSubscriptions() && this.#b();
	}
	#m() {}
	#f() {
		this.#h(Array.from(this.#s.serverState().values()));
	}
	#h(e) {
		e.length !== 0 && this.#n.send(xc(e));
	}
	#y(e) {
		e.length !== 0 && this.#n.send(Fc(e));
	}
	#b() {
		this.#a.schedule({
			reconnect: () => this.#c(),
			shouldReconnect: () => this.#s.hasActiveSubscriptions()
		});
	}
};
function wc(t, e) {
	return Array.from(e).flatMap(([r, s]) => t.has(r) ? [] : [s]);
}
function Tc(t, e) {
	return Array.from(t).flatMap(([r, s]) => e.has(r) ? [] : [s]);
}
function Oc(t) {
	let e = /* @__PURE__ */ new Map();
	for (let { subscription: r } of t) for (let s of Mc(r)) e.has(s.key) || e.set(s.key, s);
	return e;
}
function xc(t) {
	return {
		action: "subscribe",
		subscriptions: t.map(({ topic: e, type: r }) => ({
			topic: e,
			type: r
		}))
	};
}
function Fc(t) {
	return {
		action: "unsubscribe",
		subscriptions: t.map(({ topic: e, type: r }) => ({
			topic: e,
			type: r
		}))
	};
}
function Mc(t) {
	switch (t.topic) {
		case "comments": return (t.types ?? ["comment_created"]).map((e) => Q("comments", e));
		case "prices.crypto.binance": return [Q("crypto_prices", "update")];
		case "prices.crypto.chainlink": return [Q("crypto_prices_chainlink", "update")];
		case "prices.crypto.chainlink.twap": return [Q(Ic(t.windowSeconds), "update")];
		case "prices.equity.pyth": return [Q("equity_prices", "update")];
		default: r(false, `Unknown RTDS topic: ${String(t)}`);
	}
}
function Ic(t) {
	switch (t) {
		case 30: return "crypto_prices_twap_thirty";
		case 60: return "crypto_prices_twap_sixty";
		default: r(false, `Unknown TWAP window: ${String(t)}`);
	}
}
function Q(t, e) {
	return {
		key: `${t}:${e}`,
		topic: t,
		type: e
	};
}
function Lc(t) {
	switch (t.topic) {
		case "comments": return (e) => !(e.topic !== "comments" || t.types !== void 0 && t.types.length > 0 && !t.types.includes(e.type) || (t.parentEntityId !== void 0 || t.parentEntityType !== void 0) && (!(e.type === "comment_created" || e.type === "comment_removed") || t.parentEntityId !== void 0 && e.payload.parentEntityID !== t.parentEntityId || t.parentEntityType !== void 0 && e.payload.parentEntityType !== t.parentEntityType));
		case "prices.crypto.binance": return (e) => e.topic === "prices.crypto.binance" && (t.symbols === void 0 || t.symbols.length === 0 || t.symbols.includes(e.payload.symbol));
		case "prices.crypto.chainlink": return (e) => e.topic === "prices.crypto.chainlink" && (t.symbols === void 0 || t.symbols.length === 0 || t.symbols.includes(e.payload.symbol));
		case "prices.crypto.chainlink.twap": return (e) => e.topic === "prices.crypto.chainlink.twap" && e.payload.windowSeconds === t.windowSeconds && (t.symbols === void 0 || t.symbols.length === 0 || t.symbols.includes(e.payload.symbol));
		case "prices.equity.pyth": return (e) => e.topic === "prices.equity.pyth" && e.payload.symbol.toLowerCase() === t.symbol.toLowerCase() && (t.types === void 0 || t.types.length === 0 || t.types.includes(e.type));
		default: r(false, `Unknown RTDS topic: ${String(t)}`);
	}
}
var I$1 = class {
	#e;
	#r;
	#t;
	#n = new Vt({ heartbeat: new bc$1() });
	#a = new $t();
	#s = new R$1();
	constructor(e) {
		this.#e = e.headers, this.#r = e.url;
	}
	async subscribe(e) {
		let { entry: r } = this.#s.add(e);
		return await this.#i(r), P(r.subscriber.queue, () => this.#o(r));
	}
	async #i(e) {
		try {
			await this.#c();
		} catch (r) {
			throw await this.#o(e), r;
		}
	}
	async #o(e) {
		this.#s.remove(e), this.#s.hasActiveSubscriptions() || await this.close();
	}
	async close() {
		this.#t === void 0 && (this.#t = this.#u().finally(() => {
			this.#t = void 0;
		})), await this.#t;
	}
	async #u() {
		this.#a.stop(), this.#s.endAll(), await this.#n.close();
	}
	#c() {
		return this.#n.connect({
			onConnectionLost: () => this.#l(),
			onError: () => this.#m(),
			onMessage: (e) => this.#d(e),
			onOpen: () => this.#p(),
			headers: this.#e,
			url: this.#r
		});
	}
	#p() {
		this.#a.resetBackoff();
	}
	#d(e) {
		let r = $n$1.safeParse(e);
		r.success && this.#s.dispatch(r.data);
	}
	#l() {
		this.#s.hasActiveSubscriptions() && this.#f();
	}
	#m() {}
	#f() {
		this.#a.schedule({
			reconnect: () => this.#c(),
			shouldReconnect: () => this.#s.hasActiveSubscriptions()
		});
	}
};
var te = class {
	#e;
	#r;
	get context() {
		return this.#e;
	}
	get decorators() {
		return this.#r;
	}
	get environment() {
		return this.context.environment;
	}
	get predictions() {
		return this.context.predictions;
	}
	get clob() {
		return this.context.clob;
	}
	get relayer() {
		return this.context.relayer;
	}
	get rpc() {
		return this.context.rpc;
	}
	get gamma() {
		return this.context.gamma;
	}
	get data() {
		return this.context.data;
	}
	get rfq() {
		return this.context.rfq;
	}
	get perps() {
		return this.context.perps;
	}
	get webSockets() {
		return this.context.webSockets;
	}
	get supportsGasless() {
		return this.context.apiKey?.supportGasless ?? false;
	}
	get hasBuilderApiKey() {
		return this.context.apiKey?.isBuilderKey ?? false;
	}
	constructor(e) {
		this.#e = e, this.#r = [];
	}
	async resolveClobHeaders(e) {
		return this.context.apiKey?.isBuilderKey ? this.context.apiKey.authorize(e, {
			fetch: this.context.fetch,
			signal: e.signal
		}) : Promise.resolve({});
	}
	async resolveRelayerHeaders(e) {
		return this.context.apiKey?.supportGasless ? this.context.apiKey.authorize(e, {
			fetch: this.context.fetch,
			signal: e.signal
		}) : Promise.resolve({});
	}
	rememberDecorator(e) {
		this.#r.push(e);
	}
};
var Hc = object({
	key: yt,
	passphrase: string(),
	secret: string()
});
var _c = object({
	wallet: _t$1,
	credentials: Hc.optional(),
	nonce: number().int().nonnegative().optional()
}).superRefine((t, e) => {
	t.credentials !== void 0 && t.nonce !== void 0 && e.addIssue({
		code: "custom",
		message: "`credentials` and `nonce` are mutually exclusive.",
		path: ["nonce"]
	});
}).transform((t) => t.credentials !== void 0 ? {
	wallet: t.wallet,
	credentials: t.credentials
} : t.nonce !== void 0 ? {
	wallet: t.wallet,
	nonce: t.nonce
} : { wallet: t.wallet });
function ui(t) {
	let e = qs();
	return new Ut({
		fetch: t.fetch,
		retryMutations: false,
		headers: t.environment.predictions.headers,
		root: t.environment.predictions.rest,
		resolveHeaders: async () => ({ POLYMARKET_CLIENT: e })
	});
}
var re = class extends te {
	constructor(e) {
		super({
			apiKey: e.apiKey,
			environment: e.environment,
			fetch: e.fetch,
			onRateLimitUpdate: e.onRateLimitUpdate,
			predictions: ui(e),
			data: new Ut({
				fetch: e.fetch,
				headers: e.environment.data.headers,
				root: e.environment.data.rest
			}),
			gamma: new Ut({
				fetch: e.fetch,
				headers: e.environment.gamma.headers,
				root: e.environment.gamma.rest
			}),
			clob: new Ut({
				fetch: e.fetch,
				headers: e.environment.clob.headers,
				onRateLimitUpdate: e.onRateLimitUpdate,
				root: e.environment.clob.rest,
				resolveHeaders: (r) => this.resolveClobHeaders(r)
			}),
			relayer: new Ut({
				fetch: e.fetch,
				headers: e.environment.relayer.headers,
				root: e.environment.relayer.rest,
				resolveHeaders: (r) => this.resolveRelayerHeaders(r)
			}),
			rfq: new Ut({
				fetch: e.fetch,
				headers: e.environment.combos.headers,
				root: e.environment.combos.rest
			}),
			perps: new Ut({
				fetch: e.fetch,
				headers: e.environment.perps.headers,
				root: e.environment.perps.rest
			}),
			rpc: new ci$1({
				url: e.environment.rpc,
				fetch: e.fetch
			}),
			webSockets: {
				clobMarket: new k({
					headers: e.environment.clob.market.headers,
					url: e.environment.clob.market.ws
				}),
				sports: new I$1({
					headers: e.environment.sports.headers,
					url: e.environment.sports.ws
				}),
				rtds: new M({
					headers: e.environment.rtds.headers,
					url: e.environment.rtds.ws
				}),
				perpsSubscriptions: new w({
					headers: e.environment.perps.headers,
					url: e.environment.perps.ws
				})
			}
		});
	}
	isSecureClient() {
		return false;
	}
	isPublicClient() {
		return true;
	}
	async closeSubscriptions() {
		await Promise.all([
			this.webSockets.clobMarket.close(),
			this.webSockets.rtds.close(),
			this.webSockets.sports.close(),
			this.webSockets.perpsSubscriptions.close()
		]).then(() => {});
	}
	extend(e) {
		return this.rememberDecorator(e), Object.assign(this, e(this)), this;
	}
	beginAuthentication(e, r) {
		let s = m(e, _c);
		return Promise.resolve(async function* () {
			let i$1 = Math.floor(Date.now() / 1e3), o = s?.nonce ?? 0, n = b$2(yield Si()), a = b$2(s.wallet), p = tI(this.environment, n, a);
			if (s.credentials !== void 0) {
				let b = this.#e(s.credentials, p, r);
				try {
					if ((await Db(b)).includes(s.credentials.key)) return b;
				} catch (f) {
					if (!(f instanceof i) || f.status !== 401) throw f;
				}
			}
			let d = yield {
				kind: "signAuthMessage",
				payload: gs({
					address: n,
					chainId: this.environment.chainId,
					nonce: o,
					timestamp: i$1
				})
			}, c = await Mb(this, {
				address: n,
				nonce: o,
				signature: R$4(d),
				timestamp: i$1
			});
			return this.#e(c, p, r);
		}.call(this));
	}
	#e(e, r, s) {
		let i = new _e({
			account: r,
			apiKey: this.context.apiKey,
			credentials: e,
			environment: this.environment,
			onRateLimitUpdate: this.context.onRateLimitUpdate,
			fetch: this.context.fetch,
			signer: s
		});
		for (let o of this.decorators) i.extend(o);
		return i;
	}
};
var _e = class extends te {
	#e = false;
	get context() {
		return r(!this.#e, "This client has ended authentication and can no longer be used."), super.context;
	}
	endAuthenticationLifecycle() {
		this.#e = true;
	}
	constructor(e) {
		let r = new K$1({
			url: e.environment.realtime.ws,
			headers: e.environment.realtime.headers,
			credentials: e.credentials
		});
		super({
			account: e.account,
			credentials: e.credentials,
			apiKey: e.apiKey,
			environment: e.environment,
			fetch: e.fetch,
			onRateLimitUpdate: e.onRateLimitUpdate,
			signer: e.signer,
			predictions: ui(e),
			clob: new Ut({
				fetch: e.fetch,
				headers: e.environment.clob.headers,
				onRateLimitUpdate: e.onRateLimitUpdate,
				root: e.environment.clob.rest,
				resolveHeaders: (s) => this.resolveClobHeaders(s)
			}),
			relayer: new Ut({
				fetch: e.fetch,
				headers: e.environment.relayer.headers,
				root: e.environment.relayer.rest,
				resolveHeaders: (s) => this.resolveRelayerHeaders(s)
			}),
			rpc: new ci$1({
				url: e.environment.rpc,
				fetch: e.fetch
			}),
			gamma: new Ut({
				fetch: e.fetch,
				headers: e.environment.gamma.headers,
				root: e.environment.gamma.rest
			}),
			data: new Ut({
				fetch: e.fetch,
				headers: e.environment.data.headers,
				root: e.environment.data.rest
			}),
			rfq: new Ut({
				fetch: e.fetch,
				headers: e.environment.combos.headers,
				root: e.environment.combos.rest
			}),
			perps: new Ut({
				fetch: e.fetch,
				headers: e.environment.perps.headers,
				root: e.environment.perps.rest
			}),
			secureClob: new Ut({
				fetch: e.fetch,
				headers: e.environment.clob.headers,
				onRateLimitUpdate: e.onRateLimitUpdate,
				resolveHeaders: async (s) => ({
					...await this.resolveClobHeaders(s),
					...await this.#t(s)
				}),
				root: e.environment.clob.rest
			}),
			combos: new Ut({
				fetch: e.fetch,
				headers: e.environment.combos.collateralReturn.headers,
				resolveHeaders: (s) => this.resolveRelayerHeaders(s),
				root: e.environment.combos.collateralReturn.rest
			}),
			builderGateway: new Ut({
				fetch: e.fetch,
				headers: e.environment.combos.builderGateway.headers,
				resolveHeaders: async (s) => ({
					...await this.#r(s),
					...await this.#t(s)
				}),
				root: e.environment.combos.builderGateway.rest
			}),
			webSockets: {
				clobMarket: new k({
					headers: e.environment.clob.market.headers,
					url: e.environment.clob.market.ws
				}),
				clobUser: new O({
					credentials: e.credentials,
					headers: e.environment.clob.user.headers,
					url: e.environment.clob.user.ws
				}),
				rfqQuoter: new F({
					account: e.account,
					chainId: e.environment.chainId,
					credentials: e.credentials,
					exchange: e.environment.contracts.exchangeV3,
					headers: e.environment.combos.headers,
					signer: e.signer,
					url: e.environment.combos.ws
				}),
				sports: new I$1({
					headers: e.environment.sports.headers,
					url: e.environment.sports.ws
				}),
				realtime: r,
				rtds: new M({
					headers: e.environment.rtds.headers,
					url: e.environment.rtds.ws
				}),
				perpsSubscriptions: new w({
					headers: e.environment.perps.headers,
					url: e.environment.perps.ws
				}),
				perpsSession: new x({
					fetch: e.fetch,
					chainId: e.environment.chainId,
					headers: e.environment.perps.headers,
					restUrl: e.environment.perps.rest,
					wsUrl: e.environment.perps.ws
				})
			}
		});
	}
	get credentials() {
		return this.context.credentials;
	}
	get account() {
		return this.context.account;
	}
	get signer() {
		return this.context.signer;
	}
	get secureClob() {
		return this.context.secureClob;
	}
	get combos() {
		return this.context.combos;
	}
	get builderGateway() {
		return this.context.builderGateway;
	}
	get webSockets() {
		return this.context.webSockets;
	}
	async closeSubscriptions() {
		await Promise.allSettled([
			this.webSockets.clobMarket.close(),
			this.webSockets.realtime.close(),
			this.webSockets.rtds.close(),
			this.webSockets.sports.close(),
			this.webSockets.perpsSubscriptions.close(),
			this.webSockets.clobUser.close()
		]).then(() => {});
	}
	isSecureClient() {
		return true;
	}
	isPublicClient() {
		return false;
	}
	extend(e) {
		return this.rememberDecorator(e), Object.assign(this, e(this)), this;
	}
	async endAuthentication() {
		let e = this.closeSubscriptions(), r = this.webSockets.perpsSession.shutdown(), s = this.webSockets.rfqQuoter.shutdown(), { apiKey: i, environment: o, onRateLimitUpdate: n, fetch: a } = this.context;
		try {
			await zb(this);
		} finally {
			this.endAuthenticationLifecycle(), await Promise.allSettled([
				e,
				r,
				s
			]).then(() => {});
		}
		let p = new re({
			apiKey: i,
			environment: o,
			onRateLimitUpdate: n,
			fetch: a
		});
		for (let d of this.decorators) p.extend(d);
		return p;
	}
	async #r(e) {
		return e.method !== "GET" && this.context.apiKey?.isBuilderKey ? this.context.apiKey.authorize(e, {
			fetch: this.context.fetch,
			signal: e.signal
		}) : {};
	}
	async #t(e) {
		try {
			let r = Math.floor(Date.now() / 1e3);
			return {
				POLY_ADDRESS: this.account.signer,
				POLY_API_KEY: this.credentials.key,
				POLY_PASSPHRASE: this.credentials.passphrase,
				POLY_SIGNATURE: await ws(this.credentials.secret, r, e.method, e.path, e.body),
				POLY_TIMESTAMP: `${r}`
			};
		} catch (r) {
			throw Z$1.fromError(r, "Could not sign the L2-authenticated request");
		}
	}
};
function di(t = {}) {
	return new re({
		environment: t.environment ?? Fe,
		apiKey: t.apiKey,
		onRateLimitUpdate: t.onRateLimitUpdate,
		fetch: t.fetch
	}).extend(As);
}
async function Vc(t) {
	let e = di({
		environment: t.environment,
		apiKey: t.apiKey,
		onRateLimitUpdate: t.onRateLimitUpdate,
		fetch: t.fetch
	}), r = await Nc(e, t), s = await e.beginAuthentication({
		wallet: r,
		credentials: t.credentials,
		nonce: t.nonce
	}, t.signer).then(aI(t.signer));
	if (s.account.walletType === A$3.EOA || await xI(s, {
		wallet: s.account.wallet,
		type: s.account.walletType
	})) return s;
	if (s.account.walletType === A$3.DEPOSIT_WALLET) return await $c(s), s;
	throw new m$1(`Wallet ${s.account.wallet} does not exist. Provide an existing wallet address, or omit wallet to use the default Deposit Wallet flow.`);
}
async function Nc(t, e) {
	if (e.wallet !== void 0) return e.wallet;
	let r = b$2(await e.signer.getAddress()), s = gi(r, t.environment.walletDerivation);
	return await xI(t, {
		wallet: s,
		type: A$3.DEPOSIT_WALLET
	}) ? s : Ei(r, t.environment.walletDerivation);
}
async function $c(t) {
	let e = Ei(t.account.signer, t.environment.walletDerivation);
	if (!A$4(t.account.wallet, e)) throw new m$1(`Wallet ${t.account.wallet} does not match the expected Deposit Wallet ${e} for this signer, nor a deployed wallet address.`);
	await (await bI(t)).wait();
}
//#endregion
//#region node_modules/viem/node_modules/abitype/dist/esm/regex.js
function execTyped(regex, string) {
	return regex.exec(string)?.groups;
}
//#endregion
//#region node_modules/viem/node_modules/abitype/dist/esm/human-readable/formatAbiParameter.js
var tupleRegex = /^tuple(?<array>(\[(\d*)\])*)$/;
/**
* Formats {@link AbiParameter} to human-readable ABI parameter.
*
* @param abiParameter - ABI parameter
* @returns Human-readable ABI parameter
*
* @example
* const result = formatAbiParameter({ type: 'address', name: 'from' })
* //    ^? const result: 'address from'
*/
function formatAbiParameter(abiParameter) {
	let type = abiParameter.type;
	if (tupleRegex.test(abiParameter.type) && "components" in abiParameter) {
		type = "(";
		const length = abiParameter.components.length;
		for (let i = 0; i < length; i++) {
			const component = abiParameter.components[i];
			type += formatAbiParameter(component);
			if (i < length - 1) type += ", ";
		}
		const result = execTyped(tupleRegex, abiParameter.type);
		type += `)${result?.array || ""}`;
		return formatAbiParameter({
			...abiParameter,
			type
		});
	}
	if ("indexed" in abiParameter && abiParameter.indexed) type = `${type} indexed`;
	if (abiParameter.name) return `${type} ${abiParameter.name}`;
	return type;
}
//#endregion
//#region node_modules/viem/node_modules/abitype/dist/esm/human-readable/formatAbiParameters.js
/**
* Formats {@link AbiParameter}s to human-readable ABI parameters.
*
* @param abiParameters - ABI parameters
* @returns Human-readable ABI parameters
*
* @example
* const result = formatAbiParameters([
*   //  ^? const result: 'address from, uint256 tokenId'
*   { type: 'address', name: 'from' },
*   { type: 'uint256', name: 'tokenId' },
* ])
*/
function formatAbiParameters(abiParameters) {
	let params = "";
	const length = abiParameters.length;
	for (let i = 0; i < length; i++) {
		const abiParameter = abiParameters[i];
		params += formatAbiParameter(abiParameter);
		if (i !== length - 1) params += ", ";
	}
	return params;
}
//#endregion
//#region node_modules/viem/node_modules/abitype/dist/esm/human-readable/formatAbiItem.js
/**
* Formats ABI item (e.g. error, event, function) into human-readable ABI item
*
* @param abiItem - ABI item
* @returns Human-readable ABI item
*/
function formatAbiItem$1(abiItem) {
	if (abiItem.type === "function") return `function ${abiItem.name}(${formatAbiParameters(abiItem.inputs)})${abiItem.stateMutability && abiItem.stateMutability !== "nonpayable" ? ` ${abiItem.stateMutability}` : ""}${abiItem.outputs?.length ? ` returns (${formatAbiParameters(abiItem.outputs)})` : ""}`;
	if (abiItem.type === "event") return `event ${abiItem.name}(${formatAbiParameters(abiItem.inputs)})`;
	if (abiItem.type === "error") return `error ${abiItem.name}(${formatAbiParameters(abiItem.inputs)})`;
	if (abiItem.type === "constructor") return `constructor(${formatAbiParameters(abiItem.inputs)})${abiItem.stateMutability === "payable" ? " payable" : ""}`;
	if (abiItem.type === "fallback") return `fallback() external${abiItem.stateMutability === "payable" ? " payable" : ""}`;
	return "receive() external payable";
}
//#endregion
//#region node_modules/viem/_esm/utils/getAction.js
/**
* Retrieves and returns an action from the client (if exists), and falls
* back to the tree-shakable action.
*
* Useful for extracting overridden actions from a client (ie. if a consumer
* wants to override the `sendTransaction` implementation).
*/
function getAction(client, actionFn, name) {
	const action_implicit = client[actionFn.name];
	if (typeof action_implicit === "function") return action_implicit;
	const action_explicit = client[name];
	if (typeof action_explicit === "function") return action_explicit;
	return (params) => actionFn(client, params);
}
//#endregion
//#region node_modules/viem/_esm/utils/abi/formatAbiItem.js
function formatAbiItem(abiItem, { includeName = false } = {}) {
	if (abiItem.type !== "function" && abiItem.type !== "event" && abiItem.type !== "error") throw new InvalidDefinitionTypeError(abiItem.type);
	return `${abiItem.name}(${formatAbiParams(abiItem.inputs, { includeName })})`;
}
function formatAbiParams(params, { includeName = false } = {}) {
	if (!params) return "";
	return params.map((param) => formatAbiParam(param, { includeName })).join(includeName ? ", " : ",");
}
function formatAbiParam(param, { includeName }) {
	if (param.type.startsWith("tuple")) return `(${formatAbiParams(param.components, { includeName })})${param.type.slice(5)}`;
	return param.type + (includeName && param.name ? ` ${param.name}` : "");
}
//#endregion
//#region node_modules/viem/_esm/utils/data/isHex.js
function isHex(value, { even = false, strict = true } = {}) {
	if (!value) return false;
	if (typeof value !== "string") return false;
	if (even && value.length % 2 !== 0) return false;
	return strict ? /^0x[0-9a-fA-F]*$/.test(value) : value.startsWith("0x");
}
//#endregion
//#region node_modules/viem/_esm/utils/data/size.js
/**
* @description Retrieves the size of the value (in bytes).
*
* @param value The value (hex or byte array) to retrieve the size of.
* @returns The size of the value (in bytes).
*/
function size$1(value) {
	if (isHex(value, { strict: false })) return Math.ceil((value.length - 2) / 2);
	return value.length;
}
//#endregion
//#region node_modules/viem/_esm/errors/version.js
var version = "2.57.20";
//#endregion
//#region node_modules/viem/_esm/errors/base.js
var errorConfig = {
	getDocsUrl: ({ docsBaseUrl, docsPath = "", docsSlug }) => docsPath ? `${docsBaseUrl ?? "https://viem.sh"}${docsPath}${docsSlug ? `#${docsSlug}` : ""}` : void 0,
	version: `viem@${version}`
};
var BaseError = class BaseError extends Error {
	constructor(shortMessage, args = {}) {
		const details = (() => {
			if (args.cause instanceof BaseError) return args.cause.details;
			if (args.cause?.message) return args.cause.message;
			return args.details;
		})();
		const docsPath = (() => {
			if (args.cause instanceof BaseError) return args.cause.docsPath || args.docsPath;
			return args.docsPath;
		})();
		const docsUrl = errorConfig.getDocsUrl?.({
			...args,
			docsPath
		});
		const message = [
			shortMessage || "An error occurred.",
			"",
			...args.metaMessages ? [...args.metaMessages, ""] : [],
			...docsUrl ? [`Docs: ${docsUrl}`] : [],
			...details ? [`Details: ${details}`] : [],
			...errorConfig.version ? [`Version: ${errorConfig.version}`] : []
		].join("\n");
		super(message, args.cause ? { cause: args.cause } : void 0);
		Object.defineProperty(this, "details", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "docsPath", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "metaMessages", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "shortMessage", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "version", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "BaseError"
		});
		this.details = details;
		this.docsPath = docsPath;
		this.metaMessages = args.metaMessages;
		this.name = args.name ?? this.name;
		this.shortMessage = shortMessage;
		this.version = version;
	}
	walk(fn) {
		return walk(this, fn);
	}
};
function walk(err, fn) {
	if (fn?.(err)) return err;
	if (err && typeof err === "object" && "cause" in err && err.cause !== void 0) return walk(err.cause, fn);
	return fn ? null : err;
}
//#endregion
//#region node_modules/viem/_esm/errors/abi.js
var AbiConstructorNotFoundError = class extends BaseError {
	constructor({ docsPath }) {
		super(["A constructor was not found on the ABI.", "Make sure you are using the correct ABI and that the constructor exists on it."].join("\n"), {
			docsPath,
			name: "AbiConstructorNotFoundError"
		});
	}
};
var AbiConstructorParamsNotFoundError = class extends BaseError {
	constructor({ docsPath }) {
		super(["Constructor arguments were provided (`args`), but a constructor parameters (`inputs`) were not found on the ABI.", "Make sure you are using the correct ABI, and that the `inputs` attribute on the constructor exists."].join("\n"), {
			docsPath,
			name: "AbiConstructorParamsNotFoundError"
		});
	}
};
var AbiDecodingDataSizeTooSmallError = class extends BaseError {
	constructor({ data, params, size }) {
		super([`Data size of ${size} bytes is too small for given parameters.`].join("\n"), {
			metaMessages: [`Params: (${formatAbiParams(params, { includeName: true })})`, `Data:   ${data} (${size} bytes)`],
			name: "AbiDecodingDataSizeTooSmallError"
		});
		Object.defineProperty(this, "data", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "params", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "size", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.data = data;
		this.params = params;
		this.size = size;
	}
};
var AbiDecodingZeroDataError = class extends BaseError {
	constructor({ cause } = {}) {
		super("Cannot decode zero data (\"0x\") with ABI parameters.", {
			name: "AbiDecodingZeroDataError",
			cause
		});
	}
};
var AbiEncodingArrayLengthMismatchError = class extends BaseError {
	constructor({ expectedLength, givenLength, type }) {
		super([
			`ABI encoding array length mismatch for type ${type}.`,
			`Expected length: ${expectedLength}`,
			`Given length: ${givenLength}`
		].join("\n"), { name: "AbiEncodingArrayLengthMismatchError" });
	}
};
var AbiEncodingBytesSizeMismatchError = class extends BaseError {
	constructor({ expectedSize, value }) {
		super(`Size of bytes "${value}" (bytes${size$1(value)}) does not match expected size (bytes${expectedSize}).`, { name: "AbiEncodingBytesSizeMismatchError" });
	}
};
var AbiEncodingLengthMismatchError = class extends BaseError {
	constructor({ expectedLength, givenLength }) {
		super([
			"ABI encoding params/values length mismatch.",
			`Expected length (params): ${expectedLength}`,
			`Given length (values): ${givenLength}`
		].join("\n"), { name: "AbiEncodingLengthMismatchError" });
	}
};
var AbiErrorInputsNotFoundError = class extends BaseError {
	constructor(errorName, { docsPath }) {
		super([
			`Arguments (\`args\`) were provided to "${errorName}", but "${errorName}" on the ABI does not contain any parameters (\`inputs\`).`,
			"Cannot encode error result without knowing what the parameter types are.",
			"Make sure you are using the correct ABI and that the inputs exist on it."
		].join("\n"), {
			docsPath,
			name: "AbiErrorInputsNotFoundError"
		});
	}
};
var AbiErrorNotFoundError = class extends BaseError {
	constructor(errorName, { docsPath } = {}) {
		super([`Error ${errorName ? `"${errorName}" ` : ""}not found on ABI.`, "Make sure you are using the correct ABI and that the error exists on it."].join("\n"), {
			docsPath,
			name: "AbiErrorNotFoundError"
		});
	}
};
var AbiErrorSignatureNotFoundError = class extends BaseError {
	constructor(signature, { docsPath, cause }) {
		super([
			`Encoded error signature "${signature}" not found on ABI.`,
			"Make sure you are using the correct ABI and that the error exists on it.",
			`You can look up the decoded signature here: https://4byte.sourcify.dev/?q=${signature}.`
		].join("\n"), {
			docsPath,
			name: "AbiErrorSignatureNotFoundError",
			cause
		});
		Object.defineProperty(this, "signature", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.signature = signature;
	}
};
var AbiEventSignatureEmptyTopicsError = class extends BaseError {
	constructor({ docsPath }) {
		super("Cannot extract event signature from empty topics.", {
			docsPath,
			name: "AbiEventSignatureEmptyTopicsError"
		});
	}
};
var AbiEventSignatureNotFoundError = class extends BaseError {
	constructor(signature, { docsPath }) {
		super([
			`Encoded event signature "${signature}" not found on ABI.`,
			"Make sure you are using the correct ABI and that the event exists on it.",
			`You can look up the signature here: https://4byte.sourcify.dev/?q=${signature}.`
		].join("\n"), {
			docsPath,
			name: "AbiEventSignatureNotFoundError"
		});
	}
};
var AbiFunctionNotFoundError = class extends BaseError {
	constructor(functionName, { docsPath } = {}) {
		super([`Function ${functionName ? `"${functionName}" ` : ""}not found on ABI.`, "Make sure you are using the correct ABI and that the function exists on it."].join("\n"), {
			docsPath,
			name: "AbiFunctionNotFoundError"
		});
	}
};
var AbiFunctionOutputsNotFoundError = class extends BaseError {
	constructor(functionName, { docsPath }) {
		super([
			`Function "${functionName}" does not contain any \`outputs\` on ABI.`,
			"Cannot decode function result without knowing what the parameter types are.",
			"Make sure you are using the correct ABI and that the function exists on it."
		].join("\n"), {
			docsPath,
			name: "AbiFunctionOutputsNotFoundError"
		});
	}
};
var AbiFunctionSignatureNotFoundError = class extends BaseError {
	constructor(signature, { docsPath }) {
		super([
			`Encoded function signature "${signature}" not found on ABI.`,
			"Make sure you are using the correct ABI and that the function exists on it.",
			`You can look up the signature here: https://4byte.sourcify.dev/?q=${signature}.`
		].join("\n"), {
			docsPath,
			name: "AbiFunctionSignatureNotFoundError"
		});
	}
};
var AbiItemAmbiguityError = class extends BaseError {
	constructor(x, y) {
		super("Found ambiguous types in overloaded ABI items.", {
			metaMessages: [
				`\`${x.type}\` in \`${formatAbiItem(x.abiItem)}\`, and`,
				`\`${y.type}\` in \`${formatAbiItem(y.abiItem)}\``,
				"",
				"These types encode differently and cannot be distinguished at runtime.",
				"Remove one of the ambiguous items in the ABI."
			],
			name: "AbiItemAmbiguityError"
		});
	}
};
var BytesSizeMismatchError = class extends BaseError {
	constructor({ expectedSize, givenSize }) {
		super(`Expected bytes${expectedSize}, got bytes${givenSize}.`, { name: "BytesSizeMismatchError" });
	}
};
var DecodeLogDataMismatch = class extends BaseError {
	constructor({ abiItem, data, params, size }) {
		super([`Data size of ${size} bytes is too small for non-indexed event parameters.`].join("\n"), {
			metaMessages: [`Params: (${formatAbiParams(params, { includeName: true })})`, `Data:   ${data} (${size} bytes)`],
			name: "DecodeLogDataMismatch"
		});
		Object.defineProperty(this, "abiItem", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "data", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "params", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "size", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.abiItem = abiItem;
		this.data = data;
		this.params = params;
		this.size = size;
	}
};
var DecodeLogTopicsMismatch = class extends BaseError {
	constructor({ abiItem, param }) {
		super([`Expected a topic for indexed event parameter${param.name ? ` "${param.name}"` : ""} on event "${formatAbiItem(abiItem, { includeName: true })}".`].join("\n"), { name: "DecodeLogTopicsMismatch" });
		Object.defineProperty(this, "abiItem", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.abiItem = abiItem;
	}
};
var InvalidAbiEncodingTypeError = class extends BaseError {
	constructor(type, { docsPath }) {
		super([`Type "${type}" is not a valid encoding type.`, "Please provide a valid ABI type."].join("\n"), {
			docsPath,
			name: "InvalidAbiEncodingType"
		});
	}
};
var InvalidAbiDecodingTypeError = class extends BaseError {
	constructor(type, { docsPath }) {
		super([`Type "${type}" is not a valid decoding type.`, "Please provide a valid ABI type."].join("\n"), {
			docsPath,
			name: "InvalidAbiDecodingType"
		});
	}
};
var InvalidArrayError = class extends BaseError {
	constructor(value) {
		super([`Value "${value}" is not a valid array.`].join("\n"), { name: "InvalidArrayError" });
	}
};
var InvalidDefinitionTypeError = class extends BaseError {
	constructor(type) {
		super([`"${type}" is not a valid definition type.`, "Valid types: \"function\", \"event\", \"error\""].join("\n"), { name: "InvalidDefinitionTypeError" });
	}
};
//#endregion
//#region node_modules/viem/_esm/errors/data.js
var SliceOffsetOutOfBoundsError = class extends BaseError {
	constructor({ offset, position, size }) {
		super(`Slice ${position === "start" ? "starting" : "ending"} at offset "${offset}" is out-of-bounds (size: ${size}).`, { name: "SliceOffsetOutOfBoundsError" });
	}
};
var SizeExceedsPaddingSizeError = class extends BaseError {
	constructor({ size, targetSize, type }) {
		super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} size (${size}) exceeds padding size (${targetSize}).`, { name: "SizeExceedsPaddingSizeError" });
	}
};
var InvalidBytesLengthError = class extends BaseError {
	constructor({ size, targetSize, type }) {
		super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} is expected to be ${targetSize} ${type} long, but is ${size} ${type} long.`, { name: "InvalidBytesLengthError" });
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/data/pad.js
function pad(hexOrBytes, { dir, size = 32 } = {}) {
	if (typeof hexOrBytes === "string") return padHex(hexOrBytes, {
		dir,
		size
	});
	return padBytes(hexOrBytes, {
		dir,
		size
	});
}
function padHex(hex_, { dir, size = 32 } = {}) {
	if (size === null) return hex_;
	const hex = hex_.replace("0x", "");
	if (hex.length > size * 2) throw new SizeExceedsPaddingSizeError({
		size: Math.ceil(hex.length / 2),
		targetSize: size,
		type: "hex"
	});
	return `0x${hex[dir === "right" ? "padEnd" : "padStart"](size * 2, "0")}`;
}
function padBytes(bytes, { dir, size = 32 } = {}) {
	if (size === null) return bytes;
	if (bytes.length > size) throw new SizeExceedsPaddingSizeError({
		size: bytes.length,
		targetSize: size,
		type: "bytes"
	});
	const paddedBytes = new Uint8Array(size);
	for (let i = 0; i < size; i++) {
		const padEnd = dir === "right";
		paddedBytes[padEnd ? i : size - i - 1] = bytes[padEnd ? i : bytes.length - i - 1];
	}
	return paddedBytes;
}
//#endregion
//#region node_modules/viem/_esm/errors/encoding.js
var IntegerOutOfRangeError = class extends BaseError {
	constructor({ max, min, signed, size, value }) {
		super(`Number "${value}" is not in safe ${size ? `${size * 8}-bit ${signed ? "signed" : "unsigned"} ` : ""}integer range ${max ? `(${min} to ${max})` : `(above ${min})`}`, { name: "IntegerOutOfRangeError" });
	}
};
var InvalidBytesBooleanError = class extends BaseError {
	constructor(bytes) {
		super(`Bytes value "${bytes}" is not a valid boolean. The bytes array must contain a single byte of either a 0 or 1 value.`, { name: "InvalidBytesBooleanError" });
	}
};
var InvalidHexValueError = class extends BaseError {
	constructor(value) {
		super(`Hex value "${value}" is an odd length (${value.length}). It must be an even length.`, { name: "InvalidHexValueError" });
	}
};
var RlpDepthLimitExceededError = class extends BaseError {
	constructor({ limit }) {
		super(`RLP depth limit of \`${limit}\` exceeded.`, { name: "RlpDepthLimitExceededError" });
	}
};
var RlpListBoundaryExceededError = class extends BaseError {
	constructor({ consumed, declared }) {
		super(`RLP list items consumed \`${consumed}\` bytes but the list declared a length of \`${declared}\`.`, { name: "RlpListBoundaryExceededError" });
	}
};
/** Thrown when an RLP payload uses a non-minimal length prefix or wraps a single byte below `0x80` in a length prefix. */
var RlpNonCanonicalError = class extends BaseError {
	constructor({ reason }) {
		super(`RLP payload is not canonically encoded: ${reason}.`, { name: "RlpNonCanonicalError" });
	}
};
var RlpTrailingBytesError = class extends BaseError {
	constructor({ count }) {
		super(`RLP payload encodes a single item, but \`${count}\` trailing ${count === 1 ? "byte remains" : "bytes remain"}.`, { name: "RlpTrailingBytesError" });
	}
};
var SizeOverflowError = class extends BaseError {
	constructor({ givenSize, maxSize }) {
		super(`Size cannot exceed ${maxSize} bytes. Given size: ${givenSize} bytes.`, { name: "SizeOverflowError" });
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/data/trim.js
function trim(hexOrBytes, { dir = "left" } = {}) {
	let data = typeof hexOrBytes === "string" ? hexOrBytes.replace("0x", "") : hexOrBytes;
	let sliceLength = 0;
	for (let i = 0; i < data.length - 1; i++) if (data[dir === "left" ? i : data.length - i - 1].toString() === "0") sliceLength++;
	else break;
	data = dir === "left" ? data.slice(sliceLength) : data.slice(0, data.length - sliceLength);
	if (typeof hexOrBytes === "string") {
		if (data.length === 1 && dir === "right") data = `${data}0`;
		return `0x${data.length % 2 === 1 ? `0${data}` : data}`;
	}
	return data;
}
//#endregion
//#region node_modules/viem/_esm/utils/encoding/fromHex.js
function assertSize(hexOrBytes, { size }) {
	if (size$1(hexOrBytes) > size) throw new SizeOverflowError({
		givenSize: size$1(hexOrBytes),
		maxSize: size
	});
}
/**
* Decodes a hex value into a bigint.
*
* - Docs: https://viem.sh/docs/utilities/fromHex#hextobigint
*
* @param hex Hex value to decode.
* @param opts Options.
* @returns BigInt value.
*
* @example
* import { hexToBigInt } from 'viem'
* const data = hexToBigInt('0x1a4', { signed: true })
* // 420n
*
* @example
* import { hexToBigInt } from 'viem'
* const data = hexToBigInt('0x00000000000000000000000000000000000000000000000000000000000001a4', { size: 32 })
* // 420n
*/
function hexToBigInt(hex, opts = {}) {
	const { signed } = opts;
	if (opts.size) assertSize(hex, { size: opts.size });
	const value = BigInt(hex);
	if (!signed) return value;
	const size = Math.ceil((hex.length - 2) / 2);
	if (value <= (1n << BigInt(size) * 8n - 1n) - 1n) return value;
	return value - BigInt(`0x${"f".padStart(size * 2, "f")}`) - 1n;
}
/**
* Decodes a hex string into a number.
*
* - Docs: https://viem.sh/docs/utilities/fromHex#hextonumber
*
* @param hex Hex value to decode.
* @param opts Options.
* @returns Number value.
*
* @example
* import { hexToNumber } from 'viem'
* const data = hexToNumber('0x1a4')
* // 420
*
* @example
* import { hexToNumber } from 'viem'
* const data = hexToNumber('0x00000000000000000000000000000000000000000000000000000000000001a4', { size: 32 })
* // 420
*/
function hexToNumber(hex, opts = {}) {
	const value = hexToBigInt(hex, opts);
	const number = Number(value);
	if (!Number.isSafeInteger(number)) throw new IntegerOutOfRangeError({
		max: `${Number.MAX_SAFE_INTEGER}`,
		min: `${Number.MIN_SAFE_INTEGER}`,
		signed: opts.signed,
		size: opts.size,
		value: `${value}n`
	});
	return number;
}
//#endregion
//#region node_modules/viem/_esm/utils/encoding/toHex.js
var hexes = /*#__PURE__*/ Array.from({ length: 256 }, (_v, i) => i.toString(16).padStart(2, "0"));
/**
* Encodes a string, number, bigint, or ByteArray into a hex string
*
* - Docs: https://viem.sh/docs/utilities/toHex
* - Example: https://viem.sh/docs/utilities/toHex#usage
*
* @param value Value to encode.
* @param opts Options.
* @returns Hex value.
*
* @example
* import { toHex } from 'viem'
* const data = toHex('Hello world')
* // '0x48656c6c6f20776f726c6421'
*
* @example
* import { toHex } from 'viem'
* const data = toHex(420)
* // '0x1a4'
*
* @example
* import { toHex } from 'viem'
* const data = toHex('Hello world', { size: 32 })
* // '0x48656c6c6f20776f726c64210000000000000000000000000000000000000000'
*/
function toHex(value, opts = {}) {
	if (typeof value === "number" || typeof value === "bigint") return numberToHex(value, opts);
	if (typeof value === "string") return stringToHex(value, opts);
	if (typeof value === "boolean") return boolToHex(value, opts);
	return bytesToHex(value, opts);
}
/**
* Encodes a boolean into a hex string
*
* - Docs: https://viem.sh/docs/utilities/toHex#booltohex
*
* @param value Value to encode.
* @param opts Options.
* @returns Hex value.
*
* @example
* import { boolToHex } from 'viem'
* const data = boolToHex(true)
* // '0x1'
*
* @example
* import { boolToHex } from 'viem'
* const data = boolToHex(false)
* // '0x0'
*
* @example
* import { boolToHex } from 'viem'
* const data = boolToHex(true, { size: 32 })
* // '0x0000000000000000000000000000000000000000000000000000000000000001'
*/
function boolToHex(value, opts = {}) {
	const hex = `0x${Number(value)}`;
	if (typeof opts.size === "number") {
		assertSize(hex, { size: opts.size });
		return pad(hex, { size: opts.size });
	}
	return hex;
}
/**
* Encodes a bytes array into a hex string
*
* - Docs: https://viem.sh/docs/utilities/toHex#bytestohex
*
* @param value Value to encode.
* @param opts Options.
* @returns Hex value.
*
* @example
* import { bytesToHex } from 'viem'
* const data = bytesToHex(Uint8Array.from([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33])
* // '0x48656c6c6f20576f726c6421'
*
* @example
* import { bytesToHex } from 'viem'
* const data = bytesToHex(Uint8Array.from([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33]), { size: 32 })
* // '0x48656c6c6f20576f726c64210000000000000000000000000000000000000000'
*/
function bytesToHex(value, opts = {}) {
	let string = "";
	for (let i = 0; i < value.length; i++) string += hexes[value[i]];
	const hex = `0x${string}`;
	if (typeof opts.size === "number") {
		assertSize(hex, { size: opts.size });
		return pad(hex, {
			dir: "right",
			size: opts.size
		});
	}
	return hex;
}
/**
* Encodes a number or bigint into a hex string
*
* - Docs: https://viem.sh/docs/utilities/toHex#numbertohex
*
* @param value Value to encode.
* @param opts Options.
* @returns Hex value.
*
* @example
* import { numberToHex } from 'viem'
* const data = numberToHex(420)
* // '0x1a4'
*
* @example
* import { numberToHex } from 'viem'
* const data = numberToHex(420, { size: 32 })
* // '0x00000000000000000000000000000000000000000000000000000000000001a4'
*/
function numberToHex(value_, opts = {}) {
	const { signed, size } = opts;
	const value = BigInt(value_);
	let maxValue;
	if (size) {
		if (signed) maxValue = (1n << BigInt(size) * 8n - 1n) - 1n;
		else maxValue = 2n ** (BigInt(size) * 8n) - 1n;
	} else if (typeof value_ === "number") maxValue = BigInt(Number.MAX_SAFE_INTEGER);
	const minValue = typeof maxValue === "bigint" && signed ? -maxValue - 1n : 0;
	if (maxValue && value > maxValue || value < minValue) {
		const suffix = typeof value_ === "bigint" ? "n" : "";
		throw new IntegerOutOfRangeError({
			max: maxValue ? `${maxValue}${suffix}` : void 0,
			min: `${minValue}${suffix}`,
			signed,
			size,
			value: `${value_}${suffix}`
		});
	}
	const hex = `0x${(signed && value < 0 ? (1n << BigInt(size * 8)) + BigInt(value) : value).toString(16)}`;
	if (size) return pad(hex, { size });
	return hex;
}
var encoder$1 = /*#__PURE__*/ new TextEncoder();
/**
* Encodes a UTF-8 string into a hex string
*
* - Docs: https://viem.sh/docs/utilities/toHex#stringtohex
*
* @param value Value to encode.
* @param opts Options.
* @returns Hex value.
*
* @example
* import { stringToHex } from 'viem'
* const data = stringToHex('Hello World!')
* // '0x48656c6c6f20576f726c6421'
*
* @example
* import { stringToHex } from 'viem'
* const data = stringToHex('Hello World!', { size: 32 })
* // '0x48656c6c6f20576f726c64210000000000000000000000000000000000000000'
*/
function stringToHex(value_, opts = {}) {
	return bytesToHex(encoder$1.encode(value_), opts);
}
//#endregion
//#region node_modules/viem/_esm/utils/encoding/toBytes.js
var encoder = /*#__PURE__*/ new TextEncoder();
/**
* Encodes a UTF-8 string, hex value, bigint, number or boolean to a byte array.
*
* - Docs: https://viem.sh/docs/utilities/toBytes
* - Example: https://viem.sh/docs/utilities/toBytes#usage
*
* @param value Value to encode.
* @param opts Options.
* @returns Byte array value.
*
* @example
* import { toBytes } from 'viem'
* const data = toBytes('Hello world')
* // Uint8Array([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33])
*
* @example
* import { toBytes } from 'viem'
* const data = toBytes(420)
* // Uint8Array([1, 164])
*
* @example
* import { toBytes } from 'viem'
* const data = toBytes(420, { size: 4 })
* // Uint8Array([0, 0, 1, 164])
*/
function toBytes(value, opts = {}) {
	if (typeof value === "number" || typeof value === "bigint") return numberToBytes(value, opts);
	if (typeof value === "boolean") return boolToBytes(value, opts);
	if (isHex(value)) return hexToBytes(value, opts);
	return stringToBytes(value, opts);
}
/**
* Encodes a boolean into a byte array.
*
* - Docs: https://viem.sh/docs/utilities/toBytes#booltobytes
*
* @param value Boolean value to encode.
* @param opts Options.
* @returns Byte array value.
*
* @example
* import { boolToBytes } from 'viem'
* const data = boolToBytes(true)
* // Uint8Array([1])
*
* @example
* import { boolToBytes } from 'viem'
* const data = boolToBytes(true, { size: 32 })
* // Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1])
*/
function boolToBytes(value, opts = {}) {
	const bytes = /* @__PURE__ */ new Uint8Array(1);
	bytes[0] = Number(value);
	if (typeof opts.size === "number") {
		assertSize(bytes, { size: opts.size });
		return pad(bytes, { size: opts.size });
	}
	return bytes;
}
var charCodeMap = {
	zero: 48,
	nine: 57,
	A: 65,
	F: 70,
	a: 97,
	f: 102
};
function charCodeToBase16(char) {
	if (char >= charCodeMap.zero && char <= charCodeMap.nine) return char - charCodeMap.zero;
	if (char >= charCodeMap.A && char <= charCodeMap.F) return char - (charCodeMap.A - 10);
	if (char >= charCodeMap.a && char <= charCodeMap.f) return char - (charCodeMap.a - 10);
}
/**
* Encodes a hex string into a byte array.
*
* - Docs: https://viem.sh/docs/utilities/toBytes#hextobytes
*
* @param hex Hex string to encode.
* @param opts Options.
* @returns Byte array value.
*
* @example
* import { hexToBytes } from 'viem'
* const data = hexToBytes('0x48656c6c6f20776f726c6421')
* // Uint8Array([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33])
*
* @example
* import { hexToBytes } from 'viem'
* const data = hexToBytes('0x48656c6c6f20776f726c6421', { size: 32 })
* // Uint8Array([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
*/
function hexToBytes(hex, opts = {}) {
	let hexString = hex.slice(2);
	if (hexString.length % 2) hexString = `0${hexString}`;
	if (opts.size) {
		assertSize(hex, { size: opts.size });
		hexString = hexString.padEnd(opts.size * 2, "0");
	}
	const length = hexString.length / 2;
	const bytes = new Uint8Array(length);
	for (let index = 0, j = 0; index < length; index++) {
		const nibbleLeft = charCodeToBase16(hexString.charCodeAt(j++));
		const nibbleRight = charCodeToBase16(hexString.charCodeAt(j++));
		if (nibbleLeft === void 0 || nibbleRight === void 0) throw new BaseError(`Invalid byte sequence ("${hexString[j - 2]}${hexString[j - 1]}" in "${hexString}").`);
		bytes[index] = nibbleLeft * 16 + nibbleRight;
	}
	return bytes;
}
/**
* Encodes a number into a byte array.
*
* - Docs: https://viem.sh/docs/utilities/toBytes#numbertobytes
*
* @param value Number to encode.
* @param opts Options.
* @returns Byte array value.
*
* @example
* import { numberToBytes } from 'viem'
* const data = numberToBytes(420)
* // Uint8Array([1, 164])
*
* @example
* import { numberToBytes } from 'viem'
* const data = numberToBytes(420, { size: 4 })
* // Uint8Array([0, 0, 1, 164])
*/
function numberToBytes(value, opts) {
	return hexToBytes(numberToHex(value, opts));
}
/**
* Encodes a UTF-8 string into a byte array.
*
* - Docs: https://viem.sh/docs/utilities/toBytes#stringtobytes
*
* @param value String to encode.
* @param opts Options.
* @returns Byte array value.
*
* @example
* import { stringToBytes } from 'viem'
* const data = stringToBytes('Hello world!')
* // Uint8Array([72, 101, 108, 108, 111, 32, 119, 111, 114, 108, 100, 33])
*
* @example
* import { stringToBytes } from 'viem'
* const data = stringToBytes('Hello world!', { size: 32 })
* // Uint8Array([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
*/
function stringToBytes(value, opts = {}) {
	const bytes = encoder.encode(value);
	if (typeof opts.size === "number") {
		assertSize(bytes, { size: opts.size });
		return pad(bytes, {
			dir: "right",
			size: opts.size
		});
	}
	return bytes;
}
//#endregion
//#region node_modules/viem/_esm/utils/hash/keccak256.js
function keccak256(value, to_) {
	const to = to_ || "hex";
	const bytes = keccak_256$1(isHex(value, { strict: false }) ? toBytes(value) : value);
	if (to === "bytes") return bytes;
	return toHex(bytes);
}
//#endregion
//#region node_modules/viem/_esm/utils/lru.js
/**
* Map with a LRU (Least recently used) policy.
*
* @link https://en.wikipedia.org/wiki/Cache_replacement_policies#LRU
*/
var LruMap = class extends Map {
	constructor(size) {
		super();
		Object.defineProperty(this, "maxSize", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.maxSize = size;
	}
	get(key) {
		const value = super.get(key);
		if (super.has(key)) {
			super.delete(key);
			super.set(key, value);
		}
		return value;
	}
	set(key, value) {
		if (super.has(key)) super.delete(key);
		super.set(key, value);
		if (this.maxSize && this.size > this.maxSize) {
			const firstKey = super.keys().next().value;
			if (firstKey !== void 0) super.delete(firstKey);
		}
		return this;
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/hash/hashSignature.js
var hash = (value) => keccak256(toBytes(value));
function hashSignature(sig) {
	return hash(sig);
}
//#endregion
//#region node_modules/viem/_esm/utils/hash/normalizeSignature.js
function normalizeSignature(signature) {
	let active = true;
	let current = "";
	let level = 0;
	let result = "";
	let valid = false;
	for (let i = 0; i < signature.length; i++) {
		const char = signature[i];
		if ([
			"(",
			")",
			","
		].includes(char)) active = true;
		if (char === "(") level++;
		if (char === ")") level--;
		if (!active) continue;
		if (level === 0) {
			if (char === " " && [
				"event",
				"function",
				"error",
				""
			].includes(result)) result = "";
			else {
				result += char;
				if (char === ")") {
					valid = true;
					break;
				}
			}
			continue;
		}
		if (char === " ") {
			if (!current.endsWith(",") && !current.endsWith("(")) {
				current = "";
				active = false;
			}
			continue;
		}
		result += char;
		current += char;
	}
	if (!valid) throw new BaseError("Unable to normalize signature.");
	return result;
}
//#endregion
//#region node_modules/viem/_esm/utils/hash/toSignature.js
/**
* Returns the signature for a given function, event, or error definition.
*
* @example
* const signature = toSignature('function ownerOf(uint256 tokenId)')
* // 'ownerOf(uint256)'
*
* @example
* const signature_3 = toSignature({
*   name: 'ownerOf',
*   type: 'function',
*   inputs: [{ name: 'tokenId', type: 'uint256' }],
*   outputs: [],
*   stateMutability: 'view',
* })
* // 'ownerOf(uint256)'
*/
var toSignature = (def) => {
	return normalizeSignature((() => {
		if (typeof def === "string") return def;
		return formatAbiItem$1(def);
	})());
};
//#endregion
//#region node_modules/viem/_esm/utils/hash/toSignatureHash.js
/** Signature hashes keyed by their definition, since hashing is costly. */
var signatureHashCache = /*#__PURE__*/ new LruMap(8192);
/**
* Returns the hash (of the function/event/error signature) for a given function, event, or error definition.
*/
function toSignatureHash(fn) {
	const definition = typeof fn === "string" ? fn : formatAbiItem$1(fn);
	const cached = signatureHashCache.get(definition);
	if (cached) return cached;
	const hash = hashSignature(toSignature(definition));
	signatureHashCache.set(definition, hash);
	return hash;
}
//#endregion
//#region node_modules/viem/_esm/utils/hash/toEventSelector.js
/**
* Returns the event selector for a given event definition.
*
* @example
* const selector = toEventSelector('Transfer(address indexed from, address indexed to, uint256 amount)')
* // 0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef
*/
var toEventSelector = toSignatureHash;
//#endregion
//#region node_modules/viem/_esm/errors/address.js
var InvalidAddressError = class extends BaseError {
	constructor({ address }) {
		super(`Address "${address}" is invalid.`, {
			metaMessages: ["- Address must be a hex value of 20 bytes (40 hex characters).", "- Address must match its checksum counterpart."],
			name: "InvalidAddressError"
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/address/getAddress.js
var checksumAddressCache = /*#__PURE__*/ new LruMap(8192);
/**
* Returns the [EIP-55](https://eips.ethereum.org/EIPS/eip-55) checksummed form
* of an address. The input's casing is ignored.
*
* Does not validate the input; use {@link getAddress} for untrusted strings.
*/
function checksumAddress(address_, chainId) {
	const lower = address_.toLowerCase();
	const cacheKey = `${lower}.${chainId}`;
	const cached = checksumAddressCache.get(cacheKey);
	if (cached) return cached;
	const hexAddress = chainId ? `${chainId}${lower}` : lower.substring(2);
	const hash = keccak256(stringToBytes(hexAddress), "bytes");
	const address = (chainId ? hexAddress.substring(`${chainId}0x`.length) : hexAddress).split("");
	for (let i = 0; i < 40; i += 2) {
		if (hash[i >> 1] >> 4 >= 8 && address[i]) address[i] = address[i].toUpperCase();
		if ((hash[i >> 1] & 15) >= 8 && address[i + 1]) address[i + 1] = address[i + 1].toUpperCase();
	}
	const result = `0x${address.join("")}`;
	checksumAddressCache.set(cacheKey, result);
	return result;
}
/**
* Converts an address into its [EIP-55](https://eips.ethereum.org/EIPS/eip-55)
* checksummed form. Throws if the string is not a `0x`-prefixed, 20-byte hex
* string.
*
* The input's casing is ignored, so an address with a wrong checksum is
* returned with the correct one. To reject a wrong checksum, check the input
* with {@link isAddress} first.
*
* - Docs: https://viem.sh/docs/utilities/getAddress
*
* @example
* import { getAddress } from 'viem'
*
* getAddress('0x787bc77f1700dce0f8c1581c18a12d3153d1b150')
* // '0x787bc77F1700DCE0f8c1581c18A12d3153D1B150'
*/
function getAddress(address, chainId) {
	if (!isAddress(address, { strict: false })) throw new InvalidAddressError({ address });
	return checksumAddress(address, chainId);
}
//#endregion
//#region node_modules/viem/_esm/utils/address/isAddress.js
var addressRegex = /^0x[a-fA-F0-9]{40}$/;
/** @internal */
var isAddressCache = /*#__PURE__*/ new LruMap(8192);
/**
* Checks if a string is a valid address.
*
* In strict mode (the default), a mixed-case address must match its
* [EIP-55](https://eips.ethereum.org/EIPS/eip-55) checksum. An all-lowercase
* address has no checksum and is valid.
*
* Use this to validate user input. {@link getAddress} does not validate the
* checksum; it returns the checksummed form of any casing.
*
* - Docs: https://viem.sh/docs/utilities/isAddress
*
* @example
* import { isAddress } from 'viem'
*
* isAddress('0x787bc77F1700DCE0f8c1581c18A12d3153D1B150')
* // true
* isAddress('0x787bc77F1700DCE0f8c1581c18A12d3153D1b150') // last `B` lowercased
* // false
* isAddress('0x787bc77f1700dce0f8c1581c18a12d3153d1b150')
* // true
*/
function isAddress(address, options) {
	const { strict = true } = options ?? {};
	if (!addressRegex.test(address)) return false;
	if (!strict || address.toLowerCase() === address) return true;
	let result = isAddressCache.get(address);
	if (result === void 0) {
		result = checksumAddress(address) === address;
		isAddressCache.set(address, result);
	}
	return result;
}
//#endregion
//#region node_modules/viem/_esm/utils/data/concat.js
function concat(values) {
	if (typeof values[0] === "string") return concatHex(values);
	return concatBytes(values);
}
function concatBytes(values) {
	let length = 0;
	for (const arr of values) length += arr.length;
	const result = new Uint8Array(length);
	let offset = 0;
	for (const arr of values) {
		result.set(arr, offset);
		offset += arr.length;
	}
	return result;
}
function concatHex(values) {
	return `0x${values.reduce((acc, x) => acc + x.replace("0x", ""), "")}`;
}
//#endregion
//#region node_modules/viem/_esm/utils/data/slice.js
/**
* @description Returns a section of the hex or byte array given a start/end bytes offset.
*
* @param value The hex or byte array to slice.
* @param start The start offset (in bytes).
* @param end The end offset (in bytes).
*/
function slice(value, start, end, { strict } = {}) {
	if (isHex(value, { strict: false })) return sliceHex(value, start, end, { strict });
	return sliceBytes(value, start, end, { strict });
}
function assertStartOffset(value, start) {
	if (typeof start === "number" && start > 0 && start > size$1(value) - 1) throw new SliceOffsetOutOfBoundsError({
		offset: start,
		position: "start",
		size: size$1(value)
	});
}
function assertEndOffset(value, start, end) {
	if (typeof start === "number" && typeof end === "number" && size$1(value) !== end - start) throw new SliceOffsetOutOfBoundsError({
		offset: end,
		position: "end",
		size: size$1(value)
	});
}
/**
* @description Returns a section of the byte array given a start/end bytes offset.
*
* @param value The byte array to slice.
* @param start The start offset (in bytes).
* @param end The end offset (in bytes).
*/
function sliceBytes(value_, start, end, { strict } = {}) {
	assertStartOffset(value_, start);
	const value = value_.slice(start, end);
	if (strict) assertEndOffset(value, start, end);
	return value;
}
/**
* @description Returns a section of the hex value given a start/end bytes offset.
*
* @param value The hex value to slice.
* @param start The start offset (in bytes).
* @param end The end offset (in bytes).
*/
function sliceHex(value_, start, end, { strict } = {}) {
	assertStartOffset(value_, start);
	const value = `0x${value_.replace("0x", "").slice((start ?? 0) * 2, (end ?? value_.length) * 2)}`;
	if (strict) assertEndOffset(value, start, end);
	return value;
}
//#endregion
//#region node_modules/viem/_esm/utils/regex.js
var bytesRegex = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/;
var integerRegex = /^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;
//#endregion
//#region node_modules/viem/_esm/utils/abi/encodeAbiParameters.js
/**
* @description Encodes a list of primitive values into an ABI-encoded hex value.
*
* - Docs: https://viem.sh/docs/abi/encodeAbiParameters#encodeabiparameters
*
*   Generates ABI encoded data using the [ABI specification](https://docs.soliditylang.org/en/latest/abi-spec), given a set of ABI parameters (inputs/outputs) and their corresponding values.
*
* @param params - a set of ABI Parameters (params), that can be in the shape of the inputs or outputs attribute of an ABI Item.
* @param values - a set of values (values) that correspond to the given params.
* @example
* ```typescript
* import { encodeAbiParameters } from 'viem'
*
* const encodedData = encodeAbiParameters(
*   [
*     { name: 'x', type: 'string' },
*     { name: 'y', type: 'uint' },
*     { name: 'z', type: 'bool' }
*   ],
*   ['wagmi', 420n, true]
* )
* ```
*
* You can also pass in Human Readable parameters with the parseAbiParameters utility.
*
* @example
* ```typescript
* import { encodeAbiParameters, parseAbiParameters } from 'viem'
*
* const encodedData = encodeAbiParameters(
*   parseAbiParameters('string x, uint y, bool z'),
*   ['wagmi', 420n, true]
* )
* ```
*/
function encodeAbiParameters(params, values) {
	if (params.length !== values.length) throw new AbiEncodingLengthMismatchError({
		expectedLength: params.length,
		givenLength: values.length
	});
	return encodeParams(prepareParams({
		params,
		values
	}));
}
function prepareParams({ params, values }) {
	const preparedParams = [];
	for (let i = 0; i < params.length; i++) preparedParams.push(prepareParam({
		param: params[i],
		value: values[i]
	}));
	return preparedParams;
}
function prepareParam({ param, value }) {
	const arrayComponents = getArrayComponents(param.type);
	if (arrayComponents) {
		const [length, type] = arrayComponents;
		return encodeArray(value, {
			length,
			param: {
				...param,
				type
			}
		});
	}
	if (param.type === "tuple") return encodeTuple(value, { param });
	if (param.type === "address") return encodeAddress(value);
	if (param.type === "bool") return encodeBool(value);
	if (param.type.startsWith("uint") || param.type.startsWith("int")) {
		const signed = param.type.startsWith("int");
		const [, , size = "256"] = integerRegex.exec(param.type) ?? [];
		return encodeNumber(value, {
			signed,
			size: Number(size)
		});
	}
	if (param.type.startsWith("bytes")) return encodeBytes(value, { param });
	if (param.type === "string") return encodeString(value);
	throw new InvalidAbiEncodingTypeError(param.type, { docsPath: "/docs/contract/encodeAbiParameters" });
}
function encodeParams(preparedParams) {
	let staticSize = 0;
	for (let i = 0; i < preparedParams.length; i++) {
		const { dynamic, encoded } = preparedParams[i];
		if (dynamic) staticSize += 32;
		else staticSize += size$1(encoded);
	}
	const staticParams = [];
	const dynamicParams = [];
	let dynamicSize = 0;
	for (let i = 0; i < preparedParams.length; i++) {
		const { dynamic, encoded } = preparedParams[i];
		if (dynamic) {
			staticParams.push(numberToHex(staticSize + dynamicSize, { size: 32 }));
			dynamicParams.push(encoded);
			dynamicSize += size$1(encoded);
		} else staticParams.push(encoded);
	}
	return concatHex([...staticParams, ...dynamicParams]);
}
function encodeAddress(value) {
	if (!isAddress(value)) throw new InvalidAddressError({ address: value });
	return {
		dynamic: false,
		encoded: padHex(value.toLowerCase())
	};
}
function encodeArray(value, { length, param }) {
	const dynamic = length === null;
	if (!Array.isArray(value)) throw new InvalidArrayError(value);
	if (!dynamic && value.length !== length) throw new AbiEncodingArrayLengthMismatchError({
		expectedLength: length,
		givenLength: value.length,
		type: `${param.type}[${length}]`
	});
	let dynamicChild = value.length === 0 && isDynamicType(param);
	const preparedParams = [];
	for (let i = 0; i < value.length; i++) {
		const preparedParam = prepareParam({
			param,
			value: value[i]
		});
		if (preparedParam.dynamic) dynamicChild = true;
		preparedParams.push(preparedParam);
	}
	if (dynamic || dynamicChild) {
		const data = encodeParams(preparedParams);
		if (dynamic) return {
			dynamic: true,
			encoded: concatHex([numberToHex(preparedParams.length, { size: 32 }), data])
		};
		if (dynamicChild) return {
			dynamic: true,
			encoded: data
		};
	}
	return {
		dynamic: false,
		encoded: concatHex(preparedParams.map(({ encoded }) => encoded))
	};
}
function encodeBytes(value, { param }) {
	const [, paramSize] = param.type.split("bytes");
	const hex = value.length % 2 ? `0x0${value.slice(2)}` : value;
	const bytesSize = size$1(hex);
	if (!paramSize) {
		let value_ = hex;
		if (bytesSize % 32 !== 0) value_ = padHex(value_, {
			dir: "right",
			size: Math.ceil(bytesSize / 32) * 32
		});
		return {
			dynamic: true,
			encoded: concatHex([padHex(numberToHex(bytesSize, { size: 32 })), value_])
		};
	}
	if (bytesSize !== Number.parseInt(paramSize, 10)) throw new AbiEncodingBytesSizeMismatchError({
		expectedSize: Number.parseInt(paramSize, 10),
		value
	});
	return {
		dynamic: false,
		encoded: padHex(hex, { dir: "right" })
	};
}
function encodeBool(value) {
	if (typeof value !== "boolean") throw new BaseError(`Invalid boolean value: "${value}" (type: ${typeof value}). Expected: \`true\` or \`false\`.`);
	return {
		dynamic: false,
		encoded: padHex(boolToHex(value))
	};
}
function encodeNumber(value, { signed, size = 256 }) {
	if (typeof size === "number") {
		const max = 2n ** (BigInt(size) - (signed ? 1n : 0n)) - 1n;
		const min = signed ? -max - 1n : 0n;
		if (value > max || value < min) throw new IntegerOutOfRangeError({
			max: max.toString(),
			min: min.toString(),
			signed,
			size: size / 8,
			value: value.toString()
		});
	}
	return {
		dynamic: false,
		encoded: numberToHex(value, {
			size: 32,
			signed
		})
	};
}
function encodeString(value) {
	const hexValue = stringToHex(value);
	const partsLength = Math.ceil(size$1(hexValue) / 32);
	const parts = [];
	for (let i = 0; i < partsLength; i++) parts.push(padHex(slice(hexValue, i * 32, (i + 1) * 32), { dir: "right" }));
	return {
		dynamic: true,
		encoded: concatHex([padHex(numberToHex(size$1(hexValue), { size: 32 })), ...parts])
	};
}
function encodeTuple(value, { param }) {
	let dynamic = false;
	const preparedParams = [];
	for (let i = 0; i < param.components.length; i++) {
		const param_ = param.components[i];
		const preparedParam = prepareParam({
			param: param_,
			value: value[Array.isArray(value) ? i : param_.name]
		});
		preparedParams.push(preparedParam);
		if (preparedParam.dynamic) dynamic = true;
	}
	return {
		dynamic,
		encoded: dynamic ? encodeParams(preparedParams) : concatHex(preparedParams.map(({ encoded }) => encoded))
	};
}
function getArrayComponents(type) {
	const matches = type.match(/^(.*)\[(\d+)?\]$/);
	return matches ? [matches[2] ? Number(matches[2]) : null, matches[1]] : void 0;
}
function isDynamicType(param) {
	const { type } = param;
	if (type === "string") return true;
	if (type === "bytes") return true;
	if (type.endsWith("[]")) return true;
	if (type === "tuple") return param.components.some(isDynamicType);
	const arrayComponents = getArrayComponents(type);
	if (arrayComponents) return isDynamicType({
		...param,
		type: arrayComponents[1]
	});
	return false;
}
//#endregion
//#region node_modules/viem/_esm/utils/hash/toFunctionSelector.js
/**
* Returns the function selector for a given function definition.
*
* @example
* const selector = toFunctionSelector('function ownerOf(uint256 tokenId)')
* // 0x6352211e
*/
var toFunctionSelector = (fn) => slice(toSignatureHash(fn), 0, 4);
//#endregion
//#region node_modules/viem/_esm/utils/abi/getAbiItem.js
function getAbiItem(parameters) {
	const { abi, args = [], name } = parameters;
	const isSelector = isHex(name, { strict: false });
	const abiItems = abi.filter((abiItem) => {
		if (isSelector) {
			if (abiItem.type === "function") return toFunctionSelector(abiItem) === name;
			if (abiItem.type === "event") return toEventSelector(abiItem) === name;
			return false;
		}
		return "name" in abiItem && abiItem.name === name;
	});
	if (abiItems.length === 0) return void 0;
	if (abiItems.length === 1) return abiItems[0];
	let matchedAbiItem;
	for (const abiItem of abiItems) {
		if (!("inputs" in abiItem)) continue;
		if (!args || args.length === 0) {
			if (!abiItem.inputs || abiItem.inputs.length === 0) return abiItem;
			continue;
		}
		if (!abiItem.inputs) continue;
		if (abiItem.inputs.length === 0) continue;
		if (abiItem.inputs.length !== args.length) continue;
		if (args.every((arg, index) => {
			const abiParameter = "inputs" in abiItem && abiItem.inputs[index];
			if (!abiParameter) return false;
			return isArgOfType(arg, abiParameter);
		})) {
			if (matchedAbiItem && "inputs" in matchedAbiItem && matchedAbiItem.inputs) {
				const ambiguousTypes = getAmbiguousTypes(abiItem.inputs, matchedAbiItem.inputs, args);
				if (ambiguousTypes) throw new AbiItemAmbiguityError({
					abiItem,
					type: ambiguousTypes[0]
				}, {
					abiItem: matchedAbiItem,
					type: ambiguousTypes[1]
				});
			}
			matchedAbiItem = abiItem;
		}
	}
	if (matchedAbiItem) return matchedAbiItem;
	return abiItems[0];
}
/** @internal */
function isArgOfType(arg, abiParameter) {
	const argType = typeof arg;
	const abiParameterType = abiParameter.type;
	switch (abiParameterType) {
		case "address": return isAddress(arg, { strict: false });
		case "bool": return argType === "boolean";
		case "function": return argType === "string";
		case "string": return argType === "string";
		default: {
			if (abiParameterType === "tuple" && "components" in abiParameter) return Object.values(abiParameter.components).every((component, index) => {
				return argType === "object" && isArgOfType(getComponentValue(arg, component, index), component);
			});
			if (/^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/.test(abiParameterType)) {
				if (typeof arg !== "bigint" && typeof arg !== "number") return false;
				if (typeof arg === "number" && !Number.isInteger(arg)) return false;
				const signed = abiParameterType.startsWith("int");
				const bits = Number.parseInt(abiParameterType.replace(/^u?int/, "") || "256", 10);
				const max = 2n ** (BigInt(bits) - (signed ? 1n : 0n)) - 1n;
				return arg >= (signed ? -max - 1n : 0n) && arg <= max;
			}
			if (/^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/.test(abiParameterType)) {
				if (typeof arg !== "string" && !(arg instanceof Uint8Array)) return false;
				const bytes = abiParameterType.slice(5);
				if (!bytes) return arg instanceof Uint8Array || isHex(arg);
				if (typeof arg === "string" && !isHex(arg)) return false;
				return size$1(arg) === Number.parseInt(bytes, 10);
			}
			const arrayComponents = getArrayComponents(abiParameterType);
			if (arrayComponents) {
				const [length, type] = arrayComponents;
				return Array.isArray(arg) && (length === null || arg.length === length) && arg.every((x) => isArgOfType(x, {
					...abiParameter,
					type
				}));
			}
			return false;
		}
	}
}
/** @internal */
function getAmbiguousTypes(sourceParameters, targetParameters, args) {
	for (const parameterIndex in sourceParameters) {
		const sourceParameter = sourceParameters[parameterIndex];
		const targetParameter = targetParameters[parameterIndex];
		if (!targetParameter) continue;
		if (sourceParameter.type === "tuple" && targetParameter.type === "tuple" && "components" in sourceParameter && "components" in targetParameter) {
			const value = args[parameterIndex];
			const types = getAmbiguousTypes(sourceParameter.components, targetParameter.components, sourceParameter.components.map((component, index) => getComponentValue(value, component, index)));
			if (types) return types;
			continue;
		}
		const sourceArray = getArrayComponents(sourceParameter.type);
		const targetArray = getArrayComponents(targetParameter.type);
		if (sourceArray && targetArray) {
			const types = getAmbiguousTypes([{
				...sourceParameter,
				type: sourceArray[1]
			}], [{
				...targetParameter,
				type: targetArray[1]
			}], [args[parameterIndex]?.[0]]);
			if (types) return types;
			if (sourceArray[1] === targetArray[1] && sourceParameter.type !== targetParameter.type) return [sourceParameter.type, targetParameter.type];
			continue;
		}
		const types = [sourceParameter.type, targetParameter.type];
		const value = args[parameterIndex];
		if ((() => {
			if (types.includes("address") && (types.includes("string") || types.includes("bytes"))) return value === void 0 || isAddress(value, { strict: false });
			if (sourceParameter.type !== targetParameter.type) return true;
			return false;
		})()) return types;
	}
}
/** Reads a tuple component's value by index from arrays and by name from objects, like `encodeAbiParameters`. */
function getComponentValue(arg, component, index) {
	if (Array.isArray(arg)) return arg[index];
	return arg?.[component.name];
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/parseAccount.js
function parseAccount(account) {
	if (typeof account === "string") return {
		address: account,
		type: "json-rpc"
	};
	return account;
}
//#endregion
//#region node_modules/viem/_esm/utils/abi/prepareEncodeFunctionData.js
var docsPath$3 = "/docs/contract/encodeFunctionData";
function prepareEncodeFunctionData(parameters) {
	const { abi, args, functionName } = parameters;
	let abiItem = abi[0];
	if (functionName) {
		const item = getAbiItem({
			abi,
			args,
			name: functionName
		});
		if (!item) throw new AbiFunctionNotFoundError(functionName, { docsPath: docsPath$3 });
		abiItem = item;
	}
	if (abiItem.type !== "function") throw new AbiFunctionNotFoundError(void 0, { docsPath: docsPath$3 });
	return {
		abi: [abiItem],
		functionName: toFunctionSelector(formatAbiItem(abiItem))
	};
}
//#endregion
//#region node_modules/viem/_esm/utils/abi/encodeFunctionData.js
function encodeFunctionData(parameters) {
	const { args } = parameters;
	const { abi, functionName } = (() => {
		if (parameters.abi.length === 1 && parameters.functionName?.startsWith("0x")) return parameters;
		return prepareEncodeFunctionData(parameters);
	})();
	const abiItem = abi[0];
	return concatHex([functionName, ("inputs" in abiItem && abiItem.inputs ? encodeAbiParameters(abiItem.inputs, args ?? []) : void 0) ?? "0x"]);
}
//#endregion
//#region node_modules/viem/_esm/constants/solidity.js
var panicReasons = {
	1: "An `assert` condition failed.",
	17: "Arithmetic operation resulted in underflow or overflow.",
	18: "Division or modulo by zero (e.g. `5 / 0` or `23 % 0`).",
	33: "Attempted to convert to an invalid type.",
	34: "Attempted to access a storage byte array that is incorrectly encoded.",
	49: "Performed `.pop()` on an empty array",
	50: "Array index is out of bounds.",
	65: "Allocated too much memory or created an array which is too large.",
	81: "Attempted to call a zero-initialized variable of internal function type."
};
var solidityError = {
	inputs: [{
		name: "message",
		type: "string"
	}],
	name: "Error",
	type: "error"
};
var solidityPanic = {
	inputs: [{
		name: "reason",
		type: "uint256"
	}],
	name: "Panic",
	type: "error"
};
//#endregion
//#region node_modules/viem/_esm/errors/cursor.js
var NegativeOffsetError = class extends BaseError {
	constructor({ offset }) {
		super(`Offset \`${offset}\` cannot be negative.`, { name: "NegativeOffsetError" });
	}
};
var PositionOutOfBoundsError = class extends BaseError {
	constructor({ length, position }) {
		super(`Position \`${position}\` is out of bounds (\`0 < position < ${length}\`).`, { name: "PositionOutOfBoundsError" });
	}
};
var RecursiveReadLimitExceededError = class extends BaseError {
	constructor({ count, limit }) {
		super(`Recursive read limit of \`${limit}\` exceeded (recursive read count: \`${count}\`).`, { name: "RecursiveReadLimitExceededError" });
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/cursor.js
var staticCursor = {
	bytes: /* @__PURE__ */ new Uint8Array(),
	dataView: /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(0)),
	position: 0,
	positionReadCount: /* @__PURE__ */ new Map(),
	recursiveReadCount: 0,
	recursiveReadLimit: Number.POSITIVE_INFINITY,
	assertReadLimit() {
		if (this.recursiveReadCount >= this.recursiveReadLimit) throw new RecursiveReadLimitExceededError({
			count: this.recursiveReadCount + 1,
			limit: this.recursiveReadLimit
		});
	},
	assertPosition(position) {
		if (position < 0 || position > this.bytes.length - 1) throw new PositionOutOfBoundsError({
			length: this.bytes.length,
			position
		});
	},
	decrementPosition(offset) {
		if (offset < 0) throw new NegativeOffsetError({ offset });
		const position = this.position - offset;
		this.assertPosition(position);
		this.position = position;
	},
	getReadCount(position) {
		return this.positionReadCount.get(position || this.position) || 0;
	},
	incrementPosition(offset) {
		if (offset < 0) throw new NegativeOffsetError({ offset });
		const position = this.position + offset;
		this.assertPosition(position);
		this.position = position;
	},
	inspectByte(position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position);
		return this.bytes[position];
	},
	inspectBytes(length, position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position + length - 1);
		return this.bytes.subarray(position, position + length);
	},
	inspectUint8(position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position);
		return this.bytes[position];
	},
	inspectUint16(position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position + 1);
		return this.dataView.getUint16(position);
	},
	inspectUint24(position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position + 2);
		return (this.dataView.getUint16(position) << 8) + this.dataView.getUint8(position + 2);
	},
	inspectUint32(position_) {
		const position = position_ ?? this.position;
		this.assertPosition(position + 3);
		return this.dataView.getUint32(position);
	},
	pushByte(byte) {
		this.assertPosition(this.position);
		this.bytes[this.position] = byte;
		this.position++;
	},
	pushBytes(bytes) {
		this.assertPosition(this.position + bytes.length - 1);
		this.bytes.set(bytes, this.position);
		this.position += bytes.length;
	},
	pushUint8(value) {
		this.assertPosition(this.position);
		this.bytes[this.position] = value;
		this.position++;
	},
	pushUint16(value) {
		this.assertPosition(this.position + 1);
		this.dataView.setUint16(this.position, value);
		this.position += 2;
	},
	pushUint24(value) {
		this.assertPosition(this.position + 2);
		this.dataView.setUint16(this.position, value >> 8);
		this.dataView.setUint8(this.position + 2, value & 255);
		this.position += 3;
	},
	pushUint32(value) {
		this.assertPosition(this.position + 3);
		this.dataView.setUint32(this.position, value);
		this.position += 4;
	},
	readByte() {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectByte();
		this.position++;
		return value;
	},
	readBytes(length, size) {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectBytes(length);
		this.position += size ?? length;
		return value;
	},
	readUint8() {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectUint8();
		this.position += 1;
		return value;
	},
	readUint16() {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectUint16();
		this.position += 2;
		return value;
	},
	readUint24() {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectUint24();
		this.position += 3;
		return value;
	},
	readUint32() {
		this.assertReadLimit();
		this._touch();
		const value = this.inspectUint32();
		this.position += 4;
		return value;
	},
	get remaining() {
		return this.bytes.length - this.position;
	},
	setPosition(position) {
		const oldPosition = this.position;
		this.assertPosition(position);
		this.position = position;
		return () => this.position = oldPosition;
	},
	_touch() {
		if (this.recursiveReadLimit === Number.POSITIVE_INFINITY) return;
		const count = this.getReadCount();
		this.positionReadCount.set(this.position, count + 1);
		if (count > 0) this.recursiveReadCount++;
	}
};
function createCursor(bytes, { recursiveReadLimit = 8192 } = {}) {
	const cursor = Object.create(staticCursor);
	cursor.bytes = bytes;
	cursor.dataView = new DataView(bytes.buffer ?? bytes, bytes.byteOffset, bytes.byteLength);
	cursor.positionReadCount = /* @__PURE__ */ new Map();
	cursor.recursiveReadLimit = recursiveReadLimit;
	return cursor;
}
//#endregion
//#region node_modules/viem/_esm/utils/encoding/fromBytes.js
/**
* Decodes a byte array into a bigint.
*
* - Docs: https://viem.sh/docs/utilities/fromBytes#bytestobigint
*
* @param bytes Byte array to decode.
* @param opts Options.
* @returns BigInt value.
*
* @example
* import { bytesToBigInt } from 'viem'
* const data = bytesToBigInt(new Uint8Array([1, 164]))
* // 420n
*/
function bytesToBigInt(bytes, opts = {}) {
	if (typeof opts.size !== "undefined") assertSize(bytes, { size: opts.size });
	return hexToBigInt(bytesToHex(bytes), opts);
}
/**
* Decodes a byte array into a boolean.
*
* - Docs: https://viem.sh/docs/utilities/fromBytes#bytestobool
*
* @param bytes Byte array to decode.
* @param opts Options.
* @returns Boolean value.
*
* @example
* import { bytesToBool } from 'viem'
* const data = bytesToBool(new Uint8Array([1]))
* // true
*/
function bytesToBool(bytes_, opts = {}) {
	let bytes = bytes_;
	if (typeof opts.size !== "undefined") {
		assertSize(bytes, { size: opts.size });
		bytes = trim(bytes);
	}
	if (bytes.length > 1 || bytes[0] > 1) throw new InvalidBytesBooleanError(bytes);
	return Boolean(bytes[0]);
}
/**
* Decodes a byte array into a number.
*
* - Docs: https://viem.sh/docs/utilities/fromBytes#bytestonumber
*
* @param bytes Byte array to decode.
* @param opts Options.
* @returns Number value.
*
* @example
* import { bytesToNumber } from 'viem'
* const data = bytesToNumber(new Uint8Array([1, 164]))
* // 420
*/
function bytesToNumber(bytes, opts = {}) {
	if (typeof opts.size !== "undefined") assertSize(bytes, { size: opts.size });
	return hexToNumber(bytesToHex(bytes), opts);
}
/**
* Decodes a byte array into a UTF-8 string.
*
* - Docs: https://viem.sh/docs/utilities/fromBytes#bytestostring
*
* @param bytes Byte array to decode.
* @param opts Options.
* @returns String value.
*
* @example
* import { bytesToString } from 'viem'
* const data = bytesToString(new Uint8Array([72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100, 33]))
* // 'Hello world'
*/
function bytesToString(bytes_, opts = {}) {
	let bytes = bytes_;
	if (typeof opts.size !== "undefined") {
		assertSize(bytes, { size: opts.size });
		bytes = trim(bytes, { dir: "right" });
	}
	return new TextDecoder().decode(bytes);
}
//#endregion
//#region node_modules/viem/_esm/utils/abi/decodeAbiParameters.js
function decodeAbiParameters(params, data) {
	const bytes = typeof data === "string" ? hexToBytes(data) : data;
	const cursor = createCursor(bytes);
	if (size$1(bytes) === 0 && params.length > 0) throw new AbiDecodingZeroDataError();
	if (size$1(data) && size$1(data) < 32) throw new AbiDecodingDataSizeTooSmallError({
		data: typeof data === "string" ? data : bytesToHex(data),
		params,
		size: size$1(data)
	});
	const budget = {
		limit: bytes.length * 32,
		used: 0
	};
	let consumed = 0;
	const values = [];
	for (let i = 0; i < params.length; ++i) {
		const param = params[i];
		if (consumed < bytes.length) cursor.setPosition(consumed);
		const [data, consumed_] = decodeParameter(cursor, param, {
			budget,
			staticPosition: 0
		});
		consumed += consumed_;
		values.push(data);
	}
	return values;
}
function decodeParameter(cursor, param, { budget, staticPosition }) {
	const arrayComponents = getArrayComponents(param.type);
	if (arrayComponents) {
		const [length, type] = arrayComponents;
		return decodeArray(cursor, {
			...param,
			type
		}, {
			budget,
			length,
			staticPosition
		});
	}
	if (param.type === "tuple") return decodeTuple(cursor, param, {
		budget,
		staticPosition
	});
	if (param.type === "address") return decodeAddress(cursor);
	if (param.type === "bool") return decodeBool(cursor);
	if (param.type.startsWith("bytes")) return decodeBytes(cursor, param, {
		budget,
		staticPosition
	});
	if (param.type.startsWith("uint") || param.type.startsWith("int")) return decodeNumber(cursor, param);
	if (param.type === "string") return decodeString(cursor, {
		budget,
		staticPosition
	});
	throw new InvalidAbiDecodingTypeError(param.type, { docsPath: "/docs/contract/decodeAbiParameters" });
}
var sizeOfLength = 32;
var sizeOfOffset = 32;
function decodeAddress(cursor) {
	return [checksumAddress(bytesToHex(sliceBytes(cursor.readBytes(32), -20))), 32];
}
function decodeArray(cursor, param, { budget, length, staticPosition }) {
	if (length === null) {
		const start = staticPosition + bytesToNumber(cursor.readBytes(sizeOfOffset));
		const startOfData = start + sizeOfLength;
		cursor.setPosition(start);
		const length = bytesToNumber(cursor.readBytes(sizeOfLength));
		const dynamicChild = hasDynamicChild(param);
		let consumed = 0;
		const value = [];
		for (let i = 0; i < length; ++i) {
			cursor.setPosition(startOfData + (dynamicChild ? i * 32 : consumed));
			const [data, consumed_] = decodeParameter(cursor, param, {
				budget,
				staticPosition: startOfData
			});
			consumed += consumed_;
			value.push(data);
			if (consumed_ === 0) {
				cursor.assertReadLimit();
				cursor._touch();
			}
		}
		cursor.setPosition(staticPosition + 32);
		return [value, 32];
	}
	if (hasDynamicChild(param)) {
		const start = staticPosition + bytesToNumber(cursor.readBytes(sizeOfOffset));
		const value = [];
		for (let i = 0; i < length; ++i) {
			cursor.setPosition(start + i * 32);
			const [data] = decodeParameter(cursor, param, {
				budget,
				staticPosition: start
			});
			value.push(data);
		}
		cursor.setPosition(staticPosition + 32);
		return [value, 32];
	}
	let consumed = 0;
	const value = [];
	for (let i = 0; i < length; ++i) {
		const [data, consumed_] = decodeParameter(cursor, param, {
			budget,
			staticPosition: staticPosition + consumed
		});
		consumed += consumed_;
		value.push(data);
		if (consumed_ === 0) {
			cursor.assertReadLimit();
			cursor._touch();
		}
	}
	return [value, consumed];
}
function decodeBool(cursor) {
	return [bytesToBool(cursor.readBytes(32), { size: 32 }), 32];
}
function decodeBytes(cursor, param, { budget, staticPosition }) {
	const [_, size] = param.type.split("bytes");
	if (!size) {
		const offset = bytesToNumber(cursor.readBytes(32));
		cursor.setPosition(staticPosition + offset);
		const length = bytesToNumber(cursor.readBytes(32));
		if (length === 0) {
			cursor.setPosition(staticPosition + 32);
			return ["0x", 32];
		}
		const data = cursor.readBytes(length);
		budget.used += length;
		if (budget.used > budget.limit) throw new AbiDecodingSizeLimitExceededError({ limit: budget.limit });
		cursor.setPosition(staticPosition + 32);
		return [bytesToHex(data), 32];
	}
	return [bytesToHex(cursor.readBytes(Number.parseInt(size, 10), 32)), 32];
}
function decodeNumber(cursor, param) {
	const signed = param.type.startsWith("int");
	const size = Number.parseInt(param.type.split("int")[1] || "256", 10);
	const value = cursor.readBytes(32);
	return [size > 48 ? bytesToBigInt(value, { signed }) : bytesToNumber(value, { signed }), 32];
}
function decodeTuple(cursor, param, { budget, staticPosition }) {
	const hasUnnamedChild = param.components.length === 0 || param.components.some(({ name }) => !name);
	const value = hasUnnamedChild ? [] : {};
	let consumed = 0;
	if (hasDynamicChild(param)) {
		const start = staticPosition + bytesToNumber(cursor.readBytes(sizeOfOffset));
		for (let i = 0; i < param.components.length; ++i) {
			const component = param.components[i];
			cursor.setPosition(start + consumed);
			const [data, consumed_] = decodeParameter(cursor, component, {
				budget,
				staticPosition: start
			});
			consumed += consumed_;
			value[hasUnnamedChild ? i : component?.name] = data;
		}
		cursor.setPosition(staticPosition + 32);
		return [value, 32];
	}
	for (let i = 0; i < param.components.length; ++i) {
		const component = param.components[i];
		const [data, consumed_] = decodeParameter(cursor, component, {
			budget,
			staticPosition
		});
		value[hasUnnamedChild ? i : component?.name] = data;
		consumed += consumed_;
	}
	return [value, consumed];
}
function decodeString(cursor, { budget, staticPosition }) {
	const start = staticPosition + bytesToNumber(cursor.readBytes(32));
	cursor.setPosition(start);
	const length = bytesToNumber(cursor.readBytes(32));
	if (length === 0) {
		cursor.setPosition(staticPosition + 32);
		return ["", 32];
	}
	const data = cursor.readBytes(length, 32);
	budget.used += length;
	if (budget.used > budget.limit) throw new AbiDecodingSizeLimitExceededError({ limit: budget.limit });
	const value = bytesToString(data);
	cursor.setPosition(staticPosition + 32);
	return [value, 32];
}
function hasDynamicChild(param) {
	const { type } = param;
	if (type === "string") return true;
	if (type === "bytes") return true;
	if (type.endsWith("[]")) return true;
	if (type === "tuple") return param.components?.some(hasDynamicChild);
	const arrayComponents = getArrayComponents(param.type);
	if (arrayComponents && hasDynamicChild({
		...param,
		type: arrayComponents[1]
	})) return true;
	return false;
}
/**
* Thrown by `decodeAbiParameters` when the decoded `bytes` and `string` values
* of one decode add up to more than 32 times the size of the input data.
*/
var AbiDecodingSizeLimitExceededError = class extends BaseError {
	constructor({ limit }) {
		super(`Decoded \`bytes\` and \`string\` values exceed the size limit of ${limit} bytes.`, { name: "AbiDecodingSizeLimitExceededError" });
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/abi/decodeErrorResult.js
function decodeErrorResult(parameters) {
	const { abi, data, cause } = parameters;
	const signature = slice(data, 0, 4);
	if (signature === "0x") throw new AbiDecodingZeroDataError({ cause });
	const abiItem = [
		...abi || [],
		solidityError,
		solidityPanic
	].find((x) => x.type === "error" && signature === toFunctionSelector(formatAbiItem(x)));
	if (!abiItem) throw new AbiErrorSignatureNotFoundError(signature, {
		docsPath: "/docs/contract/decodeErrorResult",
		cause
	});
	return {
		abiItem,
		args: "inputs" in abiItem && abiItem.inputs && abiItem.inputs.length > 0 ? decodeAbiParameters(abiItem.inputs, slice(data, 4)) : void 0,
		errorName: abiItem.name
	};
}
//#endregion
//#region node_modules/viem/_esm/utils/stringify.js
var stringify = (value, replacer, space) => JSON.stringify(value, (key, value_) => {
	const value = typeof value_ === "bigint" ? value_.toString() : value_;
	return typeof replacer === "function" ? replacer(key, value) : value;
}, space);
//#endregion
//#region node_modules/viem/_esm/utils/abi/formatAbiItemWithArgs.js
function formatAbiItemWithArgs({ abiItem, args, includeFunctionName = true, includeName = false }) {
	if (!("name" in abiItem)) return;
	if (!("inputs" in abiItem)) return;
	if (!abiItem.inputs) return;
	return `${includeFunctionName ? abiItem.name : ""}(${abiItem.inputs.map((input, i) => `${includeName && input.name ? `${input.name}: ` : ""}${typeof args[i] === "object" ? stringify(args[i]) : args[i]}`).join(", ")})`;
}
//#endregion
//#region node_modules/viem/_esm/utils/unit/Value.js
/** @see https://ethereum.github.io/yellowpaper/paper.pdf */
var exponents = {
	wei: 0,
	gwei: 9,
	szabo: 12,
	finney: 15,
	ether: 18
};
/**
* Formats a `bigint` Value to its string representation (divided by the given exponent).
*
* @example
* ```ts twoslash
* import { Value } from 'ox'
*
* Value.format(420_000_000_000n, 9)
* // @log: '420'
* ```
*
* @param value - The `bigint` Value to format.
* @param decimals - The exponent to divide the `bigint` Value by.
* @returns The string representation of the Value.
*/
function format(value, decimals = 0) {
	if (!Number.isInteger(decimals) || decimals < 0) throw new InvalidDecimalsError({ decimals });
	let display = value.toString();
	const negative = display.startsWith("-");
	if (negative) display = display.slice(1);
	display = display.padStart(decimals, "0");
	let [integer, fraction] = [display.slice(0, display.length - decimals), display.slice(display.length - decimals)];
	fraction = fraction.replace(/(0+)$/, "");
	return `${negative ? "-" : ""}${integer || "0"}${fraction ? `.${fraction}` : ""}`;
}
/**
* Formats a `bigint` Value (default: wei) to a string representation of Ether.
*
* @example
* ```ts twoslash
* import { Value } from 'ox'
*
* Value.formatEther(1_000_000_000_000_000_000n)
* // @log: '1'
* ```
*
* @param wei - The Value to format.
* @param unit - The unit to format the Value in. @default 'wei'.
* @returns The Ether string representation of the Value.
*/
function formatEther$1(wei, unit = "wei") {
	return format(wei, exponents.ether - exponents[unit]);
}
/**
* Formats a `bigint` Value (default: wei) to a string representation of Gwei.
*
* @example
* ```ts twoslash
* import { Value } from 'ox'
*
* Value.formatGwei(1_000_000_000n)
* // @log: '1'
* ```
*
* @param wei - The Value to format.
* @param unit - The unit to format the Value in. @default 'wei'.
* @returns The Gwei string representation of the Value.
*/
function formatGwei$1(wei, unit = "wei") {
	return format(wei, exponents.gwei - exponents[unit]);
}
/**
* Parses a `string` representation of a Value to `bigint` (multiplied by the given exponent).
*
* @example
* ```ts twoslash
* import { Value } from 'ox'
*
* Value.from('420', 9)
* // @log: 420000000000n
* ```
*
* @param value - The string representation of the Value.
* @param decimals - The exponent to multiply the Value by.
* @returns The `bigint` representation of the Value.
*/
function from(value, decimals = 0) {
	if (!Number.isInteger(decimals) || decimals < 0) throw new InvalidDecimalsError({ decimals });
	if (!/^-?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)$/.test(value)) throw new InvalidDecimalNumberError({ value });
	let [integer = "", fraction = "0"] = value.split(".");
	const negative = integer.startsWith("-");
	if (negative) integer = integer.slice(1);
	if (integer === "") integer = "0";
	fraction = fraction.replace(/(0+)$/, "");
	if (decimals === 0) {
		if (fraction.length > 0 && Number.parseInt(fraction[0], 10) >= 5) integer = `${BigInt(integer) + 1n}`;
		fraction = "";
	} else if (fraction.length > decimals) {
		const left = fraction.slice(0, decimals);
		if (Number.parseInt(fraction.slice(decimals, decimals + 1), 10) >= 5) {
			const carried = carry(left);
			if (carried.length > decimals) {
				fraction = carried.slice(1);
				integer = `${BigInt(integer) + 1n}`;
			} else fraction = carried;
		} else fraction = left;
	} else fraction = fraction.padEnd(decimals, "0");
	return BigInt(`${negative ? "-" : ""}${integer}${fraction}`);
}
/**
* Adds 1 to a digit string with carry, returning a string of the same length
* unless the carry overflows past the most-significant digit (in which case
* the returned string is one digit longer).
*
* @internal
*/
function carry(digits) {
	const out = digits.split("");
	let i = out.length - 1;
	while (i >= 0) {
		const d = Number.parseInt(out[i], 10) + 1;
		if (d < 10) {
			out[i] = String(d);
			return out.join("");
		}
		out[i] = "0";
		i--;
	}
	return `1${out.join("")}`;
}
/**
* Thrown when a value is not a valid decimal number.
*
* @example
* ```ts twoslash
* import { Value } from 'ox'
*
* Value.fromEther('123.456.789')
* // @error: Value.InvalidDecimalNumberError: Value `123.456.789` is not a valid decimal number.
* ```
*/
var InvalidDecimalNumberError = class extends Error {
	constructor({ value }) {
		super(`Value \`${value}\` is not a valid decimal number.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Value.InvalidDecimalNumberError"
		});
	}
};
/**
* Thrown when the `decimals` argument is not a non-negative integer.
*
* @example
* ```ts twoslash
* import { Value } from 'ox'
*
* Value.from('1', -1)
* // @error: Value.InvalidDecimalsError: `decimals` must be a non-negative integer. Got `-1`.
* ```
*/
var InvalidDecimalsError = class extends Error {
	constructor({ decimals }) {
		super(`\`decimals\` must be a non-negative integer. Got \`${decimals}\`.`);
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "Value.InvalidDecimalsError"
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/unit/formatEther.js
/**
* Converts numerical wei to a string representation of ether.
*
* - Docs: https://viem.sh/docs/utilities/formatEther
*
* @example
* import { formatEther } from 'viem'
*
* formatEther(1000000000000000000n)
* // '1'
*/
function formatEther(wei, unit = "wei") {
	return formatEther$1(wei, unit);
}
//#endregion
//#region node_modules/viem/_esm/utils/unit/formatGwei.js
/**
* Converts numerical wei to a string representation of gwei.
*
* - Docs: https://viem.sh/docs/utilities/formatGwei
*
* @example
* import { formatGwei } from 'viem'
*
* formatGwei(1000000000n)
* // '1'
*/
function formatGwei(wei, unit = "wei") {
	return formatGwei$1(wei, unit);
}
//#endregion
//#region node_modules/viem/_esm/errors/stateOverride.js
var AccountStateConflictError = class extends BaseError {
	constructor({ address }) {
		super(`State for account "${address}" is set multiple times.`, { name: "AccountStateConflictError" });
	}
};
var StateAssignmentConflictError = class extends BaseError {
	constructor() {
		super("state and stateDiff are set on the same account.", { name: "StateAssignmentConflictError" });
	}
};
/** @internal */
function prettyStateMapping(stateMapping) {
	return stateMapping.reduce((pretty, { slot, value }) => {
		return `${pretty}        ${slot}: ${value}\n`;
	}, "");
}
function prettyStateOverride(stateOverride) {
	return stateOverride.reduce((pretty, { address, ...state }) => {
		let val = `${pretty}    ${address}:\n`;
		if (state.nonce) val += `      nonce: ${state.nonce}\n`;
		if (state.balance) val += `      balance: ${state.balance}\n`;
		if (state.code) val += `      code: ${state.code}\n`;
		if (state.state) {
			val += "      state:\n";
			val += prettyStateMapping(state.state);
		}
		if (state.stateDiff) {
			val += "      stateDiff:\n";
			val += prettyStateMapping(state.stateDiff);
		}
		return val;
	}, "  State Override:\n").slice(0, -1);
}
//#endregion
//#region node_modules/viem/_esm/errors/transaction.js
function prettyPrint(args) {
	const entries = Object.entries(args).map(([key, value]) => {
		if (value === void 0 || value === false) return null;
		return [key, value];
	}).filter(Boolean);
	const maxLength = entries.reduce((acc, [key]) => Math.max(acc, key.length), 0);
	return entries.map(([key, value]) => `  ${`${key}:`.padEnd(maxLength + 1)}  ${value}`).join("\n");
}
var FeePayerNonceMismatchError = class extends BaseError {
	constructor({ filledNonce, requestedNonce }) {
		super("The filled transaction nonce does not match the requested nonce.", {
			metaMessages: [`Requested Nonce: ${requestedNonce}`, `Filled Nonce: ${filledNonce}`],
			name: "FeePayerNonceMismatchError"
		});
	}
};
var InvalidLegacyVError = class extends BaseError {
	constructor({ v }) {
		super(`Invalid \`v\` value "${v}". Expected 27 or 28.`, { name: "InvalidLegacyVError" });
	}
};
var InvalidYParityError = class extends BaseError {
	constructor({ yParity }) {
		super(`Invalid \`yParity\` value "${yParity}". Expected 0 or 1.`, { name: "InvalidYParityError" });
	}
};
var InvalidSerializableTransactionError = class extends BaseError {
	constructor({ transaction }) {
		super("Cannot infer a transaction type from provided transaction.", {
			metaMessages: [
				"Provided Transaction:",
				"{",
				prettyPrint(transaction),
				"}",
				"",
				"To infer the type, either provide:",
				"- a `type` to the Transaction, or",
				"- an EIP-1559 Transaction with `maxFeePerGas`, or",
				"- an EIP-2930 Transaction with `gasPrice` & `accessList`, or",
				"- an EIP-4844 Transaction with `blobs`, `blobVersionedHashes`, `sidecars`, or",
				"- an EIP-7702 Transaction with `authorizationList`, or",
				"- a Legacy Transaction with `gasPrice`"
			],
			name: "InvalidSerializableTransactionError"
		});
	}
};
var InvalidStorageKeySizeError = class extends BaseError {
	constructor({ storageKey }) {
		super(`Size for storage key "${storageKey}" is invalid. Expected 32 bytes. Got ${Math.floor((storageKey.length - 2) / 2)} bytes.`, { name: "InvalidStorageKeySizeError" });
	}
};
var TransactionExecutionError = class extends BaseError {
	constructor(cause, { account, docsPath, chain, data, gas, gasPrice, maxFeePerGas, maxPriorityFeePerGas, nonce, to, value }) {
		const prettyArgs = prettyPrint({
			chain: chain && `${chain?.name} (id: ${chain?.id})`,
			from: account?.address,
			to,
			value: typeof value !== "undefined" && `${formatEther(value)} ${chain?.nativeCurrency?.symbol || "ETH"}`,
			data,
			gas,
			gasPrice: typeof gasPrice !== "undefined" && `${formatGwei(gasPrice)} gwei`,
			maxFeePerGas: typeof maxFeePerGas !== "undefined" && `${formatGwei(maxFeePerGas)} gwei`,
			maxPriorityFeePerGas: typeof maxPriorityFeePerGas !== "undefined" && `${formatGwei(maxPriorityFeePerGas)} gwei`,
			nonce
		});
		super(cause.shortMessage, {
			cause,
			docsPath,
			metaMessages: [
				...cause.metaMessages ? [...cause.metaMessages, " "] : [],
				"Request Arguments:",
				prettyArgs
			].filter(Boolean),
			name: "TransactionExecutionError"
		});
		Object.defineProperty(this, "cause", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.cause = cause;
	}
};
var TransactionNotFoundError = class extends BaseError {
	constructor({ blockHash, blockNumber, blockTag, hash, index }) {
		let identifier = "Transaction";
		if (blockTag && index !== void 0) identifier = `Transaction at block time "${blockTag}" at index "${index}"`;
		if (blockHash && index !== void 0) identifier = `Transaction at block hash "${blockHash}" at index "${index}"`;
		if (blockNumber && index !== void 0) identifier = `Transaction at block number "${blockNumber}" at index "${index}"`;
		if (hash) identifier = `Transaction with hash "${hash}"`;
		super(`${identifier} could not be found.`, { name: "TransactionNotFoundError" });
	}
};
var TransactionReceiptNotFoundError = class extends BaseError {
	constructor({ hash }) {
		super(`Transaction receipt with hash "${hash}" could not be found. The Transaction may not be processed on a block yet.`, { name: "TransactionReceiptNotFoundError" });
	}
};
var TransactionReceiptRevertedError = class extends BaseError {
	constructor({ receipt }) {
		super(`Transaction with hash "${receipt.transactionHash}" reverted.`, {
			metaMessages: [
				"The receipt marked the transaction as \"reverted\". This could mean that the function on the contract you are trying to call threw an error.",
				" ",
				"You can attempt to extract the revert reason by:",
				"- calling the `simulateContract` or `simulateCalls` Action with the `abi` and `functionName` of the contract",
				"- using the `call` Action with raw `data`"
			],
			name: "TransactionReceiptRevertedError"
		});
		Object.defineProperty(this, "receipt", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.receipt = receipt;
	}
};
var WaitForTransactionReceiptTimeoutError = class extends BaseError {
	constructor({ hash }) {
		super(`Timed out while waiting for transaction with hash "${hash}" to be confirmed.`, { name: "WaitForTransactionReceiptTimeoutError" });
	}
};
//#endregion
//#region node_modules/viem/_esm/errors/utils.js
var getContractAddress = (address) => address;
function getAbortError(signal) {
	if (signal?.reason) return signal.reason;
	if (typeof DOMException === "function") return new DOMException("This operation was aborted", "AbortError");
	const error = /* @__PURE__ */ new Error("This operation was aborted");
	error.name = "AbortError";
	return error;
}
function isAbortError(error) {
	return typeof error === "object" && error !== null && "name" in error && error.name === "AbortError";
}
/**
* Returns the URL with any embedded basic-auth credentials stripped, so
* error messages and logs don't leak secrets when an RPC URL like
* `https://user:pass@host` is used.
*/
var getUrl = (url) => {
	try {
		const parsed = new URL(url);
		if (!parsed.username && !parsed.password) return url;
		parsed.username = "";
		parsed.password = "";
		return parsed.toString();
	} catch {
		return url;
	}
};
//#endregion
//#region node_modules/viem/_esm/errors/contract.js
var CallExecutionError = class extends BaseError {
	constructor(cause, { account: account_, docsPath, chain, data, gas, gasPrice, maxFeePerGas, maxPriorityFeePerGas, nonce, to, value, stateOverride }) {
		let prettyArgs = prettyPrint({
			from: (account_ ? parseAccount(account_) : void 0)?.address,
			to,
			value: typeof value !== "undefined" && `${formatEther(value)} ${chain?.nativeCurrency?.symbol || "ETH"}`,
			data,
			gas,
			gasPrice: typeof gasPrice !== "undefined" && `${formatGwei(gasPrice)} gwei`,
			maxFeePerGas: typeof maxFeePerGas !== "undefined" && `${formatGwei(maxFeePerGas)} gwei`,
			maxPriorityFeePerGas: typeof maxPriorityFeePerGas !== "undefined" && `${formatGwei(maxPriorityFeePerGas)} gwei`,
			nonce
		});
		if (stateOverride) prettyArgs += `\n${prettyStateOverride(stateOverride)}`;
		super(cause.shortMessage, {
			cause,
			docsPath,
			metaMessages: [
				...cause.metaMessages ? [...cause.metaMessages, " "] : [],
				"Raw Call Arguments:",
				prettyArgs
			].filter(Boolean),
			name: "CallExecutionError"
		});
		Object.defineProperty(this, "cause", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.cause = cause;
	}
};
var ContractFunctionExecutionError = class extends BaseError {
	constructor(cause, { abi, args, contractAddress, docsPath, functionName, sender }) {
		const abiItem = getAbiItem({
			abi,
			args,
			name: functionName
		});
		const formattedArgs = abiItem ? formatAbiItemWithArgs({
			abiItem,
			args,
			includeFunctionName: false,
			includeName: false
		}) : void 0;
		const functionWithParams = abiItem ? formatAbiItem(abiItem, { includeName: true }) : void 0;
		const prettyArgs = prettyPrint({
			address: contractAddress && getContractAddress(contractAddress),
			function: functionWithParams,
			args: formattedArgs && formattedArgs !== "()" && `${[...Array(functionName?.length ?? 0).keys()].map(() => " ").join("")}${formattedArgs}`,
			sender
		});
		super(cause.shortMessage || `An unknown error occurred while executing the contract function "${functionName}".`, {
			cause,
			docsPath,
			metaMessages: [
				...cause.metaMessages ? [...cause.metaMessages, " "] : [],
				prettyArgs && "Contract Call:",
				prettyArgs
			].filter(Boolean),
			name: "ContractFunctionExecutionError"
		});
		Object.defineProperty(this, "abi", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "args", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "cause", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "contractAddress", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "formattedArgs", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "functionName", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "sender", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.abi = abi;
		this.args = args;
		this.cause = cause;
		this.contractAddress = contractAddress;
		this.functionName = functionName;
		this.sender = sender;
	}
};
var ContractFunctionRevertedError = class extends BaseError {
	constructor({ abi, data, functionName, message, cause: error }) {
		let cause;
		let decodedData;
		let metaMessages;
		let reason;
		if (data && data !== "0x") try {
			decodedData = decodeErrorResult({
				abi,
				data,
				cause: error
			});
			const { abiItem, errorName, args: errorArgs } = decodedData;
			if (errorName === "Error") reason = errorArgs[0];
			else if (errorName === "Panic") {
				const [firstArg] = errorArgs;
				reason = panicReasons[firstArg];
			} else {
				const errorWithParams = abiItem ? formatAbiItem(abiItem, { includeName: true }) : void 0;
				const formattedArgs = abiItem && errorArgs ? formatAbiItemWithArgs({
					abiItem,
					args: errorArgs,
					includeFunctionName: false,
					includeName: false
				}) : void 0;
				metaMessages = [errorWithParams ? `Error: ${errorWithParams}` : "", formattedArgs && formattedArgs !== "()" ? `       ${[...Array(errorName?.length ?? 0).keys()].map(() => " ").join("")}${formattedArgs}` : ""];
			}
		} catch (err) {
			cause = err;
		}
		else if (message) reason = message;
		let signature;
		if (cause instanceof AbiErrorSignatureNotFoundError) {
			signature = cause.signature;
			metaMessages = [
				`Unable to decode signature "${signature}" as it was not found on the provided ABI.`,
				"Make sure you are using the correct ABI and that the error exists on it.",
				`You can look up the decoded signature here: https://4byte.sourcify.dev/?q=${signature}.`
			];
		}
		super(reason && reason !== "execution reverted" || signature ? [`The contract function "${functionName}" reverted with the following ${signature ? "signature" : "reason"}:`, reason || signature].join("\n") : `The contract function "${functionName}" reverted.`, {
			cause: cause ?? error,
			metaMessages,
			name: "ContractFunctionRevertedError"
		});
		Object.defineProperty(this, "data", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "raw", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "reason", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "signature", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.data = decodedData;
		this.raw = data;
		this.reason = reason;
		this.signature = signature;
	}
};
var ContractFunctionZeroDataError = class extends BaseError {
	constructor({ functionName, cause }) {
		super(`The contract function "${functionName}" returned no data ("0x").`, {
			metaMessages: [
				"This could be due to any of the following:",
				`  - The contract does not have the function "${functionName}",`,
				"  - The parameters passed to the contract function may be invalid, or",
				"  - The address is not a contract."
			],
			name: "ContractFunctionZeroDataError",
			cause
		});
	}
};
var CounterfactualDeploymentFailedError = class extends BaseError {
	constructor({ factory }) {
		super(`Deployment for counterfactual contract call failed${factory ? ` for factory "${factory}".` : ""}`, {
			metaMessages: [
				"Please ensure:",
				"- The `factory` is a valid contract deployment factory (ie. Create2 Factory, ERC-4337 Factory, etc).",
				"- The `factoryData` is a valid encoded function call for contract deployment function on the factory."
			],
			name: "CounterfactualDeploymentFailedError"
		});
	}
};
var RawContractError = class extends BaseError {
	constructor({ data, message }) {
		super(message || "", { name: "RawContractError" });
		Object.defineProperty(this, "code", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: 3
		});
		Object.defineProperty(this, "data", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.data = data;
	}
};
//#endregion
//#region node_modules/viem/_esm/errors/request.js
var HttpRequestError = class extends BaseError {
	constructor({ body, cause, details, headers, status, url }) {
		super("HTTP request failed.", {
			cause,
			details,
			metaMessages: [
				status && `Status: ${status}`,
				`URL: ${getUrl(url)}`,
				body && `Request body: ${stringify(body)}`
			].filter(Boolean),
			name: "HttpRequestError"
		});
		Object.defineProperty(this, "body", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "headers", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "status", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "url", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.body = body;
		this.headers = headers;
		this.status = status;
		this.url = url;
	}
};
var ResponseBodyTooLargeError = class extends BaseError {
	constructor({ maxSize, size }) {
		super("HTTP response body exceeded the size limit.", {
			metaMessages: [`Max: ${maxSize} bytes`, `Received: ${size} bytes`],
			name: "ResponseBodyTooLargeError"
		});
		Object.defineProperty(this, "maxSize", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "size", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.maxSize = maxSize;
		this.size = size;
	}
};
var RpcRequestError = class extends BaseError {
	constructor({ body, error, headers, status, url }) {
		super("RPC Request failed.", {
			cause: error,
			details: error.message,
			metaMessages: [
				status && `Status: ${status}`,
				`URL: ${getUrl(url)}`,
				`Request body: ${stringify(body)}`
			].filter(Boolean),
			name: "RpcRequestError"
		});
		Object.defineProperty(this, "code", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "data", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		/** Response headers, when the error came from a non-2xx HTTP response. */
		Object.defineProperty(this, "headers", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		/** Response status, when the error came from a non-2xx HTTP response. */
		Object.defineProperty(this, "status", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		Object.defineProperty(this, "url", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.code = error.code;
		this.data = error.data;
		this.headers = headers;
		this.status = status;
		this.url = url;
	}
};
var TimeoutError = class extends BaseError {
	constructor({ body, url }) {
		super("The request took too long to respond.", {
			details: "The request timed out.",
			metaMessages: [`URL: ${getUrl(url)}`, `Request body: ${stringify(body)}`],
			name: "TimeoutError"
		});
		Object.defineProperty(this, "url", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.url = url;
	}
};
//#endregion
//#region node_modules/viem/_esm/errors/rpc.js
var unknownErrorCode = -1;
var RpcError = class extends BaseError {
	constructor(cause, { code, docsPath, metaMessages, name, shortMessage }) {
		super(shortMessage, {
			cause,
			docsPath,
			metaMessages: metaMessages || cause?.metaMessages,
			name: name || "RpcError"
		});
		Object.defineProperty(this, "code", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.name = name || cause.name;
		this.code = cause instanceof RpcRequestError ? cause.code : code ?? unknownErrorCode;
	}
};
var ProviderRpcError = class extends RpcError {
	constructor(cause, options) {
		super(cause, options);
		Object.defineProperty(this, "data", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.data = options.data;
	}
};
var ParseRpcError = class ParseRpcError extends RpcError {
	constructor(cause) {
		super(cause, {
			code: ParseRpcError.code,
			name: "ParseRpcError",
			shortMessage: "Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text."
		});
	}
};
Object.defineProperty(ParseRpcError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32700
});
var InvalidRequestRpcError = class InvalidRequestRpcError extends RpcError {
	constructor(cause) {
		super(cause, {
			code: InvalidRequestRpcError.code,
			name: "InvalidRequestRpcError",
			shortMessage: "JSON is not a valid request object."
		});
	}
};
Object.defineProperty(InvalidRequestRpcError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32600
});
var MethodNotFoundRpcError = class MethodNotFoundRpcError extends RpcError {
	constructor(cause, { method } = {}) {
		super(cause, {
			code: MethodNotFoundRpcError.code,
			name: "MethodNotFoundRpcError",
			shortMessage: `The method${method ? ` "${method}"` : ""} does not exist / is not available.`
		});
	}
};
Object.defineProperty(MethodNotFoundRpcError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32601
});
var InvalidParamsRpcError = class InvalidParamsRpcError extends RpcError {
	constructor(cause) {
		super(cause, {
			code: InvalidParamsRpcError.code,
			name: "InvalidParamsRpcError",
			shortMessage: ["Invalid parameters were provided to the RPC method.", "Double check you have provided the correct parameters."].join("\n")
		});
	}
};
Object.defineProperty(InvalidParamsRpcError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32602
});
var InternalRpcError = class InternalRpcError extends RpcError {
	constructor(cause) {
		super(cause, {
			code: InternalRpcError.code,
			name: "InternalRpcError",
			shortMessage: "An internal error was received."
		});
	}
};
Object.defineProperty(InternalRpcError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32603
});
var InvalidInputRpcError = class InvalidInputRpcError extends RpcError {
	constructor(cause) {
		super(cause, {
			code: InvalidInputRpcError.code,
			name: "InvalidInputRpcError",
			shortMessage: ["Missing or invalid parameters.", "Double check you have provided the correct parameters."].join("\n")
		});
	}
};
Object.defineProperty(InvalidInputRpcError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32e3
});
var ResourceNotFoundRpcError = class ResourceNotFoundRpcError extends RpcError {
	constructor(cause) {
		super(cause, {
			code: ResourceNotFoundRpcError.code,
			name: "ResourceNotFoundRpcError",
			shortMessage: "Requested resource not found."
		});
		Object.defineProperty(this, "name", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: "ResourceNotFoundRpcError"
		});
	}
};
Object.defineProperty(ResourceNotFoundRpcError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32001
});
var ResourceUnavailableRpcError = class ResourceUnavailableRpcError extends RpcError {
	constructor(cause) {
		super(cause, {
			code: ResourceUnavailableRpcError.code,
			name: "ResourceUnavailableRpcError",
			shortMessage: "Requested resource not available."
		});
	}
};
Object.defineProperty(ResourceUnavailableRpcError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32002
});
var TransactionRejectedRpcError = class TransactionRejectedRpcError extends RpcError {
	constructor(cause) {
		super(cause, {
			code: TransactionRejectedRpcError.code,
			name: "TransactionRejectedRpcError",
			shortMessage: "Transaction creation failed."
		});
	}
};
Object.defineProperty(TransactionRejectedRpcError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32003
});
var MethodNotSupportedRpcError = class MethodNotSupportedRpcError extends RpcError {
	constructor(cause, { method } = {}) {
		super(cause, {
			code: MethodNotSupportedRpcError.code,
			name: "MethodNotSupportedRpcError",
			shortMessage: `Method${method ? ` "${method}"` : ""} is not supported.`
		});
	}
};
Object.defineProperty(MethodNotSupportedRpcError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32004
});
var LimitExceededRpcError = class LimitExceededRpcError extends RpcError {
	constructor(cause) {
		super(cause, {
			code: LimitExceededRpcError.code,
			name: "LimitExceededRpcError",
			shortMessage: "Request exceeds defined limit."
		});
	}
};
Object.defineProperty(LimitExceededRpcError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32005
});
var JsonRpcVersionUnsupportedError = class JsonRpcVersionUnsupportedError extends RpcError {
	constructor(cause) {
		super(cause, {
			code: JsonRpcVersionUnsupportedError.code,
			name: "JsonRpcVersionUnsupportedError",
			shortMessage: "Version of JSON-RPC protocol is not supported."
		});
	}
};
Object.defineProperty(JsonRpcVersionUnsupportedError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: -32006
});
var UserRejectedRequestError = class UserRejectedRequestError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: UserRejectedRequestError.code,
			name: "UserRejectedRequestError",
			shortMessage: "User rejected the request."
		});
	}
};
Object.defineProperty(UserRejectedRequestError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 4001
});
var UnauthorizedProviderError = class UnauthorizedProviderError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: UnauthorizedProviderError.code,
			name: "UnauthorizedProviderError",
			shortMessage: "The requested method and/or account has not been authorized by the user."
		});
	}
};
Object.defineProperty(UnauthorizedProviderError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 4100
});
var UnsupportedProviderMethodError = class UnsupportedProviderMethodError extends ProviderRpcError {
	constructor(cause, { method } = {}) {
		super(cause, {
			code: UnsupportedProviderMethodError.code,
			name: "UnsupportedProviderMethodError",
			shortMessage: `The Provider does not support the requested method${method ? ` " ${method}"` : ""}.`
		});
	}
};
Object.defineProperty(UnsupportedProviderMethodError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 4200
});
var ProviderDisconnectedError = class ProviderDisconnectedError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: ProviderDisconnectedError.code,
			name: "ProviderDisconnectedError",
			shortMessage: "The Provider is disconnected from all chains."
		});
	}
};
Object.defineProperty(ProviderDisconnectedError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 4900
});
var ChainDisconnectedError = class ChainDisconnectedError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: ChainDisconnectedError.code,
			name: "ChainDisconnectedError",
			shortMessage: "The Provider is not connected to the requested chain."
		});
	}
};
Object.defineProperty(ChainDisconnectedError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 4901
});
var SwitchChainError = class SwitchChainError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: SwitchChainError.code,
			name: "SwitchChainError",
			shortMessage: "An error occurred when attempting to switch chain."
		});
	}
};
Object.defineProperty(SwitchChainError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 4902
});
var UnsupportedNonOptionalCapabilityError = class UnsupportedNonOptionalCapabilityError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: UnsupportedNonOptionalCapabilityError.code,
			name: "UnsupportedNonOptionalCapabilityError",
			shortMessage: "This Wallet does not support a capability that was not marked as optional."
		});
	}
};
Object.defineProperty(UnsupportedNonOptionalCapabilityError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 5700
});
var UnsupportedChainIdError = class UnsupportedChainIdError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: UnsupportedChainIdError.code,
			name: "UnsupportedChainIdError",
			shortMessage: "This Wallet does not support the requested chain ID."
		});
	}
};
Object.defineProperty(UnsupportedChainIdError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 5710
});
var DuplicateIdError = class DuplicateIdError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: DuplicateIdError.code,
			name: "DuplicateIdError",
			shortMessage: "There is already a bundle submitted with this ID."
		});
	}
};
Object.defineProperty(DuplicateIdError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 5720
});
var UnknownBundleIdError = class UnknownBundleIdError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: UnknownBundleIdError.code,
			name: "UnknownBundleIdError",
			shortMessage: "This bundle id is unknown / has not been submitted"
		});
	}
};
Object.defineProperty(UnknownBundleIdError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 5730
});
var BundleTooLargeError = class BundleTooLargeError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: BundleTooLargeError.code,
			name: "BundleTooLargeError",
			shortMessage: "The call bundle is too large for the Wallet to process."
		});
	}
};
Object.defineProperty(BundleTooLargeError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 5740
});
var AtomicReadyWalletRejectedUpgradeError = class AtomicReadyWalletRejectedUpgradeError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: AtomicReadyWalletRejectedUpgradeError.code,
			name: "AtomicReadyWalletRejectedUpgradeError",
			shortMessage: "The Wallet can support atomicity after an upgrade, but the user rejected the upgrade."
		});
	}
};
Object.defineProperty(AtomicReadyWalletRejectedUpgradeError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 5750
});
var AtomicityNotSupportedError = class AtomicityNotSupportedError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: AtomicityNotSupportedError.code,
			name: "AtomicityNotSupportedError",
			shortMessage: "The wallet does not support atomic execution but the request requires it."
		});
	}
};
Object.defineProperty(AtomicityNotSupportedError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 5760
});
var WalletConnectSessionSettlementError = class WalletConnectSessionSettlementError extends ProviderRpcError {
	constructor(cause) {
		super(cause, {
			code: WalletConnectSessionSettlementError.code,
			name: "WalletConnectSessionSettlementError",
			shortMessage: "WalletConnect session settlement failed."
		});
	}
};
Object.defineProperty(WalletConnectSessionSettlementError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 7e3
});
var UnknownRpcError = class extends RpcError {
	constructor(cause) {
		super(cause, {
			name: "UnknownRpcError",
			shortMessage: "An unknown RPC error occurred."
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/errors/getContractError.js
var EXECUTION_REVERTED_ERROR_CODE = 3;
function getContractError(err, { abi, address, args, docsPath, functionName, sender }) {
	const error = err instanceof RawContractError ? err : err instanceof BaseError ? err.walk((err) => typeof err === "object" && err !== null && "data" in err) || err.walk() : {};
	const { code, data, details, message, shortMessage } = error;
	return new ContractFunctionExecutionError((() => {
		if (err instanceof AbiDecodingZeroDataError) return new ContractFunctionZeroDataError({
			functionName,
			cause: err
		});
		if ([EXECUTION_REVERTED_ERROR_CODE, InternalRpcError.code].includes(code) && (data || details || message || shortMessage) || code === InvalidInputRpcError.code && details === "execution reverted" && data) return new ContractFunctionRevertedError({
			abi,
			data: typeof data === "object" ? data.data : data,
			functionName,
			message: error instanceof RpcRequestError ? details : shortMessage ?? message,
			cause: err
		});
		return err;
	})(), {
		abi,
		args,
		contractAddress: address,
		docsPath,
		functionName,
		sender
	});
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/publicKeyToAddress.js
/**
* @description Converts an ECDSA public key to an address.
*
* @param publicKey The uncompressed public key (65 bytes, `0x04` prefix) to convert.
*
* @returns The address.
*/
function publicKeyToAddress(publicKey) {
	if (publicKey.length !== 132 || !publicKey.startsWith("0x04")) throw new InvalidPublicKeyError({ publicKey });
	return checksumAddress(`0x${keccak256(`0x${publicKey.substring(4)}`).substring(26)}`);
}
/**
* Thrown by `publicKeyToAddress` when the public key is not an uncompressed
* secp256k1 public key.
*/
var InvalidPublicKeyError = class extends BaseError {
	constructor({ publicKey }) {
		super(`Public key "${publicKey}" is invalid.`, {
			metaMessages: ["- Public key must be uncompressed: 65 bytes with a `0x04` prefix."],
			name: "publicKeyToAddress.InvalidPublicKeyError"
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/signature/recoverPublicKey.js
async function recoverPublicKey({ hash, signature }) {
	const hashHex = isHex(hash) ? hash : toHex(hash);
	const { secp256k1 } = await import("../noble__curves+noble__hashes.mjs").then((n) => n.n);
	return `0x${(() => {
		if (typeof signature === "object" && "r" in signature && "s" in signature) {
			const { r, s, v, yParity } = signature;
			const recoveryBit = (() => {
				if (yParity === void 0 && v !== void 0 && v >= 35n) return v % 2n === 0n ? 1 : 0;
				return toRecoveryBit(Number(yParity ?? v));
			})();
			return new secp256k1.Signature(hexToBigInt(r), hexToBigInt(s)).addRecoveryBit(recoveryBit);
		}
		const signatureHex = isHex(signature) ? signature : toHex(signature);
		if (size$1(signatureHex) !== 65) throw new Error("invalid signature length");
		const recoveryBit = toRecoveryBit(hexToNumber(`0x${signatureHex.slice(130)}`));
		return secp256k1.Signature.fromCompact(signatureHex.substring(2, 130)).addRecoveryBit(recoveryBit);
	})().recoverPublicKey(hashHex.substring(2)).toHex(false)}`;
}
function toRecoveryBit(yParityOrV) {
	if (yParityOrV === 0 || yParityOrV === 1) return yParityOrV;
	if (yParityOrV === 27) return 0;
	if (yParityOrV === 28) return 1;
	throw new Error("Invalid yParityOrV value");
}
//#endregion
//#region node_modules/viem/_esm/utils/signature/recoverAddress.js
async function recoverAddress({ hash, signature }) {
	return publicKeyToAddress(await recoverPublicKey({
		hash,
		signature
	}));
}
//#endregion
//#region node_modules/viem/_esm/utils/encoding/toRlp.js
function toRlp(bytes, to = "hex") {
	const encodable = getEncodable(bytes);
	const cursor = createCursor(new Uint8Array(encodable.length));
	encodable.encode(cursor);
	if (to === "hex") return bytesToHex(cursor.bytes);
	return cursor.bytes;
}
function getEncodable(bytes) {
	if (Array.isArray(bytes)) return getEncodableList(bytes.map((x) => getEncodable(x)));
	return getEncodableBytes(bytes);
}
function getEncodableList(list) {
	const bodyLength = list.reduce((acc, x) => acc + x.length, 0);
	const sizeOfBodyLength = getSizeOfLength(bodyLength);
	return {
		length: (() => {
			if (bodyLength <= 55) return 1 + bodyLength;
			return 1 + sizeOfBodyLength + bodyLength;
		})(),
		encode(cursor) {
			if (bodyLength <= 55) cursor.pushByte(192 + bodyLength);
			else {
				cursor.pushByte(247 + sizeOfBodyLength);
				if (sizeOfBodyLength === 1) cursor.pushUint8(bodyLength);
				else if (sizeOfBodyLength === 2) cursor.pushUint16(bodyLength);
				else if (sizeOfBodyLength === 3) cursor.pushUint24(bodyLength);
				else cursor.pushUint32(bodyLength);
			}
			for (const { encode } of list) encode(cursor);
		}
	};
}
function getEncodableBytes(bytesOrHex) {
	const bytes = typeof bytesOrHex === "string" ? hexToBytes(bytesOrHex) : bytesOrHex;
	const sizeOfBytesLength = getSizeOfLength(bytes.length);
	return {
		length: (() => {
			if (bytes.length === 1 && bytes[0] < 128) return 1;
			if (bytes.length <= 55) return 1 + bytes.length;
			return 1 + sizeOfBytesLength + bytes.length;
		})(),
		encode(cursor) {
			if (bytes.length === 1 && bytes[0] < 128) cursor.pushBytes(bytes);
			else if (bytes.length <= 55) {
				cursor.pushByte(128 + bytes.length);
				cursor.pushBytes(bytes);
			} else {
				cursor.pushByte(183 + sizeOfBytesLength);
				if (sizeOfBytesLength === 1) cursor.pushUint8(bytes.length);
				else if (sizeOfBytesLength === 2) cursor.pushUint16(bytes.length);
				else if (sizeOfBytesLength === 3) cursor.pushUint24(bytes.length);
				else cursor.pushUint32(bytes.length);
				cursor.pushBytes(bytes);
			}
		}
	};
}
function getSizeOfLength(length) {
	if (length < 256) return 1;
	if (length < 2 ** 16) return 2;
	if (length < 2 ** 24) return 3;
	if (length < 2 ** 32) return 4;
	throw new BaseError("Length is too large.");
}
//#endregion
//#region node_modules/viem/_esm/utils/authorization/hashAuthorization.js
/**
* Computes an Authorization hash in [EIP-7702 format](https://eips.ethereum.org/EIPS/eip-7702): `keccak256('0x05' || rlp([chain_id, address, nonce]))`.
*/
function hashAuthorization(parameters) {
	const { chainId, nonce, to } = parameters;
	const address = parameters.contractAddress ?? parameters.address;
	const hash = keccak256(concatHex(["0x05", toRlp([
		chainId ? numberToHex(chainId) : "0x",
		address,
		nonce ? numberToHex(nonce) : "0x"
	])]));
	if (to === "bytes") return hexToBytes(hash);
	return hash;
}
//#endregion
//#region node_modules/viem/_esm/utils/authorization/recoverAuthorizationAddress.js
async function recoverAuthorizationAddress(parameters) {
	const { authorization } = parameters;
	const signature = parameters.signature ?? authorization;
	if (typeof signature === "object" && typeof signature.yParity === "number" && signature.yParity !== 0 && signature.yParity !== 1) throw new InvalidYParityError({ yParity: BigInt(signature.yParity) });
	return recoverAddress({
		hash: hashAuthorization(authorization),
		signature
	});
}
//#endregion
//#region node_modules/viem/_esm/errors/estimateGas.js
var EstimateGasExecutionError = class extends BaseError {
	constructor(cause, { account, docsPath, chain, data, gas, gasPrice, maxFeePerGas, maxPriorityFeePerGas, nonce, to, value }) {
		const prettyArgs = prettyPrint({
			from: account?.address,
			to,
			value: typeof value !== "undefined" && `${formatEther(value)} ${chain?.nativeCurrency?.symbol || "ETH"}`,
			data,
			gas,
			gasPrice: typeof gasPrice !== "undefined" && `${formatGwei(gasPrice)} gwei`,
			maxFeePerGas: typeof maxFeePerGas !== "undefined" && `${formatGwei(maxFeePerGas)} gwei`,
			maxPriorityFeePerGas: typeof maxPriorityFeePerGas !== "undefined" && `${formatGwei(maxPriorityFeePerGas)} gwei`,
			nonce
		});
		super(cause.shortMessage, {
			cause,
			docsPath,
			metaMessages: [
				...cause.metaMessages ? [...cause.metaMessages, " "] : [],
				"Estimate Gas Arguments:",
				prettyArgs
			].filter(Boolean),
			name: "EstimateGasExecutionError"
		});
		Object.defineProperty(this, "cause", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.cause = cause;
	}
};
//#endregion
//#region node_modules/viem/_esm/errors/node.js
var ExecutionRevertedError = class extends BaseError {
	constructor({ cause, message } = {}) {
		const reason = message?.replace("execution reverted: ", "")?.replace("execution reverted", "");
		super(`Execution reverted ${reason ? `with reason: ${reason}` : "for an unknown reason"}.`, {
			cause,
			name: "ExecutionRevertedError"
		});
	}
};
Object.defineProperty(ExecutionRevertedError, "code", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: 3
});
Object.defineProperty(ExecutionRevertedError, "nodeMessage", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: /execution reverted|gas required exceeds allowance/
});
var FeeCapTooHighError = class extends BaseError {
	constructor({ cause, maxFeePerGas } = {}) {
		super(`The fee cap (\`maxFeePerGas\`${typeof maxFeePerGas === "bigint" ? ` = ${formatGwei(maxFeePerGas)} gwei` : ""}) cannot be higher than the maximum allowed value (2^256-1).`, {
			cause,
			name: "FeeCapTooHighError"
		});
	}
};
Object.defineProperty(FeeCapTooHighError, "nodeMessage", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: /max fee per gas higher than 2\^256-1|fee cap higher than 2\^256-1/
});
var FeeCapTooLowError = class extends BaseError {
	constructor({ cause, maxFeePerGas } = {}) {
		super(`The fee cap (\`maxFeePerGas\`${typeof maxFeePerGas === "bigint" ? ` = ${formatGwei(maxFeePerGas)} gwei` : ""}) cannot be lower than the block base fee.`, {
			cause,
			name: "FeeCapTooLowError"
		});
	}
};
Object.defineProperty(FeeCapTooLowError, "nodeMessage", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: /max fee per gas less than block base fee|fee cap less than block base fee|transaction is outdated/
});
var NonceTooHighError = class extends BaseError {
	constructor({ cause, nonce } = {}) {
		super(`Nonce provided for the transaction ${nonce ? `(${nonce}) ` : ""}is higher than the next one expected.`, {
			cause,
			name: "NonceTooHighError"
		});
	}
};
Object.defineProperty(NonceTooHighError, "nodeMessage", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: /nonce too high/
});
var NonceTooLowError = class extends BaseError {
	constructor({ cause, nonce } = {}) {
		super([`Nonce provided for the transaction ${nonce ? `(${nonce}) ` : ""}is lower than the current nonce of the account.`, "Try increasing the nonce or find the latest nonce with `getTransactionCount`."].join("\n"), {
			cause,
			name: "NonceTooLowError"
		});
	}
};
Object.defineProperty(NonceTooLowError, "nodeMessage", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: /nonce too low|transaction already imported|already known/
});
var NonceMaxValueError = class extends BaseError {
	constructor({ cause, nonce } = {}) {
		super(`Nonce provided for the transaction ${nonce ? `(${nonce}) ` : ""}exceeds the maximum allowed nonce.`, {
			cause,
			name: "NonceMaxValueError"
		});
	}
};
Object.defineProperty(NonceMaxValueError, "nodeMessage", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: /nonce has max value/
});
var InsufficientFundsError = class extends BaseError {
	constructor({ cause } = {}) {
		super(["The total cost (gas * gas fee + value) of executing this transaction exceeds the balance of the account."].join("\n"), {
			cause,
			metaMessages: [
				"This error could arise when the account does not have enough funds to:",
				" - pay for the total gas fee,",
				" - pay for the value to send.",
				" ",
				"The cost of the transaction is calculated as `gas * gas fee + value`, where:",
				" - `gas` is the amount of gas needed for transaction to execute,",
				" - `gas fee` is the gas fee,",
				" - `value` is the amount of ether to send to the recipient."
			],
			name: "InsufficientFundsError"
		});
	}
};
Object.defineProperty(InsufficientFundsError, "nodeMessage", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: /insufficient funds|exceeds transaction sender account balance|outoffunds/
});
var IntrinsicGasTooHighError = class extends BaseError {
	constructor({ cause, gas } = {}) {
		super(`The amount of gas ${gas ? `(${gas}) ` : ""}provided for the transaction exceeds the limit allowed for the block.`, {
			cause,
			name: "IntrinsicGasTooHighError"
		});
	}
};
Object.defineProperty(IntrinsicGasTooHighError, "nodeMessage", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: /intrinsic gas too high|gas limit reached/
});
var IntrinsicGasTooLowError = class extends BaseError {
	constructor({ cause, gas } = {}) {
		super(`The amount of gas ${gas ? `(${gas}) ` : ""}provided for the transaction is too low.`, {
			cause,
			name: "IntrinsicGasTooLowError"
		});
	}
};
Object.defineProperty(IntrinsicGasTooLowError, "nodeMessage", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: /intrinsic gas too low/
});
var TransactionTypeNotSupportedError = class extends BaseError {
	constructor({ cause }) {
		super("The transaction type is not supported for this chain.", {
			cause,
			name: "TransactionTypeNotSupportedError"
		});
	}
};
Object.defineProperty(TransactionTypeNotSupportedError, "nodeMessage", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: /transaction type not valid/
});
var TipAboveFeeCapError = class extends BaseError {
	constructor({ cause, maxPriorityFeePerGas, maxFeePerGas } = {}) {
		super([`The provided tip (\`maxPriorityFeePerGas\`${typeof maxPriorityFeePerGas === "bigint" ? ` = ${formatGwei(maxPriorityFeePerGas)} gwei` : ""}) cannot be higher than the fee cap (\`maxFeePerGas\`${typeof maxFeePerGas === "bigint" ? ` = ${formatGwei(maxFeePerGas)} gwei` : ""}).`].join("\n"), {
			cause,
			name: "TipAboveFeeCapError"
		});
	}
};
Object.defineProperty(TipAboveFeeCapError, "nodeMessage", {
	enumerable: true,
	configurable: true,
	writable: true,
	value: /max priority fee per gas higher than max fee per gas|tip higher than fee cap/
});
var UnknownNodeError = class extends BaseError {
	constructor({ cause }) {
		super(`An error occurred while executing: ${cause?.shortMessage}`, {
			cause,
			name: "UnknownNodeError"
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/errors/getNodeError.js
function getNodeError(err, args) {
	const message = (err.details || "").toLowerCase();
	const executionRevertedError = err instanceof BaseError ? err.walk((e) => e?.code === ExecutionRevertedError.code) : err;
	if (executionRevertedError instanceof BaseError) return new ExecutionRevertedError({
		cause: err,
		message: executionRevertedError.details
	});
	if (ExecutionRevertedError.nodeMessage.test(message)) return new ExecutionRevertedError({
		cause: err,
		message: err.details
	});
	if (FeeCapTooHighError.nodeMessage.test(message)) return new FeeCapTooHighError({
		cause: err,
		maxFeePerGas: args?.maxFeePerGas
	});
	if (FeeCapTooLowError.nodeMessage.test(message)) return new FeeCapTooLowError({
		cause: err,
		maxFeePerGas: args?.maxFeePerGas
	});
	if (NonceTooHighError.nodeMessage.test(message)) return new NonceTooHighError({
		cause: err,
		nonce: args?.nonce
	});
	if (NonceTooLowError.nodeMessage.test(message)) return new NonceTooLowError({
		cause: err,
		nonce: args?.nonce
	});
	if (NonceMaxValueError.nodeMessage.test(message)) return new NonceMaxValueError({
		cause: err,
		nonce: args?.nonce
	});
	if (InsufficientFundsError.nodeMessage.test(message)) return new InsufficientFundsError({ cause: err });
	if (IntrinsicGasTooHighError.nodeMessage.test(message)) return new IntrinsicGasTooHighError({
		cause: err,
		gas: args?.gas
	});
	if (IntrinsicGasTooLowError.nodeMessage.test(message)) return new IntrinsicGasTooLowError({
		cause: err,
		gas: args?.gas
	});
	if (TransactionTypeNotSupportedError.nodeMessage.test(message)) return new TransactionTypeNotSupportedError({ cause: err });
	if (TipAboveFeeCapError.nodeMessage.test(message)) return new TipAboveFeeCapError({
		cause: err,
		maxFeePerGas: args?.maxFeePerGas,
		maxPriorityFeePerGas: args?.maxPriorityFeePerGas
	});
	return new UnknownNodeError({ cause: err });
}
//#endregion
//#region node_modules/viem/_esm/utils/errors/getEstimateGasError.js
function getEstimateGasError(err, { docsPath, ...args }) {
	return new EstimateGasExecutionError((() => {
		const cause = getNodeError(err, args);
		if (cause instanceof UnknownNodeError) return err;
		return cause;
	})(), {
		docsPath,
		...args
	});
}
//#endregion
//#region node_modules/viem/_esm/utils/formatters/extract.js
/**
* @description Picks out the keys from `value` that exist in the formatter..
*/
function extract(value_, { format }) {
	if (!format) return {};
	const value = {};
	function extract_(formatted) {
		const keys = Object.keys(formatted);
		for (const key of keys) {
			if (key in value_) value[key] = value_[key];
			if (formatted[key] && typeof formatted[key] === "object" && !Array.isArray(formatted[key])) extract_(formatted[key]);
		}
	}
	extract_(format(value_ || {}));
	return value;
}
//#endregion
//#region node_modules/viem/_esm/utils/formatters/transactionRequest.js
var rpcTransactionType = {
	legacy: "0x0",
	eip2930: "0x1",
	eip1559: "0x2",
	eip4844: "0x3",
	eip7702: "0x4"
};
function formatTransactionRequest(request, _) {
	const rpcRequest = {};
	if (typeof request.authorizationList !== "undefined") rpcRequest.authorizationList = formatAuthorizationList$1(request.authorizationList);
	if (typeof request.accessList !== "undefined") rpcRequest.accessList = request.accessList;
	if (typeof request.blobVersionedHashes !== "undefined") rpcRequest.blobVersionedHashes = request.blobVersionedHashes;
	if (typeof request.blobs !== "undefined") {
		if (typeof request.blobs[0] !== "string") rpcRequest.blobs = request.blobs.map((x) => bytesToHex(x));
		else rpcRequest.blobs = request.blobs;
	}
	if (typeof request.data !== "undefined") rpcRequest.data = request.data;
	if (request.account) rpcRequest.from = request.account.address;
	if (typeof request.from !== "undefined") rpcRequest.from = request.from;
	if (typeof request.gas !== "undefined") rpcRequest.gas = numberToHex(request.gas);
	if (typeof request.gasPrice !== "undefined") rpcRequest.gasPrice = numberToHex(request.gasPrice);
	if (typeof request.maxFeePerBlobGas !== "undefined") rpcRequest.maxFeePerBlobGas = numberToHex(request.maxFeePerBlobGas);
	if (typeof request.maxFeePerGas !== "undefined") rpcRequest.maxFeePerGas = numberToHex(request.maxFeePerGas);
	if (typeof request.maxPriorityFeePerGas !== "undefined") rpcRequest.maxPriorityFeePerGas = numberToHex(request.maxPriorityFeePerGas);
	if (typeof request.nonce !== "undefined") rpcRequest.nonce = numberToHex(request.nonce);
	if (typeof request.to !== "undefined") rpcRequest.to = request.to;
	if (typeof request.type !== "undefined") rpcRequest.type = rpcTransactionType[request.type];
	if (typeof request.value !== "undefined") rpcRequest.value = numberToHex(request.value);
	return rpcRequest;
}
function formatAuthorizationList$1(authorizationList) {
	return authorizationList.map((authorization) => ({
		address: authorization.address,
		r: authorization.r ? numberToHex(BigInt(authorization.r)) : authorization.r,
		s: authorization.s ? numberToHex(BigInt(authorization.s)) : authorization.s,
		chainId: numberToHex(authorization.chainId),
		nonce: numberToHex(authorization.nonce),
		...typeof authorization.yParity !== "undefined" ? { yParity: numberToHex(authorization.yParity) } : {},
		...typeof authorization.v !== "undefined" && typeof authorization.yParity === "undefined" ? { v: numberToHex(authorization.v) } : {}
	}));
}
//#endregion
//#region node_modules/viem/_esm/utils/stateOverride.js
/** @internal */
function serializeStateMapping(stateMapping) {
	if (!stateMapping || stateMapping.length === 0) return void 0;
	return stateMapping.reduce((acc, { slot, value }) => {
		if (slot.length !== 66) throw new InvalidBytesLengthError({
			size: slot.length,
			targetSize: 66,
			type: "hex"
		});
		if (value.length !== 66) throw new InvalidBytesLengthError({
			size: value.length,
			targetSize: 66,
			type: "hex"
		});
		acc[slot] = value;
		return acc;
	}, {});
}
/** @internal */
function serializeAccountStateOverride(parameters) {
	const { balance, nonce, state, stateDiff, code } = parameters;
	const rpcAccountStateOverride = {};
	if (code !== void 0) rpcAccountStateOverride.code = code;
	if (balance !== void 0) rpcAccountStateOverride.balance = numberToHex(balance);
	if (nonce !== void 0) rpcAccountStateOverride.nonce = numberToHex(nonce);
	if (state !== void 0) rpcAccountStateOverride.state = serializeStateMapping(state);
	if (stateDiff !== void 0) {
		if (rpcAccountStateOverride.state) throw new StateAssignmentConflictError();
		rpcAccountStateOverride.stateDiff = serializeStateMapping(stateDiff);
	}
	return rpcAccountStateOverride;
}
/** @internal */
function serializeStateOverride(parameters) {
	if (!parameters) return void 0;
	const rpcStateOverride = {};
	for (const { address, ...accountState } of parameters) {
		if (!isAddress(address, { strict: false })) throw new InvalidAddressError({ address });
		if (rpcStateOverride[address]) throw new AccountStateConflictError({ address });
		rpcStateOverride[address] = serializeAccountStateOverride(accountState);
	}
	return rpcStateOverride;
}
2n ** (8n - 1n) - 1n;
2n ** (16n - 1n) - 1n;
2n ** (24n - 1n) - 1n;
2n ** (32n - 1n) - 1n;
2n ** (40n - 1n) - 1n;
2n ** (48n - 1n) - 1n;
2n ** (56n - 1n) - 1n;
2n ** (64n - 1n) - 1n;
2n ** (72n - 1n) - 1n;
2n ** (80n - 1n) - 1n;
2n ** (88n - 1n) - 1n;
2n ** (96n - 1n) - 1n;
2n ** (104n - 1n) - 1n;
2n ** (112n - 1n) - 1n;
2n ** (120n - 1n) - 1n;
2n ** (128n - 1n) - 1n;
2n ** (136n - 1n) - 1n;
2n ** (144n - 1n) - 1n;
2n ** (152n - 1n) - 1n;
2n ** (160n - 1n) - 1n;
2n ** (168n - 1n) - 1n;
2n ** (176n - 1n) - 1n;
2n ** (184n - 1n) - 1n;
2n ** (192n - 1n) - 1n;
2n ** (200n - 1n) - 1n;
2n ** (208n - 1n) - 1n;
2n ** (216n - 1n) - 1n;
2n ** (224n - 1n) - 1n;
2n ** (232n - 1n) - 1n;
2n ** (240n - 1n) - 1n;
2n ** (248n - 1n) - 1n;
2n ** (256n - 1n) - 1n;
-(2n ** (8n - 1n));
-(2n ** (16n - 1n));
-(2n ** (24n - 1n));
-(2n ** (32n - 1n));
-(2n ** (40n - 1n));
-(2n ** (48n - 1n));
-(2n ** (56n - 1n));
-(2n ** (64n - 1n));
-(2n ** (72n - 1n));
-(2n ** (80n - 1n));
-(2n ** (88n - 1n));
-(2n ** (96n - 1n));
-(2n ** (104n - 1n));
-(2n ** (112n - 1n));
-(2n ** (120n - 1n));
-(2n ** (128n - 1n));
-(2n ** (136n - 1n));
-(2n ** (144n - 1n));
-(2n ** (152n - 1n));
-(2n ** (160n - 1n));
-(2n ** (168n - 1n));
-(2n ** (176n - 1n));
-(2n ** (184n - 1n));
-(2n ** (192n - 1n));
-(2n ** (200n - 1n));
-(2n ** (208n - 1n));
-(2n ** (216n - 1n));
-(2n ** (224n - 1n));
-(2n ** (232n - 1n));
-(2n ** (240n - 1n));
-(2n ** (248n - 1n));
-(2n ** (256n - 1n));
var maxUint256 = 2n ** 256n - 1n;
//#endregion
//#region node_modules/viem/_esm/utils/transaction/assertRequest.js
function assertRequest(args) {
	const { account: account_, maxFeePerGas, maxPriorityFeePerGas, to } = args;
	const account = account_ ? parseAccount(account_) : void 0;
	if (account && !isAddress(account.address)) throw new InvalidAddressError({ address: account.address });
	if (to && !isAddress(to)) throw new InvalidAddressError({ address: to });
	if (maxFeePerGas && maxFeePerGas > maxUint256) throw new FeeCapTooHighError({ maxFeePerGas });
	if (typeof maxPriorityFeePerGas === "bigint" && typeof maxFeePerGas === "bigint" && maxPriorityFeePerGas > maxFeePerGas) throw new TipAboveFeeCapError({
		maxFeePerGas,
		maxPriorityFeePerGas
	});
}
//#endregion
//#region node_modules/viem/_esm/errors/fee.js
var BaseFeeScalarError = class extends BaseError {
	constructor() {
		super("`baseFeeMultiplier` must be greater than 1.", { name: "BaseFeeScalarError" });
	}
};
var Eip1559FeesNotSupportedError = class extends BaseError {
	constructor() {
		super("Chain does not support EIP-1559 fees.", { name: "Eip1559FeesNotSupportedError" });
	}
};
var MaxFeePerGasTooLowError = class extends BaseError {
	constructor({ maxPriorityFeePerGas }) {
		super(`\`maxFeePerGas\` cannot be less than the \`maxPriorityFeePerGas\` (${formatGwei(maxPriorityFeePerGas)} gwei).`, { name: "MaxFeePerGasTooLowError" });
	}
};
//#endregion
//#region node_modules/viem/_esm/errors/block.js
var BlockNotFoundError = class extends BaseError {
	constructor({ blockHash, blockNumber }) {
		let identifier = "Block";
		if (blockHash) identifier = `Block at hash "${blockHash}"`;
		if (blockNumber) identifier = `Block at number "${blockNumber}"`;
		super(`${identifier} could not be found.`, { name: "BlockNotFoundError" });
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/formatters/transaction.js
var transactionType = {
	"0x0": "legacy",
	"0x1": "eip2930",
	"0x2": "eip1559",
	"0x3": "eip4844",
	"0x4": "eip7702"
};
function formatTransaction(transaction, _) {
	const transaction_ = {
		...transaction,
		blockHash: transaction.blockHash ? transaction.blockHash : null,
		blockNumber: transaction.blockNumber ? BigInt(transaction.blockNumber) : null,
		...transaction.blockTimestamp != null && { blockTimestamp: BigInt(transaction.blockTimestamp) },
		chainId: transaction.chainId ? hexToNumber(transaction.chainId) : void 0,
		gas: transaction.gas ? BigInt(transaction.gas) : void 0,
		gasPrice: transaction.gasPrice ? BigInt(transaction.gasPrice) : void 0,
		maxFeePerBlobGas: transaction.maxFeePerBlobGas ? BigInt(transaction.maxFeePerBlobGas) : void 0,
		maxFeePerGas: transaction.maxFeePerGas ? BigInt(transaction.maxFeePerGas) : void 0,
		maxPriorityFeePerGas: transaction.maxPriorityFeePerGas ? BigInt(transaction.maxPriorityFeePerGas) : void 0,
		nonce: transaction.nonce ? hexToNumber(transaction.nonce) : void 0,
		to: transaction.to ? transaction.to : null,
		transactionIndex: transaction.transactionIndex ? Number(transaction.transactionIndex) : null,
		type: transaction.type ? transactionType[transaction.type] : void 0,
		typeHex: transaction.type ? transaction.type : void 0,
		value: transaction.value ? BigInt(transaction.value) : void 0,
		v: transaction.v ? BigInt(transaction.v) : void 0
	};
	if (transaction.authorizationList) transaction_.authorizationList = formatAuthorizationList(transaction.authorizationList);
	transaction_.yParity = (() => {
		if (transaction.yParity) return Number(transaction.yParity);
		if (typeof transaction_.v === "bigint") {
			if (transaction_.v === 0n || transaction_.v === 27n) return 0;
			if (transaction_.v === 1n || transaction_.v === 28n) return 1;
			if (transaction_.v >= 35n) return transaction_.v % 2n === 0n ? 1 : 0;
		}
	})();
	if (transaction_.type === "legacy") {
		delete transaction_.accessList;
		delete transaction_.maxFeePerBlobGas;
		delete transaction_.maxFeePerGas;
		delete transaction_.maxPriorityFeePerGas;
		delete transaction_.yParity;
	}
	if (transaction_.type === "eip2930") {
		delete transaction_.maxFeePerBlobGas;
		delete transaction_.maxFeePerGas;
		delete transaction_.maxPriorityFeePerGas;
	}
	if (transaction_.type === "eip1559") delete transaction_.maxFeePerBlobGas;
	return transaction_;
}
function formatAuthorizationList(authorizationList) {
	return authorizationList.map((authorization) => ({
		address: authorization.address,
		chainId: Number(authorization.chainId),
		nonce: Number(authorization.nonce),
		r: authorization.r,
		s: authorization.s,
		yParity: Number(authorization.yParity)
	}));
}
//#endregion
//#region node_modules/viem/_esm/utils/formatters/block.js
function formatBlock(block, _) {
	const transactions = (block.transactions ?? []).map((transaction) => {
		if (typeof transaction === "string") return transaction;
		return formatTransaction(transaction);
	});
	return {
		...block,
		baseFeePerGas: block.baseFeePerGas ? BigInt(block.baseFeePerGas) : null,
		blobGasUsed: block.blobGasUsed ? BigInt(block.blobGasUsed) : void 0,
		difficulty: block.difficulty ? BigInt(block.difficulty) : void 0,
		excessBlobGas: block.excessBlobGas ? BigInt(block.excessBlobGas) : void 0,
		gasLimit: block.gasLimit ? BigInt(block.gasLimit) : void 0,
		gasUsed: block.gasUsed ? BigInt(block.gasUsed) : void 0,
		hash: block.hash ? block.hash : null,
		logsBloom: block.logsBloom ? block.logsBloom : null,
		nonce: block.nonce ? block.nonce : null,
		number: block.number ? BigInt(block.number) : null,
		size: block.size ? BigInt(block.size) : void 0,
		timestamp: block.timestamp ? BigInt(block.timestamp) : void 0,
		transactions,
		totalDifficulty: block.totalDifficulty ? BigInt(block.totalDifficulty) : null
	};
}
//#endregion
//#region node_modules/viem/_esm/actions/public/getBlock.js
/**
* Returns information about a block at a block number, hash, or tag.
*
* - Docs: https://viem.sh/docs/actions/public/getBlock
* - Examples: https://stackblitz.com/github/wevm/viem/tree/main/examples/blocks_fetching-blocks
* - JSON-RPC Methods:
*   - Calls [`eth_getBlockByNumber`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_getblockbynumber) for `blockNumber` & `blockTag`.
*   - Calls [`eth_getBlockByHash`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_getblockbyhash) for `blockHash`.
*
* @param client - Client to use
* @param parameters - {@link GetBlockParameters}
* @returns Information about the block. {@link GetBlockReturnType}
*
* @example
* import { createPublicClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { getBlock } from 'viem/public'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const block = await getBlock(client)
*/
async function getBlock(client, { blockHash, blockNumber, blockTag = client.experimental_blockTag ?? "latest", includeTransactions: includeTransactions_ } = {}) {
	const includeTransactions = includeTransactions_ ?? false;
	const blockNumberHex = blockNumber !== void 0 ? numberToHex(blockNumber) : void 0;
	let block = null;
	if (blockHash) block = await client.request({
		method: "eth_getBlockByHash",
		params: [blockHash, includeTransactions]
	}, { dedupe: true });
	else block = await client.request({
		method: "eth_getBlockByNumber",
		params: [blockNumberHex || blockTag, includeTransactions]
	}, { dedupe: Boolean(blockNumberHex) });
	if (!block) throw new BlockNotFoundError({
		blockHash,
		blockNumber
	});
	return (client.chain?.formatters?.block?.format || formatBlock)(block, "getBlock");
}
//#endregion
//#region node_modules/viem/_esm/actions/public/getGasPrice.js
/**
* Returns the current price of gas (in wei).
*
* - Docs: https://viem.sh/docs/actions/public/getGasPrice
* - JSON-RPC Methods: [`eth_gasPrice`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_gasprice)
*
* @param client - Client to use
* @returns The gas price (in wei). {@link GetGasPriceReturnType}
*
* @example
* import { createPublicClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { getGasPrice } from 'viem/public'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const gasPrice = await getGasPrice(client)
*/
async function getGasPrice(client) {
	const gasPrice = await client.request({ method: "eth_gasPrice" });
	return BigInt(gasPrice);
}
//#endregion
//#region node_modules/viem/_esm/actions/public/estimateMaxPriorityFeePerGas.js
async function internal_estimateMaxPriorityFeePerGas(client, args) {
	const { block: block_, chain = client.chain, request } = args || {};
	try {
		const maxPriorityFeePerGas = chain?.fees?.maxPriorityFeePerGas ?? chain?.fees?.defaultPriorityFee;
		if (typeof maxPriorityFeePerGas === "function") {
			const maxPriorityFeePerGas_ = await maxPriorityFeePerGas({
				block: await block_ || await getAction(client, getBlock, "getBlock")({}),
				client,
				request
			});
			if (maxPriorityFeePerGas_ === null) throw new Error();
			return maxPriorityFeePerGas_;
		}
		if (typeof maxPriorityFeePerGas !== "undefined") return maxPriorityFeePerGas;
		return hexToBigInt(await client.request({ method: "eth_maxPriorityFeePerGas" }));
	} catch {
		const [block, gasPrice] = await Promise.all([block_ ? Promise.resolve(block_) : getAction(client, getBlock, "getBlock")({}), getAction(client, getGasPrice, "getGasPrice")({})]);
		if (typeof block.baseFeePerGas !== "bigint") throw new Eip1559FeesNotSupportedError();
		const maxPriorityFeePerGas = gasPrice - block.baseFeePerGas;
		if (maxPriorityFeePerGas < 0n) return 0n;
		return maxPriorityFeePerGas;
	}
}
//#endregion
//#region node_modules/viem/_esm/actions/public/estimateFeesPerGas.js
async function internal_estimateFeesPerGas(client, args) {
	const { block: block_, chain = client.chain, request, type = "eip1559" } = args || {};
	const baseFeeMultiplier = await (async () => {
		if (typeof chain?.fees?.baseFeeMultiplier === "function") return chain.fees.baseFeeMultiplier({
			block: block_,
			client,
			request
		});
		return chain?.fees?.baseFeeMultiplier ?? 1.2;
	})();
	if (baseFeeMultiplier < 1) throw new BaseFeeScalarError();
	const denominator = 10 ** (baseFeeMultiplier.toString().split(".")[1]?.length ?? 0);
	const multiply = (base) => base * BigInt(Math.round(baseFeeMultiplier * denominator)) / BigInt(denominator);
	const block = block_ ? block_ : await getAction(client, getBlock, "getBlock")({});
	if (typeof chain?.fees?.estimateFeesPerGas === "function") {
		const fees = await chain.fees.estimateFeesPerGas({
			block: block_,
			client,
			multiply,
			request,
			type
		});
		if (fees !== null) return fees;
	}
	if (type === "eip1559") {
		if (typeof block.baseFeePerGas !== "bigint") throw new Eip1559FeesNotSupportedError();
		const maxPriorityFeePerGas = typeof request?.maxPriorityFeePerGas === "bigint" ? request.maxPriorityFeePerGas : await internal_estimateMaxPriorityFeePerGas(client, {
			block,
			chain,
			request
		});
		const baseFeePerGas = multiply(block.baseFeePerGas);
		return {
			maxFeePerGas: request?.maxFeePerGas ?? baseFeePerGas + maxPriorityFeePerGas,
			maxPriorityFeePerGas
		};
	}
	return { gasPrice: request?.gasPrice ?? multiply(await getAction(client, getGasPrice, "getGasPrice")({})) };
}
//#endregion
//#region node_modules/viem/_esm/utils/block/formatBlockParameter.js
/**
* Formats block parameters for RPC calls according to EIP-1898.
*
* @param parameters - Block parameters
* @returns Formatted block parameter for RPC call
*
* @example
* // Using block tag
* formatBlockParameter({ blockTag: 'latest' })
* // => 'latest'
*
* @example
* // Using block number
* formatBlockParameter({ blockNumber: 69420n })
* // => '0x10f2c'
*
* @example
* // Using block hash (EIP-1898)
* formatBlockParameter({ blockHash: '0x...' })
* // => { blockHash: '0x...' }
*
* @example
* // Using block hash with requireCanonical (EIP-1898)
* formatBlockParameter({ blockHash: '0x...', requireCanonical: true })
* // => { blockHash: '0x...', requireCanonical: true }
*/
function formatBlockParameter(parameters) {
	const { blockHash, blockNumber, blockTag, requireCanonical } = parameters;
	if (requireCanonical !== void 0 && !blockHash) throw new BaseError("`requireCanonical` can only be provided when `blockHash` is set.");
	if (blockHash) return requireCanonical ? {
		blockHash,
		requireCanonical
	} : { blockHash };
	if (typeof blockNumber === "bigint") return numberToHex(blockNumber);
	return blockTag ?? "latest";
}
//#endregion
//#region node_modules/viem/_esm/actions/public/getTransactionCount.js
/**
* Returns the number of [Transactions](https://viem.sh/docs/glossary/terms#transaction) an Account has sent.
*
* - Docs: https://viem.sh/docs/actions/public/getTransactionCount
* - JSON-RPC Methods: [`eth_getTransactionCount`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_gettransactioncount)
*
* @param client - Client to use
* @param parameters - {@link GetTransactionCountParameters}
* @returns The number of transactions an account has sent. {@link GetTransactionCountReturnType}
*
* @example
* import { createPublicClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { getTransactionCount } from 'viem/public'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const transactionCount = await getTransactionCount(client, {
*   address: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
* })
*/
async function getTransactionCount(client, { address, blockHash, blockNumber, blockTag = "latest", requireCanonical }) {
	const block = formatBlockParameter({
		blockHash,
		blockNumber,
		blockTag,
		requireCanonical
	});
	return hexToNumber(await client.request({
		method: "eth_getTransactionCount",
		params: [address, block]
	}, { dedupe: typeof blockNumber === "bigint" || blockHash !== void 0 }));
}
//#endregion
//#region node_modules/viem/_esm/errors/chain.js
var ChainDoesNotSupportContract = class extends BaseError {
	constructor({ blockNumber, chain, contract }) {
		super(`Chain "${chain.name}" does not support contract "${contract.name}".`, {
			metaMessages: ["This could be due to any of the following:", ...blockNumber !== void 0 && contract.blockCreated !== void 0 && contract.blockCreated > blockNumber ? [`- The contract "${contract.name}" was not deployed until block ${contract.blockCreated} (current block ${blockNumber}).`] : [`- The chain does not have the contract "${contract.name}" configured.`]],
			name: "ChainDoesNotSupportContract"
		});
	}
};
var ChainMismatchError = class extends BaseError {
	constructor({ chain, currentChainId }) {
		super(`The current chain of the wallet (id: ${currentChainId}) does not match the target chain for the transaction (id: ${chain.id} – ${chain.name}).`, {
			metaMessages: [`Current Chain ID:  ${currentChainId}`, `Expected Chain ID: ${chain.id} – ${chain.name}`],
			name: "ChainMismatchError"
		});
	}
};
var ChainNotFoundError = class extends BaseError {
	constructor() {
		super(["No chain was provided to the request.", "Please provide a chain with the `chain` argument on the Action, or by supplying a `chain` to WalletClient."].join("\n"), { name: "ChainNotFoundError" });
	}
};
var ClientChainNotConfiguredError = class extends BaseError {
	constructor() {
		super("No chain was provided to the Client.", { name: "ClientChainNotConfiguredError" });
	}
};
var InvalidChainIdError = class extends BaseError {
	constructor({ chainId }) {
		super(typeof chainId === "number" ? `Chain ID "${chainId}" is invalid.` : "Chain ID is invalid.", { name: "InvalidChainIdError" });
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/blob/blobsToCommitments.js
/**
* Compute commitments from a list of blobs.
*
* @example
* ```ts
* import { blobsToCommitments, toBlobs } from 'viem'
* import { kzg } from './kzg'
*
* const blobs = toBlobs({ data: '0x1234' })
* const commitments = blobsToCommitments({ blobs, kzg })
* ```
*/
function blobsToCommitments(parameters) {
	const { kzg } = parameters;
	const to = parameters.to ?? (typeof parameters.blobs[0] === "string" ? "hex" : "bytes");
	const blobs = typeof parameters.blobs[0] === "string" ? parameters.blobs.map((x) => hexToBytes(x)) : parameters.blobs;
	const commitments = [];
	for (const blob of blobs) commitments.push(Uint8Array.from(kzg.blobToKzgCommitment(blob)));
	return to === "bytes" ? commitments : commitments.map((x) => bytesToHex(x));
}
//#endregion
//#region node_modules/viem/_esm/utils/blob/blobsToProofs.js
/**
* Compute the proofs for a list of blobs and their commitments.
*
* @example
* ```ts
* import {
*   blobsToCommitments,
*   toBlobs
* } from 'viem'
* import { kzg } from './kzg'
*
* const blobs = toBlobs({ data: '0x1234' })
* const commitments = blobsToCommitments({ blobs, kzg })
* const proofs = blobsToProofs({ blobs, commitments, kzg })
* ```
*/
function blobsToProofs(parameters) {
	const { kzg } = parameters;
	const to = parameters.to ?? (typeof parameters.blobs[0] === "string" ? "hex" : "bytes");
	const blobs = typeof parameters.blobs[0] === "string" ? parameters.blobs.map((x) => hexToBytes(x)) : parameters.blobs;
	const commitments = typeof parameters.commitments[0] === "string" ? parameters.commitments.map((x) => hexToBytes(x)) : parameters.commitments;
	const proofs = [];
	for (let i = 0; i < blobs.length; i++) {
		const blob = blobs[i];
		const commitment = commitments[i];
		proofs.push(Uint8Array.from(kzg.computeBlobKzgProof(blob, commitment)));
	}
	return to === "bytes" ? proofs : proofs.map((x) => bytesToHex(x));
}
//#endregion
//#region node_modules/viem/_esm/utils/hash/sha256.js
function sha256(value, to_) {
	const to = to_ || "hex";
	const bytes = sha256$1(isHex(value, { strict: false }) ? toBytes(value) : value);
	if (to === "bytes") return bytes;
	return toHex(bytes);
}
//#endregion
//#region node_modules/viem/_esm/utils/blob/commitmentToVersionedHash.js
/**
* Transform a commitment to it's versioned hash.
*
* @example
* ```ts
* import {
*   blobsToCommitments,
*   commitmentToVersionedHash,
*   toBlobs
* } from 'viem'
* import { kzg } from './kzg'
*
* const blobs = toBlobs({ data: '0x1234' })
* const [commitment] = blobsToCommitments({ blobs, kzg })
* const versionedHash = commitmentToVersionedHash({ commitment })
* ```
*/
function commitmentToVersionedHash(parameters) {
	const { commitment, version = 1 } = parameters;
	const to = parameters.to ?? (typeof commitment === "string" ? "hex" : "bytes");
	const versionedHash = sha256(commitment, "bytes");
	versionedHash.set([version], 0);
	return to === "bytes" ? versionedHash : bytesToHex(versionedHash);
}
//#endregion
//#region node_modules/viem/_esm/utils/blob/commitmentsToVersionedHashes.js
/**
* Transform a list of commitments to their versioned hashes.
*
* @example
* ```ts
* import {
*   blobsToCommitments,
*   commitmentsToVersionedHashes,
*   toBlobs
* } from 'viem'
* import { kzg } from './kzg'
*
* const blobs = toBlobs({ data: '0x1234' })
* const commitments = blobsToCommitments({ blobs, kzg })
* const versionedHashes = commitmentsToVersionedHashes({ commitments })
* ```
*/
function commitmentsToVersionedHashes(parameters) {
	const { commitments, version } = parameters;
	const to = parameters.to ?? (typeof commitments[0] === "string" ? "hex" : "bytes");
	const hashes = [];
	for (const commitment of commitments) hashes.push(commitmentToVersionedHash({
		commitment,
		to,
		version
	}));
	return hashes;
}
//#endregion
//#region node_modules/viem/_esm/constants/blob.js
/** Blob limit per transaction. */
var blobsPerTransaction = 6;
/** The number of field elements in a blob. */
var fieldElementsPerBlob = 4096;
/** The number of bytes in a blob. */
var bytesPerBlob = 32 * fieldElementsPerBlob;
/** Blob bytes limit per transaction. */
var maxBytesPerTransaction = bytesPerBlob * blobsPerTransaction - 1 - 1 * fieldElementsPerBlob * blobsPerTransaction;
//#endregion
//#region node_modules/viem/_esm/errors/blob.js
var BlobSizeTooLargeError = class extends BaseError {
	constructor({ maxSize, size }) {
		super("Blob size is too large.", {
			metaMessages: [`Max: ${maxSize} bytes`, `Given: ${size} bytes`],
			name: "BlobSizeTooLargeError"
		});
	}
};
var EmptyBlobError = class extends BaseError {
	constructor() {
		super("Blob data must not be empty.", { name: "EmptyBlobError" });
	}
};
var InvalidVersionedHashSizeError = class extends BaseError {
	constructor({ hash, size }) {
		super(`Versioned hash "${hash}" size is invalid.`, {
			metaMessages: ["Expected: 32", `Received: ${size}`],
			name: "InvalidVersionedHashSizeError"
		});
	}
};
var InvalidVersionedHashVersionError = class extends BaseError {
	constructor({ hash, version }) {
		super(`Versioned hash "${hash}" version is invalid.`, {
			metaMessages: [`Expected: 1`, `Received: ${version}`],
			name: "InvalidVersionedHashVersionError"
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/blob/toBlobs.js
/**
* Transforms arbitrary data to blobs.
*
* @example
* ```ts
* import { toBlobs, stringToHex } from 'viem'
*
* const blobs = toBlobs({ data: stringToHex('hello world') })
* ```
*/
function toBlobs(parameters) {
	const to = parameters.to ?? (typeof parameters.data === "string" ? "hex" : "bytes");
	const data = typeof parameters.data === "string" ? hexToBytes(parameters.data) : parameters.data;
	const size_ = size$1(data);
	if (!size_) throw new EmptyBlobError();
	if (size_ > 761855) throw new BlobSizeTooLargeError({
		maxSize: maxBytesPerTransaction,
		size: size_
	});
	const blobs = [];
	let active = true;
	let position = 0;
	while (active) {
		const blob = createCursor(new Uint8Array(bytesPerBlob));
		let size = 0;
		while (size < fieldElementsPerBlob) {
			const bytes = data.slice(position, position + 31);
			blob.pushByte(0);
			blob.pushBytes(bytes);
			if (bytes.length < 31) {
				blob.pushByte(128);
				active = false;
				break;
			}
			size++;
			position += 31;
		}
		blobs.push(blob);
	}
	return to === "bytes" ? blobs.map((x) => x.bytes) : blobs.map((x) => bytesToHex(x.bytes));
}
//#endregion
//#region node_modules/viem/_esm/utils/blob/toBlobSidecars.js
/**
* Transforms arbitrary data (or blobs, commitments, & proofs) into a sidecar array.
*
* @example
* ```ts
* import { toBlobSidecars, stringToHex } from 'viem'
*
* const sidecars = toBlobSidecars({ data: stringToHex('hello world') })
* ```
*
* @example
* ```ts
* import {
*   blobsToCommitments,
*   toBlobs,
*   blobsToProofs,
*   toBlobSidecars,
*   stringToHex
* } from 'viem'
*
* const blobs = toBlobs({ data: stringToHex('hello world') })
* const commitments = blobsToCommitments({ blobs, kzg })
* const proofs = blobsToProofs({ blobs, commitments, kzg })
*
* const sidecars = toBlobSidecars({ blobs, commitments, proofs })
* ```
*/
function toBlobSidecars(parameters) {
	const { data, kzg, to } = parameters;
	const blobs = parameters.blobs ?? toBlobs({
		data,
		to
	});
	const commitments = parameters.commitments ?? blobsToCommitments({
		blobs,
		kzg,
		to
	});
	const proofs = parameters.proofs ?? blobsToProofs({
		blobs,
		commitments,
		kzg,
		to
	});
	const sidecars = [];
	for (let i = 0; i < blobs.length; i++) sidecars.push({
		blob: blobs[i],
		commitment: commitments[i],
		proof: proofs[i]
	});
	return sidecars;
}
//#endregion
//#region node_modules/viem/_esm/utils/transaction/getTransactionType.js
function getTransactionType(transaction) {
	if (transaction.type) return transaction.type;
	if (typeof transaction.authorizationList !== "undefined") return "eip7702";
	if (typeof transaction.blobs !== "undefined" || typeof transaction.blobVersionedHashes !== "undefined" || typeof transaction.maxFeePerBlobGas !== "undefined" || typeof transaction.sidecars !== "undefined") return "eip4844";
	if (typeof transaction.maxFeePerGas !== "undefined" || typeof transaction.maxPriorityFeePerGas !== "undefined") return "eip1559";
	if (typeof transaction.gasPrice !== "undefined") {
		if (typeof transaction.accessList !== "undefined") return "eip2930";
		return "legacy";
	}
	throw new InvalidSerializableTransactionError({ transaction });
}
//#endregion
//#region node_modules/viem/_esm/utils/errors/getTransactionError.js
function getTransactionError(err, { docsPath, ...args }) {
	return new TransactionExecutionError((() => {
		const cause = getNodeError(err, args);
		if (cause instanceof UnknownNodeError) return err;
		return cause;
	})(), {
		docsPath,
		...args
	});
}
//#endregion
//#region node_modules/viem/_esm/actions/public/getChainId.js
/**
* Returns the chain ID associated with the current network.
*
* - Docs: https://viem.sh/docs/actions/public/getChainId
* - JSON-RPC Methods: [`eth_chainId`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_chainid)
*
* @param client - Client to use
* @returns The current chain ID. {@link GetChainIdReturnType}
*
* @example
* import { createPublicClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { getChainId } from 'viem/public'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const chainId = await getChainId(client)
* // 1
*/
async function getChainId(client) {
	return hexToNumber(await client.request({ method: "eth_chainId" }, { dedupe: true }));
}
//#endregion
//#region node_modules/viem/_esm/actions/public/fillTransaction.js
/**
* Fills a transaction request with the necessary fields to be signed over.
*
* - Docs: https://viem.sh/docs/actions/public/fillTransaction
*
* @param client - Client to use
* @param parameters - {@link FillTransactionParameters}
* @returns The filled transaction. {@link FillTransactionReturnType}
*
* @example
* import { createPublicClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { fillTransaction } from 'viem/public'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const result = await fillTransaction(client, {
*   account: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
*   to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*   value: parseEther('1'),
* })
*/
async function fillTransaction(client, parameters) {
	const { account = client.account, accessList, authorizationList, chain = client.chain, blobVersionedHashes, blobs, data, gas, gasPrice, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, nonce: nonce_, nonceManager, to, type, value, ...rest } = parameters;
	const nonce = await (async () => {
		if (!account) return nonce_;
		if (!nonceManager) return nonce_;
		if (typeof nonce_ !== "undefined") return nonce_;
		const account_ = parseAccount(account);
		const chainId = chain ? chain.id : await getAction(client, getChainId, "getChainId")({});
		return await nonceManager.consume({
			address: account_.address,
			chainId,
			client
		});
	})();
	assertRequest(parameters);
	const chainFormat = chain?.formatters?.transactionRequest?.format;
	const request = (chainFormat || formatTransactionRequest)({
		...extract(rest, { format: chainFormat }),
		account: account ? parseAccount(account) : void 0,
		accessList,
		authorizationList,
		blobs,
		blobVersionedHashes,
		data,
		gas,
		gasPrice,
		maxFeePerBlobGas,
		maxFeePerGas,
		maxPriorityFeePerGas,
		nonce,
		to,
		type,
		value
	}, "fillTransaction");
	try {
		const response = await client.request({
			method: "eth_fillTransaction",
			params: [request]
		});
		const transaction = (chain?.formatters?.transaction?.format || formatTransaction)(response.tx);
		delete transaction.blockHash;
		delete transaction.blockNumber;
		delete transaction.r;
		delete transaction.s;
		delete transaction.transactionIndex;
		delete transaction.v;
		delete transaction.yParity;
		if (typeof transaction.maxFeePerGas !== "undefined") delete transaction.gasPrice;
		transaction.data = transaction.input;
		const hasFeePayerSignature = typeof transaction.feePayerSignature !== "undefined" && transaction.feePayerSignature !== null;
		if (hasFeePayerSignature && typeof nonce !== "undefined" && BigInt(transaction.nonce) !== BigInt(nonce)) throw new FeePayerNonceMismatchError({
			filledNonce: transaction.nonce,
			requestedNonce: nonce
		});
		if (!hasFeePayerSignature) {
			if (transaction.gas) transaction.gas = parameters.gas ?? transaction.gas;
			if (transaction.gasPrice) transaction.gasPrice = parameters.gasPrice ?? transaction.gasPrice;
			if (transaction.maxFeePerBlobGas) transaction.maxFeePerBlobGas = parameters.maxFeePerBlobGas ?? transaction.maxFeePerBlobGas;
			if (transaction.maxFeePerGas) transaction.maxFeePerGas = parameters.maxFeePerGas ?? transaction.maxFeePerGas;
			if (transaction.maxPriorityFeePerGas) transaction.maxPriorityFeePerGas = parameters.maxPriorityFeePerGas ?? transaction.maxPriorityFeePerGas;
			if (typeof transaction.nonce !== "undefined" && typeof parameters.nonce !== "undefined") transaction.nonce = typeof transaction.nonce === "bigint" ? BigInt(parameters.nonce) : parameters.nonce;
			const feeMultiplier = await (async () => {
				if (typeof chain?.fees?.baseFeeMultiplier === "function") {
					const block = await getAction(client, getBlock, "getBlock")({});
					return chain.fees.baseFeeMultiplier({
						block,
						client,
						request: parameters
					});
				}
				return chain?.fees?.baseFeeMultiplier ?? 1.2;
			})();
			if (feeMultiplier < 1) throw new BaseFeeScalarError();
			const denominator = 10 ** (feeMultiplier.toString().split(".")[1]?.length ?? 0);
			const multiplyFee = (base) => base * BigInt(Math.round(feeMultiplier * denominator)) / BigInt(denominator);
			if (transaction.maxFeePerGas && !parameters.maxFeePerGas) transaction.maxFeePerGas = multiplyFee(transaction.maxFeePerGas);
			if (transaction.gasPrice && !parameters.gasPrice) transaction.gasPrice = multiplyFee(transaction.gasPrice);
		}
		return {
			raw: response.raw,
			transaction: {
				from: request.from,
				...transaction
			},
			...response.capabilities ? { capabilities: response.capabilities } : {}
		};
	} catch (err) {
		throw getTransactionError(err, {
			...parameters,
			chain: client.chain
		});
	}
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/prepareTransactionRequest.js
var defaultParameters = [
	"blobVersionedHashes",
	"chainId",
	"fees",
	"gas",
	"nonce",
	"type"
];
/** @internal */
var eip1559NetworkCache = /*#__PURE__*/ new Map();
/** @internal */
var supportsFillTransaction = /*#__PURE__*/ new LruMap(128);
/**
* Prepares a transaction request for signing.
*
* - Docs: https://viem.sh/docs/actions/wallet/prepareTransactionRequest
*
* @param args - {@link PrepareTransactionRequestParameters}
* @returns The transaction request. {@link PrepareTransactionRequestReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { prepareTransactionRequest } from 'viem/actions'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const request = await prepareTransactionRequest(client, {
*   account: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
*   to: '0x0000000000000000000000000000000000000000',
*   value: 1n,
* })
*
* @example
* // Account Hoisting
* import { createWalletClient, http } from 'viem'
* import { privateKeyToAccount } from 'viem/accounts'
* import { mainnet } from 'viem/chains'
* import { prepareTransactionRequest } from 'viem/actions'
*
* const client = createWalletClient({
*   account: privateKeyToAccount('0x…'),
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const request = await prepareTransactionRequest(client, {
*   to: '0x0000000000000000000000000000000000000000',
*   value: 1n,
* })
*/
async function prepareTransactionRequest(client, args) {
	let request = { ...args };
	if (typeof request.account === "undefined") request.account = client.account;
	request.parameters ??= defaultParameters;
	const { account: account_, chain = client.chain, nonceManager, parameters } = request;
	const prepareTransactionRequest = (() => {
		if (typeof chain?.prepareTransactionRequest === "function") return {
			fn: chain.prepareTransactionRequest,
			runAt: ["beforeFillTransaction"]
		};
		if (Array.isArray(chain?.prepareTransactionRequest)) return {
			fn: chain.prepareTransactionRequest[0],
			runAt: chain.prepareTransactionRequest[1].runAt
		};
	})();
	let chainId;
	async function getChainId$1() {
		if (chainId) return chainId;
		if (typeof request.chainId !== "undefined") return request.chainId;
		if (chain) return chain.id;
		chainId = await getAction(client, getChainId, "getChainId")({});
		return chainId;
	}
	let account = account_ ? parseAccount(account_) : account_;
	let nonce = request.nonce;
	if (prepareTransactionRequest?.fn && prepareTransactionRequest.runAt?.includes("beforeFillTransaction")) {
		request = await prepareTransactionRequest.fn({
			...request,
			chain
		}, {
			client,
			phase: "beforeFillTransaction"
		}) ?? request;
		nonce ??= request.nonce;
		const sender = request.account ?? request.from;
		account = sender ? parseAccount(sender) : void 0;
	}
	if (parameters.includes("nonce") && typeof nonce === "undefined" && account && nonceManager) {
		const chainId = await getChainId$1();
		nonce = await nonceManager.consume({
			address: account.address,
			chainId,
			client
		});
	}
	const attemptFill = (() => {
		if ((parameters.includes("blobVersionedHashes") || parameters.includes("sidecars")) && request.kzg && request.blobs) return false;
		if (parameters.length > 0 && "feePayer" in request && request.feePayer && !("feePayerSignature" in request && request.feePayerSignature)) return true;
		if (supportsFillTransaction.get(client.uid) === false) return false;
		if (!["fees", "gas"].some((parameter) => parameters.includes(parameter))) return false;
		if (parameters.includes("chainId") && typeof request.chainId !== "number") return true;
		if (parameters.includes("nonce") && typeof nonce !== "number") return true;
		if (parameters.includes("fees") && typeof request.gasPrice !== "bigint" && (typeof request.maxFeePerGas !== "bigint" || typeof request.maxPriorityFeePerGas !== "bigint")) return true;
		if (parameters.includes("gas") && typeof request.gas !== "bigint") return true;
		return false;
	})();
	let filledChainId;
	const fill = (request) => getAction(client, fillTransaction, "fillTransaction")({
		...request,
		nonce
	}).then((result) => {
		const { chainId, from, gas, gasPrice, nonce, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, type, ...rest } = result.transaction;
		const feeToken = "feeToken" in rest ? rest.feeToken : void 0;
		const hasFilledFeePayerSignature = "feePayerSignature" in rest && rest.feePayerSignature !== null && typeof rest.feePayerSignature !== "undefined";
		const shouldUseFilledFeeToken = typeof feeToken !== "undefined" && feeToken !== null && (!("feeToken" in request) || hasFilledFeePayerSignature);
		supportsFillTransaction.set(client.uid, true);
		filledChainId = chainId;
		const { feeToken: _feeToken, ...unsponsored } = request;
		return {
			...hasFilledFeePayerSignature ? unsponsored : request,
			...from ? { from } : {},
			...type && !request.type ? { type } : {},
			...typeof gas !== "undefined" ? { gas } : {},
			...typeof gasPrice !== "undefined" ? { gasPrice } : {},
			...typeof nonce !== "undefined" ? { nonce } : {},
			...typeof maxFeePerBlobGas !== "undefined" && request.type !== "legacy" && request.type !== "eip2930" ? { maxFeePerBlobGas } : {},
			...typeof maxFeePerGas !== "undefined" && request.type !== "legacy" && request.type !== "eip2930" ? { maxFeePerGas } : {},
			...typeof maxPriorityFeePerGas !== "undefined" && request.type !== "legacy" && request.type !== "eip2930" ? { maxPriorityFeePerGas } : {},
			..."nonceKey" in rest && typeof rest.nonceKey !== "undefined" ? { nonceKey: rest.nonceKey } : {},
			..."validBefore" in rest && rest.validBefore !== null && typeof rest.validBefore !== "undefined" ? { validBefore: rest.validBefore } : {},
			..."validAfter" in rest && rest.validAfter !== null && typeof rest.validAfter !== "undefined" ? { validAfter: rest.validAfter } : {},
			..."keyAuthorization" in rest && typeof rest.keyAuthorization !== "undefined" && rest.keyAuthorization !== null && !("keyAuthorization" in request) ? { keyAuthorization: rest.keyAuthorization } : {},
			..."feePayerSignature" in rest && typeof rest.feePayerSignature !== "undefined" && rest.feePayerSignature !== null ? { feePayerSignature: rest.feePayerSignature } : {},
			...shouldUseFilledFeeToken ? { feeToken } : {},
			...result.capabilities ? { _capabilities: result.capabilities } : {}
		};
	});
	const recover = (e, request) => {
		const error = e;
		if (error.name !== "TransactionExecutionError") return request;
		if (error.walk?.((error) => error instanceof FeePayerNonceMismatchError)) throw e;
		if (error.walk?.((e) => {
			return e.name === "ExecutionRevertedError";
		})) throw e;
		if (error.walk?.((e) => {
			const error = e;
			return error.name === "MethodNotFoundRpcError" || error.name === "MethodNotSupportedRpcError" || error.message?.includes("eth_fillTransaction is not available");
		})) supportsFillTransaction.set(client.uid, false);
		return request;
	};
	const fillResult = attemptFill ? await fill(request).catch(async (error) => {
		const retry = prepareTransactionRequest?.fn && prepareTransactionRequest.runAt?.includes("afterFillTransactionError") ? await prepareTransactionRequest.fn({
			...request,
			chain
		}, {
			client,
			error,
			phase: "afterFillTransactionError"
		}) : void 0;
		if (!retry) return recover(error, request);
		return fill(retry).catch((error) => recover(error, retry));
	}) : request;
	nonce ??= fillResult.nonce;
	request = {
		...fillResult,
		...account ? { from: account?.address } : {},
		...typeof nonce !== "undefined" ? { nonce } : {}
	};
	if (typeof filledChainId !== "undefined") {
		request.chainId ??= chain?.id ?? filledChainId;
		if (request.chainId !== filledChainId) throw new ChainMismatchError({
			chain: chain?.id === request.chainId ? chain : {
				id: request.chainId,
				name: "Unknown"
			},
			currentChainId: filledChainId
		});
	}
	const { blobs, gas, kzg, type } = request;
	if (prepareTransactionRequest?.fn && prepareTransactionRequest.runAt?.includes("beforeFillParameters")) request = await prepareTransactionRequest.fn({
		...request,
		chain
	}, {
		client,
		phase: "beforeFillParameters"
	}) ?? request;
	let block;
	function getBlock$1() {
		block ??= getAction(client, getBlock, "getBlock")({ blockTag: "latest" });
		return block;
	}
	const hasFeeHooks = Object.values(chain?.fees ?? {}).some((fee) => typeof fee === "function");
	const noncePromise = parameters.includes("nonce") && typeof nonce === "undefined" && account && !nonceManager ? getAction(client, getTransactionCount, "getTransactionCount")({
		address: account.address,
		blockTag: "pending"
	}) : void 0;
	noncePromise?.catch(() => {});
	if (noncePromise && hasFeeHooks) request.nonce = await noncePromise;
	try {
		if ((parameters.includes("blobVersionedHashes") || parameters.includes("sidecars")) && blobs && kzg) {
			const commitments = blobsToCommitments({
				blobs,
				kzg
			});
			if (parameters.includes("blobVersionedHashes")) {
				const versionedHashes = commitmentsToVersionedHashes({
					commitments,
					to: "hex"
				});
				request.blobVersionedHashes = versionedHashes;
			}
			if (parameters.includes("sidecars")) {
				const sidecars = toBlobSidecars({
					blobs,
					commitments,
					proofs: blobsToProofs({
						blobs,
						commitments,
						kzg
					}),
					to: "hex"
				});
				request.sidecars = sidecars;
			}
		}
		if (parameters.includes("chainId")) request.chainId = await getChainId$1();
		if ((parameters.includes("fees") || parameters.includes("type")) && typeof type === "undefined") try {
			request.type = getTransactionType(request);
		} catch {
			let isEip1559Network = eip1559NetworkCache.get(client.uid);
			if (typeof isEip1559Network === "undefined") {
				isEip1559Network = typeof (await getBlock$1())?.baseFeePerGas === "bigint";
				eip1559NetworkCache.set(client.uid, isEip1559Network);
			}
			request.type = isEip1559Network ? "eip1559" : "legacy";
		}
		if (parameters.includes("fees")) {
			if (request.type !== "legacy" && request.type !== "eip2930") {
				if (typeof request.maxFeePerGas === "undefined" || typeof request.maxPriorityFeePerGas === "undefined") {
					const [block, priorityFee] = await Promise.all([getBlock$1(), hasFeeHooks || typeof request.maxPriorityFeePerGas === "bigint" ? void 0 : internal_estimateMaxPriorityFeePerGas(client, {
						block: getBlock$1(),
						chain,
						request
					})]);
					const { maxFeePerGas, maxPriorityFeePerGas } = await internal_estimateFeesPerGas(client, {
						block,
						chain,
						request: typeof priorityFee === "bigint" ? {
							...request,
							maxPriorityFeePerGas: priorityFee
						} : request
					});
					if (typeof request.maxPriorityFeePerGas === "undefined" && typeof request.maxFeePerGas === "bigint" && request.maxFeePerGas < maxPriorityFeePerGas) throw new MaxFeePerGasTooLowError({ maxPriorityFeePerGas });
					request.maxPriorityFeePerGas = maxPriorityFeePerGas;
					request.maxFeePerGas = maxFeePerGas;
				}
			} else {
				if (typeof request.maxFeePerGas !== "undefined" || typeof request.maxPriorityFeePerGas !== "undefined") throw new Eip1559FeesNotSupportedError();
				if (typeof request.gasPrice === "undefined") {
					const { gasPrice: gasPrice_ } = await internal_estimateFeesPerGas(client, {
						block: await getBlock$1(),
						chain,
						request,
						type: "legacy"
					});
					request.gasPrice = gasPrice_;
				}
			}
		}
	} catch (error) {
		await noncePromise;
		throw error;
	}
	if (noncePromise) request.nonce = await noncePromise;
	if (parameters.includes("gas") && typeof gas === "undefined") request.gas = await getAction(client, estimateGas, "estimateGas")({
		...request,
		account,
		prepare: account?.type === "local" ? [] : ["blobVersionedHashes"]
	});
	if (prepareTransactionRequest?.fn && prepareTransactionRequest.runAt?.includes("afterFillParameters")) request = await prepareTransactionRequest.fn({
		...request,
		chain
	}, {
		client,
		phase: "afterFillParameters"
	}) ?? request;
	assertRequest(request);
	delete request.parameters;
	return request;
}
//#endregion
//#region node_modules/viem/_esm/actions/public/estimateGas.js
/**
* Estimates the gas necessary to complete a transaction without submitting it to the network.
*
* - Docs: https://viem.sh/docs/actions/public/estimateGas
* - JSON-RPC Methods: [`eth_estimateGas`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_estimategas)
*
* @param client - Client to use
* @param parameters - {@link EstimateGasParameters}
* @returns The gas estimate (in gas units). {@link EstimateGasReturnType}
*
* @example
* import { createPublicClient, http, parseEther } from 'viem'
* import { mainnet } from 'viem/chains'
* import { estimateGas } from 'viem/public'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const gasEstimate = await estimateGas(client, {
*   account: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
*   to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*   value: parseEther('1'),
* })
*/
async function estimateGas(client, args) {
	const { account: account_ = client.account, prepare = true } = args;
	const account = account_ ? parseAccount(account_) : void 0;
	const hasContext = args.stateOverride !== void 0 || typeof args.blockNumber === "bigint" || args.blockTag !== void 0;
	const parameters = (() => {
		if (Array.isArray(prepare)) return prepare;
		if (account?.type !== "local" || hasContext) return ["blobVersionedHashes"];
	})();
	try {
		const to = await (async () => {
			if (args.to) return args.to;
			if (args.authorizationList && args.authorizationList.length > 0) return await recoverAuthorizationAddress({ authorization: args.authorizationList[0] }).catch(() => {
				throw new BaseError("`to` is required. Could not infer from `authorizationList`");
			});
		})();
		const { accessList, authorizationList, blobs, blobVersionedHashes, blockNumber, blockTag, data, gas, gasPrice, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, nonce, value, stateOverride, ...rest } = prepare ? await prepareTransactionRequest(client, {
			...args,
			parameters,
			to
		}) : args;
		if (gas && args.gas !== gas && !hasContext) return gas;
		const block = (typeof blockNumber === "bigint" ? numberToHex(blockNumber) : void 0) || blockTag;
		const rpcStateOverride = serializeStateOverride(stateOverride);
		assertRequest(args);
		const chainFormat = client.chain?.formatters?.transactionRequest?.format;
		const request = (chainFormat || formatTransactionRequest)({
			...extract(rest, { format: chainFormat }),
			account,
			accessList,
			authorizationList,
			blobs,
			blobVersionedHashes,
			data,
			gasPrice,
			maxFeePerBlobGas,
			maxFeePerGas,
			maxPriorityFeePerGas,
			nonce,
			to,
			value
		}, "estimateGas");
		return BigInt(await client.request({
			method: "eth_estimateGas",
			params: rpcStateOverride ? [
				request,
				block ?? client.experimental_blockTag ?? "latest",
				rpcStateOverride
			] : block ? [request, block] : [request]
		}));
	} catch (err) {
		throw getEstimateGasError(err, {
			...args,
			account,
			chain: client.chain
		});
	}
}
//#endregion
//#region node_modules/viem/_esm/actions/public/estimateContractGas.js
/**
* Estimates the gas required to successfully execute a contract write function call.
*
* - Docs: https://viem.sh/docs/contract/estimateContractGas
*
* Internally, uses a [Public Client](https://viem.sh/docs/clients/public) to call the [`estimateGas` action](https://viem.sh/docs/actions/public/estimateGas) with [ABI-encoded `data`](https://viem.sh/docs/contract/encodeFunctionData).
*
* @param client - Client to use
* @param parameters - {@link EstimateContractGasParameters}
* @returns The gas estimate (in wei). {@link EstimateContractGasReturnType}
*
* @example
* import { createPublicClient, http, parseAbi } from 'viem'
* import { mainnet } from 'viem/chains'
* import { estimateContractGas } from 'viem/contract'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const gas = await estimateContractGas(client, {
*   address: '0xFBA3912Ca04dd458c843e2EE08967fC04f3579c2',
*   abi: parseAbi(['function mint() public']),
*   functionName: 'mint',
*   account: '0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266',
* })
*/
async function estimateContractGas(client, parameters) {
	const { abi, address, args, functionName, dataSuffix = typeof client.dataSuffix === "string" ? client.dataSuffix : client.dataSuffix?.value, ...request } = parameters;
	const data = encodeFunctionData({
		abi,
		args,
		functionName
	});
	try {
		return await getAction(client, estimateGas, "estimateGas")({
			data: `${data}${dataSuffix ? dataSuffix.replace("0x", "") : ""}`,
			to: address,
			...request
		});
	} catch (error) {
		throw getContractError(error, {
			abi,
			address,
			args,
			docsPath: "/docs/contract/estimateContractGas",
			functionName,
			sender: (request.account ? parseAccount(request.account) : void 0)?.address
		});
	}
}
//#endregion
//#region node_modules/viem/_esm/utils/address/isAddressEqual.js
function isAddressEqual(a, b) {
	if (!isAddress(a, { strict: false })) throw new InvalidAddressError({ address: a });
	if (!isAddress(b, { strict: false })) throw new InvalidAddressError({ address: b });
	return a.toLowerCase() === b.toLowerCase();
}
//#endregion
//#region node_modules/viem/_esm/utils/formatters/log.js
function formatLog(log, { args, eventName } = {}) {
	return {
		...log,
		blockHash: log.blockHash ? log.blockHash : null,
		blockNumber: log.blockNumber ? BigInt(log.blockNumber) : null,
		blockTimestamp: log.blockTimestamp ? BigInt(log.blockTimestamp) : log.blockTimestamp === null ? null : void 0,
		logIndex: log.logIndex ? Number(log.logIndex) : null,
		transactionHash: log.transactionHash ? log.transactionHash : null,
		transactionIndex: log.transactionIndex ? Number(log.transactionIndex) : null,
		...eventName ? {
			args,
			eventName
		} : {}
	};
}
//#endregion
//#region node_modules/viem/_esm/utils/abi/decodeEventLog.js
var docsPath$2 = "/docs/contract/decodeEventLog";
function decodeEventLog(parameters) {
	const { abi, data, eventName, strict: strict_, topics } = parameters;
	const strict = strict_ ?? true;
	const events = abi.filter((item) => item.type === "event" && "name" in item);
	const signature = topics[0];
	const bySelector = signature ? events.find((item) => !item.anonymous && signature === toEventSelector(formatAbiItem(item))) : void 0;
	const candidates = bySelector ? [bySelector] : anonymousCandidates(events, topics.length, eventName);
	if (candidates.length > 1) throw new AbiEventAmbiguityError(candidates.map((item) => item.name));
	const abiItem = candidates[0];
	if (!abiItem) {
		if (!signature) throw new AbiEventSignatureEmptyTopicsError({ docsPath: docsPath$2 });
		throw new AbiEventSignatureNotFoundError(signature, { docsPath: docsPath$2 });
	}
	return decodeMatchedEventLog({
		abiItem,
		argTopics: abiItem.anonymous ? topics : topics.slice(1),
		data,
		strict
	});
}
function anonymousCandidates(events, topicCount, eventName) {
	return (() => {
		if (eventName) return events.filter((item) => item.name === eventName);
		if (events.every((item) => item.anonymous)) return events;
		return [];
	})().filter((item) => item.anonymous && indexedCount(item) === topicCount);
}
function indexedCount(item) {
	return item.inputs?.filter((input) => input.indexed).length ?? 0;
}
function decodeMatchedEventLog({ abiItem, argTopics, data, strict }) {
	const { name, inputs } = abiItem;
	const isUnnamed = inputs?.some((x) => !("name" in x && x.name));
	const args = isUnnamed ? [] : {};
	const indexedInputs = inputs.map((x, i) => [x, i]).filter(([x]) => "indexed" in x && x.indexed);
	const missingIndexedInputs = [];
	for (let i = 0; i < indexedInputs.length; i++) {
		const [param, argIndex] = indexedInputs[i];
		const topic = argTopics[i];
		if (!topic) {
			if (strict) throw new DecodeLogTopicsMismatch({
				abiItem,
				param
			});
			missingIndexedInputs.push([param, argIndex]);
			continue;
		}
		args[isUnnamed ? argIndex : param.name || argIndex] = decodeTopic({
			param,
			value: topic
		});
	}
	const nonIndexedInputs = inputs.filter((x) => !("indexed" in x && x.indexed));
	const inputsToDecode = strict ? nonIndexedInputs : [...missingIndexedInputs.map(([param]) => param), ...nonIndexedInputs];
	if (inputsToDecode.length > 0) {
		if (data && data !== "0x") try {
			const decodedData = decodeAbiParameters(inputsToDecode, data);
			if (decodedData) {
				let dataIndex = 0;
				if (!strict) for (const [param, argIndex] of missingIndexedInputs) args[isUnnamed ? argIndex : param.name || argIndex] = decodedData[dataIndex++];
				if (isUnnamed) {
					for (let i = 0; i < inputs.length; i++) if (args[i] === void 0 && dataIndex < decodedData.length) args[i] = decodedData[dataIndex++];
				} else for (let i = 0; i < nonIndexedInputs.length; i++) args[nonIndexedInputs[i].name] = decodedData[dataIndex++];
			}
		} catch (err) {
			if (strict) {
				if (err instanceof AbiDecodingDataSizeTooSmallError || err instanceof PositionOutOfBoundsError) throw new DecodeLogDataMismatch({
					abiItem,
					data,
					params: inputsToDecode,
					size: size$1(data)
				});
				throw err;
			}
		}
		else if (strict) throw new DecodeLogDataMismatch({
			abiItem,
			data: "0x",
			params: inputsToDecode,
			size: 0
		});
	}
	return {
		eventName: name,
		args: Object.values(args).length > 0 ? args : void 0
	};
}
function decodeTopic({ param, value }) {
	if (param.type === "string" || param.type === "bytes" || param.type === "tuple" || param.type.match(/^(.*)\[(\d+)?\]$/)) return value;
	return (decodeAbiParameters([param], value) || [])[0];
}
/**
* Thrown by {@link decodeEventLog} when an anonymous event log fits more than
* one requested anonymous event with the same number of indexed inputs.
*/
var AbiEventAmbiguityError = class extends BaseError {
	constructor(eventNames) {
		const distinct = new Set(eventNames).size === eventNames.length;
		super("Ambiguous anonymous event log.", {
			docsPath: docsPath$2,
			metaMessages: [
				`Matched ${eventNames.map((name) => `\`${name}\``).join(", ")}.`,
				"These events take the same number of indexed topics.",
				distinct ? "Pass `eventName` to choose one." : "Pass an `abi` that holds only the event to decode."
			],
			name: "AbiEventAmbiguityError"
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/abi/parseEventLogs.js
/**
* Extracts & decodes logs matching the provided signature(s) (`abi` + optional `eventName`)
* from a set of opaque logs.
*
* @param parameters - {@link ParseEventLogsParameters}
* @returns The logs. {@link ParseEventLogsReturnType}
*
* @example
* import { createClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { parseEventLogs } from 'viem/op-stack'
*
* const client = createClient({
*   chain: mainnet,
*   transport: http(),
* })
*
* const receipt = await getTransactionReceipt(client, {
*   hash: '0xec23b2ba4bc59ba61554507c1b1bc91649e6586eb2dd00c728e8ed0db8bb37ea',
* })
*
* const logs = parseEventLogs({ logs: receipt.logs })
* // [{ args: { ... }, eventName: 'TransactionDeposited', ... }, ...]
*/
function parseEventLogs(parameters) {
	const { abi, args, logs, strict = true } = parameters;
	const eventName = (() => {
		if (!parameters.eventName) return void 0;
		if (Array.isArray(parameters.eventName)) return parameters.eventName;
		return [parameters.eventName];
	})();
	const abiTopics = abi.filter((abiItem) => abiItem.type === "event").map((abiItem) => ({
		abi: abiItem,
		selector: toEventSelector(abiItem)
	}));
	const anonymousTopics = (() => {
		if (eventName) return abiTopics.filter((item) => item.abi.anonymous && eventName.includes(item.abi.name));
		if (abiTopics.every((item) => item.abi.anonymous)) return abiTopics;
		return [];
	})();
	return logs.map((log) => {
		const formattedLog = typeof log.blockNumber === "string" ? formatLog(log) : log;
		const bySelector = abiTopics.filter((item) => !item.abi.anonymous && formattedLog.topics[0] === item.selector);
		const abiItems = (() => {
			if (bySelector.length > 0) {
				if (!eventName) return bySelector;
				return bySelector.filter((item) => eventName.includes(item.abi.name));
			}
			const anonymous = anonymousTopics.filter((item) => (item.abi.inputs?.filter((input) => input.indexed).length ?? 0) === formattedLog.topics.length);
			if (anonymous.length === 1) return anonymous;
			return [];
		})();
		if (abiItems.length === 0) return null;
		let event;
		let abiItem;
		for (const item of abiItems) try {
			event = decodeEventLog({
				...formattedLog,
				abi: [item.abi],
				strict: true
			});
			abiItem = item;
			break;
		} catch {}
		if (!event && !strict) {
			const fallback = abiItems[0];
			if (!fallback || fallback.abi.anonymous) return null;
			abiItem = fallback;
			try {
				event = decodeEventLog({
					data: formattedLog.data,
					topics: formattedLog.topics,
					abi: [abiItem.abi],
					strict: false
				});
			} catch {
				const isUnnamed = abiItem.abi.inputs?.some((x) => !("name" in x && x.name));
				event = {
					eventName: abiItem.abi.name,
					args: isUnnamed ? [] : {}
				};
			}
		}
		if (!event || !abiItem) return null;
		if (eventName && !eventName.includes(event.eventName)) return null;
		if (!includesArgs({
			anonymous: abiItem.abi.anonymous,
			args: event.args,
			inputs: abiItem.abi.inputs,
			matchArgs: args,
			topics: formattedLog.topics
		})) return null;
		return {
			...event,
			...formattedLog
		};
	}).filter(Boolean);
}
function includesArgs(parameters) {
	const { anonymous, args, inputs, matchArgs, topics } = parameters;
	if (!matchArgs) return true;
	if (!args) return false;
	const topicInputs = inputs.filter((input) => input.indexed).slice(0, anonymous ? topics.length : topics.length - 1);
	function isEqual(input, value, arg) {
		try {
			if (input.type === "address") return isAddressEqual(value, arg);
			if (topicInputs.includes(input) && (input.type === "string" || input.type === "bytes")) return keccak256(input.type === "string" ? stringToBytes(value) : toBytes(value)) === arg;
			if (typeof value === "string" && typeof arg === "string" && bytesRegex.test(input.type)) return value.toLowerCase() === arg.toLowerCase();
			if (integerRegex.test(input.type) && (typeof value === "number" || typeof value === "bigint") && (typeof arg === "number" || typeof arg === "bigint")) return BigInt(value) === BigInt(arg);
			return value === arg;
		} catch {
			return false;
		}
	}
	if (Array.isArray(args) && Array.isArray(matchArgs)) return matchArgs.every((value, index) => {
		if (value === null || value === void 0) return true;
		const input = inputs[index];
		if (!input) return false;
		return (Array.isArray(value) ? value : [value]).some((value) => isEqual(input, value, args[index]));
	});
	if (typeof args === "object" && !Array.isArray(args) && typeof matchArgs === "object" && !Array.isArray(matchArgs)) return Object.entries(matchArgs).every(([key, value]) => {
		if (value === null || value === void 0) return true;
		const input = inputs.find((input) => input.name === key);
		if (!input) return false;
		return (Array.isArray(value) ? value : [value]).some((value) => isEqual(input, value, args[key]));
	});
	return false;
}
//#endregion
//#region node_modules/viem/_esm/utils/abi/decodeFunctionResult.js
var docsPath$1 = "/docs/contract/decodeFunctionResult";
function decodeFunctionResult(parameters) {
	const { abi, args, functionName, data } = parameters;
	let abiItem = abi[0];
	if (functionName) {
		const item = getAbiItem({
			abi,
			args,
			name: functionName
		});
		if (!item) throw new AbiFunctionNotFoundError(functionName, { docsPath: docsPath$1 });
		abiItem = item;
	}
	if (abiItem.type !== "function") throw new AbiFunctionNotFoundError(void 0, { docsPath: docsPath$1 });
	if (!abiItem.outputs) throw new AbiFunctionOutputsNotFoundError(abiItem.name, { docsPath: docsPath$1 });
	const values = decodeAbiParameters(abiItem.outputs, data);
	if (values && values.length > 1) return values;
	if (values && values.length === 1) return values[0];
}
//#endregion
//#region node_modules/ox/_esm/core/Withdrawal.js
/**
* Converts a {@link ox#Withdrawal.Withdrawal} to an {@link ox#Withdrawal.Rpc}.
*
* @example
* ```ts twoslash
* import { Withdrawal } from 'ox'
*
* const withdrawal = Withdrawal.toRpc({
*   address: '0x00000000219ab540356cBB839Cbe05303d7705Fa',
*   amount: 6423331n,
*   index: 0,
*   validatorIndex: 1,
* })
* // @log: {
* // @log:   address: '0x00000000219ab540356cBB839Cbe05303d7705Fa',
* // @log:   amount: '0x620323',
* // @log:   index: '0x0',
* // @log:   validatorIndex: '0x1',
* // @log: }
* ```
*
* @param withdrawal - The Withdrawal to convert.
* @returns An RPC Withdrawal.
*/
function toRpc$1(withdrawal) {
	return {
		address: withdrawal.address,
		amount: fromNumber$1(withdrawal.amount),
		index: fromNumber$1(withdrawal.index),
		validatorIndex: fromNumber$1(withdrawal.validatorIndex)
	};
}
//#endregion
//#region node_modules/ox/_esm/core/BlockOverrides.js
/**
* Converts an {@link ox#BlockOverrides.BlockOverrides} to an {@link ox#BlockOverrides.Rpc}.
*
* @example
* ```ts twoslash
* import { BlockOverrides } from 'ox'
*
* const blockOverrides = BlockOverrides.toRpc({
*   baseFeePerGas: 1n,
*   blobBaseFee: 2n,
*   feeRecipient: '0x0000000000000000000000000000000000000000',
*   gasLimit: 4n,
*   number: 5n,
*   prevRandao: 6n,
*   time: 78187493520n,
*   withdrawals: [
*     {
*       address: '0x0000000000000000000000000000000000000000',
*       amount: 1n,
*       index: 0,
*       validatorIndex: 1,
*     },
*   ],
* })
* ```
*
* @param blockOverrides - The block overrides to convert.
* @returns An instantiated {@link ox#BlockOverrides.Rpc}.
*/
function toRpc(blockOverrides) {
	return {
		...typeof blockOverrides.baseFeePerGas === "bigint" && { baseFeePerGas: fromNumber$1(blockOverrides.baseFeePerGas) },
		...typeof blockOverrides.blobBaseFee === "bigint" && { blobBaseFee: fromNumber$1(blockOverrides.blobBaseFee) },
		...typeof blockOverrides.feeRecipient === "string" && { feeRecipient: blockOverrides.feeRecipient },
		...typeof blockOverrides.gasLimit === "bigint" && { gasLimit: fromNumber$1(blockOverrides.gasLimit) },
		...typeof blockOverrides.number === "bigint" && { number: fromNumber$1(blockOverrides.number) },
		...typeof blockOverrides.prevRandao === "bigint" && { prevRandao: fromNumber$1(blockOverrides.prevRandao) },
		...typeof blockOverrides.time === "bigint" && { time: fromNumber$1(blockOverrides.time) },
		...blockOverrides.withdrawals && { withdrawals: blockOverrides.withdrawals.map(toRpc$1) }
	};
}
//#endregion
//#region node_modules/viem/_esm/constants/abis.js
var multicall3Abi = [
	{
		inputs: [{
			components: [
				{
					name: "target",
					type: "address"
				},
				{
					name: "allowFailure",
					type: "bool"
				},
				{
					name: "callData",
					type: "bytes"
				}
			],
			name: "calls",
			type: "tuple[]"
		}],
		name: "aggregate3",
		outputs: [{
			components: [{
				name: "success",
				type: "bool"
			}, {
				name: "returnData",
				type: "bytes"
			}],
			name: "returnData",
			type: "tuple[]"
		}],
		stateMutability: "view",
		type: "function"
	},
	{
		inputs: [{
			name: "addr",
			type: "address"
		}],
		name: "getEthBalance",
		outputs: [{
			name: "balance",
			type: "uint256"
		}],
		stateMutability: "view",
		type: "function"
	},
	{
		inputs: [],
		name: "getCurrentBlockTimestamp",
		outputs: [{
			internalType: "uint256",
			name: "timestamp",
			type: "uint256"
		}],
		stateMutability: "view",
		type: "function"
	}
];
var batchGatewayAbi = [{
	name: "query",
	type: "function",
	stateMutability: "view",
	inputs: [{
		type: "tuple[]",
		name: "queries",
		components: [
			{
				type: "address",
				name: "sender"
			},
			{
				type: "string[]",
				name: "urls"
			},
			{
				type: "bytes",
				name: "data"
			}
		]
	}],
	outputs: [{
		type: "bool[]",
		name: "failures"
	}, {
		type: "bytes[]",
		name: "responses"
	}]
}, {
	name: "HttpError",
	type: "error",
	inputs: [{
		type: "uint16",
		name: "status"
	}, {
		type: "string",
		name: "message"
	}]
}];
var universalResolverErrors = [
	{
		inputs: [{
			name: "dns",
			type: "bytes"
		}],
		name: "DNSDecodingFailed",
		type: "error"
	},
	{
		inputs: [{
			name: "ens",
			type: "string"
		}],
		name: "DNSEncodingFailed",
		type: "error"
	},
	{
		inputs: [],
		name: "EmptyAddress",
		type: "error"
	},
	{
		inputs: [{
			name: "status",
			type: "uint16"
		}, {
			name: "message",
			type: "string"
		}],
		name: "HttpError",
		type: "error"
	},
	{
		inputs: [],
		name: "InvalidBatchGatewayResponse",
		type: "error"
	},
	{
		inputs: [{
			name: "errorData",
			type: "bytes"
		}],
		name: "ResolverError",
		type: "error"
	},
	{
		inputs: [{
			name: "name",
			type: "bytes"
		}, {
			name: "resolver",
			type: "address"
		}],
		name: "ResolverNotContract",
		type: "error"
	},
	{
		inputs: [{
			name: "name",
			type: "bytes"
		}],
		name: "ResolverNotFound",
		type: "error"
	},
	{
		inputs: [{
			name: "primary",
			type: "string"
		}, {
			name: "primaryAddress",
			type: "bytes"
		}],
		name: "ReverseAddressMismatch",
		type: "error"
	},
	{
		inputs: [{
			internalType: "bytes4",
			name: "selector",
			type: "bytes4"
		}],
		name: "UnsupportedResolverProfile",
		type: "error"
	}
];
[...universalResolverErrors];
[...universalResolverErrors];
/** [ERC-20 Token Standard](https://ethereum.org/en/developers/docs/standards/tokens/erc-20) */
var erc20Abi = [
	{
		type: "event",
		name: "Approval",
		inputs: [
			{
				indexed: true,
				name: "owner",
				type: "address"
			},
			{
				indexed: true,
				name: "spender",
				type: "address"
			},
			{
				indexed: false,
				name: "value",
				type: "uint256"
			}
		]
	},
	{
		type: "event",
		name: "Transfer",
		inputs: [
			{
				indexed: true,
				name: "from",
				type: "address"
			},
			{
				indexed: true,
				name: "to",
				type: "address"
			},
			{
				indexed: false,
				name: "value",
				type: "uint256"
			}
		]
	},
	{
		type: "function",
		name: "allowance",
		stateMutability: "view",
		inputs: [{
			name: "owner",
			type: "address"
		}, {
			name: "spender",
			type: "address"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		type: "function",
		name: "approve",
		stateMutability: "nonpayable",
		inputs: [{
			name: "spender",
			type: "address"
		}, {
			name: "amount",
			type: "uint256"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		type: "function",
		name: "balanceOf",
		stateMutability: "view",
		inputs: [{
			name: "account",
			type: "address"
		}],
		outputs: [{ type: "uint256" }]
	},
	{
		type: "function",
		name: "decimals",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint8" }]
	},
	{
		type: "function",
		name: "name",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		type: "function",
		name: "symbol",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "string" }]
	},
	{
		type: "function",
		name: "totalSupply",
		stateMutability: "view",
		inputs: [],
		outputs: [{ type: "uint256" }]
	},
	{
		type: "function",
		name: "transfer",
		stateMutability: "nonpayable",
		inputs: [{
			name: "recipient",
			type: "address"
		}, {
			name: "amount",
			type: "uint256"
		}],
		outputs: [{ type: "bool" }]
	},
	{
		type: "function",
		name: "transferFrom",
		stateMutability: "nonpayable",
		inputs: [
			{
				name: "sender",
				type: "address"
			},
			{
				name: "recipient",
				type: "address"
			},
			{
				name: "amount",
				type: "uint256"
			}
		],
		outputs: [{ type: "bool" }]
	}
];
//#endregion
//#region node_modules/viem/_esm/constants/contracts.js
var deploylessCallViaBytecodeBytecode = "0x608060405234801561001057600080fd5b5060405161018e38038061018e83398101604081905261002f91610124565b6000808351602085016000f59050803b61004857600080fd5b6000808351602085016000855af16040513d6000823e81610067573d81fd5b3d81f35b634e487b7160e01b600052604160045260246000fd5b600082601f83011261009257600080fd5b81516001600160401b038111156100ab576100ab61006b565b604051601f8201601f19908116603f011681016001600160401b03811182821017156100d9576100d961006b565b6040528181528382016020018510156100f157600080fd5b60005b82811015610110576020818601810151838301820152016100f4565b506000918101602001919091529392505050565b6000806040838503121561013757600080fd5b82516001600160401b0381111561014d57600080fd5b61015985828601610081565b602085015190935090506001600160401b0381111561017757600080fd5b61018385828601610081565b915050925092905056fe";
var deploylessCallViaFactoryBytecode = "0x608060405234801561001057600080fd5b506040516102c03803806102c083398101604081905261002f916101e6565b836001600160a01b03163b6000036100e457600080836001600160a01b03168360405161005c9190610270565b6000604051808303816000865af19150503d8060008114610099576040519150601f19603f3d011682016040523d82523d6000602084013e61009e565b606091505b50915091508115806100b857506001600160a01b0386163b155b156100e1578060405163101bb98d60e01b81526004016100d8919061028c565b60405180910390fd5b50505b6000808451602086016000885af16040513d6000823e81610103573d81fd5b3d81f35b80516001600160a01b038116811461011e57600080fd5b919050565b634e487b7160e01b600052604160045260246000fd5b60005b8381101561015457818101518382015260200161013c565b50506000910152565b600082601f83011261016e57600080fd5b81516001600160401b0381111561018757610187610123565b604051601f8201601f19908116603f011681016001600160401b03811182821017156101b5576101b5610123565b6040528181528382016020018510156101cd57600080fd5b6101de826020830160208701610139565b949350505050565b600080600080608085870312156101fc57600080fd5b61020585610107565b60208601519094506001600160401b0381111561022157600080fd5b61022d8782880161015d565b93505061023c60408601610107565b60608601519092506001600160401b0381111561025857600080fd5b6102648782880161015d565b91505092959194509250565b60008251610282818460208701610139565b9190910192915050565b60208152600082518060208401526102ab816040850160208701610139565b601f01601f1916919091016040019291505056fe";
var multicall3Bytecode = "0x608060405234801561001057600080fd5b506115b9806100206000396000f3fe6080604052600436106100f35760003560e01c80634d2301cc1161008a578063a8b0574e11610059578063a8b0574e14610325578063bce38bd714610350578063c3077fa914610380578063ee82ac5e146103b2576100f3565b80634d2301cc1461026257806372425d9d1461029f57806382ad56cb146102ca57806386d516e8146102fa576100f3565b80633408e470116100c65780633408e470146101af578063399542e9146101da5780633e64a6961461020c57806342cbb15c14610237576100f3565b80630f28c97d146100f8578063174dea7114610123578063252dba421461015357806327e86d6e14610184575b600080fd5b34801561010457600080fd5b5061010d6103ef565b60405161011a9190610c0a565b60405180910390f35b61013d60048036038101906101389190610c94565b6103f7565b60405161014a9190610e94565b60405180910390f35b61016d60048036038101906101689190610f0c565b610615565b60405161017b92919061101b565b60405180910390f35b34801561019057600080fd5b506101996107ab565b6040516101a69190611064565b60405180910390f35b3480156101bb57600080fd5b506101c46107b7565b6040516101d19190610c0a565b60405180910390f35b6101f460048036038101906101ef91906110ab565b6107bf565b6040516102039392919061110b565b60405180910390f35b34801561021857600080fd5b506102216107e1565b60405161022e9190610c0a565b60405180910390f35b34801561024357600080fd5b5061024c6107e9565b6040516102599190610c0a565b60405180910390f35b34801561026e57600080fd5b50610289600480360381019061028491906111a7565b6107f1565b6040516102969190610c0a565b60405180910390f35b3480156102ab57600080fd5b506102b4610812565b6040516102c19190610c0a565b60405180910390f35b6102e460048036038101906102df919061122a565b61081a565b6040516102f19190610e94565b60405180910390f35b34801561030657600080fd5b5061030f6109e4565b60405161031c9190610c0a565b60405180910390f35b34801561033157600080fd5b5061033a6109ec565b6040516103479190611286565b60405180910390f35b61036a600480360381019061036591906110ab565b6109f4565b6040516103779190610e94565b60405180910390f35b61039a60048036038101906103959190610f0c565b610ba6565b6040516103a99392919061110b565b60405180910390f35b3480156103be57600080fd5b506103d960048036038101906103d491906112cd565b610bca565b6040516103e69190611064565b60405180910390f35b600042905090565b60606000808484905090508067ffffffffffffffff81111561041c5761041b6112fa565b5b60405190808252806020026020018201604052801561045557816020015b610442610bd5565b81526020019060019003908161043a5790505b5092503660005b828110156105c957600085828151811061047957610478611329565b5b6020026020010151905087878381811061049657610495611329565b5b90506020028101906104a89190611367565b925060008360400135905080860195508360000160208101906104cb91906111a7565b73ffffffffffffffffffffffffffffffffffffffff16818580606001906104f2919061138f565b604051610500929190611431565b60006040518083038185875af1925050503d806000811461053d576040519150601f19603f3d011682016040523d82523d6000602084013e610542565b606091505b5083600001846020018290528215151515815250505081516020850135176105bc577f08c379a000000000000000000000000000000000000000000000000000000000600052602060045260176024527f4d756c746963616c6c333a2063616c6c206661696c656400000000000000000060445260846000fd5b826001019250505061045c565b5082341461060c576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610603906114a7565b60405180910390fd5b50505092915050565b6000606043915060008484905090508067ffffffffffffffff81111561063e5761063d6112fa565b5b60405190808252806020026020018201604052801561067157816020015b606081526020019060019003908161065c5790505b5091503660005b828110156107a157600087878381811061069557610694611329565b5b90506020028101906106a791906114c7565b92508260000160208101906106bc91906111a7565b73ffffffffffffffffffffffffffffffffffffffff168380602001906106e2919061138f565b6040516106f0929190611431565b6000604051808303816000865af19150503d806000811461072d576040519150601f19603f3d011682016040523d82523d6000602084013e610732565b606091505b5086848151811061074657610745611329565b5b60200260200101819052819250505080610795576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161078c9061153b565b60405180910390fd5b81600101915050610678565b5050509250929050565b60006001430340905090565b600046905090565b6000806060439250434091506107d68686866109f4565b905093509350939050565b600048905090565b600043905090565b60008173ffffffffffffffffffffffffffffffffffffffff16319050919050565b600044905090565b606060008383905090508067ffffffffffffffff81111561083e5761083d6112fa565b5b60405190808252806020026020018201604052801561087757816020015b610864610bd5565b81526020019060019003908161085c5790505b5091503660005b828110156109db57600084828151811061089b5761089a611329565b5b602002602001015190508686838181106108b8576108b7611329565b5b90506020028101906108ca919061155b565b92508260000160208101906108df91906111a7565b73ffffffffffffffffffffffffffffffffffffffff16838060400190610905919061138f565b604051610913929190611431565b6000604051808303816000865af19150503d8060008114610950576040519150601f19603f3d011682016040523d82523d6000602084013e610955565b606091505b5082600001836020018290528215151515815250505080516020840135176109cf577f08c379a000000000000000000000000000000000000000000000000000000000600052602060045260176024527f4d756c746963616c6c333a2063616c6c206661696c656400000000000000000060445260646000fd5b8160010191505061087e565b50505092915050565b600045905090565b600041905090565b606060008383905090508067ffffffffffffffff811115610a1857610a176112fa565b5b604051908082528060200260200182016040528015610a5157816020015b610a3e610bd5565b815260200190600190039081610a365790505b5091503660005b82811015610b9c576000848281518110610a7557610a74611329565b5b60200260200101519050868683818110610a9257610a91611329565b5b9050602002810190610aa491906114c7565b9250826000016020810190610ab991906111a7565b73ffffffffffffffffffffffffffffffffffffffff16838060200190610adf919061138f565b604051610aed929190611431565b6000604051808303816000865af19150503d8060008114610b2a576040519150601f19603f3d011682016040523d82523d6000602084013e610b2f565b606091505b508260000183602001829052821515151581525050508715610b90578060000151610b8f576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610b869061153b565b60405180910390fd5b5b81600101915050610a58565b5050509392505050565b6000806060610bb7600186866107bf565b8093508194508295505050509250925092565b600081409050919050565b6040518060400160405280600015158152602001606081525090565b6000819050919050565b610c0481610bf1565b82525050565b6000602082019050610c1f6000830184610bfb565b92915050565b600080fd5b600080fd5b600080fd5b600080fd5b600080fd5b60008083601f840112610c5457610c53610c2f565b5b8235905067ffffffffffffffff811115610c7157610c70610c34565b5b602083019150836020820283011115610c8d57610c8c610c39565b5b9250929050565b60008060208385031215610cab57610caa610c25565b5b600083013567ffffffffffffffff811115610cc957610cc8610c2a565b5b610cd585828601610c3e565b92509250509250929050565b600081519050919050565b600082825260208201905092915050565b6000819050602082019050919050565b60008115159050919050565b610d2281610d0d565b82525050565b600081519050919050565b600082825260208201905092915050565b60005b83811015610d62578082015181840152602081019050610d47565b83811115610d71576000848401525b50505050565b6000601f19601f8301169050919050565b6000610d9382610d28565b610d9d8185610d33565b9350610dad818560208601610d44565b610db681610d77565b840191505092915050565b6000604083016000830151610dd96000860182610d19565b5060208301518482036020860152610df18282610d88565b9150508091505092915050565b6000610e0a8383610dc1565b905092915050565b6000602082019050919050565b6000610e2a82610ce1565b610e348185610cec565b935083602082028501610e4685610cfd565b8060005b85811015610e825784840389528151610e638582610dfe565b9450610e6e83610e12565b925060208a01995050600181019050610e4a565b50829750879550505050505092915050565b60006020820190508181036000830152610eae8184610e1f565b905092915050565b60008083601f840112610ecc57610ecb610c2f565b5b8235905067ffffffffffffffff811115610ee957610ee8610c34565b5b602083019150836020820283011115610f0557610f04610c39565b5b9250929050565b60008060208385031215610f2357610f22610c25565b5b600083013567ffffffffffffffff811115610f4157610f40610c2a565b5b610f4d85828601610eb6565b92509250509250929050565b600081519050919050565b600082825260208201905092915050565b6000819050602082019050919050565b6000610f918383610d88565b905092915050565b6000602082019050919050565b6000610fb182610f59565b610fbb8185610f64565b935083602082028501610fcd85610f75565b8060005b858110156110095784840389528151610fea8582610f85565b9450610ff583610f99565b925060208a01995050600181019050610fd1565b50829750879550505050505092915050565b60006040820190506110306000830185610bfb565b81810360208301526110428184610fa6565b90509392505050565b6000819050919050565b61105e8161104b565b82525050565b60006020820190506110796000830184611055565b92915050565b61108881610d0d565b811461109357600080fd5b50565b6000813590506110a58161107f565b92915050565b6000806000604084860312156110c4576110c3610c25565b5b60006110d286828701611096565b935050602084013567ffffffffffffffff8111156110f3576110f2610c2a565b5b6110ff86828701610eb6565b92509250509250925092565b60006060820190506111206000830186610bfb565b61112d6020830185611055565b818103604083015261113f8184610e1f565b9050949350505050565b600073ffffffffffffffffffffffffffffffffffffffff82169050919050565b600061117482611149565b9050919050565b61118481611169565b811461118f57600080fd5b50565b6000813590506111a18161117b565b92915050565b6000602082840312156111bd576111bc610c25565b5b60006111cb84828501611192565b91505092915050565b60008083601f8401126111ea576111e9610c2f565b5b8235905067ffffffffffffffff81111561120757611206610c34565b5b60208301915083602082028301111561122357611222610c39565b5b9250929050565b6000806020838503121561124157611240610c25565b5b600083013567ffffffffffffffff81111561125f5761125e610c2a565b5b61126b858286016111d4565b92509250509250929050565b61128081611169565b82525050565b600060208201905061129b6000830184611277565b92915050565b6112aa81610bf1565b81146112b557600080fd5b50565b6000813590506112c7816112a1565b92915050565b6000602082840312156112e3576112e2610c25565b5b60006112f1848285016112b8565b91505092915050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052604160045260246000fd5b7f4e487b7100000000000000000000000000000000000000000000000000000000600052603260045260246000fd5b600080fd5b600080fd5b600080fd5b60008235600160800383360303811261138357611382611358565b5b80830191505092915050565b600080833560016020038436030381126113ac576113ab611358565b5b80840192508235915067ffffffffffffffff8211156113ce576113cd61135d565b5b6020830192506001820236038313156113ea576113e9611362565b5b509250929050565b600081905092915050565b82818337600083830152505050565b600061141883856113f2565b93506114258385846113fd565b82840190509392505050565b600061143e82848661140c565b91508190509392505050565b600082825260208201905092915050565b7f4d756c746963616c6c333a2076616c7565206d69736d61746368000000000000600082015250565b6000611491601a8361144a565b915061149c8261145b565b602082019050919050565b600060208201905081810360008301526114c081611484565b9050919050565b6000823560016040038336030381126114e3576114e2611358565b5b80830191505092915050565b7f4d756c746963616c6c333a2063616c6c206661696c6564000000000000000000600082015250565b600061152560178361144a565b9150611530826114ef565b602082019050919050565b6000602082019050818103600083015261155481611518565b9050919050565b60008235600160600383360303811261157757611576611358565b5b8083019150509291505056fea264697066735822122020c1bc9aacf8e4a6507193432a895a8e77094f45a1395583f07b24e860ef06cd64736f6c634300080c0033";
//#endregion
//#region node_modules/viem/_esm/utils/abi/encodeDeployData.js
var docsPath = "/docs/contract/encodeDeployData";
function encodeDeployData(parameters) {
	const { abi, args, bytecode } = parameters;
	if (!args || args.length === 0) return bytecode;
	const description = abi.find((x) => "type" in x && x.type === "constructor");
	if (!description) throw new AbiConstructorNotFoundError({ docsPath });
	if (!("inputs" in description)) throw new AbiConstructorParamsNotFoundError({ docsPath });
	if (!description.inputs || description.inputs.length === 0) throw new AbiConstructorParamsNotFoundError({ docsPath });
	return concatHex([bytecode, encodeAbiParameters(description.inputs, args)]);
}
//#endregion
//#region node_modules/viem/_esm/utils/chain/getChainContractAddress.js
function getChainContractAddress({ blockNumber, chain, contract: name }) {
	const contract = chain?.contracts?.[name];
	if (!contract) throw new ChainDoesNotSupportContract({
		chain,
		contract: { name }
	});
	if (blockNumber !== void 0 && contract.blockCreated !== void 0 && contract.blockCreated > blockNumber) throw new ChainDoesNotSupportContract({
		blockNumber,
		chain,
		contract: {
			name,
			blockCreated: contract.blockCreated
		}
	});
	return contract.address;
}
//#endregion
//#region node_modules/viem/_esm/utils/errors/getCallError.js
function getCallError(err, { docsPath, ...args }) {
	return new CallExecutionError((() => {
		const cause = getNodeError(err, args);
		if (cause instanceof UnknownNodeError) return err;
		return cause;
	})(), {
		docsPath,
		...args
	});
}
//#endregion
//#region node_modules/viem/_esm/utils/promise/withResolvers.js
/** @internal */
function withResolvers() {
	let resolve = () => void 0;
	let reject = () => void 0;
	return {
		promise: new Promise((resolve_, reject_) => {
			resolve = resolve_;
			reject = reject_;
		}),
		resolve,
		reject
	};
}
//#endregion
//#region node_modules/viem/_esm/utils/promise/createBatchScheduler.js
var schedulerCache = /*#__PURE__*/ new Map();
var timerCache = /*#__PURE__*/ new Map();
/** @internal */
function createBatchScheduler({ fn, id, shouldSplitBatch, wait = 0, sort }) {
	const exec = async () => {
		const scheduler = getScheduler();
		flush();
		const args = scheduler.map(({ args }) => args);
		if (args.length === 0) return;
		new Promise((resolve) => resolve(fn(args))).then((data) => {
			if (sort && Array.isArray(data)) data.sort(sort);
			for (let i = 0; i < scheduler.length; i++) {
				const { resolve } = scheduler[i];
				resolve?.([data[i], data]);
			}
		}).catch((err) => {
			for (let i = 0; i < scheduler.length; i++) {
				const { reject } = scheduler[i];
				reject?.(err);
			}
		});
	};
	const flush = () => {
		clearTimeout(timerCache.get(id));
		timerCache.delete(id);
		schedulerCache.delete(id);
	};
	const getBatchedArgs = () => getScheduler().map(({ args }) => args);
	const getScheduler = () => schedulerCache.get(id) || [];
	const setScheduler = (item) => schedulerCache.set(id, [...getScheduler(), item]);
	return {
		flush,
		async schedule(args) {
			const { promise, resolve, reject } = withResolvers();
			if (shouldSplitBatch?.([...getBatchedArgs(), args])) exec();
			if (getScheduler().length > 0) {
				setScheduler({
					args,
					resolve,
					reject
				});
				return promise;
			}
			setScheduler({
				args,
				resolve,
				reject
			});
			timerCache.set(id, setTimeout(exec, wait));
			return promise;
		}
	};
}
//#endregion
//#region node_modules/viem/_esm/actions/public/call.js
/**
* Executes a new message call immediately without submitting a transaction to the network.
*
* - Docs: https://viem.sh/docs/actions/public/call
* - JSON-RPC Methods: [`eth_call`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_call)
*
* @param client - Client to use
* @param parameters - {@link CallParameters}
* @returns The call data. {@link CallReturnType}
*
* @example
* import { createPublicClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { call } from 'viem/public'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const data = await call(client, {
*   account: '0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266',
*   data: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2',
*   to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
* })
*/
async function call(client, args) {
	const { account: account_ = client.account, authorizationList, batch = Boolean(client.batch?.multicall), blockHash, blockNumber, blockTag = client.experimental_blockTag ?? "latest", requireCanonical, accessList, blobs, blockOverrides, code, data: data_, factory, factoryData, gas, gasPrice, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, nonce, requestOptions, to, value, stateOverride, ...rest } = args;
	const account = account_ ? parseAccount(account_) : void 0;
	if (code && (factory || factoryData)) throw new BaseError("Cannot provide both `code` & `factory`/`factoryData` as parameters.");
	if (code && to) throw new BaseError("Cannot provide both `code` & `to` as parameters.");
	const deploylessCallViaBytecode = code && data_;
	const deploylessCallViaFactory = factory && factoryData && to && data_;
	const deploylessCall = deploylessCallViaBytecode || deploylessCallViaFactory;
	const data = (() => {
		if (deploylessCallViaBytecode) return toDeploylessCallViaBytecodeData({
			code,
			data: data_
		});
		if (deploylessCallViaFactory) return toDeploylessCallViaFactoryData({
			data: data_,
			factory,
			factoryData,
			to
		});
		return data_;
	})();
	try {
		assertRequest(args);
		const block = formatBlockParameter({
			blockHash,
			blockNumber,
			blockTag,
			requireCanonical
		});
		const rpcBlockOverrides = blockOverrides ? toRpc(blockOverrides) : void 0;
		const rpcStateOverride = serializeStateOverride(stateOverride);
		const chainFormat = client.chain?.formatters?.transactionRequest?.format;
		const request = (chainFormat || formatTransactionRequest)({
			...extract(rest, { format: chainFormat }),
			accessList,
			account,
			authorizationList,
			blobs,
			data,
			gas,
			gasPrice,
			maxFeePerBlobGas,
			maxFeePerGas,
			maxPriorityFeePerGas,
			nonce,
			to: deploylessCall ? void 0 : to,
			value
		}, "call");
		if (batch && shouldPerformMulticall({ request }) && !rpcBlockOverrides && blockHash === void 0) try {
			const { deployless = false } = typeof client.batch?.multicall === "object" ? client.batch.multicall : {};
			const multicallAddress = getMulticallAddress(client, {
				blockNumber,
				deployless
			});
			if (!multicallAddress || !hasStateOverrideForAddress(rpcStateOverride, multicallAddress)) return await scheduleMulticall(client, {
				...request,
				blockHash,
				blockNumber,
				blockTag,
				multicallAddress,
				requestOptions,
				requireCanonical,
				rpcStateOverride
			});
		} catch (err) {
			if (!(err instanceof ClientChainNotConfiguredError) && !(err instanceof ChainDoesNotSupportContract)) throw err;
		}
		const params = (() => {
			const base = [request, block];
			if (rpcStateOverride && rpcBlockOverrides) return [
				...base,
				rpcStateOverride,
				rpcBlockOverrides
			];
			if (rpcStateOverride) return [...base, rpcStateOverride];
			if (rpcBlockOverrides) return [
				...base,
				{},
				rpcBlockOverrides
			];
			return base;
		})();
		const response = await client.request({
			method: "eth_call",
			params
		}, requestOptions);
		if (response === "0x") return { data: void 0 };
		return { data: response };
	} catch (err) {
		if (requestOptions?.signal?.aborted) throw getAbortError(requestOptions.signal);
		if (isAbortError(err)) throw err;
		const data = getRevertErrorData(err);
		const { offchainLookup, offchainLookupSignature } = await import("../viem.mjs").then((n) => n.t);
		if (client.ccipRead !== false && data?.slice(0, 10) === offchainLookupSignature && to) return { data: await offchainLookup(client, {
			blockHash,
			blockNumber,
			blockTag,
			data,
			requestOptions,
			requireCanonical,
			to
		}) };
		if (deploylessCall && data?.slice(0, 10) === "0x101bb98d") throw new CounterfactualDeploymentFailedError({ factory });
		throw getCallError(err, {
			...args,
			account,
			chain: client.chain
		});
	}
}
function shouldPerformMulticall({ request }) {
	const { data, to, ...request_ } = request;
	if (!data) return false;
	if (data.startsWith("0x82ad56cb")) return false;
	if (!to) return false;
	if (Object.values(request_).filter((x) => typeof x !== "undefined").length > 0) return false;
	return true;
}
var requestOptionsId = 0;
var requestOptionsIds = /* @__PURE__ */ new WeakMap();
function getRequestOptionsId(requestOptions) {
	if (!requestOptions) return "default";
	const id = requestOptionsIds.get(requestOptions);
	if (id !== void 0) return id;
	const nextId = requestOptionsId++;
	requestOptionsIds.set(requestOptions, nextId);
	return nextId;
}
async function scheduleMulticall(client, args) {
	const { batchSize = 1024, deployless = false, wait = 0 } = typeof client.batch?.multicall === "object" ? client.batch.multicall : {};
	const { blockHash, blockNumber, blockTag = client.experimental_blockTag ?? "latest", requireCanonical, data, multicallAddress: multicallAddress_, requestOptions, rpcStateOverride, to } = args;
	const multicallAddress = multicallAddress_ !== void 0 ? multicallAddress_ : getMulticallAddress(client, {
		blockNumber,
		deployless
	});
	const block = formatBlockParameter({
		blockHash,
		blockNumber,
		blockTag,
		requireCanonical
	});
	const blockId = typeof block === "string" ? block : JSON.stringify(block);
	const stateOverrideKey = rpcStateOverride ? `.${JSON.stringify(rpcStateOverride)}` : "";
	const { schedule } = createBatchScheduler({
		id: `${client.uid}.${blockId}.${getRequestOptionsId(requestOptions)}${stateOverrideKey}`,
		wait,
		shouldSplitBatch(args) {
			return args.reduce((size, { data }) => size + (data.length - 2), 0) > batchSize * 2;
		},
		fn: async (requests) => {
			const calls = requests.map((request) => ({
				allowFailure: true,
				callData: request.data,
				target: request.to
			}));
			const calldata = encodeFunctionData({
				abi: multicall3Abi,
				args: [calls],
				functionName: "aggregate3"
			});
			const multicallRequest = { ...multicallAddress === null ? { data: toDeploylessCallViaBytecodeData({
				code: multicall3Bytecode,
				data: calldata
			}) } : {
				to: multicallAddress,
				data: calldata
			} };
			const data = await client.request({
				method: "eth_call",
				params: rpcStateOverride ? [
					multicallRequest,
					block,
					rpcStateOverride
				] : [multicallRequest, block]
			}, requestOptions);
			const results = decodeFunctionResult({
				abi: multicall3Abi,
				args: [calls],
				functionName: "aggregate3",
				data: data || "0x"
			});
			if (results.length !== requests.length) throw new BaseError(`Multicall returned ${results.length} results for ${requests.length} calls.`);
			return results;
		}
	});
	const [{ returnData, success }] = await schedule({
		data,
		to
	});
	if (!success) throw new RawContractError({ data: returnData });
	if (returnData === "0x") return { data: void 0 };
	return { data: returnData };
}
function getMulticallAddress(client, parameters) {
	const { blockNumber, deployless } = parameters;
	if (deployless) return null;
	if (client.chain) return getChainContractAddress({
		blockNumber,
		chain: client.chain,
		contract: "multicall3"
	});
	throw new ClientChainNotConfiguredError();
}
function hasStateOverrideForAddress(rpcStateOverride, address) {
	if (!rpcStateOverride) return false;
	return Object.keys(rpcStateOverride).some((stateOverrideAddress) => isAddressEqual(stateOverrideAddress, address));
}
function toDeploylessCallViaBytecodeData(parameters) {
	const { code, data } = parameters;
	return encodeDeployData({
		abi: [{
			type: "constructor",
			stateMutability: "nonpayable",
			inputs: [{ type: "bytes" }, { type: "bytes" }]
		}],
		bytecode: deploylessCallViaBytecodeBytecode,
		args: [code, data]
	});
}
function toDeploylessCallViaFactoryData(parameters) {
	const { data, factory, factoryData, to } = parameters;
	return encodeDeployData({
		abi: [{
			type: "constructor",
			stateMutability: "nonpayable",
			inputs: [
				{ type: "address" },
				{ type: "bytes" },
				{ type: "address" },
				{ type: "bytes" }
			]
		}],
		bytecode: deploylessCallViaFactoryBytecode,
		args: [
			to,
			data,
			factory,
			factoryData
		]
	});
}
/** @internal */
function getRevertErrorData(err) {
	if (!(err instanceof BaseError)) return void 0;
	const error = err.walk();
	return typeof error?.data === "object" ? error.data?.data : error.data;
}
//#endregion
//#region node_modules/viem/_esm/actions/public/simulateContract.js
/**
* Simulates/validates a contract interaction. This is useful for retrieving **return data** and **revert reasons** of contract write functions.
*
* - Docs: https://viem.sh/docs/contract/simulateContract
* - Examples: https://stackblitz.com/github/wevm/viem/tree/main/examples/contracts_writing-to-contracts
*
* This function does not require gas to execute and _**does not**_ change the state of the blockchain. It is almost identical to [`readContract`](https://viem.sh/docs/contract/readContract), but also supports contract write functions.
*
* Internally, uses a [Public Client](https://viem.sh/docs/clients/public) to call the [`call` action](https://viem.sh/docs/actions/public/call) with [ABI-encoded `data`](https://viem.sh/docs/contract/encodeFunctionData).
*
* @param client - Client to use
* @param parameters - {@link SimulateContractParameters}
* @returns The simulation result and write request. {@link SimulateContractReturnType}
*
* @example
* import { createPublicClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { simulateContract } from 'viem/contract'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const result = await simulateContract(client, {
*   address: '0xFBA3912Ca04dd458c843e2EE08967fC04f3579c2',
*   abi: parseAbi(['function mint(uint32) view returns (uint32)']),
*   functionName: 'mint',
*   args: ['69420'],
*   account: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
* })
*/
async function simulateContract(client, parameters) {
	const { abi, address, args, functionName, dataSuffix = typeof client.dataSuffix === "string" ? client.dataSuffix : client.dataSuffix?.value, ...callRequest } = parameters;
	const account = callRequest.account === void 0 ? client.account : callRequest.account && parseAccount(callRequest.account);
	const calldata = encodeFunctionData({
		abi,
		args,
		functionName
	});
	try {
		const { data } = await getAction(client, call, "call")({
			batch: false,
			data: `${calldata}${dataSuffix ? dataSuffix.replace("0x", "") : ""}`,
			to: address,
			...callRequest,
			account
		});
		return {
			result: decodeFunctionResult({
				abi,
				args,
				functionName,
				data: data || "0x"
			}),
			request: {
				abi: abi.filter((abiItem) => "name" in abiItem && abiItem.name === parameters.functionName),
				address,
				args,
				dataSuffix,
				functionName,
				...callRequest,
				account
			}
		};
	} catch (error) {
		throw getContractError(error, {
			abi,
			address,
			args,
			docsPath: "/docs/contract/simulateContract",
			functionName,
			sender: account?.address
		});
	}
}
//#endregion
//#region node_modules/viem/_esm/utils/observe.js
/** @internal */
var listenersCache = /*#__PURE__*/ new Map();
/** @internal */
var cleanupCache = /*#__PURE__*/ new Map();
var callbackCount = 0;
/**
* @description Sets up an observer for a given function. If another function
* is set up under the same observer id, the function will only be called once
* for both instances of the observer.
*/
function observe(observerId, callbacks, fn) {
	const callbackId = ++callbackCount;
	const getListeners = () => listenersCache.get(observerId) || [];
	const unsubscribe = () => {
		const nextListeners = getListeners().filter((cb) => cb.id !== callbackId);
		if (nextListeners.length === 0) {
			listenersCache.delete(observerId);
			cleanupCache.delete(observerId);
			return;
		}
		listenersCache.set(observerId, nextListeners);
	};
	const unwatch = () => {
		const listeners = getListeners();
		if (!listeners.some((cb) => cb.id === callbackId)) return;
		const cleanup = cleanupCache.get(observerId);
		if (listeners.length === 1 && cleanup) {
			const p = cleanup();
			if (p instanceof Promise) p.catch(() => {});
		}
		unsubscribe();
	};
	const listeners = getListeners();
	listenersCache.set(observerId, [...listeners, {
		id: callbackId,
		fns: callbacks
	}]);
	if (listeners && listeners.length > 0) return unwatch;
	const emit = {};
	for (const key in callbacks) emit[key] = ((...args) => {
		const listeners = getListeners();
		if (listeners.length === 0) return;
		for (const listener of listeners) listener.fns[key]?.(...args);
	});
	const cleanup = fn(emit);
	if (typeof cleanup === "function") cleanupCache.set(observerId, cleanup);
	return unwatch;
}
//#endregion
//#region node_modules/viem/_esm/utils/wait.js
async function wait(time, { signal } = {}) {
	return new Promise((resolve, reject) => {
		if (signal?.aborted) {
			reject(getAbortError(signal));
			return;
		}
		const cleanup = () => signal?.removeEventListener("abort", onAbort);
		const timeout = setTimeout(() => {
			cleanup();
			resolve();
		}, Math.min(time, 2 ** 31 - 1));
		const onAbort = () => {
			clearTimeout(timeout);
			cleanup();
			reject(getAbortError(signal));
		};
		signal?.addEventListener("abort", onAbort, { once: true });
	});
}
//#endregion
//#region node_modules/viem/_esm/utils/poll.js
/**
* @description Polls a function at a specified interval.
*/
function poll(fn, { emitOnBegin, initialWaitTime, interval }) {
	let active = true;
	const unwatch = () => active = false;
	const watch = async () => {
		let data;
		if (emitOnBegin) data = await fn({ unpoll: unwatch });
		await wait(await initialWaitTime?.(data) ?? interval);
		const poll = async () => {
			if (!active) return;
			await fn({ unpoll: unwatch });
			await wait(interval);
			poll();
		};
		poll();
	};
	watch();
	return unwatch;
}
//#endregion
//#region node_modules/viem/_esm/utils/promise/withCache.js
/** @internal */
var promiseCache$1 = /*#__PURE__*/ new Map();
/** @internal */
var responseCache = /*#__PURE__*/ new Map();
function getCache(cacheKey) {
	const buildCache = (cacheKey, cache) => ({
		clear: () => cache.delete(cacheKey),
		get: () => cache.get(cacheKey),
		set: (data) => cache.set(cacheKey, data)
	});
	const promise = buildCache(cacheKey, promiseCache$1);
	const response = buildCache(cacheKey, responseCache);
	return {
		clear: () => {
			promise.clear();
			response.clear();
		},
		promise,
		response
	};
}
/**
* @description Returns the result of a given promise, and caches the result for
* subsequent invocations against a provided cache key.
*/
async function withCache(fn, { cacheKey, cacheTime = Number.POSITIVE_INFINITY }) {
	const cache = getCache(cacheKey);
	const response = cache.response.get();
	if (response && cacheTime > 0) {
		if (Date.now() - response.created.getTime() < cacheTime) return response.data;
	}
	let promise = cache.promise.get();
	if (!promise) {
		promise = fn();
		cache.promise.set(promise);
	}
	try {
		const data = await promise;
		cache.response.set({
			created: /* @__PURE__ */ new Date(),
			data
		});
		return data;
	} finally {
		cache.promise.clear();
	}
}
//#endregion
//#region node_modules/viem/_esm/actions/public/getBlockNumber.js
var cacheKey = (id) => `blockNumber.${id}`;
/**
* Returns the number of the most recent block seen.
*
* - Docs: https://viem.sh/docs/actions/public/getBlockNumber
* - Examples: https://stackblitz.com/github/wevm/viem/tree/main/examples/blocks_fetching-blocks
* - JSON-RPC Methods: [`eth_blockNumber`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_blocknumber)
*
* @param client - Client to use
* @param parameters - {@link GetBlockNumberParameters}
* @returns The number of the block. {@link GetBlockNumberReturnType}
*
* @example
* import { createPublicClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { getBlockNumber } from 'viem/public'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const blockNumber = await getBlockNumber(client)
* // 69420n
*/
async function getBlockNumber(client, { cacheTime = client.cacheTime } = {}) {
	const blockNumberHex = await withCache(() => client.request({ method: "eth_blockNumber" }), {
		cacheKey: cacheKey(client.uid),
		cacheTime
	});
	return BigInt(blockNumberHex);
}
//#endregion
//#region node_modules/viem/_esm/actions/public/internal/watchTransport.js
/** Selects the first direct socket member of a fallback transport. */
function getSubscriptionTransport(client) {
	if (client.transport.type === "fallback") {
		const transport = client.transport.transports.find((transport) => transport.config.type === "webSocket" || transport.config.type === "ipc");
		if (!transport) return client.transport;
		return transport.value;
	}
	return client.transport;
}
/** Defaults to subscriptions only when the first transport supports them. */
function shouldPoll(client) {
	if (client.transport.type === "webSocket" || client.transport.type === "ipc") return false;
	if (client.transport.type === "fallback" && (client.transport.transports[0].config.type === "webSocket" || client.transport.transports[0].config.type === "ipc")) return false;
	return true;
}
//#endregion
//#region node_modules/viem/_esm/errors/account.js
var AccountNotFoundError = class extends BaseError {
	constructor({ docsPath } = {}) {
		super(["Could not find an Account to execute with this Action.", "Please provide an Account with the `account` argument on the Action, or by supplying an `account` to the Client."].join("\n"), {
			docsPath,
			docsSlug: "account",
			name: "AccountNotFoundError"
		});
	}
};
var AccountTypeNotSupportedError = class extends BaseError {
	constructor({ docsPath, metaMessages, type }) {
		super(`Account type "${type}" is not supported.`, {
			docsPath,
			metaMessages,
			name: "AccountTypeNotSupportedError"
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/chain/assertCurrentChain.js
function assertCurrentChain({ chain, currentChainId }) {
	if (!chain) throw new ChainNotFoundError();
	if (currentChainId !== chain.id) throw new ChainMismatchError({
		chain,
		currentChainId
	});
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/sendRawTransaction.js
/**
* Sends a **signed** transaction to the network
*
* - Docs: https://viem.sh/docs/actions/wallet/sendRawTransaction
* - JSON-RPC Method: [`eth_sendRawTransaction`](https://ethereum.github.io/execution-apis/api-documentation/)
*
* @param client - Client to use
* @param parameters - {@link SendRawTransactionParameters}
* @returns The transaction hash. {@link SendRawTransactionReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { sendRawTransaction } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
*
* const hash = await sendRawTransaction(client, {
*   serializedTransaction: '0x02f850018203118080825208808080c080a04012522854168b27e5dc3d5839bab5e6b39e1a0ffd343901ce1622e3d64b48f1a04e00902ae0502c4728cbf12156290df99c3ed7de85b1dbfe20b5c36931733a33'
* })
*/
async function sendRawTransaction(client, { serializedTransaction }) {
	return client.request({
		method: "eth_sendRawTransaction",
		params: [serializedTransaction]
	}, { retryCount: 0 });
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/sendTransaction.js
var supportsWalletNamespace$1 = new LruMap(128);
/**
* Creates, signs, and sends a new transaction to the network.
*
* - Docs: https://viem.sh/docs/actions/wallet/sendTransaction
* - Examples: https://stackblitz.com/github/wevm/viem/tree/main/examples/transactions_sending-transactions
* - JSON-RPC Methods:
*   - JSON-RPC Accounts: [`eth_sendTransaction`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_sendtransaction)
*   - Local Accounts: [`eth_sendRawTransaction`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_sendrawtransaction)
*
* @param client - Client to use
* @param parameters - {@link SendTransactionParameters}
* @returns The [Transaction](https://viem.sh/docs/glossary/terms#transaction) hash. {@link SendTransactionReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { sendTransaction } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const hash = await sendTransaction(client, {
*   account: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
*   to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*   value: 1000000000000000000n,
* })
*
* @example
* // Account Hoisting
* import { createWalletClient, http } from 'viem'
* import { privateKeyToAccount } from 'viem/accounts'
* import { mainnet } from 'viem/chains'
* import { sendTransaction } from 'viem/wallet'
*
* const client = createWalletClient({
*   account: privateKeyToAccount('0x…'),
*   chain: mainnet,
*   transport: http(),
* })
* const hash = await sendTransaction(client, {
*   to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*   value: 1000000000000000000n,
* })
*/
async function sendTransaction(client, parameters) {
	const { account: account_ = client.account, assertChainId = true, chain = client.chain, accessList, authorizationList, blobs, data, dataSuffix = typeof client.dataSuffix === "string" ? client.dataSuffix : client.dataSuffix?.value, gas, gasPrice, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, nonce, type, value, ...rest } = parameters;
	if (typeof account_ === "undefined") throw new AccountNotFoundError({ docsPath: "/docs/actions/wallet/sendTransaction" });
	const account = account_ ? parseAccount(account_) : null;
	let nonceManagerParameters;
	try {
		assertRequest(parameters);
		const to = await (async () => {
			if (parameters.to) return parameters.to;
			if (parameters.to === null) return void 0;
			if (authorizationList && authorizationList.length > 0) return await recoverAuthorizationAddress({ authorization: authorizationList[0] }).catch(() => {
				throw new BaseError("`to` is required. Could not infer from `authorizationList`.");
			});
		})();
		if (account?.type === "json-rpc" || account === null) {
			let chainId;
			if (chain !== null) {
				chainId = await getAction(client, getChainId, "getChainId")({});
				if (assertChainId) assertCurrentChain({
					currentChainId: chainId,
					chain
				});
			}
			const chainFormat = client.chain?.formatters?.transactionRequest?.format;
			const request = (chainFormat || formatTransactionRequest)({
				...extract(rest, { format: chainFormat }),
				accessList,
				account,
				authorizationList,
				blobs,
				chainId,
				data: dataSuffix ? concat([data ?? "0x", dataSuffix]) : data,
				gas,
				gasPrice,
				maxFeePerBlobGas,
				maxFeePerGas,
				maxPriorityFeePerGas,
				nonce,
				to,
				type,
				value
			}, "sendTransaction");
			const isWalletNamespaceSupported = supportsWalletNamespace$1.get(client.uid);
			const method = isWalletNamespaceSupported ? "wallet_sendTransaction" : "eth_sendTransaction";
			try {
				return await client.request({
					method,
					params: [request]
				}, { retryCount: 0 });
			} catch (e) {
				if (isWalletNamespaceSupported === false) throw e;
				const error = e;
				if (error.name === "InvalidInputRpcError" || error.name === "InvalidParamsRpcError" || error.name === "MethodNotFoundRpcError" || error.name === "MethodNotSupportedRpcError") return await client.request({
					method: "wallet_sendTransaction",
					params: [request]
				}, { retryCount: 0 }).then((hash) => {
					supportsWalletNamespace$1.set(client.uid, true);
					return hash;
				}).catch((e) => {
					const walletNamespaceError = e;
					if (walletNamespaceError.name === "MethodNotFoundRpcError" || walletNamespaceError.name === "MethodNotSupportedRpcError") {
						supportsWalletNamespace$1.set(client.uid, false);
						throw error;
					}
					throw walletNamespaceError;
				});
				throw error;
			}
		}
		if (account?.type === "local") {
			const nonceManager = (() => {
				if (!account.nonceManager || typeof nonce !== "undefined") return account.nonceManager;
				const nonceManager = account.nonceManager;
				return {
					async consume(parameters) {
						nonceManagerParameters = {
							address: parameters.address,
							chainId: parameters.chainId
						};
						const nonce = await nonceManager.consume(parameters);
						nonceManagerParameters = {
							...nonceManagerParameters,
							nonce
						};
						return nonce;
					},
					get(parameters) {
						return nonceManager.get(parameters);
					},
					increment(parameters) {
						return nonceManager.increment(parameters);
					},
					reset(parameters) {
						return nonceManager.reset(parameters);
					}
				};
			})();
			const request = await getAction(client, prepareTransactionRequest, "prepareTransactionRequest")({
				account,
				accessList,
				authorizationList,
				blobs,
				chain,
				data: dataSuffix ? concat([data ?? "0x", dataSuffix]) : data,
				gas,
				gasPrice,
				maxFeePerBlobGas,
				maxFeePerGas,
				maxPriorityFeePerGas,
				nonce,
				nonceManager,
				parameters: [...defaultParameters, "sidecars"],
				type,
				value,
				...rest,
				to
			});
			const serializer = chain?.serializers?.transaction;
			const signedTransaction = await account.signTransaction(request, { serializer });
			const transactionEnvelope = (chain ?? client.chain)?.serializers?.transactionEnvelope;
			const serializedTransaction = transactionEnvelope ? await transactionEnvelope({
				serializedTransaction: signedTransaction,
				transaction: request
			}) : signedTransaction;
			return await getAction(client, sendRawTransaction, "sendRawTransaction")({ serializedTransaction });
		}
		if (account?.type === "smart") throw new AccountTypeNotSupportedError({
			metaMessages: ["Consider using the `sendUserOperation` Action instead."],
			docsPath: "/docs/actions/bundler/sendUserOperation",
			type: "smart"
		});
		throw new AccountTypeNotSupportedError({
			docsPath: "/docs/actions/wallet/sendTransaction",
			type: account?.type
		});
	} catch (err) {
		if (err instanceof AccountTypeNotSupportedError) throw err;
		if (nonceManagerParameters) account?.nonceManager?.reset(nonceManagerParameters);
		throw getTransactionError(err, {
			...parameters,
			account,
			chain: parameters.chain || void 0
		});
	}
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/writeContract.js
/**
* Executes a write function on a contract.
*
* - Docs: https://viem.sh/docs/contract/writeContract
* - Examples: https://stackblitz.com/github/wevm/viem/tree/main/examples/contracts_writing-to-contracts
*
* A "write" function on a Solidity contract modifies the state of the blockchain. These types of functions require gas to be executed, and hence a [Transaction](https://viem.sh/docs/glossary/terms) is needed to be broadcast in order to change the state.
*
* Internally, uses a [Wallet Client](https://viem.sh/docs/clients/wallet) to call the [`sendTransaction` action](https://viem.sh/docs/actions/wallet/sendTransaction) with [ABI-encoded `data`](https://viem.sh/docs/contract/encodeFunctionData).
*
* __Warning: The `write` internally sends a transaction – it does not validate if the contract write will succeed (the contract may throw an error). It is highly recommended to [simulate the contract write with `contract.simulate`](https://viem.sh/docs/contract/writeContract#usage) before you execute it.__
*
* @param client - Client to use
* @param parameters - {@link WriteContractParameters}
* @returns A [Transaction Hash](https://viem.sh/docs/glossary/terms#hash). {@link WriteContractReturnType}
*
* @example
* import { createWalletClient, custom, parseAbi } from 'viem'
* import { mainnet } from 'viem/chains'
* import { writeContract } from 'viem/contract'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const hash = await writeContract(client, {
*   address: '0xFBA3912Ca04dd458c843e2EE08967fC04f3579c2',
*   abi: parseAbi(['function mint(uint32 tokenId) nonpayable']),
*   functionName: 'mint',
*   args: [69420],
* })
*
* @example
* // With Validation
* import { createWalletClient, http, parseAbi } from 'viem'
* import { mainnet } from 'viem/chains'
* import { simulateContract, writeContract } from 'viem/contract'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: http(),
* })
* const { request } = await simulateContract(client, {
*   address: '0xFBA3912Ca04dd458c843e2EE08967fC04f3579c2',
*   abi: parseAbi(['function mint(uint32 tokenId) nonpayable']),
*   functionName: 'mint',
*   args: [69420],
* }
* const hash = await writeContract(client, request)
*/
async function writeContract(client, parameters) {
	return writeContract.internal(client, sendTransaction, "sendTransaction", parameters);
}
(function(writeContract) {
	async function internal(client, actionFn, name, parameters) {
		const { abi, account: account_ = client.account, address, args, functionName, ...request } = parameters;
		if (typeof account_ === "undefined") throw new AccountNotFoundError({ docsPath: "/docs/contract/writeContract" });
		const account = account_ ? parseAccount(account_) : null;
		const data = encodeFunctionData({
			abi,
			args,
			functionName
		});
		try {
			return await getAction(client, actionFn, name)({
				data,
				to: address,
				account,
				...request
			});
		} catch (error) {
			throw getContractError(error, {
				abi,
				address,
				args,
				docsPath: "/docs/contract/writeContract",
				functionName,
				sender: account?.address
			});
		}
	}
	writeContract.internal = internal;
})(writeContract || (writeContract = {}));
//#endregion
//#region node_modules/viem/_esm/errors/calls.js
var BundleFailedError = class extends BaseError {
	constructor(result) {
		super(`Call bundle failed with status: ${result.statusCode}`, { name: "BundleFailedError" });
		Object.defineProperty(this, "result", {
			enumerable: true,
			configurable: true,
			writable: true,
			value: void 0
		});
		this.result = result;
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/promise/withRetry.js
function withRetry(fn, { delay: delay_ = 100, retryCount = 2, shouldRetry = () => true, signal } = {}) {
	return new Promise((resolve, reject) => {
		const onAbort = () => reject(getAbortError(signal));
		signal?.addEventListener("abort", onAbort, { once: true });
		const attemptRetry = async ({ count = 0 } = {}) => {
			if (signal?.aborted) {
				reject(getAbortError(signal));
				return;
			}
			const retry = async ({ error }) => {
				const delay = typeof delay_ === "function" ? delay_({
					count,
					error
				}) : delay_;
				if (delay) try {
					await wait(delay, { signal });
				} catch (err) {
					reject(err);
					return;
				}
				return attemptRetry({ count: count + 1 });
			};
			try {
				resolve(await fn());
			} catch (err) {
				if (signal?.aborted) {
					reject(getAbortError(signal));
					return;
				}
				if (isAbortError(err)) {
					reject(err);
					return;
				}
				if (count < retryCount && await shouldRetry({
					count,
					error: err
				})) return retry({ error: err });
				reject(err);
			}
		};
		attemptRetry().catch(reject).finally(() => signal?.removeEventListener("abort", onAbort));
	});
}
//#endregion
//#region node_modules/viem/_esm/utils/formatters/transactionReceipt.js
var receiptStatuses = {
	"0x0": "reverted",
	"0x1": "success"
};
function formatTransactionReceipt(transactionReceipt, _) {
	const receipt = {
		...transactionReceipt,
		blockNumber: transactionReceipt.blockNumber ? BigInt(transactionReceipt.blockNumber) : null,
		contractAddress: transactionReceipt.contractAddress ? transactionReceipt.contractAddress : null,
		cumulativeGasUsed: transactionReceipt.cumulativeGasUsed ? BigInt(transactionReceipt.cumulativeGasUsed) : null,
		effectiveGasPrice: transactionReceipt.effectiveGasPrice ? BigInt(transactionReceipt.effectiveGasPrice) : null,
		gasUsed: transactionReceipt.gasUsed ? BigInt(transactionReceipt.gasUsed) : null,
		logs: transactionReceipt.logs ? transactionReceipt.logs.map((log) => formatLog(log)) : null,
		to: transactionReceipt.to ? transactionReceipt.to : null,
		transactionIndex: transactionReceipt.transactionIndex ? hexToNumber(transactionReceipt.transactionIndex) : null,
		status: transactionReceipt.status ? receiptStatuses[transactionReceipt.status] : null,
		type: transactionReceipt.type ? transactionType[transactionReceipt.type] || transactionReceipt.type : null
	};
	if (transactionReceipt.blobGasPrice) receipt.blobGasPrice = BigInt(transactionReceipt.blobGasPrice);
	if (transactionReceipt.blobGasUsed) receipt.blobGasUsed = BigInt(transactionReceipt.blobGasUsed);
	return receipt;
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/sendCalls.js
var fallbackMagicIdentifier = "0x5792579257925792579257925792579257925792579257925792579257925792";
var fallbackTransactionErrorMagicIdentifier = numberToHex(0, { size: 32 });
/**
* Requests the connected wallet to send a batch of calls.
*
* - Docs: https://viem.sh/docs/actions/wallet/sendCalls
* - JSON-RPC Methods: [`wallet_sendCalls`](https://eips.ethereum.org/EIPS/eip-5792)
*
* @param client - Client to use
* @returns Transaction identifier. {@link SendCallsReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { sendCalls } from 'viem/actions'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const id = await sendCalls(client, {
*   account: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
*   calls: [
*     {
*       data: '0xdeadbeef',
*       to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*     },
*     {
*       to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*       value: 69420n,
*     },
*   ],
* })
*/
async function sendCalls(client, parameters) {
	const { account: account_ = client.account, chain = client.chain, experimental_fallback, experimental_fallbackDelay = 32, forceAtomic = false, id, version = "2.0.0" } = parameters;
	const account = account_ ? parseAccount(account_) : null;
	let capabilities = parameters.capabilities;
	if (client.dataSuffix && !parameters.capabilities?.dataSuffix) {
		if (typeof client.dataSuffix === "string") capabilities = {
			...parameters.capabilities,
			dataSuffix: {
				value: client.dataSuffix,
				optional: true
			}
		};
		else capabilities = {
			...parameters.capabilities,
			dataSuffix: {
				value: client.dataSuffix.value,
				...client.dataSuffix.required ? {} : { optional: true }
			}
		};
	}
	const calls = parameters.calls.map((call_) => {
		const call = call_;
		const data = call.abi ? encodeFunctionData({
			abi: call.abi,
			functionName: call.functionName,
			args: call.args
		}) : call.data;
		return {
			data: call.dataSuffix ? concat([data ?? "0x", call.dataSuffix]) : data,
			to: call.to,
			value: call.value ? numberToHex(call.value) : void 0
		};
	});
	try {
		const response = await client.request({
			method: "wallet_sendCalls",
			params: [{
				atomicRequired: forceAtomic,
				calls,
				capabilities,
				chainId: numberToHex(chain.id),
				from: account?.address,
				id,
				version
			}]
		}, { retryCount: 0 });
		if (typeof response === "string") return { id: response };
		return response;
	} catch (err) {
		const error = err;
		if (experimental_fallback && (error.name === "MethodNotFoundRpcError" || error.name === "MethodNotSupportedRpcError" || error.name === "UnknownRpcError" || error.details.toLowerCase() === "this request method is not supported" || error.details.toLowerCase().includes("does not exist / is not available") || error.details.toLowerCase().includes("missing or invalid. request()") || error.details.toLowerCase().includes("did not match any variant of untagged enum") || error.details.toLowerCase().includes("account upgraded to unsupported contract") || error.details.toLowerCase().includes("eip-7702 not supported") || error.details.toLowerCase().includes("unsupported wc_ method") || error.details.toLowerCase().includes("feature toggled misconfigured") || error.details.toLowerCase().includes("jsonrpcengine: response has no error or result for request"))) {
			if (capabilities) {
				if (Object.values(capabilities).some((capability) => !capability.optional)) {
					const message = "non-optional `capabilities` are not supported on fallback to `eth_sendTransaction`.";
					throw new UnsupportedNonOptionalCapabilityError(new BaseError(message, { details: message }));
				}
			}
			if (forceAtomic && calls.length > 1) {
				const message = "`forceAtomic` is not supported on fallback to `eth_sendTransaction`.";
				throw new AtomicityNotSupportedError(new BaseError(message, { details: message }));
			}
			const results = [];
			for (const call of calls) {
				try {
					const value = await getAction(client, sendTransaction, "sendTransaction")({
						account,
						chain,
						data: call.data,
						to: call.to,
						value: call.value ? hexToBigInt(call.value) : void 0
					});
					results.push({
						status: "fulfilled",
						value
					});
				} catch (reason) {
					results.push({
						reason,
						status: "rejected"
					});
				}
				if (experimental_fallbackDelay > 0) await new Promise((resolve) => setTimeout(resolve, experimental_fallbackDelay));
			}
			if (results.every((r) => r.status === "rejected")) throw results[0].reason;
			return { id: concat([
				...results.map((result) => {
					if (result.status === "fulfilled") return result.value;
					return fallbackTransactionErrorMagicIdentifier;
				}),
				numberToHex(chain.id, { size: 32 }),
				fallbackMagicIdentifier
			]) };
		}
		throw getTransactionError(err, {
			...parameters,
			account,
			chain: parameters.chain
		});
	}
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/getCallsStatus.js
/**
* Returns the status of a call batch that was sent via `sendCalls`.
*
* - Docs: https://viem.sh/docs/actions/wallet/getCallsStatus
* - JSON-RPC Methods: [`wallet_getCallsStatus`](https://eips.ethereum.org/EIPS/eip-5792)
*
* @param client - Client to use
* @returns Status of the calls. {@link GetCallsStatusReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { getCallsStatus } from 'viem/actions'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const { receipts, status } = await getCallsStatus(client, { id: '0xdeadbeef' })
*/
async function getCallsStatus(client, parameters) {
	async function getStatus(id) {
		if (id.endsWith("0x5792579257925792579257925792579257925792579257925792579257925792".slice(2))) {
			const chainId = trim(sliceHex(id, -64, -32));
			const hashes = sliceHex(id, 0, -64).slice(2).match(/.{1,64}/g);
			const receipts = await Promise.all(hashes.map((hash) => fallbackTransactionErrorMagicIdentifier.slice(2) !== hash ? client.request({
				method: "eth_getTransactionReceipt",
				params: [`0x${hash}`]
			}, { dedupe: true }) : void 0));
			const status = (() => {
				if (receipts.some((r) => r === null)) return 100;
				if (receipts.every((r) => r?.status === "0x1")) return 200;
				if (receipts.every((r) => r?.status === "0x0")) return 500;
				return 600;
			})();
			return {
				atomic: false,
				chainId: hexToNumber(chainId),
				receipts: receipts.filter(Boolean),
				status,
				version: "2.0.0"
			};
		}
		return client.request({
			method: "wallet_getCallsStatus",
			params: [id]
		});
	}
	const { atomic = false, chainId, receipts, version = "2.0.0", ...response } = await getStatus(parameters.id);
	const [status, statusCode] = (() => {
		const statusCode = response.status;
		if (statusCode >= 100 && statusCode < 200) return ["pending", statusCode];
		if (statusCode >= 200 && statusCode < 300) return ["success", statusCode];
		if (statusCode >= 300 && statusCode < 700) return ["failure", statusCode];
		if (statusCode === "CONFIRMED") return ["success", 200];
		if (statusCode === "PENDING") return ["pending", 100];
		return [void 0, statusCode];
	})();
	return {
		...response,
		atomic,
		chainId: chainId ? hexToNumber(chainId) : void 0,
		receipts: receipts?.map((receipt) => ({
			...receipt,
			blockNumber: hexToBigInt(receipt.blockNumber),
			gasUsed: hexToBigInt(receipt.gasUsed),
			status: receiptStatuses[receipt.status]
		})) ?? [],
		statusCode,
		status,
		version
	};
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/waitForCallsStatus.js
var functionIds = /*#__PURE__*/ new WeakMap();
var functionCount = 0;
function getFunctionId(fn) {
	let fnId = functionIds.get(fn);
	if (fnId === void 0) {
		fnId = ++functionCount;
		functionIds.set(fn, fnId);
	}
	return fnId;
}
/**
* Waits for the status & receipts of a call bundle that was sent via `sendCalls`.
*
* - Docs: https://viem.sh/docs/actions/wallet/waitForCallsStatus
* - JSON-RPC Methods: [`wallet_getCallsStatus`](https://eips.ethereum.org/EIPS/eip-5792)
*
* @param client - Client to use
* @param parameters - {@link WaitForCallsStatusParameters}
* @returns Status & receipts of the call bundle. {@link WaitForCallsStatusReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { waitForCallsStatus } from 'viem/actions'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
*
* const { receipts, status } = await waitForCallsStatus(client, { id: '0xdeadbeef' })
*/
async function waitForCallsStatus(client, parameters) {
	const { id, pollingInterval = client.pollingInterval, status = ({ statusCode }) => statusCode === 200 || statusCode >= 300, retryCount = 4, retryDelay = ({ count }) => ~~(1 << count) * 200, timeout = 6e4, throwOnFailure = false } = parameters;
	const observerId = stringify([
		"waitForCallsStatus",
		client.uid,
		id,
		{
			pollingInterval,
			retryCount,
			retryDelay: typeof parameters.retryDelay === "function" ? ["function", getFunctionId(parameters.retryDelay)] : parameters.retryDelay,
			status: parameters.status ? getFunctionId(parameters.status) : void 0,
			throwOnFailure
		}
	]);
	const { promise, resolve, reject } = withResolvers();
	let timer;
	const unobserve = observe(observerId, {
		resolve,
		reject
	}, (emit) => {
		const unpoll = poll(async () => {
			const done = (fn) => {
				clearTimeout(timer);
				unpoll();
				fn();
				unobserve();
			};
			try {
				const result = await withRetry(async () => {
					const result = await getAction(client, getCallsStatus, "getCallsStatus")({ id });
					if (throwOnFailure && result.status === "failure") throw new BundleFailedError(result);
					return result;
				}, {
					retryCount,
					delay: retryDelay
				});
				if (!status(result)) return;
				done(() => emit.resolve(result));
			} catch (error) {
				done(() => emit.reject(error));
			}
		}, {
			interval: pollingInterval,
			emitOnBegin: true
		});
		return unpoll;
	});
	timer = timeout ? setTimeout(() => {
		unobserve();
		clearTimeout(timer);
		reject(new WaitForCallsStatusTimeoutError({ id }));
	}, timeout) : void 0;
	return await promise.finally(() => unobserve());
}
var WaitForCallsStatusTimeoutError = class extends BaseError {
	constructor({ id }) {
		super(`Timed out while waiting for call bundle with id "${id}" to be confirmed.`, { name: "WaitForCallsStatusTimeoutError" });
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/uid.js
var size = 256;
var index = size;
var buffer;
function uid(length = 11) {
	if (!buffer || index + length > size * 2) {
		buffer = "";
		index = 0;
		for (let i = 0; i < size; i++) buffer += (256 + Math.random() * 256 | 0).toString(16).substring(1);
	}
	return buffer.substring(index, index++ + length);
}
//#endregion
//#region node_modules/viem/_esm/clients/createClient.js
function createClient(parameters) {
	const { batch, chain, ccipRead, dataSuffix, key = "base", name = "Base Client", tokens, type = "base" } = parameters;
	const experimental_blockTag = parameters.experimental_blockTag ?? (typeof chain?.experimental_preconfirmationTime === "number" ? "pending" : void 0);
	const blockTime = chain?.blockTime ?? 12e3;
	const defaultPollingInterval = Math.min(Math.max(Math.floor(blockTime / 2), 500), 4e3);
	const pollingInterval = parameters.pollingInterval ?? defaultPollingInterval;
	const cacheTime = parameters.cacheTime ?? Math.min(pollingInterval, Math.floor(blockTime / 2));
	const account = parameters.account ? parseAccount(parameters.account) : void 0;
	const { config, request, value } = parameters.transport({
		account,
		chain,
		pollingInterval
	});
	return decorate({
		account,
		batch,
		cacheTime,
		ccipRead,
		chain,
		dataSuffix,
		key,
		name,
		pollingInterval,
		request,
		tokens,
		transport: {
			...config,
			...value
		},
		type,
		uid: uid(),
		...experimental_blockTag ? { experimental_blockTag } : {}
	});
}
/** Built-in `scope` functions, which an extension named `scope` takes precedence over. */
var scopes_builtin = /* @__PURE__ */ new WeakSet();
var scopeId = 0;
/**
* Attaches `extend` and `scope` to a base Client. Base keys other than
* `scope` are reserved, so extensions cannot override them.
*/
function decorate(client) {
	function extend(base, extensions) {
		return (extendFn) => {
			const extended = extendFn(base);
			for (const key in client) if (key !== "scope") delete extended[key];
			const combined = {
				...base,
				...extended
			};
			for (const key in extended) {
				const a = base[key];
				const b = extended[key];
				if (isPlainObject(a) && isPlainObject(b)) combined[key] = {
					...a,
					...b
				};
			}
			const next = [...extensions, extendFn];
			const { scope: scope_combined } = combined;
			return Object.assign(combined, {
				extend: extend(combined, next),
				scope: typeof scope_combined === "function" && scopes_builtin.has(scope_combined) ? scope(next) : scope_combined
			});
		};
	}
	function scope(extensions) {
		const scopes = /* @__PURE__ */ new WeakMap();
		const fn = (options = {}) => {
			const cached = options.signal && scopes.get(options.signal);
			if (cached) return cached;
			const id = `scope.${scopeId++}`;
			const controller = new AbortController();
			const { signal } = options;
			if (signal?.aborted) controller.abort(signal.reason);
			else signal?.addEventListener("abort", () => controller.abort(signal.reason), { once: true });
			const request = (args, options_request) => client.request(args, {
				...options_request,
				signal: options_request?.signal ?? controller.signal,
				uid: options_request?.uid ?? id
			});
			const scoped = extensions.reduce((base, extendFn) => base.extend(extendFn), decorate({
				...client,
				request,
				uid: id
			}));
			if (signal) scopes.set(signal, scoped);
			return scoped;
		};
		scopes_builtin.add(fn);
		return fn;
	}
	return Object.assign(client, {
		extend: extend(client, []),
		scope: scope([])
	});
}
/** Whether `value` is a plain object (`{}`), as opposed to a function, array,
* or class instance. Used to decide which extension namespaces to merge. */
function isPlainObject(value) {
	if (typeof value !== "object" || value === null) return false;
	const prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || prototype === null;
}
/**
* Binds an action function to a `client`, returning a parameter-only version
* along with any helpers the action exposes. Helpers that need a client
* (`.call`, `.calls`, `.callWithPeriod`, `.estimateGas`, `.prepare`,
* `.prepareRecipient`, `.predict`, `.simulate`) are bound to `client`;
* pure helpers (`.extractEvent`, `.extractEvents`) are copied as-is. Used
* by decorators that attach namespaced actions to a Client.
* @internal
*/
function bindActionDecorators(client, action) {
	const wrapped = (parameters = {}) => action(client, parameters);
	for (const key of [
		"call",
		"calls",
		"callWithPeriod",
		"estimateGas",
		"prepare",
		"prepareRecipient",
		"predict",
		"simulate"
	]) if (Object.hasOwn(action, key)) {
		const helper = action[key];
		wrapped[key] = (args = {}) => {
			if (helper.length === 1) return helper(args);
			return helper(client, args);
		};
	}
	for (const key of ["extractEvent", "extractEvents"]) if (Object.hasOwn(action, key)) wrapped[key] = action[key];
	return wrapped;
}
//#endregion
//#region node_modules/viem/_esm/utils/internal/http.js
/**
* Returns a signal that aborts as soon as any of `signals` aborts, and a
* `cleanup` function that detaches the listeners added to `signals`.
*/
function anySignal(signals) {
	const signals_ = signals.filter((signal) => !!signal);
	if (signals_.length < 2) return {
		signal: signals_[0] ?? null,
		cleanup: () => {}
	};
	const controller = new AbortController();
	const onAbort = () => {
		cleanup();
		controller.abort(signals_.find((signal) => signal.aborted)?.reason);
	};
	const cleanup = () => {
		for (const signal of signals_) signal.removeEventListener("abort", onAbort);
	};
	for (const signal of signals_) {
		if (signal.aborted) {
			cleanup();
			controller.abort(signal.reason);
			break;
		}
		signal.addEventListener("abort", onAbort);
	}
	return {
		signal: controller.signal,
		cleanup
	};
}
/**
* Reads a response body as text, throwing once it exceeds
* `maxResponseBodySize` bytes (`false` reads it whole).
*/
async function readResponseBody(response, { maxResponseBodySize }) {
	if (maxResponseBodySize === false) return response.text();
	const contentLength = response.headers.get("Content-Length");
	if (contentLength) {
		const size = Number(contentLength);
		if (size > maxResponseBodySize) {
			await response.body?.cancel();
			throw new ResponseBodyTooLargeError({
				maxSize: maxResponseBodySize,
				size
			});
		}
	}
	if (!response.body) {
		const body = await response.text();
		const size = new TextEncoder().encode(body).length;
		if (size > maxResponseBodySize) throw new ResponseBodyTooLargeError({
			maxSize: maxResponseBodySize,
			size
		});
		return body;
	}
	const reader = response.body.getReader();
	const decoder = new TextDecoder();
	let body = "";
	let size = 0;
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > maxResponseBodySize) {
				await reader.cancel();
				throw new ResponseBodyTooLargeError({
					maxSize: maxResponseBodySize,
					size
				});
			}
			body += decoder.decode(value, { stream: true });
		}
		body += decoder.decode();
		return body;
	} finally {
		reader.releaseLock();
	}
}
//#endregion
//#region node_modules/viem/_esm/utils/promise/withTimeout.js
function withTimeout(fn, { errorInstance = /* @__PURE__ */ new Error("timed out"), timeout, signal }) {
	return new Promise((resolve, reject) => {
		(async () => {
			let timeoutId;
			const controller = new AbortController();
			try {
				if (timeout > 0) timeoutId = setTimeout(() => {
					if (signal) controller.abort();
					else reject(errorInstance);
				}, timeout);
				resolve(await fn({ signal: controller?.signal || null }));
			} catch (err) {
				if (controller?.signal.aborted && isAbortError(err)) {
					reject(errorInstance);
					return;
				}
				reject(err);
			} finally {
				clearTimeout(timeoutId);
			}
		})();
	});
}
//#endregion
//#region node_modules/viem/_esm/utils/transaction/assertTransaction.js
function assertTransactionEIP7702(transaction) {
	const { authorizationList } = transaction;
	if (authorizationList) for (const authorization of authorizationList) {
		const { chainId } = authorization;
		const address = authorization.address;
		if (!isAddress(address)) throw new InvalidAddressError({ address });
		if (chainId < 0) throw new InvalidChainIdError({ chainId });
	}
	assertTransactionEIP1559(transaction);
}
function assertTransactionEIP4844(transaction) {
	const { blobVersionedHashes } = transaction;
	if (blobVersionedHashes) {
		if (blobVersionedHashes.length === 0) throw new EmptyBlobError();
		for (const hash of blobVersionedHashes) {
			const size_ = size$1(hash);
			const version = hexToNumber(slice(hash, 0, 1));
			if (size_ !== 32) throw new InvalidVersionedHashSizeError({
				hash,
				size: size_
			});
			if (version !== 1) throw new InvalidVersionedHashVersionError({
				hash,
				version
			});
		}
	}
	assertTransactionEIP1559(transaction);
}
function assertTransactionEIP1559(transaction) {
	const { chainId, maxPriorityFeePerGas, maxFeePerGas, to } = transaction;
	if (chainId <= 0) throw new InvalidChainIdError({ chainId });
	if (to && !isAddress(to)) throw new InvalidAddressError({ address: to });
	if (maxFeePerGas && maxFeePerGas > maxUint256) throw new FeeCapTooHighError({ maxFeePerGas });
	if (typeof maxPriorityFeePerGas === "bigint" && typeof maxFeePerGas === "bigint" && maxPriorityFeePerGas > maxFeePerGas) throw new TipAboveFeeCapError({
		maxFeePerGas,
		maxPriorityFeePerGas
	});
}
function assertTransactionEIP2930(transaction) {
	const { chainId, maxPriorityFeePerGas, gasPrice, maxFeePerGas, to } = transaction;
	if (chainId <= 0) throw new InvalidChainIdError({ chainId });
	if (to && !isAddress(to)) throw new InvalidAddressError({ address: to });
	if (maxPriorityFeePerGas || maxFeePerGas) throw new BaseError("`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid EIP-2930 Transaction attribute.");
	if (gasPrice && gasPrice > maxUint256) throw new FeeCapTooHighError({ maxFeePerGas: gasPrice });
}
function assertTransactionLegacy(transaction) {
	const { chainId, maxPriorityFeePerGas, gasPrice, maxFeePerGas, to } = transaction;
	if (to && !isAddress(to)) throw new InvalidAddressError({ address: to });
	if (typeof chainId !== "undefined" && chainId <= 0) throw new InvalidChainIdError({ chainId });
	if (maxPriorityFeePerGas || maxFeePerGas) throw new BaseError("`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid Legacy Transaction attribute.");
	if (gasPrice && gasPrice > maxUint256) throw new FeeCapTooHighError({ maxFeePerGas: gasPrice });
}
//#endregion
//#region node_modules/viem/_esm/utils/transaction/serializeAccessList.js
function serializeAccessList(accessList) {
	if (!accessList || accessList.length === 0) return [];
	const serializedAccessList = [];
	for (let i = 0; i < accessList.length; i++) {
		const { address, storageKeys } = accessList[i];
		for (let j = 0; j < storageKeys.length; j++) if (storageKeys[j].length - 2 !== 64) throw new InvalidStorageKeySizeError({ storageKey: storageKeys[j] });
		if (!isAddress(address, { strict: false })) throw new InvalidAddressError({ address });
		serializedAccessList.push([address, storageKeys]);
	}
	return serializedAccessList;
}
//#endregion
//#region node_modules/viem/_esm/utils/transaction/serializeTransaction.js
function serializeTransaction(transaction, signature) {
	const type = getTransactionType(transaction);
	if (type === "eip1559") return serializeTransactionEIP1559(transaction, signature);
	if (type === "eip2930") return serializeTransactionEIP2930(transaction, signature);
	if (type === "eip4844") return serializeTransactionEIP4844(transaction, signature);
	if (type === "eip7702") return serializeTransactionEIP7702(transaction, signature);
	return serializeTransactionLegacy(transaction, signature);
}
function serializeTransactionEIP7702(transaction, signature) {
	const { authorizationList, chainId, gas, nonce, to, value, maxFeePerGas, maxPriorityFeePerGas, accessList, data } = transaction;
	assertTransactionEIP7702(transaction);
	const serializedAccessList = serializeAccessList(accessList);
	const serializedAuthorizationList = serializeAuthorizationList(authorizationList);
	return concatHex(["0x04", toRlp([
		numberToHex(chainId),
		nonce ? numberToHex(nonce) : "0x",
		maxPriorityFeePerGas ? numberToHex(maxPriorityFeePerGas) : "0x",
		maxFeePerGas ? numberToHex(maxFeePerGas) : "0x",
		gas ? numberToHex(gas) : "0x",
		to ?? "0x",
		value ? numberToHex(value) : "0x",
		data ?? "0x",
		serializedAccessList,
		serializedAuthorizationList,
		...toYParitySignatureArray(transaction, signature)
	])]);
}
function serializeTransactionEIP4844(transaction, signature) {
	const { chainId, gas, nonce, to, value, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, accessList, data } = transaction;
	assertTransactionEIP4844(transaction);
	let blobVersionedHashes = transaction.blobVersionedHashes;
	let sidecars = transaction.sidecars;
	if (transaction.blobs && (typeof blobVersionedHashes === "undefined" || typeof sidecars === "undefined")) {
		const blobs = typeof transaction.blobs[0] === "string" ? transaction.blobs : transaction.blobs.map((x) => bytesToHex(x));
		const kzg = transaction.kzg;
		const commitments = blobsToCommitments({
			blobs,
			kzg
		});
		if (typeof blobVersionedHashes === "undefined") blobVersionedHashes = commitmentsToVersionedHashes({ commitments });
		if (typeof sidecars === "undefined") sidecars = toBlobSidecars({
			blobs,
			commitments,
			proofs: blobsToProofs({
				blobs,
				commitments,
				kzg
			})
		});
	}
	const serializedAccessList = serializeAccessList(accessList);
	const serializedTransaction = [
		numberToHex(chainId),
		nonce ? numberToHex(nonce) : "0x",
		maxPriorityFeePerGas ? numberToHex(maxPriorityFeePerGas) : "0x",
		maxFeePerGas ? numberToHex(maxFeePerGas) : "0x",
		gas ? numberToHex(gas) : "0x",
		to ?? "0x",
		value ? numberToHex(value) : "0x",
		data ?? "0x",
		serializedAccessList,
		maxFeePerBlobGas ? numberToHex(maxFeePerBlobGas) : "0x",
		blobVersionedHashes ?? [],
		...toYParitySignatureArray(transaction, signature)
	];
	const blobs = [];
	const commitments = [];
	const proofs = [];
	if (sidecars) for (let i = 0; i < sidecars.length; i++) {
		const { blob, commitment, proof } = sidecars[i];
		blobs.push(blob);
		commitments.push(commitment);
		proofs.push(proof);
	}
	return concatHex(["0x03", sidecars ? toRlp([
		serializedTransaction,
		blobs,
		commitments,
		proofs
	]) : toRlp(serializedTransaction)]);
}
function serializeTransactionEIP1559(transaction, signature) {
	const { chainId, gas, nonce, to, value, maxFeePerGas, maxPriorityFeePerGas, accessList, data } = transaction;
	assertTransactionEIP1559(transaction);
	const serializedAccessList = serializeAccessList(accessList);
	return concatHex(["0x02", toRlp([
		numberToHex(chainId),
		nonce ? numberToHex(nonce) : "0x",
		maxPriorityFeePerGas ? numberToHex(maxPriorityFeePerGas) : "0x",
		maxFeePerGas ? numberToHex(maxFeePerGas) : "0x",
		gas ? numberToHex(gas) : "0x",
		to ?? "0x",
		value ? numberToHex(value) : "0x",
		data ?? "0x",
		serializedAccessList,
		...toYParitySignatureArray(transaction, signature)
	])]);
}
function serializeTransactionEIP2930(transaction, signature) {
	const { chainId, gas, data, nonce, to, value, accessList, gasPrice } = transaction;
	assertTransactionEIP2930(transaction);
	const serializedAccessList = serializeAccessList(accessList);
	return concatHex(["0x01", toRlp([
		numberToHex(chainId),
		nonce ? numberToHex(nonce) : "0x",
		gasPrice ? numberToHex(gasPrice) : "0x",
		gas ? numberToHex(gas) : "0x",
		to ?? "0x",
		value ? numberToHex(value) : "0x",
		data ?? "0x",
		serializedAccessList,
		...toYParitySignatureArray(transaction, signature)
	])]);
}
function serializeTransactionLegacy(transaction, signature) {
	const { chainId = 0, gas, data, nonce, to, value, gasPrice } = transaction;
	assertTransactionLegacy(transaction);
	let serializedTransaction = [
		nonce ? numberToHex(nonce) : "0x",
		gasPrice ? numberToHex(gasPrice) : "0x",
		gas ? numberToHex(gas) : "0x",
		to ?? "0x",
		value ? numberToHex(value) : "0x",
		data ?? "0x"
	];
	if (signature) {
		const v = (() => {
			if (signature.v >= 35n) {
				if ((signature.v - 35n) / 2n > 0) return signature.v;
				return 27n + (signature.v === 35n ? 0n : 1n);
			}
			if (chainId > 0) return BigInt(chainId * 2) + BigInt(35n + signature.v - 27n);
			const v = 27n + (signature.v === 27n ? 0n : 1n);
			if (signature.v !== v) throw new InvalidLegacyVError({ v: signature.v });
			return v;
		})();
		const r = trim(signature.r);
		const s = trim(signature.s);
		serializedTransaction = [
			...serializedTransaction,
			numberToHex(v),
			r === "0x00" ? "0x" : r,
			s === "0x00" ? "0x" : s
		];
	} else if (chainId > 0) serializedTransaction = [
		...serializedTransaction,
		numberToHex(chainId),
		"0x",
		"0x"
	];
	return toRlp(serializedTransaction);
}
function toYParitySignatureArray(transaction, signature_) {
	const signature = signature_ ?? transaction;
	const { v, yParity } = signature;
	if (typeof signature.r === "undefined") return [];
	if (typeof signature.s === "undefined") return [];
	if (typeof v === "undefined" && typeof yParity === "undefined") return [];
	const r = trim(signature.r);
	const s = trim(signature.s);
	return [
		(() => {
			if (typeof yParity === "number") return yParity ? numberToHex(1) : "0x";
			if (v === 0n) return "0x";
			if (v === 1n) return numberToHex(1);
			return v === 27n ? "0x" : numberToHex(1);
		})(),
		r === "0x00" ? "0x" : r,
		s === "0x00" ? "0x" : s
	];
}
//#endregion
//#region node_modules/viem/_esm/utils/authorization/serializeAuthorizationList.js
function serializeAuthorizationList(authorizationList) {
	if (!authorizationList || authorizationList.length === 0) return [];
	const serializedAuthorizationList = [];
	for (const authorization of authorizationList) {
		const { chainId, nonce, ...signature } = authorization;
		const contractAddress = authorization.address;
		const signatureArray = toYParitySignatureArray({}, signature);
		if (signatureArray.length > 0 && signature.yParity) signatureArray[0] = toHex(signature.yParity);
		serializedAuthorizationList.push([
			chainId ? toHex(chainId) : "0x",
			contractAddress,
			nonce ? toHex(nonce) : "0x",
			...signatureArray
		]);
	}
	return serializedAuthorizationList;
}
//#endregion
//#region node_modules/viem/_esm/utils/promise/withDedupe.js
/** @internal */
var promiseCache = /*#__PURE__*/ new LruMap(8192);
/** Deduplicates in-flight promises. */
function withDedupe(fn, { enabled = true, id }) {
	if (!enabled || !id) return fn();
	if (promiseCache.get(id)) return promiseCache.get(id);
	const promise = fn().finally(() => promiseCache.delete(id));
	promiseCache.set(id, promise);
	return promise;
}
//#endregion
//#region node_modules/viem/_esm/utils/buildRequest.js
function buildRequest(request, options = {}) {
	return async (args, overrideOptions = {}) => {
		const { dedupe = false, methods, retryDelay = 150, retryCount = 3, signal, uid } = {
			...options,
			...overrideOptions
		};
		const { method } = args;
		if (methods?.exclude?.includes(method)) throw new MethodNotSupportedRpcError(/* @__PURE__ */ new Error("method not supported"), { method });
		if (methods?.include && !methods.include.includes(method)) throw new MethodNotSupportedRpcError(/* @__PURE__ */ new Error("method not supported"), { method });
		if (signal?.aborted) throw getAbortError(signal);
		return withDedupe(() => withRetry(async () => {
			try {
				return await request(args, signal ? { signal } : void 0);
			} catch (err_) {
				if (signal?.aborted) throw getAbortError(signal);
				if (isAbortError(err_)) throw err_;
				const err = err_;
				switch (err.code) {
					case ParseRpcError.code: throw new ParseRpcError(err);
					case InvalidRequestRpcError.code: throw new InvalidRequestRpcError(err);
					case MethodNotFoundRpcError.code: throw new MethodNotFoundRpcError(err, { method: args.method });
					case InvalidParamsRpcError.code: throw new InvalidParamsRpcError(err);
					case InternalRpcError.code: throw new InternalRpcError(err);
					case InvalidInputRpcError.code: throw new InvalidInputRpcError(err);
					case ResourceNotFoundRpcError.code: throw new ResourceNotFoundRpcError(err);
					case ResourceUnavailableRpcError.code: throw new ResourceUnavailableRpcError(err);
					case TransactionRejectedRpcError.code: throw new TransactionRejectedRpcError(err);
					case MethodNotSupportedRpcError.code: throw new MethodNotSupportedRpcError(err, { method: args.method });
					case LimitExceededRpcError.code: throw new LimitExceededRpcError(err);
					case JsonRpcVersionUnsupportedError.code: throw new JsonRpcVersionUnsupportedError(err);
					case UserRejectedRequestError.code: throw new UserRejectedRequestError(err);
					case UnauthorizedProviderError.code: throw new UnauthorizedProviderError(err);
					case UnsupportedProviderMethodError.code: throw new UnsupportedProviderMethodError(err);
					case ProviderDisconnectedError.code: throw new ProviderDisconnectedError(err);
					case ChainDisconnectedError.code: throw new ChainDisconnectedError(err);
					case SwitchChainError.code: throw new SwitchChainError(err);
					case UnsupportedNonOptionalCapabilityError.code: throw new UnsupportedNonOptionalCapabilityError(err);
					case UnsupportedChainIdError.code: throw new UnsupportedChainIdError(err);
					case DuplicateIdError.code: throw new DuplicateIdError(err);
					case UnknownBundleIdError.code: throw new UnknownBundleIdError(err);
					case BundleTooLargeError.code: throw new BundleTooLargeError(err);
					case AtomicReadyWalletRejectedUpgradeError.code: throw new AtomicReadyWalletRejectedUpgradeError(err);
					case AtomicityNotSupportedError.code: throw new AtomicityNotSupportedError(err);
					case 5e3: throw new UserRejectedRequestError(err);
					case WalletConnectSessionSettlementError.code: throw new WalletConnectSessionSettlementError(err);
					default:
						if (err_ instanceof BaseError) throw err_;
						throw new UnknownRpcError(err);
				}
			}
		}, {
			delay: ({ count, error }) => {
				const retryAfter = getHttpError(error)?.headers?.get("Retry-After");
				if (retryAfter) {
					const seconds = Number.parseInt(retryAfter, 10);
					if (!Number.isNaN(seconds)) return seconds * 1e3;
					const delay = Date.parse(retryAfter) - Date.now();
					if (delay > 0) return delay;
				}
				return ~~(1 << count) * retryDelay;
			},
			retryCount,
			signal,
			shouldRetry: ({ error }) => shouldRetry(error)
		}), {
			enabled: dedupe,
			id: dedupe ? hashString(`${uid}.${stringify(args)}`) : void 0
		});
	};
}
/** @internal */
function shouldRetry(error) {
	if (isAbortError(error)) return false;
	const status = getHttpError(error)?.status;
	if ("code" in error && typeof error.code === "number") {
		if (error.code === -1) return true;
		if (error.code === LimitExceededRpcError.code) return true;
		if (error.code === InternalRpcError.code) return true;
		if (error.code === 429) return true;
		if (error.code === -32007) return true;
		if (error.code === MethodNotFoundRpcError.code) return false;
		if (error.code === MethodNotSupportedRpcError.code) return false;
		if (!status) return false;
	}
	if (status) {
		if (status === 403) return true;
		if (status === 408) return true;
		if (status === 413) return true;
		if (status === 429) return true;
		if (status === 500) return true;
		if (status === 502) return true;
		if (status === 503) return true;
		if (status === 504) return true;
		return false;
	}
	return true;
}
/** Returns the error in the cause chain that carries the HTTP response. */
function getHttpError(error) {
	if (!(error instanceof BaseError)) return void 0;
	return error.walk((err) => err instanceof HttpRequestError || err instanceof RpcRequestError);
}
/** @internal cyrb53 – fast, non-cryptographic 53-bit string hash */
function hashString(str, seed = 0) {
	let h1 = 3735928559 ^ seed;
	let h2 = 1103547991 ^ seed;
	for (let i = 0; i < str.length; i++) {
		const ch = str.charCodeAt(i);
		h1 = Math.imul(h1 ^ ch, 2654435761);
		h2 = Math.imul(h2 ^ ch, 1597334677);
	}
	h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507);
	h1 ^= Math.imul(h2 ^ h2 >>> 16, 3266489909);
	h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507);
	h2 ^= Math.imul(h1 ^ h1 >>> 16, 3266489909);
	return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
//#endregion
//#region node_modules/viem/_esm/utils/chain/defineChain.js
function defineChain(chain) {
	const chainInstance = {
		formatters: void 0,
		fees: void 0,
		serializers: void 0,
		...chain
	};
	function extend(base) {
		return (fnOrExtended) => {
			const properties = typeof fnOrExtended === "function" ? fnOrExtended(base) : fnOrExtended;
			const combined = {
				...base,
				...properties
			};
			return Object.assign(combined, { extend: extend(combined) });
		};
	}
	return Object.assign(chainInstance, { extend: extend(chainInstance) });
}
//#endregion
//#region node_modules/viem/_esm/utils/encoding/fromRlp.js
var rlpDepthLimit = 1024;
function fromRlp(value, to = "hex") {
	const cursor = createCursor((() => {
		if (typeof value === "string") {
			if (value.length > 3 && value.length % 2 !== 0) throw new InvalidHexValueError(value);
			return hexToBytes(value);
		}
		return value;
	})(), { recursiveReadLimit: Number.POSITIVE_INFINITY });
	const result = fromRlpCursor(cursor, to);
	if (cursor.position < cursor.bytes.length) throw new RlpTrailingBytesError({ count: cursor.bytes.length - cursor.position });
	return result;
}
function fromRlpCursor(cursor, to = "hex", recursiveDepth = 0) {
	if (recursiveDepth >= rlpDepthLimit) throw new RlpDepthLimitExceededError({ limit: rlpDepthLimit });
	if (cursor.bytes.length === 0) return to === "hex" ? bytesToHex(cursor.bytes) : cursor.bytes;
	const prefix = cursor.readByte();
	if (prefix < 128) cursor.decrementPosition(1);
	if (prefix < 192) {
		const length = readLength(cursor, prefix, 128);
		const bytes = cursor.readBytes(length);
		if (prefix >= 128 && length === 1 && bytes[0] < 128) throw new RlpNonCanonicalError({ reason: "single byte below `0x80` has a length prefix" });
		return to === "hex" ? bytesToHex(bytes) : bytes;
	}
	return readList(cursor, readLength(cursor, prefix, 192), to, recursiveDepth + 1);
}
function readLength(cursor, prefix, offset) {
	if (offset === 128 && prefix < 128) return 1;
	if (prefix <= offset + 55) return prefix - offset;
	if (prefix === offset + 55 + 1) {
		const length = cursor.readUint8();
		if (length <= 55) throw nonCanonicalLengthError(length);
		return length;
	}
	if (prefix === offset + 55 + 2) {
		const length = cursor.readUint16();
		if (length <= 255) throw nonCanonicalLengthError(length);
		return length;
	}
	if (prefix === offset + 55 + 3) {
		const length = cursor.readUint24();
		if (length <= 65535) throw nonCanonicalLengthError(length);
		return length;
	}
	if (prefix === offset + 55 + 4) {
		const length = cursor.readUint32();
		if (length <= 16777215) throw nonCanonicalLengthError(length);
		return length;
	}
	throw new BaseError("Invalid RLP prefix");
}
function nonCanonicalLengthError(length) {
	return new RlpNonCanonicalError({ reason: `length \`${length}\` does not use the shortest length prefix` });
}
function readList(cursor, length, to, recursiveDepth) {
	const position = cursor.position;
	const value = [];
	while (cursor.position - position < length) value.push(fromRlpCursor(cursor, to, recursiveDepth));
	if (cursor.position - position !== length) throw new RlpListBoundaryExceededError({
		consumed: cursor.position - position,
		declared: length
	});
	return value;
}
//#endregion
//#region node_modules/viem/_esm/utils/hash/isHash.js
function isHash(hash) {
	return isHex(hash) && hash.length === 66;
}
//#endregion
//#region node_modules/viem/_esm/utils/rpc/id.js
function createIdStore() {
	return {
		current: 0,
		take() {
			return this.current++;
		},
		reset() {
			this.current = 0;
		}
	};
}
var idCache = /*#__PURE__*/ createIdStore();
//#endregion
//#region node_modules/viem/_esm/utils/rpc/http.js
var defaultMaxResponseBodySize = 10485760;
/**
* Rejection of a request that timed out. Replaced by a `TimeoutError`, which
* serializes the request body, only once a request actually times out.
*/
var timedOut = /*#__PURE__*/ new Error("timed out");
function getHttpRpcClient(url_, options = {}) {
	const { url, headers: headers_url } = parseUrl(url_);
	return { async request(params) {
		const { body, fetchFn = options.fetchFn ?? fetch, maxResponseBodySize = options.maxResponseBodySize ?? defaultMaxResponseBodySize, onRequest = options.onRequest, onResponse = options.onResponse, timeout = options.timeout ?? 1e4 } = params;
		const fetchOptions = {
			...options.fetchOptions ?? {},
			...params.fetchOptions ?? {}
		};
		const { headers, method, signal: signal_ } = fetchOptions;
		try {
			const { response, responseBody } = await withTimeout(async ({ signal: timeoutSignal }) => {
				const { signal, cleanup } = anySignal([signal_, timeout > 0 ? timeoutSignal : null]);
				try {
					const headers_ = {};
					for (const init of [
						headers_url,
						{ "Content-Type": "application/json" },
						headers
					]) new Headers(init).forEach((value, key) => {
						headers_[key] = value;
					});
					const init = {
						...fetchOptions,
						body: Array.isArray(body) ? stringify(body.map((body) => ({
							jsonrpc: "2.0",
							id: body.id ?? idCache.take(),
							...body
						}))) : stringify({
							jsonrpc: "2.0",
							id: body.id ?? idCache.take(),
							...body
						}),
						headers: headers_,
						method: method || "POST",
						signal
					};
					const args = (onRequest && await onRequest(new Request(url, init), init)) ?? {
						...init,
						url
					};
					const response = await fetchFn(args.url ?? url, args);
					if (onResponse) await onResponse(response);
					return {
						response,
						responseBody: await readResponseBody(response, { maxResponseBodySize })
					};
				} finally {
					cleanup();
				}
			}, {
				errorInstance: timedOut,
				timeout,
				signal: true
			});
			let data;
			if (response.headers.get("Content-Type")?.startsWith("application/json")) data = JSON.parse(responseBody);
			else {
				data = responseBody;
				try {
					data = JSON.parse(data || "{}");
				} catch (err) {
					if (response.ok) throw err;
					data = { error: data };
				}
			}
			const error = Array.isArray(body) && Array.isArray(data) && data.length === 1 ? data[0] : data;
			if (!response.ok) {
				if (isRpcError(error)) throw new RpcRequestError({
					body,
					error: error.error,
					headers: response.headers,
					status: response.status,
					url
				});
				throw new HttpRequestError({
					body,
					details: stringify(data.error) || response.statusText,
					headers: response.headers,
					status: response.status,
					url
				});
			}
			if (!Array.isArray(body) || !body.length) return data;
			if (Array.isArray(data) && data.length >= body.length) return data;
			if (!isRpcError(error)) throw new Error(`Expected ${body.length} responses to batch request.`);
			return body.map(() => error);
		} catch (err) {
			if (signal_?.aborted) throw getAbortError(signal_);
			if (err === timedOut) throw new TimeoutError({
				body,
				url
			});
			if (isAbortError(err)) throw err;
			if (err instanceof HttpRequestError) throw err;
			if (err instanceof ResponseBodyTooLargeError) throw err;
			if (err instanceof RpcRequestError) throw err;
			if (err instanceof TimeoutError) throw err;
			throw new HttpRequestError({
				body,
				cause: err,
				url
			});
		}
	} };
}
function isRpcError(data) {
	return typeof data?.error?.code === "number" && typeof data?.error?.message === "string";
}
/** @internal */
function parseUrl(url_) {
	try {
		const url = new URL(url_);
		const result = (() => {
			if (url.username) {
				const credentials = `${decodeURIComponent(url.username)}:${decodeURIComponent(url.password)}`;
				url.username = "";
				url.password = "";
				return {
					url: url.toString(),
					headers: { Authorization: `Basic ${btoa(credentials)}` }
				};
			}
		})();
		return {
			url: url.toString(),
			...result
		};
	} catch {
		return { url: url_ };
	}
}
//#endregion
//#region node_modules/viem/_esm/constants/strings.js
var presignMessagePrefix = "Ethereum Signed Message:\n";
//#endregion
//#region node_modules/viem/_esm/utils/signature/toPrefixedMessage.js
function toPrefixedMessage(message_) {
	const message = (() => {
		if (typeof message_ === "string") return stringToHex(message_);
		if (typeof message_.raw === "string") return message_.raw;
		return bytesToHex(message_.raw);
	})();
	return concat([stringToHex(`${presignMessagePrefix}${size$1(message)}`), message]);
}
//#endregion
//#region node_modules/viem/_esm/utils/signature/hashMessage.js
function hashMessage(message, to_) {
	return keccak256(toPrefixedMessage(message), to_);
}
//#endregion
//#region node_modules/viem/_esm/errors/typedData.js
var InvalidDomainError = class extends BaseError {
	constructor({ domain }) {
		super(`Invalid domain "${stringify(domain)}".`, {
			metaMessages: ["Must be a valid EIP-712 domain."],
			name: "InvalidDomainError"
		});
	}
};
var InvalidPrimaryTypeError = class extends BaseError {
	constructor({ primaryType, types }) {
		super(`Invalid primary type \`${primaryType}\` must be one of \`${JSON.stringify(Object.keys(types))}\`.`, {
			docsPath: "/api/glossary/Errors#typeddatainvalidprimarytypeerror",
			metaMessages: ["Check that the primary type is a key in `types`."],
			name: "InvalidPrimaryTypeError"
		});
	}
};
var InvalidStructTypeError = class extends BaseError {
	constructor({ type }) {
		super(`Struct type "${type}" is invalid.`, {
			metaMessages: ["Struct type must contain only letters, digits, \"_\", \"$\" and \":\", and must not be a Solidity type."],
			name: "InvalidStructTypeError"
		});
	}
};
var InvalidTypedDataTypeError = class extends BaseError {
	constructor({ type }) {
		const isAlias = /^u?int(\[[0-9]*\])*$/.test(type);
		super(`Type "${type}" is not a valid EIP-712 type.`, {
			metaMessages: isAlias ? [`Use "${type.replace(/^(u?int)/, "$&256")}" instead.`] : void 0,
			name: "InvalidTypedDataTypeError"
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/utils/typedData.js
function serializeTypedData(parameters) {
	const { domain: domain_, message: message_, primaryType, types } = parameters;
	const normalizeData = (struct, data_) => {
		const data = { ...data_ };
		for (const param of struct) {
			const { name, type } = param;
			if (type === "address") data[name] = data[name].toLowerCase();
		}
		return data;
	};
	return stringify({
		domain: (() => {
			if (!types.EIP712Domain) return {};
			if (!domain_) return {};
			return normalizeData(types.EIP712Domain, domain_);
		})(),
		message: (() => {
			if (primaryType === "EIP712Domain") return void 0;
			return normalizeData(types[primaryType], message_);
		})(),
		primaryType,
		types
	});
}
function validateTypedData(parameters) {
	const { domain, message, primaryType, types } = parameters;
	const validateData = (struct, data) => {
		for (const param of struct) {
			const { name, type } = param;
			const value = data[name];
			const integerMatch = type.match(integerRegex);
			if (integerMatch && (typeof value === "number" || typeof value === "bigint")) {
				const [_type, base, size_] = integerMatch;
				numberToHex(value, {
					signed: base === "int",
					size: Number.parseInt(size_, 10) / 8
				});
			}
			if (type === "address" && typeof value === "string" && !isAddress(value)) throw new InvalidAddressError({ address: value });
			const bytesMatch = type.match(bytesRegex);
			if (bytesMatch) {
				const [_type, size_] = bytesMatch;
				if (size_ && size$1(value) !== Number.parseInt(size_, 10)) throw new BytesSizeMismatchError({
					expectedSize: Number.parseInt(size_, 10),
					givenSize: size$1(value)
				});
			}
			if (Object.hasOwn(types, type)) validateData(types[type], value);
		}
	};
	for (const type of Object.keys(types)) validateReference(type);
	for (const struct of Object.values(types)) for (const field of struct ?? []) validateField(field.type, types);
	if (types.EIP712Domain && domain) {
		if (typeof domain !== "object") throw new InvalidDomainError({ domain });
		validateData(types.EIP712Domain, domain);
	}
	if (primaryType !== "EIP712Domain") {
		if (types[primaryType]) validateData(types[primaryType], message);
		else throw new InvalidPrimaryTypeError({
			primaryType,
			types
		});
	}
}
function getTypesForEIP712Domain({ domain }) {
	return [
		domain?.name != null && {
			name: "name",
			type: "string"
		},
		domain?.version != null && {
			name: "version",
			type: "string"
		},
		domain?.chainId != null && {
			name: "chainId",
			type: "uint256"
		},
		domain?.verifyingContract != null && {
			name: "verifyingContract",
			type: "address"
		},
		domain?.salt != null && {
			name: "salt",
			type: "bytes32"
		}
	].filter(Boolean);
}
/** @internal */
function validateField(type, types) {
	const baseType = type.replace(/(\[[0-9]*\])+$/, "");
	if (baseType === "int" || baseType === "uint") throw new InvalidTypedDataTypeError({ type });
	if (!Object.hasOwn(types, baseType) && !isSolidityType(baseType)) throw new InvalidTypedDataTypeError({ type });
}
/** @internal */
function isSolidityType(type) {
	return type === "address" || type === "bool" || type === "string" || bytesRegex.test(type) || integerRegex.test(type);
}
/** @internal */
function validateReference(type) {
	if (!/^[A-Za-z0-9_$:]+$/.test(type) || type === "address" || type === "bool" || type === "string" || /^(u?int|bytes)[0-9]*$/.test(type)) throw new InvalidStructTypeError({ type });
}
//#endregion
//#region node_modules/viem/_esm/utils/signature/hashTypedData.js
function hashTypedData(parameters) {
	const { domain = {}, message, primaryType } = parameters;
	const types = {
		EIP712Domain: getTypesForEIP712Domain({ domain }),
		...parameters.types
	};
	validateTypedData({
		domain,
		message,
		primaryType,
		types
	});
	const parts = ["0x1901"];
	if (domain) parts.push(hashDomain({
		domain,
		types
	}));
	if (primaryType !== "EIP712Domain") parts.push(hashStruct({
		data: message,
		primaryType,
		types
	}));
	return keccak256(concat(parts));
}
function hashDomain({ domain, types }) {
	return hashStruct({
		data: domain,
		primaryType: "EIP712Domain",
		types
	});
}
function hashStruct({ data, primaryType, types }) {
	return keccak256(encodeData({
		data,
		primaryType,
		types
	}));
}
function encodeData({ data, primaryType, types }) {
	const encodedTypes = [{ type: "bytes32" }];
	const encodedValues = [hashType({
		primaryType,
		types
	})];
	for (const field of types[primaryType]) {
		const [type, value] = encodeField({
			types,
			name: field.name,
			type: field.type,
			value: data[field.name]
		});
		encodedTypes.push(type);
		encodedValues.push(value);
	}
	return encodeAbiParameters(encodedTypes, encodedValues);
}
function hashType({ primaryType, types }) {
	return keccak256(toHex(encodeType({
		primaryType,
		types
	})));
}
function encodeType({ primaryType, types }) {
	let result = "";
	const unsortedDeps = findTypeDependencies({
		primaryType,
		types
	});
	unsortedDeps.delete(primaryType);
	const deps = [primaryType, ...Array.from(unsortedDeps).sort()];
	for (const type of deps) result += `${type}(${types[type].map(({ name, type: t }) => `${t} ${name}`).join(",")})`;
	return result;
}
function findTypeDependencies({ primaryType: primaryType_, types }, results = /* @__PURE__ */ new Set()) {
	const primaryType = primaryType_.replace(/(\[[0-9]*\])+$/, "");
	if (results.has(primaryType) || types[primaryType] === void 0) return results;
	results.add(primaryType);
	for (const field of types[primaryType]) findTypeDependencies({
		primaryType: field.type,
		types
	}, results);
	return results;
}
function encodeField({ types, name, type, value }) {
	if (types[type] !== void 0) return [{ type: "bytes32" }, keccak256(encodeData({
		data: value,
		primaryType: type,
		types
	}))];
	if (type === "bytes") return [{ type: "bytes32" }, keccak256(value)];
	if (type === "string") return [{ type: "bytes32" }, keccak256(toHex(value))];
	if (type.lastIndexOf("]") === type.length - 1) {
		const parsedType = type.slice(0, type.lastIndexOf("["));
		const typeValuePairs = value.map((item) => encodeField({
			name,
			type: parsedType,
			types,
			value: item
		}));
		return [{ type: "bytes32" }, keccak256(encodeAbiParameters(typeValuePairs.map(([t]) => t), typeValuePairs.map(([, v]) => v)))];
	}
	return [{ type }, value];
}
//#endregion
//#region node_modules/viem/_esm/utils/unit/formatUnits.js
/**
*  Divides a number by a given exponent of base 10 (10exponent), and formats it into a string representation of the number..
*
* - Docs: https://viem.sh/docs/utilities/formatUnits
*
* @example
* import { formatUnits } from 'viem'
*
* formatUnits(420000000000n, 9)
* // '420'
*/
function formatUnits(value, decimals) {
	return format(value, decimals);
}
//#endregion
//#region node_modules/viem/_esm/utils/unit/parseUnits.js
/**
* Multiplies a string representation of a number by a given exponent of base 10 (10exponent).
*
* - Docs: https://viem.sh/docs/utilities/parseUnits
*
* @example
* import { parseUnits } from 'viem'
*
* parseUnits('420', 9)
* // 420000000000n
*/
function parseUnits(value, decimals) {
	return from(value, decimals);
}
//#endregion
//#region node_modules/viem/_esm/actions/public/getTransaction.js
/**
* Returns information about a [Transaction](https://viem.sh/docs/glossary/terms#transaction) given a hash or block identifier.
*
* - Docs: https://viem.sh/docs/actions/public/getTransaction
* - Example: https://stackblitz.com/github/wevm/viem/tree/main/examples/transactions_fetching-transactions
* - JSON-RPC Methods: [`eth_getTransactionByHash`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_getTransactionByHash)
*
* @param client - Client to use
* @param parameters - {@link GetTransactionParameters}
* @returns The transaction information. {@link GetTransactionReturnType}
*
* @example
* import { createPublicClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { getTransaction } from 'viem/public'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const transaction = await getTransaction(client, {
*   hash: '0x4ca7ee652d57678f26e887c149ab0735f41de37bcad58c9f6d3ed5824f15b74d',
* })
*/
async function getTransaction(client, { blockHash, blockNumber, blockTag: blockTag_, hash, index, sender, nonce }) {
	const blockTag = blockTag_ || "latest";
	const blockNumberHex = blockNumber !== void 0 ? numberToHex(blockNumber) : void 0;
	let transaction = null;
	if (hash) transaction = await client.request({
		method: "eth_getTransactionByHash",
		params: [hash]
	}, { dedupe: true });
	else if (blockHash) transaction = await client.request({
		method: "eth_getTransactionByBlockHashAndIndex",
		params: [blockHash, numberToHex(index)]
	}, { dedupe: true });
	else if ((blockNumberHex || blockTag) && typeof index === "number") transaction = await client.request({
		method: "eth_getTransactionByBlockNumberAndIndex",
		params: [blockNumberHex || blockTag, numberToHex(index)]
	}, { dedupe: Boolean(blockNumberHex) });
	else if (sender && typeof nonce === "number") transaction = await client.request({
		method: "eth_getTransactionBySenderAndNonce",
		params: [sender, numberToHex(nonce)]
	}, { dedupe: true });
	if (!transaction) throw new TransactionNotFoundError({
		blockHash,
		blockNumber,
		blockTag,
		hash,
		index
	});
	return (client.chain?.formatters?.transaction?.format || formatTransaction)(transaction, "getTransaction");
}
//#endregion
//#region node_modules/viem/_esm/actions/public/getTransactionReceipt.js
/**
* Returns the [Transaction Receipt](https://viem.sh/docs/glossary/terms#transaction-receipt) given a [Transaction](https://viem.sh/docs/glossary/terms#transaction) hash.
*
* - Docs: https://viem.sh/docs/actions/public/getTransactionReceipt
* - Example: https://stackblitz.com/github/wevm/viem/tree/main/examples/transactions_fetching-transactions
* - JSON-RPC Methods: [`eth_getTransactionReceipt`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_gettransactionreceipt)
*
* @param client - Client to use
* @param parameters - {@link GetTransactionReceiptParameters}
* @returns The transaction receipt. {@link GetTransactionReceiptReturnType}
*
* @example
* import { createPublicClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { getTransactionReceipt } from 'viem/public'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const transactionReceipt = await getTransactionReceipt(client, {
*   hash: '0x4ca7ee652d57678f26e887c149ab0735f41de37bcad58c9f6d3ed5824f15b74d',
* })
*/
async function getTransactionReceipt(client, { hash }) {
	const receipt = await client.request({
		method: "eth_getTransactionReceipt",
		params: [hash]
	}, { dedupe: true });
	if (!receipt) throw new TransactionReceiptNotFoundError({ hash });
	return (client.chain?.formatters?.transactionReceipt?.format || formatTransactionReceipt)(receipt, "getTransactionReceipt");
}
//#endregion
//#region node_modules/viem/_esm/utils/signature/serializeSignature.js
/**
* @description Converts a signature into hex format.
*
* @param signature The signature to convert.
* @returns The signature in hex format.
*
* @example
* serializeSignature({
*   r: '0x6e100a352ec6ad1b70802290e18aeed190704973570f3b8ed42cb9808e2ea6bf',
*   s: '0x4a90a229a244495b41890987806fcbd2d5d23fc0dbe5f5256c2613c039d76db8',
*   yParity: 1
* })
* // "0x6e100a352ec6ad1b70802290e18aeed190704973570f3b8ed42cb9808e2ea6bf4a90a229a244495b41890987806fcbd2d5d23fc0dbe5f5256c2613c039d76db81c"
*/
function serializeSignature({ r, s, to = "hex", v, yParity }) {
	const yParity_ = (() => {
		if (yParity === 0 || yParity === 1) return yParity;
		if (v && (v === 27n || v === 28n || v >= 35n)) return v % 2n === 0n ? 1 : 0;
		throw new Error("Invalid `v` or `yParity` value");
	})();
	const signature = `0x${new secp256k1.Signature(hexToBigInt(r), hexToBigInt(s)).toCompactHex()}${yParity_ === 0 ? "1b" : "1c"}`;
	if (to === "hex") return signature;
	return hexToBytes(signature);
}
//#endregion
//#region node_modules/viem/_esm/actions/public/watchBlockNumber.js
/**
* Watches and returns incoming block numbers.
*
* - Docs: https://viem.sh/docs/actions/public/watchBlockNumber
* - Examples: https://stackblitz.com/github/wevm/viem/tree/main/examples/blocks_watching-blocks
* - JSON-RPC Methods:
*   - When `poll: true`, calls [`eth_blockNumber`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_blocknumber) on a polling interval.
*   - When `poll: false` & WebSocket Transport, uses a WebSocket subscription via [`eth_subscribe`](https://docs.alchemy.com/reference/eth-subscribe-polygon) and the `"newHeads"` event.
*
* @param client - Client to use
* @param parameters - {@link WatchBlockNumberParameters}
* @returns A function that can be invoked to stop watching for new block numbers. {@link WatchBlockNumberReturnType}
*
* @example
* import { createPublicClient, watchBlockNumber, http } from 'viem'
* import { mainnet } from 'viem/chains'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const unwatch = watchBlockNumber(client, {
*   onBlockNumber: (blockNumber) => console.log(blockNumber),
* })
*/
function watchBlockNumber(client, { emitOnBegin = false, emitMissed: emitMissed_, onBlockNumber, onError, poll: poll_, pollingInterval = client.pollingInterval }) {
	const enablePolling = (() => {
		if (typeof poll_ !== "undefined") return poll_;
		return shouldPoll(client);
	})();
	const blockTime = client.chain?.blockTime;
	const emitMissed = emitMissed_ ?? (blockTime !== void 0 && pollingInterval > blockTime / 2);
	let prevBlockNumber;
	const pollBlockNumber = () => {
		return observe(stringify([
			"watchBlockNumber",
			client.uid,
			emitOnBegin,
			emitMissed,
			pollingInterval
		]), {
			onBlockNumber,
			onError
		}, (emit) => poll(async () => {
			try {
				const blockNumber = await getAction(client, getBlockNumber, "getBlockNumber")({ cacheTime: 0 });
				if (prevBlockNumber !== void 0) {
					if (blockNumber === prevBlockNumber) return;
					if (blockNumber - prevBlockNumber > 1 && emitMissed) for (let i = prevBlockNumber + 1n; i < blockNumber; i++) {
						emit.onBlockNumber(i, prevBlockNumber);
						prevBlockNumber = i;
					}
				}
				if (prevBlockNumber === void 0 || blockNumber > prevBlockNumber) {
					emit.onBlockNumber(blockNumber, prevBlockNumber);
					prevBlockNumber = blockNumber;
				}
			} catch (err) {
				emit.onError?.(err);
			}
		}, {
			emitOnBegin,
			interval: pollingInterval
		}));
	};
	const subscribeBlockNumber = () => {
		return observe(stringify([
			"watchBlockNumber",
			client.uid,
			emitOnBegin,
			emitMissed
		]), {
			onBlockNumber,
			onError
		}, (emit) => {
			let active = true;
			let unsubscribe = () => active = false;
			(async () => {
				try {
					const { unsubscribe: unsubscribe_ } = await getSubscriptionTransport(client).subscribe({
						params: ["newHeads"],
						onData(data) {
							if (!active) return;
							const blockNumber = hexToBigInt(data.result?.number);
							emit.onBlockNumber(blockNumber, prevBlockNumber);
							prevBlockNumber = blockNumber;
						},
						onError(error) {
							emit.onError?.(error);
						}
					});
					unsubscribe = unsubscribe_;
					if (!active) unsubscribe();
				} catch (err) {
					onError?.(err);
				}
			})();
			return () => unsubscribe();
		});
	};
	return enablePolling ? pollBlockNumber() : subscribeBlockNumber();
}
//#endregion
//#region node_modules/viem/_esm/actions/public/waitForTransactionReceipt.js
/**
* Waits for the [Transaction](https://viem.sh/docs/glossary/terms#transaction) to be included on a [Block](https://viem.sh/docs/glossary/terms#block) (one confirmation), and then returns the [Transaction Receipt](https://viem.sh/docs/glossary/terms#transaction-receipt).
*
* - Docs: https://viem.sh/docs/actions/public/waitForTransactionReceipt
* - Example: https://stackblitz.com/github/wevm/viem/tree/main/examples/transactions_sending-transactions
* - JSON-RPC Methods:
*   - Polls [`eth_getTransactionReceipt`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_getTransactionReceipt) on each block until it has been processed.
*   - If a Transaction has been replaced:
*     - Calls [`eth_getBlockByNumber`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_getblockbynumber) and extracts the transactions
*     - Checks if one of the Transactions is a replacement
*     - If so, calls [`eth_getTransactionReceipt`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_getTransactionReceipt).
*   - If the Transaction is not found and `replacement` is provided:
*     - Calls `eth_getTransactionBySenderAndNonce` to find the Transaction in its nonce slot
*     - If it is a replacement, calls [`eth_getTransactionReceipt`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_getTransactionReceipt).
*
* The `waitForTransactionReceipt` action additionally supports Replacement detection (e.g. sped up Transactions).
*
* Transactions can be replaced when a user modifies their transaction in their wallet (to speed up or cancel). Transactions are replaced when they are sent from the same nonce.
*
* There are 3 types of Transaction Replacement reasons:
*
* - `repriced`: The gas price has been modified (e.g. different `maxFeePerGas`)
* - `cancelled`: The Transaction has been cancelled (e.g. `value === 0n`)
* - `replaced`: The Transaction has been replaced (e.g. different `value` or `data`)
*
* @param client - Client to use
* @param parameters - {@link WaitForTransactionReceiptParameters}
* @returns The transaction receipt. {@link WaitForTransactionReceiptReturnType}
*
* @example
* import { createPublicClient, waitForTransactionReceipt, http } from 'viem'
* import { mainnet } from 'viem/chains'
*
* const client = createPublicClient({
*   chain: mainnet,
*   transport: http(),
* })
* const transactionReceipt = await waitForTransactionReceipt(client, {
*   hash: '0x4ca7ee652d57678f26e887c149ab0735f41de37bcad58c9f6d3ed5824f15b74d',
* })
*/
async function waitForTransactionReceipt(client, parameters) {
	const { checkReplacement = client.chain?.supportsTransactionReplacementDetection ?? true, confirmations = 1, hash, onReplaced, retryCount = 6, retryDelay = ({ count }) => ~~(1 << count) * 200, signal, timeout = 18e4 } = parameters;
	if (signal?.aborted) throw getAbortError(signal);
	const replacement = client.chain?.transactionReplacement?.getKey ? void 0 : parameters.replacement;
	const getReplacementKey = (transaction) => client.chain?.transactionReplacement?.getKey?.(transaction) ?? String(transaction.nonce);
	const pollingInterval = (() => {
		if (parameters.pollingInterval) return parameters.pollingInterval;
		if (client.chain?.experimental_preconfirmationTime) return client.chain.experimental_preconfirmationTime;
		return client.pollingInterval;
	})();
	const observerId = stringify([
		"waitForTransactionReceipt",
		client.uid,
		hash,
		{
			checkReplacement,
			confirmations,
			pollingInterval,
			replacement,
			retryCount,
			signal: signal ? uid() : void 0,
			timeout
		}
	]);
	let transaction;
	let receipt;
	let replacementResponse;
	let retrying = false;
	let latest;
	let _unobserve;
	let _unwatch;
	const { promise, resolve, reject } = withResolvers();
	const timer = timeout ? setTimeout(() => {
		_unwatch?.();
		_unobserve?.();
		latest = void 0;
		reject(new WaitForTransactionReceiptTimeoutError({ hash }));
	}, timeout) : void 0;
	const onAbort = () => {
		clearTimeout(timer);
		_unwatch?.();
		_unobserve?.();
		reject(getAbortError(signal));
	};
	signal?.addEventListener("abort", onAbort, { once: true });
	_unobserve = observe(observerId, {
		onReplaced,
		resolve,
		reject
	}, async (emit) => {
		receipt = await getAction(client, getTransactionReceipt, "getTransactionReceipt")({ hash }).catch(() => void 0);
		if (signal?.aborted) return;
		if (receipt && confirmations <= 1) {
			clearTimeout(timer);
			emit.resolve(receipt);
			_unobserve?.();
			return;
		}
		const handleBlock = async (blockNumber_) => {
			const done = (fn) => {
				latest = void 0;
				clearTimeout(timer);
				_unwatch?.();
				fn();
				_unobserve?.();
			};
			let blockNumber = blockNumber_;
			try {
				if (receipt) {
					if (confirmations > 1 && (!receipt.blockNumber || blockNumber - receipt.blockNumber + 1n < confirmations)) return;
					const receipt_ = await getAction(client, getTransactionReceipt, "getTransactionReceipt")({ hash: receipt.transactionHash }).catch((error) => error instanceof TransactionReceiptNotFoundError ? null : void 0);
					if (receipt_ === void 0) return;
					if (!receipt_) {
						receipt = void 0;
						if (!replacementResponse) transaction = void 0;
						replacementResponse = void 0;
						return;
					}
					receipt = receipt_;
					if (confirmations > 1 && (!receipt_.blockNumber || blockNumber - receipt_.blockNumber + 1n < confirmations)) return;
					const replacement = replacementResponse;
					if (replacement) {
						if (replacement.transaction.blockHash !== receipt_.blockHash) replacement.transaction = await getAction(client, getTransaction, "getTransaction")({ hash: receipt_.transactionHash });
						replacement.transactionReceipt = receipt_;
					}
					done(() => {
						if (replacement) emit.onReplaced?.(replacement);
						emit.resolve(receipt_);
					});
					return;
				}
				if (checkReplacement && !transaction) {
					retrying = true;
					await withRetry(async () => {
						transaction = await getAction(client, getTransaction, "getTransaction")({ hash });
						if (transaction.blockNumber) blockNumber = transaction.blockNumber;
					}, {
						delay: retryDelay,
						retryCount,
						signal,
						shouldRetry: ({ error }) => !(replacement && error instanceof TransactionNotFoundError)
					});
					retrying = false;
				}
				receipt = await getAction(client, getTransactionReceipt, "getTransactionReceipt")({ hash });
				if (confirmations > 1 && (!receipt.blockNumber || blockNumber - receipt.blockNumber + 1n < confirmations)) return;
				done(() => emit.resolve(receipt));
			} catch (err) {
				if (err instanceof TransactionNotFoundError || err instanceof TransactionReceiptNotFoundError) {
					retrying = false;
					const replaced = transaction ?? (checkReplacement && replacement ? {
						...replacement,
						hash: hash.toLowerCase()
					} : void 0);
					if (!replaced) return;
					if (replaced.blockNumber) return;
					try {
						if (!transaction) {
							retrying = true;
							const found = await getAction(client, getTransaction, "getTransaction")({
								nonce: replaced.nonce,
								sender: replaced.from
							}).catch((error) => {
								if (error instanceof MethodNotFoundRpcError || error instanceof MethodNotSupportedRpcError) transaction = replaced;
							});
							retrying = false;
							if (found?.hash.toLowerCase() === replaced.hash) {
								transaction = found;
								return;
							}
							if (found) {
								const replacementReceipt = await getAction(client, getTransactionReceipt, "getTransactionReceipt")({ hash: found.hash }).catch((error) => {
									if (error instanceof TransactionReceiptNotFoundError) return void 0;
									throw error;
								});
								if (!replacementReceipt) return;
								receipt = replacementReceipt;
								replacementResponse = {
									reason: client.chain?.transactionReplacement?.getReason?.({
										replaced,
										replacement: found
									}) ?? getReplacementReason(replaced, found),
									replacedTransaction: replaced,
									transaction: found,
									transactionReceipt: receipt
								};
								if (confirmations > 1 && (!receipt.blockNumber || blockNumber - receipt.blockNumber + 1n < confirmations)) return;
								done(() => {
									emit.onReplaced?.(replacementResponse);
									emit.resolve(receipt);
								});
								return;
							}
						}
						retrying = true;
						const block = await withRetry(() => getAction(client, getBlock, "getBlock")({
							blockNumber,
							includeTransactions: true
						}), {
							delay: retryDelay,
							retryCount,
							signal,
							shouldRetry: ({ error }) => error instanceof BlockNotFoundError
						});
						retrying = false;
						const replacedKey = getReplacementKey(replaced);
						const replacementTransaction = block.transactions.find((candidate) => isAddressEqual(candidate.from, replaced.from) && candidate.hash !== replaced.hash && getReplacementKey(candidate) === replacedKey);
						if (!replacementTransaction) return;
						receipt = await getAction(client, getTransactionReceipt, "getTransactionReceipt")({ hash: replacementTransaction.hash });
						replacementResponse = {
							reason: client.chain?.transactionReplacement?.getReason?.({
								replaced,
								replacement: replacementTransaction
							}) ?? getReplacementReason(replaced, replacementTransaction),
							replacedTransaction: replaced,
							transaction: replacementTransaction,
							transactionReceipt: receipt
						};
						if (confirmations > 1 && (!receipt.blockNumber || blockNumber - receipt.blockNumber + 1n < confirmations)) return;
						done(() => {
							emit.onReplaced?.(replacementResponse);
							emit.resolve(receipt);
						});
					} catch (err_) {
						done(() => emit.reject(err_));
					}
				} else done(() => emit.reject(err));
			}
		};
		_unwatch = getAction(client, watchBlockNumber, "watchBlockNumber")({
			emitMissed: true,
			emitOnBegin: true,
			poll: true,
			pollingInterval,
			async onBlockNumber(blockNumber) {
				latest = blockNumber;
				while (latest !== void 0 && !retrying) {
					const next = latest;
					latest = void 0;
					await handleBlock(next);
				}
			}
		});
	});
	return promise.finally(() => {
		signal?.removeEventListener("abort", onAbort);
		clearTimeout(timer);
		_unobserve?.();
	});
}
function getReplacementReason(replaced, replacement) {
	if ((replacement.to && replaced.to ? isAddressEqual(replacement.to, replaced.to) : replacement.to === replaced.to) && replacement.value === replaced.value && replacement.input === replaced.input) return "repriced";
	if (replacement.from === replacement.to && replacement.value === 0n) return "cancelled";
	return "replaced";
}
//#endregion
//#region node_modules/viem/_esm/actions/token/internal.js
/**
* Resolves a write amount to base units.
*
* @param amount - Base-unit amount, or formatted helper.
* @param decimals - Token decimals used to parse formatted amounts.
* @returns Amount in base units.
*/
function toBaseUnits(amount, decimals) {
	if (typeof amount === "bigint") return amount;
	const resolved = amount.decimals ?? decimals;
	return parseUnits(amount.formatted, requireTokenDecimals(resolved));
}
/**
* Requires resolved token decimals for parsing or formatting amounts.
*
* @param decimals - Token decimals.
* @returns Token decimals.
* @internal
*/
function requireTokenDecimals(decimals) {
	if (decimals === void 0) throw new Error("Token decimals are required. Pass `amount.decimals` or select a declared token.");
	return decimals;
}
/**
* Resolves the decimals used for formatting a write amount.
*
* @param amount - Base-unit amount, or formatted helper.
* @param decimals - Token decimals.
* @returns Token decimals, overridden by the formatted helper when present.
*/
function resolveAmountDecimals(amount, decimals) {
	if (typeof amount === "bigint") return decimals;
	return amount.decimals ?? decimals;
}
/**
* Resolves the token contract `address` and `decimals` from a `token`, which is
* either the symbol of a token declared on the client's `tokens` array or a
* contract `address`.
*
* When `token` is a declared symbol, the `address` and `decimals` are resolved
* from the Client's `tokens` array for the Client's `chain.id` (`decimals` can
* be overridden via the explicit `decimals`). When `token` is an address, its
* `decimals` is inferred from the Client's `tokens` array when the address
* matches a declared token, otherwise taken from the explicit `decimals`.
*
* @param client - Client.
* @param parameters - Parameters.
* @returns The resolved `address` and `decimals`.
*/
function resolveToken(client, parameters) {
	const { decimals, token } = parameters;
	const declared = findDeclaredToken(client, token);
	if (declared) return {
		address: declared.address,
		decimals: decimals ?? declared.decimals
	};
	if (isAddress(token, { strict: false })) return {
		address: token,
		decimals: decimals ?? inferDecimals(client, token)
	};
	throw new Error(`Token "${token}" is not a declared ERC-20 token on the client's \`tokens\` array (with an address for the client's chain), and is not a valid address.`);
}
/**
* Finds the declared token on the Client's `tokens` array matching `token`
* (either a token symbol or contract `address`), resolved to a {@link ResolvedToken}
* for the Client's `chain.id`. Returns `undefined` when no declared token
* matches, or the matching token has no address for the Client's chain.
*
* @param client - Client.
* @param token - Token symbol (declared on the client's `tokens` array) or contract address.
* @returns The matching resolved token config, or `undefined`.
*/
function findDeclaredToken(client, token) {
	const tokens = client.tokens;
	const chainId = client.chain?.id;
	if (!tokens || chainId === void 0) return void 0;
	const bySymbol = findTokenBySymbol(tokens, token);
	if (bySymbol) return resolveTokenForChain(bySymbol, chainId);
	if (isAddress(token, { strict: false })) for (const token_ of tokens) {
		const resolved = resolveTokenForChain(token_, chainId);
		if (resolved && isAddressEqual(resolved.address, token)) return resolved;
	}
}
/**
* Resolves a {@link Token} to a {@link ResolvedToken} for `chainId`, or
* `undefined` when the token has no address for `chainId`. @internal
*/
function resolveTokenForChain(token, chainId) {
	if (!token.addresses[chainId]) return void 0;
	return token(chainId);
}
/** Finds a {@link Token} by symbol (case-insensitively) on a `tokens` array. @internal */
function findTokenBySymbol(tokens, symbol) {
	const lowerSymbol = symbol.toLowerCase();
	for (const token of tokens) if (token.symbol?.toLowerCase() === lowerSymbol) return token;
}
/**
* Infers a token's `decimals` from the Client's `tokens` array by matching
* `address` against each token's address for the Client's `chain.id`.
* @internal
*/
function inferDecimals(client, address) {
	const tokens = client.tokens;
	const chainId = client.chain?.id;
	if (tokens && chainId !== void 0) for (const token of tokens) {
		const resolved = resolveTokenForChain(token, chainId);
		if (resolved && isAddressEqual(resolved.address, address)) return resolved.decimals;
	}
}
/**
* Picks the transaction-override fields shared by write actions, so the
* action-specific args (`token`, `amount`, `to`, etc.) don't leak into
* `estimateContractGas` / `simulateContract` requests. @internal
*/
function pickWriteParameters(parameters) {
	const { account, chain, gas, maxFeePerGas, maxPriorityFeePerGas, nonce } = parameters;
	return {
		account,
		chain,
		gas,
		maxFeePerGas,
		maxPriorityFeePerGas,
		nonce
	};
}
function defineCall(call) {
	return {
		...call,
		data: encodeFunctionData(call),
		to: call.address
	};
}
//#endregion
//#region node_modules/viem/_esm/actions/token/approve.js
/**
* Approves a spender to transfer ERC-20 tokens on behalf of the caller.
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { privateKeyToAccount } from 'viem/accounts'
* import { token } from 'viem/actions'
*
* const client = createClient({
*   account: privateKeyToAccount('0x...'),
*   chain: mainnet,
*   transport: http(),
* })
*
* const hash = await token.approve(client, {
*   amount: 100000000n,
*   spender: '0x...',
*   token: '0x...',
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns The transaction hash.
*/
async function approve(client, parameters) {
	return approve.inner(writeContract, client, parameters);
}
(function(approve) {
	/** @internal */
	async function inner(action, client, parameters) {
		return await action(client, {
			...parameters,
			...approve.call(client, parameters)
		});
	}
	approve.inner = inner;
	/**
	* Defines a call to the `approve` function.
	*
	* Can be passed as a parameter to `estimateContractGas`, `simulateContract`,
	* `sendCalls`, `sendTransaction` (`calls`), or `multicall`. The token is
	* selected by `token`, which is either a token symbol (resolved from the
	* client's `tokens` array) or a contract `address`; `amount.decimals`
	* is inferred from declared client tokens when omitted.
	*
	* @param client - Client.
	* @param parameters - Parameters.
	* @returns The call.
	*/
	function call(client, parameters) {
		return defineCall(getCall$1(client, parameters));
	}
	Object.defineProperty(approve, "call", {
		configurable: true,
		enumerable: true,
		value: call,
		writable: true
	});
	/**
	* Estimates the gas required to approve a spender. `amount.decimals` is
	* inferred from declared client tokens when omitted.
	*
	* @param client - Client.
	* @param parameters - Parameters.
	* @returns The gas estimate.
	*/
	async function estimateGas(client, parameters) {
		return estimateContractGas(client, {
			...pickWriteParameters(parameters),
			...approve.call(client, parameters)
		});
	}
	approve.estimateGas = estimateGas;
	/**
	* Simulates an approval of a spender. `amount.decimals` is inferred from
	* declared client tokens when omitted.
	*
	* @param client - Client.
	* @param parameters - Parameters.
	* @returns The simulation result and write request.
	*/
	async function simulate(client, parameters) {
		return simulateContract(client, {
			...pickWriteParameters(parameters),
			...approve.call(client, parameters)
		});
	}
	approve.simulate = simulate;
	/**
	* Extracts the `Approval` event from logs.
	*
	* @param logs - The logs.
	* @returns The `Approval` event.
	*/
	function extractEvent(logs) {
		const [log] = parseEventLogs({
			abi: erc20Abi,
			logs,
			eventName: "Approval",
			strict: true
		});
		if (!log) throw new Error("`Approval` event not found.");
		return log;
	}
	approve.extractEvent = extractEvent;
})(approve || (approve = {}));
/** Builds the underlying `approve` contract call. @internal */
function getCall$1(client, parameters) {
	const { amount, spender, token } = parameters;
	const { address, decimals } = resolveToken(client, { token });
	return {
		abi: erc20Abi,
		address,
		args: [spender, toBaseUnits(amount, decimals)],
		functionName: "approve"
	};
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/sendRawTransactionSync.js
/**
* Sends a **signed** transaction to the network synchronously,
* and waits for the transaction to be included in a block.
*
* - Docs: https://viem.sh/docs/actions/wallet/sendRawTransactionSync
* - JSON-RPC Method: [`eth_sendRawTransactionSync`](https://eips.ethereum.org/EIPS/eip-7966)
*
* @param client - Client to use
* @param parameters - {@link SendRawTransactionParameters}
* @returns The transaction receipt. {@link SendRawTransactionSyncReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { sendRawTransactionSync } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
*
* const receipt = await sendRawTransactionSync(client, {
*   serializedTransaction: '0x02f850018203118080825208808080c080a04012522854168b27e5dc3d5839bab5e6b39e1a0ffd343901ce1622e3d64b48f1a04e00902ae0502c4728cbf12156290df99c3ed7de85b1dbfe20b5c36931733a33'
* })
*/
async function sendRawTransactionSync(client, { serializedTransaction, throwOnReceiptRevert, timeout }) {
	const receipt = await client.request({
		method: "eth_sendRawTransactionSync",
		params: timeout ? [serializedTransaction, timeout] : [serializedTransaction]
	}, { retryCount: 0 });
	const formatted = (client.chain?.formatters?.transactionReceipt?.format || formatTransactionReceipt)(receipt);
	if (formatted.status === "reverted" && throwOnReceiptRevert) throw new TransactionReceiptRevertedError({ receipt: formatted });
	return formatted;
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/sendTransactionSync.js
var supportsWalletNamespace = new LruMap(128);
/**
* Creates, signs, and sends a new transaction to the network synchronously.
* Returns the transaction receipt.
*
* @param client - Client to use
* @param parameters - {@link SendTransactionSyncParameters}
* @returns The transaction receipt. {@link SendTransactionSyncReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { sendTransactionSync } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const receipt = await sendTransactionSync(client, {
*   account: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
*   to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*   value: 1000000000000000000n,
* })
*
* @example
* // Account Hoisting
* import { createWalletClient, http } from 'viem'
* import { privateKeyToAccount } from 'viem/accounts'
* import { mainnet } from 'viem/chains'
* import { sendTransactionSync } from 'viem/wallet'
*
* const client = createWalletClient({
*   account: privateKeyToAccount('0x…'),
*   chain: mainnet,
*   transport: http(),
* })
* const receipt = await sendTransactionSync(client, {
*   to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*   value: 1000000000000000000n,
* })
*/
async function sendTransactionSync(client, parameters) {
	const { account: account_ = client.account, assertChainId = true, chain = client.chain, accessList, authorizationList, blobs, data, dataSuffix = typeof client.dataSuffix === "string" ? client.dataSuffix : client.dataSuffix?.value, gas, gasPrice, maxFeePerBlobGas, maxFeePerGas, maxPriorityFeePerGas, nonce, pollingInterval, throwOnReceiptRevert, type, value, ...rest } = parameters;
	const timeout = parameters.timeout ?? Math.max((chain?.blockTime ?? 0) * 3, 5e3);
	if (typeof account_ === "undefined") throw new AccountNotFoundError({ docsPath: "/docs/actions/wallet/sendTransactionSync" });
	const account = account_ ? parseAccount(account_) : null;
	let nonceManagerParameters;
	try {
		assertRequest(parameters);
		const to = await (async () => {
			if (parameters.to) return parameters.to;
			if (parameters.to === null) return void 0;
			if (authorizationList && authorizationList.length > 0) return await recoverAuthorizationAddress({ authorization: authorizationList[0] }).catch(() => {
				throw new BaseError("`to` is required. Could not infer from `authorizationList`.");
			});
		})();
		if (account?.type === "json-rpc" || account === null) {
			let chainId;
			if (chain !== null) {
				chainId = await getAction(client, getChainId, "getChainId")({});
				if (assertChainId) assertCurrentChain({
					currentChainId: chainId,
					chain
				});
			}
			const chainFormat = client.chain?.formatters?.transactionRequest?.format;
			const request = (chainFormat || formatTransactionRequest)({
				...extract(rest, { format: chainFormat }),
				accessList,
				account,
				authorizationList,
				blobs,
				chainId,
				data: dataSuffix ? concat([data ?? "0x", dataSuffix]) : data,
				gas,
				gasPrice,
				maxFeePerBlobGas,
				maxFeePerGas,
				maxPriorityFeePerGas,
				nonce,
				to,
				type,
				value
			}, "sendTransaction");
			const isWalletNamespaceSupported = supportsWalletNamespace.get(client.uid);
			const method = isWalletNamespaceSupported ? "wallet_sendTransaction" : "eth_sendTransaction";
			const hash = await (async () => {
				try {
					return await client.request({
						method,
						params: [request]
					}, { retryCount: 0 });
				} catch (e) {
					if (isWalletNamespaceSupported === false) throw e;
					const error = e;
					if (error.name === "InvalidInputRpcError" || error.name === "InvalidParamsRpcError" || error.name === "MethodNotFoundRpcError" || error.name === "MethodNotSupportedRpcError") return await client.request({
						method: "wallet_sendTransaction",
						params: [request]
					}, { retryCount: 0 }).then((hash) => {
						supportsWalletNamespace.set(client.uid, true);
						return hash;
					}).catch((e) => {
						const walletNamespaceError = e;
						if (walletNamespaceError.name === "MethodNotFoundRpcError" || walletNamespaceError.name === "MethodNotSupportedRpcError") {
							supportsWalletNamespace.set(client.uid, false);
							throw error;
						}
						throw walletNamespaceError;
					});
					throw error;
				}
			})();
			const receipt = await getAction(client, waitForTransactionReceipt, "waitForTransactionReceipt")({
				checkReplacement: false,
				hash,
				pollingInterval,
				timeout
			});
			if (throwOnReceiptRevert && receipt.status === "reverted") throw new TransactionReceiptRevertedError({ receipt });
			return receipt;
		}
		if (account?.type === "local") {
			const nonceManager = (() => {
				if (!account.nonceManager || typeof nonce !== "undefined") return account.nonceManager;
				const nonceManager = account.nonceManager;
				return {
					async consume(parameters) {
						nonceManagerParameters = {
							address: parameters.address,
							chainId: parameters.chainId
						};
						const nonce = await nonceManager.consume(parameters);
						nonceManagerParameters = {
							...nonceManagerParameters,
							nonce
						};
						return nonce;
					},
					get(parameters) {
						return nonceManager.get(parameters);
					},
					increment(parameters) {
						return nonceManager.increment(parameters);
					},
					reset(parameters) {
						return nonceManager.reset(parameters);
					}
				};
			})();
			const request = await getAction(client, prepareTransactionRequest, "prepareTransactionRequest")({
				account,
				accessList,
				authorizationList,
				blobs,
				chain,
				data: dataSuffix ? concat([data ?? "0x", dataSuffix]) : data,
				gas,
				gasPrice,
				maxFeePerBlobGas,
				maxFeePerGas,
				maxPriorityFeePerGas,
				nonce,
				nonceManager,
				parameters: [...defaultParameters, "sidecars"],
				type,
				value,
				...rest,
				to
			});
			const serializer = chain?.serializers?.transaction;
			const signedTransaction = await account.signTransaction(request, { serializer });
			const transactionEnvelope = (chain ?? client.chain)?.serializers?.transactionEnvelope;
			const serializedTransaction = transactionEnvelope ? await transactionEnvelope({
				serializedTransaction: signedTransaction,
				transaction: request
			}) : signedTransaction;
			const start = Date.now();
			try {
				return await getAction(client, sendRawTransactionSync, "sendRawTransactionSync")({
					serializedTransaction,
					throwOnReceiptRevert,
					timeout: parameters.timeout
				});
			} catch (err) {
				const timeoutError = err instanceof BaseError ? err.walk((e) => e?.code === 4) : null;
				if (!timeoutError) throw err;
				nonceManagerParameters = void 0;
				const hash = (() => {
					const { data } = timeoutError;
					if (typeof data === "string" && isHash(data)) return data;
					if (sliceHex(serializedTransaction, 0, 1) === "0x03") {
						const fields = fromRlp(sliceHex(serializedTransaction, 1));
						if (fields.length === 4 && Array.isArray(fields[0])) return keccak256(concat(["0x03", toRlp(fields[0])]));
					}
					return keccak256(serializedTransaction);
				})();
				const remaining = timeout - (Date.now() - start);
				if (remaining <= 0) throw new WaitForTransactionReceiptTimeoutError({ hash });
				const receipt = await getAction(client, waitForTransactionReceipt, "waitForTransactionReceipt")({
					checkReplacement: false,
					hash,
					pollingInterval,
					timeout: remaining
				});
				if (throwOnReceiptRevert && receipt.status === "reverted") throw new TransactionReceiptRevertedError({ receipt });
				return receipt;
			}
		}
		if (account?.type === "smart") throw new AccountTypeNotSupportedError({
			metaMessages: ["Consider using the `sendUserOperation` Action instead."],
			docsPath: "/docs/actions/bundler/sendUserOperation",
			type: "smart"
		});
		throw new AccountTypeNotSupportedError({
			docsPath: "/docs/actions/wallet/sendTransactionSync",
			type: account?.type
		});
	} catch (err) {
		if (err instanceof AccountTypeNotSupportedError) throw err;
		if (nonceManagerParameters && !(err instanceof TransactionReceiptRevertedError)) account?.nonceManager?.reset(nonceManagerParameters);
		throw getTransactionError(err, {
			...parameters,
			account,
			chain: parameters.chain || void 0
		});
	}
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/writeContractSync.js
/**
* Executes a write function on a contract synchronously.
* Returns the transaction receipt.
*
* - Docs: https://viem.sh/docs/contract/writeContractSync
*
* A "write" function on a Solidity contract modifies the state of the blockchain. These types of functions require gas to be executed, and hence a [Transaction](https://viem.sh/docs/glossary/terms) is needed to be broadcast in order to change the state.
*
* Internally, uses a [Wallet Client](https://viem.sh/docs/clients/wallet) to call the [`sendTransaction` action](https://viem.sh/docs/actions/wallet/sendTransaction) with [ABI-encoded `data`](https://viem.sh/docs/contract/encodeFunctionData).
*
* __Warning: The `write` internally sends a transaction – it does not validate if the contract write will succeed (the contract may throw an error). It is highly recommended to [simulate the contract write with `contract.simulate`](https://viem.sh/docs/contract/writeContract#usage) before you execute it.__
*
* @param client - Client to use
* @param parameters - {@link WriteContractParameters}
* @returns A [Transaction Hash](https://viem.sh/docs/glossary/terms#hash). {@link WriteContractReturnType}
*
* @example
* import { createWalletClient, custom, parseAbi } from 'viem'
* import { mainnet } from 'viem/chains'
* import { writeContract } from 'viem/contract'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const receipt = await writeContractSync(client, {
*   address: '0xFBA3912Ca04dd458c843e2EE08967fC04f3579c2',
*   abi: parseAbi(['function mint(uint32 tokenId) nonpayable']),
*   functionName: 'mint',
*   args: [69420],
* })
*/
async function writeContractSync(client, parameters) {
	return writeContract.internal(client, sendTransactionSync, "sendTransactionSync", parameters);
}
//#endregion
//#region node_modules/viem/_esm/actions/token/approveSync.js
/**
* Approves a spender to transfer ERC-20 tokens on behalf of the caller, and
* waits for the transaction to be confirmed.
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { privateKeyToAccount } from 'viem/accounts'
* import { token } from 'viem/actions'
*
* const client = createClient({
*   account: privateKeyToAccount('0x...'),
*   chain: mainnet,
*   transport: http(),
* })
*
* const { receipt, ...event } = await token.approveSync(client, {
*   amount: 100000000n,
*   spender: '0x...',
*   token: '0x...',
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns The transaction receipt and event data.
*/
async function approveSync(client, parameters) {
	const { amount, token, throwOnReceiptRevert = true } = parameters;
	const { decimals } = resolveToken(client, { token });
	const resolved = resolveAmountDecimals(amount, decimals);
	const receipt = await approve.inner(writeContractSync, client, {
		...parameters,
		throwOnReceiptRevert
	});
	const { args } = approve.extractEvent(receipt.logs);
	return {
		...args,
		...resolved === void 0 ? {} : {
			decimals: resolved,
			formatted: formatUnits(args.value, resolved)
		},
		receipt
	};
}
//#endregion
//#region node_modules/viem/_esm/actions/token/transfer.js
/**
* Transfers ERC-20 tokens to another address.
*
* Pass `from` to transfer on behalf of another address using an allowance
* (calls `transferFrom`); otherwise transfers from the caller (calls
* `transfer`).
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { privateKeyToAccount } from 'viem/accounts'
* import { token } from 'viem/actions'
*
* const client = createClient({
*   account: privateKeyToAccount('0x...'),
*   chain: mainnet,
*   transport: http(),
* })
*
* const hash = await token.transfer(client, {
*   amount: 100000000n,
*   to: '0x...',
*   token: '0x...',
* })
* ```
*
* @example
* ```ts
* // Transfer on behalf of another address (via an allowance).
* const hash = await token.transfer(client, {
*   amount: 100000000n,
*   from: '0x...',
*   to: '0x...',
*   token: '0x...',
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns The transaction hash.
*/
async function transfer(client, parameters) {
	return transfer.inner(writeContract, client, parameters);
}
(function(transfer) {
	/** @internal */
	async function inner(action, client, parameters) {
		return await action(client, {
			...parameters,
			...transfer.call(client, parameters)
		});
	}
	transfer.inner = inner;
	/**
	* Defines a call to the `transfer` (or `transferFrom`, when `from` is given)
	* function.
	*
	* Can be passed as a parameter to `estimateContractGas`, `simulateContract`,
	* `sendCalls`, `sendTransaction` (`calls`), or `multicall`. The token is
	* selected by `token`, which is either a token symbol (resolved from the
	* client's `tokens` array) or a contract `address`; `amount.decimals`
	* is inferred from declared client tokens when omitted.
	*
	* @param client - Client.
	* @param parameters - Parameters.
	* @returns The call.
	*/
	function call(client, parameters) {
		return defineCall(getCall(client, parameters));
	}
	Object.defineProperty(transfer, "call", {
		configurable: true,
		enumerable: true,
		value: call,
		writable: true
	});
	/**
	* Estimates the gas required to transfer ERC-20 tokens. `amount.decimals` is
	* inferred from declared client tokens when omitted.
	*
	* @param client - Client.
	* @param parameters - Parameters.
	* @returns The gas estimate.
	*/
	async function estimateGas(client, parameters) {
		return estimateContractGas(client, {
			...pickWriteParameters(parameters),
			...transfer.call(client, parameters)
		});
	}
	transfer.estimateGas = estimateGas;
	/**
	* Simulates a transfer of ERC-20 tokens. `amount.decimals` is inferred from
	* declared client tokens when omitted.
	*
	* @param client - Client.
	* @param parameters - Parameters.
	* @returns The simulation result and write request.
	*/
	async function simulate(client, parameters) {
		return simulateContract(client, {
			...pickWriteParameters(parameters),
			...transfer.call(client, parameters)
		});
	}
	transfer.simulate = simulate;
	/**
	* Extracts the `Transfer` event from logs.
	*
	* @param logs - The logs.
	* @returns The `Transfer` event.
	*/
	function extractEvent(logs) {
		const [log] = parseEventLogs({
			abi: erc20Abi,
			logs,
			eventName: "Transfer",
			strict: true
		});
		if (!log) throw new Error("`Transfer` event not found.");
		return log;
	}
	transfer.extractEvent = extractEvent;
})(transfer || (transfer = {}));
/** Builds the underlying `transfer`/`transferFrom` contract call. @internal */
function getCall(client, parameters) {
	const { amount, from, to, token } = parameters;
	const { address, decimals } = resolveToken(client, { token });
	const value = toBaseUnits(amount, decimals);
	if (from) return {
		abi: erc20Abi,
		address,
		args: [
			from,
			to,
			value
		],
		functionName: "transferFrom"
	};
	return {
		abi: erc20Abi,
		address,
		args: [to, value],
		functionName: "transfer"
	};
}
//#endregion
//#region node_modules/viem/_esm/actions/token/transferSync.js
/**
* Transfers ERC-20 tokens to another address, and waits for the transaction to
* be confirmed.
*
* Pass `from` to transfer on behalf of another address using an allowance
* (calls `transferFrom`); otherwise transfers from the caller (calls
* `transfer`).
*
* @example
* ```ts
* import { createClient, http } from 'viem'
* import { mainnet } from 'viem/chains'
* import { privateKeyToAccount } from 'viem/accounts'
* import { token } from 'viem/actions'
*
* const client = createClient({
*   account: privateKeyToAccount('0x...'),
*   chain: mainnet,
*   transport: http(),
* })
*
* const { receipt, ...event } = await token.transferSync(client, {
*   amount: 100000000n,
*   to: '0x...',
*   token: '0x...',
* })
* ```
*
* @param client - Client.
* @param parameters - Parameters.
* @returns The transaction receipt and event data.
*/
async function transferSync(client, parameters) {
	const { amount, token, throwOnReceiptRevert = true } = parameters;
	const { decimals } = resolveToken(client, { token });
	const resolved = resolveAmountDecimals(amount, decimals);
	const receipt = await transfer.inner(writeContractSync, client, {
		...parameters,
		throwOnReceiptRevert
	});
	const { args } = transfer.extractEvent(receipt.logs);
	return {
		...args,
		...resolved === void 0 ? {} : {
			decimals: resolved,
			formatted: formatUnits(args.value, resolved)
		},
		receipt
	};
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/addChain.js
/**
* Adds an EVM chain to the wallet.
*
* - Docs: https://viem.sh/docs/actions/wallet/addChain
* - JSON-RPC Methods: [`eth_addEthereumChain`](https://eips.ethereum.org/EIPS/eip-3085)
*
* @param client - Client to use
* @param parameters - {@link AddChainParameters}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { optimism } from 'viem/chains'
* import { addChain } from 'viem/wallet'
*
* const client = createWalletClient({
*   transport: custom(window.ethereum),
* })
* await addChain(client, { chain: optimism })
*/
async function addChain(client, { chain }) {
	const { id, name, nativeCurrency, rpcUrls, blockExplorers } = chain;
	await client.request({
		method: "wallet_addEthereumChain",
		params: [{
			chainId: numberToHex(id),
			chainName: name,
			nativeCurrency,
			rpcUrls: rpcUrls.default.http,
			blockExplorerUrls: blockExplorers ? Object.values(blockExplorers).map(({ url }) => url) : void 0
		}]
	}, {
		dedupe: true,
		retryCount: 0
	});
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/deployContract.js
/**
* Deploys a contract to the network, given bytecode and constructor arguments.
*
* - Docs: https://viem.sh/docs/contract/deployContract
* - Examples: https://stackblitz.com/github/wevm/viem/tree/main/examples/contracts_deploying-contracts
*
* @param client - Client to use
* @param parameters - {@link DeployContractParameters}
* @returns The [Transaction](https://viem.sh/docs/glossary/terms#transaction) hash. {@link DeployContractReturnType}
*
* @example
* import { createWalletClient, http } from 'viem'
* import { privateKeyToAccount } from 'viem/accounts'
* import { mainnet } from 'viem/chains'
* import { deployContract } from 'viem/contract'
*
* const client = createWalletClient({
*   account: privateKeyToAccount('0x…'),
*   chain: mainnet,
*   transport: http(),
* })
* const hash = await deployContract(client, {
*   abi: [],
*   account: '0x…,
*   bytecode: '0x608060405260405161083e38038061083e833981016040819052610...',
* })
*/
function deployContract(walletClient, parameters) {
	const { abi, args, bytecode, ...request } = parameters;
	const calldata = encodeDeployData({
		abi,
		args,
		bytecode
	});
	return getAction(walletClient, sendTransaction, "sendTransaction")({
		...request,
		...request.authorizationList ? { to: null } : {},
		data: calldata
	});
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/getAddresses.js
/**
* Returns a list of account addresses owned by the wallet or client.
*
* - Docs: https://viem.sh/docs/actions/wallet/getAddresses
* - JSON-RPC Methods: [`eth_accounts`](https://ethereum.org/en/developers/docs/apis/json-rpc/#eth_accounts)
*
* @param client - Client to use
* @returns List of account addresses owned by the wallet or client. {@link GetAddressesReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { getAddresses } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const accounts = await getAddresses(client)
*/
async function getAddresses(client) {
	if (client.account?.type === "local") return [client.account.address];
	return (await client.request({ method: "eth_accounts" }, { dedupe: true })).map((address) => checksumAddress(address));
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/getCapabilities.js
/**
* Extract capabilities that a connected wallet supports (e.g. paymasters, session keys, etc).
*
* - Docs: https://viem.sh/docs/actions/wallet/getCapabilities
* - JSON-RPC Methods: [`wallet_getCapabilities`](https://eips.ethereum.org/EIPS/eip-5792)
*
* @param client - Client to use
* @returns The wallet's capabilities. {@link GetCapabilitiesReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { getCapabilities } from 'viem/actions'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const capabilities = await getCapabilities(client)
*/
async function getCapabilities(client, parameters = {}) {
	const { account = client.account, chainId } = parameters;
	const account_ = account ? parseAccount(account) : void 0;
	const params = chainId ? [account_?.address, [numberToHex(chainId)]] : [account_?.address];
	const capabilities_raw = await client.request({
		method: "wallet_getCapabilities",
		params
	});
	const capabilities = {};
	for (const [chainId, capabilities_] of Object.entries(capabilities_raw)) {
		capabilities[Number(chainId)] = {};
		for (let [key, value] of Object.entries(capabilities_)) {
			if (key === "addSubAccount") key = "unstable_addSubAccount";
			capabilities[Number(chainId)][key] = value;
		}
	}
	return typeof chainId === "number" ? capabilities[chainId] : capabilities;
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/getPermissions.js
/**
* Gets the wallets current permissions.
*
* - Docs: https://viem.sh/docs/actions/wallet/getPermissions
* - JSON-RPC Methods: [`wallet_getPermissions`](https://eips.ethereum.org/EIPS/eip-2255)
*
* @param client - Client to use
* @returns The wallet permissions. {@link GetPermissionsReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { getPermissions } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const permissions = await getPermissions(client)
*/
async function getPermissions(client) {
	return await client.request({ method: "wallet_getPermissions" }, { dedupe: true });
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/prepareAuthorization.js
/**
* Prepares an [EIP-7702 Authorization](https://eips.ethereum.org/EIPS/eip-7702) object for signing.
* This Action will fill the required fields of the Authorization object if they are not provided (e.g. `nonce` and `chainId`).
*
* With the prepared Authorization object, you can use [`signAuthorization`](https://viem.sh/docs/eip7702/signAuthorization) to sign over the Authorization object.
*
* @param client - Client to use
* @param parameters - {@link PrepareAuthorizationParameters}
* @returns The prepared Authorization object. {@link PrepareAuthorizationReturnType}
*
* @example
* import { createClient, http } from 'viem'
* import { privateKeyToAccount } from 'viem/accounts'
* import { mainnet } from 'viem/chains'
* import { prepareAuthorization } from 'viem/experimental'
*
* const client = createClient({
*   chain: mainnet,
*   transport: http(),
* })
* const authorization = await prepareAuthorization(client, {
*   account: privateKeyToAccount('0x..'),
*   contractAddress: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
* })
*
* @example
* // Account Hoisting
* import { createClient, http } from 'viem'
* import { privateKeyToAccount } from 'viem/accounts'
* import { mainnet } from 'viem/chains'
* import { prepareAuthorization } from 'viem/experimental'
*
* const client = createClient({
*   account: privateKeyToAccount('0x…'),
*   chain: mainnet,
*   transport: http(),
* })
* const authorization = await prepareAuthorization(client, {
*   contractAddress: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
* })
*/
async function prepareAuthorization(client, parameters) {
	const { account: account_ = client.account, chainId, nonce } = parameters;
	if (!account_) throw new AccountNotFoundError({ docsPath: "/docs/eip7702/prepareAuthorization" });
	const account = parseAccount(account_);
	const executor = (() => {
		if (!parameters.executor) return void 0;
		if (parameters.executor === "self") return parameters.executor;
		return parseAccount(parameters.executor);
	})();
	const authorization = {
		address: parameters.contractAddress ?? parameters.address,
		chainId,
		nonce
	};
	if (typeof authorization.chainId === "undefined") authorization.chainId = client.chain?.id ?? await getAction(client, getChainId, "getChainId")({});
	if (typeof authorization.nonce === "undefined") {
		authorization.nonce = await getAction(client, getTransactionCount, "getTransactionCount")({
			address: account.address,
			blockTag: "pending"
		});
		if (executor === "self" || executor?.address && isAddressEqual(executor.address, account.address)) authorization.nonce += 1;
	}
	return authorization;
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/requestAddresses.js
/**
* Requests a list of accounts managed by a wallet.
*
* - Docs: https://viem.sh/docs/actions/wallet/requestAddresses
* - JSON-RPC Methods: [`eth_requestAccounts`](https://eips.ethereum.org/EIPS/eip-1102)
*
* Sends a request to the wallet, asking for permission to access the user's accounts. After the user accepts the request, it will return a list of accounts (addresses).
*
* This API can be useful for dapps that need to access the user's accounts in order to execute transactions or interact with smart contracts.
*
* @param client - Client to use
* @returns List of accounts managed by a wallet {@link RequestAddressesReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { requestAddresses } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const accounts = await requestAddresses(client)
*/
async function requestAddresses(client) {
	return (await client.request({ method: "eth_requestAccounts" }, {
		dedupe: true,
		retryCount: 0
	})).map((address) => getAddress(address));
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/requestPermissions.js
/**
* Requests permissions for a wallet.
*
* - Docs: https://viem.sh/docs/actions/wallet/requestPermissions
* - JSON-RPC Methods: [`wallet_requestPermissions`](https://eips.ethereum.org/EIPS/eip-2255)
*
* @param client - Client to use
* @param parameters - {@link RequestPermissionsParameters}
* @returns The wallet permissions. {@link RequestPermissionsReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { requestPermissions } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const permissions = await requestPermissions(client, {
*   eth_accounts: {}
* })
*/
async function requestPermissions(client, permissions) {
	return client.request({
		method: "wallet_requestPermissions",
		params: [permissions]
	}, { retryCount: 0 });
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/sendCallsSync.js
/**
* Requests the connected wallet to send a batch of calls, and waits for the calls to be included in a block.
*
* - Docs: https://viem.sh/docs/actions/wallet/sendCallsSync
* - JSON-RPC Methods: [`wallet_sendCalls`](https://eips.ethereum.org/EIPS/eip-5792)
*
* @param client - Client to use
* @returns Calls status. {@link SendCallsSyncReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { sendCalls } from 'viem/actions'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const status = await sendCallsSync(client, {
*   account: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
*   calls: [
*     {
*       data: '0xdeadbeef',
*       to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*     },
*     {
*       to: '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
*       value: 69420n,
*     },
*   ],
* })
*/
async function sendCallsSync(client, parameters) {
	const { chain = client.chain } = parameters;
	const timeout = parameters.timeout ?? Math.max((chain?.blockTime ?? 0) * 3, 5e3);
	const result = await getAction(client, sendCalls, "sendCalls")(parameters);
	return await getAction(client, waitForCallsStatus, "waitForCallsStatus")({
		...parameters,
		id: result.id,
		timeout
	});
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/showCallsStatus.js
/**
* Requests for the wallet to show information about a call batch
* that was sent via `sendCalls`.
*
* - Docs: https://viem.sh/docs/actions/wallet/showCallsStatus
* - JSON-RPC Methods: [`wallet_showCallsStatus`](https://eips.ethereum.org/EIPS/eip-5792)
*
* @param client - Client to use
* @returns Status of the calls. {@link ShowCallsStatusReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { showCallsStatus } from 'viem/actions'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* await showCallsStatus(client, { id: '0xdeadbeef' })
*/
async function showCallsStatus(client, parameters) {
	const { id } = parameters;
	await client.request({
		method: "wallet_showCallsStatus",
		params: [id]
	});
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/signAuthorization.js
/**
* Signs an [EIP-7702 Authorization](https://eips.ethereum.org/EIPS/eip-7702) object.
*
* With the calculated signature, you can:
* - use [`verifyAuthorization`](https://viem.sh/docs/eip7702/verifyAuthorization) to verify the signed Authorization object,
* - use [`recoverAuthorizationAddress`](https://viem.sh/docs/eip7702/recoverAuthorizationAddress) to recover the signing address from the signed Authorization object.
*
* @param client - Client to use
* @param parameters - {@link SignAuthorizationParameters}
* @returns The signed Authorization object. {@link SignAuthorizationReturnType}
*
* @example
* import { createClient, http } from 'viem'
* import { privateKeyToAccount } from 'viem/accounts'
* import { mainnet } from 'viem/chains'
* import { signAuthorization } from 'viem/experimental'
*
* const client = createClient({
*   chain: mainnet,
*   transport: http(),
* })
* const signature = await signAuthorization(client, {
*   account: privateKeyToAccount('0x..'),
*   contractAddress: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
* })
*
* @example
* // Account Hoisting
* import { createClient, http } from 'viem'
* import { privateKeyToAccount } from 'viem/accounts'
* import { mainnet } from 'viem/chains'
* import { signAuthorization } from 'viem/experimental'
*
* const client = createClient({
*   account: privateKeyToAccount('0x…'),
*   chain: mainnet,
*   transport: http(),
* })
* const signature = await signAuthorization(client, {
*   contractAddress: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
* })
*/
async function signAuthorization$1(client, parameters) {
	const { account: account_ = client.account } = parameters;
	if (!account_) throw new AccountNotFoundError({ docsPath: "/docs/eip7702/signAuthorization" });
	const account = parseAccount(account_);
	if (!account.signAuthorization) throw new AccountTypeNotSupportedError({
		docsPath: "/docs/eip7702/signAuthorization",
		metaMessages: ["The `signAuthorization` Action does not support JSON-RPC Accounts."],
		type: account.type
	});
	const authorization = await getAction(client, prepareAuthorization, "prepareAuthorization")(parameters);
	return account.signAuthorization(authorization);
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/signMessage.js
/**
* Calculates an Ethereum-specific signature in [EIP-191 format](https://eips.ethereum.org/EIPS/eip-191): `keccak256("\x19Ethereum Signed Message:\n" + len(message) + message))`.
*
* - Docs: https://viem.sh/docs/actions/wallet/signMessage
* - JSON-RPC Methods:
*   - JSON-RPC Accounts: [`personal_sign`](https://docs.metamask.io/guide/signing-data#personal-sign)
*   - Local Accounts: Signs locally. No JSON-RPC request.
*
* With the calculated signature, you can:
* - use [`verifyMessage`](https://viem.sh/docs/utilities/verifyMessage) to verify the signature,
* - use [`recoverMessageAddress`](https://viem.sh/docs/utilities/recoverMessageAddress) to recover the signing address from a signature.
*
* @param client - Client to use
* @param parameters - {@link SignMessageParameters}
* @returns The signed message. {@link SignMessageReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { signMessage } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const signature = await signMessage(client, {
*   account: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
*   message: 'hello world',
* })
*
* @example
* // Account Hoisting
* import { createWalletClient, custom } from 'viem'
* import { privateKeyToAccount } from 'viem/accounts'
* import { mainnet } from 'viem/chains'
* import { signMessage } from 'viem/wallet'
*
* const client = createWalletClient({
*   account: privateKeyToAccount('0x…'),
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const signature = await signMessage(client, {
*   message: 'hello world',
* })
*/
async function signMessage$1(client, { account: account_ = client.account, message }) {
	if (!account_) throw new AccountNotFoundError({ docsPath: "/docs/actions/wallet/signMessage" });
	const account = parseAccount(account_);
	if (account.signMessage) return account.signMessage({ message });
	const message_ = (() => {
		if (typeof message === "string") return stringToHex(message);
		if (message.raw instanceof Uint8Array) return toHex(message.raw);
		return message.raw;
	})();
	return client.request({
		method: "personal_sign",
		params: [message_, account.address]
	}, { retryCount: 0 });
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/signTransaction.js
/**
* Signs a transaction.
*
* - Docs: https://viem.sh/docs/actions/wallet/signTransaction
* - JSON-RPC Methods:
*   - JSON-RPC Accounts: [`eth_signTransaction`](https://ethereum.github.io/execution-apis/api-documentation/)
*   - Local Accounts: Signs locally. No JSON-RPC request.
*
* @param args - {@link SignTransactionParameters}
* @returns The signed serialized transaction. {@link SignTransactionReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { signTransaction } from 'viem/actions'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const signature = await signTransaction(client, {
*   account: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
*   to: '0x0000000000000000000000000000000000000000',
*   value: 1n,
* })
*
* @example
* // Account Hoisting
* import { createWalletClient, http } from 'viem'
* import { privateKeyToAccount } from 'viem/accounts'
* import { mainnet } from 'viem/chains'
* import { signTransaction } from 'viem/actions'
*
* const client = createWalletClient({
*   account: privateKeyToAccount('0x…'),
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const signature = await signTransaction(client, {
*   to: '0x0000000000000000000000000000000000000000',
*   value: 1n,
* })
*/
async function signTransaction$1(client, parameters) {
	const { account: account_ = client.account, chain = client.chain, ...transaction } = parameters;
	if (!account_) throw new AccountNotFoundError({ docsPath: "/docs/actions/wallet/signTransaction" });
	const account = parseAccount(account_);
	assertRequest({
		account,
		...parameters
	});
	const chainId = await getAction(client, getChainId, "getChainId")({});
	if (chain !== null) assertCurrentChain({
		currentChainId: chainId,
		chain
	});
	const format = (chain?.formatters || client.chain?.formatters)?.transactionRequest?.format || formatTransactionRequest;
	if (account.signTransaction) return account.signTransaction({
		...transaction,
		account,
		chainId
	}, { serializer: client.chain?.serializers?.transaction });
	return await client.request({
		method: "eth_signTransaction",
		params: [{
			...format({
				...transaction,
				account
			}, "signTransaction"),
			chainId: numberToHex(chainId),
			from: account.address
		}]
	}, { retryCount: 0 });
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/signTypedData.js
/**
* Signs typed data and calculates an Ethereum-specific signature in [https://eips.ethereum.org/EIPS/eip-712](https://eips.ethereum.org/EIPS/eip-712): `sign(keccak256("\x19\x01" ‖ domainSeparator ‖ hashStruct(message)))`
*
* - Docs: https://viem.sh/docs/actions/wallet/signTypedData
* - JSON-RPC Methods:
*   - JSON-RPC Accounts: [`eth_signTypedData_v4`](https://docs.metamask.io/guide/signing-data#signtypeddata-v4)
*   - Local Accounts: Signs locally. No JSON-RPC request.
*
* @param client - Client to use
* @param parameters - {@link SignTypedDataParameters}
* @returns The signed data. {@link SignTypedDataReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { signTypedData } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const signature = await signTypedData(client, {
*   account: '0xA0Cf798816D4b9b9866b5330EEa46a18382f251e',
*   domain: {
*     name: 'Ether Mail',
*     version: '1',
*     chainId: 1,
*     verifyingContract: '0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC',
*   },
*   types: {
*     Person: [
*       { name: 'name', type: 'string' },
*       { name: 'wallet', type: 'address' },
*     ],
*     Mail: [
*       { name: 'from', type: 'Person' },
*       { name: 'to', type: 'Person' },
*       { name: 'contents', type: 'string' },
*     ],
*   },
*   primaryType: 'Mail',
*   message: {
*     from: {
*       name: 'Cow',
*       wallet: '0xCD2a3d9F938E13CD947Ec05AbC7FE734Df8DD826',
*     },
*     to: {
*       name: 'Bob',
*       wallet: '0xbBbBBBBbbBBBbbbBbbBbbbbBBbBbbbbBbBbbBBbB',
*     },
*     contents: 'Hello, Bob!',
*   },
* })
*
* @example
* // Account Hoisting
* import { createWalletClient, http } from 'viem'
* import { privateKeyToAccount } from 'viem/accounts'
* import { mainnet } from 'viem/chains'
* import { signTypedData } from 'viem/wallet'
*
* const client = createWalletClient({
*   account: privateKeyToAccount('0x…'),
*   chain: mainnet,
*   transport: http(),
* })
* const signature = await signTypedData(client, {
*   domain: {
*     name: 'Ether Mail',
*     version: '1',
*     chainId: 1,
*     verifyingContract: '0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC',
*   },
*   types: {
*     Person: [
*       { name: 'name', type: 'string' },
*       { name: 'wallet', type: 'address' },
*     ],
*     Mail: [
*       { name: 'from', type: 'Person' },
*       { name: 'to', type: 'Person' },
*       { name: 'contents', type: 'string' },
*     ],
*   },
*   primaryType: 'Mail',
*   message: {
*     from: {
*       name: 'Cow',
*       wallet: '0xCD2a3d9F938E13CD947Ec05AbC7FE734Df8DD826',
*     },
*     to: {
*       name: 'Bob',
*       wallet: '0xbBbBBBBbbBBBbbbBbbBbbbbBBbBbbbbBbBbbBBbB',
*     },
*     contents: 'Hello, Bob!',
*   },
* })
*/
async function signTypedData$1(client, parameters) {
	const { account: account_ = client.account, domain, message, primaryType } = parameters;
	if (!account_) throw new AccountNotFoundError({ docsPath: "/docs/actions/wallet/signTypedData" });
	const account = parseAccount(account_);
	const types = {
		EIP712Domain: getTypesForEIP712Domain({ domain }),
		...parameters.types
	};
	validateTypedData({
		domain,
		message,
		primaryType,
		types
	});
	if (account.signTypedData) return account.signTypedData({
		domain,
		message,
		primaryType,
		types
	});
	const typedData = serializeTypedData({
		domain,
		message,
		primaryType,
		types
	});
	return client.request({
		method: "eth_signTypedData_v4",
		params: [account.address, typedData]
	}, { retryCount: 0 });
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/switchChain.js
/**
* Switch the target chain in a wallet.
*
* - Docs: https://viem.sh/docs/actions/wallet/switchChain
* - JSON-RPC Methods: [`wallet_switchEthereumChain`](https://eips.ethereum.org/EIPS/eip-3326)
*
* @param client - Client to use
* @param parameters - {@link SwitchChainParameters}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet, optimism } from 'viem/chains'
* import { switchChain } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* await switchChain(client, { id: optimism.id })
*/
async function switchChain(client, { id }) {
	await client.request({
		method: "wallet_switchEthereumChain",
		params: [{ chainId: numberToHex(id) }]
	}, { retryCount: 0 });
}
//#endregion
//#region node_modules/viem/_esm/actions/wallet/watchAsset.js
/**
* Adds an EVM chain to the wallet.
*
* - Docs: https://viem.sh/docs/actions/wallet/watchAsset
* - JSON-RPC Methods: [`eth_switchEthereumChain`](https://eips.ethereum.org/EIPS/eip-747)
*
* @param client - Client to use
* @param parameters - {@link WatchAssetParameters}
* @returns Boolean indicating if the token was successfully added. {@link WatchAssetReturnType}
*
* @example
* import { createWalletClient, custom } from 'viem'
* import { mainnet } from 'viem/chains'
* import { watchAsset } from 'viem/wallet'
*
* const client = createWalletClient({
*   chain: mainnet,
*   transport: custom(window.ethereum),
* })
* const success = await watchAsset(client, {
*   type: 'ERC20',
*   options: {
*     address: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2',
*     decimals: 18,
*     symbol: 'WETH',
*   },
* })
*/
async function watchAsset(client, params) {
	return await client.request({
		method: "wallet_watchAsset",
		params
	}, { retryCount: 0 });
}
//#endregion
//#region node_modules/viem/_esm/clients/decorators/wallet.js
function walletActions(client) {
	return {
		addChain: (args) => addChain(client, args),
		deployContract: (args) => deployContract(client, args),
		fillTransaction: (args) => fillTransaction(client, args),
		getAddresses: () => getAddresses(client),
		getCallsStatus: (args) => getCallsStatus(client, args),
		getCapabilities: (args) => getCapabilities(client, args),
		getChainId: () => getChainId(client),
		getPermissions: () => getPermissions(client),
		prepareAuthorization: (args) => prepareAuthorization(client, args),
		prepareTransactionRequest: (args) => prepareTransactionRequest(client, args),
		requestAddresses: () => requestAddresses(client),
		requestPermissions: (args) => requestPermissions(client, args),
		sendCalls: (args) => sendCalls(client, args),
		sendCallsSync: (args) => sendCallsSync(client, args),
		sendRawTransaction: (args) => sendRawTransaction(client, args),
		sendRawTransactionSync: (args) => sendRawTransactionSync(client, args),
		sendTransaction: (args) => sendTransaction(client, args),
		sendTransactionSync: (args) => sendTransactionSync(client, args),
		showCallsStatus: (args) => showCallsStatus(client, args),
		signAuthorization: (args) => signAuthorization$1(client, args),
		signMessage: (args) => signMessage$1(client, args),
		signTransaction: (args) => signTransaction$1(client, args),
		signTypedData: (args) => signTypedData$1(client, args),
		switchChain: (args) => switchChain(client, args),
		waitForCallsStatus: (args) => waitForCallsStatus(client, args),
		watchAsset: (args) => watchAsset(client, args),
		writeContract: (args) => writeContract(client, args),
		writeContractSync: (args) => writeContractSync(client, args),
		token: {
			approve: bindActionDecorators(client, approve),
			approveSync: bindActionDecorators(client, approveSync),
			transfer: bindActionDecorators(client, transfer),
			transferSync: bindActionDecorators(client, transferSync)
		}
	};
}
//#endregion
//#region node_modules/viem/_esm/clients/createWalletClient.js
function createWalletClient(parameters) {
	const { key = "wallet", name = "Wallet Client", transport } = parameters;
	return createClient({
		...parameters,
		key,
		name,
		transport,
		type: "walletClient"
	}).extend(walletActions);
}
//#endregion
//#region node_modules/viem/_esm/clients/transports/createTransport.js
/**
* @description Creates an transport intended to be used with a client.
*/
function createTransport({ key, methods, name, request, retryCount = 3, retryDelay = 150, timeout, type }, value) {
	const uid$1 = uid();
	return {
		config: {
			key,
			methods,
			name,
			request,
			retryCount,
			retryDelay,
			timeout,
			type
		},
		request: buildRequest(request, {
			methods,
			retryCount,
			retryDelay,
			uid: uid$1
		}),
		value
	};
}
//#endregion
//#region node_modules/viem/_esm/errors/transport.js
var UrlRequiredError = class extends BaseError {
	constructor() {
		super("No URL was provided to the Transport. Please provide a valid RPC URL to the Transport.", {
			docsPath: "/docs/clients/intro",
			name: "UrlRequiredError"
		});
	}
};
//#endregion
//#region node_modules/viem/_esm/clients/transports/http.js
var signalId = 0;
var signalIds = /* @__PURE__ */ new WeakMap();
function getSignalId(signal) {
	if (!signal) return "default";
	const id = signalIds.get(signal);
	if (id !== void 0) return id;
	const nextId = signalId++;
	signalIds.set(signal, nextId);
	return nextId;
}
/**
* @description Creates a HTTP transport that connects to a JSON-RPC API.
*/
function http(url, config = {}) {
	const { batch, fetchFn, fetchOptions, key = "http", maxResponseBodySize, methods, name = "HTTP JSON-RPC", onFetchRequest, onFetchResponse, retryDelay, raw } = config;
	const batchId = uid();
	return ({ chain, retryCount: retryCount_, timeout: timeout_ }) => {
		const { batchSize = 1e3, wait = 0 } = typeof batch === "object" ? batch : {};
		const retryCount = config.retryCount ?? retryCount_;
		const timeout = timeout_ ?? config.timeout ?? 1e4;
		const url_ = url || chain?.rpcUrls.default.http[0];
		if (!url_) throw new UrlRequiredError();
		const rpcClient = getHttpRpcClient(url_, {
			fetchFn,
			fetchOptions,
			maxResponseBodySize,
			onRequest: onFetchRequest,
			onResponse: onFetchResponse,
			timeout
		});
		return createTransport({
			key,
			methods,
			name,
			async request({ method, params }, options) {
				const body = {
					method,
					params
				};
				const fetchOptions = options?.signal ? { signal: options.signal } : void 0;
				const { schedule } = createBatchScheduler({
					id: `${batchId}.${url_}.${getSignalId(options?.signal)}`,
					wait,
					shouldSplitBatch(requests) {
						return requests.length > batchSize;
					},
					fn: (body) => rpcClient.request({
						body,
						fetchOptions
					}),
					sort: (a, b) => a.id - b.id
				});
				const fn = async (body) => batch ? schedule(body) : [await rpcClient.request({
					body,
					fetchOptions
				})];
				const [{ error, result }] = await fn(body).catch((err) => {
					if (raw && err instanceof RpcRequestError) return [{
						error: err.cause,
						result: void 0
					}];
					throw err;
				});
				if (raw) return {
					error,
					result
				};
				if (error) throw new RpcRequestError({
					body,
					error,
					url: url_
				});
				return result;
			},
			retryCount,
			retryDelay,
			timeout,
			type: "http"
		}, {
			fetchOptions,
			url: url_
		});
	};
}
//#endregion
//#region node_modules/viem/_esm/accounts/toAccount.js
/**
* @description Creates an Account from a custom signing implementation.
*
* @returns A Local Account.
*/
function toAccount(source) {
	if (typeof source === "string") {
		if (!isAddress(source, { strict: false })) throw new InvalidAddressError({ address: source });
		return {
			address: source,
			type: "json-rpc"
		};
	}
	if (!isAddress(source.address, { strict: false })) throw new InvalidAddressError({ address: source.address });
	return {
		address: source.address,
		nonceManager: source.nonceManager,
		sign: source.sign,
		signAuthorization: source.signAuthorization,
		signMessage: source.signMessage,
		signTransaction: source.signTransaction,
		signTypedData: source.signTypedData,
		source: "custom",
		type: "local"
	};
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/sign.js
var extraEntropy = false;
/**
* @description Signs a hash with a given private key.
*
* @param hash The hash to sign.
* @param privateKey The private key to sign with.
*
* @returns The signature.
*/
async function sign({ hash, privateKey, to = "object" }) {
	const { r, s, recovery } = secp256k1.sign(hash.slice(2), privateKey.slice(2), {
		lowS: true,
		extraEntropy: isHex(extraEntropy, { strict: false }) ? hexToBytes(extraEntropy) : extraEntropy
	});
	const signature = {
		r: numberToHex(r, { size: 32 }),
		s: numberToHex(s, { size: 32 }),
		v: recovery ? 28n : 27n,
		yParity: recovery
	};
	return (() => {
		if (to === "bytes" || to === "hex") return serializeSignature({
			...signature,
			to
		});
		return signature;
	})();
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/signAuthorization.js
/**
* Signs an Authorization hash in [EIP-7702 format](https://eips.ethereum.org/EIPS/eip-7702): `keccak256('0x05' || rlp([chain_id, address, nonce]))`.
*/
async function signAuthorization(parameters) {
	const { chainId, nonce, privateKey, to = "object" } = parameters;
	const address = parameters.contractAddress ?? parameters.address;
	const signature = await sign({
		hash: hashAuthorization({
			address,
			chainId,
			nonce
		}),
		privateKey,
		to
	});
	if (to === "object") return {
		address,
		chainId,
		nonce,
		...signature
	};
	return signature;
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/signMessage.js
/**
* @description Calculates an Ethereum-specific signature in [EIP-191 format](https://eips.ethereum.org/EIPS/eip-191):
* `keccak256("\x19Ethereum Signed Message:\n" + len(message) + message))`.
*
* @returns The signature.
*/
async function signMessage({ message, privateKey }) {
	return await sign({
		hash: hashMessage(message),
		privateKey,
		to: "hex"
	});
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/signTransaction.js
async function signTransaction(parameters) {
	const { privateKey, transaction, serializer = serializeTransaction } = parameters;
	return await serializer(transaction, await sign({
		hash: keccak256(await serializer((() => {
			if (transaction.type === "eip4844") return {
				...transaction,
				sidecars: false
			};
			return transaction;
		})())),
		privateKey
	}));
}
//#endregion
//#region node_modules/viem/_esm/accounts/utils/signTypedData.js
/**
* @description Signs typed data and calculates an Ethereum-specific signature in [https://eips.ethereum.org/EIPS/eip-712](https://eips.ethereum.org/EIPS/eip-712):
* `sign(keccak256("\x19\x01" ‖ domainSeparator ‖ hashStruct(message)))`.
*
* @returns The signature.
*/
async function signTypedData(parameters) {
	const { privateKey, ...typedData } = parameters;
	return await sign({
		hash: hashTypedData(typedData),
		privateKey,
		to: "hex"
	});
}
//#endregion
//#region node_modules/viem/_esm/accounts/privateKeyToAccount.js
/**
* @description Creates an Account from a private key.
*
* @returns A Private Key Account.
*/
function privateKeyToAccount(privateKey, options = {}) {
	const { nonceManager } = options;
	const publicKey = toHex(secp256k1.getPublicKey(privateKey.slice(2), false));
	return {
		...toAccount({
			address: publicKeyToAddress(publicKey),
			nonceManager,
			async sign({ hash }) {
				return sign({
					hash,
					privateKey,
					to: "hex"
				});
			},
			async signAuthorization(authorization) {
				return signAuthorization({
					...authorization,
					privateKey
				});
			},
			async signMessage({ message }) {
				return signMessage({
					message,
					privateKey
				});
			},
			async signTransaction(transaction, { serializer } = {}) {
				return signTransaction({
					privateKey,
					transaction,
					serializer
				});
			},
			async signTypedData(typedData) {
				return signTypedData({
					...typedData,
					privateKey
				});
			}
		}),
		publicKey,
		source: "privateKey"
	};
}
//#endregion
//#region node_modules/viem/_esm/accounts/index.js
var accounts_exports = /* @__PURE__ */ __exportAll({ privateKeyToAccount: () => privateKeyToAccount });
//#endregion
//#region node_modules/viem/_esm/chains/definitions/polygon.js
var polygon = /*#__PURE__*/ defineChain({
	id: 137,
	name: "Polygon",
	blockTime: 2e3,
	nativeCurrency: {
		name: "POL",
		symbol: "POL",
		decimals: 18
	},
	rpcUrls: { default: { http: ["https://polygon.drpc.org"] } },
	blockExplorers: { default: {
		name: "PolygonScan",
		url: "https://polygonscan.com",
		apiUrl: "https://api.etherscan.io/v2/api"
	} },
	contracts: { multicall3: {
		address: "0xca11bde05977b3631167028862be2a173976ca11",
		blockCreated: 25770160
	} }
});
//#endregion
//#region node_modules/@polymarket/client/dist/viem.js
var viem_exports = /* @__PURE__ */ __exportAll({
	privateKey: () => b,
	signerFrom: () => q
});
function H(t) {
	return t.account !== void 0;
}
function q(t) {
	r(H(t), "Wallet client with account is required");
	let n = t.account, e = b$2(typeof t.account == "string" ? t.account : t.account.address);
	return {
		getAddress() {
			return Promise.resolve(e);
		},
		async signTypedData(r) {
			return R$4(await I(t, {
				account: n,
				...r
			}));
		},
		async signMessage(r) {
			return R$4(await R(t, {
				account: n,
				message: { raw: r }
			}));
		},
		async sendTransaction({ chainId: r, ...f }) {
			await K(t, r);
			return new s(await A(t, {
				account: n,
				...f
			}), t);
		}
	};
}
function b(t, n = {}) {
	if (!a(t)) throw new m$1("Expected a hex-encoded 32-byte private key.");
	return q(createWalletClient({
		account: privateKeyToAccount(t),
		chain: n.chain ?? polygon,
		transport: n.transport ?? http()
	}));
}
async function A(t, n) {
	try {
		let e = await t.sendTransaction(n);
		return B$1(e);
	} catch (e) {
		c(e);
	}
}
async function K(t, n) {
	try {
		let e = t.chain?.id ?? await t.getChainId();
		if (e !== n) throw new Z$1(`Wallet client is connected to chain ${e}, expected ${n}`);
	} catch (e) {
		throw e instanceof Z$1 ? e : Z$1.fromError(e, "Could not resolve wallet client chain ID");
	}
}
async function I(t, n) {
	try {
		return await t.signTypedData(n);
	} catch (e) {
		c(e);
	}
}
async function R(t, n) {
	try {
		return await t.signMessage(n);
	} catch (e) {
		c(e);
	}
}
function c(t) {
	if (t instanceof UserRejectedRequestError) throw $.fromError(t);
	if (t instanceof TransactionExecutionError) {
		let n = t.walk((e) => e instanceof UserRejectedRequestError);
		if (n) throw $.fromError(n);
	}
	throw Z$1.fromError(t);
}
var s = class {
	transactionId = null;
	#t;
	#n;
	constructor(n, e) {
		this.#t = B$1(n), this.#n = e;
	}
	get transactionHash() {
		return this.#t;
	}
	async wait() {
		try {
			let n$1 = await waitForTransactionReceipt(this.#n, { hash: this.#t }), e = B$1(n$1.transactionHash);
			if (this.#t = e, n$1.status === "reverted") throw new v(`Transaction ${e} reverted`);
			return {
				transactionHash: e,
				transactionId: null
			};
		} catch (n) {
			throw n instanceof WaitForTransactionReceiptTimeoutError ? new R$3(`Timed out waiting for transaction ${this.#t} to settle`, { cause: n }) : E.fromError(n);
		}
	}
};
//#endregion
export { AbiFunctionSignatureNotFoundError as A, slice as C, AbiErrorNotFoundError as D, AbiErrorInputsNotFoundError as E, formatAbiItem as F, dist_exports as I, BaseError as M, size$1 as N, AbiFunctionNotFoundError as O, isHex as P, encodeAbiParameters as S, concatHex as T, decodeErrorResult as _, readResponseBody as a, getAbiItem as b, batchGatewayAbi as c, ResponseBodyTooLargeError as d, TimeoutError as f, stringify as g, isAbortError as h, anySignal as i, InvalidArrayError as j, AbiFunctionOutputsNotFoundError as k, isAddressEqual as l, getUrl as m, accounts_exports as n, call as o, getAbortError as p, withTimeout as r, getRevertErrorData as s, viem_exports as t, HttpRequestError as u, decodeAbiParameters as v, concat as w, toFunctionSelector as x, solidityError as y };
