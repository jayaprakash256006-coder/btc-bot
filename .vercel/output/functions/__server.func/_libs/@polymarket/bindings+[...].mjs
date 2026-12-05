//#region node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
	const numericValues = Object.values(entries).filter((v) => typeof v === "number");
	return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
}
function joinValues(array, separator = "|") {
	return array.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
	if (typeof value === "bigint") return value.toString();
	return value;
}
var Cached = class {
	constructor(getter) {
		this._getter = getter;
		this._value = void 0;
	}
	get value() {
		const getter = this._getter;
		if (getter !== void 0) {
			this._value = getter();
			this._getter = void 0;
		}
		return this._value;
	}
};
function cached(getter) {
	return new Cached(getter);
}
function nullish(input) {
	return input === null || input === void 0;
}
function cleanRegex(source) {
	const start = source.startsWith("^") ? 1 : 0;
	const end = source.endsWith("$") ? source.length - 1 : source.length;
	return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
	const ratio = val / step;
	const roundedRatio = Math.round(ratio);
	const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
	if (Math.abs(ratio - roundedRatio) < tolerance) return 0;
	return ratio - roundedRatio;
}
function assignProp(target, prop, value) {
	Object.defineProperty(target, prop, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
}
/**
* Whichever object a def's `shape` currently answers from: the one the caller passed until the first read, the frozen copy after it.
*
* Its keys and descriptors read without invoking anything, which is what lets a discriminated union check its discriminator, and the cycle walk read a shape, without resolving a getter that references the schema being constructed. A def that answers `shape` from an accessor of its own has none.
*/
function rawShape(def) {
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
	return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
	Object.defineProperty(target, key, {
		get() {
			const value = getter();
			assignProp(this, key, value);
			return value;
		},
		enumerable: true,
		configurable: true
	});
}
function putProp(target, key, value) {
	if (key in target) assignProp(target, key, value);
	else target[key] = value;
}
/**
* Copies `keys` of `source`'s shape onto `target`, each value passed through `wrap`.
*
* A key the source has resolved is copied through now, so the derived shape states it outright and nothing has to resolve it to learn what it holds. A key the source still defers stays deferred, and reads back through the source's own `shape`, so it resolves once and both shapes get that one schema.
*/
function mirrorShape(target, source, keys, wrap) {
	const raw = sourceShape(source);
	for (const key of keys) {
		const desc = Object.getOwnPropertyDescriptor(raw, key);
		if (!desc.enumerable) continue;
		if (desc.get) deferProp(target, key, () => {
			const value = source._zod.def.shape[key];
			return wrap ? wrap(value, key) : value;
		});
		else putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
	}
}
function mirrorProps(target, source) {
	for (const key of Reflect.ownKeys(source)) {
		const desc = Object.getOwnPropertyDescriptor(source, key);
		if (!desc.enumerable) continue;
		if (desc.get) deferProp(target, key, () => source[key]);
		else putProp(target, key, desc.value);
	}
}
function mergeDefs(...defs) {
	const mergedDescriptors = {};
	for (const def of defs) {
		const descriptors = Object.getOwnPropertyDescriptors(def);
		Object.assign(mergedDescriptors, descriptors);
	}
	return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
	return JSON.stringify(str);
}
function slugify(input) {
	return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
	return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__*/ cached(() => {
	if (globalConfig.jitless) return false;
	if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) return false;
	try {
		new Function("");
		return true;
	} catch (_) {
		return false;
	}
});
function isPlainObject(o) {
	if (isObject(o) === false) return false;
	const ctor = o.constructor;
	if (ctor === void 0) return true;
	if (typeof ctor !== "function") return true;
	const prot = ctor.prototype;
	if (isObject(prot) === false) return false;
	if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) return false;
	return true;
}
function shallowClone(o) {
	if (isPlainObject(o)) return { ...o };
	if (Array.isArray(o)) return [...o];
	if (o instanceof Map) return new Map(o);
	if (o instanceof Set) return new Set(o);
	return o;
}
var propertyKeyTypes = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function escapeRegex(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
	const cl = new inst._zod.constr(def ?? inst._zod.def);
	if (!def || params?.parent) cl._zod.parent = inst;
	return cl;
}
function normalizeParams(_params) {
	const params = _params;
	if (!params) return {};
	if (typeof params === "string") return { error: () => params };
	if (params?.message !== void 0) {
		if (params?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
		params.error = params.message;
	}
	delete params.message;
	if (typeof params.error === "string") return {
		...params,
		error: () => params.error
	};
	return params;
}
function stringifyPrimitive(value) {
	if (typeof value === "bigint") return value.toString() + "n";
	if (typeof value === "string") return `"${value}"`;
	return `${value}`;
}
function optionalKeys(shape) {
	return Object.keys(shape).filter((k) => {
		return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
	});
}
var NUMBER_FORMAT_RANGES = /*@__PURE__*/ (() => ({
	safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
	int32: [-2147483648, 2147483647],
	uint32: [0, 4294967295],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
var BIGINT_FORMAT_RANGES = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
	const newShape = {};
	mirrorShape(newShape, schema, maskedKeys(schema, mask));
	return clone(schema, mergeDefs(currDef, {
		shape: newShape,
		checks: []
	}));
}
function maskedKeys(schema, mask) {
	const raw = sourceShape(schema);
	const keys = [];
	for (const key of Reflect.ownKeys(mask)) {
		if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) throw new Error(`Unrecognized key: "${String(key)}"`);
		if (mask[key]) keys.push(key);
	}
	return keys;
}
function omit(schema, mask) {
	const currDef = schema._zod.def;
	const checks = currDef.checks;
	if (checks && checks.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
	const omitted = new Set(maskedKeys(schema, mask));
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
	return clone(schema, mergeDefs(currDef, {
		shape: newShape,
		checks: []
	}));
}
function extend(schema, shape) {
	if (!isPlainObject(shape)) throw new Error("Invalid input to extend: expected a plain object");
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) {
		const existingShape = sourceShape(schema);
		for (const key of Reflect.ownKeys(shape)) if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
	mirrorProps(newShape, shape);
	return newShape;
}
function safeExtend(schema, shape) {
	if (!isPlainObject(shape)) throw new Error("Invalid input to safeExtend: expected a plain object");
	return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
	if (!b?._zod?.def) throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (a._zod.def.checks?.length) throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	const newShape = {};
	mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
	mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
	return clone(a, mergeDefs(a._zod.def, {
		shape: newShape,
		get catchall() {
			return b._zod.def.catchall;
		},
		checks: b._zod.def.checks ?? []
	}));
}
function partial(Class, schema, mask, name = "partial") {
	const checks = schema._zod.def.checks;
	if (checks && checks.length > 0) throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({
		type: "optional",
		innerType: value
	})));
	return clone(schema, mergeDefs(schema._zod.def, {
		shape: newShape,
		checks: []
	}));
}
function required(Class, schema, mask) {
	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
	const newShape = {};
	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => selected && !selected.has(key) ? value : new Class({
		type: "nonoptional",
		innerType: value
	}));
	return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue !== true) return true;
	return false;
}
function explicitlyAborted(x, startIndex = 0) {
	if (x.aborted === true) return true;
	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue === false) return true;
	return false;
}
function prefixIssues(path, issues) {
	return issues.map((iss) => {
		var _a;
		(_a = iss).path ?? (_a.path = []);
		iss.path.unshift(path);
		return iss;
	});
}
function unwrapMessage(message) {
	return typeof message === "string" ? message : message?.message;
}
/** The leading size checks of `defChecks` that set an upper bound, each paired with it. */
function sizeCaps(defChecks) {
	const caps = [];
	for (const ch of defChecks ?? []) {
		const d = ch._zod.def;
		if (!/_(length|size)$|_equals$/.test(d.check)) break;
		const max = d.maximum ?? d.length ?? d.size;
		if (max >= 0) caps.push([max, ch]);
	}
	return caps;
}
function attachSchema(issues, start, inst) {
	var _a;
	for (let i = start; i < issues.length; i++) (_a = issues[i]).schema ?? (_a.schema = inst);
}
function finalizeIssue(iss, ctx, config) {
	var _a;
	const traits = iss.inst?._zod?.traits;
	if (traits?.has("$ZodType")) {
		if (traits.has("$ZodCheck")) (_a = iss).schema ?? (_a.schema = iss.inst);
		else iss.schema = iss.inst;
	}
	const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
	const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
	const full = {};
	for (const k of Object.keys(iss)) {
		if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__") continue;
		full[k] = iss[k];
	}
	full.path ?? (full.path = []);
	full.message = message;
	if (ctx?.reportInput) full.input = iss.input;
	return full;
}
var highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
	const units = str.length;
	if (!highSurrogate.test(str)) return units;
	let count = units;
	for (let i = 0; i < units - 1; i++) if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
		count--;
		i++;
	}
	return count;
}
function getLengthableOrigin(input) {
	if (Array.isArray(input)) return "array";
	if (typeof input === "string") return "string";
	return "unknown";
}
function parsedType(data) {
	const t = typeof data;
	switch (t) {
		case "number": return Number.isNaN(data) ? "nan" : "number";
		case "object": {
			if (data === null) return "null";
			if (Array.isArray(data)) return "array";
			const obj = data;
			if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) return obj.constructor.name;
		}
	}
	return t;
}
function issue(...args) {
	const [iss, input, inst] = args;
	if (typeof iss === "string") return {
		message: iss,
		code: "custom",
		input,
		inst
	};
	return { ...iss };
}
/**
* Installs a trait's members on its prototype. Each value builds that member for the instance on first read; the built value shadows the accessor as an own property, so a detached `const { parse } = schema` keeps working.
*
* Call this from a `proto` initializer, which runs once per prototype — never per instance.
*/
function members(proto, table) {
	for (const key in table) {
		const desc = Object.getOwnPropertyDescriptor(table, key);
		if (desc.get) Object.defineProperty(proto, key, {
			...desc,
			enumerable: false
		});
		else defineBound(proto, key, desc.value);
	}
}
/** Shadows a prototype member with an own value, so a getter that builds from the instance runs once. */
function own(inst, key, value, enumerable = true) {
	Object.defineProperty(inst, key, {
		configurable: true,
		writable: true,
		enumerable,
		value
	});
	return value;
}
/** Like {@link own}, for a member that was never an own data property and has to stay out of `Object.keys`. */
function hide(inst, key, value) {
	return own(inst, key, value, false);
}
/** Adds members a table derives from the instance: each builds on first read and shadows as own data, and assignment shadows the same way, as when these were own properties. */
function derived(computes, table) {
	for (const key in computes) {
		const compute = computes[key];
		Object.defineProperty(table, key, {
			configurable: true,
			enumerable: true,
			get() {
				return own(this, key, compute(this));
			},
			set(value) {
				own(this, key, value);
			}
		});
	}
	return table;
}
function defineBound(proto, key, fn) {
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			return this == null ? fn : own(this, key, fn.bind(this));
		},
		set(value) {
			own(this, key, value);
		}
	});
}
/** Returns the prototype to install on, or `undefined` if this group is already installed on it. */
function claim(inst, sentinel) {
	const proto = Object.getPrototypeOf(inst);
	return sentinel in proto ? void 0 : proto;
}
var installing;
var broke = false;
var breaker = {
	configurable: true,
	get() {
		broke = true;
	}
};
/**
* Installs a lazily-derived internal on the `_zod` prototype of `inst`'s
* constructor, computed from the internals object itself and cached there on
* first read. One accessor per constructor rather than one per instance.
*/
function defineLazyInternal(inst, key, compute) {
	const proto = Object.getPrototypeOf(inst._zod);
	if (key in proto && installing !== inst._zod) {
		installing = void 0;
		return;
	}
	installing = inst._zod;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			Object.defineProperty(this, key, breaker);
			const outer = broke;
			broke = false;
			try {
				const value = compute(this);
				if (broke) delete this[key];
				else Object.defineProperty(this, key, {
					configurable: true,
					writable: true,
					value
				});
				broke = broke || outer;
				return value;
			} catch (err) {
				delete this[key];
				broke = broke || outer;
				throw err;
			}
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				value
			});
		}
	});
}
/**
* Installs `key` on `inst`'s prototype, computed by `make` on first read and cached there as an own
* data property. One accessor per constructor rather than one per instance, because an own accessor
* puts every instance after the first into v8 dictionary mode. The key doubles as the sentinel.
*/
function installLazyProp(inst, key, make, enumerable) {
	const proto = claim(inst, key);
	if (!proto) return;
	Object.defineProperty(proto, key, {
		configurable: true,
		get() {
			const desc = {
				configurable: true,
				writable: true,
				enumerable,
				value: void 0
			};
			Object.defineProperty(this, key, desc);
			desc.value = make(this);
			Object.defineProperty(this, key, desc);
			return desc.value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				configurable: true,
				writable: true,
				enumerable,
				value
			});
		}
	});
}
/** Marks the thunk `_catch` synthesises for a constant catch value. `Function.length` cannot tell that thunk from a user callback — rest and defaulted parameters both report arity 0 — and a user callback reads `ctx.error`, whose issues only finalize correctly against the caller's per-parse error map. Provenance can say what arity cannot. A plain string key rather than `Symbol.for`, whose call at module scope no bundler can prove pure — the same shape that anchored `urlCanParse` into every build. */
var CONSTANT_CATCH = "~constantCatch";
/** Wraps a constant catch value in a thunk tagged with {@link CONSTANT_CATCH}. */
function constantCatch(value) {
	const fn = () => value;
	fn[CONSTANT_CATCH] = true;
	return fn;
}
//#endregion
//#region node_modules/zod/v4/core/core.js
var _a$1;
/** A special constant with type `never` */
var NEVER = /*@__PURE__*/ Object.freeze({ status: "aborted" });
var _zodDesc = {
	value: void 0,
	enumerable: false
};
var _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
	const E = _E;
	if (E) {
		const saved = E.stackTraceLimit;
		if (typeof saved === "number") {
			try {
				E.stackTraceLimit = 0;
			} catch {
				_E = null;
				return new Definition();
			}
			try {
				return new Definition();
			} finally {
				E.stackTraceLimit = saved;
			}
		}
	}
	return new Definition();
}
function $constructor(name, initializer, proto, params) {
	const zodProto = {};
	function Internals(def) {
		this.def = def;
		this.constr = _;
		this.traits = /* @__PURE__ */ new Set();
	}
	Internals.prototype = zodProto;
	const protoMembers = proto;
	const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
	function init(inst, def) {
		if (!inst._zod) {
			_zodDesc.value = new Internals(def);
			try {
				Object.defineProperty(inst, "_zod", _zodDesc);
			} finally {
				_zodDesc.value = void 0;
			}
		} else if (inst._zod.traits.has(name)) return;
		inst._zod.traits.add(name);
		initializer(inst, def);
		if (initialized) {
			const own = Object.getPrototypeOf(inst);
			const ctorProto = inst._zod.constr.prototype;
			let up = own;
			while (up && up !== ctorProto) up = Object.getPrototypeOf(up);
			const target = up ?? own;
			if (!initialized.has(target)) {
				initialized.add(target);
				members(target, protoMembers);
			}
		}
		const proto = _.prototype;
		for (const k in proto) {
			if (!Object.prototype.hasOwnProperty.call(proto, k)) continue;
			if (!(k in inst)) inst[k] = proto[k].bind(inst);
		}
	}
	const Parent = params?.Parent ?? Object;
	class Definition extends Parent {}
	Object.defineProperty(Definition, "name", { value: name });
	function _(def) {
		const inst = params?.Parent ? newError(Definition) : this;
		init(inst, def);
		const deferred = inst._zod.deferred;
		if (deferred) {
			for (const fn of deferred) fn();
			inst._zod.deferred = void 0;
		}
		const pp = globalThis.__zod_globalConfig?.postProcessor;
		if (pp) pp(inst);
		return inst;
	}
	Object.defineProperty(_, "init", { value: init });
	Object.defineProperty(_, Symbol.hasInstance, { value: (inst) => {
		if (params?.Parent && inst instanceof params.Parent) return true;
		return inst?._zod?.traits?.has(name);
	} });
	Object.defineProperty(_, "name", { value: name });
	return _;
}
var $ZodAsyncError = class extends Error {
	constructor() {
		super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
	}
};
var $ZodEncodeError = class extends Error {
	constructor(name) {
		super(`Encountered unidirectional transform during encode: ${name}`);
		this.name = "ZodEncodeError";
	}
};
(_a$1 = globalThis).__zod_globalConfig ?? (_a$1.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
	if (newConfig) Object.assign(globalConfig, newConfig);
	return globalConfig;
}
//#endregion
//#region node_modules/zod/v4/core/errors.js
function _getMessage() {
	const internals = this._zod;
	internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
	return internals.message;
}
function _setMessage(value) {
	this._zod.message = value;
}
var _messageDesc = {
	get: _getMessage,
	set: _setMessage,
	enumerable: true,
	configurable: true
};
var _issuesDesc = {
	value: void 0,
	enumerable: false
};
var _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
var initializer$1 = (inst, def) => {
	inst.name = "$ZodError";
	_issuesDesc.value = def;
	Object.defineProperty(inst, "issues", _issuesDesc);
	_issuesDesc.value = void 0;
	Object.defineProperty(inst, "message", _messageDesc);
	const proto = Object.getPrototypeOf(inst);
	if (!_installedToString.has(proto)) {
		_installedToString.add(proto);
		Object.defineProperty(proto, "toString", {
			configurable: true,
			enumerable: false,
			get() {
				const value = () => this.message;
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
				return value;
			},
			set(value) {
				Object.defineProperty(this, "toString", {
					value,
					configurable: true,
					writable: true
				});
			}
		});
	}
};
var $ZodError = $constructor("$ZodError", initializer$1);
$constructor("$ZodError", initializer$1, void 0, { Parent: Error });
/** Get-or-create `obj[key]` as an own data property. A path segment naming an inherited member
* ("toString", "constructor") would otherwise read through to the prototype, and assigning
* "__proto__" would hit the setter instead of creating a key. */
function node(obj, key, make) {
	if (!Object.prototype.hasOwnProperty.call(obj, key)) {
		if (key === "__proto__") Object.defineProperty(obj, key, {
			value: make(),
			writable: true,
			enumerable: true,
			configurable: true
		});
		else obj[key] = make();
	}
	return obj[key];
}
function flattenError(error, mapper = (issue) => issue.message) {
	const fieldErrors = {};
	const formErrors = [];
	for (const sub of error.issues) if (sub.path.length > 0) node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
	else formErrors.push(mapper(sub));
	return {
		formErrors,
		fieldErrors
	};
}
function formatError(error, mapper = (issue) => issue.message) {
	const fieldErrors = { _errors: [] };
	const processError = (error, path = []) => {
		for (const issue of error.issues) if (issue.code === "invalid_union" && issue.errors.length) issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
		else if (issue.code === "invalid_key") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else if (issue.code === "invalid_element") processError({ issues: issue.issues }, [...path, ...issue.path]);
		else {
			const fullpath = [...path, ...issue.path];
			if (fullpath.length === 0) fieldErrors._errors.push(mapper(issue));
			else {
				let curr = fieldErrors;
				let i = 0;
				while (i < fullpath.length) {
					const el = fullpath[i];
					const terminal = i === fullpath.length - 1;
					if (el === "_errors") {
						if (terminal) curr._errors.push(mapper(issue));
						i++;
						continue;
					}
					if (!Object.prototype.hasOwnProperty.call(curr, el)) Object.defineProperty(curr, el, {
						value: { _errors: [] },
						enumerable: true,
						writable: true,
						configurable: true
					});
					const node = curr[el];
					if (terminal) node._errors.push(mapper(issue));
					curr = node;
					i++;
				}
			}
		}
	};
	processError(error);
	return fieldErrors;
}
//#endregion
//#region node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
	return {
		callee: params?.callee ?? callee,
		Err: params?.Err
	};
}
var _parse = (_Err) => {
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: false
		} : { async: false };
		const result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) throw new $ZodAsyncError();
		if (result.issues.length) {
			const e = new ((_params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, _params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
var _parseAsync = (_Err) => {
	const fn = async (schema, value, _ctx, params) => {
		const ctx = _ctx ? {
			..._ctx,
			async: true
		} : { async: true };
		let result = schema._zod.run({
			value,
			issues: []
		}, ctx);
		if (result instanceof Promise) result = await result;
		if (result.issues.length) {
			const e = new ((params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
			captureStackTrace(e, params?.callee ?? fn);
			throw e;
		}
		return result.value;
	};
	return fn;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: false
	} : { async: false };
	const result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError();
	return result.issues.length ? failure(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
function failure(Err, issues, ctx) {
	let error;
	return {
		success: false,
		get error() {
			if (!error) {
				error = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
				issues = void 0;
				ctx = void 0;
			}
			return error;
		},
		set error(e) {
			error = e;
			issues = void 0;
			ctx = void 0;
		}
	};
}
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true
	} : { async: true };
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length ? failure(_Err, result.issues, ctx) : {
		success: true,
		data: result.value
	};
};
var COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
var COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
var validate = ((schema, value, _ctx) => {
	const validator = schema._zod.bag.validator;
	if (validator !== void 0) {
		if (validator(value) !== COMPILE_INVALID) return true;
		if (validator.definite === true && _ctx === void 0) return false;
	}
	return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
	const ctx = _ctx ? {
		..._ctx,
		async: false,
		abortEarly: true
	} : {
		async: false,
		abortEarly: true
	};
	const fallbackRun = schema._zod.bag.fallbackRun;
	let result;
	if (fallbackRun) {
		ctx[COMPILE_FALLBACK] = true;
		result = fallbackRun({
			value,
			issues: []
		}, ctx);
	} else result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) throw new $ZodAsyncError();
	return result.issues.length === 0;
}
var validateAsync$1 = async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		async: true,
		abortEarly: true
	} : {
		async: true,
		abortEarly: true
	};
	let result = schema._zod.run({
		value,
		issues: []
	}, ctx);
	if (result instanceof Promise) result = await result;
	return result.issues.length === 0;
};
var _encode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return parse(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
var _decode = (_Err) => {
	const parse = _parse(_Err);
	const fn = (schema, value, _ctx, _params) => {
		return parse(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
var _encodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		const ctx = _ctx ? {
			..._ctx,
			direction: "backward"
		} : { direction: "backward" };
		return await parseAsync(schema, value, ctx, finalizeParams(fn, _params));
	};
	return fn;
};
var _decodeAsync = (_Err) => {
	const parseAsync = _parseAsync(_Err);
	const fn = async (schema, value, _ctx, _params) => {
		return await parseAsync(schema, value, _ctx, finalizeParams(fn, _params));
	};
	return fn;
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
	return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
	const ctx = _ctx ? {
		..._ctx,
		direction: "backward"
	} : { direction: "backward" };
	return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
	return _safeParseAsync(_Err)(schema, value, _ctx);
};
//#endregion
//#region node_modules/zod/v4/core/regexes.js
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
	return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
/** ISO 8601-1 duration regex. Does not support the 8601-2 extensions like negative durations or fractional/negative components. */
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
/** A regex for any UUID-like identifier: 8-4-4-4-12 hex pattern */
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
/** Returns a regex for validating an RFC 9562/4122 UUID.
*
* @param version Optionally specify a version 1-8. If no version is specified, all versions are supported. */
var uuid$1 = (version) => {
	if (!version) return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
	return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
/** Practical email validation */
var email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji$1 = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
	return new RegExp(_emoji$1, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
/** Anchors a pattern source. The interpolation lives here rather than at the call site because
* esbuild will not drop a `@__PURE__` call whose own argument interpolates a variable, but it
* will drop `anchor(dateSource)`. Keeping it inline pinned `date` into every bundle. */
function anchor(source) {
	return new RegExp(`^${source}$`);
}
var date$2 = /*@__PURE__*/ anchor(dateSource);
function timeSource(args) {
	const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
	return typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function time(args) {
	return new RegExp(`^${timeSource(args)}$`);
}
function datetime$1(args) {
	const opts = ["Z"];
	if (args.offset) opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
	const qualified = `${timeSource({
		precision: args.precision,
		seconds: true
	})}(?:${opts.join("|")})`;
	const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
	return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var anyString = /^[\s\S]{0,}$/;
var bigint$1 = /^-?\d+n?$/;
var integer = /^-?\d+$/;
var number$1 = /^-?\d+(?:\.\d+)?$/;
var boolean$1 = /^(?:true|false)$/i;
var _null$2 = /^null$/i;
var _undefined$2 = /^undefined$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;
//#endregion
//#region node_modules/zod/v4/core/checks.js
var $ZodCheck = /*@__PURE__*/ $constructor("$ZodCheck", (inst, def) => {
	var _a;
	inst._zod ?? (inst._zod = {});
	inst._zod.def = def;
	(_a = inst._zod).onattach ?? (_a.onattach = []);
});
/** Default `when` for length-based checks: run only on non-nullish values with a `length`. */
var _whenHasLength = (payload) => {
	const val = payload.value;
	return !nullish(val) && val.length !== void 0;
};
var numericOriginMap = {
	number: "number",
	bigint: "bigint",
	object: "date"
};
var $ZodCheckLessThan = /*@__PURE__*/ $constructor("$ZodCheckLessThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value <= def.value : payload.value < def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_big",
			maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckGreaterThan = /*@__PURE__*/ $constructor("$ZodCheckGreaterThan", (inst, def) => {
	$ZodCheck.init(inst, def);
	const origin = numericOriginMap[typeof def.value];
	inst._zod.check = (payload) => {
		if (def.inclusive ? payload.value >= def.value : payload.value > def.value) return;
		payload.issues.push({
			origin: numericOriginMap[typeof payload.value] ?? origin,
			code: "too_small",
			minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
			input: payload.value,
			inclusive: def.inclusive,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckMultipleOf = /*@__PURE__*/ $constructor("$ZodCheckMultipleOf", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.check = (payload) => {
		if (typeof payload.value !== typeof def.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
		if (typeof payload.value === "bigint" ? def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0) return;
		payload.issues.push({
			origin: typeof payload.value,
			code: "not_multiple_of",
			divisor: def.value,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckNumberFormat = /*@__PURE__*/ $constructor("$ZodCheckNumberFormat", (inst, def) => {
	$ZodCheck.init(inst, def);
	def.format = def.format || "float64";
	const isInt = def.format?.includes("int");
	const origin = isInt ? "int" : "number";
	const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
	inst._zod.check = (payload) => {
		const input = payload.value;
		if (isInt) {
			if (!Number.isInteger(input)) {
				payload.issues.push({
					expected: origin,
					format: def.format,
					code: "invalid_type",
					continue: false,
					input,
					inst
				});
				return;
			}
			if (!Number.isSafeInteger(input)) {
				if (input > 0) payload.issues.push({
					input,
					code: "too_big",
					maximum: Number.MAX_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				else payload.issues.push({
					input,
					code: "too_small",
					minimum: Number.MIN_SAFE_INTEGER,
					note: "Integers must be within the safe integer range.",
					inst,
					origin,
					inclusive: true,
					continue: !def.abort
				});
				return;
			}
		}
		if (input < minimum) payload.issues.push({
			origin: "number",
			input,
			code: "too_small",
			minimum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
		if (input > maximum) payload.issues.push({
			origin: "number",
			input,
			code: "too_big",
			maximum,
			inclusive: true,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckMaxLength = /*@__PURE__*/ $constructor("$ZodCheckMaxLength", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units > def.maximum ? codePointLength(input) : units) <= def.maximum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_big",
			maximum: def.maximum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckMinLength = /*@__PURE__*/ $constructor("$ZodCheckMinLength", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		if ((typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units) >= def.minimum) return;
		const origin = getLengthableOrigin(input);
		payload.issues.push({
			origin,
			code: "too_small",
			minimum: def.minimum,
			inclusive: true,
			input,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckLengthEquals = /*@__PURE__*/ $constructor("$ZodCheckLengthEquals", (inst, def) => {
	var _a;
	$ZodCheck.init(inst, def);
	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
	inst._zod.check = (payload) => {
		const input = payload.value;
		const units = input.length;
		const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
		if (length === def.length) return;
		const origin = getLengthableOrigin(input);
		const tooBig = length > def.length;
		payload.issues.push({
			origin,
			...tooBig ? {
				code: "too_big",
				maximum: def.length
			} : {
				code: "too_small",
				minimum: def.length
			},
			inclusive: true,
			exact: true,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckStringFormat = /*@__PURE__*/ $constructor("$ZodCheckStringFormat", (inst, def) => {
	var _a, _b;
	$ZodCheck.init(inst, def);
	if (def.pattern) (_a = inst._zod).check ?? (_a.check = (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: def.format,
			input: payload.value,
			...def.pattern ? { pattern: def.pattern.toString() } : {},
			inst,
			continue: !def.abort
		});
	});
	else (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /*@__PURE__*/ $constructor("$ZodCheckRegex", (inst, def) => {
	$ZodCheckStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		def.pattern.lastIndex = 0;
		if (def.pattern.test(payload.value)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: payload.value,
			pattern: def.pattern.toString(),
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckLowerCase = /*@__PURE__*/ $constructor("$ZodCheckLowerCase", (inst, def) => {
	def.pattern ?? (def.pattern = lowercase);
	$ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /*@__PURE__*/ $constructor("$ZodCheckUpperCase", (inst, def) => {
	def.pattern ?? (def.pattern = uppercase);
	$ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /*@__PURE__*/ $constructor("$ZodCheckIncludes", (inst, def) => {
	$ZodCheck.init(inst, def);
	const escapedRegex = escapeRegex(def.includes);
	def.pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
	inst._zod.check = (payload) => {
		if (payload.value.includes(def.includes, def.position)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: def.includes,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckStartsWith = /*@__PURE__*/ $constructor("$ZodCheckStartsWith", (inst, def) => {
	$ZodCheck.init(inst, def);
	const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
	def.pattern ?? (def.pattern = pattern);
	inst._zod.check = (payload) => {
		if (payload.value.startsWith(def.prefix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: def.prefix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckEndsWith = /*@__PURE__*/ $constructor("$ZodCheckEndsWith", (inst, def) => {
	$ZodCheck.init(inst, def);
	const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
	def.pattern ?? (def.pattern = pattern);
	inst._zod.check = (payload) => {
		if (payload.value.endsWith(def.suffix)) return;
		payload.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: def.suffix,
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCheckOverwrite = /*@__PURE__*/ $constructor("$ZodCheckOverwrite", (inst, def) => {
	$ZodCheck.init(inst, def);
	inst._zod.check = (payload) => {
		payload.value = def.tx(payload.value);
	};
});
//#endregion
//#region node_modules/zod/v4/core/doc.js
var Doc = class {
	constructor(args = [], closed = {}) {
		this.content = [];
		this.indent = 0;
		this.args = args;
		this.closed = closed;
	}
	indented(fn) {
		this.indent += 1;
		try {
			fn(this);
		} finally {
			this.indent -= 1;
		}
	}
	write(arg) {
		if (typeof arg === "function") {
			arg(this, { execution: "sync" });
			arg(this, { execution: "async" });
			return;
		}
		const lines = arg.split("\n").filter((x) => x);
		const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
		const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
		for (const line of dedented) this.content.push(line);
	}
	compile() {
		const F = Function;
		const content = this?.content ?? [``];
		return new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${content.join("\n")}\n};`)(...Object.values(this.closed));
	}
};
//#endregion
//#region node_modules/zod/v4/core/versions.js
var version = {
	major: 4,
	minor: 6,
	patch: 7
};
//#endregion
//#region node_modules/zod/v4/core/schemas.js
var $ZodType = /*@__PURE__*/ $constructor("$ZodType", (inst, def) => {
	var _a;
	inst ?? (inst = {});
	inst._zod.def = def;
	inst._zod.bag = inst._zod.bag || {};
	inst._zod.version = version;
	const defChecks = inst._zod.def.checks;
	const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
	for (const ch of checks) for (const fn of ch._zod.onattach) fn(inst);
	if (checks.length === 0) {
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred?.push(() => {
			inst._zod.run = inst._zod.parse;
		});
	} else {
		const runChecks = (payload, checks, ctx) => {
			if (payload.memo) return payload;
			let isAborted = aborted(payload);
			let asyncResult;
			for (const ch of checks) {
				if (ch._zod.def.when) {
					if (explicitlyAborted(payload)) continue;
					if (!ch._zod.def.when(payload)) continue;
				} else if (isAborted) continue;
				const currLen = payload.issues.length;
				const _ = ch._zod.check(payload);
				if (_ instanceof Promise && ctx?.async === false) throw new $ZodAsyncError();
				if (asyncResult || _ instanceof Promise) asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
					await _;
					if (payload.issues.length === currLen) return;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				});
				else {
					if (payload.issues.length === currLen) continue;
					attachSchema(payload.issues, currLen, inst);
					if (!isAborted) isAborted = aborted(payload, currLen);
				}
			}
			if (asyncResult) return asyncResult.then(() => {
				return payload;
			});
			return payload;
		};
		const handleCanaryResult = (canary, payload, ctx) => {
			if (aborted(canary)) {
				canary.aborted = true;
				return canary;
			}
			const checkResult = runChecks(payload, checks, ctx);
			if (checkResult instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
			}
			return inst._zod.parse(checkResult, ctx);
		};
		inst._zod.run = (payload, ctx) => {
			if (ctx.skipChecks) return inst._zod.parse(payload, ctx);
			if (ctx.direction === "backward") {
				const canary = inst._zod.parse({
					value: payload.value,
					issues: []
				}, {
					...ctx,
					skipChecks: true
				});
				if (canary instanceof Promise) return canary.then((canary) => {
					return handleCanaryResult(canary, payload, ctx);
				});
				return handleCanaryResult(canary, payload, ctx);
			}
			const result = inst._zod.parse(payload, ctx);
			if (result instanceof Promise) {
				if (ctx.async === false) throw new $ZodAsyncError();
				return result.then((result) => runChecks(result, checks, ctx));
			}
			return runChecks(result, checks, ctx);
		};
	}
}, {
	get "~standard"() {
		return hide(this, "~standard", standardProps(this));
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	}
});
/** The Standard Schema surface for `inst`. Shared so wrappers can extend it without forcing it. */
var toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync(inst, value) {
	const ctx = { async: true };
	return toStandardResult(await inst._zod.run({
		value,
		issues: []
	}, ctx), ctx);
}
function standardProps(inst) {
	return {
		validate: (value) => {
			const ctx = { async: false };
			try {
				const r = inst._zod.run({
					value,
					issues: []
				}, ctx);
				if (!(r instanceof Promise)) return toStandardResult(r, ctx);
			} catch (_) {}
			return validateAsync(inst, value);
		},
		vendor: "zod",
		version: 1
	};
}
var $ZodString = /*@__PURE__*/ $constructor("$ZodString", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = def.pattern ?? anyString;
	inst._zod.parse = (payload, _) => {
		if (def.coerce) try {
			payload.value = String(payload.value);
		} catch (_) {}
		if (typeof payload.value === "string") return payload;
		payload.issues.push({
			expected: "string",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
var $ZodStringFormat = /*@__PURE__*/ $constructor("$ZodStringFormat", (inst, def) => {
	$ZodCheckStringFormat.init(inst, def);
	$ZodString.init(inst, def);
});
var $ZodGUID = /*@__PURE__*/ $constructor("$ZodGUID", (inst, def) => {
	def.pattern ?? (def.pattern = guid);
	$ZodStringFormat.init(inst, def);
});
var $ZodUUID = /*@__PURE__*/ $constructor("$ZodUUID", (inst, def) => {
	if (def.version) {
		const v = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[def.version];
		if (v === void 0) throw new Error(`Invalid UUID version: "${def.version}"`);
		def.pattern ?? (def.pattern = uuid$1(v));
	} else def.pattern ?? (def.pattern = uuid$1());
	$ZodStringFormat.init(inst, def);
});
var $ZodEmail = /*@__PURE__*/ $constructor("$ZodEmail", (inst, def) => {
	def.pattern ?? (def.pattern = email);
	$ZodStringFormat.init(inst, def);
});
function canParseURL(input) {
	try {
		if (typeof URL !== "undefined" && typeof URL.canParse === "function") return URL.canParse(input);
		new URL(input);
		return true;
	} catch {
		return false;
	}
}
function validateURL(trimmed, def) {
	if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) return canParseURL(trimmed) || 2;
	return parseURLObject(trimmed, def);
}
/** Parses a URL while preserving the non-normalizing HTTP guard. */
function parseURLObject(trimmed, def) {
	if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) return 1;
	try {
		if (typeof URL !== "undefined") {
			const URLStatic = URL;
			if (typeof URLStatic.parse === "function") return URLStatic.parse(trimmed) ?? 2;
		}
		return new URL(trimmed);
	} catch {
		return 2;
	}
}
var asciiTabOrNewline = /[\t\n\r]/g;
/** The URL parser deletes every ASCII tab, LF and CR from its input before it parses, so `new URL("https://exa\nmple.com")` reports on `example.com`. Applying the same deletion to the returned value closes the half of that divergence which can move the host; the parser's other rewrite, stripping C0 controls at the edges, cannot. */
function stripTabAndNewline(value) {
	return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url, hostname) {
	hostname.lastIndex = 0;
	return hostname.test(url.hostname);
}
function urlProtocolOk(url, protocol) {
	protocol.lastIndex = 0;
	return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
var $ZodURL = /*@__PURE__*/ $constructor("$ZodURL", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		try {
			const trimmed = payload.value.trim();
			const url = validateURL(trimmed, def);
			if (url === 1) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (url === 2) {
				payload.issues.push({
					code: "invalid_format",
					format: "url",
					input: payload.value,
					inst,
					continue: !def.abort
				});
				return;
			}
			if (url === true) {
				payload.value = stripTabAndNewline(trimmed);
				return;
			}
			if (def.hostname && !urlHostnameOk(url, def.hostname)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: def.hostname.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			if (def.protocol && !urlProtocolOk(url, def.protocol)) payload.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: def.protocol.source,
				input: payload.value,
				inst,
				continue: !def.abort
			});
			payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);
			return;
		} catch (_) {
			payload.issues.push({
				code: "invalid_format",
				format: "url",
				input: payload.value,
				inst,
				continue: !def.abort
			});
		}
	};
});
var $ZodEmoji = /*@__PURE__*/ $constructor("$ZodEmoji", (inst, def) => {
	def.pattern ?? (def.pattern = emoji());
	$ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /*@__PURE__*/ $constructor("$ZodNanoID", (inst, def) => {
	if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1)) throw new Error(`Invalid nanoid length: ${def.length}`);
	def.pattern ?? (def.pattern = def.length === void 0 ? nanoid : nanoidOfLength(def.length));
	$ZodStringFormat.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link $ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
var $ZodCUID = /*@__PURE__*/ $constructor("$ZodCUID", (inst, def) => {
	def.pattern ?? (def.pattern = cuid);
	$ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /*@__PURE__*/ $constructor("$ZodCUID2", (inst, def) => {
	def.pattern ?? (def.pattern = cuid2);
	$ZodStringFormat.init(inst, def);
});
var $ZodULID = /*@__PURE__*/ $constructor("$ZodULID", (inst, def) => {
	def.pattern ?? (def.pattern = ulid);
	$ZodStringFormat.init(inst, def);
});
var $ZodXID = /*@__PURE__*/ $constructor("$ZodXID", (inst, def) => {
	def.pattern ?? (def.pattern = xid);
	$ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /*@__PURE__*/ $constructor("$ZodKSUID", (inst, def) => {
	def.pattern ?? (def.pattern = ksuid);
	$ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /*@__PURE__*/ $constructor("$ZodISODateTime", (inst, def) => {
	def.pattern ?? (def.pattern = datetime$1(def));
	$ZodStringFormat.init(inst, def);
});
var $ZodISODate = /*@__PURE__*/ $constructor("$ZodISODate", (inst, def) => {
	def.pattern ?? (def.pattern = date$2);
	$ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /*@__PURE__*/ $constructor("$ZodISOTime", (inst, def) => {
	def.pattern ?? (def.pattern = time(def));
	$ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /*@__PURE__*/ $constructor("$ZodISODuration", (inst, def) => {
	def.pattern ?? (def.pattern = duration);
	$ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /*@__PURE__*/ $constructor("$ZodIPv4", (inst, def) => {
	def.pattern ?? (def.pattern = ipv4);
	$ZodStringFormat.init(inst, def);
});
/** An IPv6 address is written with hex digits, colons and dots, and nothing else. The guard is what makes the check below an IPv6 check: `new URL("http://[...]")` parses an authority, not an address, so `@` and `\` re-delimit it and `"::@1\\"` validates against the host `0.0.0.1`. The URL parser also deletes ASCII tab, LF and CR rather than failing, which is how `"::1\n"` validated as `::1`. */
var ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
	if (!ipv6Alphabet.test(value)) return false;
	return canParseURL(`http://[${value}]`);
}
var $ZodIPv6 = /*@__PURE__*/ $constructor("$ZodIPv6", (inst, def) => {
	def.pattern ?? (def.pattern = ipv6);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (!isValidIPv6(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodCIDRv4 = /*@__PURE__*/ $constructor("$ZodCIDRv4", (inst, def) => {
	def.pattern ?? (def.pattern = cidrv4);
	$ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
	const parts = value.split("/");
	if (parts.length !== 2) return false;
	const [address, prefix] = parts;
	if (!prefix) return false;
	const prefixNum = Number(prefix);
	if (`${prefixNum}` !== prefix) return false;
	if (prefixNum < 0 || prefixNum > 128) return false;
	return isValidIPv6(address);
}
var $ZodCIDRv6 = /*@__PURE__*/ $constructor("$ZodCIDRv6", (inst, def) => {
	def.pattern ?? (def.pattern = cidrv6);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (!isValidCIDRv6(payload.value)) payload.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
function isValidBase64(data) {
	if (data === "") return true;
	if (/\s/.test(data)) return false;
	if (data.length % 4 !== 0) return false;
	try {
		atob(data);
		return true;
	} catch {
		return false;
	}
}
var base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
var $ZodBase64 = /*@__PURE__*/ $constructor("$ZodBase64", (inst, def) => {
	def.pattern ?? (def.pattern = base64Charset);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidBase64(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
	if (!base64urlCharset.test(data)) return false;
	const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
	return isValidBase64(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
}
var $ZodBase64URL = /*@__PURE__*/ $constructor("$ZodBase64URL", (inst, def) => {
	def.pattern ?? (def.pattern = base64urlCharset);
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidBase64URL(payload.value)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodE164 = /*@__PURE__*/ $constructor("$ZodE164", (inst, def) => {
	def.pattern ?? (def.pattern = e164);
	$ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
	try {
		const tokensParts = token.split(".");
		if (tokensParts.length !== 3) return false;
		const [header] = tokensParts;
		if (!header) return false;
		const parsedHeader = JSON.parse(atob(header));
		if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT") return false;
		if (!parsedHeader.alg) return false;
		if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm)) return false;
		return true;
	} catch {
		return false;
	}
}
var $ZodJWT = /*@__PURE__*/ $constructor("$ZodJWT", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	inst._zod.check = (payload) => {
		if (isValidJWT(payload.value, def.alg)) return;
		payload.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: payload.value,
			inst,
			continue: !def.abort
		});
	};
});
var $ZodNumber = /*@__PURE__*/ $constructor("$ZodNumber", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = number$1;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Number(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) return payload;
		const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : void 0 : void 0;
		payload.issues.push({
			expected: "number",
			code: "invalid_type",
			input,
			inst,
			...received ? { received } : {}
		});
		return payload;
	};
});
var $ZodNumberFormat = /*@__PURE__*/ $constructor("$ZodNumberFormat", (inst, def) => {
	$ZodCheckNumberFormat.init(inst, def);
	$ZodNumber.init(inst, def);
});
var $ZodBoolean = /*@__PURE__*/ $constructor("$ZodBoolean", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = boolean$1;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = Boolean(payload.value);
		} catch (_) {}
		const input = payload.value;
		if (typeof input === "boolean") return payload;
		payload.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
var $ZodBigInt = /*@__PURE__*/ $constructor("$ZodBigInt", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = bigint$1;
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = BigInt(payload.value);
		} catch (_) {}
		if (typeof payload.value === "bigint") return payload;
		payload.issues.push({
			expected: "bigint",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
var $ZodUndefined = /*@__PURE__*/ $constructor("$ZodUndefined", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = _undefined$2;
	inst._zod.values = /* @__PURE__ */ new Set([void 0]);
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (typeof input === "undefined") return payload;
		payload.issues.push({
			expected: "undefined",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
var $ZodNull = /*@__PURE__*/ $constructor("$ZodNull", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.pattern = _null$2;
	inst._zod.values = /* @__PURE__ */ new Set([null]);
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (input === null) return payload;
		payload.issues.push({
			expected: "null",
			code: "invalid_type",
			input,
			inst
		});
		return payload;
	};
});
var $ZodUnknown = /*@__PURE__*/ $constructor("$ZodUnknown", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload) => payload;
});
var $ZodNever = /*@__PURE__*/ $constructor("$ZodNever", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _ctx) => {
		payload.issues.push({
			expected: "never",
			code: "invalid_type",
			input: payload.value,
			inst
		});
		return payload;
	};
});
var $ZodDate = /*@__PURE__*/ $constructor("$ZodDate", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _ctx) => {
		if (def.coerce) try {
			payload.value = new Date(payload.value);
		} catch (_err) {}
		const input = payload.value;
		const isDate = input instanceof Date;
		if (isDate && !Number.isNaN(input.getTime())) return payload;
		payload.issues.push({
			expected: "date",
			code: "invalid_type",
			input,
			...isDate ? { received: "Invalid Date" } : {},
			inst
		});
		return payload;
	};
});
function capSize(inst, size) {
	const caps = sizeCaps(inst._zod.def.checks);
	if (!caps.length) return;
	const cap = Math.min(...caps.map((c) => c[0]));
	const parse = inst._zod.parse;
	inst._zod.parse = (payload, ctx) => {
		const n = size(payload.value);
		if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
			for (const [max, ch] of sizeCaps(inst._zod.def.checks)) if (n > max && ch._zod.def.when(payload)) {
				const start = payload.issues.length;
				ch._zod.check(payload);
				payload.issues[start].continue = false;
				attachSchema(payload.issues, start, inst);
				return payload;
			}
		}
		return parse(payload, ctx);
	};
}
var arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult(result, final, index) {
	if (result.issues.length) final.issues.push(...prefixIssues(index, result.issues));
	final.value[index] = result.value;
}
var $ZodArray = /*@__PURE__*/ $constructor("$ZodArray", (inst, def) => {
	$ZodType.init(inst, def);
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				expected: "array",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
		const proms = [];
		const abortEarly = ctx?.abortEarly;
		for (let i = 0; i < input.length; i++) {
			const item = input[i];
			const result = def.element._zod.run({
				value: item,
				issues: []
			}, ctx);
			if (result instanceof Promise) proms.push(result.then((result) => handleArrayResult(result, payload, i)));
			else {
				handleArrayResult(result, payload, i);
				if (abortEarly && result.issues.length !== 0 && aborted(result)) break;
			}
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
	capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
	const isPresent = key in input;
	const isOptionalOut = optout === "optional";
	if (!isPresent && isOptionalOut && optin === "optional") return;
	if (result.issues.length) {
		if (optin !== void 0 && isOptionalOut && !isPresent) return;
		final.issues.push(...prefixIssues(key, result.issues));
	}
	if (!isPresent && optin === void 0) {
		if (!result.issues.length) final.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [key]
		});
		return;
	}
	if (result.value === void 0) {
		if (isPresent || optin === "defaulted" && !isOptionalOut) final.value[key] = void 0;
	} else final.value[key] = result.value;
}
var NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
	const keys = Object.keys(def.shape);
	const ownSymbols = Object.getOwnPropertySymbols(def.shape);
	const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
	const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
	for (const k of allKeys) if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
	const okeys = optionalKeys(def.shape);
	return {
		...def,
		allKeys,
		symbolKeys,
		keySet: new Set(keys),
		numKeys: keys.length,
		optionalKeys: new Set(okeys)
	};
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
	const unrecognized = [];
	const keySet = def.keySet;
	const _catchall = def.catchall._zod;
	const t = _catchall.def.type;
	const optin = _catchall.optin;
	const optout = _catchall.optout;
	let seen = 0;
	for (const key in input) {
		if (abortEarly && payload.issues.length !== seen) {
			if (aborted(payload, seen)) break;
			seen = payload.issues.length;
		}
		if (keySet.has(key)) continue;
		if (key === "__proto__") {
			if (t === "never") unrecognized.push(key);
			continue;
		}
		if (t === "never") {
			unrecognized.push(key);
			continue;
		}
		const r = _catchall.run({
			value: input[key],
			issues: []
		}, ctx);
		if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
		else handlePropertyResult(r, payload, key, input, optin, optout);
	}
	if (unrecognized.length) payload.issues.push({
		code: "unrecognized_keys",
		keys: unrecognized,
		input,
		inst,
		continue: true
	});
	if (!proms.length) return payload;
	return Promise.all(proms).then(() => {
		return payload;
	});
}
var $ZodObject = /*@__PURE__*/ $constructor("$ZodObject", (inst, def) => {
	$ZodType.init(inst, def);
	const desc = Object.getOwnPropertyDescriptor(def, "shape");
	const sh = desc?.get ? desc.get.raw : def.shape ?? {};
	if (sh) {
		const get = () => {
			const newSh = { ...sh };
			Object.defineProperty(def, "shape", { value: newSh });
			get.raw = newSh;
			return newSh;
		};
		get.raw = sh;
		Object.defineProperty(def, "shape", { get });
	}
	const _normalized = cached(() => normalizeDef(def));
	defineLazyInternal(inst, "propValues", (zod) => {
		const shape = zod.def.shape;
		const propValues = {};
		for (const key in shape) {
			const field = shape[key]._zod;
			if (field.values) {
				if (!Object.prototype.hasOwnProperty.call(propValues, key)) assignProp(propValues, key, /* @__PURE__ */ new Set());
				for (const v of field.values) propValues[key].add(v);
				if (field.optin !== void 0) propValues[key].add(void 0);
			}
		}
		return propValues;
	});
	const isObject$1 = isObject;
	const catchall = def.catchall;
	let value;
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject$1(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
		const proms = [];
		const shape = value.shape;
		const abortEarly = ctx?.abortEarly;
		let seen = payload.issues.length;
		for (const key of value.allKeys) {
			if (abortEarly && payload.issues.length !== seen) {
				if (aborted(payload, seen)) break;
				seen = payload.issues.length;
			}
			if (key === "__proto__") continue;
			const el = shape[key];
			const optin = el._zod.optin;
			const optout = el._zod.optout;
			const r = el._zod.run({
				value: input[key],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
			else handlePropertyResult(r, payload, key, input, optin, optout);
		}
		if (!catchall) return proms.length ? Promise.all(proms).then(() => payload) : payload;
		return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
	};
});
var $ZodObjectJIT = /*@__PURE__*/ $constructor("$ZodObjectJIT", (inst, def) => {
	$ZodObject.init(inst, def);
	const superParse = inst._zod.parse;
	const _normalized = cached(() => normalizeDef(def));
	const memo = globalConfig.memoizer;
	const generateFastpass = (shape) => {
		const normalized = _normalized.value;
		const syms = normalized.symbolKeys;
		const doc = new Doc(["payload", "ctx"], {
			shape,
			inst,
			memo,
			syms
		});
		const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
		const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		doc.write(`const input = payload.value;`);
		const ids = Object.create(null);
		let counter = 0;
		for (const key of normalized.allKeys) ids[key] = `key_${counter++}`;
		doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
		for (const key of normalized.allKeys) {
			if (key === "__proto__") continue;
			const id = ids[key];
			const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
			const isPresent = `${k} in input`;
			const schema = shape[key];
			const optin = schema?._zod?.optin;
			const isOptionalIn = optin !== void 0;
			const isOptionalOut = schema?._zod?.optout === "optional";
			doc.write(`const ${id} = ${parseStr(k)};`);
			if (isOptionalIn && isOptionalOut) {
				const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
				doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
			} else if (!isOptionalIn) doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
			else {
				doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
				if (optin === "defaulted") doc.write(`newResult[${k}] = ${id}.value;`);
				else doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
			}
		}
		doc.write(`payload.value = newResult;`);
		doc.write(`return payload;`);
		return doc.compile();
	};
	let fastpass;
	const isObject$2 = isObject;
	const jit = !globalConfig.jitless;
	const fastEnabled = jit && allowsEval.value;
	const catchall = def.catchall;
	let value;
	inst._zod.parse = (payload, ctx) => {
		value ?? (value = _normalized.value);
		const input = payload.value;
		if (!isObject$2(input)) {
			payload.issues.push({
				expected: "object",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
			if (!fastpass) fastpass = generateFastpass(def.shape);
			payload = fastpass(payload, ctx);
			if (!catchall) return payload;
			return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
		}
		return superParse(payload, ctx);
	};
});
function handleUnionResults(results, final, inst, ctx) {
	for (const result of results) if (result.issues.length === 0) {
		final.value = result.value;
		return final;
	}
	const nonaborted = results.filter((r) => !aborted(r));
	if (nonaborted.length === 1) {
		final.value = nonaborted[0].value;
		return nonaborted[0];
	}
	final.issues.push({
		code: "invalid_union",
		input: final.value,
		inst,
		errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
	});
	return final;
}
var $ZodUnion = /*@__PURE__*/ $constructor("$ZodUnion", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
	defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
	defineLazyInternal(inst, "values", (zod) => {
		if (zod.def.options.every((o) => o._zod.values)) return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		if (zod.def.options.every((o) => o._zod.pattern)) {
			const patterns = zod.def.options.map((o) => o._zod.pattern);
			return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
		}
	});
	const first = def.options.length === 1 ? def.options[0]._zod.run : null;
	inst._zod.parse = (payload, ctx) => {
		if (first) return first(payload, ctx);
		let async = false;
		const results = [];
		for (const option of def.options) {
			const result = option._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) {
				results.push(result);
				async = true;
			} else {
				if (result.issues.length === 0) return result;
				results.push(result);
			}
		}
		if (!async) return handleUnionResults(results, payload, inst, ctx);
		return Promise.all(results).then((results) => {
			return handleUnionResults(results, payload, inst, ctx);
		});
	};
});
function discriminatorMap(def) {
	const map = /* @__PURE__ */ new Map();
	for (const option of def.options) {
		const values = option._zod.propValues?.[def.discriminator];
		if (!values || values.size === 0) throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
		for (const value of values) if (map.has(value)) {
			if (value !== void 0) throw new Error(`Duplicate discriminator value "${String(value)}"`);
			map.set(value, null);
		} else map.set(value, option);
	}
	return map;
}
var $ZodDiscriminatedUnion = /*@__PURE__*/ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
	def.inclusive = false;
	$ZodUnion.init(inst, def);
	const _super = inst._zod.parse;
	defineLazyInternal(inst, "propValues", (zod) => {
		const propValues = {};
		let undefinedCount = 0;
		for (const option of zod.def.options) {
			const pv = option._zod.propValues;
			if (!pv || Object.keys(pv).length === 0) throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
			if (pv[zod.def.discriminator]?.has(void 0)) undefinedCount++;
			for (const [k, v] of Object.entries(pv)) {
				if (!Object.prototype.hasOwnProperty.call(propValues, k)) assignProp(propValues, k, /* @__PURE__ */ new Set());
				for (const val of v) propValues[k].add(val);
			}
		}
		if (!zod.def.unionFallback && undefinedCount > 1) propValues[zod.def.discriminator]?.delete(void 0);
		return propValues;
	});
	def.options.forEach((option, i) => {
		const propShape = rawShape(option._zod.def);
		if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) throw new Error(`Invalid discriminated union option at index "${i}"`);
	});
	const disc = cached(() => discriminatorMap(def));
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!isObject(input)) {
			payload.issues.push({
				code: "invalid_type",
				expected: "object",
				input,
				inst
			});
			return payload;
		}
		const value = input?.[def.discriminator];
		const opt = disc.value.get(value);
		if (opt && (value !== void 0 || ctx.direction !== "backward")) return opt._zod.run(payload, ctx);
		if (def.unionFallback || ctx.direction === "backward") return _super(payload, ctx);
		payload.issues.push({
			code: "invalid_union",
			errors: [],
			note: "No matching discriminator",
			discriminator: def.discriminator,
			options: Array.from(disc.value.keys()).filter((value) => disc.value.get(value) !== null),
			input,
			path: [def.discriminator],
			inst
		});
		return payload;
	};
});
var $ZodIntersection = /*@__PURE__*/ $constructor("$ZodIntersection", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		const left = def.left._zod.run({
			value: input,
			issues: []
		}, ctx);
		const right = def.right._zod.run({
			value: input,
			issues: []
		}, ctx);
		if (left instanceof Promise || right instanceof Promise) return Promise.all([left, right]).then(([left, right]) => {
			return handleIntersectionResults(payload, left, right);
		});
		return handleIntersectionResults(payload, left, right);
	};
});
function mergeValues(a, b) {
	if (a === b) return {
		valid: true,
		data: a
	};
	if (a instanceof Date && b instanceof Date && +a === +b) return {
		valid: true,
		data: a
	};
	if (isPlainObject(a) && isPlainObject(b)) {
		const bKeys = Object.keys(b);
		const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
		const newObj = {
			...a,
			...b
		};
		if (Object.prototype.hasOwnProperty.call(newObj, "__proto__")) delete newObj.__proto__;
		for (const key of sharedKeys) {
			if (key === "__proto__") continue;
			const sharedValue = mergeValues(a[key], b[key]);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
			};
			newObj[key] = sharedValue.data;
		}
		return {
			valid: true,
			data: newObj
		};
	}
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length !== b.length) return {
			valid: false,
			mergeErrorPath: []
		};
		const newArray = [];
		for (let index = 0; index < a.length; index++) {
			const itemA = a[index];
			const itemB = b[index];
			const sharedValue = mergeValues(itemA, itemB);
			if (!sharedValue.valid) return {
				valid: false,
				mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
			};
			newArray.push(sharedValue.data);
		}
		return {
			valid: true,
			data: newArray
		};
	}
	return {
		valid: false,
		mergeErrorPath: []
	};
}
function handleIntersectionResults(result, left, right) {
	const unrecKeys = /* @__PURE__ */ new Map();
	let unrecIssue;
	const keyIssues = /* @__PURE__ */ new Map();
	const collect = (iss, side) => {
		let keys;
		if (iss.code === "unrecognized_keys" && !iss.path?.length) {
			unrecIssue ?? (unrecIssue = iss);
			keys = iss.keys;
		} else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
			const k = String(iss.path[0]);
			if (!keyIssues.has(k)) keyIssues.set(k, iss);
			keys = [k];
		} else return false;
		for (const k of keys) {
			if (!unrecKeys.has(k)) unrecKeys.set(k, {});
			unrecKeys.get(k)[side] = true;
		}
		return true;
	};
	for (const iss of left.issues) if (!collect(iss, "l")) result.issues.push(iss);
	for (const iss of right.issues) if (!collect(iss, "r")) result.issues.push(iss);
	const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
	if (bothKeys.length) {
		const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
		if (aggregated.length) result.issues.push({
			...unrecIssue,
			keys: aggregated
		});
		for (const k of bothKeys) if (!aggregated.includes(k) && keyIssues.has(k)) result.issues.push(keyIssues.get(k));
	}
	const merged = mergeValues(left.value, right.value);
	if (!merged.valid) {
		if (aborted(result)) return result;
		throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
	}
	result.value = merged.data;
	return result;
}
var $ZodTuple = /*@__PURE__*/ $constructor("$ZodTuple", (inst, def) => {
	$ZodType.init(inst, def);
	const items = def.items;
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!Array.isArray(input)) {
			payload.issues.push({
				input,
				inst,
				expected: "tuple",
				code: "invalid_type"
			});
			return payload;
		}
		payload.value = memo ? memo.alloc(inst, payload, [], ctx) : [];
		const proms = [];
		const optinStart = getTupleOptStart(items, "optin");
		const optoutStart = getTupleOptStart(items, "optout");
		if (!def.rest) {
			if (input.length < optinStart) {
				payload.issues.push({
					code: "too_small",
					minimum: optinStart,
					inclusive: true,
					input,
					inst,
					origin: "array"
				});
				return payload;
			}
			if (input.length > items.length) payload.issues.push({
				code: "too_big",
				maximum: items.length,
				inclusive: true,
				input,
				inst,
				origin: "array"
			});
		}
		const itemResults = new Array(items.length);
		const abortEarly = def.rest ? ctx?.abortEarly : void 0;
		let itemAborted = false;
		for (let i = 0; i < items.length; i++) {
			const r = items[i]._zod.run({
				value: input[i],
				issues: []
			}, ctx);
			if (r instanceof Promise) proms.push(r.then((rr) => {
				itemResults[i] = rr;
			}));
			else {
				itemResults[i] = r;
				if (abortEarly && !itemAborted && r.issues.length) itemAborted = aborted(r);
			}
		}
		if (def.rest && !itemAborted) {
			let i = items.length - 1;
			const rest = input.slice(items.length);
			let seen = payload.issues.length;
			for (const el of rest) {
				if (abortEarly && payload.issues.length !== seen) {
					if (aborted(payload, seen)) break;
					seen = payload.issues.length;
				}
				i++;
				const result = def.rest._zod.run({
					value: el,
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((r) => handleTupleResult(r, payload, i)));
				else handleTupleResult(result, payload, i);
			}
		}
		if (proms.length) return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input, optoutStart));
		return handleTupleResults(itemResults, payload, items, input, optoutStart);
	};
});
function getTupleOptStart(items, key) {
	for (let i = items.length - 1; i >= 0; i--) if (!(key === "optin" ? items[i]._zod.optin !== void 0 : items[i]._zod.optout === "optional")) return i + 1;
	return 0;
}
function handleTupleResult(result, final, index) {
	if (result.issues.length) final.issues.push(...prefixIssues(index, result.issues));
	final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input, optoutStart) {
	for (let i = 0; i < items.length; i++) {
		const r = itemResults[i];
		const isPresent = i < input.length;
		if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
			final.value.length = i;
			break;
		}
		if (r.issues.length) {
			if (!isPresent && i >= optoutStart) {
				final.value.length = i;
				break;
			}
			final.issues.push(...prefixIssues(i, r.issues));
		}
		final.value[i] = r.value;
	}
	for (let i = final.value.length - 1; i >= input.length; i--) if (items[i]._zod.optout === "optional" && final.value[i] === void 0) final.value.length = i;
	else break;
	return final;
}
var $ZodRecord = /*@__PURE__*/ $constructor("$ZodRecord", (inst, def) => {
	$ZodType.init(inst, def);
	const memo = globalConfig.memoizer;
	memo?.attach(inst);
	inst._zod.parse = (payload, ctx) => {
		const input = payload.value;
		if (!isPlainObject(input)) {
			payload.issues.push({
				expected: "record",
				code: "invalid_type",
				input,
				inst
			});
			return payload;
		}
		const proms = [];
		const values = def.keyType._zod.values;
		if (values && !def.partial) {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			const recordKeys = /* @__PURE__ */ new Set();
			for (const key of values) if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
				recordKeys.add(typeof key === "number" ? key.toString() : key);
				if (key === "__proto__") continue;
				const keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (keyResult.issues.length) {
					payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = keyResult.value;
				if (outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}
			}
			let unrecognized;
			for (const key in input) if (!recordKeys.has(key)) {
				if (def.mode === "loose") {
					if (key === "__proto__") continue;
					payload.value[key] = input[key];
				} else {
					unrecognized = unrecognized ?? [];
					unrecognized.push(key);
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		} else {
			payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
			let unrecognized;
			for (const key of Reflect.ownKeys(input)) {
				if (key === "__proto__") continue;
				if (!Object.prototype.propertyIsEnumerable.call(input, key)) continue;
				let keyResult = def.keyType._zod.run({
					value: key,
					issues: []
				}, ctx);
				if (keyResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
				if (typeof key === "string" && number$1.test(key) && keyResult.issues.length) {
					const retryResult = def.keyType._zod.run({
						value: Number(key),
						issues: []
					}, ctx);
					if (retryResult instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
					if (retryResult.issues.length === 0) keyResult = retryResult;
				}
				if (keyResult.issues.length) {
					if (def.mode === "loose") payload.value[key] = input[key];
					else if (values) {
						unrecognized = unrecognized ?? [];
						unrecognized.push(key);
					} else payload.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
						input: key,
						path: [key],
						inst
					});
					continue;
				}
				const outKey = keyResult.value;
				if (outKey === "__proto__") continue;
				const result = def.valueType._zod.run({
					value: input[key],
					issues: []
				}, ctx);
				if (result instanceof Promise) proms.push(result.then((result) => {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}));
				else {
					if (result.issues.length) payload.issues.push(...prefixIssues(key, result.issues));
					payload.value[outKey] = result.value;
				}
			}
			if (unrecognized && unrecognized.length > 0) payload.issues.push({
				code: "unrecognized_keys",
				input,
				inst,
				keys: unrecognized,
				continue: true
			});
		}
		if (proms.length) return Promise.all(proms).then(() => payload);
		return payload;
	};
});
var $ZodEnum = /*@__PURE__*/ $constructor("$ZodEnum", (inst, def) => {
	$ZodType.init(inst, def);
	const values = getEnumValues(def.entries);
	const valuesSet = new Set(values);
	inst._zod.values = valuesSet;
	defineLazyInternal(inst, "pattern", (zod) => {
		const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
		return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
	});
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (valuesSet.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values,
			input,
			inst
		});
		return payload;
	};
});
var $ZodLiteral = /*@__PURE__*/ $constructor("$ZodLiteral", (inst, def) => {
	$ZodType.init(inst, def);
	const values = new Set(def.values);
	inst._zod.values = values;
	defineLazyInternal(inst, "pattern", (zod) => {
		const vals = zod.def.values;
		return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
	});
	inst._zod.parse = (payload, _ctx) => {
		const input = payload.value;
		if (values.has(input)) return payload;
		payload.issues.push({
			code: "invalid_value",
			values: def.values,
			input,
			inst
		});
		return payload;
	};
});
var $ZodTransform = /*@__PURE__*/ $constructor("$ZodTransform", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "optional";
	globalConfig.memoizer?.guard(inst);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		const _out = def.transform(payload.value, payload);
		if (ctx.async) return (_out instanceof Promise ? _out : Promise.resolve(_out)).then((output) => {
			payload.value = output;
			return payload;
		});
		if (_out instanceof Promise) throw new $ZodAsyncError();
		payload.value = _out;
		return payload;
	};
});
function handleOptionalResult(payload, result) {
	payload.value = result.issues.length ? void 0 : result.value;
	return payload;
}
var $ZodOptional = /*@__PURE__*/ $constructor("$ZodOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	inst._zod.optout = "optional";
	defineLazyInternal(inst, "values", (zod) => {
		const values = zod.def.innerType._zod.values;
		return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
	});
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === void 0) {
			if (def.innerType._zod.optin !== "defaulted") return payload;
			const result = def.innerType._zod.run({
				value: payload.value,
				issues: []
			}, ctx);
			if (result instanceof Promise) return result.then((result) => handleOptionalResult(payload, result));
			return handleOptionalResult(payload, result);
		}
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodExactOptional = /*@__PURE__*/ $constructor("$ZodExactOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
	inst._zod.parse = (payload, ctx) => {
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodNullable = /*@__PURE__*/ $constructor("$ZodNullable", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "pattern", (zod) => {
		const pattern = zod.def.innerType._zod.pattern;
		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
	});
	defineLazyInternal(inst, "values", (zod) => {
		return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		if (payload.value === null) return payload;
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodDefault = /*@__PURE__*/ $constructor("$ZodDefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) {
			payload.value = def.defaultValue;
			/**
			* $ZodDefault returns the default value immediately in forward direction.
			* It doesn't pass the default value into the validator ("prefault"). There's no reason to pass the default value through validation. The validity of the default is enforced by TypeScript statically. Otherwise, it's the responsibility of the user to ensure the default is valid. In the case of pipes with divergent in/out types, you can specify the default on the `in` schema of your ZodPipe to set a "prefault" for the pipe.   */
			return payload;
		}
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleDefaultResult(result, def));
		return handleDefaultResult(result, def);
	};
});
function handleDefaultResult(payload, def) {
	if (payload.value === void 0) payload.value = def.defaultValue;
	return payload;
}
var $ZodPrefault = /*@__PURE__*/ $constructor("$ZodPrefault", (inst, def) => {
	$ZodType.init(inst, def);
	inst._zod.optin = "defaulted";
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		if (payload.value === void 0) payload.value = def.defaultValue;
		return def.innerType._zod.run(payload, ctx);
	};
});
var $ZodNonOptional = /*@__PURE__*/ $constructor("$ZodNonOptional", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => {
		const v = zod.def.innerType._zod.values;
		return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
	});
	inst._zod.parse = (payload, ctx) => {
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then((result) => handleNonOptionalResult(result, inst));
		return handleNonOptionalResult(result, inst);
	};
});
function handleNonOptionalResult(payload, inst) {
	if (!payload.issues.length && payload.value === void 0) payload.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: payload.value,
		inst
	});
	return payload;
}
function handleCatchResult(payload, result, def, ctx) {
	if (!result.issues.length) {
		payload.value = result.value;
		if (result.memo) payload.memo = true;
		return payload;
	}
	payload.value = def.catchValue({
		...result,
		value: payload.value,
		error: { issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config())) },
		input: payload.value
	});
	return payload;
}
var $ZodCatch = /*@__PURE__*/ $constructor("$ZodCatch", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run({
			value: payload.value,
			issues: []
		}, ctx);
		if (result instanceof Promise) return result.then((result) => handleCatchResult(payload, result, def, ctx));
		return handleCatchResult(payload, result, def, ctx);
	};
});
var $ZodPipe = /*@__PURE__*/ $constructor("$ZodPipe", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") {
			const right = def.out._zod.run(payload, ctx);
			if (right instanceof Promise) return right.then((right) => handlePipeResult(right, def.in, ctx));
			return handlePipeResult(right, def.in, ctx);
		}
		const left = def.in._zod.run(payload, ctx);
		if (left instanceof Promise) return left.then((left) => handlePipeResult(left, def.out, ctx));
		return handlePipeResult(left, def.out, ctx);
	};
});
function handlePipeResult(left, next, ctx) {
	if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
		left.aborted = true;
		return left;
	}
	return next._zod.run({
		value: left.value,
		issues: left.issues
	}, ctx);
}
var $ZodPreprocess = /*@__PURE__*/ $constructor("$ZodPreprocess", (inst, def) => {
	$ZodPipe.init(inst, def);
});
var $ZodReadonly = /*@__PURE__*/ $constructor("$ZodReadonly", (inst, def) => {
	$ZodType.init(inst, def);
	defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
	defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
	defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
	defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
	inst._zod.parse = (payload, ctx) => {
		if (ctx.direction === "backward") return def.innerType._zod.run(payload, ctx);
		const result = def.innerType._zod.run(payload, ctx);
		if (result instanceof Promise) return result.then(handleReadonlyResult);
		return handleReadonlyResult(result);
	};
});
function handleReadonlyResult(payload) {
	if (!payload.memo) payload.value = Object.freeze(payload.value);
	return payload;
}
var $ZodCustom = /*@__PURE__*/ $constructor("$ZodCustom", (inst, def) => {
	$ZodCheck.init(inst, def);
	$ZodType.init(inst, def);
	inst._zod.parse = (payload, _) => {
		return payload;
	};
	inst._zod.check = (payload) => {
		const input = payload.value;
		const r = def.fn(input);
		if (r instanceof Promise) return r.then((r) => handleRefineResult(r, payload, input, inst));
		handleRefineResult(r, payload, input, inst);
	};
});
function handleRefineResult(result, payload, input, inst) {
	if (!result) {
		const _iss = {
			code: "custom",
			input,
			inst,
			path: [...inst._zod.def.path ?? []],
			continue: !inst._zod.def.abort
		};
		if (inst._zod.def.params) _iss.params = inst._zod.def.params;
		payload.issues.push(issue(_iss));
	}
}
//#endregion
//#region node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError = class extends Error {
	constructor() {
		super(`Cannot parse a reference cycle that closes through a transform`);
		this.name = "ZodCyclicError";
	}
};
/** Keyed off the context object every schema in one parse call already shares. */
var STATE = "~memo";
var NO_ISSUES = [];
function isRef(value) {
	return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
	return issues.map((iss) => iss.path ? {
		...iss,
		path: iss.path.slice()
	} : { ...iss });
}
var recursive = /*@__PURE__*/ new WeakMap();
/** What the walk established, in order of certainty: ordered so the strongest answer among children wins. */
var NONE = 0;
var ASSUMED = 1;
var PROVEN = 2;
/** Whether this schema's subtree contains a cycle, so one parse can re-enter it. */
function isRecursive(inst, stack, resolve) {
	const cached = recursive.get(inst);
	if (cached !== void 0) return cached ? PROVEN : NONE;
	if (stack.has(inst)) return PROVEN;
	stack.add(inst);
	let result = NONE;
	const check = (child) => {
		if (result !== PROVEN && child?._zod) {
			const answer = isRecursive(child, stack, resolve);
			if (answer > result) result = answer;
		}
	};
	const shape = (sh, spread) => {
		let answer = NONE;
		for (const key of Reflect.ownKeys(sh)) {
			const desc = Object.getOwnPropertyDescriptor(sh, key);
			if (spread && !desc.enumerable) continue;
			const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;
			if (child > answer) answer = child;
		}
		return answer;
	};
	const merge = (answer) => {
		if (answer > result) result = answer;
	};
	const def = inst._zod.def;
	switch (def.type) {
		case "object": {
			const raw = rawShape(def);
			merge(raw ? shape(raw, true) : ASSUMED);
			check(def.catchall);
			break;
		}
		case "array":
			check(def.element);
			break;
		case "tuple":
			for (const el of def.items) check(el);
			check(def.rest);
			break;
		case "record":
		case "map":
			check(def.keyType);
			check(def.valueType);
			break;
		case "set":
			check(def.valueType);
			break;
		case "union":
			for (const el of def.options) check(el);
			break;
		case "intersection":
			check(def.left);
			check(def.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			check(def.innerType);
			break;
		case "pipe":
			check(def.in);
			check(def.out);
			break;
		case "function":
			check(def.input);
			check(def.output);
			break;
		case "lazy": {
			const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : void 0);
			merge(inner ? isRecursive(inner, stack, false) : ASSUMED);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (const key in def) {
			const desc = Object.getOwnPropertyDescriptor(def, key);
			if (!desc || desc.get) continue;
			const value = desc.value;
			if (!value || typeof value !== "object") continue;
			if (value._zod) check(value);
			else if (Array.isArray(value)) for (const el of value) check(el);
		}
	}
	stack.delete(inst);
	return settle(inst, result);
}
/** An assumed answer must not outlive the resolution that settles it, so only a certain one is cached. */
function settle(inst, answer) {
	if (answer !== ASSUMED) recursive.set(inst, answer === PROVEN);
	return answer;
}
function bucketFor(state, inst) {
	let bucket = state.buckets.get(inst);
	if (!bucket) {
		bucket = /* @__PURE__ */ new WeakMap();
		state.buckets.set(inst, bucket);
	}
	return bucket;
}
var handoff;
var open = [];
var memo = {
	alloc(_inst, payload, empty) {
		const bucket = handoff;
		if (!bucket) return empty;
		handoff = void 0;
		const entry = {
			value: empty,
			issues: null
		};
		bucket.set(payload.value, entry);
		open.push(entry);
		return empty;
	},
	guard(inst) {
		var _a;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value)) throw new $ZodCyclicError();
				return base(payload, ctx);
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	},
	attach(inst) {
		var _a;
		let isRecursiveInst;
		let rechecked = false;
		let lastCtx;
		let lastBucket;
		(_a = inst._zod).deferred ?? (_a.deferred = []);
		inst._zod.deferred.push(() => {
			const base = inst._zod.parse;
			const wrapped = (payload, ctx) => {
				if (isRecursiveInst === void 0) {
					const walked = isRecursive(inst, /* @__PURE__ */ new Set(), false);
					if (walked === NONE) {
						inst._zod.parse = base;
						if (inst._zod.run === wrapped) inst._zod.run = base;
						return base(payload, ctx);
					}
					if (walked === PROVEN || rechecked) isRecursiveInst = true;
					else rechecked = true;
				}
				const input = payload.value;
				if (!isRef(input)) return base(payload, ctx);
				let state = ctx[STATE];
				if (!state) {
					state = {
						buckets: /* @__PURE__ */ new WeakMap(),
						backEdges: void 0
					};
					ctx[STATE] = state;
				}
				let bucket;
				if (lastCtx === ctx) bucket = lastBucket;
				else {
					bucket = bucketFor(state, inst);
					lastCtx = ctx;
					lastBucket = bucket;
				}
				const hit = bucket.get(input);
				if (hit) {
					payload.value = hit.value;
					if (hit.issues) {
						if (hit.issues.length) payload.issues.push(...cloneIssues(hit.issues));
					} else {
						payload.memo = true;
						state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet());
						state.backEdges.add(hit.value);
					}
					return payload;
				}
				handoff = bucket;
				const depth = open.length;
				const result = base(payload, ctx);
				handoff = void 0;
				const entry = open.length > depth ? open.pop() : void 0;
				if (result instanceof Promise) return result.then((r) => {
					if (entry) entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
					return r;
				});
				if (entry) entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
				return result;
			};
			inst._zod.parse = wrapped;
			if (inst._zod.run === base) inst._zod.run = wrapped;
		});
	}
};
/** The memoizer that gives containers cycle support. `zod` installs it by default; `zod/mini` opts in with `config({ memoizer: memoizer() })`. */
function memoizer() {
	return memo;
}
/** Whether this value is a node a back-edge resolved to before it finished. */
function isBackEdge(ctx, value) {
	const backEdges = ctx[STATE]?.backEdges;
	return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}
//#endregion
//#region node_modules/zod/v4/locales/en.js
var error = () => {
	const Sizable = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function getSizing(origin) {
		return Sizable[origin] ?? null;
	}
	const FormatDictionary = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	};
	const TypeDictionary = { nan: "NaN" };
	function getTypeName(type, input) {
		if (type === "number" && typeof input === "number" && !Number.isFinite(input)) return String(input);
		return TypeDictionary[type] ?? type;
	}
	return (issue) => {
		switch (issue.code) {
			case "invalid_type": return `Invalid input: expected ${getTypeName(issue.expected)}, received ${getTypeName(parsedType(issue.input), issue.input)}`;
			case "invalid_value":
				if (issue.values.length === 1) return `Invalid input: expected ${stringifyPrimitive(issue.values[0])}`;
				return `Invalid option: expected one of ${joinValues(issue.values, "|")}`;
			case "too_big": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? "<=" : "<";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too big: expected ${issue.origin ?? "value"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? "elements"}`;
				return `Too big: expected ${issue.origin ?? "value"} to be ${adj}${issue.maximum.toString()}`;
			}
			case "too_small": {
				const adj = issue.exact ? "exactly " : issue.inclusive ? ">=" : ">";
				const sizing = getSizing(issue.origin);
				if (sizing) return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
				return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
			}
			case "invalid_format": {
				const _issue = issue;
				if (_issue.format === "starts_with") return `Invalid string: must start with "${_issue.prefix}"`;
				if (_issue.format === "ends_with") return `Invalid string: must end with "${_issue.suffix}"`;
				if (_issue.format === "includes") return `Invalid string: must include "${_issue.includes}"`;
				if (_issue.format === "regex") return `Invalid string: must match pattern ${_issue.pattern}`;
				return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${issue.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${joinValues(issue.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${issue.origin}`;
			case "invalid_union":
				if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) return `Invalid discriminator value. Expected ${issue.options.map((o) => `'${o}'`).join(" | ")}`;
				if (issue.inclusive === false) return "Invalid input: more than one option matched";
				return "Invalid input";
			case "invalid_element": return `Invalid value in ${issue.origin}`;
			default: return `Invalid input`;
		}
	};
};
function en_default() {
	return { localeError: error() };
}
//#endregion
//#region node_modules/zod/v4/core/registries.js
var _a;
var $ZodRegistry = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
	}
	add(schema, ..._meta) {
		const meta = _meta[0];
		this._map.set(schema, meta);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.set(meta.id, schema);
		return this;
	}
	clear() {
		this._map = /* @__PURE__ */ new WeakMap();
		this._idmap = /* @__PURE__ */ new Map();
		return this;
	}
	remove(schema) {
		const meta = this._map.get(schema);
		if (meta && typeof meta === "object" && "id" in meta) this._idmap.delete(meta.id);
		this._map.delete(schema);
		return this;
	}
	get(schema) {
		const p = schema._zod.parent;
		if (p) {
			const pm = { ...this.get(p) ?? {} };
			delete pm.id;
			const f = {
				...pm,
				...this._map.get(schema)
			};
			return Object.keys(f).length ? f : void 0;
		}
		return this._map.get(schema);
	}
	has(schema) {
		return this._map.has(schema);
	}
};
function registry() {
	return new $ZodRegistry();
}
(_a = globalThis).__zod_globalRegistry ?? (_a.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
//#endregion
//#region node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
	if (def.checks) def.checks = [...def.checks];
	return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class, params) {
	return new Class(snapshotChecks({
		type: "string",
		...normalizeParams(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _email(Class, params) {
	return new Class({
		type: "string",
		format: "email",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _guid(Class, params) {
	return new Class({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v4",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v6",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class, params) {
	return new Class({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: false,
		version: "v7",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _url(Class, params) {
	return new Class({
		type: "string",
		format: "url",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _emoji(Class, params) {
	return new Class({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class, params) {
	return new Class({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link _cuid2} instead.
* See https://github.com/paralleldrive/cuid.
*/
// @__NO_SIDE_EFFECTS__
function _cuid(Class, params) {
	return new Class({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class, params) {
	return new Class({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class, params) {
	return new Class({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _xid(Class, params) {
	return new Class({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class, params) {
	return new Class({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class, params) {
	return new Class({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class, params) {
	return new Class({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class, params) {
	return new Class({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64(Class, params) {
	return new Class({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class, params) {
	return new Class({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _e164(Class, params) {
	return new Class({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class, params) {
	return new Class({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: false,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class, params) {
	return new Class({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: false,
		local: false,
		precision: null,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class, params) {
	return new Class({
		type: "string",
		format: "date",
		check: "string_format",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class, params) {
	return new Class({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class, params) {
	return new Class({
		type: "string",
		format: "duration",
		check: "string_format",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _number(Class, params) {
	return new Class(snapshotChecks({
		type: "number",
		checks: [],
		...normalizeParams(params)
	}));
}
// @__NO_SIDE_EFFECTS__
function _int(Class, params) {
	return new Class({
		type: "number",
		check: "number_format",
		abort: false,
		format: "safeint",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class, params) {
	return new Class({
		type: "boolean",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _bigint(Class, params) {
	return new Class({
		type: "bigint",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _undefined$1(Class, params) {
	return new Class({
		type: "undefined",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _null$1(Class, params) {
	return new Class({
		type: "null",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class) {
	return new Class({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function _never(Class, params) {
	return new Class({
		type: "never",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _date(Class, params) {
	return new Class({
		type: "date",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
	return new $ZodCheckLessThan({
		check: "less_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: false
	});
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
	return new $ZodCheckGreaterThan({
		check: "greater_than",
		...normalizeParams(params),
		value,
		inclusive: true
	});
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
	return new $ZodCheckMultipleOf({
		check: "multiple_of",
		...normalizeParams(params),
		value
	});
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
	return new $ZodCheckMaxLength({
		check: "max_length",
		...normalizeParams(params),
		maximum
	});
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
	return new $ZodCheckMinLength({
		check: "min_length",
		...normalizeParams(params),
		minimum
	});
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
	return new $ZodCheckLengthEquals({
		check: "length_equals",
		...normalizeParams(params),
		length
	});
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
	return new $ZodCheckRegex({
		check: "string_format",
		format: "regex",
		...normalizeParams(params),
		pattern
	});
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
	return new $ZodCheckLowerCase({
		check: "string_format",
		format: "lowercase",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
	return new $ZodCheckUpperCase({
		check: "string_format",
		format: "uppercase",
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
	return new $ZodCheckIncludes({
		check: "string_format",
		format: "includes",
		...normalizeParams(params),
		includes
	});
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
	return new $ZodCheckStartsWith({
		check: "string_format",
		format: "starts_with",
		...normalizeParams(params),
		prefix
	});
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
	return new $ZodCheckEndsWith({
		check: "string_format",
		format: "ends_with",
		...normalizeParams(params),
		suffix
	});
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
	return new $ZodCheckOverwrite({
		check: "overwrite",
		tx
	});
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
	return /* @__PURE__ */ _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
	return /* @__PURE__ */ _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
	return /* @__PURE__ */ _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
	return /* @__PURE__ */ _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
	return /* @__PURE__ */ _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class, element, params) {
	return new Class({
		type: "array",
		element,
		...normalizeParams(params)
	});
}
// @__NO_SIDE_EFFECTS__
function _custom(Class, fn, _params) {
	const norm = normalizeParams(_params);
	norm.abort ?? (norm.abort = true);
	return new Class({
		type: "custom",
		check: "custom",
		fn,
		...norm
	});
}
// @__NO_SIDE_EFFECTS__
function _refine(Class, fn, _params) {
	return new Class({
		type: "custom",
		check: "custom",
		fn,
		...normalizeParams(_params)
	});
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
	const ch = /* @__PURE__ */ _check((payload) => {
		payload.addIssue = (issue$2) => {
			if (typeof issue$2 === "string") payload.issues.push(issue(issue$2, payload.value, ch._zod.def));
			else {
				const _issue = issue$2;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = ch);
				_issue.continue ?? (_issue.continue = !ch._zod.def.abort);
				payload.issues.push(issue(_issue));
			}
		};
		return fn(payload.value, payload);
	}, params);
	return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
	const ch = new $ZodCheck({
		check: "custom",
		...normalizeParams(params)
	});
	ch._zod.check = fn;
	return ch;
}
//#endregion
//#region node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
	for (const source of sources) for (const key of Reflect.ownKeys(source)) if (Object.prototype.propertyIsEnumerable.call(source, key)) assignProp(target, key, source[key]);
	return target;
}
function initializeContext(params) {
	let target = params?.target ?? "draft-2020-12";
	if (target === "draft-4") target = "draft-04";
	if (target === "draft-7") target = "draft-07";
	return {
		processors: params.processors ?? {},
		metadataRegistry: params?.metadata ?? globalRegistry,
		target,
		unrepresentable: params?.unrepresentable ?? "throw",
		override: params?.override ?? (() => {}),
		io: params?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: params?.cycles ?? "ref",
		reused: params?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: params?.external ?? void 0
	};
}
/**
* Applies the `unrepresentable` setting at a site that has no JSON Schema equivalent. Throws
* `message` unless the setting (or the handler's return value) says otherwise. Returns `true` if a
* custom JSON Schema was written into `json`, in which case the caller must not write its own.
*/
function handleUnrepresentable(schema, ctx, json, params, message) {
	const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({
		zodSchema: schema,
		path: params.path,
		message
	}) : ctx.unrepresentable;
	if (result === "any") return false;
	if (result === void 0 || result === "throw") throw new Error(message);
	Object.assign(json, result);
	return true;
}
function processSchema(schema, ctx, _params = {
	path: [],
	schemaPath: []
}) {
	var _a;
	const def = schema._zod.def;
	const seen = ctx.seen.get(schema);
	if (seen) {
		seen.count++;
		if (_params.schemaPath.includes(schema)) seen.cycle = _params.path;
		return seen.schema;
	}
	const result = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: _params.path
	};
	ctx.seen.set(schema, result);
	ctx.sharedDefsExtractedFor = void 0;
	ctx.sharedEmitDoneFor = void 0;
	const overrideSchema = schema._zod.toJSONSchema?.();
	if (overrideSchema) result.schema = overrideSchema;
	else {
		const params = {
			..._params,
			schemaPath: [..._params.schemaPath, schema],
			path: _params.path
		};
		if (schema._zod.processJSONSchema) schema._zod.processJSONSchema(ctx, result.schema, params);
		else {
			const _json = result.schema;
			const processor = ctx.processors[def.type];
			if (!processor) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
			processor(schema, ctx, _json, params);
		}
		const parent = schema._zod.parent;
		if (parent) {
			if (!result.ref) result.ref = parent;
			processSchema(parent, ctx, params);
			ctx.seen.get(parent).isParent = true;
		}
	}
	const meta = ctx.metadataRegistry.get(schema);
	if (meta) assignProps(result.schema, meta);
	if (ctx.io === "input" && isTransforming(schema)) {
		delete result.schema.examples;
		delete result.schema.default;
	}
	if (ctx.io === "input" && "_prefault" in result.schema) (_a = result.schema).default ?? (_a.default = result.schema._prefault);
	delete result.schema._prefault;
	return ctx.seen.get(schema).schema;
}
function encodeJSONPointerSegment(segment) {
	return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external) return;
	const idToSchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.entries()) {
		const id = ctx.metadataRegistry.get(entry[0])?.id;
		if (id) {
			const existing = idToSchema.get(id);
			if (existing && existing !== entry[0]) throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			idToSchema.set(id, entry[0]);
		}
	}
	const makeURI = (entry) => {
		const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
		if (ctx.external) {
			const externalId = ctx.external.registry.get(entry[0])?.id;
			const uriGenerator = ctx.external.uri ?? ((id) => id);
			if (externalId) return { ref: uriGenerator(externalId) };
			const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
			entry[1].defId = id;
			return {
				defId: id,
				ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}`
			};
		}
		const uriPrefix = `#`;
		const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
		if (entry[1] === root && !entry[1].schema.id) return { ref: uriPrefix };
		const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
		return {
			defId,
			ref: defUriPrefix + encodeJSONPointerSegment(defId)
		};
	};
	const extractToDef = (entry) => {
		if (entry[1].schema.$ref) return;
		const seen = entry[1];
		const { ref, defId } = makeURI(entry);
		seen.def = { ...seen.schema };
		if (defId) seen.defId = defId;
		const schema = seen.schema;
		for (const key in schema) delete schema[key];
		schema.$ref = ref;
	};
	if (ctx.cycles === "throw") for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.cycle) throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (schema === entry[0]) {
			extractToDef(entry);
			continue;
		}
		if (ctx.external) {
			const ext = ctx.external.registry.get(entry[0])?.id;
			if (schema !== entry[0] && ext) {
				extractToDef(entry);
				continue;
			}
		}
		if (ctx.metadataRegistry.get(entry[0])?.id) {
			extractToDef(entry);
			continue;
		}
		if (seen.cycle) {
			extractToDef(entry);
			continue;
		}
		if (seen.count > 1) {
			if (ctx.reused === "ref") extractToDef(entry);
		}
	}
	if (ctx.external) ctx.sharedDefsExtractedFor = ctx.external;
}
/** Rewrites `anyOf: [{type: "a"}, {type: "b"}]` to `type: ["a", "b"]`, which every JSON Schema draft treats as equivalent and most consumers render far better for the nullable case. Only branches that are a bare type assertion qualify — anything carrying a constraint, `$ref`, `const` or metadata is left alone. Runs after `flattenRef`, so a branch an override decorated or `$defs` extraction turned into a `$ref` is no longer bare and correctly stays in `anyOf`. `oneOf` is excluded: `integer` and `number` overlap, so "exactly one" and "at least one" are not the same there. OpenAPI 3.0 is excluded: its `type` must be a single string. */
function compactTypeUnion(schema) {
	const options = schema.anyOf;
	if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0) return;
	const types = [];
	for (const option of options) {
		if (!option || typeof option !== "object") return;
		compactTypeUnion(option);
		const keys = Object.keys(option);
		if (keys.length !== 1 || keys[0] !== "type") return;
		const type = option.type;
		for (const member of Array.isArray(type) ? type : [type]) {
			if (typeof member !== "string") return;
			if (!types.includes(member)) types.push(member);
		}
	}
	delete schema.anyOf;
	schema.type = types.length === 1 ? types[0] : types;
}
/** Keywords `foldIntersection` knows how to combine. Anything else — `$ref`, `patternProperties`,
* an annotation like `description` — makes a member unfoldable, so a constraint this does not
* understand leaves the `allOf` alone instead of being silently dropped or misattributed. */
var FOLDABLE_KEYS = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]);
var UNION_KEYS = ["oneOf", "anyOf"];
/** A member's constraint on a key it does not declare itself. A `catchall` states one; `false`, an absent `additionalProperties`, and the empty schema a loose object emits state nothing. */
function undeclaredConstraint(member) {
	const extra = member.additionalProperties;
	if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null) return null;
	return Object.keys(extra).length ? extra : null;
}
/** Combines object members into the single object they describe together, or returns `null` if any of them carries a keyword outside {@link FOLDABLE_KEYS}. */
function foldObjects(members) {
	const objects = [];
	for (const member of members) {
		if (typeof member !== "object" || member.type !== "object") return null;
		for (const key in member) if (!FOLDABLE_KEYS.has(key)) return null;
		objects.push(member);
	}
	const properties = {};
	const required = /* @__PURE__ */ new Set();
	for (const object of objects) {
		for (const key in object.properties) {
			if (Object.prototype.hasOwnProperty.call(properties, key)) continue;
			const parts = [];
			for (const other of objects) {
				const part = other.properties?.[key] ?? undeclaredConstraint(other);
				if (part === null || part === void 0) continue;
				if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part))) parts.push(part);
			}
			assignProp(properties, key, parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts });
		}
		for (const key of object.required ?? []) required.add(key);
	}
	const folded = {
		type: "object",
		properties
	};
	if (required.size) folded.required = [...required];
	if (objects.every((object) => object.additionalProperties === false)) folded.additionalProperties = false;
	else {
		const constraints = [];
		for (const object of objects) {
			const constraint = undeclaredConstraint(object);
			if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint))) constraints.push(constraint);
		}
		if (constraints.length === 1) folded.additionalProperties = constraints[0];
		else if (constraints.length > 1) folded.additionalProperties = { allOf: constraints };
	}
	return folded;
}
/** `additionalProperties` in an `allOf` member sees only that member's own `properties`, so two
* closed object members reject each other's keys and the schema validates nothing. Zod's parser
* pools the key sets instead — `handleIntersectionResults` reports a key as unrecognized only when
* *every* side rejects it — so the emitted schema has to pool them too, and folding the members
* into one object is the encoding that says so on every target.
*
* This runs from `finalize`, after `extractDefs`, which is what keeps it clear of the `$ref`
* machinery: a member extracted into `$defs` is already a `$ref` by now and declines to fold, so it
* keeps its reference and its own closedness rather than being inlined as a stale copy. */
function foldIntersection(json) {
	const allOf = json.allOf;
	if (!Array.isArray(allOf) || allOf.length < 2) return;
	for (const key of FOLDABLE_KEYS) if (key in json) return;
	const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
	let folded = null;
	if (!unions.length) folded = foldObjects(allOf);
	else {
		const union = unions[0];
		const keyword = UNION_KEYS.find((k) => Array.isArray(union[k]));
		if (Object.keys(union).length !== 1) return;
		const rest = allOf.filter((m) => m !== union);
		const branches = union[keyword].map((branch) => foldObjects([...rest, branch]));
		if (branches.some((b) => !b)) return;
		folded = { [keyword]: branches };
	}
	if (!folded) return;
	delete json.allOf;
	assignProps(json, folded);
}
function finalize(ctx, schema) {
	const root = ctx.seen.get(schema);
	if (!root) throw new Error("Unprocessed schema. This is a bug in Zod.");
	const flattenRef = (zodSchema) => {
		const seen = ctx.seen.get(zodSchema);
		if (seen.ref === null) return;
		const schema = seen.def ?? seen.schema;
		const _cached = { ...schema };
		const ref = seen.ref;
		seen.ref = null;
		if (ref) {
			flattenRef(ref);
			const refSeen = ctx.seen.get(ref);
			const refSchema = refSeen.schema;
			if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
				schema.allOf = schema.allOf ?? [];
				schema.allOf.push(refSchema);
			} else assignProps(schema, refSchema);
			assignProps(schema, _cached);
			if (zodSchema._zod.parent === ref) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (!(key in _cached)) delete schema[key];
			}
			if (refSchema.$ref && refSeen.def) for (const key in schema) {
				if (key === "$ref" || key === "allOf") continue;
				if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) delete schema[key];
			}
		}
		const parent = zodSchema._zod.parent;
		if (parent && parent !== ref) {
			flattenRef(parent);
			const parentSeen = ctx.seen.get(parent);
			if (parentSeen?.schema.$ref) {
				schema.$ref = parentSeen.schema.$ref;
				if (parentSeen.def) for (const key in schema) {
					if (key === "$ref" || key === "allOf") continue;
					if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) delete schema[key];
				}
			}
		}
		ctx.override({
			zodSchema,
			jsonSchema: schema,
			path: seen.path ?? []
		});
	};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
		for (const entry of [...ctx.seen.entries()].reverse()) flattenRef(entry[0]);
		if (ctx.target !== "openapi-3.0") for (const entry of ctx.seen.entries()) compactTypeUnion(entry[1].def ?? entry[1].schema);
		for (const rewrite of ctx.deferred) rewrite();
		if (ctx.intersections.length) {
			const carriers = /* @__PURE__ */ new Map();
			for (const seen of ctx.seen.values()) for (const json of [seen.schema, seen.def]) {
				const allOf = json?.allOf;
				if (!Array.isArray(allOf)) continue;
				const existing = carriers.get(allOf);
				if (existing) existing.push(json);
				else carriers.set(allOf, [json]);
			}
			for (const allOf of ctx.intersections) for (const json of carriers.get(allOf) ?? []) foldIntersection(json);
		}
	}
	const result = {};
	if (ctx.target === "draft-2020-12") result.$schema = "https://json-schema.org/draft/2020-12/schema";
	else if (ctx.target === "draft-07") result.$schema = "http://json-schema.org/draft-07/schema#";
	else if (ctx.target === "draft-04") result.$schema = "http://json-schema.org/draft-04/schema#";
	else if (ctx.target === "openapi-3.0") {}
	if (ctx.external?.uri) {
		const id = ctx.external.registry.get(schema)?.id;
		if (!id) throw new Error("Schema is missing an `id` property");
		result.$id = ctx.external.uri(id);
	}
	assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
	const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
	if (rootMetaId !== void 0 && result.id === rootMetaId) delete result.id;
	const defs = ctx.external?.defs ?? {};
	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) for (const entry of ctx.seen.entries()) {
		const seen = entry[1];
		if (seen.def && seen.defId) {
			if (seen.def.id === seen.defId) delete seen.def.id;
			assignProp(defs, seen.defId, seen.def);
		}
	}
	if (ctx.external) ctx.sharedEmitDoneFor = ctx.external;
	if (ctx.external) {} else if (Object.keys(defs).length > 0) {
		if (ctx.target === "draft-2020-12") result.$defs = defs;
		else result.definitions = defs;
	}
	try {
		const finalized = JSON.parse(JSON.stringify(result));
		Object.defineProperty(finalized, "~standard", {
			value: {
				...schema["~standard"],
				jsonSchema: {
					input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
					output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
				}
			},
			enumerable: false,
			writable: false
		});
		return finalized;
	} catch (_err) {
		throw new Error("Error converting schema to JSON.");
	}
}
function isTransforming(_schema, _ctx) {
	const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
	if (ctx.seen.has(_schema)) return false;
	ctx.seen.add(_schema);
	const def = _schema._zod.def;
	if (def.type === "transform") return true;
	if (def.type === "array") return isTransforming(def.element, ctx);
	if (def.type === "set") return isTransforming(def.valueType, ctx);
	if (def.type === "lazy") return isTransforming(def.getter(), ctx);
	if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") return isTransforming(def.innerType, ctx);
	if (def.type === "intersection") return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
	if (def.type === "record" || def.type === "map") return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
	if (def.type === "pipe") {
		if (_schema._zod.traits.has("$ZodCodec")) return true;
		return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
	}
	if (def.type === "object") {
		for (const key in def.shape) if (isTransforming(def.shape[key], ctx)) return true;
		return false;
	}
	if (def.type === "union") {
		for (const option of def.options) if (isTransforming(option, ctx)) return true;
		return false;
	}
	if (def.type === "tuple") {
		for (const item of def.items) if (isTransforming(item, ctx)) return true;
		if (def.rest && isTransforming(def.rest, ctx)) return true;
		return false;
	}
	return false;
}
/**
* Creates a toJSONSchema method for a schema instance.
* This encapsulates the logic of initializing context, processing, extracting defs, and finalizing.
*/
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
	const ctx = initializeContext({
		...params,
		processors
	});
	processSchema(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
	const { libraryOptions, target } = params ?? {};
	const ctx = initializeContext({
		...libraryOptions ?? {},
		target,
		io,
		processors
	});
	processSchema(schema, ctx);
	extractDefs(ctx, schema);
	return finalize(ctx, schema);
};
//#endregion
//#region node_modules/zod/v4/core/json-schema-processors.js
var narrowMin = (agg, key, value) => {
	if (agg[key] === void 0 || value > agg[key]) agg[key] = value;
};
var narrowMax = (agg, key, value) => {
	if (agg[key] === void 0 || value < agg[key]) agg[key] = value;
};
var narrowBoth = (agg, value) => {
	narrowMin(agg, "minimum", value);
	narrowMax(agg, "maximum", value);
};
var addDivisor = (agg, value) => {
	agg.multipleOf ?? (agg.multipleOf = []);
	if (!agg.multipleOf.includes(value)) agg.multipleOf.push(value);
};
var addPattern = (agg, pattern) => {
	agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set());
	agg.patterns.add(pattern);
};
var intersectMime = (agg, mime) => {
	agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
var setFormat = (agg, format) => {
	agg.format = format;
	if (format.includes("int")) agg.isInt = true;
};
var minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
var maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
var formatContributor = (ranges) => (agg, def) => {
	setFormat(agg, def.format);
	const [minimum, maximum] = ranges[def.format];
	narrowMin(agg, "minimum", minimum);
	narrowMax(agg, "maximum", maximum);
};
var contributors = {
	greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
	less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
	multiple_of: (agg, def) => addDivisor(agg, def.value),
	number_format: formatContributor(NUMBER_FORMAT_RANGES),
	bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
	min_length: minContributor,
	max_length: maxContributor,
	length_equals: (agg, def) => narrowBoth(agg, def.length),
	min_size: minContributor,
	max_size: maxContributor,
	size_equals: (agg, def) => narrowBoth(agg, def.size),
	string_format: (agg, def) => {
		setFormat(agg, def.format);
		if (def.pattern) addPattern(agg, def.pattern);
		if (def.format === "base64" || def.format === "base64url") agg.contentEncoding = def.format;
		if (def.local || def.precision === -1) agg.laxFormat = true;
	},
	mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
	const agg = {};
	const def = schema._zod.def;
	const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
	for (const ch of list) contributors[ch._zod.def.check]?.(agg, ch._zod.def);
	const bag = schema._zod.bag;
	if (bag.minimum !== void 0) narrowMin(agg, "minimum", bag.minimum);
	if (bag.exclusiveMinimum !== void 0) narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
	if (bag.maximum !== void 0) narrowMax(agg, "maximum", bag.maximum);
	if (bag.exclusiveMaximum !== void 0) narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
	if (bag.multipleOf !== void 0) addDivisor(agg, bag.multipleOf);
	if (bag.format !== void 0) {
		agg.format ?? (agg.format = bag.format);
		if (bag.format.includes("int")) agg.isInt = true;
	}
	if (bag.mime) intersectMime(agg, bag.mime);
	for (const pattern of bag.patterns ?? []) addPattern(agg, pattern);
	return agg;
}
var formatMap = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
};
var exactPatterns = /* @__PURE__ */ new Map([[base64Charset, base64], [base64urlCharset, base64url]]);
var exactPattern = (p) => exactPatterns.get(p) ?? p;
var stringProcessor = (schema, ctx, _json, _params) => {
	const json = _json;
	json.type = "string";
	const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minLength = minimum;
	if (typeof maximum === "number") json.maxLength = maximum;
	if (format) {
		json.format = formatMap[format] ?? format;
		if (json.format === "") delete json.format;
		if (format === "time" || laxFormat) delete json.format;
	}
	if (contentEncoding) json.contentEncoding = contentEncoding;
	if (patterns && patterns.size > 0) {
		const patternList = [...patterns].map(exactPattern);
		if (patternList.length === 1) json.pattern = patternList[0].source;
		else if (patternList.length > 1) json.allOf = [...patternList.map((regex) => ({
			...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: regex.source
		}))];
	}
};
var numberProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
	json.type = isInt ? "integer" : "number";
	const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
	const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
	const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
	if (exMin) {
		if (legacy) {
			json.minimum = exclusiveMinimum;
			json.exclusiveMinimum = true;
		} else json.exclusiveMinimum = exclusiveMinimum;
	} else if (typeof minimum === "number") json.minimum = minimum;
	if (exMax) {
		if (legacy) {
			json.maximum = exclusiveMaximum;
			json.exclusiveMaximum = true;
		} else json.exclusiveMaximum = exclusiveMaximum;
	} else if (typeof maximum === "number") json.maximum = maximum;
	if (multipleOf) {
		const divisors = /* @__PURE__ */ new Set();
		for (const divisor of multipleOf) if (Number.isFinite(divisor) && divisor !== 0) divisors.add(Math.abs(divisor));
		else handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
		const [first, ...rest] = divisors;
		if (first !== void 0) json.multipleOf = first;
		if (rest.length) json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
	}
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
	json.type = "boolean";
};
var bigintProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "BigInt cannot be represented in JSON Schema");
};
var nullProcessor = (_schema, ctx, json, _params) => {
	if (ctx.target === "openapi-3.0") {
		json.type = "string";
		json.nullable = true;
		json.enum = [null];
	} else json.type = "null";
};
var undefinedProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Undefined cannot be represented in JSON Schema");
};
var neverProcessor = (_schema, _ctx, json, _params) => {
	json.not = {};
};
var dateProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Date cannot be represented in JSON Schema");
};
var enumProcessor = (schema, _ctx, json, _params) => {
	const def = schema._zod.def;
	const values = getEnumValues(def.entries);
	if (values.length === 0) {
		json.not = {};
		return;
	}
	if (values.every((v) => typeof v === "number")) json.type = "number";
	if (values.every((v) => typeof v === "string")) json.type = "string";
	json.enum = values;
};
var literalProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	if (def.values.length === 0) {
		json.not = {};
		return;
	}
	const vals = [];
	for (const val of def.values) if (val === void 0) {
		if (handleUnrepresentable(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema")) return;
	} else if (typeof val === "bigint") {
		if (handleUnrepresentable(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema")) return;
		vals.push(Number(val));
	} else vals.push(val);
	if (vals.length === 0) {} else if (vals.length === 1) {
		const val = vals[0];
		json.type = val === null ? "null" : typeof val;
		if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") json.enum = [val];
		else json.const = val;
	} else {
		if (vals.every((v) => typeof v === "number")) json.type = "number";
		if (vals.every((v) => typeof v === "string")) json.type = "string";
		if (vals.every((v) => typeof v === "boolean")) json.type = "boolean";
		if (vals.every((v) => v === null)) json.type = "null";
		json.enum = vals;
	}
};
var customProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
var transformProcessor = (schema, ctx, json, params) => {
	handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
var arrayProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const { minimum, maximum } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
	json.type = "array";
	json.items = processSchema(def.element, ctx, {
		...params,
		path: [...params.path, "items"]
	});
};
function inputOptin(schema) {
	const def = schema._zod.def;
	if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) return inputOptin(def.out);
	if (def.type === "catch") return inputOptin(def.innerType);
	return schema._zod.optin;
}
var objectProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	const shape = def.shape;
	if (Object.getOwnPropertySymbols(shape).length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) return;
	json.type = "object";
	json.properties = {};
	for (const key in shape) assignProp(json.properties, key, processSchema(shape[key], ctx, {
		...params,
		path: [
			...params.path,
			"properties",
			key
		]
	}));
	const requiredKeys = [];
	for (const key of Object.keys(shape)) {
		const field = def.shape[key];
		if (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) requiredKeys.push(key);
	}
	if (requiredKeys.length > 0) json.required = requiredKeys;
	if (def.catchall?._zod.def.type === "never") json.additionalProperties = false;
	else if (!def.catchall) {
		if (ctx.io === "output") json.additionalProperties = false;
	} else if (def.catchall) json.additionalProperties = processSchema(def.catchall, ctx, {
		...params,
		path: [...params.path, "additionalProperties"]
	});
};
var unionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const isExclusive = def.inclusive === false;
	const options = def.options.map((x, i) => processSchema(x, ctx, {
		...params,
		path: [
			...params.path,
			isExclusive ? "oneOf" : "anyOf",
			i
		]
	}));
	if (isExclusive) json.oneOf = options;
	else json.anyOf = options;
};
var intersectionProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const a = processSchema(def.left, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			0
		]
	});
	const b = processSchema(def.right, ctx, {
		...params,
		path: [
			...params.path,
			"allOf",
			1
		]
	});
	const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
	const allOf = [...isSimpleIntersection(a) ? a.allOf : [a], ...isSimpleIntersection(b) ? b.allOf : [b]];
	json.allOf = allOf;
	ctx.intersections.push(allOf);
};
var tupleProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	json.type = "array";
	const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
	const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
	const prefixItems = def.items.map((x, i) => processSchema(x, ctx, {
		...params,
		path: [
			...params.path,
			prefixPath,
			i
		]
	}));
	const rest = def.rest ? processSchema(def.rest, ctx, {
		...params,
		path: [
			...params.path,
			restPath,
			...ctx.target === "openapi-3.0" ? [def.items.length] : []
		]
	}) : null;
	let minItems = def.items.length;
	while (minItems > 0) {
		const item = def.items[minItems - 1];
		if (!(ctx.io === "input" ? inputOptin(item) !== void 0 : item._zod.optout === "optional")) break;
		minItems--;
	}
	const maxItems = def.items.length;
	const isClosed = !def.rest;
	if (ctx.target === "draft-2020-12") {
		json.prefixItems = prefixItems;
		if (isClosed) json.items = false;
		else if (rest) json.items = rest;
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	} else if (ctx.target === "openapi-3.0") {
		json.items = { anyOf: prefixItems };
		if (rest) json.items.anyOf.push(rest);
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	} else {
		json.items = prefixItems;
		if (isClosed) json.additionalItems = false;
		else if (rest) json.additionalItems = rest;
		if (minItems > 0) json.minItems = minItems;
		if (isClosed) json.maxItems = maxItems;
	}
	const { minimum, maximum } = aggregateChecks(schema);
	if (typeof minimum === "number") json.minItems = minimum;
	if (typeof maximum === "number") json.maxItems = maximum;
};
/** JSON object keys are always strings, so a numeric record key schema is re-expressed over the
* numeric-string form the record parser matches. Deferred to `finalize`, after the flatten: a key
* behind a wrapper only carries its own `type` before then, and a union key only has its branches.
*
* A numeric bound cannot apply to a property name, so `minimum` and its siblings are dropped rather
* than carried over: keeping them beside `type: "string"` reproduces the match-nothing schema this
* exists to fix. A key that carries one therefore emits wider than the record parses — `z.record(z.number().min(5), V)`
* accepts `"3"` — which is the deliberate trade, since throwing on it would reject an ordinary schema
* outright. */
function stringifyKeyNames(bySchema, json, visited) {
	if (json.$ref) {
		if (visited.has(json)) return json;
		visited.add(json);
		const def = bySchema.get(json)?.def;
		if (!def) return json;
		const inlined = stringifyKeyNames(bySchema, def, visited);
		return inlined === def ? json : inlined;
	}
	for (const keyword of ["anyOf", "oneOf"]) {
		const branches = json[keyword];
		if (!Array.isArray(branches)) continue;
		const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
		if (mapped.some((branch, i) => branch !== branches[i])) json = {
			...json,
			[keyword]: mapped
		};
	}
	const types = Array.isArray(json.type) ? json.type : [json.type];
	const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
	const values = json.enum ?? (json.const !== void 0 ? [json.const] : void 0);
	if (!numericType && !values?.some((v) => typeof v === "number")) return json;
	const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
	if (rest.enum) rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
	else if (typeof rest.const === "number") rest.const = String(rest.const);
	if (!numericType) return rest;
	rest.type = "string";
	if (!values) rest.pattern = (types.includes("number") ? number$1 : integer).source;
	return rest;
}
/** Every record of one conversion, so the carriers are found in a single pass rather than once per record. */
var pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
	const bySchema = /* @__PURE__ */ new Map();
	for (const entry of ctx.seen.values()) if (entry.def && !bySchema.has(entry.schema)) bySchema.set(entry.schema, entry);
	const rewrites = /* @__PURE__ */ new Map();
	for (const record of pendingRecords.get(ctx) ?? []) {
		const seen = ctx.seen.get(record);
		const names = (seen?.def ?? seen?.schema)?.propertyNames;
		if (!names || names === true || rewrites.has(names)) continue;
		const rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
		if (rewritten !== names) rewrites.set(names, rewritten);
	}
	if (!rewrites.size) return;
	for (const entry of ctx.seen.values()) for (const carrier of [entry.schema, entry.def]) {
		const rewritten = carrier && rewrites.get(carrier.propertyNames);
		if (rewritten) carrier.propertyNames = rewritten;
	}
}
var recordProcessor = (schema, ctx, _json, params) => {
	const json = _json;
	const def = schema._zod.def;
	json.type = "object";
	const keyType = def.keyType;
	const patterns = aggregateChecks(keyType).patterns;
	if (def.mode === "loose" && patterns && patterns.size > 0) {
		const valueSchema = processSchema(def.valueType, ctx, {
			...params,
			path: [
				...params.path,
				"patternProperties",
				"*"
			]
		});
		json.patternProperties = {};
		for (const pattern of patterns) assignProp(json.patternProperties, exactPattern(pattern).source, valueSchema);
	} else {
		if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
			json.propertyNames = processSchema(def.keyType, ctx, {
				...params,
				path: [...params.path, "propertyNames"]
			});
			let pending = pendingRecords.get(ctx);
			if (!pending) {
				pending = [];
				pendingRecords.set(ctx, pending);
				ctx.deferred.push(() => rewriteKeyNames(ctx));
			}
			pending.push(schema);
		}
		json.additionalProperties = processSchema(def.valueType, ctx, {
			...params,
			path: [...params.path, "additionalProperties"]
		});
	}
	const keyValues = keyType._zod.values;
	const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
	if (keyValues && !def.partial && !omittableOnInput) {
		const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
		if (validKeyValues.length > 0) json.required = validKeyValues.map(String);
	}
};
var nullableProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	const inner = processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	if (ctx.target === "openapi-3.0") {
		seen.ref = def.innerType;
		json.nullable = true;
	} else json.anyOf = [inner, { type: "null" }];
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
/** Round-trips a default value through JSON so the emitted schema is guaranteed to be valid JSON.
* A BigInt has no reliable encoding, so it goes through `unrepresentable` like any other
* unrepresentable value. Returns a sentinel when the caller must not write a default of its own. */
var UNREPRESENTABLE_DEFAULT = Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
	let unrepresentable = false;
	const serialized = JSON.stringify(value, (_, val) => {
		if (typeof val !== "bigint") return val;
		unrepresentable = true;
		return null;
	});
	if (!unrepresentable) return JSON.parse(serialized);
	handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
	return UNREPRESENTABLE_DEFAULT;
}
var defaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json.default = value;
};
var prefaultProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	if (ctx.io !== "input") return;
	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
	if (value !== UNREPRESENTABLE_DEFAULT) json._prefault = value;
};
var catchProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	let catchValue;
	try {
		catchValue = def.catchValue(void 0);
	} catch {
		handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	const inIsTransform = def.in._zod.traits.has("$ZodTransform");
	const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
	processSchema(innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
	json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
	const def = schema._zod.def;
	processSchema(def.innerType, ctx, params);
	const seen = ctx.seen.get(schema);
	seen.ref = def.innerType;
};
//#endregion
//#region node_modules/zod/v4/classic/errors.js
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
	Object.defineProperty(proto, key, {
		configurable: true,
		enumerable: false,
		get() {
			const value = make(this);
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
			return value;
		},
		set(value) {
			Object.defineProperty(this, key, {
				value,
				configurable: true,
				writable: true
			});
		}
	});
}
var initializer = (inst, issues) => {
	$ZodError.init(inst, issues);
	inst.name = "ZodError";
	const proto = Object.getPrototypeOf(inst);
	if (_installedErrorProtos.has(proto)) return;
	_installedErrorProtos.add(proto);
	_lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
	_lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
	_lazyMethod(proto, "addIssue", (self) => (issue) => {
		self.issues.push(issue);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	_lazyMethod(proto, "addIssues", (self) => (issues) => {
		self.issues.push(...issues);
		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
	});
	Object.defineProperty(proto, "isEmpty", {
		configurable: true,
		enumerable: false,
		get() {
			return this.issues.length === 0;
		}
	});
};
var ZodRealError = /*@__PURE__*/ $constructor("ZodError", initializer, void 0, { Parent: Error });
//#endregion
//#region node_modules/zod/v4/classic/parse.js
var parse = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);
//#endregion
//#region node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
	if (!globalConfig.localeError) config(en_default());
}
function _ensureDefaultMemoizer() {
	if (!globalConfig.memoizer) config({ memoizer: memoizer() });
}
var ZodType = /*@__PURE__*/ $constructor("ZodType", (inst, def) => {
	_ensureDefaultLocale();
	$ZodType.init(inst, def);
	inst.def = def;
	inst.type = def.type;
	return inst;
}, {
	check(...chks) {
		const def = this.def;
		return this.clone(mergeDefs(def, { checks: [...def.checks ?? [], ...chks.map((ch) => typeof ch === "function" ? { _zod: {
			check: ch,
			def: { check: "custom" },
			onattach: []
		} } : ch)] }), { parent: true });
	},
	with(...chks) {
		return this.check(...chks);
	},
	clone(def, params) {
		return clone(this, def, params);
	},
	brand() {
		return this;
	},
	register(reg, meta) {
		reg.add(this, meta);
		return this;
	},
	refine(check, params) {
		return this.check(refine(check, params));
	},
	superRefine(refinement, params) {
		return this.check(superRefine(refinement, params));
	},
	overwrite(fn) {
		return this.check(/* @__PURE__ */ _overwrite(fn));
	},
	optional() {
		return optional(this);
	},
	exactOptional() {
		return exactOptional(this);
	},
	nullable() {
		return nullable(this);
	},
	nullish() {
		return optional(nullable(this));
	},
	nonoptional(params) {
		return nonoptional(this, params);
	},
	array() {
		return array(this);
	},
	or(arg) {
		return union([this, arg]);
	},
	and(arg) {
		return intersection(this, arg);
	},
	transform(tx) {
		return pipe(this, transform(tx));
	},
	default(d) {
		return _default(this, d);
	},
	prefault(d) {
		return prefault(this, d);
	},
	catch(params) {
		return _catch(this, params);
	},
	pipe(target) {
		return pipe(this, target);
	},
	readonly() {
		return readonly(this);
	},
	describe(description) {
		const cl = this.clone();
		globalRegistry.add(cl, { description });
		return cl;
	},
	meta(...args) {
		if (args.length === 0) return globalRegistry.get(this);
		const cl = this.clone();
		globalRegistry.add(cl, args[0]);
		return cl;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(fn, ...args) {
		return args.length === 0 ? fn(this) : fn(this, ...args);
	},
	get "~standard"() {
		return hide(this, "~standard", {
			...standardProps(this),
			jsonSchema: {
				input: createStandardJSONSchemaMethod(this, "input"),
				output: createStandardJSONSchemaMethod(this, "output")
			}
		});
	},
	set "~standard"(value) {
		own(this, "~standard", value);
	},
	parse: function _parse(data, params) {
		return parse(this, data, params, { callee: _parse });
	},
	parseAsync: async function _parseAsync(data, params) {
		return await parseAsync(this, data, params, { callee: _parseAsync });
	},
	safeParse(data, params) {
		return safeParse(this, data, params);
	},
	async safeParseAsync(data, params) {
		return safeParseAsync(this, data, params);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(value) {
		own(this, "spa", value);
	},
	validate(data, params) {
		return validate(this, data, params);
	},
	validateAsync(data, params) {
		return validateAsync$1(this, data, params);
	},
	encode: function _encode(data, params) {
		return encode(this, data, params, { callee: _encode });
	},
	decode: function _decode(data, params) {
		return decode(this, data, params, { callee: _decode });
	},
	encodeAsync: async function _encodeAsync(data, params) {
		return await encodeAsync(this, data, params, { callee: _encodeAsync });
	},
	decodeAsync: async function _decodeAsync(data, params) {
		return await decodeAsync(this, data, params, { callee: _decodeAsync });
	},
	safeEncode(data, params) {
		return safeEncode(this, data, params);
	},
	safeDecode(data, params) {
		return safeDecode(this, data, params);
	},
	async safeEncodeAsync(data, params) {
		return safeEncodeAsync(this, data, params);
	},
	async safeDecodeAsync(data, params) {
		return safeDecodeAsync(this, data, params);
	},
	toJSONSchema(params) {
		return createToJSONSchemaMethod(this, {})(params);
	},
	get description() {
		return globalRegistry.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
});
/** @internal */
var _ZodString = /*@__PURE__*/ $constructor("_ZodString", (inst, def) => {
	$ZodString.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
}, /*@__PURE__*/ derived({
	format: (inst) => aggregateChecks(inst).format ?? null,
	minLength: (inst) => aggregateChecks(inst).minimum ?? null,
	maxLength: (inst) => aggregateChecks(inst).maximum ?? null
}, {
	regex(...args) {
		return this.check(/* @__PURE__ */ _regex(...args));
	},
	includes(...args) {
		return this.check(/* @__PURE__ */ _includes(...args));
	},
	startsWith(...args) {
		return this.check(/* @__PURE__ */ _startsWith(...args));
	},
	endsWith(...args) {
		return this.check(/* @__PURE__ */ _endsWith(...args));
	},
	min(...args) {
		return this.check(/* @__PURE__ */ _minLength(...args));
	},
	max(...args) {
		return this.check(/* @__PURE__ */ _maxLength(...args));
	},
	length(...args) {
		return this.check(/* @__PURE__ */ _length(...args));
	},
	nonempty(...args) {
		return this.check(/* @__PURE__ */ _minLength(1, ...args));
	},
	lowercase(params) {
		return this.check(/* @__PURE__ */ _lowercase(params));
	},
	uppercase(params) {
		return this.check(/* @__PURE__ */ _uppercase(params));
	},
	trim() {
		return this.check(/* @__PURE__ */ _trim());
	},
	normalize(...args) {
		return this.check(/* @__PURE__ */ _normalize(...args));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ _toLowerCase());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ _toUpperCase());
	},
	slugify() {
		return this.check(/* @__PURE__ */ _slugify());
	}
}));
var ZodString = /*@__PURE__*/ $constructor("ZodString", (inst, def) => {
	$ZodString.init(inst, def);
	_ZodString.init(inst, def);
}, {
	email(params) {
		return this.check(/* @__PURE__ */ _email(ZodEmail, params));
	},
	url(params) {
		return this.check(/* @__PURE__ */ _url(ZodURL, params));
	},
	jwt(params) {
		return this.check(/* @__PURE__ */ _jwt(ZodJWT, params));
	},
	emoji(params) {
		return this.check(/* @__PURE__ */ _emoji(ZodEmoji, params));
	},
	guid(params) {
		return this.check(/* @__PURE__ */ _guid(ZodGUID, params));
	},
	uuid(params) {
		return this.check(/* @__PURE__ */ _uuid(ZodUUID, params));
	},
	uuidv4(params) {
		return this.check(/* @__PURE__ */ _uuidv4(ZodUUID, params));
	},
	uuidv6(params) {
		return this.check(/* @__PURE__ */ _uuidv6(ZodUUID, params));
	},
	uuidv7(params) {
		return this.check(/* @__PURE__ */ _uuidv7(ZodUUID, params));
	},
	nanoid(params) {
		return this.check(/* @__PURE__ */ _nanoid(ZodNanoID, params));
	},
	cuid(params) {
		return this.check(/* @__PURE__ */ _cuid(ZodCUID, params));
	},
	cuid2(params) {
		return this.check(/* @__PURE__ */ _cuid2(ZodCUID2, params));
	},
	ulid(params) {
		return this.check(/* @__PURE__ */ _ulid(ZodULID, params));
	},
	base64(params) {
		return this.check(/* @__PURE__ */ _base64(ZodBase64, params));
	},
	base64url(params) {
		return this.check(/* @__PURE__ */ _base64url(ZodBase64URL, params));
	},
	xid(params) {
		return this.check(/* @__PURE__ */ _xid(ZodXID, params));
	},
	ksuid(params) {
		return this.check(/* @__PURE__ */ _ksuid(ZodKSUID, params));
	},
	ipv4(params) {
		return this.check(/* @__PURE__ */ _ipv4(ZodIPv4, params));
	},
	ipv6(params) {
		return this.check(/* @__PURE__ */ _ipv6(ZodIPv6, params));
	},
	cidrv4(params) {
		return this.check(/* @__PURE__ */ _cidrv4(ZodCIDRv4, params));
	},
	cidrv6(params) {
		return this.check(/* @__PURE__ */ _cidrv6(ZodCIDRv6, params));
	},
	e164(params) {
		return this.check(/* @__PURE__ */ _e164(ZodE164, params));
	},
	datetime(params) {
		return this.check(/* @__PURE__ */ _isoDateTime(ZodISODateTime, params));
	},
	date(params) {
		return this.check(/* @__PURE__ */ _isoDate(ZodISODate, params));
	},
	time(params) {
		return this.check(/* @__PURE__ */ _isoTime(ZodISOTime, params));
	},
	duration(params) {
		return this.check(/* @__PURE__ */ _isoDuration(ZodISODuration, params));
	}
});
function string(params) {
	return /* @__PURE__ */ _string(ZodString, params);
}
var ZodStringFormat = /*@__PURE__*/ $constructor("ZodStringFormat", (inst, def) => {
	$ZodStringFormat.init(inst, def);
	_ZodString.init(inst, def);
});
var ZodISODateTime = /*@__PURE__*/ $constructor("ZodISODateTime", (inst, def) => {
	$ZodISODateTime.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodISODate = /*@__PURE__*/ $constructor("ZodISODate", (inst, def) => {
	$ZodISODate.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodISOTime = /*@__PURE__*/ $constructor("ZodISOTime", (inst, def) => {
	$ZodISOTime.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodISODuration = /*@__PURE__*/ $constructor("ZodISODuration", (inst, def) => {
	$ZodISODuration.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodEmail = /*@__PURE__*/ $constructor("ZodEmail", (inst, def) => {
	$ZodEmail.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodGUID = /*@__PURE__*/ $constructor("ZodGUID", (inst, def) => {
	$ZodGUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodUUID = /*@__PURE__*/ $constructor("ZodUUID", (inst, def) => {
	$ZodUUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
function uuid(params) {
	return /* @__PURE__ */ _uuid(ZodUUID, params);
}
var ZodURL = /*@__PURE__*/ $constructor("ZodURL", (inst, def) => {
	$ZodURL.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodEmoji = /*@__PURE__*/ $constructor("ZodEmoji", (inst, def) => {
	$ZodEmoji.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodNanoID = /*@__PURE__*/ $constructor("ZodNanoID", (inst, def) => {
	$ZodNanoID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
/**
* @deprecated CUID v1 is deprecated by its authors due to information leakage
* (timestamps embedded in the id). Use {@link ZodCUID2} instead.
* See https://github.com/paralleldrive/cuid.
*/
var ZodCUID = /*@__PURE__*/ $constructor("ZodCUID", (inst, def) => {
	$ZodCUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /*@__PURE__*/ $constructor("ZodCUID2", (inst, def) => {
	$ZodCUID2.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodULID = /*@__PURE__*/ $constructor("ZodULID", (inst, def) => {
	$ZodULID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodXID = /*@__PURE__*/ $constructor("ZodXID", (inst, def) => {
	$ZodXID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodKSUID = /*@__PURE__*/ $constructor("ZodKSUID", (inst, def) => {
	$ZodKSUID.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /*@__PURE__*/ $constructor("ZodIPv4", (inst, def) => {
	$ZodIPv4.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /*@__PURE__*/ $constructor("ZodIPv6", (inst, def) => {
	$ZodIPv6.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /*@__PURE__*/ $constructor("ZodCIDRv4", (inst, def) => {
	$ZodCIDRv4.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /*@__PURE__*/ $constructor("ZodCIDRv6", (inst, def) => {
	$ZodCIDRv6.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodBase64 = /*@__PURE__*/ $constructor("ZodBase64", (inst, def) => {
	$ZodBase64.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /*@__PURE__*/ $constructor("ZodBase64URL", (inst, def) => {
	$ZodBase64URL.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodE164 = /*@__PURE__*/ $constructor("ZodE164", (inst, def) => {
	$ZodE164.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodJWT = /*@__PURE__*/ $constructor("ZodJWT", (inst, def) => {
	$ZodJWT.init(inst, def);
	ZodStringFormat.init(inst, def);
});
var ZodNumber = /*@__PURE__*/ $constructor("ZodNumber", (inst, def) => {
	$ZodNumber.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
	inst.isFinite = true;
}, /*@__PURE__*/ derived({
	minValue: (inst) => {
		const { minimum, exclusiveMinimum } = aggregateChecks(inst);
		return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
	},
	maxValue: (inst) => {
		const { maximum, exclusiveMaximum } = aggregateChecks(inst);
		return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
	},
	isInt: (inst) => {
		const { isInt, multipleOf } = aggregateChecks(inst);
		return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
	},
	format: (inst) => aggregateChecks(inst).format ?? null
}, {
	gt(value, params) {
		return this.check(/* @__PURE__ */ _gt(value, params));
	},
	gte(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	min(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	lt(value, params) {
		return this.check(/* @__PURE__ */ _lt(value, params));
	},
	lte(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	max(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	int(params) {
		return this.check(int(params));
	},
	safe(params) {
		return this.check(int(params));
	},
	positive(params) {
		return this.check(/* @__PURE__ */ _gt(0, params));
	},
	nonnegative(params) {
		return this.check(/* @__PURE__ */ _gte(0, params));
	},
	negative(params) {
		return this.check(/* @__PURE__ */ _lt(0, params));
	},
	nonpositive(params) {
		return this.check(/* @__PURE__ */ _lte(0, params));
	},
	multipleOf(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	step(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	},
	finite() {
		return this;
	}
}));
function number(params) {
	return /* @__PURE__ */ _number(ZodNumber, params);
}
var ZodNumberFormat = /*@__PURE__*/ $constructor("ZodNumberFormat", (inst, def) => {
	$ZodNumberFormat.init(inst, def);
	ZodNumber.init(inst, def);
});
function int(params) {
	return /* @__PURE__ */ _int(ZodNumberFormat, params);
}
var ZodBoolean = /*@__PURE__*/ $constructor("ZodBoolean", (inst, def) => {
	$ZodBoolean.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean(params) {
	return /* @__PURE__ */ _boolean(ZodBoolean, params);
}
var ZodBigInt = /*@__PURE__*/ $constructor("ZodBigInt", (inst, def) => {
	$ZodBigInt.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => bigintProcessor(inst, ctx, json, params);
}, /*@__PURE__*/ derived({
	minValue: (inst) => aggregateChecks(inst).minimum ?? null,
	maxValue: (inst) => aggregateChecks(inst).maximum ?? null,
	format: (inst) => aggregateChecks(inst).format ?? null
}, {
	gte(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	min(value, params) {
		return this.check(/* @__PURE__ */ _gte(value, params));
	},
	gt(value, params) {
		return this.check(/* @__PURE__ */ _gt(value, params));
	},
	lt(value, params) {
		return this.check(/* @__PURE__ */ _lt(value, params));
	},
	lte(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	max(value, params) {
		return this.check(/* @__PURE__ */ _lte(value, params));
	},
	positive(params) {
		return this.check(/* @__PURE__ */ _gt(BigInt(0), params));
	},
	negative(params) {
		return this.check(/* @__PURE__ */ _lt(BigInt(0), params));
	},
	nonpositive(params) {
		return this.check(/* @__PURE__ */ _lte(BigInt(0), params));
	},
	nonnegative(params) {
		return this.check(/* @__PURE__ */ _gte(BigInt(0), params));
	},
	multipleOf(value, params) {
		return this.check(/* @__PURE__ */ _multipleOf(value, params));
	}
}));
function bigint(params) {
	return /* @__PURE__ */ _bigint(ZodBigInt, params);
}
var ZodUndefined = /*@__PURE__*/ $constructor("ZodUndefined", (inst, def) => {
	$ZodUndefined.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => undefinedProcessor(inst, ctx, json, params);
});
function _undefined(params) {
	return /* @__PURE__ */ _undefined$1(ZodUndefined, params);
}
var ZodNull = /*@__PURE__*/ $constructor("ZodNull", (inst, def) => {
	$ZodNull.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null(params) {
	return /* @__PURE__ */ _null$1(ZodNull, params);
}
var ZodUnknown = /*@__PURE__*/ $constructor("ZodUnknown", (inst, def) => {
	$ZodUnknown.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => void 0;
});
function unknown() {
	return /* @__PURE__ */ _unknown(ZodUnknown);
}
var ZodNever = /*@__PURE__*/ $constructor("ZodNever", (inst, def) => {
	$ZodNever.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
	return /* @__PURE__ */ _never(ZodNever, params);
}
var ZodDate = /*@__PURE__*/ $constructor("ZodDate", (inst, def) => {
	$ZodDate.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => dateProcessor(inst, ctx, json, params);
	inst.min = (value, params) => inst.check(/* @__PURE__ */ _gte(value, params));
	inst.max = (value, params) => inst.check(/* @__PURE__ */ _lte(value, params));
}, /*@__PURE__*/ derived({
	minDate: (inst) => {
		const { minimum } = aggregateChecks(inst);
		return minimum ? new Date(minimum) : null;
	},
	maxDate: (inst) => {
		const { maximum } = aggregateChecks(inst);
		return maximum ? new Date(maximum) : null;
	}
}, {}));
function date$1(params) {
	return /* @__PURE__ */ _date(ZodDate, params);
}
var ZodArray = /*@__PURE__*/ $constructor("ZodArray", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodArray.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
	inst.element = def.element;
}, {
	min(n, params) {
		return this.check(/* @__PURE__ */ _minLength(n, params));
	},
	nonempty(params) {
		return this.check(/* @__PURE__ */ _minLength(1, params));
	},
	max(n, params) {
		return this.check(/* @__PURE__ */ _maxLength(n, params));
	},
	length(n, params) {
		return this.check(/* @__PURE__ */ _length(n, params));
	},
	unwrap() {
		return this.element;
	}
});
function array(element, params) {
	return /* @__PURE__ */ _array(ZodArray, element, params);
}
var ZodObject = /*@__PURE__*/ $constructor("ZodObject", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodObjectJIT.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
	installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
	keyof() {
		return _enum(Object.keys(this._zod.def.shape));
	},
	catchall(catchall) {
		return this.clone(mergeDefs(this._zod.def, { catchall }));
	},
	passthrough() {
		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
	},
	loose() {
		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
	},
	strict() {
		return this.clone(mergeDefs(this._zod.def, { catchall: never() }));
	},
	strip() {
		return this.clone(mergeDefs(this._zod.def, { catchall: void 0 }));
	},
	extend(incoming) {
		return extend(this, incoming);
	},
	safeExtend(incoming) {
		return safeExtend(this, incoming);
	},
	merge(other) {
		return merge(this, other);
	},
	pick(mask) {
		return pick(this, mask);
	},
	omit(mask) {
		return omit(this, mask);
	},
	partial(...args) {
		return partial(ZodOptional, this, args[0]);
	},
	exactPartial(...args) {
		return partial(ZodExactOptional, this, args[0], "exactPartial");
	},
	required(...args) {
		return required(ZodNonOptional, this, args[0]);
	}
});
function object(shape, params) {
	return new ZodObject({
		type: "object",
		shape: shape ?? {},
		...normalizeParams(params)
	});
}
function strictObject(shape, params) {
	return new ZodObject({
		type: "object",
		shape,
		catchall: never(),
		...normalizeParams(params)
	});
}
function looseObject(shape, params) {
	return new ZodObject({
		type: "object",
		shape,
		catchall: unknown(),
		...normalizeParams(params)
	});
}
var ZodUnion = /*@__PURE__*/ $constructor("ZodUnion", (inst, def) => {
	$ZodUnion.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
	inst.options = def.options;
});
function union(options, params) {
	return new ZodUnion({
		type: "union",
		options,
		...normalizeParams(params)
	});
}
var ZodDiscriminatedUnion = /*@__PURE__*/ $constructor("ZodDiscriminatedUnion", (inst, def) => {
	ZodUnion.init(inst, def);
	$ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
	return new ZodDiscriminatedUnion({
		type: "union",
		options,
		discriminator,
		...normalizeParams(params)
	});
}
var ZodIntersection = /*@__PURE__*/ $constructor("ZodIntersection", (inst, def) => {
	$ZodIntersection.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
	return new ZodIntersection({
		type: "intersection",
		left,
		right
	});
}
var ZodTuple = /*@__PURE__*/ $constructor("ZodTuple", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodTuple.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => tupleProcessor(inst, ctx, json, params);
}, {
	rest(rest) {
		return this.clone({
			...this._zod.def,
			rest
		});
	},
	partial() {
		const def = this._zod.def;
		if (def.checks?.length) throw new Error(".partial() cannot be used on tuple schemas containing refinements");
		return this.clone({
			...def,
			items: def.items.map((item) => new ZodOptional({
				type: "optional",
				innerType: item
			}))
		});
	}
});
function tuple(items, _paramsOrRest, _params) {
	const hasRest = _paramsOrRest instanceof $ZodType;
	return new ZodTuple({
		type: "tuple",
		items,
		rest: hasRest ? _paramsOrRest : null,
		...normalizeParams(hasRest ? _params : _paramsOrRest)
	});
}
var ZodRecord = /*@__PURE__*/ $constructor("ZodRecord", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodRecord.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
	inst.keyType = def.keyType;
	inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
	if (!valueType || !valueType._zod) return new ZodRecord({
		type: "record",
		keyType: string(),
		valueType: keyType,
		...normalizeParams(valueType)
	});
	return new ZodRecord({
		type: "record",
		keyType,
		valueType,
		...normalizeParams(params)
	});
}
function partialRecord(keyType, valueType, params) {
	return new ZodRecord({
		type: "record",
		keyType,
		valueType,
		...normalizeParams(params),
		partial: true
	});
}
var ZodEnum = /*@__PURE__*/ $constructor("ZodEnum", (inst, def) => {
	$ZodEnum.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
	inst.enum = def.entries;
	inst.options = [...inst._zod.values];
	const keys = new Set(Object.keys(def.entries));
	inst.extract = (values, params) => {
		const newEntries = {};
		for (const value of values) if (keys.has(value)) newEntries[value] = def.entries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
	inst.exclude = (values, params) => {
		const newEntries = { ...def.entries };
		for (const value of values) if (keys.has(value)) delete newEntries[value];
		else throw new Error(`Key ${value} not found in enum`);
		return new ZodEnum({
			...def,
			checks: [],
			...normalizeParams(params),
			entries: newEntries
		});
	};
});
function _enum(values, params) {
	return new ZodEnum({
		type: "enum",
		entries: Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values,
		...normalizeParams(params)
	});
}
/** @deprecated This API has been merged into `z.enum()`. Use `z.enum()` instead.
*
* ```ts
* enum Colors { red, green, blue }
* z.enum(Colors);
* ```
*/
function nativeEnum(entries, params) {
	return new ZodEnum({
		type: "enum",
		entries,
		...normalizeParams(params)
	});
}
var ZodLiteral = /*@__PURE__*/ $constructor("ZodLiteral", (inst, def) => {
	$ZodLiteral.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
	inst.values = new Set(def.values);
	Object.defineProperty(inst, "value", { get() {
		if (def.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return def.values[0];
	} });
});
function literal(value, params) {
	return new ZodLiteral({
		type: "literal",
		values: Array.isArray(value) ? value : [value],
		...normalizeParams(params)
	});
}
var ZodTransform = /*@__PURE__*/ $constructor("ZodTransform", (inst, def) => {
	_ensureDefaultMemoizer();
	$ZodTransform.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
	inst._zod.parse = (payload, _ctx) => {
		if (_ctx.direction === "backward") throw new $ZodEncodeError(inst.constructor.name);
		payload.addIssue = (issue$1) => {
			if (typeof issue$1 === "string") payload.issues.push(issue(issue$1, payload.value, def));
			else {
				const _issue = issue$1;
				if (_issue.fatal) _issue.continue = false;
				_issue.code ?? (_issue.code = "custom");
				if (!("input" in _issue)) _issue.input = payload.value;
				_issue.inst ?? (_issue.inst = inst);
				payload.issues.push(issue(_issue));
			}
		};
		const output = def.transform(payload.value, payload);
		if (output instanceof Promise) return output.then((output) => {
			payload.value = output;
			return payload;
		});
		payload.value = output;
		return payload;
	};
});
function transform(fn) {
	return new ZodTransform({
		type: "transform",
		transform: fn
	});
}
var ZodOptional = /*@__PURE__*/ $constructor("ZodOptional", (inst, def) => {
	$ZodOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
	return new ZodOptional({
		type: "optional",
		innerType
	});
}
var ZodExactOptional = /*@__PURE__*/ $constructor("ZodExactOptional", (inst, def) => {
	$ZodExactOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
	return new ZodExactOptional({
		type: "optional",
		innerType
	});
}
var ZodNullable = /*@__PURE__*/ $constructor("ZodNullable", (inst, def) => {
	$ZodNullable.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
	return new ZodNullable({
		type: "nullable",
		innerType
	});
}
var ZodDefault = /*@__PURE__*/ $constructor("ZodDefault", (inst, def) => {
	$ZodDefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
	return new ZodDefault({
		type: "default",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
var ZodPrefault = /*@__PURE__*/ $constructor("ZodPrefault", (inst, def) => {
	$ZodPrefault.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
	return new ZodPrefault({
		type: "prefault",
		innerType,
		get defaultValue() {
			return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
		}
	});
}
var ZodNonOptional = /*@__PURE__*/ $constructor("ZodNonOptional", (inst, def) => {
	$ZodNonOptional.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
	return new ZodNonOptional({
		type: "nonoptional",
		innerType,
		...normalizeParams(params)
	});
}
var ZodCatch = /*@__PURE__*/ $constructor("ZodCatch", (inst, def) => {
	$ZodCatch.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
	inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
	return new ZodCatch({
		type: "catch",
		innerType,
		catchValue: typeof catchValue === "function" ? catchValue : constantCatch(catchValue)
	});
}
var ZodPipe = /*@__PURE__*/ $constructor("ZodPipe", (inst, def) => {
	$ZodPipe.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
	inst.in = def.in;
	inst.out = def.out;
});
function pipe(in_, out) {
	return new ZodPipe({
		type: "pipe",
		in: in_,
		out
	});
}
var ZodPreprocess = /*@__PURE__*/ $constructor("ZodPreprocess", (inst, def) => {
	ZodPipe.init(inst, def);
	$ZodPreprocess.init(inst, def);
});
var ZodReadonly = /*@__PURE__*/ $constructor("ZodReadonly", (inst, def) => {
	$ZodReadonly.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
	inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
	return new ZodReadonly({
		type: "readonly",
		innerType
	});
}
var ZodCustom = /*@__PURE__*/ $constructor("ZodCustom", (inst, def) => {
	$ZodCustom.init(inst, def);
	ZodType.init(inst, def);
	inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function custom(fn, _params) {
	return /* @__PURE__ */ _custom(ZodCustom, fn ?? (() => true), _params);
}
function refine(fn, _params = {}) {
	return /* @__PURE__ */ _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
	return /* @__PURE__ */ _superRefine(fn, params);
}
function preprocess(fn, schema) {
	return new ZodPreprocess({
		type: "pipe",
		in: transform(fn),
		out: schema
	});
}
//#endregion
//#region node_modules/zod/v4/classic/iso.js
function datetime(params) {
	return /* @__PURE__ */ _isoDateTime(ZodISODateTime, params);
}
function date(params) {
	return /* @__PURE__ */ _isoDate(ZodISODate, params);
}
//#endregion
//#region node_modules/@polymarket/types/dist/index.js
var x$5 = "0x0000000000000000000000000000000000000000";
var s$2 = class e extends Error {
	static isError(t) {
		return t instanceof e;
	}
};
var i$1 = class extends s$2 {
	name = "InvariantError";
};
function u$3(e) {
	return e == null;
}
function y$5(e) {
	return !u$3(e);
}
function r(e, t) {
	if (!e) throw new i$1(t);
}
function E$4(e = "Unexpected call to never()") {
	throw new i$1(e);
}
function S$3(e) {
	return new Promise((t) => setTimeout(t, e));
}
function p$2(e) {
	let t = e.unref;
	typeof t == "function" && t.call(e);
}
function T$4(e, t) {
	let o = setInterval(e, t);
	return p$2(o), o;
}
function v$4(e, t) {
	let o = setTimeout(e, t);
	return p$2(o), o;
}
function n(e) {
	return typeof e == "string" && /^0x[a-fA-F0-9]+$/.test(e);
}
function A$7(e, t) {
	return e.toLowerCase() === t.toLowerCase();
}
function a(e) {
	return n(e) && e.length === 66;
}
function k$5(e, t = "Expected value to be present") {
	return r(e != null, t), e;
}
function P$2(e, t = "Expected a non-empty array") {
	return r(e.length > 0, t), e;
}
function K$2(e, t = "Expected a hex string") {
	return r(n(e), t), e;
}
function N$2(e, t = "Expected a private key") {
	return r(a(e), t), e;
}
function b$3(e, t = "Expected an EVM address") {
	return r(n(e) && e.length === 42, t), e;
}
function R$5(e, t = "Expected an EVM signature") {
	return r(n(e) && e.length === 132, t), e;
}
function I$6(e, t = "Expected an ERC-1271 signature payload") {
	return r(n(e), t), e;
}
function C$6(e, t = "Expected a session-signer signature envelope") {
	return r(n(e), t), e;
}
function B$5(e, t = "Expected a transaction hash") {
	return r(n(e) && e.length === 66, t), e;
}
//#endregion
//#region node_modules/@polymarket/bindings/dist/chunk-436267F5.js
var l = ((r) => (r.Event = "Event", r.Series = "Series", r))(l || {});
var h$4 = ((r) => (r.BUY = "BUY", r.SELL = "SELL", r))(h$4 || {});
var C$5 = ((a) => (a.GTC = "GTC", a.FOK = "FOK", a.GTD = "GTD", a.FAK = "FAK", a))(C$5 || {});
var I$5 = ((d) => (d.Matched = "TRADE_STATUS_MATCHED", d.MatchedNotBroadcasted = "TRADE_STATUS_MATCHED_NOT_BROADCASTED", d.Mined = "TRADE_STATUS_MINED", d.Confirmed = "TRADE_STATUS_CONFIRMED", d.Retrying = "TRADE_STATUS_RETRYING", d.Failed = "TRADE_STATUS_FAILED", d))(I$5 || {});
var b$2 = ((o) => (o.ALL = "ALL", o.CLOB = "CLOB", o.COMBOSRFQ = "COMBOSRFQ", o))(b$2 || {});
var ot$4 = string().min(1).transform((t) => t);
function g$5(t) {
	if (!Number.isInteger(t)) throw new TypeError(`Expected an integer, received: ${t}`);
	return t;
}
var it$3 = string().regex(/^0x02[0-9a-fA-F]{56}(?:000000)?$/, "Expected a protocol V2 neg-risk event ID (bytes29 or zero-padded bytes32)").refine((t) => /^0{16}$/.test(t.slice(40, 56)), "Event ID reserved bits must be zero").refine((t) => Number.parseInt(t.slice(36, 40), 16) >= 2, "Event ID must encode at least two real conditions").transform((t) => t.slice(0, 60).toLowerCase());
function st$4(t) {
	return t;
}
function R$4(t) {
	if (!n(t) || t.length !== 66) throw new TypeError(`Expected a 32-byte hex string, received: ${t}`);
	return t;
}
function A$6(t) {
	return t;
}
function M$4(t) {
	return t;
}
function at$4(t) {
	return t;
}
function O$5(t) {
	return t;
}
function _$2(t) {
	return t;
}
function k$4(t) {
	return t;
}
function gt$4(t) {
	if (!n(t) || t.length !== 64 && t.length !== 66) throw new TypeError(`Expected a 31-byte or 32-byte hex string, received: ${t}`);
	return t;
}
function m$2(t) {
	if (!n(t)) return;
	let n$1 = t.toLowerCase();
	if (n$1.length === 64 && n$1.startsWith("0x03")) return n$1;
	if (n$1.length === 66 && n$1.startsWith("0x03") && (n$1.endsWith("00") || n$1.endsWith("01"))) return n$1.slice(0, -2);
}
function ct$4(t) {
	let n = m$2(t);
	if (n !== void 0) return n;
	throw new TypeError(`Expected a protocol v2 combo condition ID, received: ${t}`);
}
function pt$4(t) {
	return t;
}
function It$4(t) {
	return t;
}
function mt$4(t) {
	return g$5(t);
}
function x$4(t) {
	return g$5(t);
}
function P$1(t) {
	return t;
}
function q(t) {
	return t;
}
function U$3(t) {
	return t;
}
function T$3(t) {
	return t;
}
function i(t) {
	return t;
}
function w$3(t) {
	return t;
}
function B$4(t) {
	return t;
}
function L$2(t) {
	return g$5(t);
}
function N$1(t) {
	return t;
}
function xt$4(t) {
	return g$5(t);
}
function ut$4(t) {
	return t;
}
function $$3(t) {
	return t;
}
function z$5(t) {
	return E$3(t);
}
function H$2(t) {
	return t;
}
function Q$2(t) {
	return t;
}
function v$3(t) {
	return t;
}
function ft$4(t) {
	return t;
}
function Tt$4(t) {
	return g$5(t);
}
function F$4(t) {
	return t;
}
function lt$3(t) {
	return g$5(t);
}
function ht$4(t) {
	return t;
}
function K$1(t) {
	return t;
}
function V$2(t) {
	return t;
}
function u$2(t) {
	return t;
}
function W$1(t) {
	return t;
}
var Ct$4 = string().transform(M$4);
var yt$3 = string().transform(A$6);
var Et$4 = string().transform(R$4);
var Dt$4 = string().transform(O$5);
var bt$4 = string().transform(_$2);
var Rt$4 = string().transform(k$4);
var At$4 = string().refine((t) => m$2(t) !== void 0, "Expected a protocol v2 combo condition ID").transform((t) => m$2(t));
var Mt$3 = string().refine((t) => n(t) && (t.length === 64 || t.length === 66), "Expected a 31-byte or 32-byte hex string").transform((t) => t);
var Ot$3 = custom(n, "Expected a hex-encoded market condition ID");
var _t$4 = string().refine((t) => n(t) && t.length === 42, "Expected an EVM address").transform(et$4);
var kt$4 = number().int().transform(x$4);
var Pt$4 = number().int().transform((t) => x$4(t * 1e3));
var c$3 = union([number().int(), string().regex(/^\d+$/).transform(Number)]);
var G$3 = /^(\d{4}-\d{2}-\d{2})([ T])(\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?)([+-]\d{2})(?::?(\d{2}))?$/;
var Y$4 = datetime({ offset: true });
var p$1 = string().transform((t, n) => {
	if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return i((/* @__PURE__ */ new Date(`${t}T00:00:00.000Z`)).toISOString());
	let [, o, a, D, d, S] = G$3.exec(t) ?? [];
	if (o && (a === " " || S === void 0)) {
		let f = `${o}T${D}${d}:${S ?? "00"}`;
		return Y$4.safeParse(f).success ? i(new Date(f).toISOString()) : (n.addIssue({
			code: "custom",
			message: `Invalid datetime: ${t}`
		}), NEVER);
	}
	return i(t);
});
var qt$4 = string().regex(/^\d+$/).transform((t) => x$4(Number(t)));
var Z$2 = union([c$3.transform((t) => i(new Date(t).toISOString())), p$1]);
var Ut$2 = union([c$3.transform((t) => i(new Date(t < 0xe8d4a51000 ? t * 1e3 : t).toISOString())), p$1]);
union([c$3.transform((t) => t === 0 ? void 0 : i(new Date(t).toISOString())), p$1]);
var wt$3 = union([c$3.transform((t) => t === 0 ? void 0 : i(new Date(t < 0xe8d4a51000 ? t * 1e3 : t).toISOString())), p$1]);
var Bt$2 = Z$2;
var Nt$4 = union([string(), number().int().transform(String)]).transform(P$1);
var $t$2 = union([
	literal(.1),
	literal(.01),
	literal(.005),
	literal(.0025),
	literal(.001),
	literal(1e-4)
]);
var zt$4 = 1e-4;
var J$3 = string().transform(i).or(date$1().transform((t) => i(t.toISOString())));
var X$3 = string().transform(T$3).or(date$1().transform((t) => T$3(t.toISOString().slice(0, 10))));
var Ht$3 = string().transform(w$3);
var Ft$2 = string().transform(q);
var Kt$3 = string().transform(U$3);
var Vt$4 = string().transform(B$4);
var Wt$2 = number().int().transform(L$2);
var Gt$3 = _enum(l);
var Yt$3 = string().transform(N$1);
var Zt$4 = _enum(h$4);
var jt$3 = _enum(C$5);
var Jt$3 = preprocess((t) => typeof t != "string" || t.startsWith("TRADE_STATUS_") ? t : Object.values(I$5).find((r) => r.slice(13) === t) ?? t, _enum(I$5));
var Xt$3 = custom((t) => typeof t == "string" && t.length > 0, "Expected a non-empty pagination cursor");
var te$3 = string().transform($$3);
var ee$2 = string().transform((t) => t);
var ne$3 = string().refine((t) => n(t) && t.length === 66, "Expected a 32-byte hex string").transform((t) => t);
var re$3 = string().transform(z$5);
var oe$3 = string().transform(H$2);
var ie$3 = string().transform(Q$2);
var se$4 = string().transform(v$3);
var de$4 = string().transform(F$4);
var ae$3 = string().transform(V$2);
var ge$6 = string().min(1).transform(K$1);
var ce$6 = string().refine((t) => n(t) && t.length === 66, "Expected a transaction hash").transform((t) => t);
var y$4 = string().transform(u$2);
var pe$5 = string().regex(/^\d+$/).transform((t) => {
	let n = BigInt(t), r = n / 1000000n, o = (n % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
	return u$2(`${r}${o === "" ? "" : `.${o}`}`);
});
var Ie$5 = union([y$4, number().transform((t) => u$2(String(t)))]);
var me$6 = union([number(), string().transform(Number)]).pipe(number().positive());
var xe$4 = string().transform(W$1);
function tt$4(t) {
	return t === "" ? null : t;
}
function ue$6(t) {
	return t === "" ? void 0 : t;
}
var Se$6 = preprocess(tt$4, y$4.nullish());
function et$4(t) {
	return t;
}
function E$3(t) {
	if (!n(t) || t.length !== 66) throw new TypeError(`Expected a 32-byte hex string, received: ${t}`);
	return t;
}
//#endregion
//#region node_modules/@polymarket/bindings/dist/index.js
var s$1 = ((i) => (i.InvalidCursor = "invalid_cursor", i.InvalidQueryParam = "invalid_query_param", i.InvalidPathParam = "invalid_path_param", i.InvalidRequestBody = "invalid_request_body", i.InsufficientLiquidity = "insufficient_liquidity", i.InvalidApiKey = "invalid_api_key", i.InvalidCredentials = "invalid_credentials", i.LoginRejected = "login_rejected", i.InvalidOrderTokenId = "invalid_order_token_id", i.InvalidOrderPrice = "invalid_order_price", i.InvalidBuilderCode = "invalid_builder_code", i.InvalidOrderExpiration = "invalid_order_expiration", i.InvalidOrderAmount = "invalid_order_amount", i.InvalidOrderIdentity = "invalid_order_identity", i.OrderTooSmall = "order_too_small", i.InvalidClobCredentials = "invalid_clob_credentials", i.PayloadTooLarge = "payload_too_large", i.InvalidBuilderCredentials = "invalid_builder_credentials", i.UpstreamUnavailable = "upstream_unavailable", i.RateLimited = "rate_limited", i.SubmissionOutcomeUnknown = "submission_outcome_unknown", i.CancelOutcomeUnknown = "cancel_outcome_unknown", i.RfqOutcomeUnknown = "rfq_outcome_unknown", i.BuilderAttributionUnsupported = "builder_attribution_unsupported", i.RestrictedRegionCloseOnly = "restricted_region_close_only", i.NotFound = "not_found", i.EventArchived = "event_archived", i.MarketNotFound = "market_not_found", i.DepositWalletNotFound = "deposit_wallet_not_found", i.InvalidTransaction = "invalid_transaction", i.TransactionNotAllowed = "transaction_not_allowed", i.DuplicateInFlightNonce = "duplicate_in_flight_nonce", i.InternalError = "internal_error", i.InvalidAccessToken = "invalid_access_token", i.ExpiredAccessToken = "expired_access_token", i.ApiKeyMismatch = "api_key_mismatch", i.IdentityProviderUnavailable = "identity_provider_unavailable", i.IdentityProviderProtocolError = "identity_provider_protocol_error", i.InvalidSigner = "invalid_signer", i.InvalidSignature = "invalid_signature", i.MalformedRefreshToken = "malformed_refresh_token", i.ChallengeNotFound = "challenge_not_found", i.ChallengeExpired = "challenge_expired", i.InvalidAttestation = "invalid_attestation", i.InvalidRefreshToken = "invalid_refresh_token", i.ChallengeConsumed = "challenge_consumed", i.InvalidWallet = "invalid_wallet", i.WalletNotAuthorized = "wallet_not_authorized", i))(s$1 || {});
var _$1 = number().finite().nonnegative().nullish().transform((l) => l ?? void 0);
var d$1 = object({
	code: string().min(1).transform((l) => l),
	message: string().min(1),
	retry_after_seconds: _$1
}).transform(({ code: l, message: t, retry_after_seconds: n }) => ({
	code: l,
	message: t,
	retryAfter: n
}));
var se$3 = union([object({
	error: string().min(1),
	code: string().nullish(),
	retry_after_seconds: _$1
}).transform(({ error: l, code: t, retry_after_seconds: n }) => ({
	message: l,
	code: t || void 0,
	retryAfter: n
})), d$1]);
//#endregion
//#region node_modules/@polymarket/bindings/dist/chunk-APE2KT36.js
var ge$5 = preprocess((e) => e === "" ? void 0 : e, Ot$3.optional());
var d = object({
	id: Ft$2,
	imageUrlSource: string().nullish(),
	imageUrlOptimized: string().nullish(),
	imageSizeKbSource: number().nullish(),
	imageSizeKbOptimized: number().nullish(),
	imageOptimizedComplete: boolean().nullish(),
	imageOptimizedLastUpdated: J$3.nullish(),
	relID: number().int().nullish(),
	field: string().nullish(),
	relname: string().nullish()
});
var ee$1 = object({
	exponent: number(),
	rate: Ie$5,
	takerOnly: boolean(),
	rebateRate: Ie$5
});
object({ id: Nt$4 });
var ne$2 = object({
	id: Ct$4,
	label: string().nullish(),
	parentCategory: string().nullish(),
	slug: string().nullish(),
	publishedAt: J$3.nullish(),
	createdBy: string().nullish(),
	updatedBy: string().nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish()
});
var y$3 = object({
	id: de$4,
	label: string().nullish(),
	slug: string().nullish(),
	forceShow: boolean().nullish(),
	publishedAt: J$3.nullish(),
	createdBy: number().int().nullish(),
	updatedBy: number().int().nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish(),
	forceHide: boolean().nullish(),
	isCarousel: boolean().nullish(),
	activeEventsCount: number().int().nullish()
});
var le$3 = object({
	id: Vt$4,
	conditionId: ge$5,
	slug: string().nullish(),
	image: string().nullish(),
	volume: y$4.nullish(),
	question: string().nullish(),
	outcomes: string().nullish(),
	outcomePrices: string().nullish(),
	startDate: J$3.nullish(),
	eventSlug: string().nullish()
});
var te$2 = object({
	id: Dt$4,
	conditionId: Ot$3,
	assetAddress: string(),
	rewardsAmount: Ie$5,
	rewardsDailyRate: Ie$5,
	startDate: X$3,
	endDate: X$3.nullish()
});
var R$3 = object({
	id: Kt$3,
	username: string().nullish()
});
var ye$4 = object({
	id: Nt$4,
	slug: string().nullish(),
	title: string().nullish()
});
var be$3 = preprocess(C$4, array(string()).nullish()).transform((e) => e ?? []);
var Se$5 = preprocess(C$4, array(y$4).nullish()).transform((e) => e ?? []);
var Ie$4 = preprocess(C$4, array(ae$3).nullish()).transform((e) => e ?? []);
var fe$5 = preprocess(C$4, array(te$3).nullish()).transform((e) => e ?? []);
var Te$3 = ((p) => (p.Pending = "pending", p.Enabled = "enabled", p.Disabled = "disabled", p))(Te$3 || {});
var ve$4 = string().transform((e) => e);
var D$5 = ((h) => (h.V1 = "v1", h.V2 = "v2", h))(D$5 || {});
var Re$2 = _enum(D$5);
var ie$2 = ((b) => (b.Disputed = "disputed", b.Proposed = "proposed", b.Requested = "requested", b.Resolved = "resolved", b.Settled = "settled", b))(ie$2 || {});
var De$6 = _enum(ie$2);
var se$2 = ((p) => (p.Inactive = "inactive", p.Active = "active", p.Resolved = "resolved", p))(se$2 || {});
var xe$3 = string().length(66).regex(/^0x[0-9a-fA-F]{58}000000$/, "Expected a 32-byte on-chain event ID with the bottom three bytes zero");
var Me$4 = string().length(66).regex(/^0x[0-9a-fA-F]{62}00$/, "Expected a 32-byte oracle request ID with the outcome byte zero").pipe(re$3);
var x$3 = object({
	id: Vt$4,
	version: Re$2.nullish(),
	onchainEventId: preprocess(tt$4, xe$3.nullish()),
	requestId: preprocess(tt$4, Me$4.nullish()),
	resolutionStatus: preprocess(tt$4, _enum(se$2).nullish()),
	question: string().nullish(),
	conditionId: preprocess(tt$4, Ot$3.nullish()).transform(I$4),
	slug: string().nullish(),
	twitterCardImage: string().nullish(),
	resolutionSource: string().nullish(),
	endDate: J$3.nullish(),
	category: string().nullish(),
	liquidity: y$4.nullish(),
	sponsorName: string().nullish(),
	sponsorImage: string().nullish(),
	startDate: J$3.nullish(),
	xAxisValue: string().nullish(),
	yAxisValue: string().nullish(),
	denominationToken: string().nullish(),
	fee: y$4.nullish(),
	image: string().nullish(),
	icon: string().nullish(),
	lowerBound: y$4.nullish(),
	upperBound: y$4.nullish(),
	description: string().nullish(),
	outcomes: be$3,
	outcomePrices: Se$5,
	volume: y$4.nullish(),
	active: boolean().nullish(),
	marketType: string().nullish(),
	formatType: string().nullish(),
	lowerBoundDate: X$3.nullish(),
	upperBoundDate: X$3.nullish(),
	closed: boolean().nullish(),
	createdBy: number().int().nullish(),
	updatedBy: number().int().nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish(),
	closedTime: J$3.nullish(),
	wideFormat: boolean().nullish(),
	new: boolean().nullish(),
	sentDiscord: boolean().nullish(),
	mailchimpTag: string().nullish(),
	featured: boolean().nullish(),
	submitted_by: string().nullish(),
	subcategory: string().nullish(),
	categoryMailchimpTag: string().nullish(),
	twitterCardLocation: string().nullish(),
	twitterCardLastRefreshed: J$3.nullish(),
	twitterCardLastValidated: J$3.nullish(),
	archived: boolean().nullish(),
	resolvedBy: preprocess(tt$4, _t$4.nullish()).transform(I$4),
	restricted: boolean().nullish(),
	marketGroup: number().int().nullish(),
	groupItemTitle: string().nullish(),
	groupItemThreshold: y$4.nullish(),
	questionID: preprocess(tt$4, ne$3.nullish()).transform(I$4),
	umaEndDate: Ht$3.nullish(),
	enableOrderBook: boolean().nullish(),
	orderPriceMinTickSize: $t$2.nullish(),
	orderMinSize: Ie$5.nullish(),
	umaResolutionStatus: preprocess(tt$4, De$6.nullish()).transform(I$4),
	curationOrder: number().int().nullish(),
	volumeNum: Ie$5.nullish(),
	liquidityNum: Ie$5.nullish(),
	endDateIso: X$3.nullish(),
	startDateIso: X$3.nullish(),
	umaEndDateIso: X$3.nullish(),
	hasReviewedDates: boolean().nullish(),
	readyForCron: boolean().nullish(),
	commentsEnabled: boolean().nullish(),
	volume24hr: Ie$5.nullish(),
	volume1wk: Ie$5.nullish(),
	volume1mo: Ie$5.nullish(),
	volume1yr: Ie$5.nullish(),
	gameStartTime: J$3.nullish(),
	secondsDelay: number().int().nullish(),
	takerDelayMs: number().int().nullish(),
	clobTokenIds: Ie$4,
	comboStatus: ve$4.nullish(),
	positionIds: fe$5,
	disqusThread: string().nullish(),
	shortOutcomes: string().nullish(),
	teamAID: string().nullish(),
	teamBID: string().nullish(),
	umaBond: y$4.nullish(),
	umaReward: y$4.nullish(),
	volume24hrClob: Ie$5.nullish(),
	volume1wkClob: Ie$5.nullish(),
	volume1moClob: Ie$5.nullish(),
	volume1yrClob: Ie$5.nullish(),
	volumeClob: Ie$5.nullish(),
	liquidityClob: Ie$5.nullish(),
	makerBaseFee: number().nullish(),
	takerBaseFee: number().nullish(),
	customLiveness: number().int().nullish(),
	acceptingOrders: boolean().nullish(),
	negRisk: boolean().nullish(),
	negRiskMarketID: string().nullish(),
	negRiskRequestID: preprocess(tt$4, re$3.nullish()).transform(I$4),
	notificationsEnabled: boolean().nullish(),
	score: number().int().nullish(),
	imageOptimized: d.nullish(),
	iconOptimized: d.nullish(),
	events: array(ye$4).nullish(),
	categories: array(unknown()).nullish(),
	markets: array(le$3).nullish(),
	creator: string().nullish(),
	ready: boolean().nullish(),
	funded: boolean().nullish(),
	pastSlugs: string().nullish(),
	readyTimestamp: J$3.nullish(),
	fundedTimestamp: J$3.nullish(),
	acceptingOrdersTimestamp: J$3.nullish(),
	tags: array(y$3).nullish(),
	cyom: boolean().nullish(),
	competitive: number().nullish(),
	approved: boolean().nullish(),
	clobRewards: array(te$2).nullish(),
	rewardsMinSize: Ie$5.nullish(),
	rewardsMaxSpread: number().nullish(),
	spread: Ie$5.nullish(),
	automaticallyResolved: boolean().nullish(),
	oneDayPriceChange: Ie$5.nullish(),
	oneHourPriceChange: Ie$5.nullish(),
	oneWeekPriceChange: Ie$5.nullish(),
	oneMonthPriceChange: Ie$5.nullish(),
	oneYearPriceChange: Ie$5.nullish(),
	lastTradePrice: Ie$5.nullish(),
	bestBid: Ie$5.nullish(),
	bestAsk: Ie$5.nullish(),
	automaticallyActive: boolean().nullish(),
	clearBookOnStart: boolean().nullish(),
	chartColor: string().nullish(),
	seriesColor: string().nullish(),
	showGmpSeries: boolean().nullish(),
	showGmpOutcome: boolean().nullish(),
	manualActivation: boolean().nullish(),
	negRiskOther: boolean().nullish(),
	gameId: string().nullish(),
	groupItemRange: string().nullish(),
	sportsMarketType: string().nullish(),
	line: number().nullish(),
	umaResolutionStatuses: string().nullish(),
	pendingDeployment: boolean().nullish(),
	deploying: boolean().nullish(),
	deployingTimestamp: J$3.nullish(),
	scheduledDeploymentTimestamp: J$3.nullish(),
	rfqEnabled: boolean().nullish(),
	eventStartTime: J$3.nullish(),
	internalUsers: array(R$3).nullish(),
	holdingRewardsEnabled: boolean().nullish(),
	feesEnabled: boolean().nullish(),
	makerRebatesFeeShareBps: number().nullish(),
	feeType: string().nullish(),
	feeSchedule: ee$1.nullish()
});
var on$2 = x$3.transform((e, i) => f$2(e) ? M$3(e) : (i.addIssue({
	code: "custom",
	message: `Expected binary market outcomes, received ${e.outcomes.length}`
}), NEVER));
var re$2 = x$3.transform((e) => f$2(e) ? M$3(e) : null);
array(re$2).transform((e) => e.filter((i) => i !== null));
var mn$1 = object({
	markets: array(re$2),
	next_cursor: Xt$3.optional()
}).transform(({ markets: e, next_cursor: i }) => ({
	items: e.filter((h) => h !== null),
	nextCursor: i
}));
var hn$1 = array(y$3);
function M$3(e) {
	return {
		id: e.id,
		version: e.version,
		slug: e.slug,
		conditionId: e.conditionId,
		question: e.question,
		groupItemTitle: e.groupItemTitle,
		description: e.description,
		category: e.category,
		image: e.image,
		icon: e.icon,
		state: {
			active: e.active,
			closed: e.closed,
			archived: e.archived,
			comboStatus: e.comboStatus,
			acceptingOrders: e.acceptingOrders,
			enableOrderBook: e.enableOrderBook,
			negRisk: e.negRisk,
			startDate: e.startDate,
			endDate: e.endDate,
			closedTime: e.closedTime
		},
		outcomes: Ce$4(e),
		metrics: {
			volume: e.volume,
			volumeNum: e.volumeNum,
			volume24hr: e.volume24hr,
			volume1wk: e.volume1wk,
			volume1mo: e.volume1mo,
			volume1yr: e.volume1yr,
			volumeClob: e.volumeClob,
			liquidity: e.liquidity,
			liquidityNum: e.liquidityNum,
			liquidityClob: e.liquidityClob
		},
		prices: {
			bestBid: e.bestBid,
			bestAsk: e.bestAsk,
			lastTradePrice: e.lastTradePrice,
			spread: e.spread,
			oneHourPriceChange: e.oneHourPriceChange,
			oneDayPriceChange: e.oneDayPriceChange,
			oneWeekPriceChange: e.oneWeekPriceChange,
			oneMonthPriceChange: e.oneMonthPriceChange,
			oneYearPriceChange: e.oneYearPriceChange
		},
		trading: {
			minimumOrderSize: e.orderMinSize,
			minimumTickSize: e.orderPriceMinTickSize,
			secondsDelay: e.secondsDelay,
			takerDelayMs: e.takerDelayMs,
			feesEnabled: e.feesEnabled,
			feeType: e.feeType,
			feeSchedule: e.feeSchedule
		},
		resolution: {
			onchainEventId: e.onchainEventId ?? null,
			requestId: e.requestId ?? null,
			resolutionStatus: e.resolutionStatus ?? null,
			questionId: e.questionID,
			negRiskRequestId: e.negRiskRequestID,
			umaResolutionStatus: e.umaResolutionStatus,
			source: e.resolutionSource,
			resolvedBy: e.resolvedBy
		},
		rewards: {
			clobRewards: e.clobRewards,
			rewardsMinSize: e.rewardsMinSize,
			rewardsMaxSpread: e.rewardsMaxSpread,
			holdingRewardsEnabled: e.holdingRewardsEnabled
		},
		sports: {
			sportsMarketType: e.sportsMarketType,
			line: e.line,
			gameId: e.gameId,
			gameStartTime: e.gameStartTime
		},
		events: (e.events ?? []).map((i) => ({
			id: i.id,
			slug: i.slug ?? null,
			title: i.title ?? null
		})),
		positionIds: e.positionIds,
		tags: (e.tags ?? []).map((i) => ({
			id: i.id,
			slug: i.slug,
			label: i.label
		}))
	};
}
function I$4(e) {
	return e ?? null;
}
function C$4(e) {
	return typeof e == "string" ? JSON.parse(e) : e;
}
function f$2(e) {
	return e.outcomes.length === 2;
}
function Ce$4(e) {
	if (!f$2(e)) throw new TypeError(`Expected binary market outcomes, received ${e.outcomes.length}`);
	let [i, h] = e.outcomes;
	return {
		yes: {
			label: i,
			tokenId: e.clobTokenIds[0] ?? null,
			positionId: e.positionIds[0] ?? null,
			price: e.outcomePrices[0] ?? null
		},
		no: {
			label: h,
			tokenId: e.clobTokenIds[1] ?? null,
			positionId: e.positionIds[1] ?? null,
			price: e.outcomePrices[1] ?? null
		}
	};
}
var Ee$4 = string().transform(st$4);
var ke$4 = string().transform(at$4);
var Ae$3 = string().transform(pt$4);
var ze$4 = string().transform(It$4);
var we$4 = number().int().transform(mt$4);
var Pe$3 = union([Nt$4, number().int().transform((e) => P$1(String(e)))]);
var ae$2 = number().int().transform(xt$4);
var A$5 = union([string(), number().int().transform(String)]).transform(ft$4);
var Oe$4 = number().int().transform(Tt$4);
var Be$4 = number().int().transform(lt$3);
var qe$4 = string().transform(ht$4);
var Le$6 = _enum(D$5);
var Ne$4 = object({
	id: Ae$3,
	ticker: string().nullish(),
	slug: string().nullish(),
	title: string().nullish(),
	subtitle: string().nullish(),
	collectionType: string().nullish(),
	description: string().nullish(),
	tags: string().nullish(),
	image: string().nullish(),
	icon: string().nullish(),
	headerImage: string().nullish(),
	layout: string().nullish(),
	active: boolean().nullish(),
	closed: boolean().nullish(),
	archived: boolean().nullish(),
	new: boolean().nullish(),
	featured: boolean().nullish(),
	restricted: boolean().nullish(),
	isTemplate: boolean().nullish(),
	templateVariables: string().nullish(),
	publishedAt: J$3.nullish(),
	createdBy: string().nullish(),
	updatedBy: string().nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish(),
	disqusThread: string().nullish(),
	commentsEnabled: boolean().nullish()
});
var je$3 = object({
	id: A$5,
	ticker: string().nullish(),
	slug: string().nullish(),
	title: string().nullish(),
	subtitle: string().nullish(),
	seriesType: string().nullish(),
	recurrence: string().nullish(),
	description: string().nullish(),
	image: string().nullish(),
	icon: string().nullish(),
	layout: string().nullish(),
	active: boolean().nullish(),
	closed: boolean().nullish(),
	archived: boolean().nullish(),
	new: boolean().nullish(),
	featured: boolean().nullish(),
	restricted: boolean().nullish(),
	isTemplate: boolean().nullish(),
	templateVariables: boolean().nullish(),
	publishedAt: J$3.nullish(),
	createdBy: string().nullish(),
	updatedBy: string().nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish(),
	commentsEnabled: boolean().nullish(),
	competitive: string().nullish(),
	volume24hr: Ie$5.nullish(),
	volume: Ie$5.nullish(),
	liquidity: Ie$5.nullish(),
	startDate: J$3.nullish(),
	pythTokenID: string().nullish(),
	cgAssetName: string().nullish(),
	score: number().int().nullish(),
	commentCount: number().int().nullish()
});
var Fe$3 = object({
	id: qe$4,
	displayName: string().nullish(),
	eventTitle: string().nullish(),
	eventSlug: string().nullish(),
	description: string().nullish(),
	resolutionSource: string().nullish(),
	marketsOrder: string().nullish(),
	marketsNegRisk: boolean().nullish(),
	marketsAugmentedNegRisk: boolean().nullish(),
	marketsShowImages: boolean().nullish(),
	markets: string().nullish(),
	userVariables: string().nullish(),
	creatorUserId: string().nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish()
});
var Ve$3 = object({
	id: ke$4,
	channelId: string().nullish(),
	channelName: string().nullish(),
	channelImage: string().nullish(),
	live: boolean().nullish(),
	startTime: J$3.nullish(),
	endTime: J$3.nullish()
});
var He$4 = object({
	id: ze$4,
	creatorName: string().nullish(),
	creatorHandle: string().nullish(),
	creatorUrl: string().nullish(),
	creatorURL: string().nullish(),
	creatorImage: string().nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish()
});
var Ge$4 = object({
	id: ae$2,
	slug: string(),
	name: string(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish()
});
var Ue$4 = object({
	id: we$4,
	eventId: Pe$3,
	partnerId: ae$2,
	externalId: string(),
	partner: Ge$4.nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish()
});
var Ke$4 = object({
	id: Ee$4,
	lineType: string().nullish(),
	line: number().nullish()
});
var oe$2 = ((h) => (h.Home = "home", h.Away = "away", h))(oe$2 || {});
var ue$5 = object({
	id: Be$4,
	name: string().nullish(),
	league: string().nullish(),
	record: string().nullish(),
	logo: string().nullish(),
	abbreviation: string().nullish(),
	alias: string().nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish(),
	providerId: number().int().nullish(),
	color: string().nullish(),
	ordering: _enum(oe$2).nullish()
});
var me$5 = object({
	id: Oe$4,
	sport: string(),
	name: string().nullish(),
	image: string(),
	resolution: string(),
	ordering: string(),
	tags: string(),
	series: string(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish()
});
var bn$1 = array(ue$5);
var Sn = array(me$5);
var In = object({ marketTypes: array(string()).nullish() });
var _e$5 = array(x$3.transform((e) => f$2(e) ? M$3(e) : null)).transform((e) => e.filter((i) => i !== null));
var he$4 = object({
	id: Nt$4,
	version: Le$6.nullish(),
	ticker: string().nullish(),
	slug: string().nullish(),
	title: string().nullish(),
	subtitle: string().nullish(),
	description: string().nullish(),
	resolutionSource: string().nullish(),
	startDate: J$3.nullish(),
	creationDate: J$3.nullish(),
	endDate: J$3.nullish(),
	image: string().nullish(),
	icon: string().nullish(),
	active: boolean().nullish(),
	closed: boolean().nullish(),
	archived: boolean().nullish(),
	new: boolean().nullish(),
	featured: boolean().nullish(),
	restricted: boolean().nullish(),
	liquidity: Ie$5.nullish(),
	volume: Ie$5.nullish(),
	openInterest: Ie$5.nullish(),
	sortBy: string().nullish(),
	category: string().nullish(),
	subcategory: string().nullish(),
	isTemplate: boolean().nullish(),
	templateVariables: string().nullish(),
	published_at: J$3.nullish(),
	createdBy: string().nullish(),
	updatedBy: string().nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish(),
	commentsEnabled: boolean().nullish(),
	competitive: number().nullish(),
	volume24hr: Ie$5.nullish(),
	volume1wk: Ie$5.nullish(),
	volume1mo: Ie$5.nullish(),
	volume1yr: Ie$5.nullish(),
	featuredImage: string().nullish(),
	disqusThread: string().nullish(),
	parentEventId: Nt$4.nullish(),
	enableOrderBook: boolean().nullish(),
	liquidityClob: Ie$5.nullish(),
	negRisk: boolean().nullish(),
	negRiskMarketID: string().nullish(),
	negRiskFeeBips: number().nullish(),
	commentCount: number().int().nullish(),
	imageOptimized: d.nullish(),
	iconOptimized: d.nullish(),
	featuredImageOptimized: d.nullish(),
	subEvents: array(string()).nullish(),
	markets: _e$5.nullish(),
	series: array(je$3).nullish(),
	categories: array(ne$2).nullish(),
	collections: array(Ne$4).nullish(),
	tags: array(y$3).nullish(),
	tag_labels: array(string()).nullish(),
	tag_slugs: array(string()).nullish(),
	cyom: boolean().nullish(),
	closedTime: J$3.nullish(),
	showAllOutcomes: boolean().nullish(),
	showMarketImages: boolean().nullish(),
	automaticallyResolved: boolean().nullish(),
	enableNegRisk: boolean().nullish(),
	automaticallyActive: boolean().nullish(),
	eventDate: X$3.nullish(),
	startTime: J$3.nullish(),
	eventWeek: number().int().nullish(),
	seriesSlug: string().nullish(),
	score: string().nullish(),
	elapsed: string().nullish(),
	period: string().nullish(),
	live: boolean().nullish(),
	ended: boolean().nullish(),
	finishedTimestamp: J$3.nullish(),
	gmpChartMode: string().nullish(),
	eventCreators: array(He$4).nullish(),
	negRiskAugmented: boolean().nullish(),
	countryName: string().nullish(),
	electionType: string().nullish(),
	color: string().nullish(),
	tweetCount: number().int().nullish(),
	chats: array(Ve$3).nullish(),
	featuredOrder: number().int().nullish(),
	estimateValue: boolean().nullish(),
	cantEstimate: boolean().nullish(),
	estimatedValue: y$4.nullish(),
	cumulativeMarkets: boolean().nullish(),
	templates: array(Fe$3).nullish(),
	spreadsMainLine: number().nullish(),
	totalsMainLine: number().nullish(),
	carouselMap: string().nullish(),
	pendingDeployment: boolean().nullish(),
	deploying: boolean().nullish(),
	deployingTimestamp: J$3.nullish(),
	scheduledDeploymentTimestamp: J$3.nullish(),
	gameStatus: string().nullish(),
	internalUsers: array(R$3).nullish(),
	gameId: number().int().nullish(),
	rescheduledFromGameId: number().int().nullish(),
	sportsradarMatchId: string().nullish(),
	bestLines: array(Ke$4).nullish(),
	homeTeamName: string().nullish(),
	awayTeamName: string().nullish(),
	turnProviderId: string().nullish(),
	lastHighlight: string().nullish(),
	lastHighlightType: string().nullish(),
	lastHighlightAt: J$3.nullish(),
	eventMetadata: record(string(), unknown()).nullish(),
	teams: array(ue$5).nullish(),
	sport: me$5.nullish(),
	externalPartners: array(Ue$4).nullish()
}).transform($e$4);
var Tn = object({
	events: array(he$4),
	next_cursor: Xt$3.optional()
}).transform(({ events: e, next_cursor: i }) => ({
	items: e,
	nextCursor: i
}));
var vn = array(y$3);
function $e$4(e) {
	return {
		id: e.id,
		version: e.version,
		parentEventId: e.parentEventId,
		ticker: e.ticker,
		slug: e.slug,
		title: e.title,
		subtitle: e.subtitle,
		description: e.description,
		category: e.category,
		subcategory: e.subcategory,
		image: e.image,
		icon: e.icon,
		featuredImage: e.featuredImage,
		createdAt: e.createdAt,
		updatedAt: e.updatedAt,
		publishedAt: e.published_at,
		state: {
			active: e.active,
			closed: e.closed,
			archived: e.archived,
			new: e.new,
			featured: e.featured,
			restricted: e.restricted,
			cyom: e.cyom,
			live: e.live,
			ended: e.ended,
			automaticallyActive: e.automaticallyActive,
			commentsEnabled: e.commentsEnabled
		},
		schedule: {
			startDate: e.startDate,
			creationDate: e.creationDate,
			endDate: e.endDate,
			closedTime: e.closedTime,
			startTime: e.startTime,
			eventDate: e.eventDate,
			eventWeek: e.eventWeek,
			finishedAt: e.finishedTimestamp
		},
		metrics: {
			liquidity: e.liquidity,
			liquidityClob: e.liquidityClob,
			volume: e.volume,
			volume24hr: e.volume24hr,
			volume1wk: e.volume1wk,
			volume1mo: e.volume1mo,
			volume1yr: e.volume1yr,
			openInterest: e.openInterest,
			competitive: e.competitive,
			commentCount: e.commentCount,
			tweetCount: e.tweetCount
		},
		display: {
			sortBy: e.sortBy,
			showAllOutcomes: e.showAllOutcomes,
			showMarketImages: e.showMarketImages,
			gmpChartMode: e.gmpChartMode,
			color: e.color,
			featuredOrder: e.featuredOrder,
			countryName: e.countryName,
			electionType: e.electionType,
			imageOptimized: e.imageOptimized,
			iconOptimized: e.iconOptimized,
			featuredImageOptimized: e.featuredImageOptimized
		},
		trading: {
			enableOrderBook: e.enableOrderBook,
			negRisk: e.negRisk,
			negRiskMarketId: e.negRiskMarketID,
			negRiskFeeBips: e.negRiskFeeBips,
			enableNegRisk: e.enableNegRisk,
			negRiskAugmented: e.negRiskAugmented,
			cumulativeMarkets: e.cumulativeMarkets
		},
		resolution: {
			source: e.resolutionSource,
			automaticallyResolved: e.automaticallyResolved
		},
		estimation: {
			estimateValue: e.estimateValue,
			cantEstimate: e.cantEstimate,
			estimatedValue: e.estimatedValue
		},
		sports: {
			seriesSlug: e.seriesSlug,
			score: e.score,
			elapsed: e.elapsed,
			period: e.period,
			gameStatus: e.gameStatus,
			gameId: e.gameId,
			rescheduledFromGameId: e.rescheduledFromGameId,
			sportsradarMatchId: e.sportsradarMatchId,
			homeTeamName: e.homeTeamName,
			awayTeamName: e.awayTeamName,
			spreadsMainLine: e.spreadsMainLine,
			totalsMainLine: e.totalsMainLine,
			bestLines: e.bestLines ?? [],
			teams: e.teams ?? [],
			sport: e.sport,
			lastHighlight: e.lastHighlight,
			lastHighlightType: e.lastHighlightType,
			lastHighlightAt: e.lastHighlightAt
		},
		partners: (e.externalPartners ?? []).map((i) => ({
			id: i.id,
			externalId: i.externalId,
			partner: i.partner ? {
				id: i.partner.id,
				slug: i.partner.slug,
				name: i.partner.name
			} : null,
			createdAt: i.createdAt,
			updatedAt: i.updatedAt
		})),
		metadata: e.eventMetadata ?? null,
		markets: e.markets ?? [],
		series: (e.series ?? []).map((i) => ({
			id: i.id,
			slug: i.slug,
			title: i.title,
			subtitle: i.subtitle,
			description: i.description,
			image: i.image,
			icon: i.icon,
			active: i.active,
			closed: i.closed,
			archived: i.archived,
			volume: i.volume,
			liquidity: i.liquidity,
			startDate: i.startDate
		})),
		tags: (e.tags ?? []).map((i) => ({
			id: i.id,
			slug: i.slug,
			label: i.label
		})),
		creators: (e.eventCreators ?? []).map((i) => ({
			id: i.id,
			name: i.creatorName,
			handle: i.creatorHandle,
			url: i.creatorUrl ?? i.creatorURL,
			image: i.creatorImage,
			createdAt: i.createdAt,
			updatedAt: i.updatedAt
		}))
	};
}
var Qe$6 = object({
	tokenId: ae$3.nullish(),
	positionSize: xe$4.nullish()
});
var ce$5 = object({
	name: string().nullish(),
	pseudonym: string().nullish(),
	displayUsernamePublic: boolean().nullish(),
	bio: string().nullish(),
	isMod: boolean().nullish(),
	isCreator: boolean().nullish(),
	proxyWallet: string().nullish(),
	baseAddress: string().nullish(),
	profileImage: string().nullish(),
	profileImageOptimized: d.nullish(),
	positions: array(Qe$6).nullish()
}).transform(({ proxyWallet: e, ...i }) => ({
	...i,
	wallet: e
}));
var de$3 = ((i) => (i.Heart = "HEART", i))(de$3 || {});
var Je$5 = _enum(de$3);
var Ze$4 = object({
	id: string(),
	commentID: number().int().nullish(),
	reactionType: Je$5.nullish(),
	icon: string().nullish(),
	userAddress: string().nullish(),
	createdAt: J$3.nullish(),
	profile: ce$5.nullish()
});
var Xe$5 = object({
	id: string(),
	commentID: number().int().nullish(),
	provider: string().nullish(),
	providerMediaId: string().nullish(),
	url: string().nullish(),
	mediaType: string().nullish(),
	altText: string().nullish(),
	createdAt: J$3.nullish()
});
var pe$4 = object({
	id: bt$4,
	body: string().nullish(),
	parentEntityType: Gt$3.nullish(),
	parentEntityID: union([Nt$4, A$5]).nullish(),
	parentCommentID: bt$4.nullish(),
	userAddress: string().nullish(),
	replyAddress: string().nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish(),
	media: array(Xe$5).nullish(),
	profile: ce$5.nullish(),
	reactions: array(Ze$4).nullish(),
	reportCount: number().int().nullish(),
	reactionCount: number().int().nullish(),
	tradeAsset: string().nullish()
});
var En = array(pe$4);
var kn = object({
	comments: array(pe$4),
	next_cursor: Xt$3.optional()
}).transform(({ comments: e, next_cursor: i }) => ({
	items: e,
	nextCursor: i
}));
//#endregion
//#region node_modules/@polymarket/bindings/dist/chunk-N7SHLHWG.js
function E$2(e) {
	return e;
}
var s = number().int().nonnegative().transform(E$2);
var S$2 = number().int().nonnegative().transform(E$2);
var z$4 = string().regex(/^[0-9a-f]{32}$/).transform((e) => e);
var F$3 = uuid().transform((e) => e);
var te$1 = string().min(1).transform((e) => e);
var R$2 = number().int().nonnegative().transform(E$2);
var H$1 = number().int().nonnegative().transform(E$2);
var M$2 = number().int().nonnegative().transform(E$2);
var $$2 = number().int().nonnegative().transform(E$2);
var re$1 = number().int().positive().transform(E$2);
var ne$1 = string().regex(/^[1-9]\d*h$/).transform((e) => e);
var Ce$3 = Ie$5;
var ie$1 = ((f) => (f.Perpetual = "perpetual", f))(ie$1 || {});
var Be$3 = ((l) => (l.Equity = "equity", l.Commodity = "commodity", l.Index = "index", l.Crypto = "crypto", l.PreIpo = "pre_ipo", l))(Be$3 || {});
var ae$1 = ((m) => (m.Long = "long", m.Short = "short", m))(ae$1 || {});
var oe$1 = ((d) => (d.GTC = "gtc", d.GTD = "gtd", d.IOC = "ioc", d.FOK = "fok", d))(oe$1 || {});
var se$1 = ((m) => (m.TakeProfit = "tp", m.StopLoss = "sl", m))(se$1 || {});
var pe$3 = ((m) => (m.Order = "order", m.Position = "position", m))(pe$3 || {});
var me$4 = ((q) => (q.Pending = "pending", q.Confirmed = "confirmed", q.Removed = "removed", q))(me$4 || {});
var Oe$3 = ((d) => (d.Pending = "pending", d.Confirmed = "confirmed", d.Removed = "removed", d.Failed = "failed", d))(Oe$3 || {});
var De$5 = ((m) => (m.Transfer = "transfer", m.ReferralPayout = "referral_payout", m))(De$5 || {});
var ce$4 = ((m) => (m.In = "in", m.Out = "out", m))(ce$4 || {});
var de$2 = ((_) => (_.OneSecond = "1s", _.OneMinute = "1m", _.FiveMinutes = "5m", _.FifteenMinutes = "15m", _.OneHour = "1h", _.FourHours = "4h", _.OneDay = "1d", _.OneWeek = "1w", _))(de$2 || {});
var le$2 = ((d) => (d.OneHour = "1h", d.FourHours = "4h", d.OneDay = "1d", d.OneWeek = "1w", d))(le$2 || {});
var ue$4 = ((m) => (m.Descending = "desc", m.Ascending = "asc", m))(ue$4 || {});
var Q$1 = _enum(ie$1);
var w$2 = string().min(1).transform((e) => e);
var I$3 = _enum(ae$1);
var V$1 = _enum(oe$1);
var _e$4 = _enum(se$1);
var he$3 = _enum(pe$3);
var G$2 = _enum(me$4);
var Y$3 = string().transform((e) => e);
var ye$3 = string().min(1).transform((e) => e);
var fe$4 = _enum(ce$4);
var Dt$3 = _enum(de$2);
var Lt$2 = _enum(le$2);
var Nt$3 = _enum(ue$4);
var h$3 = string().min(1);
var k$3 = preprocess((e) => e === "0x" || e === "" ? void 0 : e, ce$6.optional());
var g$4 = (e) => object({
	data: array(e),
	more: boolean()
});
var Le$5 = object({
	asset: h$3,
	balance: y$4,
	value: y$4
});
var Vt$3 = array(Le$5);
var Gt$2 = object({
	volume_7d: y$4,
	taker_volume_7d: y$4,
	maker_volume_7d: y$4,
	account_maker_share_7d: y$4,
	entity_maker_share_7d: y$4.optional(),
	entity_id: re$1.optional(),
	entity_name: string().min(1).optional()
}).transform((e) => ({
	volume7d: e.volume_7d,
	takerVolume7d: e.taker_volume_7d,
	makerVolume7d: e.maker_volume_7d,
	accountMakerShare7d: e.account_maker_share_7d,
	entityMakerShare7d: e.entity_maker_share_7d,
	entityId: e.entity_id,
	entityName: e.entity_name
}));
var Me$3 = object({
	instrument_id: s,
	symbol: string().min(1),
	size: y$4,
	entry_price: y$4,
	leverage: number().int().positive(),
	cross: boolean(),
	initial_margin: y$4,
	maintenance_margin: y$4,
	position_value: y$4,
	liquidation_price: y$4,
	unrealized_pnl: y$4,
	return_on_equity: y$4,
	cumulative_funding: y$4,
	adl_index: union([
		literal(0),
		literal(1),
		literal(2),
		literal(3)
	])
}).transform((e) => ({
	instrumentId: e.instrument_id,
	symbol: e.symbol,
	size: e.size,
	entryPrice: e.entry_price,
	leverage: e.leverage,
	cross: e.cross,
	initialMargin: e.initial_margin,
	maintenanceMargin: e.maintenance_margin,
	positionValue: e.position_value,
	liquidationPrice: e.liquidation_price,
	unrealizedPnl: e.unrealized_pnl,
	returnOnEquity: e.return_on_equity,
	cumulativeFunding: e.cumulative_funding,
	adlIndex: e.adl_index
}));
object({
	totalAccountValue: y$4,
	availableOrderMargin: y$4,
	totalInitialMargin: y$4,
	totalMaintenanceMargin: y$4,
	totalPositionValue: y$4
});
var Ue$3 = object({
	total_account_value: y$4,
	available_order_margin: y$4,
	total_initial_margin: y$4,
	total_maintenance_margin: y$4,
	total_position_value: y$4
}).transform((e) => ({
	totalAccountValue: e.total_account_value,
	availableOrderMargin: e.available_order_margin,
	totalInitialMargin: e.total_initial_margin,
	totalMaintenanceMargin: e.total_maintenance_margin,
	totalPositionValue: e.total_position_value
}));
var We$3 = object({
	positions: array(Me$3),
	margin: Ue$3,
	withdrawable: y$4,
	in_liquidation: boolean(),
	fee_tier: number().int(),
	timestamp: kt$4
}).transform((e) => ({
	positions: e.positions,
	margin: e.margin,
	withdrawable: e.withdrawable,
	inLiquidation: e.in_liquidation,
	feeTier: e.fee_tier,
	timestamp: e.timestamp
}));
var Xt$2 = We$3;
var Zt$3 = g$4(object({
	id: H$1,
	instrument_id: s,
	size: y$4,
	funding_rate: y$4,
	funding_asset: h$3,
	funding: y$4,
	timestamp: kt$4
}).transform((e) => ({
	id: e.id,
	instrumentId: e.instrument_id,
	size: e.size,
	fundingRate: e.funding_rate,
	fundingAsset: e.funding_asset,
	funding: e.funding,
	timestamp: e.timestamp
})));
var Jt$2 = object({
	id: H$1,
	iid: s,
	sz: y$4,
	fr: y$4,
	fund: y$4,
	fua: h$3,
	ts: kt$4
}).transform((e) => ({
	id: e.id,
	instrumentId: e.iid,
	size: e.sz,
	fundingRate: e.fr,
	fundingAsset: e.fua,
	funding: e.fund,
	timestamp: e.ts
}));
var Kt$2 = array(object({
	instrument_id: s,
	leverage: number().int().positive(),
	cross: boolean()
}).transform((e) => ({
	instrumentId: e.instrument_id,
	leverage: e.leverage,
	cross: e.cross
})));
var er = g$4(tuple([kt$4, y$4]).transform(([e, f]) => ({
	timestamp: e,
	equity: f
})));
var tr = g$4(tuple([kt$4, y$4]).transform(([e, f]) => ({
	timestamp: e,
	pnl: f
})));
var Ve$2 = number().finite().positive().refine((e) => Number.isInteger(e), "Expected integer").transform((e) => e > Number.MAX_SAFE_INTEGER ? Math.floor(e / 1e6) : e).pipe(kt$4);
var rr = object({
	address: _t$4,
	keys: array(object({
		proxy: _t$4,
		label: string().optional(),
		expiry: Ve$2
	}).transform((e) => ({
		proxy: e.proxy,
		label: e.label,
		expiresAt: e.expiry
	})))
}).transform((e) => ({
	address: e.address,
	keys: e.keys
}));
var nr$2 = object({ secret: string().min(1) });
var ir$1 = object({
	status: _enum(["ok", "err"]),
	error: string().optional()
});
var v$2 = string().regex(/^-?\d+(?:\.\d+)?$/).pipe(y$4);
var A$4 = number().int().nonnegative();
var C$3 = object({
	address: _t$4,
	fee_rate: v$2
}).transform((e) => ({
	address: e.address,
	feeRate: e.fee_rate
}));
var mr$1 = object({
	address: _t$4,
	registered: boolean(),
	enabled: boolean(),
	admission_enabled: boolean(),
	max_fee_rate: v$2
}).transform((e) => ({
	address: e.address,
	registered: e.registered,
	enabled: e.enabled,
	admissionEnabled: e.admission_enabled,
	maxFeeRate: e.max_fee_rate
}));
var Ye$3 = object({
	trader: _t$4,
	builder: _t$4,
	max_fee_rate: v$2,
	approval_version: number().int().positive(),
	timestamp: kt$4,
	sequence: A$4
}).transform((e) => ({
	trader: e.trader,
	builder: e.builder,
	maxFeeRate: e.max_fee_rate,
	approvalVersion: e.approval_version,
	timestamp: e.timestamp,
	sequence: e.sequence
}));
var cr = object({ data: array(Ye$3) });
var xe$2 = ((m) => (m.Maker = "maker", m.Taker = "taker", m))(xe$2 || {});
var Xe$4 = object({
	earning_id: te$1,
	trade_id: R$2,
	order_id: S$2,
	instrument_id: s,
	trader: _t$4,
	buy: boolean(),
	price: v$2,
	quantity: v$2,
	client_order_id: z$4.optional(),
	side: _enum(xe$2),
	timestamp: kt$4,
	sequence: A$4,
	notional: v$2,
	fee_asset: h$3,
	fee: v$2,
	builder_fee: v$2,
	total_fee: v$2,
	fee_rate: v$2
}).transform((e) => ({
	earningId: e.earning_id,
	tradeId: e.trade_id,
	orderId: e.order_id,
	instrumentId: e.instrument_id,
	trader: e.trader,
	side: e.buy ? "BUY" : "SELL",
	price: e.price,
	quantity: e.quantity,
	...e.client_order_id === void 0 ? {} : { clientOrderId: e.client_order_id },
	liquidityRole: e.side,
	timestamp: e.timestamp,
	sequence: e.sequence,
	notional: e.notional,
	feeAsset: e.fee_asset,
	fee: e.fee,
	builderFee: e.builder_fee,
	totalFee: e.total_fee,
	feeRate: e.fee_rate
}));
var X$2 = object({
	start_timestamp: kt$4,
	end_timestamp: kt$4,
	as_of_sequence: A$4
});
X$2.transform((e) => ({
	start: e.start_timestamp,
	end: e.end_timestamp,
	asOfSequence: e.as_of_sequence
}));
var lr = X$2.extend({
	data: array(Xe$4),
	more: boolean(),
	cursor: string().min(1).optional()
}).transform((e) => ({
	data: e.data,
	more: e.more,
	...e.cursor === void 0 ? {} : { cursor: e.cursor },
	snapshot: {
		start: e.start_timestamp,
		end: e.end_timestamp,
		asOfSequence: e.as_of_sequence
	}
}));
var Ze$3 = object({
	fee_asset: h$3,
	fill_count: A$4,
	notional: v$2,
	builder_fee: v$2
}).transform((e) => ({
	feeAsset: e.fee_asset,
	fillCount: e.fill_count,
	notional: e.notional,
	builderFee: e.builder_fee
}));
var ur = X$2.extend({
	data: array(Ze$3),
	trader_count: A$4,
	active_approval_count: A$4
}).transform((e) => ({
	assets: e.data,
	traderCount: e.trader_count,
	activeApprovalCount: e.active_approval_count,
	snapshot: {
		start: e.start_timestamp,
		end: e.end_timestamp,
		asOfSequence: e.as_of_sequence
	}
}));
var D$4 = number().int().positive().max(Number.MAX_SAFE_INTEGER).transform((e) => e);
var O$4 = string().regex(/^\d+(?:\.\d+)?$/).pipe(y$4);
var Je$4 = object({
	chid: D$4,
	iid: s,
	buy: boolean(),
	qty: O$4,
	fill: O$4,
	lim: O$4,
	max_dist: O$4,
	max_dist_bps: number().int().min(0).max(1e3),
	po: boolean(),
	ro: boolean(),
	reference_price: O$4,
	reprices: number().int().nonnegative(),
	post_only_rejections: number().int().nonnegative(),
	cts: kt$4,
	coid: z$4.optional(),
	oid: S$2.optional()
}).transform((e) => ({
	chaseId: e.chid,
	instrumentId: e.iid,
	side: e.buy ? "BUY" : "SELL",
	quantity: e.qty,
	filledQuantity: e.fill,
	limitPrice: e.lim,
	maxDistance: e.max_dist,
	maxDistanceBps: e.max_dist_bps,
	postOnly: e.po,
	reduceOnly: e.ro,
	referencePrice: e.reference_price,
	reprices: e.reprices,
	postOnlyRejections: e.post_only_rejections,
	createdAt: e.cts,
	...e.coid === void 0 ? {} : { clientOrderId: e.coid },
	...e.oid === void 0 ? {} : { orderId: e.oid }
}));
var Ke$3 = object({
	status: literal("ok"),
	chid: D$4,
	ts: kt$4
}).transform((e) => ({
	chaseId: e.chid,
	timestamp: e.ts
}));
var Pr = array(Je$4);
var xr$1 = union([Ke$3, object({
	status: literal("err"),
	error: string().min(1)
})]);
var vr = g$4(object({
	hash: ce$6,
	asset: h$3,
	amount: xe$4,
	status: G$2,
	from: _t$4,
	to: _t$4,
	confirmations: number().int().nonnegative(),
	required_confirmations: number().int().nonnegative(),
	created_timestamp: kt$4,
	confirmed_timestamp: kt$4.optional()
}).transform((e) => ({
	hash: e.hash,
	asset: e.asset,
	amount: e.amount,
	status: e.status,
	from: e.from,
	to: e.to,
	confirmations: e.confirmations,
	requiredConfirmations: e.required_confirmations,
	createdTimestamp: e.created_timestamp,
	confirmedTimestamp: e.confirmed_timestamp
})));
var qr = object({
	hash: k$3,
	asset: h$3,
	amount: xe$4,
	status: G$2
}).transform((e) => ({
	hash: e.hash,
	asset: e.asset,
	amount: e.amount,
	status: e.status
}));
var kr$1 = g$4(object({
	withdraw_id: M$2,
	asset: h$3,
	amount: xe$4,
	fee: y$4,
	status: Y$3,
	to: _t$4,
	hash: k$3,
	confirmations: number().int().nonnegative(),
	required_confirmations: number().int().nonnegative(),
	created_timestamp: kt$4,
	confirmed_timestamp: kt$4.optional()
}).transform((e) => ({
	withdrawalId: e.withdraw_id,
	asset: e.asset,
	amount: e.amount,
	fee: e.fee,
	status: e.status,
	to: e.to,
	hash: e.hash,
	confirmations: e.confirmations,
	requiredConfirmations: e.required_confirmations,
	createdTimestamp: e.created_timestamp,
	confirmedTimestamp: e.confirmed_timestamp
})));
var Tr$2 = object({
	status: _enum(["ok", "err"]),
	withdraw_id: M$2.optional(),
	error: string().optional()
}).transform((e) => ({
	status: e.status,
	withdrawalId: e.withdraw_id,
	error: e.error
}));
var zr = object({
	withdraw_id: M$2,
	asset: h$3,
	amount: xe$4,
	fee: y$4,
	status: Y$3,
	to: _t$4,
	hash: k$3
}).transform((e) => ({
	withdrawalId: e.withdraw_id,
	asset: e.asset,
	amount: e.amount,
	fee: e.fee,
	status: e.status,
	to: e.to,
	hash: e.hash
}));
var Fr$1 = g$4(object({
	transfer_id: $$2,
	type: ye$3,
	asset: h$3,
	amount: y$4,
	direction: fe$4,
	counterparty: _t$4,
	label: string().optional(),
	created_timestamp: kt$4
}).transform((e) => ({
	transferId: e.transfer_id,
	type: e.type,
	asset: e.asset,
	amount: e.amount,
	direction: e.direction,
	counterparty: e.counterparty,
	label: e.label,
	createdTimestamp: e.created_timestamp
})));
var Rr$1 = strictObject({
	status: literal("ok"),
	transfer_id: $$2
}).transform((e) => ({
	status: e.status,
	transferId: e.transfer_id
}));
object({
	lowerBound: y$4,
	maxLeverage: number().int().positive()
});
var nt$3 = object({
	lower_bound: y$4,
	max_leverage: number().int().positive()
}).transform((e) => ({
	lowerBound: e.lower_bound,
	maxLeverage: e.max_leverage
}));
var it$2 = object({
	sequence: number().int().nonnegative(),
	timestamp: kt$4,
	price: y$4,
	insurance_debit: y$4
}).transform((e) => ({
	sequence: e.sequence,
	timestamp: e.timestamp,
	price: e.price,
	insuranceDebit: e.insurance_debit
}));
var at$3 = object({
	start_time: kt$4,
	end_time: kt$4.nullable(),
	tiers: array(object({
		taker_fee_rate: y$4,
		maker_fee_rate: y$4
	}).transform((e) => ({
		takerFeeRate: e.taker_fee_rate,
		makerFeeRate: e.maker_fee_rate
	})))
}).transform((e) => ({
	startTime: e.start_time,
	endTime: e.end_time,
	tiers: e.tiers
}));
var ot$3 = object({
	multiplier: y$4,
	start_time: kt$4,
	end_time: kt$4.nullable()
}).transform((e) => ({
	multiplier: e.multiplier,
	startTime: e.start_time,
	endTime: e.end_time
}));
var Or$1 = array(object({
	instrument_id: s,
	instrument_type: Q$1,
	category: w$2,
	symbol: string().min(1),
	display_symbol: string().optional(),
	close_only: boolean().default(false),
	settlement: it$2.optional(),
	fee_override: at$3.nullish(),
	funding_multiplier: ot$3.nullish(),
	base_asset: h$3,
	quote_asset: h$3,
	funding_interval: ne$1,
	quantity_decimals: number().int().nonnegative(),
	price_decimals: number().int().nonnegative(),
	price_bounds: y$4,
	liquidation_fee: y$4,
	max_order_count: number().int().positive(),
	min_notional: y$4,
	max_market_notional: y$4,
	max_limit_notional: y$4,
	max_leverage: number().int().positive(),
	isolated_only: boolean(),
	risk_tiers: array(nt$3),
	ui_live_time: number().int().min(0).max(0xe677d21fd818).pipe(kt$4).nullable(),
	logo: object({
		light: string(),
		dark: string()
	}).optional()
}).transform((e) => ({
	id: e.instrument_id,
	category: e.category,
	symbol: e.symbol,
	displaySymbol: e.display_symbol,
	closeOnly: e.close_only,
	settlement: e.settlement,
	feeOverride: e.fee_override,
	fundingMultiplier: e.funding_multiplier,
	baseAsset: e.base_asset,
	quoteAsset: e.quote_asset,
	fundingInterval: e.funding_interval,
	quantityDecimals: e.quantity_decimals,
	priceDecimals: e.price_decimals,
	priceBounds: e.price_bounds,
	liquidationFee: e.liquidation_fee,
	maxOrderCount: e.max_order_count,
	minNotional: e.min_notional,
	maxMarketNotional: e.max_market_notional,
	maxLimitNotional: e.max_limit_notional,
	maxLeverage: e.max_leverage,
	isolatedOnly: e.isolated_only,
	riskTiers: e.risk_tiers,
	uiLiveTime: e.ui_live_time,
	logo: e.logo
})));
var Dr$1 = array(object({
	instrument_id: s,
	symbol: string().min(1),
	index_price: y$4,
	mark_price: y$4,
	last_price: y$4,
	mid_price: y$4,
	open_interest: y$4,
	funding_rate: y$4,
	next_funding: kt$4,
	timestamp: kt$4.optional()
}).transform((e) => ({
	instrumentId: e.instrument_id,
	symbol: e.symbol,
	indexPrice: e.index_price,
	markPrice: e.mark_price,
	lastPrice: e.last_price,
	midPrice: e.mid_price,
	openInterest: e.open_interest,
	fundingRate: e.funding_rate,
	nextFunding: e.next_funding,
	timestamp: e.timestamp
})));
var Lr$1 = object({
	iid: s,
	idx: y$4,
	mark: y$4,
	last: y$4,
	mid: y$4,
	oi: y$4,
	fr: y$4,
	nxf: kt$4
}).transform((e) => ({
	instrumentId: e.iid,
	indexPrice: e.idx,
	markPrice: e.mark,
	lastPrice: e.last,
	midPrice: e.mid,
	openInterest: e.oi,
	fundingRate: e.fr,
	nextFunding: e.nxf
}));
var Z$1 = tuple([
	kt$4,
	y$4,
	y$4,
	y$4,
	y$4,
	y$4,
	number().int().nonnegative()
]).transform(([e, f, m, q, d, l, b]) => ({
	timestamp: e,
	open: f,
	high: m,
	low: q,
	close: d,
	volume: l,
	trades: b
}));
var Nr$1 = array(object({
	instrument_id: s,
	symbol: string().min(1).optional(),
	volume: y$4,
	open_price: y$4,
	klines: array(Z$1)
}).transform((e) => ({
	instrumentId: e.instrument_id,
	symbol: e.symbol,
	volume: e.volume,
	openPrice: e.open_price,
	klines: e.klines
})));
var Mr = object({
	iid: s,
	vol: y$4,
	open: y$4,
	klines: array(Z$1)
}).transform((e) => ({
	instrumentId: e.iid,
	volume: e.vol,
	openPrice: e.open,
	klines: e.klines
}));
var U$2 = tuple([y$4, y$4]).transform(([e, f]) => ({
	price: e,
	quantity: f
}));
var Ur$1 = object({
	instrument_id: s,
	bids: array(U$2),
	asks: array(U$2),
	timestamp: kt$4,
	sequence: number().int().nonnegative()
}).transform((e) => ({
	instrumentId: e.instrument_id,
	bids: e.bids,
	asks: e.asks,
	timestamp: e.timestamp,
	sequence: e.sequence
}));
var Wr = object({
	b: array(U$2),
	a: array(U$2)
}).transform((e) => ({
	bids: e.b,
	asks: e.a
}));
object({
	instrumentId: s,
	bidPrice: y$4,
	bidQuantity: y$4,
	askPrice: y$4,
	askQuantity: y$4,
	timestamp: kt$4.optional()
});
var $r = object({
	iid: s,
	bp: y$4,
	bq: y$4,
	ap: y$4,
	aq: y$4
}).transform((e) => ({
	instrumentId: e.iid,
	bidPrice: e.bp,
	bidQuantity: e.bq,
	askPrice: e.ap,
	askQuantity: e.aq
}));
var ct$3 = object({
	trade_id: R$2,
	instrument_id: s,
	side: I$3,
	settlement: boolean().default(false),
	price: y$4,
	quantity: y$4,
	timestamp: kt$4,
	hash: k$3
}).transform((e) => ({
	tradeId: e.trade_id,
	instrumentId: e.instrument_id,
	side: e.side,
	settlement: e.settlement,
	price: e.price,
	quantity: e.quantity,
	timestamp: e.timestamp,
	hash: e.hash
}));
var Qr$1 = object({
	tid: R$2,
	iid: s,
	side: I$3,
	settlement: boolean().default(false),
	p: y$4,
	qty: y$4,
	ts: kt$4,
	hash: k$3
}).transform((e) => ({
	tradeId: e.tid,
	instrumentId: e.iid,
	side: e.side,
	settlement: e.settlement,
	price: e.p,
	quantity: e.qty,
	timestamp: e.ts,
	hash: e.hash
}));
var wr = g$4(ct$3);
var Vr$1 = g$4(object({
	funding_rate: y$4,
	timestamp: kt$4
}).transform((e) => ({
	fundingRate: e.funding_rate,
	timestamp: e.timestamp
})));
var Gr = object({ fee_schedule: array(object({
	instrument_type: Q$1,
	category: w$2,
	taker_fee_rate: y$4,
	maker_fee_rate: y$4,
	tiers: array(object({
		min_volume_30d: y$4,
		taker_fee_rate: y$4,
		maker_fee_rate: y$4
	}).transform((e) => ({
		minVolume30d: e.min_volume_30d,
		takerFeeRate: e.taker_fee_rate,
		makerFeeRate: e.maker_fee_rate
	})))
}).transform((e) => ({
	category: e.category,
	takerFeeRate: e.taker_fee_rate,
	makerFeeRate: e.maker_fee_rate,
	tiers: e.tiers
}))) }).transform((e) => ({ feeSchedule: e.fee_schedule }));
var Yr$1 = g$4(Z$1);
var ge$4 = ((_) => (_.PositionOpened = "position_opened", _.PositionIncreased = "position_increased", _.PositionReduced = "position_reduced", _.PositionClosed = "position_closed", _.LimitOrderCanceled = "limit_order_canceled", _.LiquidationWarning = "liquidation_warning", _.PositionLiquidated = "position_liquidated", _.PositionDeleveraged = "position_deleveraged", _))(ge$4 || {});
var ht$3 = _enum(ge$4);
var Se$4 = ((d) => (d.Market = "market", d.Limit = "limit", d.TakeProfit = "take_profit", d.StopLoss = "stop_loss", d))(Se$4 || {});
var be$2 = _enum(Se$4);
var Ie$3 = ((m) => (m.Cross = "cross", m.Isolated = "isolated", m))(Ie$3 || {});
var ve$3 = _enum(Ie$3);
var vt$3 = discriminatedUnion("type", [
	object({
		id: F$3,
		type: _enum([
			"position_opened",
			"position_increased",
			"position_reduced"
		]),
		instrument_id: s,
		side: I$3,
		size: y$4,
		avg_price: y$4,
		leverage: number().int().positive(),
		order_type: be$2.optional()
	}).transform((e) => ({
		id: e.id,
		type: e.type,
		instrumentId: e.instrument_id,
		side: e.side,
		size: e.size,
		avgPrice: e.avg_price,
		leverage: e.leverage,
		orderType: e.order_type
	})),
	object({
		id: F$3,
		type: literal("position_closed"),
		instrument_id: s,
		side: I$3,
		size: y$4,
		avg_price: y$4,
		pnl: y$4,
		order_type: be$2.optional()
	}).transform((e) => ({
		id: e.id,
		type: e.type,
		instrumentId: e.instrument_id,
		side: e.side,
		size: e.size,
		avgPrice: e.avg_price,
		pnl: e.pnl,
		orderType: e.order_type
	})),
	object({
		id: F$3,
		type: literal("limit_order_canceled"),
		instrument_id: s,
		side: I$3,
		size: y$4,
		price: y$4
	}).transform((e) => ({
		id: e.id,
		type: e.type,
		instrumentId: e.instrument_id,
		side: e.side,
		size: e.size,
		price: e.price
	})),
	discriminatedUnion("margin_type", [object({
		id: F$3,
		type: literal("liquidation_warning"),
		margin_type: literal("isolated"),
		instrument_id: s,
		mark_price: y$4,
		liq_price: y$4
	}).transform((e) => ({
		id: e.id,
		type: e.type,
		marginType: e.margin_type,
		instrumentId: e.instrument_id,
		markPrice: e.mark_price,
		liquidationPrice: e.liq_price
	})), object({
		id: F$3,
		type: literal("liquidation_warning"),
		margin_type: literal("cross"),
		instrument_id: _null(),
		mark_price: y$4,
		affected_instruments: array(s)
	}).transform((e) => ({
		id: e.id,
		type: e.type,
		marginType: e.margin_type,
		markPrice: e.mark_price,
		affectedInstruments: e.affected_instruments
	}))]),
	object({
		id: F$3,
		type: literal("position_liquidated"),
		instrument_id: s,
		side: I$3,
		size_closed: y$4,
		pnl: y$4.nullable(),
		margin_type: ve$3,
		via_backstop: boolean()
	}).transform((e) => ({
		id: e.id,
		type: e.type,
		instrumentId: e.instrument_id,
		side: e.side,
		sizeClosed: e.size_closed,
		pnl: e.pnl,
		marginType: e.margin_type,
		viaBackstop: e.via_backstop
	})),
	object({
		id: F$3,
		type: literal("position_deleveraged"),
		instrument_id: s,
		side: I$3,
		size_closed: y$4,
		price: y$4,
		pnl: y$4,
		margin_type: ve$3
	}).transform((e) => ({
		id: e.id,
		type: e.type,
		instrumentId: e.instrument_id,
		side: e.side,
		sizeClosed: e.size_closed,
		price: e.price,
		pnl: e.pnl,
		marginType: e.margin_type
	}))
]);
var qt$3 = object({
	notification: vt$3,
	read_at: kt$4.nullable(),
	ts: kt$4
}).transform((e) => ({
	notification: e.notification,
	readAt: e.read_at,
	timestamp: e.ts
}));
var kt$3 = object({ notification: object({ type: ht$3 }) });
var en$1 = object({
	items: array(unknown()).transform((e, f) => {
		let m = [];
		return e.forEach((q, d) => {
			if (!kt$3.safeParse(q).success) return;
			let l = qt$3.safeParse(q);
			if (l.success) {
				m.push(l.data);
				return;
			}
			for (let b of l.error.issues) f.addIssue({
				...b,
				path: [d, ...b.path]
			});
		}), m;
	}),
	unread: number().int().nonnegative(),
	durable_source_seq: number().int().nonnegative(),
	has_more: boolean(),
	next_cursor: string().nullable()
});
var tn$1 = object({ unread: number().int().nonnegative() });
var rn$1 = object({
	status: _enum(["ok", "err"]),
	error: string().optional()
});
var B$3 = string().regex(/^-?\d+(?:\.\d+)?$/).pipe(y$4);
function qe$3(e, f) {
	let [m = "0", q = ""] = e.split("."), [d = "0", l = ""] = f.split("."), b = Math.max(q.length, l.length), L = BigInt(`${m}${q.padEnd(b, "0")}`) + BigInt(`${d}${l.padEnd(b, "0")}`), W = (L < 0n ? -L : L).toString().padStart(b + 1, "0"), K = b === 0 ? "" : W.slice(-b).replace(/0+$/, ""), Ae = b === 0 ? W : W.slice(0, -b);
	return u$2(`${L < 0n ? "-" : ""}${Ae}${K ? `.${K}` : ""}`);
}
var ke$3 = ((p) => (p.Accepted = "accepted", p.Open = "open", p.Partial = "partial", p.Filled = "filled", p.Cancelled = "cancelled", p.AutoCancelled = "auto_cancelled", p.PostOnlyRejected = "post_only_rejected", p.FokUnfilled = "fok_unfilled", p.IocNoFill = "ioc_no_fill", p.IocExpired = "ioc_expired", p.StpCancelled = "stp_cancelled", p.ZeroQuantity = "zero_quantity", p.DuplicateOrder = "duplicate_order", p.OrderNotFound = "order_not_found", p.OrderAlreadyTerminal = "order_already_terminal", p.ReduceOnlyInvalid = "reduce_only_invalid", p.ReduceOnlyExpired = "reduce_only_expired", p.OrderExpired = "order_expired", p.SweepCapExceeded = "sweep_cap_exceeded", p.RestingOrderLimitExceeded = "resting_order_limit_exceeded", p.BelowMinNotional = "below_min_notional", p.InstrumentDisabled = "instrument_disabled", p.InstrumentCloseOnly = "instrument_close_only", p.InstrumentSettled = "instrument_settled", p.InsufficientMarginAtFill = "insufficient_margin_at_fill", p.MarkPriceUnavailable = "mark_price_unavailable", p.Untriggered = "untriggered", p.Armed = "armed", p.Triggered = "triggered", p.ParentCancelled = "parent_cancelled", p.PositionClosed = "position_closed", p.PositionFlipped = "position_flipped", p.ReduceOnlyInvalidAtTrigger = "reduce_only_invalid_at_trigger", p.Expired = "expired", p))(ke$3 || {});
var Te$2 = object({
	kind: _e$4,
	scope: he$3,
	trp: y$4,
	parent_oid: S$2.optional(),
	armed_qty: y$4.optional(),
	slip_bps: number().int().nonnegative().optional(),
	trail_bps: number().int().nonnegative().optional(),
	act: y$4.optional(),
	trail_anchor: y$4.optional(),
	trail_active: boolean().optional()
}).transform((e) => ({
	kind: e.kind,
	scope: e.scope,
	triggerPrice: e.trp,
	parentOrderId: e.parent_oid,
	armedQuantity: e.armed_qty,
	slippageBps: e.slip_bps,
	trailingBps: e.trail_bps,
	activationPrice: e.act,
	trailingAnchor: e.trail_anchor,
	trailingActive: e.trail_active
}));
var ze$3 = _enum(ke$3);
var zt$3 = _enum(["ok", "err"]);
var Ft$1 = ((l) => (l.OrderUnknown = "order_unknown", l.OrderNotInOrderbook = "order_not_in_orderbook", l.OrderInFlight = "order_in_flight", l.OrderNotPendingEngine = "order_not_pending_engine", l.OrderNotFound = "order_not_found", l))(Ft$1 || {});
var Rt$3 = string().min(1).transform((e) => e);
var jt$2 = string().min(1).optional().transform(J$2);
var cn = discriminatedUnion("status", [object({ status: literal("ok") }), object({
	status: literal("err"),
	error: jt$2
})]);
var dn = object({
	status: zt$3,
	oid: S$2.optional(),
	coid: z$4.optional(),
	error: string().optional(),
	builder: C$3.optional()
}).transform((e, f) => e.status === "err" ? {
	status: "err",
	error: J$2(e.error),
	clientOrderId: e.coid
} : e.oid === void 0 ? (f.addIssue({
	code: "custom",
	message: "Expected Perps place order acknowledgement order id."
}), NEVER) : {
	status: "ok",
	orderId: e.oid,
	clientOrderId: e.coid,
	...e.builder === void 0 ? {} : { builder: e.builder }
});
var ln$1 = discriminatedUnion("status", [object({
	status: literal("ok"),
	oid: S$2.optional(),
	coid: z$4.optional()
}), object({
	status: literal("err"),
	error: Rt$3,
	oid: S$2.optional(),
	coid: z$4.optional()
})]).transform((e) => e.status === "err" ? {
	status: "err",
	error: e.error,
	orderId: e.oid,
	clientOrderId: e.coid
} : {
	status: "ok",
	orderId: e.oid,
	clientOrderId: e.coid
});
var un$1 = object({ status: literal("ok") });
var Et$3 = object({
	status: literal("ok"),
	instrument_id: s,
	leverage: number().int().positive(),
	cross: boolean()
}).transform((e) => ({
	status: e.status,
	instrumentId: e.instrument_id,
	leverage: e.leverage,
	crossMargin: e.cross
}));
var _n$1 = union([Et$3, object({
	status: literal("err"),
	instrument_id: s,
	error: string().optional()
}).transform((e) => ({
	status: e.status,
	instrumentId: e.instrument_id,
	error: J$2(e.error)
}))]);
function J$2(e) {
	return e ?? "Perps command was rejected.";
}
var Fe$2 = object({
	order_id: S$2,
	instrument_id: s,
	buy: boolean(),
	price: y$4,
	quantity: y$4,
	tif: V$1,
	post_only: boolean(),
	ro: boolean(),
	status: ze$3,
	resting_quantity: y$4,
	filled_quantity: y$4,
	created_timestamp: kt$4,
	updated_timestamp: kt$4,
	client_order_id: string().optional(),
	chid: D$4.optional(),
	tpsl: Te$2.nullish(),
	builder: C$3.optional()
}).transform((e) => ({
	id: e.order_id,
	instrumentId: e.instrument_id,
	side: e.buy ? "BUY" : "SELL",
	price: e.price,
	quantity: e.quantity,
	timeInForce: e.tif,
	postOnly: e.post_only,
	reduceOnly: e.ro,
	status: e.status,
	restingQuantity: e.resting_quantity,
	filledQuantity: e.filled_quantity,
	createdTimestamp: e.created_timestamp,
	updatedTimestamp: e.updated_timestamp,
	clientOrderId: e.client_order_id,
	...e.chid === void 0 ? {} : { chaseId: e.chid },
	tpSl: e.tpsl ?? void 0,
	...e.builder === void 0 ? {} : { builder: e.builder }
}));
var hn = array(Fe$2);
var yn$1 = array(Fe$2);
var fn = object({
	oid: S$2,
	iid: s,
	buy: boolean(),
	p: y$4,
	qty: y$4,
	tif: V$1,
	po: boolean(),
	ro: boolean(),
	status: ze$3,
	rest: y$4,
	fill: y$4,
	cts: kt$4,
	uts: kt$4,
	coid: string().optional(),
	chid: D$4.optional(),
	tpsl: Te$2.nullish(),
	builder: C$3.optional()
}).transform((e) => ({
	id: e.oid,
	instrumentId: e.iid,
	side: e.buy ? "BUY" : "SELL",
	price: e.p,
	quantity: e.qty,
	timeInForce: e.tif,
	postOnly: e.po,
	reduceOnly: e.ro,
	status: e.status,
	restingQuantity: e.rest,
	filledQuantity: e.fill,
	createdTimestamp: e.cts,
	updatedTimestamp: e.uts,
	clientOrderId: e.coid,
	...e.chid === void 0 ? {} : { chaseId: e.chid },
	tpSl: e.tpsl ?? void 0,
	...e.builder === void 0 ? {} : { builder: e.builder }
}));
var Re$1 = ((m) => (m.Market = "market", m.Backstop = "backstop", m))(Re$1 || {});
var je$2 = object({
	liquidated_user: string().optional(),
	mark: string().regex(/^-?\d+(?:\.\d+)?$/).pipe(y$4),
	method: _enum(Re$1)
}).transform((e) => ({
	...e.liquidated_user === void 0 ? {} : { liquidatedUser: e.liquidated_user },
	mark: e.mark,
	method: e.method
}));
var Pn = g$4(object({
	trade_id: R$2,
	order_id: S$2,
	instrument_id: s,
	side: I$3,
	settlement: boolean().default(false),
	price: y$4,
	quantity: y$4,
	taker: boolean(),
	fee: B$3,
	builder_fee: B$3.optional(),
	total_fee: B$3.optional(),
	builder: C$3.optional(),
	fee_asset: h$3,
	previous_size: y$4,
	previous_entry_price: y$4,
	pnl: y$4,
	liquidation: boolean(),
	adl: boolean(),
	liquidation_details: je$2.optional(),
	timestamp: kt$4,
	hash: k$3
}).transform((e) => ({
	tradeId: e.trade_id,
	orderId: e.order_id,
	instrumentId: e.instrument_id,
	side: e.side,
	settlement: e.settlement,
	price: e.price,
	quantity: e.quantity,
	taker: e.taker,
	fee: e.fee,
	builderFee: e.builder_fee ?? u$2("0"),
	totalFee: e.total_fee ?? qe$3(e.fee, e.builder_fee ?? u$2("0")),
	...e.builder === void 0 ? {} : { builder: e.builder },
	feeAsset: e.fee_asset,
	previousSize: e.previous_size,
	previousEntryPrice: e.previous_entry_price,
	pnl: e.pnl,
	liquidation: e.liquidation,
	adl: e.adl,
	liquidationDetails: e.liquidation_details,
	timestamp: e.timestamp,
	hash: e.hash
})));
var xn$1 = object({
	tid: R$2,
	oid: S$2,
	iid: s,
	side: I$3,
	settlement: boolean().default(false),
	p: y$4,
	qty: y$4,
	taker: boolean(),
	fee: B$3,
	builder_fee: B$3.optional(),
	total_fee: B$3.optional(),
	builder: C$3.optional(),
	fea: h$3,
	psz: y$4,
	pep: y$4,
	pnl: y$4,
	liq: boolean(),
	adl: boolean(),
	liquidation_details: je$2.optional(),
	ts: kt$4,
	coid: string().optional()
}).transform((e) => ({
	tradeId: e.tid,
	orderId: e.oid,
	instrumentId: e.iid,
	side: e.side,
	settlement: e.settlement,
	price: e.p,
	quantity: e.qty,
	taker: e.taker,
	fee: e.fee,
	builderFee: e.builder_fee ?? u$2("0"),
	totalFee: e.total_fee ?? qe$3(e.fee, e.builder_fee ?? u$2("0")),
	...e.builder === void 0 ? {} : { builder: e.builder },
	feeAsset: e.fea,
	previousSize: e.psz,
	previousEntryPrice: e.pep,
	pnl: e.pnl,
	liquidation: e.liq,
	adl: e.adl,
	liquidationDetails: e.liquidation_details,
	timestamp: e.ts,
	clientOrderId: e.coid
}));
//#endregion
//#region node_modules/@polymarket/bindings/dist/subscriptions/index.js
var _ = preprocess((e) => typeof e == "string" ? e.toUpperCase() : e, Zt$4);
var de$1 = ((m) => (m.Live = "LIVE", m.Matched = "MATCHED", m.Delayed = "DELAYED", m.Unmatched = "UNMATCHED", m.Canceled = "CANCELED", m.Invalid = "INVALID", m))(de$1 || {});
var je$1 = union([_enum(de$1), custom((e) => typeof e == "string" && e.startsWith("CANCELED_"))]);
var ce$3 = object({
	price: y$4,
	size: y$4
});
var z$3 = string().regex(/^\d+$/).transform((e) => i((/* @__PURE__ */ new Date(Number(e) * 1e3)).toISOString()));
var Ne$2 = string().regex(/^\d+$/).transform((e) => e === "0" ? void 0 : i((/* @__PURE__ */ new Date(Number(e) * 1e3)).toISOString()));
var le$1 = object({
	event_type: literal("book"),
	market: Mt$3,
	asset_id: ee$2,
	bids: array(ce$3),
	asks: array(ce$3),
	hash: string().nullish(),
	timestamp: qt$4.nullish(),
	min_order_size: Se$6,
	tick_size: Se$6,
	neg_risk: boolean().nullish(),
	last_trade_price: Se$6
}).transform(({ event_type: e, asset_id: n, min_order_size: o, tick_size: r, neg_risk: i, last_trade_price: c, ...m }) => ({
	topic: "market",
	type: e,
	payload: {
		...m,
		conditionId: m.market,
		market: m.market,
		assetId: n,
		tokenId: n,
		minOrderSize: o,
		tickSize: r,
		negRisk: i,
		lastTradePrice: c
	}
}));
var Le$4 = object({
	asset_id: ee$2,
	price: y$4,
	size: y$4,
	side: _,
	hash: string().nullish(),
	best_bid: Se$6,
	best_ask: Se$6
}).transform(({ asset_id: e, best_bid: n, best_ask: o, ...r }) => ({
	...r,
	assetId: e,
	tokenId: e,
	bestBid: n,
	bestAsk: o
}));
var me$3 = object({
	event_type: literal("price_change"),
	market: Mt$3,
	price_changes: array(Le$4),
	timestamp: qt$4.nullish()
}).transform(({ event_type: e, price_changes: n, ...o }) => ({
	topic: "market",
	type: e,
	payload: {
		...o,
		conditionId: o.market,
		market: o.market,
		priceChanges: n
	}
}));
var ue$3 = object({
	event_type: literal("last_trade_price"),
	market: Mt$3,
	asset_id: ee$2,
	price: y$4,
	size: Se$6,
	fee_rate_bps: Se$6,
	side: _,
	timestamp: qt$4.nullish(),
	transaction_hash: string().nullish()
}).transform(({ event_type: e, asset_id: n, fee_rate_bps: o, transaction_hash: r, ...i }) => ({
	topic: "market",
	type: e,
	payload: {
		...i,
		conditionId: i.market,
		market: i.market,
		assetId: n,
		tokenId: n,
		feeRateBps: o,
		transactionHash: r
	}
}));
var ye$2 = object({
	event_type: literal("tick_size_change"),
	market: Mt$3,
	asset_id: ee$2,
	old_tick_size: Se$6,
	new_tick_size: y$4,
	timestamp: qt$4.nullish()
}).transform(({ event_type: e, asset_id: n, old_tick_size: o, new_tick_size: r, ...i }) => ({
	topic: "market",
	type: e,
	payload: {
		...i,
		conditionId: i.market,
		market: i.market,
		assetId: n,
		tokenId: n,
		oldTickSize: o,
		newTickSize: r
	}
}));
var he$2 = object({
	event_type: literal("best_bid_ask"),
	market: Mt$3,
	asset_id: ee$2,
	best_bid: Se$6,
	best_ask: Se$6,
	spread: Se$6,
	timestamp: qt$4.nullish()
}).transform(({ event_type: e, asset_id: n, best_bid: o, best_ask: r, ...i }) => ({
	topic: "market",
	type: e,
	payload: {
		...i,
		conditionId: i.market,
		market: i.market,
		assetId: n,
		tokenId: n,
		bestBid: o,
		bestAsk: r
	}
}));
var Se$3 = object({
	id: string(),
	ticker: string().nullish(),
	slug: string().nullish(),
	title: string().nullish(),
	description: string().nullish()
});
var fe$3 = object({
	event_type: literal("new_market"),
	id: string(),
	question: string().nullish(),
	market: string(),
	slug: string().nullish(),
	description: string().nullish(),
	assets_ids: array(ee$2).nullish(),
	outcomes: array(string()).nullish(),
	event_message: Se$3.nullish(),
	timestamp: qt$4.nullish(),
	tags: array(string()).nullish(),
	condition_id: Mt$3.nullish(),
	active: boolean().nullish(),
	clob_token_ids: array(string()).nullish(),
	sports_market_type: string().nullish(),
	line: Se$6,
	game_start_time: preprocess(tt$4, Bt$2.nullish()),
	order_price_min_tick_size: Se$6,
	group_item_title: string().nullish(),
	taker_base_fee: Se$6,
	fees_enabled: boolean().nullish(),
	fee_schedule: unknown().nullish()
}).transform(({ event_type: e, assets_ids: n, event_message: o, condition_id: r, clob_token_ids: i, sports_market_type: c, game_start_time: m, order_price_min_tick_size: C, group_item_title: I, taker_base_fee: x, fees_enabled: y, fee_schedule: T, ...q }) => ({
	topic: "market",
	type: e,
	payload: {
		...q,
		assetIds: n,
		tokenIds: n,
		eventMessage: o,
		conditionId: r,
		clobTokenIds: i,
		sportsMarketType: c,
		gameStartTime: m,
		orderPriceMinTickSize: C,
		groupItemTitle: I,
		takerBaseFee: x,
		feesEnabled: y,
		feeSchedule: T
	}
}));
var Ee$3 = object({
	event_type: literal("market_resolved"),
	id: string(),
	market: Mt$3,
	assets_ids: array(ee$2).nullish(),
	winning_asset_id: ee$2.nullish(),
	winning_outcome: string().nullish(),
	event_message: Se$3.nullish(),
	timestamp: qt$4.nullish(),
	tags: array(string()).nullish()
}).transform(({ event_type: e, assets_ids: n, winning_asset_id: o, winning_outcome: r, event_message: i, ...c }) => ({
	topic: "market",
	type: e,
	payload: {
		...c,
		conditionId: c.market,
		market: c.market,
		assetIds: n,
		tokenIds: n,
		winningAssetId: o,
		winningTokenId: o,
		winningOutcome: r,
		eventMessage: i
	}
}));
var Pe$2 = ((r) => (r.Placement = "PLACEMENT", r.Update = "UPDATE", r.Cancellation = "CANCELLATION", r))(Pe$2 || {});
var Fe$1 = _enum(Pe$2);
var Ze$2 = object({
	event_type: literal("order"),
	id: string(),
	owner: string(),
	market: Mt$3,
	asset_id: ee$2,
	side: _,
	order_owner: string().nullish(),
	original_size: y$4,
	size_matched: y$4,
	price: y$4,
	associate_trades: array(string()).nullish(),
	outcome: string().nullish(),
	type: Fe$1,
	created_at: z$3.nullish(),
	expiration: Ne$2.nullish(),
	order_type: jt$3.nullish(),
	status: je$1.nullish(),
	maker_address: string().nullish(),
	timestamp: qt$4
}).transform(({ event_type: e, type: n, asset_id: o, order_owner: r, original_size: i, size_matched: c, associate_trades: m, created_at: C, expiration: I, order_type: x, maker_address: y, ...T }) => ({
	topic: "user",
	type: e,
	payload: {
		...T,
		conditionId: T.market,
		market: T.market,
		orderEventType: n,
		assetId: o,
		tokenId: o,
		orderOwner: r,
		originalSize: i,
		sizeMatched: c,
		associateTrades: m,
		createdAt: C,
		expiresAt: I,
		orderType: x,
		makerAddress: y
	}
}));
var $e$2 = object({
	order_id: string(),
	owner: string(),
	maker_address: string().nullish(),
	matched_amount: y$4,
	price: y$4,
	fee_rate_bps: Se$6,
	asset_id: ee$2,
	outcome: string().nullish(),
	outcome_index: number().int().nullish(),
	side: _
}).transform(({ order_id: e, maker_address: n, matched_amount: o, fee_rate_bps: r, asset_id: i, outcome_index: c, ...m }) => ({
	...m,
	orderId: e,
	makerAddress: n,
	matchedAmount: o,
	feeRateBps: r,
	assetId: i,
	tokenId: i,
	outcomeIndex: c
}));
var We$2 = object({
	event_type: literal("trade"),
	type: literal("TRADE"),
	id: string(),
	taker_order_id: string(),
	market: Mt$3,
	asset_id: ee$2,
	side: _,
	size: y$4,
	fee_rate_bps: Se$6,
	price: y$4,
	status: Jt$3,
	match_time: z$3.nullish(),
	matchtime: z$3.nullish(),
	last_update: z$3.nullish(),
	outcome: string().nullish(),
	owner: string(),
	trade_owner: string().nullish(),
	maker_address: string().nullish(),
	transaction_hash: string().nullish(),
	bucket_index: number().int().nullish(),
	maker_orders: array($e$2).nullish(),
	trader_side: union([literal("TAKER"), literal("MAKER")]).nullish(),
	timestamp: qt$4
}).transform(({ event_type: e, type: n, taker_order_id: o, asset_id: r, fee_rate_bps: i, match_time: c, matchtime: m, last_update: C, trade_owner: I, maker_address: x, transaction_hash: y, bucket_index: T, maker_orders: q, trader_side: Re, ...A }) => ({
	topic: "user",
	type: e,
	payload: {
		...A,
		conditionId: A.market,
		market: A.market,
		takerOrderId: o,
		assetId: r,
		tokenId: r,
		feeRateBps: i,
		matchedAt: c ?? m,
		updatedAt: C,
		tradeOwner: I,
		makerAddress: x,
		transactionHash: y,
		bucketIndex: T,
		makerOrders: q,
		traderSide: Re
	}
}));
discriminatedUnion("event_type", [
	le$1,
	me$3,
	ue$3,
	ye$2
]);
discriminatedUnion("event_type", [
	he$2,
	fe$3,
	Ee$3
]);
var un = discriminatedUnion("event_type", [
	le$1,
	me$3,
	ue$3,
	ye$2,
	he$2,
	fe$3,
	Ee$3
]);
var yn = discriminatedUnion("event_type", [Ze$2, We$2]);
var ve$2 = number().int().nonnegative();
var ke$2 = kt$4.refine((e) => e >= 0).transform((e) => e === 0 ? null : e);
var He$2 = string().regex(/^trades::\d+$/);
var Ye$2 = string().regex(/^bbo::\d+$/);
var Ve$1 = string().regex(/^book::\d+$/);
var Qe$4 = string().regex(/^tickers::(all|\d+)$/);
var Ge$2 = string().regex(/^statistics::(all|\d+)$/);
var Je$3 = string().regex(/^klines::\d+::(1m|5m|15m|1h|4h|1d|1w)$/);
var Ke$2 = string().regex(/^tpsl::\d+$/);
var Xe$3 = _enum([
	"balances",
	"portfolio",
	"orders",
	"fills",
	"funding",
	"deposits",
	"withdrawals",
	"notifications"
]);
var v$1 = object({
	ts: kt$4,
	ets: ke$2,
	sq: ve$2
});
var xn = union([
	v$1.extend({
		ch: He$2,
		data: array(Qr$1)
	}).transform(({ ch: e, ts: n, ets: o, sq: r, data: i }) => ({
		topic: "perps.trades",
		type: "trade",
		channel: e,
		timestamp: n,
		eventTimestamp: o,
		sequence: r,
		payload: i
	})),
	v$1.extend({
		ch: Ye$2,
		data: $r
	}).transform(({ ch: e, ts: n, ets: o, sq: r, data: i }) => ({
		topic: "perps.bbo",
		type: "bbo",
		channel: e,
		timestamp: n,
		eventTimestamp: o,
		sequence: r,
		payload: i
	})),
	v$1.extend({
		ch: Ve$1,
		data: Wr
	}).transform(({ ch: e, ts: n, ets: o, sq: r, data: i }) => ({
		topic: "perps.book",
		type: "book",
		channel: e,
		timestamp: n,
		eventTimestamp: o,
		sequence: r,
		payload: {
			instrumentId: ge$3(e),
			...i
		}
	})),
	v$1.extend({
		ch: Qe$4,
		data: Lr$1
	}).transform(({ ch: e, ts: n, ets: o, sq: r, data: i }) => ({
		topic: "perps.tickers",
		type: "ticker",
		channel: e,
		timestamp: n,
		eventTimestamp: o,
		sequence: r,
		payload: i
	})),
	v$1.extend({
		ch: Ge$2,
		data: Mr
	}).transform(({ ch: e, ts: n, ets: o, sq: r, data: i }) => ({
		topic: "perps.statistics",
		type: "statistic",
		channel: e,
		timestamp: n,
		eventTimestamp: o,
		sequence: r,
		payload: i
	})),
	v$1.extend({
		ch: Je$3,
		data: array(Z$1)
	}).transform(({ ch: e, ts: n, ets: o, sq: r, data: i }) => ({
		topic: "perps.candles",
		type: "candle",
		channel: e,
		timestamp: n,
		eventTimestamp: o,
		sequence: r,
		payload: {
			instrumentId: ge$3(e),
			interval: Et$2(e),
			candles: i
		}
	}))
]);
var ot$2 = v$1.extend({ ch: Xe$3 });
function k$2(e, n, o) {
	return ot$2.extend({
		ch: literal(n),
		data: o
	}).transform((r) => {
		let i = r;
		return {
			type: e,
			channel: i.ch,
			timestamp: i.ts,
			eventTimestamp: i.ets,
			sequence: i.sq,
			payload: i.data
		};
	});
}
var st$2 = k$2("balance", "balances", Le$5);
var pt$2 = k$2("portfolio", "portfolio", We$3);
var ct$2 = k$2("order", "orders", fn);
var dt$2 = k$2("fill", "fills", array(xn$1));
var lt$1 = v$1.extend({
	ch: literal("builderFills"),
	data: array(Xe$4)
}).transform(({ ch: e, ts: n, ets: o, sq: r, data: i }) => ({
	type: "builderFill",
	channel: e,
	timestamp: n,
	eventTimestamp: o,
	sequence: r,
	payload: i
}));
var mt$2 = k$2("funding", "funding", Jt$2);
var ut$2 = k$2("deposit", "deposits", qr);
var yt$1 = k$2("withdrawal", "withdrawals", zr);
var ht$2 = k$2("notification", "notifications", vt$3);
var bn = object({
	ch: literal("notifications"),
	ts: kt$4,
	ets: ke$2,
	sq: ve$2,
	type: literal("resync")
}).transform(({ ch: e, ts: n, ets: o, sq: r }) => ({
	type: "resync",
	reason: "server",
	channel: e,
	timestamp: n,
	eventTimestamp: o,
	sequence: r
}));
var St$2 = object({
	oid: S$2,
	st: _enum([
		"untriggered",
		"armed",
		"activated",
		"cancelled",
		"expired"
	]),
	reason: string().optional()
});
var _n = union([
	st$2,
	pt$2,
	ct$2,
	dt$2,
	lt$1,
	mt$2,
	ut$2,
	yt$1,
	ht$2,
	v$1.extend({
		ch: Ke$2,
		data: St$2.transform((e) => ({
			orderId: e.oid,
			status: e.st,
			reason: e.reason
		}))
	}).transform(({ ch: e, ts: n, ets: o, sq: r, data: i }) => ({
		type: "tpsl",
		channel: e,
		timestamp: n,
		eventTimestamp: o,
		sequence: r,
		payload: i
	}))
]);
function ge$3(e) {
	let [, n] = e.split("::");
	return s.parse(Number(n));
}
function Et$2(e) {
	let [, , n] = e.split("::");
	return n;
}
var Pt$2 = ((y) => (y.BadOp = "bad_op", y.BadChannel = "bad_channel", y.BadFilter = "bad_filter", y.SubscriptionLimit = "sub_limit", y.RateLimited = "rate_limited", y.AuthRequired = "auth_required", y.AuthUnavailable = "auth_unavailable", y.AuthExpired = "auth_expired", y.AuthAttempts = "auth_attempts", y.AuthInvalid = "auth_invalid", y))(Pt$2 || {});
var vt$2 = ((i) => (i.Binance = "binance", i.Pyth = "pyth", i.Chainlink = "chainlink", i.Massive = "massive", i))(vt$2 || {});
var M$1 = string().transform((e) => e);
var Te$1 = ((r) => (r.Open = "open", r.Closed = "closed", r.Unknown = "unknown", r))(Te$1 || {});
var U$1 = object({ market_status: _enum(Te$1).optional() }).transform(({ market_status: e }) => ({ marketStatus: e }));
var Ce$2 = ((i) => (i.Crypto = "price.crypto", i.Twap = "price.crypto.twap", i.Equity = "price.equity", i.EquityTwap = "price.equity.twap", i))(Ce$2 || {});
var kt$2 = ((r) => (r.Binance = "binance", r.Chainlink = "chainlink", r.Pyth = "pyth", r))(kt$2 || {});
var Ie$2 = ((c) => (c.Subscribed = "subscribed", c.Unsubscribed = "unsubscribed", c.Pong = "pong", c.Authed = "authed", c.Error = "error", c))(Ie$2 || {});
var Un = object({
	op: _enum(Ie$2),
	channel: string().optional(),
	rid: string().optional(),
	provider: M$1.optional(),
	code: string().transform((e) => e).optional()
});
var qn = object({
	v: literal(1),
	channel: _enum(Ce$2),
	seq: number().int().nonnegative(),
	ts: kt$4,
	snapshot: boolean().optional(),
	dropped: number().int().nonnegative().optional(),
	payload: unknown()
});
var gt$2 = object({
	timestamp: kt$4,
	value: Ie$5,
	full_accuracy_value: y$4
}).transform(({ timestamp: e, full_accuracy_value: n }) => ({
	timestamp: e,
	value: n
}));
var xe$1 = object({
	symbol: string(),
	source: M$1,
	timestamp: kt$4,
	value: Ie$5,
	full_accuracy_value: y$4,
	received_at: kt$4.optional(),
	is_carried_forward: boolean().optional()
}).transform(({ symbol: e, source: n, timestamp: o, full_accuracy_value: r, received_at: i, is_carried_forward: c }) => ({
	symbol: e,
	source: n,
	timestamp: o,
	value: r,
	receivedAt: i,
	isCarriedForward: c
}));
var B$2 = object({
	symbol: string(),
	source: M$1,
	data: array(gt$2)
});
var be$1 = literal(60);
var _e$3 = object({
	symbol: string(),
	source: M$1,
	timestamp: kt$4,
	value: Ie$5,
	full_accuracy_value: y$4,
	window_seconds: be$1
}).transform(({ symbol: e, source: n, timestamp: o, full_accuracy_value: r, window_seconds: i }) => ({
	symbol: e,
	source: n,
	timestamp: o,
	value: r,
	windowSeconds: i
}));
var we$2 = B$2.extend({ window_seconds: be$1 }).transform(({ symbol: e, source: n, data: o, window_seconds: r }) => ({
	symbol: e,
	source: n,
	data: o,
	windowSeconds: r
}));
var Tt$2 = xe$1.and(U$1);
var Ct$2 = B$2.and(U$1);
var It$2 = _e$3.and(U$1);
var xt$2 = we$2.and(U$1);
var g$3 = object({
	timestamp: kt$4,
	seq: number().optional(),
	dropped: number().optional()
});
var bt$2 = union([g$3.extend({
	topic: literal("prices.crypto"),
	type: literal("update"),
	payload: xe$1
}), g$3.extend({
	topic: literal("prices.crypto"),
	type: literal("subscribe"),
	payload: B$2
})]);
var _t$2 = union([g$3.extend({
	topic: literal("prices.crypto.twap"),
	type: literal("update"),
	payload: _e$3
}), g$3.extend({
	topic: literal("prices.crypto.twap"),
	type: literal("subscribe"),
	payload: we$2
})]);
var wt$2 = union([g$3.extend({
	topic: literal("prices.equity"),
	type: literal("update"),
	payload: Tt$2
}), g$3.extend({
	topic: literal("prices.equity"),
	type: literal("subscribe"),
	payload: Ct$2
})]);
var zt$2 = union([g$3.extend({
	topic: literal("prices.equity.twap"),
	type: literal("update"),
	payload: It$2
}), g$3.extend({
	topic: literal("prices.equity.twap"),
	type: literal("subscribe"),
	payload: xt$2
})]);
function An(e) {
	let n = {
		timestamp: e.ts,
		seq: e.seq,
		dropped: e.dropped,
		type: e.snapshot ? "subscribe" : "update",
		payload: e.payload
	};
	switch (e.channel) {
		case "price.crypto": return bt$2.safeParse({
			...n,
			topic: "prices.crypto"
		}).data;
		case "price.crypto.twap": return _t$2.safeParse({
			...n,
			topic: "prices.crypto.twap"
		}).data;
		case "price.equity": return wt$2.safeParse({
			...n,
			topic: "prices.equity"
		}).data;
		case "price.equity.twap": return zt$2.safeParse({
			...n,
			topic: "prices.equity.twap"
		}).data;
	}
}
var Mt$2 = object({
	id: string(),
	body: string().nullish(),
	parentEntityType: Gt$3.nullish(),
	parentEntityID: number().int().nullish(),
	parentCommentID: string().nullish(),
	userAddress: string().nullish(),
	replyAddress: string().nullish(),
	createdAt: string().nullish(),
	updatedAt: string().nullish(),
	media: array(Xe$5).nullish(),
	profile: ce$5.nullish(),
	reactions: array(Ze$4).nullish(),
	reportCount: number().int().nullish(),
	reactionCount: number().int().nullish(),
	tradeAsset: string().nullish()
});
var Ut$1 = object({
	topic: literal("comments"),
	type: literal("comment_created"),
	timestamp: kt$4,
	payload: pe$4
});
var qt$2 = object({
	topic: literal("comments"),
	type: literal("comment_removed"),
	timestamp: kt$4,
	payload: Mt$2
});
var At$2 = object({
	topic: literal("comments"),
	type: literal("reaction_created"),
	timestamp: kt$4,
	payload: Ze$4
});
var Dt$2 = object({
	topic: literal("comments"),
	type: literal("reaction_removed"),
	timestamp: kt$4,
	payload: Ze$4
});
var Me$2 = object({
	symbol: string(),
	timestamp: kt$4,
	value: Ie$5
});
var Bt$1 = "prices.crypto.binance";
var Rt$2 = "prices.crypto.chainlink";
var Ue$2 = "prices.crypto.chainlink.twap";
var Ot$2 = literal("crypto_prices");
var jt$1 = literal("crypto_prices_chainlink");
var Nt$2 = literal("crypto_prices_twap_thirty");
var Lt$1 = literal("crypto_prices_twap_sixty");
var Ft = Ot$2.transform(() => Bt$1);
var Zt$2 = jt$1.transform(() => Rt$2);
var $t$1 = Nt$2.transform(() => Ue$2);
var Wt$1 = Lt$1.transform(() => Ue$2);
var Ht$2 = object({
	topic: Ft,
	type: literal("update"),
	timestamp: kt$4,
	payload: Me$2
});
var Yt$1 = object({
	topic: Zt$2,
	type: literal("update"),
	timestamp: kt$4,
	payload: Me$2
});
var ze$2 = 1000000000000000000n;
function Vt$2(e) {
	let n = BigInt(e), o = n < 0n, r = o ? -n : n, i = r / ze$2, c = (r % ze$2).toString().padStart(18, "0").replace(/0+$/, "");
	return u$2(`${o ? "-" : ""}${i}${c === "" ? "" : `.${c}`}`);
}
var Qt$1 = string().regex(/^-?\d+$/).transform(Vt$2);
var Gt$1 = object({
	symbol: string(),
	value: Ie$5,
	full_accuracy_value: Qt$1,
	timestamp: kt$4
});
function qe$2(e) {
	return Gt$1.extend({ window_s: literal(e) }).transform((n) => ({
		symbol: n.symbol,
		timestamp: n.timestamp,
		value: n.full_accuracy_value,
		windowSeconds: n.window_s
	}));
}
var Ae$2 = object({
	topic: $t$1,
	type: literal("update"),
	timestamp: kt$4,
	payload: qe$2(30)
});
var De$4 = object({
	topic: Wt$1,
	type: literal("update"),
	timestamp: kt$4,
	payload: qe$2(60)
});
union([Ae$2, De$4]);
var Jt$1 = discriminatedUnion("topic", [
	Ht$2,
	Yt$1,
	Ae$2,
	De$4
]);
var Kt$1 = object({
	symbol: string(),
	value: Ie$5,
	full_accuracy_value: y$4.nullish(),
	timestamp: kt$4,
	received_at: kt$4.nullish(),
	is_carried_forward: boolean().nullish()
}).transform(({ full_accuracy_value: e, received_at: n, is_carried_forward: o, value: r, ...i }) => ({
	...i,
	value: e ?? r,
	receivedAt: n,
	isCarriedForward: o
}));
var Xt$1 = object({
	timestamp: number(),
	value: Ie$5
});
var en = object({
	symbol: string(),
	data: array(Xt$1)
});
var tn = literal("equity_prices");
var nn = "prices.equity.pyth";
var Be$2 = tn.transform(() => nn);
var on$1 = discriminatedUnion("type", [object({
	topic: Be$2,
	type: literal("update"),
	timestamp: kt$4,
	payload: Kt$1
}), object({
	topic: Be$2,
	type: literal("subscribe"),
	timestamp: kt$4,
	payload: en
})]);
var Nn = discriminatedUnion("topic", [
	discriminatedUnion("type", [
		Ut$1,
		qt$2,
		At$2,
		Dt$2
	]),
	Jt$1,
	on$1
]);
var $n = object({
	gameId: number().int(),
	sportradarGameId: string().nullish(),
	slug: string().nullish(),
	leagueAbbreviation: string(),
	homeTeam: string().nullish(),
	awayTeam: string().nullish(),
	status: string(),
	live: boolean(),
	ended: boolean(),
	score: string(),
	period: string().nullish(),
	elapsed: string().nullish(),
	finishedTimestamp: Bt$2.nullish(),
	finished_timestamp: Bt$2.nullish(),
	turn: string().nullish()
}).transform(({ finishedTimestamp: e, finished_timestamp: n, ...o }) => ({
	...o,
	finishedAt: e ?? n
})).transform((e) => ({
	topic: "sports",
	type: "sport_result",
	payload: e
}));
//#endregion
//#region node_modules/@polymarket/bindings/dist/gamma/index.js
var z$2 = ((a) => (a.Pending = "pending", a.Queued = "queued", a.Success = "success", a.Failed = "failed", a.Cancelled = "cancelled", a))(z$2 || {});
var E$1 = union([string(), number().int().transform(String)]).transform(B$4);
var Le$3 = array(object({
	id: number().int(),
	marketId: E$1.nullish(),
	eventId: Nt$4.nullish(),
	questionId: ne$3.nullish(),
	content: string().nullish(),
	state: _enum(z$2).nullish(),
	clearBook: boolean().nullish(),
	notifyDiscord: boolean().nullish(),
	showInFrontend: boolean().nullish(),
	adapterAddress: _t$4.nullish(),
	negRiskRequestId: string().nullish(),
	txHash: ce$6.nullish(),
	createdAt: J$3.nullish(),
	queuedAt: J$3.nullish(),
	scheduledFor: J$3.nullish(),
	txTimestamp: J$3.nullish()
}));
object({
	hasMore: boolean().nullish(),
	totalResults: number().int().nullish()
});
var j$2 = object({
	id: string(),
	communityMod: boolean().nullish(),
	creator: boolean().nullish(),
	mod: boolean().nullish()
});
var L$1 = object({
	id: string().nullish(),
	name: string().nullish(),
	user: number().int().nullish(),
	referral: string().nullish(),
	createdBy: number().int().nullish(),
	updatedBy: number().int().nullish(),
	createdAt: J$3.nullish(),
	updatedAt: J$3.nullish(),
	utmSource: string().nullish(),
	utmMedium: string().nullish(),
	utmCampaign: string().nullish(),
	utmContent: string().nullish(),
	utmTerm: string().nullish(),
	walletActivated: boolean().nullish(),
	pseudonym: string().nullish(),
	displayUsernamePublic: boolean().nullish(),
	profileImage: string().nullish(),
	bio: string().nullish(),
	proxyWallet: string().nullish(),
	profileImageOptimized: d.nullish(),
	isCloseOnly: boolean().nullish(),
	isCertReq: boolean().nullish(),
	certReqDate: J$3.nullish(),
	discordUsername: string().nullish(),
	xUsername: string().nullish(),
	verifiedBadge: boolean().nullish(),
	dubPartnerId: string().nullish(),
	termsAcceptedAt: J$3.nullish(),
	viewOnlyAcknowledgedAt: J$3.nullish(),
	isReferralRestricted: boolean().nullish()
}).transform(({ proxyWallet: i, ...l }) => ({
	...l,
	wallet: i
}));
var De$3 = object({
	createdAt: J$3.nullish(),
	proxyWallet: _t$4.nullish(),
	profileImage: string().nullish(),
	displayUsernamePublic: boolean().nullish(),
	bio: string().nullish(),
	pseudonym: string().nullish(),
	name: string().nullish(),
	users: array(j$2).nullish(),
	xUsername: string().nullish(),
	verifiedBadge: boolean().nullish()
}).transform(({ proxyWallet: i, ...l }) => ({
	...l,
	wallet: i
}));
var k$1 = object({
	id: de$4,
	event_count: number().int().nullish(),
	label: string().nullish(),
	slug: string().nullish()
}).transform(({ event_count: i, ...l }) => ({
	...l,
	eventCount: i
}));
var C$2 = object({
	hasMore: boolean().nullish(),
	totalResults: number().int().nullish()
});
var Fe = object({
	events: array(he$4).nullish(),
	tags: array(k$1).nullish(),
	profiles: array(L$1).nullish(),
	pagination: C$2.nullish()
});
var u$1 = y$3.extend({ templates: array(Fe$3).nullish() });
var D$3 = object({
	id: string(),
	tagID: number().int().nullish(),
	relatedTagID: number().int().nullish(),
	rank: number().int().nullish()
}).transform(({ tagID: i, relatedTagID: l, ...v }) => ({
	...v,
	tagId: i,
	relatedTagId: l
}));
var Qe$3 = array(u$1);
var Xe$2 = array(D$3);
var Je$2 = array(u$1);
var U = je$3.extend({
	events: array(he$4).nullish(),
	collections: array(Ne$4).nullish(),
	tags: array(u$1).nullish()
});
var We$1 = array(U);
var A$3 = ((s) => (s[s.EOA = 0] = "EOA", s[s.POLY_PROXY = 1] = "POLY_PROXY", s[s.GNOSIS_SAFE = 2] = "GNOSIS_SAFE", s[s.DEPOSIT_WALLET = 3] = "DEPOSIT_WALLET", s))(A$3 || {});
object({
	type: _enum(A$3),
	typeName: _enum([
		"EOA",
		"POLY_PROXY",
		"GNOSIS_SAFE",
		"DEPOSIT_WALLET"
	])
});
//#endregion
//#region node_modules/@polymarket/bindings/dist/chunk-HOD4LKZU.js
var m$1 = ((O) => (O[O.EOA = 0] = "EOA", O[O.POLY_PROXY = 1] = "POLY_PROXY", O[O.POLY_GNOSIS_SAFE = 2] = "POLY_GNOSIS_SAFE", O[O.POLY_1271 = 3] = "POLY_1271", O))(m$1 || {});
var Y$2 = _enum(m$1);
//#endregion
//#region node_modules/@polymarket/bindings/dist/clob/index.js
function F$2(e) {
	return object({
		count: number(),
		data: array(e),
		limit: number(),
		next_cursor: string()
	}).transform(({ next_cursor: t, ...i }) => ({
		...i,
		nextCursor: t
	}));
}
var Ht$1 = object({ closed_only: boolean() }).transform(({ closed_only: e }) => ({ closedOnly: e }));
var Oe$2 = object({
	asset_id: ee$2,
	associate_trades: array(string()),
	created_at: Ut$2,
	expiration: wt$3,
	id: string(),
	maker_address: string(),
	market: Mt$3,
	order_type: string(),
	original_size: y$4,
	outcome: string(),
	owner: string(),
	price: y$4,
	side: string(),
	size_matched: y$4,
	status: string()
}).transform(({ asset_id: e, associate_trades: t, created_at: i, expiration: n, maker_address: d, market: p, order_type: g, original_size: S, size_matched: x, ...R }) => {
	let l = {
		...R,
		conditionId: p,
		assetId: e,
		tokenId: e,
		associateTrades: t,
		createdAt: i,
		makerAddress: d,
		orderType: g,
		originalSize: S,
		sizeMatched: x
	};
	return n === void 0 ? l : {
		...l,
		expiresAt: n
	};
});
var Kt = F$2(Oe$2);
var Vt$1 = object({
	data: array(object({
		asset_id: ee$2,
		created_at: Ut$2,
		expiration: wt$3,
		id: string(),
		maker_address: _t$4,
		market: Mt$3,
		order_type: string(),
		original_size: y$4,
		outcome: string(),
		owner: string().nullish().transform((e) => e || null),
		price: y$4,
		side: string(),
		signer_address: _t$4,
		size_matched: y$4,
		status: string()
	}).transform(({ asset_id: e, created_at: t, expiration: i, maker_address: n, market: d, order_type: p, original_size: g, signer_address: S, size_matched: x, ...R }) => {
		let l = {
			...R,
			assetId: e,
			conditionId: d,
			createdAt: t,
			makerAddress: n,
			orderType: p,
			originalSize: g,
			signerAddress: S,
			sizeMatched: x
		};
		return i === void 0 ? l : {
			...l,
			expiresAt: i
		};
	})),
	next_cursor: string()
}).transform(({ data: e, next_cursor: t }) => ({
	data: e,
	nextCursor: t
}));
var De$2 = object({
	asset_id: ee$2,
	fee_rate_bps: preprocess(tt$4, y$4.nullable()),
	maker_address: string(),
	matched_amount: y$4,
	order_id: string(),
	outcome: string(),
	owner: string(),
	price: y$4,
	side: string()
}).transform(({ asset_id: e, fee_rate_bps: t, maker_address: i, matched_amount: n, order_id: d, ...p }) => ({
	...p,
	assetId: e,
	tokenId: e,
	feeRateBps: t,
	makerAddress: i,
	matchedAmount: n,
	orderId: d
}));
var Yt = F$2(object({
	asset_id: ee$2,
	bucket_index: number(),
	fee_rate_bps: y$4,
	id: string(),
	last_update: Ut$2,
	maker_address: string(),
	maker_orders: array(De$2),
	market: Mt$3,
	match_time: Ut$2,
	outcome: string(),
	owner: string(),
	price: y$4,
	side: string(),
	size: y$4,
	status: Jt$3,
	taker_order_id: string(),
	trader_side: _enum(["TAKER", "MAKER"]),
	transaction_hash: preprocess(ue$6, string().optional())
}).transform(({ asset_id: e, bucket_index: t, fee_rate_bps: i, last_update: n, maker_address: d, maker_orders: p, market: g, match_time: S, taker_order_id: x, trader_side: R, transaction_hash: l, ...m }) => ({
	...m,
	conditionId: g,
	assetId: e,
	tokenId: e,
	bucketIndex: t,
	feeRateBps: i,
	updatedAt: n,
	makerAddress: d,
	makerOrders: p,
	matchedAt: S,
	takerOrderId: x,
	traderSide: R,
	transactionHash: l
})));
var ce$2 = ((n) => (n.COLLATERAL = "COLLATERAL", n.CONDITIONAL = "CONDITIONAL", n.CONDITIONAL_V2 = "CONDITIONAL-V2", n))(ce$2 || {});
var Zt$1 = _enum(ce$2);
var qt$1 = object({
	allowances: record(_t$4, string().transform(BigInt)),
	balance: xe$4
});
var Wt = object({ scoring: boolean() });
var Gt = record(string(), boolean());
var Qt = F$2(object({
	asset_address: string(),
	asset_rate: Ie$5,
	condition_id: Mt$3,
	date: Bt$2,
	earnings: Ie$5,
	maker_address: string()
}).transform(({ asset_address: e, asset_rate: t, condition_id: i, maker_address: n, ...d }) => ({
	...d,
	assetAddress: e,
	assetRate: t,
	conditionId: i,
	makerAddress: n
})));
var $t = array(object({
	asset_address: string(),
	asset_rate: Ie$5,
	date: Bt$2,
	earnings: Ie$5,
	maker_address: string(),
	native_earnings: Ie$5.optional(),
	sponsored_earnings: Ie$5.optional()
}).transform(({ asset_address: e, asset_rate: t, maker_address: i, native_earnings: n, sponsored_earnings: d, ...p }) => ({
	...p,
	assetAddress: e,
	assetRate: t,
	makerAddress: i,
	nativeEarnings: n,
	sponsoredEarnings: d
})));
var Xt = record(Mt$3, number());
var Ee$1 = object({
	outcome: string(),
	price: Ie$5,
	token_id: ee$2
}).transform(({ token_id: e, ...t }) => ({
	...t,
	assetId: e,
	tokenId: e
}));
var Ne$1 = object({
	asset_address: string(),
	end_date: Bt$2,
	rate_per_day: Ie$5,
	start_date: Bt$2,
	total_rewards: Ie$5
}).transform(({ asset_address: e, end_date: t, rate_per_day: i, start_date: n, total_rewards: d }) => ({
	assetAddress: e,
	endDate: t,
	ratePerDay: i,
	startDate: n,
	totalRewards: d
}));
var we$1 = object({
	asset_address: string(),
	asset_rate: Ie$5,
	earnings: Ie$5
}).transform(({ asset_address: e, asset_rate: t, ...i }) => ({
	...i,
	assetAddress: e,
	assetRate: t
}));
var Jt = F$2(object({
	condition_id: Mt$3,
	earning_percentage: number(),
	earnings: array(we$1),
	event_slug: string(),
	image: string(),
	maker_address: string(),
	market_competitiveness: number(),
	market_slug: string(),
	question: string(),
	rewards_config: array(Ne$1),
	rewards_max_spread: number(),
	rewards_min_size: Ie$5,
	tokens: array(Ee$1)
}).transform(({ condition_id: e, earning_percentage: t, event_slug: i, maker_address: n, market_competitiveness: d, market_slug: p, rewards_config: g, rewards_max_spread: S, rewards_min_size: x, ...R }) => ({
	...R,
	conditionId: e,
	earningPercentage: t,
	eventSlug: i,
	makerAddress: n,
	marketCompetitiveness: d,
	marketSlug: p,
	rewardsConfig: g,
	rewardsMaxSpread: S,
	rewardsMinSize: x
})));
var or = object({
	apiKey: yt$3,
	secret: string(),
	passphrase: string()
}).transform((e) => ({
	key: e.apiKey,
	passphrase: e.passphrase,
	secret: e.secret
}));
var ir = object({ apiKeys: array(yt$3) });
object({
	key: yt$3,
	secret: string(),
	passphrase: string()
});
var pe$2 = object({
	key: yt$3,
	createdAt: Bt$2.optional(),
	revokedAt: Bt$2.nullable().optional()
});
array(union([yt$3.transform((e) => ({ key: e })), pe$2])).transform((e) => e.map((t) => pe$2.parse(t)));
var Le$2 = object({
	id: string(),
	tradeType: string(),
	takerOrderHash: string(),
	builder: string(),
	market: Mt$3,
	assetId: ee$2,
	side: Zt$4,
	size: y$4,
	sizeUsdc: y$4,
	price: y$4,
	status: string(),
	outcome: string(),
	outcomeIndex: number().int(),
	owner: string(),
	maker: string(),
	transactionHash: string(),
	matchTime: Ut$2,
	bucketIndex: number().int(),
	fee: y$4,
	feeUsdc: y$4,
	err_msg: string().nullable().optional(),
	createdAt: Bt$2.optional(),
	updatedAt: Bt$2.optional()
}).transform(({ err_msg: e, assetId: t, market: i, matchTime: n, ...d }) => ({
	...d,
	conditionId: i,
	assetId: t,
	tokenId: t,
	errMsg: e,
	matchedAt: n
}));
var pr = object({
	limit: number().int(),
	count: number().int(),
	next_cursor: string(),
	data: array(Le$2)
}).transform(({ next_cursor: e, ...t }) => ({
	...t,
	nextCursor: e
}));
var me$2 = 1e4;
var mr = object({
	builder_maker_fee_rate_bps: number(),
	builder_taker_fee_rate_bps: number()
}).transform(({ builder_maker_fee_rate_bps: e, builder_taker_fee_rate_bps: t }) => ({
	maker: e / me$2,
	taker: t / me$2
}));
var fr = object({
	canceled: array(Yt$3),
	not_canceled: record(Yt$3, string())
}).transform(({ canceled: e, not_canceled: t }) => ({
	canceled: e,
	notCanceled: t
}));
var kr = object({ mid: y$4 });
var Ir = record(ee$2, y$4);
var _r = object({ price: y$4 });
var xr = record(ee$2, partialRecord(Zt$4, y$4));
var Tr$1 = object({ spread: y$4 });
var Rr = record(ee$2, y$4);
var br = object({
	price: y$4,
	side: Zt$4
}).extend({ side: union([Zt$4, literal("")]) }).transform((e) => e.side === "" ? null : {
	price: e.price,
	side: e.side
});
var Or = array(object({
	price: y$4,
	side: Zt$4,
	token_id: ee$2
}).transform(({ token_id: e, price: t, side: i }) => ({
	assetId: e,
	tokenId: e,
	price: t,
	side: i
})));
var Ar$1 = object({ condition_id: Mt$3 }).transform(({ condition_id: e }) => e);
var He$1 = object({
	r: number().default(0),
	e: number().default(0)
}).transform(({ r: e, e: t }) => ({
	rate: e,
	exponent: t
}));
var Ke$1 = object({
	t: ee$2,
	o: string()
}).transform(({ t: e, o: t }) => ({
	assetId: e,
	tokenId: e,
	outcome: t
}));
var Dr = object({
	fd: He$1.nullish(),
	mts: $t$2,
	nr: boolean().optional(),
	t: array(Ke$1)
}).transform(({ fd: e, mts: t, nr: i, t: n }) => ({
	feeInfo: e ?? {
		rate: 0,
		exponent: 0
	},
	negRisk: i ?? false,
	tickSize: t,
	tokens: n
}));
object({ neg_risk: boolean() }).transform(({ neg_risk: e, ...t }) => ({
	...t,
	negRisk: e
}));
var ge$2 = ((m) => (m[m.ORDER_CANCELLATION = 1] = "ORDER_CANCELLATION", m[m.ORDER_FILL = 2] = "ORDER_FILL", m[m.MARKET_REGISTERED = 3] = "MARKET_REGISTERED", m[m.MARKET_RESOLVED = 4] = "MARKET_RESOLVED", m[m.REWARD_PAYOUT = 5] = "REWARD_PAYOUT", m[m.CHILD_COMMENT_CREATED = 6] = "CHILD_COMMENT_CREATED", m[m.YIELD_PAYOUT = 7] = "YIELD_PAYOUT", m[m.ORDER_FILL_FAILED = 8] = "ORDER_FILL_FAILED", m[m.AUTO_REDEEMED = 9] = "AUTO_REDEEMED", m[m.COMBO_AUTO_REDEEMED = 10] = "COMBO_AUTO_REDEEMED", m[m.TAKER_TIER_UPGRADED = 11] = "TAKER_TIER_UPGRADED", m))(ge$2 || {});
var Ze$1 = _enum(ge$2);
var Y$1 = object({
	asset_id: ee$2,
	eventSlug: string().optional(),
	icon: string().optional(),
	image: string().optional(),
	market: Mt$3,
	market_slug: string().optional(),
	matched_size: y$4,
	order_id: Yt$3,
	original_size: y$4,
	outcome: string(),
	outcome_index: number().int(),
	price: y$4,
	question: string().optional(),
	remaining_size: y$4,
	seriesSlug: string().optional(),
	side: Zt$4,
	trade_id: preprocess(ue$6, string().optional()),
	transaction_hash: preprocess(ue$6, ce$6.optional()),
	type: preprocess(ue$6, jt$3.optional())
}).transform(({ asset_id: e, market: t, market_slug: i, matched_size: n, order_id: d, original_size: p, outcome_index: g, remaining_size: S, trade_id: x, transaction_hash: R, type: l, ...m }) => ({
	...m,
	conditionId: t,
	assetId: e,
	tokenId: e,
	marketSlug: i,
	matchedSize: n,
	orderId: d,
	orderType: l,
	originalSize: p,
	outcomeIndex: g,
	remainingSize: S,
	tradeId: x,
	transactionHash: R
}));
var qe$1 = object({
	outcome: string(),
	price: Ie$5.optional(),
	token_id: ee$2,
	winner: boolean()
}).transform(({ token_id: e, ...t }) => ({
	...t,
	assetId: e,
	tokenId: e
}));
var We = object({
	max_spread: number(),
	min_size: Ie$5,
	rates: array(object({
		asset_address: string(),
		rewards_daily_rate: Ie$5
	}).transform(({ asset_address: e, rewards_daily_rate: t }) => ({
		assetAddress: e,
		dailyRate: t
	}))).nullish()
}).transform(({ max_spread: e, min_size: t, ...i }) => ({
	...i,
	maxSpread: e,
	minSize: t
}));
var Se$2 = object({
	accepting_order_timestamp: Z$2.nullish(),
	accepting_orders: boolean(),
	active: boolean(),
	archived: boolean().optional(),
	closed: boolean(),
	condition_id: Mt$3,
	description: string(),
	enable_order_book: boolean().optional(),
	end_date_iso: Z$2.nullish(),
	eventSlug: string().optional(),
	fpmm: string(),
	game_start_time: preprocess(tt$4, Z$2.nullish()),
	icon: string(),
	image: string(),
	is_50_50_outcome: boolean().optional(),
	maker_base_fee: number().nullable(),
	market_slug: string(),
	minimum_order_size: Ie$5,
	minimum_tick_size: Ie$5,
	neg_risk: boolean().optional(),
	neg_risk_market_id: string().optional(),
	neg_risk_request_id: string().optional(),
	notifications_enabled: boolean().optional(),
	question: string(),
	question_id: ne$3,
	rewards: We.optional(),
	seconds_delay: number().int(),
	tags: array(string()).nullish(),
	taker_base_fee: number().nullable(),
	tokens: array(qe$1)
}).transform(({ accepting_order_timestamp: e, accepting_orders: t, condition_id: i, enable_order_book: n, end_date_iso: d, game_start_time: p, is_50_50_outcome: g, maker_base_fee: S, market_slug: x, minimum_order_size: R, minimum_tick_size: l, neg_risk: m, neg_risk_market_id: U, neg_risk_request_id: H, notifications_enabled: I, question_id: xe, seconds_delay: Te, taker_base_fee: Re, ...be }) => ({
	...be,
	acceptingOrders: t,
	acceptingOrdersTimestamp: e,
	conditionId: i,
	enableOrderBook: n,
	endDate: d,
	gameStartTime: p,
	is5050Outcome: g,
	makerBaseFee: S,
	marketSlug: x,
	minimumOrderSize: R,
	minimumTickSize: l,
	negRisk: m,
	negRiskMarketId: U,
	negRiskRequestId: H,
	notificationsEnabled: I,
	questionId: xe,
	secondsDelay: Te,
	takerBaseFee: Re
}));
var Ge$1 = object({
	proxyWallet: _t$4,
	reward: Ie$5,
	txnHash: ce$6
}).transform(({ txnHash: e, ...t }) => ({
	...t,
	transactionHash: e
}));
var Qe$2 = object({
	amount: Ie$5,
	proxyWallet: _t$4,
	txnHash: ce$6
}).transform(({ txnHash: e, ...t }) => ({
	...t,
	transactionHash: e
}));
var $e$1 = object({
	body: string().nullish(),
	createdAt: J$3.nullish(),
	eventSlug: string().nullish(),
	eventTitle: string().nullish(),
	id: bt$4,
	image: string().nullish(),
	parentCommentID: bt$4.nullish(),
	parentEntityID: number().int().nullish(),
	parentEntityType: Gt$3.nullish(),
	profile: ce$5.nullish(),
	seriesSlug: string().nullish(),
	seriesTitle: string().nullish(),
	userAddress: string().nullish()
});
var Xe$1 = object({
	amount: Ie$5,
	conditionId: Mt$3,
	image: string(),
	marketUrl: string().optional(),
	negRisk: boolean(),
	portfolioUrl: string().optional(),
	position: string().optional(),
	proxyWallet: _t$4,
	question: string(),
	slug: string(),
	txnHash: ce$6
}).transform(({ slug: e, txnHash: t, ...i }) => ({
	...i,
	marketSlug: e,
	transactionHash: t
}));
var Je$1 = object({
	amount: Ie$5,
	conditionId: At$4,
	legs: number().int(),
	outcomeIndex: number().int(),
	portfolioUrl: string().optional(),
	positionId: te$3,
	proxyWallet: _t$4,
	txnHash: ce$6
}).transform(({ txnHash: e, ...t }) => ({
	...t,
	transactionHash: e
}));
var et$1 = object({
	previous_tier: number().int(),
	tier: number().int(),
	rebate_bps: number().int(),
	snapshot_date: date().transform(T$3)
}).transform(({ previous_tier: e, tier: t, rebate_bps: i, snapshot_date: n }) => ({
	previousTier: e,
	tier: t,
	rebateBps: i,
	snapshotDate: n
}));
var tt$1 = preprocess((e) => typeof e != "string" ? e : /^\d+$/.test(e) ? Number(e) : Date.parse(e), kt$4);
function O$2(e, t) {
	return object({
		id: Wt$2,
		owner: yt$3,
		payload: t,
		timestamp: tt$1,
		type: literal(e)
	});
}
var gt$1 = discriminatedUnion("type", [
	O$2(1, Y$1),
	O$2(2, Y$1),
	O$2(3, Se$2),
	O$2(4, Se$2),
	O$2(5, Ge$1),
	O$2(6, $e$1),
	O$2(7, Qe$2),
	O$2(8, Y$1),
	O$2(9, Xe$1),
	O$2(10, Je$1),
	O$2(11, et$1)
]);
var St$1 = object({ type: number().int() });
var Lr = array(unknown()).transform((e, t) => {
	let i = [];
	return e.forEach((n, d) => {
		let p = St$1.safeParse(n);
		if (!p.success) {
			for (let S of p.error.issues) t.addIssue({
				...S,
				path: [d, ...S.path]
			});
			return;
		}
		if (!Ze$1.safeParse(p.data.type).success) return;
		let g = gt$1.safeParse(n);
		if (g.success) {
			i.push(g.data);
			return;
		}
		for (let S of g.error.issues) t.addIssue({
			...S,
			path: [d, ...S.path]
		});
	}), i;
});
var fe$2 = object({
	price: y$4,
	size: y$4
});
var ft$1 = string().regex(/^[a-f0-9]{40}$/).transform((e) => e);
var ut$1 = y$4.transform(Number).pipe($t$2);
var ue$2 = object({
	market: Mt$3,
	asset_id: ee$2,
	timestamp: qt$4.nullish(),
	bids: array(fe$2),
	asks: array(fe$2),
	min_order_size: y$4,
	tick_size: ut$1,
	neg_risk: boolean(),
	last_trade_price: y$4.nullish(),
	hash: ft$1
}).transform(({ market: e, asset_id: t, min_order_size: i, tick_size: n, neg_risk: d, last_trade_price: p, ...g }) => ({
	...g,
	conditionId: e,
	assetId: t,
	tokenId: t,
	minOrderSize: i,
	tickSize: n,
	negRisk: d,
	lastTradePrice: p
}));
var jr = ue$2;
var Ur = array(ue$2);
var Vr = object({ heartbeat_id: string().min(1) }).transform(({ heartbeat_id: e }) => ({ heartbeatId: e }));
var Yr = object({
	error_msg: literal("Invalid Heartbeat ID"),
	heartbeat_id: string()
});
var ye$1 = preprocess((e) => e === "" ? "0" : e, y$4);
var ht$1 = object({
	errorMsg: string(),
	makingAmount: ye$1,
	orderID: string(),
	status: string(),
	success: boolean(),
	takingAmount: ye$1,
	tradeIDs: array(string()).default([]),
	transactionsHashes: array(string()).default([])
});
var he$1 = ((n) => (n.LIVE = "live", n.MATCHED = "matched", n.DELAYED = "delayed", n))(he$1 || {});
var kt$1 = nativeEnum(he$1);
var ke$1 = ((l) => (l.UNMATCHED = "unmatched", l.MARKET_NOT_READY = "market_not_ready", l.INSUFFICIENT_BALANCE_OR_ALLOWANCE = "insufficient_balance_or_allowance", l.INVALID_NONCE = "invalid_nonce", l.INVALID_EXPIRATION = "invalid_expiration", l.POST_ONLY_WOULD_CROSS = "post_only_would_cross", l.POST_ONLY_MODE = "post_only_mode", l.FOK_NOT_FILLED = "fok_not_filled", l.FAK_NOT_FILLED = "fak_not_filled", l.UNKNOWN = "unknown", l))(ke$1 || {});
var It$1 = nativeEnum(ke$1);
var _t$1 = object({
	ok: literal(true),
	orderId: Yt$3.refine((e) => e.length > 0),
	status: kt$1,
	makingAmount: y$4,
	takingAmount: y$4,
	tradeIds: array(string()),
	transactionsHashes: array(ce$6)
});
var xt$1 = object({
	ok: literal(false),
	code: It$1,
	message: string().min(1)
});
var Tt$1 = ht$1.transform(Ot$1);
var Qr = array(Tt$1);
function Rt$1(e) {
	return e.success && e.errorMsg === "" && e.orderID !== "" && Dt$1(e.status);
}
function bt$1(e) {
	switch (e) {
		case "live": return "live";
		case "matched": return "matched";
		case "delayed": return "delayed";
		default: E$4(`Unexpected order post status: ${e}`);
	}
}
function Ot$1(e) {
	return Rt$1(e) ? _t$1.parse({
		makingAmount: e.makingAmount,
		ok: true,
		orderId: e.orderID,
		status: bt$1(e.status),
		takingAmount: e.takingAmount,
		tradeIds: e.tradeIDs,
		transactionsHashes: e.transactionsHashes
	}) : xt$1.parse({
		code: At$1(e),
		message: e.errorMsg || "Unknown order failure",
		ok: false
	});
}
function At$1(e) {
	if (e.status === "unmatched") return "unmatched";
	switch (e.errorMsg) {
		case "the market is not yet ready to process new orders": return "market_not_ready";
		case "invalid nonce": return "invalid_nonce";
		case "invalid expiration": return "invalid_expiration";
		case "invalid post-only order: order crosses book": return "post_only_would_cross";
		case "post-only mode: only post-only orders and cancels are allowed": return "post_only_mode";
		case "order couldn't be fully filled. FOK orders are fully filled or killed.": return "fok_not_filled";
		case "no orders found to match with FAK order. FAK orders are partially filled or killed if no match is found.": return "fak_not_filled";
	}
	return e.errorMsg.includes("not enough balance / allowance") ? "insufficient_balance_or_allowance" : "unknown";
}
function Dt$1(e) {
	return e === "live" || e === "matched" || e === "delayed";
}
var Xr = "LTE=";
var Ie$1 = object({
	id: number().int().optional(),
	asset_address: string(),
	start_date: Bt$2,
	end_date: Bt$2.optional(),
	rate_per_day: Ie$5,
	total_rewards: Ie$5.optional()
}).transform(({ asset_address: e, start_date: t, end_date: i, rate_per_day: n, total_rewards: d, ...p }) => ({
	...p,
	assetAddress: e,
	startDate: t,
	endDate: i,
	ratePerDay: n,
	totalRewards: d
}));
var zt$1 = object({
	condition_id: Mt$3,
	rewards_max_spread: number().optional(),
	rewards_min_size: Ie$5.optional(),
	rewards_config: array(Ie$1).optional(),
	sponsored_daily_rate: Ie$5.optional(),
	sponsors_count: number().int().optional(),
	native_daily_rate: Ie$5.optional(),
	total_daily_rate: Ie$5.optional()
}).transform(({ condition_id: e, rewards_max_spread: t, rewards_min_size: i, rewards_config: n, sponsored_daily_rate: d, sponsors_count: p, native_daily_rate: g, total_daily_rate: S, ...x }) => ({
	...x,
	conditionId: e,
	rewardsMaxSpread: t,
	rewardsMinSize: i,
	rewardsConfig: n,
	sponsoredDailyRate: d,
	sponsorsCount: p,
	nativeDailyRate: g,
	totalDailyRate: S
}));
var ro$1 = object({
	limit: number().int(),
	count: number().int(),
	next_cursor: string(),
	data: array(zt$1)
}).transform(({ next_cursor: e, ...t }) => ({
	...t,
	nextCursor: e
}));
var _e$2 = object({
	token_id: ee$2,
	outcome: string(),
	price: Ie$5
}).transform(({ token_id: e, ...t }) => ({
	...t,
	assetId: e,
	tokenId: e
}));
var Pt$1 = object({
	asset_address: string(),
	start_date: Bt$2,
	end_date: Bt$2.optional(),
	rate_per_day: Ie$5,
	total_rewards: Ie$5.optional()
}).transform(({ asset_address: e, start_date: t, end_date: i, rate_per_day: n, total_rewards: d, ...p }) => ({
	...p,
	assetAddress: e,
	startDate: t,
	endDate: i,
	ratePerDay: n,
	totalRewards: d
}));
var Ct$1 = object({
	condition_id: Mt$3,
	question: string(),
	market_slug: string().optional(),
	event_slug: string().optional(),
	image: string().optional(),
	rewards_max_spread: number().optional(),
	rewards_min_size: Ie$5.optional(),
	market_competitiveness: number().optional(),
	tokens: array(_e$2),
	rewards_config: array(Pt$1).optional()
}).transform(({ condition_id: e, market_slug: t, event_slug: i, rewards_max_spread: n, rewards_min_size: d, market_competitiveness: p, rewards_config: g, ...S }) => ({
	...S,
	conditionId: e,
	marketSlug: t,
	eventSlug: i,
	rewardsMaxSpread: n,
	rewardsMinSize: d,
	marketCompetitiveness: p,
	rewardsConfig: g
}));
var oo$1 = object({
	limit: number().int(),
	count: number().int(),
	next_cursor: string(),
	data: array(Ct$1)
}).transform(({ next_cursor: e, ...t }) => ({
	...t,
	nextCursor: e
}));
var Et$1 = ((I) => (I.MarketId = "market_id", I.CreatedAt = "created_at", I.Volume24Hr = "volume_24hr", I.Spread = "spread", I.Competitiveness = "competitiveness", I.MaxSpread = "max_spread", I.MinSize = "min_size", I.Question = "question", I.OneDayPriceChange = "one_day_price_change", I.RatePerDay = "rate_per_day", I.Price = "price", I.EndDate = "end_date", I.StartDate = "start_date", I.RewardEndDate = "reward_end_date", I))(Et$1 || {});
var Nt$1 = object({
	condition_id: Mt$3,
	market_id: Vt$4,
	market_slug: string(),
	question: string(),
	image: string(),
	market_competitiveness: number(),
	rewards_config: array(Ie$1),
	rewards_max_spread: number(),
	rewards_min_size: Ie$5,
	spread: Ie$5,
	tokens: array(_e$2),
	group_item_title: string(),
	volume_24hr: Ie$5,
	event_id: Nt$4,
	event_slug: string(),
	created_at: Bt$2,
	one_day_price_change: Ie$5,
	end_date: literal("").transform(() => {}).or(Bt$2)
}).transform(({ condition_id: e, market_id: t, market_slug: i, market_competitiveness: n, rewards_config: d, rewards_max_spread: p, rewards_min_size: g, group_item_title: S, volume_24hr: x, event_id: R, event_slug: l, created_at: m, one_day_price_change: U, end_date: H, ...I }) => ({
	...I,
	conditionId: e,
	marketId: t,
	marketSlug: i,
	marketCompetitiveness: n,
	rewardsConfig: d,
	rewardsMaxSpread: p,
	rewardsMinSize: g,
	groupItemTitle: S,
	volume24hr: x,
	eventId: R,
	eventSlug: l,
	createdAt: m,
	oneDayPriceChange: U,
	endDate: H
}));
var io$1 = object({
	limit: number().int(),
	count: number().int(),
	next_cursor: string(),
	data: array(Nt$1)
}).transform(({ next_cursor: e, ...t }) => ({
	...t,
	nextCursor: e
}));
var no$1 = array(object({
	date: X$3,
	condition_id: Mt$3,
	asset_address: _t$4,
	maker_address: _t$4,
	rebated_fees_usdc: y$4
}).transform(({ condition_id: e, asset_address: t, maker_address: i, rebated_fees_usdc: n, ...d }) => ({
	...d,
	conditionId: e,
	assetAddress: t,
	makerAddress: i,
	rebatedFeesUsdc: n
}))).nullable().transform((e) => e ?? []);
var po = object({
	signers: array(object({
		address: _t$4,
		scopes: array(ot$4).min(1),
		valid_until: number().int().nonnegative()
	}).transform(({ valid_until: e, ...t }) => ({
		...t,
		validUntil: e
	}))),
	wallet: _t$4
});
object({ minimum_tick_size: $t$2 }).transform(({ minimum_tick_size: e, ...t }) => ({
	...t,
	minimumTickSize: e
}));
//#endregion
//#region node_modules/@polymarket/bindings/dist/relayer/index.js
var E = ((t) => (t.SUBMITTED = "SUBMITTED", t.REGISTRY_PENDING = "REGISTRY_PENDING", t.REGISTERED = "REGISTERED", t.FAILED = "FAILED", t.SUPERSEDED = "SUPERSEDED", t.REPAIR_REQUIRED = "REPAIR_REQUIRED", t))(E || {});
var f$1 = object({
	status: _enum(E),
	transactionHash: ce$6.nullish().transform((o) => o ?? null),
	transactionId: ge$6
});
var c$1 = ((t) => (t.PENDING = "PENDING", t.FENCED = "FENCED", t.SWEPT = "SWEPT", t.CHAIN_SUBMITTED = "CHAIN_SUBMITTED", t.CONFIRMED = "CONFIRMED", t.FAILED = "FAILED", t))(c$1 || {});
var L = object({
	status: _enum(c$1),
	transactionId: ge$6
});
var m = ((s) => (s.SAFE = "SAFE", s.PROXY = "PROXY", s.SAFE_CREATE = "SAFE-CREATE", s.WALLET = "WALLET", s.WALLET_CREATE = "WALLET-CREATE", s))(m || {});
_enum(m);
var u = _enum([
	"PROXY",
	"SAFE",
	"SAFE-CREATE"
]);
var R$1 = ((t) => (t.STATE_NEW = "STATE_NEW", t.STATE_EXECUTED = "STATE_EXECUTED", t.STATE_MINED = "STATE_MINED", t.STATE_CONFIRMED = "STATE_CONFIRMED", t.STATE_INVALID = "STATE_INVALID", t.STATE_FAILED = "STATE_FAILED", t))(R$1 || {});
var T$2 = _enum(R$1);
var x$2 = object({
	baseGas: string().optional(),
	gasLimit: string().optional(),
	gasPrice: string().optional(),
	gasToken: _t$4.optional(),
	operation: string().optional(),
	payment: string().optional(),
	paymentReceiver: _t$4.optional(),
	paymentToken: _t$4.optional(),
	refundReceiver: _t$4.optional(),
	relay: _t$4.optional(),
	relayHub: _t$4.optional(),
	relayerFee: string().optional(),
	safeTxnGas: string().optional()
});
var N = object({
	address: _t$4,
	nonce: string().min(1)
});
var F$1 = union([
	object({
		data: string().min(1),
		from: _t$4,
		metadata: string().optional(),
		nonce: string().min(1).optional(),
		proxyWallet: _t$4,
		signature: string().min(1),
		signatureParams: x$2,
		to: _t$4,
		type: u,
		value: string().optional()
	}),
	object({
		depositWalletParams: object({
			calls: array(object({
				data: string().min(1),
				target: _t$4,
				value: string().min(1)
			})).min(1),
			deadline: string().min(1),
			depositWallet: _t$4
		}),
		from: _t$4,
		metadata: string().optional(),
		nonce: string().min(1),
		signature: string().min(1),
		to: _t$4,
		type: literal("WALLET")
	}),
	object({
		from: _t$4,
		metadata: string().optional(),
		to: _t$4,
		type: literal("WALLET-CREATE")
	})
]);
var b$1 = object({
	state: T$2,
	transactionHash: ce$6.nullish().transform((o) => o ?? null),
	transactionID: ge$6
}).transform(({ transactionHash: o, transactionID: l, ...i }) => ({
	...i,
	transactionHash: o ?? null,
	transactionId: l
}));
var G$1 = object({ deployed: boolean() });
var j$1 = object({
	error_msg: string().nullish(),
	state: T$2,
	transaction_hash: union([literal(""), ce$6]).transform((o) => o === "" ? null : o),
	transaction_id: ge$6
}).transform(({ error_msg: o, transaction_hash: l, transaction_id: i, ...y }) => ({
	...y,
	errorMsg: o ?? null,
	transactionHash: l ?? null,
	transactionId: i
}));
//#endregion
//#region node_modules/@polymarket/bindings/dist/data/index.js
var $$1 = ((u) => (u.TRADE = "TRADE", u.SPLIT = "SPLIT", u.MERGE = "MERGE", u.REDEEM = "REDEEM", u.REWARD = "REWARD", u.CONVERSION = "CONVERSION", u.MIGRATION = "MIGRATION", u.MAKER_REBATE = "MAKER_REBATE", u.REFERRAL_REWARD = "REFERRAL_REWARD", u.YIELD = "YIELD", u.DEPOSIT = "DEPOSIT", u.WITHDRAWAL = "WITHDRAWAL", u.TAKER_REBATE = "TAKER_REBATE", u.TIP = "TIP", u.DIRECTIONAL_SPLIT = "DIRECTIONAL_SPLIT", u.DIRECTIONAL_MERGE = "DIRECTIONAL_MERGE", u.THRESHOLD_COMPOSE = "THRESHOLD_COMPOSE", u.THRESHOLD_DECOMPOSE = "THRESHOLD_DECOMPOSE", u))($$1 || {});
var jt = _enum($$1);
var me$1 = ((i) => (i.In = "IN", i.Out = "OUT", i))(me$1 || {});
var Q = _enum(me$1);
var ce$1 = ((i) => (i.Asc = "ASC", i.Desc = "DESC", i))(ce$1 || {});
var wt = _enum(ce$1);
var pe$1 = ((i) => (i.Cash = "CASH", i.Tokens = "TOKENS", i))(pe$1 || {});
var Zt = _enum(pe$1);
function we(e) {
	return gt$4((e.length === 64 ? `${e}00` : e).toLowerCase());
}
function Ze(e) {
	if (e.length === 66) return true;
	let t = e.toLowerCase();
	return t.startsWith("0x01") || t.startsWith("0x02");
}
var qt = Mt$3.refine(Ze, "Expected a 32-byte condition ID or a 31-byte protocol v2 market condition ID").transform(we);
function A$1(e) {
	return object({
		data: array(e),
		pagination: object({
			limit: number().int(),
			offset: number().int(),
			has_more: boolean(),
			next_cursor: string().min(1).nullable()
		})
	}).refine((t) => t.pagination.has_more === (t.pagination.next_cursor !== null), {
		message: "has_more and next_cursor must agree",
		path: ["pagination", "next_cursor"]
	}).transform(({ data: t, pagination: i }) => ({
		items: t,
		hasMore: i.has_more,
		nextCursor: i.next_cursor === null ? void 0 : ut$4(i.next_cursor)
	}));
}
function I$1(e) {
	return object({ data: e }).transform((t) => t.data);
}
var ge$1 = ((a) => (a.Open = "OPEN", a.Redeemable = "REDEEMABLE", a.Partial = "PARTIAL", a.ResolvedPartial = "RESOLVED_PARTIAL", a.ResolvedWin = "RESOLVED_WIN", a.ResolvedLoss = "RESOLVED_LOSS", a))(ge$1 || {});
var _e$1 = _enum(ge$1);
var ye = ((d) => (d.Open = "OPEN", d.Redeemable = "REDEEMABLE", d.RedeemableLost = "REDEEMABLE_LOST", d.Mergeable = "MERGEABLE", d.Closed = "CLOSED", d))(ye || {});
var eo = _enum(ye);
var qe = _enum([
	"OPEN",
	"REDEEMABLE",
	"CLOSED"
]);
var Se$1 = ((p) => (p.CurrentValue = "CURRENT_VALUE", p.Price = "PRICE", p.Tokens = "TOKENS", p.UnrealizedPnl = "UNREALIZED_PNL", p.RealizedPnl = "REALIZED_PNL", p.TotalPnl = "TOTAL_PNL", p.Timestamp = "TIMESTAMP", p))(Se$1 || {});
var to = _enum(Se$1);
var be = ((i) => (i.Cash = "CASH", i.Tokens = "TOKENS", i))(be || {});
var oo = _enum(be);
var Ie = ((r) => (r.FirstEntry = "FIRST_ENTRY", r.EntryCost = "ENTRY_COST", r.CurrentValue = "CURRENT_VALUE", r.Updated = "UPDATED", r))(Ie || {});
var no = _enum(Ie);
var D$1 = preprocess((e) => e === "" ? void 0 : e, string().optional());
var Ge = preprocess((e) => e === 999 ? void 0 : e, number().int().optional());
var Ke = object({
	proxy_wallet: _t$4,
	token_id: ee$2,
	condition_id: Mt$3,
	current_size: Ie$5,
	avg_price: Ie$5,
	entry_cost_usdc: Ie$5,
	entry_fees_usdc: Ie$5,
	total_cost_usdc: Ie$5,
	current_price: Ie$5,
	current_value: Ie$5,
	total_size: Ie$5,
	realized_pnl: Ie$5,
	unrealized_pnl: Ie$5,
	total_pnl: Ie$5,
	percent_pnl: Ie$5,
	percent_realized_pnl: Ie$5,
	status: qe,
	redeemable: boolean(),
	mergeable: boolean(),
	negative_risk: boolean(),
	archived: boolean(),
	title: D$1,
	slug: D$1,
	icon: D$1,
	event_id: D$1,
	event_slug: D$1,
	outcome: D$1,
	outcome_index: Ge,
	opposite_outcome: D$1,
	opposite_token_id: preprocess((e) => e === "" ? void 0 : e, ee$2.optional()),
	end_date: preprocess((e) => e === "" ? void 0 : e, X$3.optional()),
	last_event_at: preprocess((e) => e === 0 ? void 0 : e, Pt$4.optional()),
	first_entry_at: preprocess((e) => e === 0 ? void 0 : e, Pt$4.optional()),
	name: D$1,
	profile_image: D$1,
	verified: boolean()
}).transform((e) => ({
	wallet: e.proxy_wallet,
	assetId: e.token_id,
	tokenId: e.token_id,
	conditionId: e.condition_id,
	currentSize: e.current_size,
	avgPrice: e.avg_price,
	entryCostUsdc: e.entry_cost_usdc,
	entryFeesUsdc: e.entry_fees_usdc,
	totalCostUsdc: e.total_cost_usdc,
	currentPrice: e.current_price,
	currentValue: e.current_value,
	totalSize: e.total_size,
	realizedPnl: e.realized_pnl,
	unrealizedPnl: e.unrealized_pnl,
	totalPnl: e.total_pnl,
	percentPnl: e.percent_pnl,
	percentRealizedPnl: e.percent_realized_pnl,
	status: e.status,
	redeemable: e.redeemable,
	mergeable: e.mergeable,
	negativeRisk: e.negative_risk,
	archived: e.archived,
	title: e.title,
	slug: e.slug,
	icon: e.icon,
	eventId: e.event_id,
	eventSlug: e.event_slug,
	outcome: e.outcome,
	outcomeIndex: e.outcome_index,
	oppositeOutcome: e.opposite_outcome,
	oppositeAssetId: e.opposite_token_id,
	oppositeTokenId: e.opposite_token_id,
	endDate: e.end_date,
	lastEventAt: e.last_event_at,
	firstEntryAt: e.first_entry_at,
	name: e.name,
	profileImage: e.profile_image,
	verified: e.verified
}));
var Ye = object({
	proxy_wallet: _t$4,
	value: Ie$5
}).transform(({ proxy_wallet: e, value: t }) => ({
	wallet: e,
	value: t
}));
var fe$1 = ((a) => (a.Max = "max", a.OneMonth = "1m", a.OneWeek = "1w", a.OneDay = "1d", a.TwelveHours = "12h", a.SixHours = "6h", a))(fe$1 || {});
var $e = _enum(fe$1);
var he = ((d) => (d.OneDay = "1d", d.EighteenHours = "18h", d.TwelveHours = "12h", d.ThreeHours = "3h", d.OneHour = "1h", d))(he || {});
var ue$1 = _enum(he);
var y$2 = Ie$5.nullish().transform((e) => e ?? null);
var ve = object({
	timestamp: Pt$4,
	source_block: number().int().nonnegative(),
	realized_market_pnl: Ie$5,
	realized_lp_pnl: Ie$5,
	realized_combo_pnl: Ie$5,
	unrealized_pnl: y$2,
	fees_refunded: y$2,
	maker_rebate: y$2,
	taker_rebate: y$2,
	reward_income: y$2,
	yield_income: y$2,
	referral_income: y$2,
	deposits: y$2,
	withdrawals: y$2,
	realized_pnl: Ie$5,
	wallet_income: y$2,
	position_pnl: y$2,
	settled_pnl: y$2,
	economic_pnl: y$2,
	trade_pnl: y$2,
	sponsored_income: y$2,
	fees: y$2,
	fees_paid: y$2,
	cashflow_net: y$2,
	volume: Ie$5,
	volume_usdc: Ie$5,
	trade_count: number().int().nonnegative()
}).transform(({ source_block: e, realized_market_pnl: t, realized_lp_pnl: i, realized_combo_pnl: l, unrealized_pnl: r, fees_refunded: d, maker_rebate: a, taker_rebate: p, reward_income: O, yield_income: C, referral_income: W, realized_pnl: F, wallet_income: j, position_pnl: w, settled_pnl: Z, economic_pnl: q, trade_pnl: G, sponsored_income: K, fees_paid: u, cashflow_net: Ve, volume_usdc: We, trade_count: Fe, ...je }) => ({
	...je,
	sourceBlock: e,
	realizedMarketPnl: t,
	realizedLpPnl: i,
	realizedComboPnl: l,
	unrealizedPnl: r,
	feesRefunded: d,
	makerRebate: a,
	takerRebate: p,
	rewardIncome: O,
	yieldIncome: C,
	referralIncome: W,
	realizedPnl: F,
	walletIncome: j,
	positionPnl: w,
	settledPnl: Z,
	economicPnl: q,
	tradePnl: G,
	sponsoredIncome: K,
	feesPaid: u,
	cashflowNet: Ve,
	volumeUsdc: We,
	tradeCount: Fe
}));
var Qe$1 = object({
	proxy_wallet: _t$4,
	interval: $e,
	fidelity: ue$1,
	source_fidelity: ue$1,
	points: array(ve)
}).transform(({ proxy_wallet: e, source_fidelity: t, ...i }) => ({
	...i,
	wallet: e,
	sourceFidelity: t
}));
var Je = object({
	volume: Ie$5,
	volume_usdc: Ie$5,
	trade_count: number().int().nonnegative()
}).transform(({ volume_usdc: e, trade_count: t, ...i }) => ({
	...i,
	volumeUsdc: e,
	tradeCount: t
}));
var Xe = object({
	proxy_wallet: _t$4,
	trades: number().int().nonnegative(),
	biggest_win: Ie$5,
	views: number().int().nonnegative(),
	join_date: Pt$4.nullish(),
	all_time_pnl: ve.nullish()
}).transform(({ proxy_wallet: e, trades: t, biggest_win: i, join_date: l, all_time_pnl: r, ...d }) => ({
	...d,
	wallet: e,
	tradedMarketCount: t,
	biggestWin: i,
	joinDate: l ?? null,
	allTimePnl: r ?? null
}));
var et = object({
	event_id: string().nullish(),
	event_slug: string().nullish(),
	event_title: string().nullish(),
	event_image: string().nullish()
}).transform(({ event_id: e, event_slug: t, event_title: i, event_image: l }) => ({
	eventId: e,
	eventSlug: t,
	eventTitle: i,
	eventImage: l
}));
var tt = object({
	market_id: string().nullish(),
	slug: string().nullish(),
	title: string().nullish(),
	question: string().nullish(),
	group_item_title: string().nullish(),
	sports_market_type: string().nullish(),
	line: number().nullish(),
	outcomes: array(string()).nullish(),
	outcome: string().nullish(),
	image_url: string().nullish(),
	icon_url: string().nullish(),
	category: string().nullish(),
	subcategory: string().nullish(),
	tags: array(string()).nullish(),
	end_date: J$3.nullish(),
	event: et.nullish()
}).transform(({ market_id: e, image_url: t, icon_url: i, end_date: l, group_item_title: r, sports_market_type: d, ...a }) => ({
	...a,
	marketId: e,
	groupItemTitle: r,
	sportsMarketType: d,
	imageUrl: t,
	iconUrl: i,
	endDate: l
}));
var J$1 = object({
	leg_index: number().int(),
	leg_position_id: te$3,
	leg_condition_id: Mt$3,
	leg_outcome_index: number().int(),
	leg_outcome_label: string().nullish(),
	leg_status: _e$1,
	leg_resolved_at: J$3.nullish(),
	leg_current_price: Ie$5.nullish(),
	market: tt.nullish()
}).transform(({ leg_index: e, leg_position_id: t, leg_condition_id: i, leg_outcome_index: l, leg_outcome_label: r, leg_status: d, leg_resolved_at: a, leg_current_price: p, ...O }) => ({
	...O,
	legIndex: e,
	legPositionId: t,
	legConditionId: i,
	legOutcomeIndex: l,
	legOutcomeLabel: r,
	legStatus: d,
	legResolvedAt: a,
	legCurrentPrice: p
}));
var ot = object({
	combo_condition_id: At$4,
	outcome_index: number().int(),
	outcome_label: string(),
	combo_position_id: te$3,
	proxy_wallet: _t$4,
	current_size: Ie$5,
	entry_avg_price_usdc: Ie$5,
	entry_cost_usdc: Ie$5,
	gross_entry_cost_usdc: Ie$5,
	entry_fees_usdc: Ie$5,
	realized_payout_usdc: Ie$5,
	status: _e$1,
	redeemable: boolean(),
	first_entry_at: J$3,
	resolved_at: J$3.nullish(),
	legs_total: number().int(),
	legs_resolved: number().int(),
	legs_pending: number().int(),
	legs: array(J$1),
	updated_at: J$3
}).transform(({ combo_condition_id: e, outcome_index: t, outcome_label: i, combo_position_id: l, proxy_wallet: r, current_size: d, entry_avg_price_usdc: a, entry_cost_usdc: p, gross_entry_cost_usdc: O, entry_fees_usdc: C, realized_payout_usdc: W, first_entry_at: F, resolved_at: j, legs_total: w, legs_resolved: Z, legs_pending: q, updated_at: G, ...K }) => ({
	...K,
	conditionId: e,
	outcomeIndex: t,
	outcomeLabel: i,
	positionId: l,
	wallet: r,
	currentSize: d,
	entryAvgPriceUsdc: a,
	entryCostUsdc: p,
	grossEntryCostUsdc: O,
	entryFeesUsdc: C,
	realizedPayoutUsdc: W,
	firstEntryAt: F,
	resolvedAt: j,
	legsTotal: w,
	legsResolved: Z,
	legsPending: q,
	updatedAt: G
}));
var io = A$1(Ke);
var ro = I$1(Ye);
var so = I$1(Xe.nullable());
var lo = I$1(Qe$1);
var ao = I$1(Je);
var mo = A$1(ot);
var xe = ((p) => (p.Split = "SPLIT", p.Merge = "MERGE", p.Convert = "CONVERT", p.Compress = "COMPRESS", p.Wrap = "WRAP", p.Unwrap = "UNWRAP", p.Redeem = "REDEEM", p))(xe || {});
var rt = object({
	id: Rt$4,
	type: _enum(xe),
	proxy_wallet: _t$4,
	combo_condition_id: At$4,
	combo_position_id: te$3,
	amount_usdc: Ie$5.nullish(),
	payout_usdc: Ie$5.nullish(),
	timestamp: Pt$4,
	transaction_hash: ce$6,
	block_number: number().int(),
	legs: array(J$1)
}).transform(dt);
var g$2 = preprocess((e) => e === "" ? void 0 : e, string().optional());
var Ae = preprocess((e) => e === 999 ? void 0 : e, number().int().optional());
var st = object({
	proxy_wallet: _t$4,
	side: Zt$4,
	token_id: ee$2,
	condition_id: Mt$3,
	size: Ie$5,
	price: Ie$5,
	timestamp: Pt$4,
	title: g$2,
	slug: g$2,
	icon: g$2,
	event_slug: g$2,
	outcome: g$2,
	outcome_index: Ae,
	name: g$2,
	pseudonym: g$2,
	bio: g$2,
	profile_image: g$2,
	profile_image_optimized: g$2,
	transaction_hash: ce$6
}).transform((e) => ({
	wallet: e.proxy_wallet,
	side: e.side,
	assetId: e.token_id,
	tokenId: e.token_id,
	conditionId: e.condition_id,
	size: e.size,
	price: e.price,
	timestamp: e.timestamp,
	title: e.title,
	slug: e.slug,
	icon: e.icon,
	eventSlug: e.event_slug,
	outcome: e.outcome,
	outcomeIndex: e.outcome_index,
	name: e.name,
	pseudonym: e.pseudonym,
	bio: e.bio,
	profileImage: e.profile_image,
	profileImageOptimized: e.profile_image_optimized,
	transactionHash: e.transaction_hash
}));
var at = object({
	proxy_wallet: _t$4,
	timestamp: Pt$4,
	condition_id: preprocess((e) => e === "" ? void 0 : e, Mt$3.optional()),
	type: string().min(1),
	size: Ie$5,
	usdc_size: Ie$5,
	transaction_hash: ce$6,
	price: Ie$5,
	token_id: preprocess((e) => e === "" ? void 0 : e, ee$2.optional()),
	side: preprocess((e) => e === "" ? void 0 : e, union([Zt$4, Q]).optional()),
	is_combo: boolean().optional(),
	outcome_index: Ae,
	title: g$2,
	slug: g$2,
	icon: g$2,
	event_slug: g$2,
	outcome: g$2,
	name: g$2,
	pseudonym: g$2,
	bio: g$2,
	profile_image: g$2,
	profile_image_optimized: g$2
}).superRefine((e, t) => {
	if (e.is_combo !== true || e.type !== "TRADE" && e.type !== "REDEEM" && e.type !== "SPLIT" && e.type !== "MERGE") return;
	let i = At$4.safeParse(e.condition_id);
	if (!i.success) for (let l of i.error.issues) t.addIssue({
		...l,
		path: ["condition_id", ...l.path]
	});
}).transform(ct);
var So = A$1(st);
var bo = A$1(at);
var Io = A$1(rt);
function dt(e) {
	let t = mt(e);
	switch (e.type) {
		case "SPLIT": return {
			...t,
			type: "SPLIT"
		};
		case "MERGE": return {
			...t,
			type: "MERGE"
		};
		case "CONVERT": return {
			...t,
			type: "CONVERT"
		};
		case "COMPRESS": return {
			...t,
			type: "COMPRESS"
		};
		case "WRAP": return {
			...t,
			type: "WRAP"
		};
		case "UNWRAP": return {
			...t,
			type: "UNWRAP"
		};
		case "REDEEM": return {
			...t,
			type: "REDEEM",
			payout: e.payout_usdc ?? null
		};
	}
}
function mt(e) {
	return {
		id: e.id,
		type: e.type,
		wallet: e.proxy_wallet,
		conditionId: e.combo_condition_id,
		positionId: e.combo_position_id,
		amount: e.amount_usdc ?? null,
		timestamp: e.timestamp,
		transactionHash: e.transaction_hash,
		blockNumber: e.block_number,
		legs: e.legs
	};
}
function ct(e) {
	let t = gt(e);
	switch (e.type) {
		case "TRADE": return pt(e, t);
		case "REDEEM": return ut(e, t);
		case "SPLIT":
		case "MERGE": return e.is_combo === true ? {
			...t,
			type: e.type,
			isCombo: true,
			conditionId: At$4.parse(e.condition_id),
			amount: e.usdc_size,
			title: e.title,
			icon: e.icon ?? null
		} : {
			...t,
			type: e.type,
			isCombo: false,
			conditionId: c(e.condition_id, "condition_id"),
			amount: e.usdc_size,
			title: c(e.title, "title"),
			slug: c(e.slug, "slug"),
			icon: e.icon ?? null,
			eventSlug: c(e.event_slug, "event_slug")
		};
		case "CONVERSION": return {
			...t,
			type: e.type,
			conditionId: c(e.condition_id, "condition_id"),
			amount: e.usdc_size,
			title: c(e.title, "title"),
			slug: c(e.slug, "slug"),
			icon: e.icon ?? null,
			eventSlug: c(e.event_slug, "event_slug")
		};
		case "MIGRATION":
		case "REWARD":
		case "MAKER_REBATE":
		case "REFERRAL_REWARD":
		case "YIELD":
		case "DEPOSIT":
		case "WITHDRAWAL":
		case "TAKER_REBATE": return {
			...t,
			type: e.type,
			amount: e.usdc_size
		};
		case "TIP": return {
			...t,
			type: e.type,
			amount: e.usdc_size,
			side: e.side === void 0 ? null : Q.parse(e.side)
		};
		case "DIRECTIONAL_SPLIT":
		case "DIRECTIONAL_MERGE": return {
			...t,
			type: e.type,
			amount: e.usdc_size,
			title: e.title,
			icon: e.icon ?? null,
			eventSlug: e.event_slug
		};
		case "THRESHOLD_COMPOSE":
		case "THRESHOLD_DECOMPOSE": return {
			...t,
			type: e.type,
			conditionId: c(e.condition_id, "condition_id"),
			shares: e.size,
			title: e.title,
			slug: e.slug,
			icon: e.icon ?? null,
			eventSlug: e.event_slug,
			outcome: e.outcome,
			outcomeIndex: e.outcome_index
		};
		default: return {
			...t,
			type: e.type
		};
	}
}
function pt(e, t) {
	let i = {
		...t,
		type: "TRADE",
		side: Zt$4.parse(c(e.side, "side")),
		shares: e.size,
		amount: e.usdc_size,
		price: e.price,
		title: c(e.title, "title"),
		icon: e.icon ?? null
	};
	if (e.is_combo === true) return {
		...i,
		isCombo: true,
		conditionId: At$4.parse(c(e.condition_id, "condition_id")),
		positionId: te$3.parse(c(e.token_id, "token_id")),
		outcome: e.outcome,
		outcomeIndex: e.outcome_index
	};
	let l = c(e.token_id, "token_id");
	return {
		...i,
		isCombo: false,
		conditionId: c(e.condition_id, "condition_id"),
		assetId: l,
		tokenId: l,
		outcome: c(e.outcome, "outcome"),
		outcomeIndex: e.outcome_index,
		slug: c(e.slug, "slug"),
		eventSlug: c(e.event_slug, "event_slug")
	};
}
function ut(e, t) {
	let i = {
		...t,
		type: "REDEEM",
		amount: e.usdc_size,
		title: e.title,
		icon: e.icon ?? null,
		outcome: e.outcome,
		outcomeIndex: e.outcome_index
	};
	return e.is_combo === true ? {
		...i,
		isCombo: true,
		conditionId: At$4.parse(c(e.condition_id, "condition_id"))
	} : {
		...i,
		isCombo: false,
		title: c(e.title, "title"),
		conditionId: c(e.condition_id, "condition_id"),
		slug: c(e.slug, "slug"),
		eventSlug: c(e.event_slug, "event_slug")
	};
}
function gt(e) {
	return {
		wallet: e.proxy_wallet,
		timestamp: e.timestamp,
		transactionHash: e.transaction_hash,
		name: e.name ?? null,
		pseudonym: e.pseudonym ?? null,
		bio: e.bio ?? null,
		profileImage: e.profile_image ?? null,
		profileImageOptimized: e.profile_image_optimized ?? null
	};
}
function c(e, t) {
	if (e == null) throw new TypeError(`Expected activity.${t} to be present`);
	return e;
}
var Ce = ((a) => (a.Max = "max", a.OneMonth = "1m", a.OneWeek = "1w", a.OneDay = "1d", a.SixHours = "6h", a.OneHour = "1h", a))(Ce || {});
var Ao = _enum(Ce);
var Co = A$1(object({
	timestamp: Pt$4,
	price: Ie$5,
	resolution_seconds: number().int().nonnegative()
}).transform(({ price: e, resolution_seconds: t, timestamp: i }) => ({
	timestamp: i,
	price: e,
	resolutionSeconds: t
})));
var B$1 = preprocess((e) => e === "" ? null : e, string().nullable());
var St = object({
	token_id: ee$2,
	holders: array(object({
		proxy_wallet: _t$4,
		bio: B$1,
		token_id: ee$2,
		pseudonym: B$1,
		amount: Ie$5,
		display_username_public: boolean(),
		outcome_index: preprocess((e) => e === 999 ? null : e, number().int().nullable()),
		name: B$1,
		profile_image: B$1,
		profile_image_optimized: B$1,
		verified: boolean(),
		avg_price: Ie$5.nullish(),
		entry_cost_usdc: Ie$5.nullish(),
		current_price: Ie$5.nullish(),
		current_value: Ie$5.nullish(),
		realized_pnl: Ie$5.nullish(),
		unrealized_pnl: Ie$5.nullish(),
		total_pnl: Ie$5.nullish()
	}).transform((e) => ({
		wallet: e.proxy_wallet,
		assetId: e.token_id,
		tokenId: e.token_id,
		amount: e.amount,
		displayUsernamePublic: e.display_username_public,
		outcomeIndex: e.outcome_index,
		verified: e.verified,
		bio: e.bio,
		pseudonym: e.pseudonym,
		name: e.name,
		profileImage: e.profile_image,
		profileImageOptimized: e.profile_image_optimized,
		avgPrice: e.avg_price,
		entryCostUsdc: e.entry_cost_usdc,
		currentPrice: e.current_price,
		currentValue: e.current_value,
		realizedPnl: e.realized_pnl,
		unrealizedPnl: e.unrealized_pnl,
		totalPnl: e.total_pnl
	})))
}).transform(({ holders: e, token_id: t }) => ({
	assetId: t,
	token: t,
	holders: e
}));
var bt = object({
	condition_id: union([Mt$3, literal("GLOBAL")]),
	value: Ie$5
}).transform(({ condition_id: e, value: t }) => ({
	conditionId: e === "GLOBAL" ? null : e,
	value: t
}));
var ft = object({
	taker_volume_total: Ie$5,
	conditions: array(object({
		condition_id: preprocess(tt$4, Mt$3.nullable()),
		taker_volume: Ie$5
	}).transform(({ condition_id: e, taker_volume: t }) => ({
		conditionId: e,
		takerVolume: t
	})))
}).transform(({ conditions: e, taker_volume_total: t }) => ({
	markets: e,
	takerVolumeTotal: t
}));
var Ro = A$1(St);
var Eo = I$1(array(bt));
var To = I$1(ft);
var ht = ((i) => (i.Erc20 = "ERC20", i.Erc1155 = "ERC1155", i))(ht || {});
var vt = union([literal("max"), string().regex(/^(0|[1-9][0-9]{0,77})$/).transform(BigInt).refine((e) => e <= 2n ** 256n - 1n, "Expected a uint256 amount")]);
var Ct = union([discriminatedUnion("standard", [object({
	token: _t$4,
	spender: _t$4,
	standard: literal("ERC20"),
	amount: vt,
	approved: boolean()
}), object({
	token: _t$4,
	spender: _t$4,
	standard: literal("ERC1155"),
	approved: boolean()
})]), object({
	token: string(),
	spender: string()
}).transform((e) => ({
	token: e.token,
	spender: e.spender,
	standard: void 0
}))]);
var Lo = I$1(object({
	address: _t$4,
	chain_id: number().int().positive(),
	contracts: array(Ct)
}).transform(({ chain_id: e, ...t }) => ({
	...t,
	chainId: e
})));
var Re = ((r) => (r.Day = "day", r.Week = "week", r.Month = "month", r.All = "all", r))(Re || {});
var No = _enum(Re);
var Ee = ((r) => (r.Day = "day", r.Week = "week", r.Month = "month", r.Year = "all", r))(Ee || {});
var Ho = _enum(Ee);
var Te = ((i) => (i.Pnl = "PNL", i.Volume = "VOLUME", i))(Te || {});
var Vo = _enum(Te);
var De$1 = ((i) => (i.Market = "market", i.Combo = "combo", i))(De$1 || {});
_enum(De$1);
var Rt = object({
	rank: number().int().positive(),
	builder_name: string(),
	builder_code: Et$4,
	profile_image: string(),
	verified: boolean(),
	volume: Ie$5,
	active_users: number().int().min(0)
}).transform(({ active_users: e, builder_code: t, builder_name: i, profile_image: l, ...r }) => ({
	...r,
	activeUsers: e,
	builderCode: t,
	builderName: i,
	...l === "" ? {} : { profileImage: l }
}));
var Et = object({
	date: X$3,
	rank: number().int().min(0),
	builder_name: string(),
	builder_code: Et$4,
	profile_image: string(),
	verified: boolean(),
	volume: Ie$5,
	active_users: number().int().min(0)
}).transform(({ active_users: e, builder_code: t, builder_name: i, date: l, profile_image: r, ...d }) => ({
	...d,
	activeUsers: e,
	bucketDate: l,
	builderCode: t,
	builderName: i,
	...r === "" ? {} : { profileImage: r }
}));
var T$1 = preprocess(tt$4, string().nullable());
var Tt = object({
	rank: number().int().min(0),
	user_id: _t$4,
	pnl: Ie$5,
	volume: Ie$5,
	user_name: T$1,
	profile_image: T$1,
	x_username: T$1,
	verified: boolean()
}).transform(({ profile_image: e, user_id: t, user_name: i, x_username: l, ...r }) => ({
	...r,
	wallet: t,
	userName: i,
	profileImage: e,
	xUsername: l
}));
var Dt = object({
	user_id: _t$4,
	pnl: Ie$5,
	volume: Ie$5,
	rank_pnl: number().int().positive().nullable(),
	rank_volume: number().int().positive().nullable(),
	user_name: T$1,
	profile_image: T$1,
	x_username: T$1,
	verified: boolean()
}).transform(({ profile_image: e, rank_pnl: t, rank_volume: i, user_id: l, user_name: r, x_username: d, ...a }) => ({
	...a,
	wallet: l,
	pnlRank: t,
	volumeRank: i,
	userName: r,
	profileImage: e,
	xUsername: d
}));
var zt = discriminatedUnion("kind", [object({
	win_rank: number().int().positive(),
	kind: literal("market"),
	user_id: _t$4,
	pnl: Ie$5,
	initial_value: Ie$5,
	final_value: Ie$5,
	resolved_at: Pt$4,
	condition_id: Mt$3,
	position_id: ee$2,
	event_id: Nt$4,
	event_slug: string(),
	event_title: string(),
	user_name: T$1,
	profile_image: T$1
}), object({
	win_rank: number().int().positive(),
	kind: literal("combo"),
	user_id: _t$4,
	pnl: Ie$5,
	initial_value: Ie$5,
	final_value: Ie$5,
	resolved_at: Pt$4,
	condition_id: At$4,
	position_id: te$3,
	event_id: literal(0),
	event_slug: literal(""),
	event_title: string(),
	user_name: T$1,
	profile_image: T$1
})]).transform((e) => e.kind === "combo" ? {
	rank: e.win_rank,
	kind: e.kind,
	wallet: e.user_id,
	pnl: e.pnl,
	initialValue: e.initial_value,
	finalValue: e.final_value,
	resolvedAt: e.resolved_at,
	conditionId: e.condition_id,
	positionId: e.position_id,
	eventId: null,
	eventSlug: null,
	eventTitle: e.event_title,
	userName: e.user_name,
	profileImage: e.profile_image
} : {
	rank: e.win_rank,
	kind: e.kind,
	wallet: e.user_id,
	pnl: e.pnl,
	initialValue: e.initial_value,
	finalValue: e.final_value,
	resolvedAt: e.resolved_at,
	conditionId: e.condition_id,
	assetId: e.position_id,
	eventId: e.event_id,
	eventSlug: e.event_slug,
	eventTitle: e.event_title,
	userName: e.user_name,
	profileImage: e.profile_image
});
var Fo = A$1(Rt);
var jo = I$1(array(Et));
var wo = A$1(Tt);
var Zo = I$1(Dt.nullable());
var qo = A$1(zt);
var Pe = ((C) => (C.Initialized = "initialized", C.Posed = "posed", C.Proposed = "proposed", C.Challenged = "challenged", C.Reproposed = "reproposed", C.Disputed = "disputed", C.Active = "active", C.Arbitration = "arbitration", C.Resolved = "resolved", C))(Pe || {});
var Lt = _enum(Pe);
var ze = ((l) => (l.Binary = "BINARY", l.IncrementalNegRisk = "INCREMENTAL_NEGRISK", l.AtomicNegRisk = "ATOMIC_NEGRISK", l))(ze || {});
var Mt = _enum(ze);
var Le$1 = ((i) => (i.Reported = "reported", i.Derived = "derived", i))(Le$1 || {});
var Ot = _enum(Le$1);
var Me = ((l) => (l.UmaOptimisticOracle = "UMA_OO", l.Chainlink = "CHAINLINK", l.Eoa = "EOA", l))(Me || {});
var Bt = _enum(Me);
var Oe$1 = ((r) => (r.ManagedProposalExpiration = "managed_proposal_expiration", r.ProposalExpiration = "proposal_expiration", r.Liveness = "liveness", r.DvmRoundEstimate = "dvm_round_estimate", r))(Oe$1 || {});
var Ut = _enum(Oe$1);
var ke = number().int().min(0).transform(String).pipe(pe$5);
var Qo = I$1(array(object({
	question_id: ne$3.optional(),
	condition_id: Mt$3.optional(),
	status: Lt,
	extended_review: boolean(),
	expected_settlement_time: datetime().transform(i).optional(),
	settlement_time_basis: Ut.optional(),
	was_disputed: boolean(),
	new_version_q: boolean(),
	proposed_price: y$4.optional(),
	reproposed_price: y$4.optional(),
	price: y$4.optional(),
	transaction_hash: preprocess(tt$4, ce$6.nullable()),
	log_index: preprocess(tt$4, string().regex(/^\d+$/).transform(Number).nullable()),
	last_update_timestamp: Ut$2,
	market_type: Mt.optional(),
	payouts: tuple([ke, ke]).optional(),
	resolution_source: Ot.optional(),
	reporter: Bt.optional(),
	was_arbitrated: boolean().optional(),
	resolved_block: number().int().min(0).optional(),
	resolved_at: J$3.optional()
}).transform((e) => {
	let t = {
		status: e.status,
		extendedReview: e.extended_review,
		wasDisputed: e.was_disputed,
		questionRulesUpdated: e.new_version_q,
		transactionHash: e.transaction_hash,
		logIndex: e.log_index,
		lastUpdatedAt: e.last_update_timestamp
	};
	return e.question_id !== void 0 && (t.questionId = e.question_id), e.condition_id !== void 0 && (t.conditionId = e.condition_id), e.expected_settlement_time !== void 0 && (t.expectedSettlementTime = e.expected_settlement_time), e.settlement_time_basis !== void 0 && (t.settlementTimeBasis = e.settlement_time_basis), e.proposed_price !== void 0 && e.proposed_price !== "69" && (t.proposedPrice = e.proposed_price), e.reproposed_price !== void 0 && e.reproposed_price !== "69" && (t.reproposedPrice = e.reproposed_price), e.price !== void 0 && e.price !== "69" && (t.price = e.price), e.market_type !== void 0 && (t.marketType = e.market_type), e.payouts !== void 0 && (t.payouts = e.payouts), e.resolution_source !== void 0 && (t.resolutionSource = e.resolution_source), e.reporter !== void 0 && (t.reporter = e.reporter), e.was_arbitrated !== void 0 && (t.wasArbitrated = e.was_arbitrated), e.resolved_block !== void 0 && (t.resolvedBlock = e.resolved_block), e.resolved_at !== void 0 && (t.resolvedAt = e.resolved_at), t;
})));
var He = ((r) => (r.V1Ctf = "v1_ctf", r.Binary = "binary", r.NegRisk = "neg_risk", r.Combo = "combo", r))(He || {});
var Ht = _enum(He);
var Be = string().regex(/^[0-9]{1,78}$/).pipe(ee$2);
var X$1 = string().regex(/^0x[0-9a-fA-F]{64}$/).pipe(Mt$3);
var Ue = number().int().min(-32768).max(32767);
var Ne = number().int().min(-2147483648).max(2147483647);
var on = I$1(array(object({
	token_id: Be,
	condition_id: X$1,
	structural_condition_id: X$1.nullable(),
	module: Ht,
	outcome_index: Ue,
	clob_index: Ue.nullable(),
	outcome: string().nullable(),
	opposite_token_id: Be.nullable(),
	resolved: boolean(),
	final_price: number().transform((e) => u$2(String(e))).nullable(),
	title: string().nullable(),
	market_slug: string().nullable(),
	closed: boolean().nullable(),
	neg_risk: boolean().nullable(),
	neg_risk_market_id: X$1.nullable(),
	question_index: Ne.nullable(),
	event_id: Ne.transform((e) => P$1(String(e))).nullable(),
	event_slug: string().nullable()
}).transform((e) => ({
	assetId: e.token_id,
	conditionId: e.condition_id,
	structuralConditionId: e.structural_condition_id,
	module: e.module,
	outcomeIndex: e.outcome_index,
	clobIndex: e.clob_index,
	outcome: e.outcome,
	oppositeAssetId: e.opposite_token_id,
	resolved: e.resolved,
	finalPrice: e.final_price,
	title: e.title,
	marketSlug: e.market_slug,
	closed: e.closed,
	negRisk: e.neg_risk,
	negRiskMarketId: e.neg_risk_market_id,
	questionIndex: e.question_index,
	eventId: e.event_id,
	eventSlug: e.event_slug
}))));
//#endregion
//#region node_modules/@polymarket/bindings/dist/combos/index.js
var f = ((d) => (d.Buy = "BUY", d.Sell = "SELL", d))(f || {});
var h$1 = ((d) => (d.Yes = "YES", d.No = "NO", d))(h$1 || {});
var k = ((d) => (d.Confirm = "CONFIRM", d.Decline = "DECLINE", d))(k || {});
var g$1 = ((E) => (E.Matched = "MATCHED", E.Mined = "MINED", E.Confirmed = "CONFIRMED", E.Retrying = "RETRYING", E.Failed = "FAILED", E))(g$1 || {});
var O$1 = ((d) => (d.Notional = "notional", d.Shares = "shares", d))(O$1 || {});
var G = ((t) => (t.AddressMismatch = "ADDRESS_MISMATCH", t.AllowanceValidationFailed = "ALLOWANCE_VALIDATION_FAILED", t.BalanceValidationFailed = "BALANCE_VALIDATION_FAILED", t.ContradictoryLegs = "CONTRADICTORY_LEGS", t.ExpiredRfq = "EXPIRED_RFQ", t.InvalidAcceptance = "INVALID_ACCEPTANCE", t.InvalidConfirmation = "INVALID_CONFIRMATION", t.InvalidExecutionResult = "INVALID_EXECUTION_RESULT", t.InvalidIdentity = "INVALID_IDENTITY", t.InvalidMessage = "INVALID_MESSAGE", t.InvalidOrderSide = "INVALID_ORDER_SIDE", t.InvalidQuote = "INVALID_QUOTE", t.InvalidRfq = "INVALID_RFQ", t.InvalidRfqState = "INVALID_RFQ_STATE", t.InvalidRole = "INVALID_ROLE", t.InvalidSignature = "INVALID_SIGNATURE", t.InvalidSignatureType = "INVALID_SIGNATURE_TYPE", t.InternalError = "INTERNAL_ERROR", t.LegMetadataUnavailable = "LEG_METADATA_UNAVAILABLE", t.MakerAlreadyResponded = "MAKER_ALREADY_RESPONDED", t.MakerDeclined = "MAKER_DECLINED", t.MakerNotRequired = "MAKER_NOT_REQUIRED", t.MakerQuoteLimited = "MAKER_QUOTE_LIMITED", t.MissingMakerAddressInQuote = "MISSING_MAKER_ADDRESS_IN_QUOTE", t.MissingMakerAmountInSignedOrder = "MISSING_MAKER_AMOUNT_IN_SIGNED_ORDER", t.MissingMakerInSignedOrder = "MISSING_MAKER_IN_SIGNED_ORDER", t.MissingQuoteId = "MISSING_QUOTE_ID", t.MissingRfqId = "MISSING_RFQ_ID", t.MissingSaltInSignedOrder = "MISSING_SALT_IN_SIGNED_ORDER", t.MissingSignatureInSignedOrder = "MISSING_SIGNATURE_IN_SIGNED_ORDER", t.MissingSignerAddressInQuote = "MISSING_SIGNER_ADDRESS_IN_QUOTE", t.MissingSignerInSignedOrder = "MISSING_SIGNER_IN_SIGNED_ORDER", t.MissingTakerAmountInSignedOrder = "MISSING_TAKER_AMOUNT_IN_SIGNED_ORDER", t.MissingTimestampInSignedOrder = "MISSING_TIMESTAMP_IN_SIGNED_ORDER", t.MissingTokenIdInSignedOrder = "MISSING_TOKEN_ID_IN_SIGNED_ORDER", t.NoQuotes = "NO_QUOTES", t.OrderSideOrTokenDoesNotMatchRequest = "ORDER_SIDE_OR_TOKEN_DOES_NOT_MATCH_REQUEST", t.PreExecutionBalanceReservationFailed = "PRE_EXECUTION_BALANCE_RESERVATION_FAILED", t.PriceE6NotPositive = "PRICE_E6_NOT_POSITIVE", t.QuoteMismatch = "QUOTE_MISMATCH", t.QuoteUnavailable = "QUOTE_UNAVAILABLE", t.QuotedPriceAboveSafetyThreshold = "QUOTED_PRICE_ABOVE_SAFETY_THRESHOLD", t.QuotedPriceOutOfRange = "QUOTED_PRICE_OUT_OF_RANGE", t.RateLimited = "RATE_LIMITED", t.RequestFailed = "REQUEST_FAILED", t.ServiceUnavailable = "SERVICE_UNAVAILABLE", t.SignedOrderMakerAmountNotPositive = "SIGNED_ORDER_MAKER_AMOUNT_NOT_POSITIVE", t.SignedOrderMakerDoesNotMatchAuth = "SIGNED_ORDER_MAKER_DOES_NOT_MATCH_AUTH", t.SignedOrderPriceWorseThanQuote = "SIGNED_ORDER_PRICE_WORSE_THAN_QUOTE", t.SignedOrderSignatureTypeDoesNotMatchAuth = "SIGNED_ORDER_SIGNATURE_TYPE_DOES_NOT_MATCH_AUTH", t.SignedOrderSignerDoesNotMatchAuth = "SIGNED_ORDER_SIGNER_DOES_NOT_MATCH_AUTH", t.SignedOrderSizeDoesNotCoverQuote = "SIGNED_ORDER_SIZE_DOES_NOT_COVER_QUOTE", t.SignedOrderTakerAmountNotPositive = "SIGNED_ORDER_TAKER_AMOUNT_NOT_POSITIVE", t.SizeE6NotPositive = "SIZE_E6_NOT_POSITIVE", t.SizeTooLarge = "SIZE_TOO_LARGE", t.SubmissionWindowClosed = "SUBMISSION_WINDOW_CLOSED", t.TradeSubmissionFailed = "TRADE_SUBMISSION_FAILED", t.Unauthenticated = "UNAUTHENTICATED", t.UnauthorizedRole = "UNAUTHORIZED_ROLE", t.UnknownRfq = "UNKNOWN_RFQ", t))(G || {});
var D = _enum(f);
var y$1 = literal("YES");
var V = _enum(k);
var H = _enum(g$1);
var W = string().transform((e) => e);
var fe = object({
	markets: array(object({
		id: Vt$4,
		condition_id: Mt$3,
		position_ids: array(te$3),
		pending: boolean(),
		slug: string(),
		title: string(),
		outcomes: array(string()),
		outcome_prices: array(y$4),
		image: string(),
		volume: number(),
		tags: array(string())
	}).superRefine((e, N) => {
		e.outcomes.length !== 2 && N.addIssue({
			code: "custom",
			message: `Expected binary combo market outcomes, received ${e.outcomes.length}.`,
			path: ["outcomes"]
		}), e.position_ids.length !== e.outcomes.length && N.addIssue({
			code: "custom",
			message: "Expected position_ids and outcomes to have matching lengths.",
			path: ["position_ids"]
		}), e.outcome_prices.length !== e.outcomes.length && N.addIssue({
			code: "custom",
			message: "Expected outcome_prices and outcomes to have matching lengths.",
			path: ["outcome_prices"]
		});
	}).transform((e) => ({
		conditionId: e.condition_id,
		id: e.id,
		image: e.image,
		pending: e.pending,
		outcomes: {
			yes: {
				label: e.outcomes[0],
				positionId: e.position_ids[0],
				price: e.outcome_prices[0]
			},
			no: {
				label: e.outcomes[1],
				positionId: e.position_ids[1],
				price: e.outcome_prices[1]
			}
		},
		slug: e.slug,
		tags: e.tags,
		title: e.title,
		volume: e.volume
	}))),
	next_cursor: Xt$3.nullish()
}).transform((e) => ({
	markets: e.markets,
	nextCursor: e.next_cursor ?? void 0
}));
var X = discriminatedUnion("unit", [object({
	unit: literal("notional"),
	value_e6: pe$5
}), object({
	unit: literal("shares"),
	value_e6: pe$5
})]).transform((e) => ({
	unit: e.unit,
	value: e.value_e6
}));
var Z = ((c) => (c.Auth = "auth", c.QuoteRequest = "RFQ_REQUEST", c.QuoteAck = "ACK_RFQ_QUOTE", c.QuoteCancelAck = "ACK_RFQ_QUOTE_CANCEL", c.ConfirmationRequest = "RFQ_CONFIRMATION_REQUEST", c.ConfirmationAck = "ACK_RFQ_CONFIRMATION_RESPONSE", c.ExecutionUpdate = "RFQ_EXECUTION_UPDATE", c.Trade = "RFQ_TRADE", c.Error = "RFQ_ERROR", c))(Z || {});
var ge = discriminatedUnion("type", [
	object({
		type: literal("auth"),
		success: boolean(),
		address: _t$4.optional(),
		role: string().optional(),
		error: string().optional()
	}),
	object({
		type: literal("RFQ_REQUEST"),
		rfq_id: oe$3,
		requestor_public_id: se$4,
		leg_position_ids: array(te$3),
		condition_id: At$4,
		yes_position_id: te$3,
		no_position_id: te$3,
		direction: D,
		side: y$1,
		requested_size: X,
		submission_deadline: kt$4
	}).transform((e) => ({
		conditionId: e.condition_id,
		direction: e.direction,
		legPositionIds: e.leg_position_ids,
		noPositionId: e.no_position_id,
		requestorPublicId: e.requestor_public_id,
		requestedSize: e.requested_size,
		rfqId: e.rfq_id,
		side: e.side,
		submissionDeadline: e.submission_deadline,
		type: "quote_request",
		yesPositionId: e.yes_position_id
	})),
	object({
		type: literal("ACK_RFQ_QUOTE"),
		rfq_id: oe$3,
		quote_id: ie$3
	}).transform((e) => ({
		quoteId: e.quote_id,
		rfqId: e.rfq_id,
		type: "quote_ack"
	})),
	object({
		type: literal("ACK_RFQ_QUOTE_CANCEL"),
		rfq_id: oe$3,
		quote_id: ie$3
	}).transform((e) => ({
		quoteId: e.quote_id,
		rfqId: e.rfq_id,
		type: "quote_cancel_ack"
	})),
	object({
		type: literal("RFQ_CONFIRMATION_REQUEST"),
		rfq_id: oe$3,
		quote_id: ie$3,
		signer_address: _t$4,
		maker_address: _t$4,
		signature_type: Y$2,
		leg_position_ids: array(te$3),
		condition_id: At$4,
		yes_position_id: te$3,
		no_position_id: te$3,
		direction: D,
		side: y$1,
		fill_size_e6: pe$5,
		price_e6: pe$5,
		confirm_by: kt$4
	}).transform((e) => ({
		conditionId: e.condition_id,
		confirmBy: e.confirm_by,
		direction: e.direction,
		fillSize: e.fill_size_e6,
		legPositionIds: e.leg_position_ids,
		makerAddress: e.maker_address,
		noPositionId: e.no_position_id,
		price: e.price_e6,
		quoteId: e.quote_id,
		rfqId: e.rfq_id,
		side: e.side,
		signatureType: e.signature_type,
		signerAddress: e.signer_address,
		type: "confirmation_request",
		yesPositionId: e.yes_position_id
	})),
	object({
		type: literal("ACK_RFQ_CONFIRMATION_RESPONSE"),
		rfq_id: oe$3,
		quote_id: ie$3,
		decision: V
	}).transform((e) => ({
		decision: e.decision,
		quoteId: e.quote_id,
		rfqId: e.rfq_id,
		type: "confirmation_ack"
	})),
	object({
		type: literal("RFQ_EXECUTION_UPDATE"),
		rfq_id: oe$3,
		status: H,
		tx_hash: ce$6.optional()
	}).transform((e) => ({
		rfqId: e.rfq_id,
		status: e.status,
		...e.tx_hash === void 0 ? {} : { txHash: e.tx_hash },
		type: "execution_update"
	})),
	object({
		type: literal("RFQ_TRADE"),
		rfq_id: oe$3,
		requester_id: se$4,
		condition_id: At$4,
		leg_position_ids: array(te$3),
		direction: D,
		side: y$1,
		price_e6: pe$5,
		size_e6: pe$5,
		executed_at: kt$4
	}).transform((e) => ({
		conditionId: e.condition_id,
		direction: e.direction,
		executedAt: e.executed_at,
		legPositionIds: e.leg_position_ids,
		price: e.price_e6,
		requesterId: e.requester_id,
		rfqId: e.rfq_id,
		side: e.side,
		size: e.size_e6,
		type: "trade"
	})),
	object({
		type: literal("RFQ_ERROR"),
		error_id: string().optional(),
		request_type: string().optional(),
		rfq_id: oe$3.optional(),
		quote_id: ie$3.optional(),
		code: W,
		error: string(),
		request: unknown().optional()
	}).transform((e) => ({
		code: e.code,
		errorId: e.error_id,
		message: e.error,
		quoteId: e.quote_id,
		requestType: e.request_type,
		rfqId: e.rfq_id,
		type: "rfq_error"
	}))
]);
var B = ((S) => (S.AwaitingRequesterAcceptance = "AWAITING_REQUESTER_ACCEPTANCE", S.AwaitingMakerConfirmation = "AWAITING_MAKER_CONFIRMATION", S.Executing = "EXECUTING", S.Filled = "FILLED", S.Failed = "FAILED", S.Expired = "EXPIRED", S.Canceled = "CANCELED", S))(B || {});
var ne = ((o) => (o.InvalidJson = "INVALID_JSON", o.InvalidMessage = "INVALID_MESSAGE", o.InvalidRole = "INVALID_ROLE", o.UnauthorizedRole = "UNAUTHORIZED_ROLE", o.Unauthenticated = "UNAUTHENTICATED", o.AddressMismatch = "ADDRESS_MISMATCH", o.InvalidRfq = "INVALID_RFQ", o.ContradictoryLegs = "CONTRADICTORY_LEGS", o.LegMetadataUnavailable = "LEG_METADATA_UNAVAILABLE", o.InvalidAcceptance = "INVALID_ACCEPTANCE", o.InvalidQuote = "INVALID_QUOTE", o.InvalidSignature = "INVALID_SIGNATURE", o.InvalidIdentity = "INVALID_IDENTITY", o.UnknownRfq = "UNKNOWN_RFQ", o.ExpiredRfq = "EXPIRED_RFQ", o.InvalidRfqState = "INVALID_RFQ_STATE", o.QuoteMismatch = "QUOTE_MISMATCH", o.SubmissionWindowClosed = "SUBMISSION_WINDOW_CLOSED", o.ServiceUnavailable = "SERVICE_UNAVAILABLE", o.PreExecutionBalanceReservationFailed = "PRE_EXECUTION_BALANCE_RESERVATION_FAILED", o.BalanceValidationFailed = "BALANCE_VALIDATION_FAILED", o.AllowanceValidationFailed = "ALLOWANCE_VALIDATION_FAILED", o.TradeSubmissionFailed = "TRADE_SUBMISSION_FAILED", o.RequestFailed = "REQUEST_FAILED", o))(ne || {});
var re = ((d) => (d.NoQuotes = "NO_QUOTES", d.SizeTooLarge = "SIZE_TOO_LARGE", d))(re || {});
var se = ((q) => (q.MakerDeclined = "MAKER_DECLINED", q.AcceptanceWindowExpired = "ACCEPTANCE_WINDOW_EXPIRED", q.ExecutionFailed = "EXECUTION_FAILED", q))(se || {});
var F = object({
	code: string().transform((e) => e),
	message: string()
}).transform((e) => ({
	code: e.code,
	message: e.message
}));
var ae = object({
	quote_id: ie$3,
	blended_price_e6: pe$5,
	maker_amount_e6: pe$5,
	taker_amount_e6: pe$5,
	total_required_e6: pe$5,
	net_receive_e6: pe$5.optional()
}).transform((e) => ({
	blendedPrice: e.blended_price_e6,
	makerAmount: e.maker_amount_e6,
	quoteId: e.quote_id,
	takerAmount: e.taker_amount_e6,
	totalRequired: e.total_required_e6,
	...e.net_receive_e6 === void 0 ? {} : { netReceive: e.net_receive_e6 }
}));
var de = object({
	unit: _enum(O$1),
	value_e6: string().regex(/^\d+$/).transform((e) => W$1(BigInt(e).toString()))
}).transform((e) => ({
	unit: e.unit,
	valueE6: e.value_e6
}));
var _e = object({
	rfq_id: oe$3,
	leg_position_ids: array(te$3),
	condition_id: At$4,
	yes_position_id: te$3,
	no_position_id: te$3,
	direction: _enum(f),
	side: _enum(h$1),
	requested_size: de
}).transform((e) => ({
	conditionId: e.condition_id,
	direction: e.direction,
	legPositionIds: e.leg_position_ids,
	noPositionId: e.no_position_id,
	requestedSize: e.requested_size,
	rfqId: e.rfq_id,
	side: e.side,
	yesPositionId: e.yes_position_id
}));
var Oe = union([object({
	rfq_id: oe$3,
	status: literal("AWAITING_REQUESTER_ACCEPTANCE"),
	expires_at: kt$4,
	builder_code: Et$4,
	request: _e,
	quote: ae
}).transform((e) => ({
	builderCode: e.builder_code,
	expiresAt: e.expires_at,
	quote: e.quote,
	request: e.request,
	rfqId: e.rfq_id,
	status: e.status
})), object({
	rfq_id: oe$3,
	status: _enum([
		"FAILED",
		"EXPIRED",
		"CANCELED"
	]),
	error: F.optional()
}).transform((e) => ({
	rfqId: e.rfq_id,
	status: e.status,
	...e.error === void 0 ? {} : { error: e.error }
}))]);
var De = object({
	rfq_id: oe$3,
	status: union([_enum(B), _enum(g$1)]),
	taker_order_hash: string().optional(),
	tx_hash: ce$6.optional(),
	error: F.optional()
}).transform((e) => ({
	rfqId: e.rfq_id,
	status: e.status,
	...e.taker_order_hash === void 0 ? {} : { takerOrderHash: e.taker_order_hash },
	...e.tx_hash === void 0 ? {} : { txHash: e.tx_hash },
	...e.error === void 0 ? {} : { error: e.error }
}));
var x$1 = string().transform((e) => K$2(e));
var le = ((u) => (u.Split = "split", u.Merge = "merge", u.Redeem = "redeem", u.SplitOnCondition = "split_on_condition", u.MergeOnCondition = "merge_on_condition", u.SplitOnEvent = "split_on_event", u.MergeOnEvent = "merge_on_event", u.ConvertOnEvent = "convert_on_event", u.Extract = "extract", u.Inject = "inject", u.ConvertToYesBasket = "convert_to_yes_basket", u.MergeFromYesBasket = "merge_from_yes_basket", u.Compress = "compress", u))(le || {});
var Se = object({
	kind: string().transform((e) => e),
	condition_id: At$4.optional(),
	event_id: Nt$4.optional(),
	position_id: te$3.optional(),
	condition_index: number().int().nonnegative().optional().default(0),
	amount: pe$5
}).transform((e) => ({
	amount: e.amount,
	conditionId: e.condition_id,
	conditionIndex: e.condition_index,
	eventId: e.event_id,
	kind: e.kind,
	positionId: e.position_id
}));
var M = object({
	position_id: te$3,
	amount: pe$5
}).transform((e) => ({
	amount: e.amount,
	positionId: e.position_id
}));
var me = object({
	consumed: array(M),
	created: array(M)
}).transform((e) => ({
	consumed: e.consumed,
	created: e.created
}));
var z$1 = object({
	to: _t$4,
	data: x$1
}).transform((e) => ({
	data: e.data,
	to: e.to
}));
var Qe = looseObject({
	planHash: x$1,
	chainId: number().int(),
	wallet: _t$4,
	routerCall: z$1
});
var Le = object({
	plan_hash: x$1,
	chain_id: number().int(),
	wallet: _t$4,
	block_number: string().regex(/^\d+$/).transform(BigInt),
	starting_pusd: y$4,
	net_pusd_out: y$4,
	final_pusd: y$4,
	operations: array(Se),
	operation_count: number().int(),
	truncated: boolean(),
	estimated_cost: number(),
	required_pusd_input: y$4,
	required_positions: array(M),
	position_summary: me.optional(),
	candidate_position_ids: array(te$3),
	router_call: z$1
}).transform((e) => ({
	blockNumber: e.block_number,
	candidatePositionIds: e.candidate_position_ids,
	chainId: e.chain_id,
	estimatedCost: e.estimated_cost,
	finalPusd: e.final_pusd,
	netPusdOut: e.net_pusd_out,
	operationCount: e.operation_count,
	operations: e.operations,
	planHash: e.plan_hash,
	positionSummary: e.position_summary ?? {
		consumed: [],
		created: []
	},
	requiredPositions: e.required_positions,
	requiredPusdInput: e.required_pusd_input,
	routerCall: e.router_call,
	startingPusd: e.starting_pusd,
	truncated: e.truncated,
	wallet: e.wallet
}));
//#endregion
//#region node_modules/@polymarket/bindings/dist/perps/index.js
var h = number().int().transform((e) => e === 0 ? null : x$4(e));
var Ar = object({
	status: literal("ok"),
	deadline: h
});
var Cr = object({
	deadline: h,
	triggered: number().int().nonnegative(),
	daily_limit: number().int().nonnegative(),
	next_reset: kt$4
}).transform((e) => ({
	deadline: e.deadline,
	triggered: e.triggered,
	dailyLimit: e.daily_limit,
	nextReset: e.next_reset
}));
var P = ((i) => (i.Ok = "ok", i.NotFound = "not_found", i.HistoryPending = "history_pending", i.HistoryLimit = "history_limit", i.ResourceLimit = "resource_limit", i.TemporarilyUnavailable = "temporarily_unavailable", i.Unavailable = "unavailable", i))(P || {});
var y = ((a) => (a.Increase = "increase", a.Decrease = "decrease", a))(y || {});
var v = object({
	position: number(),
	open: number(),
	high: number(),
	low: number(),
	close: number()
});
var A = object({
	position: number(),
	kind: _enum(y)
});
var C = object({
	candles: array(v).max(22),
	markers: array(A).max(256)
});
var R = object({
	position_cycle_id: string(),
	side: _enum(ae$1),
	started_at: kt$4,
	as_of_at: kt$4,
	is_closed: boolean(),
	size_after: y$4,
	entry_price: y$4,
	as_of_price: y$4,
	pnl: y$4,
	pnl_percent: y$4.nullable(),
	leverage: number().int().nonnegative().nullable(),
	chart: C
}).transform((e) => ({
	positionCycleId: e.position_cycle_id,
	side: e.side,
	startedAt: e.started_at,
	asOfAt: e.as_of_at,
	isClosed: e.is_closed,
	sizeAfter: e.size_after,
	entryPrice: e.entry_price,
	asOfPrice: e.as_of_price,
	pnl: e.pnl,
	pnlPercent: e.pnl_percent,
	leverage: e.leverage,
	chart: e.chart
}));
var x = object({
	instrument_id: s,
	trade_id: string().regex(/^(0|[1-9][0-9]{0,19})$/).refine((e) => /^[0-9]{1,20}$/.test(e) && BigInt(e) <= 18446744073709551615n).optional()
});
var S = discriminatedUnion("status", [x.extend({
	status: literal("ok"),
	snapshot: R
}), x.extend({
	status: _enum(P).exclude(["Ok"]),
	snapshot: never().optional()
})]).transform((e) => {
	let c = {
		instrumentId: e.instrument_id,
		...e.trade_id === void 0 ? {} : { tradeId: e.trade_id }
	};
	return e.status === "ok" ? {
		...c,
		status: e.status,
		snapshot: e.snapshot
	} : {
		...c,
		status: e.status
	};
});
var w = S.transform((e, c) => e.tradeId === void 0 ? (c.addIssue({
	code: "custom",
	message: "Historical snapshot requires trade_id"
}), NEVER) : {
	...e,
	tradeId: e.tradeId
});
var Tr = object({
	history_as_of_at: kt$4,
	active: array(S),
	history: array(w)
}).transform((e) => ({
	historyAsOfAt: e.history_as_of_at,
	active: e.active,
	history: e.history
}));
var Er = object({ registered: boolean() }).transform((e) => e.registered);
var b = number().int().positive().max(Number.MAX_SAFE_INTEGER).transform((e) => e);
var g = ((a) => (a.Running = "running", a.Paused = "paused", a))(g || {});
var p = string().regex(/^\d+(?:\.\d+)?$/).pipe(y$4);
var O = object({
	twid: b,
	iid: s,
	buy: boolean(),
	qty: p,
	fill: p,
	dur: number().int().positive(),
	ivl: number().int().positive(),
	rnd: boolean(),
	slip_bps: number().int().min(0).max(1e4),
	min_px: p,
	max_px: p,
	ro: boolean(),
	st: _enum(g),
	slices: number().int().nonnegative(),
	slice_count: number().int().positive(),
	sts: kt$4,
	ets: kt$4,
	cts: kt$4,
	avg_px: p.optional(),
	coid: z$4.optional(),
	oid: S$2.optional()
}).transform((e) => ({
	twapId: e.twid,
	instrumentId: e.iid,
	side: e.buy ? "BUY" : "SELL",
	quantity: e.qty,
	filledQuantity: e.fill,
	durationMs: e.dur,
	intervalMs: e.ivl,
	randomize: e.rnd,
	slippageBps: e.slip_bps,
	minPrice: e.min_px,
	maxPrice: e.max_px,
	reduceOnly: e.ro,
	status: e.st,
	slices: e.slices,
	sliceCount: e.slice_count,
	startedAt: e.sts,
	endsAt: e.ets,
	createdAt: e.cts,
	...e.avg_px === void 0 ? {} : { averagePrice: e.avg_px },
	...e.coid === void 0 ? {} : { clientOrderId: e.coid },
	...e.oid === void 0 ? {} : { orderId: e.oid }
}));
var T = object({
	status: literal("ok"),
	twid: b,
	ts: kt$4
}).transform((e) => ({
	twapId: e.twid,
	timestamp: e.ts
}));
var Fr = array(O);
var Nr = union([T, object({
	status: literal("err"),
	error: string().min(1)
})]);
//#endregion
export { on as $, v$4 as $i, R$2 as $n, vn as $r, jr as $t, Ho as A, ne$3 as Ai, bn as An, tn$1 as Ar, Lr as At, Zt as B, I$6 as Bi, Et$3 as Bn, A$5 as Br, Vt$1 as Bt, se as C, ct$4 as Ci, An as Cn, nr$2 as Cr, Dr as Ct, Co as D, h$4 as Di, Pt$2 as Dn, rr as Dr, Ir as Dt, Ce as E, gt$4 as Ei, Nn as En, rn$1 as Er, Ht$1 as Et, Ro as F, yt$3 as Fi, yn as Fn, w$2 as Fr, Rr as Ft, ge$1 as G, S$3 as Gi, Gt$2 as Gn, Tn as Gr, Yt as Gt, ao as H, N$2 as Hi, Ft$1 as Hn, En as Hr, Xr as Ht, So as I, zt$4 as Ii, Ce$3 as In, wr as Ir, Tr$1 as It, jo as J, b$3 as Ji, Nr$1 as Jn, hn$1 as Jr, br as Jt, ht as K, T$4 as Ki, Kt$2 as Kn, bn$1 as Kr, Zt$1 as Kt, To as L, A$7 as Li, D$4 as Ln, xr$1 as Lr, Tt$1 as Lt, Lo as M, te$3 as Mi, qn as Mn, un$1 as Mr, Or as Mt, No as N, u$2 as Ni, un as Nn, ur as Nr, Qr as Nt, Eo as O, it$3 as Oi, Un as On, s as Or, Jt as Ot, Qo as P, ut$4 as Pi, xn as Pn, vr as Pr, Qt as Pt, no as Q, s$2 as Qi, Pr as Qn, se$2 as Qr, ir as Qt, Vo as R, B$5 as Ri, Dr$1 as Rn, yn$1 as Rr, Ur as Rt, re as S, NEVER as Sa, ce$6 as Si, $n as Sn, mr$1 as Sr, Ar$1 as St, Ao as T, ge$6 as Ti, Ie$2 as Tn, pe$3 as Tr, Gt as Tt, bo as U, P$2 as Ui, G$2 as Un, In as Ur, Xt as Ut, _e$1 as V, K$2 as Vi, Fr$1 as Vn, D$5 as Vr, Wt as Vt, eo as W, R$5 as Wi, Gr as Wn, Sn as Wr, Yr as Wt, lo as X, n as Xi, Or$1 as Xn, mn$1 as Xr, fr as Xt, jt as Y, k$5 as Yi, Nt$3 as Yn, kn as Yr, ce$2 as Yt, mo as Z, r as Zi, Pn as Zn, on$2 as Zr, io$1 as Zt, g$1 as _, strictObject as _a, Xt$3 as _i, U as _n, hn as _r, c$1 as _t, Nr as a, array as aa, Gt$3 as ai, po as an, Vt$3 as ar, to as at, k as b, union as ba, b$2 as bi, u$1 as bn, ln$1 as br, m as bt, B as c, custom as ca, Ie$5 as ci, ro$1 as cn, Ye$3 as cr, wt as ct, Le as d, intersection as da, Nt$4 as di, A$3 as dn, _n$1 as dr, F$1 as dt, x$5 as ea, se$3 as ei, kr as en, Rr$1 as er, oo as et, O$1 as f, literal as fa, Q$2 as fi, De$3 as fn, cn as fr, G$1 as ft, fe as g, object as ga, X$3 as gi, Qe$3 as gn, er as gr, b$1 as gt, f as h, number as ha, W$1 as hi, Le$3 as hn, en$1 as hr, R$1 as ht, Fr as i, _undefined as ia, Et$4 as ii, or as in, Vr$1 as ir, so as it, Io as j, ot$4 as ji, kt$2 as jn, tr as jr, Oe$2 as jt, Fo as k, me$6 as ki, _n as kn, se$1 as kr, Kt as kt, De as l, date$1 as la, J$3 as li, xr as ln, Yr$1 as lr, ye as lt, Qe as m, never as ma, Vt$4 as mi, Je$2 as mn, dn as mr, N as mt, Cr as n, date as na, At$4 as ni, no$1 as nn, Tr$2 as nr, qt as nt, Tr as o, bigint as oa, H$2 as oi, pr as on, Xt$2 as or, ue$1 as ot, Oe as p, looseObject as pa, R$4 as pi, Fe as pn, cr as pr, L as pt, io as q, a as qi, Lt$2 as qn, he$4 as qr, _r as qt, Er as r, _enum as ra, C$5 as ri, oo$1 as rn, Ur$1 as rr, ro as rt, b as s, boolean as sa, I$5 as si, qt$1 as sn, Y$3 as sr, wo as st, Ar as t, y$5 as ta, $$3 as ti, mr as tn, S$2 as tr, qo as tt, G as u, discriminatedUnion as ua, Mt$3 as ui, m$1 as un, Zt$3 as ur, E as ut, ge as v, string as va, Zt$4 as vi, We$1 as vn, ir$1 as vr, f$1 as vt, $e as w, ee$2 as wi, Ce$2 as wn, oe$1 as wr, Et$1 as wt, ne as x, unknown as xa, bt$4 as xi, z$2 as xn, lr as xr, $t as xt, h$1 as y, tuple as ya, _t$4 as yi, Xe$2 as yn, kr$1 as yr, j$1 as yt, Zo as z, C$6 as zi, Dt$3 as zn, z$4 as zr, Vr as zt };
