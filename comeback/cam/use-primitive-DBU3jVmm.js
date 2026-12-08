import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { n as r, o as i, t as a } from "./events-BMltcvYJ.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/order.js
var o = 4, s = (e, t) => !!(e.compareDocumentPosition(t) & o), c = (e, t) => s(e, t) ? -1 : 1, l = 16, u = 32;
function d(e) {
	let t = e.length < l ? null : e[0].el.parentNode;
	for (; t && !e.every(({ el: e }) => t.contains(e));) t = t.parentNode;
	if (t) {
		let n = new Map(e.map((e) => [e.el, e])), r = [], i = e[0].el.ownerDocument.createTreeWalker(t, 1), a = e.length * u;
		for (let o = t; o && a--; o = i.nextNode()) {
			let t = n.get(o);
			if (t && r.push(t) === e.length) return r;
		}
	}
	return e.sort((e, t) => c(e.el, t.el));
}
function f() {
	let e = /* @__PURE__ */ new Map(), t, n = [], r = !1, i, a = /* @__PURE__ */ new Set(), o = (t) => e.get(t.key) === t;
	function c(e, n) {
		i ??= new MutationObserver(() => t = void 0);
		let r = n[n.length - 1]?.el;
		for (let { el: t } of e) for (let e = t.parentNode; e && !a.has(e) && (a.add(e), i.observe(e, { childList: !0 }), !e.contains(r)); e = e.parentNode);
	}
	function l() {
		let n = [...e.values()], r = d(n.filter((e) => e.el.isConnected));
		return r.length < n.length ? r : (typeof MutationObserver < "u" && (i?.disconnect(), a.clear(), c(r, r)), t = r);
	}
	function u(e) {
		let t = n.filter(o);
		if (t.some((e) => !e.el.isConnected)) return;
		let r = e.filter(o);
		if (!(t.length * Math.log2(r.length + 2) > r.length)) {
			for (let e of t) {
				let t = 0, n = r.length;
				for (; t < n;) {
					let i = t + n >> 1;
					s(r[i].el, e.el) ? t = i + 1 : n = i;
				}
				r.splice(t, 0, e);
			}
			return i && c(t, r), r;
		}
	}
	return {
		list() {
			return i?.takeRecords().length && (t = void 0), t && (n.length || r) && (t = u(t)), n = [], r = !1, t ?? l();
		},
		add(s) {
			return t && e.has(s.key) && (r = !0), e.set(s.key, s), t && n.push(s), () => {
				o(s) && (e.delete(s.key), r = !0, e.size || (i?.disconnect(), a.clear(), t = void 0));
			};
		},
		get: (t) => e.get(t),
		size: () => e.size
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/trusted.js
var p = (e) => e.isTrusted;
// node_modules/@ui-sdk/core/dist/foundation/kernel/dev-stub.js
function m(e) {}
function h(e, t, n) {}
function g(e, t, n) {}
function _(e) {
	e();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/details.js
var v = [
	"escape-key",
	"outside-press",
	"focus-out",
	"window-blur",
	"back",
	"swipe"
];
function y(e) {
	return v.includes(e);
}
var b = /* @__PURE__ */ new Set([
	"image-load",
	"image-error",
	"imperative",
	"item-removed",
	"unmount",
	"reset",
	"restore",
	"timeout",
	"resize",
	"page-hide"
]), x;
function S(e, t) {
	if (x === "agent") return x;
	if (b.has(e)) return "programmatic";
	if (t) {
		let e = t();
		return e === "programmatic" && x ? x : e;
	}
	return x ?? "programmatic";
}
function ee(e, t) {
	let n = x;
	x = e;
	try {
		return t();
	} finally {
		x = n;
	}
}
function C(e, t, n = !0) {
	if (!n) return {
		...e,
		source: t
	};
	let r = !1;
	return {
		...e,
		source: t,
		cancel: () => {
			r = !0;
		},
		get canceled() {
			return r;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/keep.js
var w = /* @__PURE__ */ new WeakMap(), T, E = !1, te = 0;
function ne(e) {
	te++;
	try {
		e();
	} finally {
		te--;
	}
}
function re(e) {
	let t = T, n = { starts: [] };
	T = n;
	let r;
	try {
		r = e();
	} finally {
		T = t;
	}
	return w.set(r, n), t ? t.starts.push(() => (oe(r), () => se(r))) : !E && typeof document < "u" && oe(r), r;
}
function ie(e) {
	let t = E;
	E = !0;
	try {
		return e();
	} finally {
		E = t;
	}
}
function D(e) {
	T && T.starts.push(e);
}
function ae(e, t) {
	let n = T, r = { starts: [] };
	T = r;
	try {
		t();
	} finally {
		T = n;
	}
	let i = w.get(e);
	if (i) {
		i.starts.push(...r.starts);
		for (let e of i.stops ? r.starts : []) {
			let t = e();
			t && i.stops.push(t);
		}
	}
}
function oe(e) {
	let t = w.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function se(e) {
	let t = w.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
function ce(e) {
	se(e), w.delete(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var le = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), ue = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach"), de = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attached");
function fe(e, t) {
	e?.[le]?.(t);
}
function pe(e, t) {
	e?.[ue]?.(t);
}
var me = (e) => typeof e == "string" && /^[a-z]/.test(e) && !/^(internal|then|toJSON)$/.test(e) && !(e in {});
function he() {
	let e, t = /* @__PURE__ */ new Map(), n = (t) => t === "internal" ? void 0 : e?.[t], r = (r) => {
		let i = t.get(r);
		return i || (i = (...t) => {
			let i = n(r);
			if (typeof i == "function") return i.apply(e, t);
		}, t.set(r, i), i);
	}, i = (t) => {
		if (!e) return me(t) ? r(t) : void 0;
		let i = n(t);
		return typeof i == "function" ? r(t) : i;
	}, a = (t) => t !== "internal" && !!e && Object.hasOwn(e, t);
	return new Proxy(/* @__PURE__ */ Object.create(null), {
		get(t, n) {
			return n === le ? (t) => {
				e = t;
			} : n === de ? e !== void 0 : n === ue ? (t) => {
				e === t && (e = void 0);
			} : i(n);
		},
		has: (e, t) => a(t),
		ownKeys: () => e ? Reflect.ownKeys(e).filter(a) : [],
		getOwnPropertyDescriptor: (e, t) => a(t) ? {
			value: i(t),
			enumerable: !0,
			configurable: !0
		} : void 0
	});
}
function ge(e, t) {
	let n = e.options().controller, r = !1;
	D(() => (r = !0, fe(n, t), () => {
		r = !1, pe(n, t);
	})), e.onOptions(({ controller: e }) => {
		e !== n && (pe(n, t), n = e, r && fe(e, t));
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
var O = /* @__PURE__ */ new WeakMap();
function _e(e, t) {
	let n = O.get(e);
	n || O.set(e, n = []), n.push(t);
}
function ve(e, t, n) {
	_e(e.store, {
		from: "options",
		keys: t,
		derive: n
	});
}
function ye(e, t, n, { live: r = !0 } = {}) {
	let { store: i } = e;
	_e(i, {
		from: "state",
		keys: t,
		derive: n
	}), i.subscribe((e) => {
		if (e && !r) return;
		let t = n(i.get());
		t && i.set(t);
	});
}
function be(e, t, n, r) {
	let i = O.get(e);
	if (!i) return n;
	let a = n ?? {};
	for (let o of i) {
		if (!n && o.from === "state") continue;
		let i = {
			...r,
			...a
		}, s = o.from === "state" ? e.view(i, () => o.derive(i)) : o.derive(a, r, t);
		a = { ...a };
		for (let e of o.keys) s && e in s ? a[e] = s[e] : o.from === "state" && (a[e] = i[e]);
	}
	return n || Object.keys(a).length ? a : void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/after-bind.js
var k = /* @__PURE__ */ new Set();
function xe(e) {
	k.add(e), queueMicrotask(() => {
		k.delete(e) && e();
	});
}
function Se() {
	for (let e of k) k.delete(e), e();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/store.js
var A = /* @__PURE__ */ new WeakSet();
function j(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || A.has(e) || A.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var Ce = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function we(e, t) {
	return M(e, t, void 0);
}
function M(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(Ce(e) && Ce(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			let n = e, r = t;
			if (n.length !== r.length || A.has(n) || A.has(r)) return !1;
			for (let e = 0; e < n.length; e++) if (!M(n[e], r[e], i)) return !1;
			return !0;
		}
		let n = e, a = t, o = Object.keys(n);
		if (o.length !== Object.keys(a).length) return !1;
		for (let e of o) if (!(e in a) || !M(n[e], a[e], i)) return !1;
		return !0;
	} finally {
		i.length -= 2;
	}
}
function Te(e, t) {
	let n = e, r = 0, i = 0, a, o, s = !1, c, l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d, f = {
		get() {
			return c ?? p();
		},
		set(e, r = !1) {
			if (a && !r && !s) {
				let t = p();
				if (t !== n) {
					let n = { ...t };
					for (let t in e) delete n[t];
					f.set(n, !0);
				}
			}
			let i = [];
			for (let t in e) j(n[t], e[t]) || i.push(t);
			if (!i.length) return;
			let o = n;
			n = {
				...n,
				...e
			}, m(i, o, i.every((e) => t.includes(e)), r);
		},
		subscribe(e) {
			return l.add(e), () => {
				l.delete(e);
			};
		},
		setFanout(e) {
			d = e;
		},
		follow(e) {
			a = e;
		},
		view(e, t) {
			let n = c;
			c = e;
			try {
				return t();
			} finally {
				c = n;
			}
		}
	};
	function p() {
		if (!a || s) return n;
		s = !0;
		let e;
		try {
			e = a(n);
		} finally {
			s = !1;
		}
		if (!e) return n;
		if (o?.state === n && o.over === e) return o.result;
		let t = n;
		for (let r in e) if (!j(n[r], e[r])) {
			t = {
				...n,
				...e
			};
			break;
		}
		return o = {
			state: n,
			over: e,
			result: t
		}, t;
	}
	function m(e, t, n, a) {
		n || r++, a || i++;
		let o = (t) => t(n, a, e);
		l.forEach(o);
		for (let [t, n] of u) (!e.length || e.some((e) => !Object.hasOwn(t, e))) && n.forEach(o);
		d?.(e, t, o);
	}
	return N.set(f, {
		state: () => n,
		renders: () => r,
		writes: () => i,
		touch: () => m([], n, !1, !1),
		skipping: u
	}), f;
}
var N = /* @__PURE__ */ new WeakMap();
function Ee(e, t, n) {
	return De(N.get(e).skipping, t, n);
}
function De(e, t, n) {
	let r = e.get(t);
	return r || e.set(t, r = /* @__PURE__ */ new Set()), r.add(n), () => {
		r.delete(n), !r.size && e.get(t) === r && e.delete(t);
	};
}
var P = (e) => N.get(e).state(), Oe = (e) => N.get(e).renders(), ke = (e, t) => {
	N.set(e, N.get(t));
}, Ae = (e) => N.get(e).touch(), F = (e) => e.owner, I = (e) => F(e).slots[e.slot], L = (e, t) => ({
	id: e.id,
	key: e.key,
	props: t,
	api: e.api
}), je = (e, t = e.props) => ({
	el: e.el,
	id: e.id,
	key: e.key,
	props: t,
	store: e.store,
	api: e.api
});
function Me(e) {
	let { parts: t } = e.owner, n = `${e.slot}:${e.key}`;
	t.has(n) || t.set(n, e), e.leases++;
	let r = !0;
	return () => {
		if (!r || (r = !1, --e.leases)) return;
		let { owner: t } = e;
		t.released.length || queueMicrotask(() => Pe(t)), t.released.push(e);
	};
}
function Ne(e) {
	let { owner: t } = e;
	t.released.length || queueMicrotask(() => Pe(t)), t.released.push(e);
}
function Pe(e) {
	for (let t of e.released) {
		let n = `${t.slot}:${t.key}`;
		!t.leases && e.parts.get(n) === t && e.parts.delete(n);
	}
	e.released = [];
}
function R(e, t = e.props, n = e.store.get()) {
	let r = I(e), i = L(e, t), a = r.attrs?.(n, i), o = r.role, s = typeof o == "function" ? o(n, i) : o, { name: c } = F(e), l = {
		"data-slot": e.slot === "root" ? c : `${c}-${e.slot}`,
		...o === void 0 ? void 0 : { role: s },
		...a
	};
	return o !== void 0 && (l.role = s), $e(e, l);
}
var Fe = /* @__PURE__ */ new Set([
	"aria-label",
	"aria-labelledby",
	"aria-description",
	"title",
	"autocomplete",
	"autocapitalize",
	"autocorrect",
	"spellcheck",
	"inputmode",
	"enterkeyhint"
]);
function Ie(e, t) {
	let n;
	for (let r in e) e[r] !== void 0 && Fe.has(r) && t(r) && ((n ??= { ...e })[r] = void 0);
	return n ?? e;
}
var Le = (e) => typeof e == "string" && e.split(/\s+/).every((e) => e.startsWith("ui-sdk-"));
function Re(e, t = e.props, n = e.store.get()) {
	return I(e).state?.(n, L(e, t)) ?? {};
}
function z(e, t = e.props, n = e.store.get()) {
	return I(e).present?.(n, L(e, t)) ?? !0;
}
function ze(e, t = e.props) {
	return $e(e, I(e).live?.read(e.store.get(), L(e, t)) ?? {});
}
var Be = (e) => I(e).direct?.names, Ve = (e, t = e.props) => I(e).selects?.selection(e, t) ?? "", He = {};
function Ue(e, t, n = e.props) {
	let r = I(e).selects, i = [Me(e), r ? r.subscribe(e, t, n) : Ee(e.store, He, t)];
	return () => i.forEach((e) => e());
}
function We(e) {
	let { on: t, press: n } = I(e), r = {};
	for (let n in t) {
		let i = t[n];
		r[n] = (t) => {
			t.defaultPrevented || st(t) || (F(e).sleeping?.wake(), i(t, je(e)));
		};
	}
	return typeof n == "function" && !r.click && (r.click = (t) => {
		t.defaultPrevented || (F(e).sleeping?.wake(), n(je(e), t));
	}), r;
}
function Ge(e, t) {
	e.props !== t && (e.props = t, Ke(e));
}
function Ke(e) {
	e.propsListeners?.forEach((e) => e());
}
function qe(e, t) {
	let n = e.propsListeners ??= /* @__PURE__ */ new Set();
	return n.add(t), () => {
		n.delete(t);
	};
}
var Je = /* @__PURE__ */ new WeakMap();
function Ye(e) {
	let t = I(e), n = Je.get(t);
	return n === void 0 && (n = !!t.attrs && "hidden" in t.attrs(e.store.get(), L(e, e.props)), Je.set(t, n)), n;
}
function Xe(e, t, n = { by: "core" }) {
	let a = e, { parts: o } = a.owner, s = `${e.slot}:${e.key}`;
	!e.el && (o.get(s) ?? a) === a && (o.delete(s), o.set(s, a));
	let c = {};
	e.el = t, a.binding = c;
	let l = [Me(a)];
	Ye(e) && i(t.ownerDocument);
	for (let [i, a] of Object.entries(We(e))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(i)) && l.push(r(t, i, a));
	let u = I(e);
	u.live && l.push(u.live.attach(e, t)), n.by === "framework" && u.direct && l.push(u.direct.attach(e, t));
	let d = u.asleep?.(t, e);
	d && l.push(d);
	let f = () => {
		let n = u.bind?.(t, e);
		n && l.push(n);
	}, { sleeping: p } = a.owner;
	return p && u.bind ? (p.binds.add(f), l.push(() => p.binds.delete(f))) : f(), u.attrs && typeof MutationObserver < "u" && l.push(tt(a, t)), () => {
		l.forEach((e) => e()), a.binding === c && (e.el = a.binding = void 0, a.own !== void 0 && nt(a));
	};
}
function Ze(e, t) {
	let n = e;
	if (n.ref) return n.ref;
	let r = null, i = () => {};
	return n.ref = (n) => {
		n !== r && (i(), r = n, i = n ? Xe(e, n, t) : () => {});
	};
}
var B = [
	"aria-activedescendant",
	"aria-controls",
	"aria-describedby",
	"aria-details",
	"aria-errormessage",
	"aria-flowto",
	"aria-labelledby",
	"aria-owns",
	"for",
	"headers"
], Qe = (e) => I(e).attrs?.(e.store.get(), L(e, {
	...e.props,
	id: void 0
})).id;
function $e(e, t) {
	let { owner: n } = e;
	if (!n.named?.size || !B.some((e) => t[e])) return t;
	let r = et(n, e.store);
	if (!r.size) return t;
	let i = { ...t };
	for (let e of B) {
		let t = i[e];
		t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
	}
	return i;
}
function et(e, t) {
	let n = Oe(t);
	if (e.aliases?.version === n) return e.aliases.map;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.named) {
		let e = Qe(t);
		e !== void 0 && e !== t.own && r.set(e, t.own);
	}
	return e.aliases = {
		version: n,
		map: r
	}, r;
}
function tt(e, t) {
	(t.hasAttribute("id") || e.own !== void 0) && nt(e);
	let n = new MutationObserver(() => nt(e));
	return n.observe(t, { attributeFilter: ["id"] }), () => n.disconnect();
}
function nt(e) {
	let { owner: t } = e;
	t.unread || (t.unread = /* @__PURE__ */ new Set(), xe(() => rt(t, e.store))), t.unread.add(e);
}
function rt(e, t) {
	let n = e.unread;
	e.unread = void 0;
	let r = e.renamed === !0;
	e.renamed = void 0;
	for (let e of n) r = ot(e, e.el && it(e.el)) || r;
	r && Ae(t);
}
var it = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function at(e, t) {
	!e.el && typeof t == "string" && I(e).attrs && ot(e, t) && (F(e).renamed = !0);
}
function ot(e, t) {
	let n = Qe(e), r = t && t !== n ? t : void 0;
	if (r === e.own) return !1;
	let { owner: i } = e;
	return e.own = r, i.named ??= /* @__PURE__ */ new Set(), r === void 0 ? i.named.delete(e) : i.named.add(e), i.aliases = void 0, n !== void 0;
}
function st(e) {
	return (e.type === "keydown" || e.type === "keyup") && a(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/watchers.js
var V = {}, H = /* @__PURE__ */ new Set(), ct = /* @__PURE__ */ new WeakMap();
function lt(e, t, n) {
	let r, i, a = () => {
		r?.(), r = void 0, i && H.delete(i), i = void 0;
	};
	D(() => {
		if (V.add) r = V.add(e, t, n);
		else if (typeof document < "u" && (H.add(i = new WeakRef(e)), ct.set(e, () => r = V.add?.(e, t, n)), H.size % 1e3 == 0)) for (let e of H) e.deref() || H.delete(e);
		return a;
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function ut(e) {
	let t = e.slots((e) => e), n = e.name, r = e.label ?? n, i = (i) => {
		let a = i, o = i.id, s = Te({
			...e.state(a),
			...e.sync?.(a)
		}, e.live ?? []), c = [], l = [], u = Object.create(t), d = /* @__PURE__ */ new Set();
		function f(e) {
			d.has(e) || (d.add(e), Object.assign(u, e.slots), S(), e.extend?.(b));
		}
		let p = {
			name: n,
			label: r,
			slots: u,
			parts: /* @__PURE__ */ new Map(),
			released: []
		}, { parts: m } = p;
		function h(e = {}) {
			return e.id ?? (e.value == null ? "" : String(e.value));
		}
		let g;
		function _(e, t = {}, n = !1) {
			let r = h(t), i = `${e}:${r}`, a = m.get(i);
			if (!a) m.set(i, a = {
				slot: e,
				key: r,
				id: o,
				get api() {
					return b;
				},
				store: s,
				props: t,
				el: void 0,
				owner: p,
				leases: 0
			}), n && Ne(a);
			else if (n) return a;
			return a.props = t, Ke(a), a;
		}
		function v(e, t) {
			if (t === void 0) {
				for (let t of m.values()) if (t.slot === e && t.el?.isConnected) return t.el;
				return;
			}
			let n = m.get(`${e}:${t}`)?.el;
			return n?.isConnected ? n : void 0;
		}
		let y = {
			id: o,
			label: r,
			store: s,
			options: () => a,
			onOptions: (e) => l.push(e),
			onDestroy: (e) => c.push(e),
			parts: () => m.values(),
			element: v,
			props: (e, t = "") => {
				let n = g?.[e];
				return n && h(n) === t ? n : m.get(`${e}:${t}`)?.props;
			}
		}, b;
		function x() {
			b = e.api(y), ge(y, b);
		}
		function S() {
			let { sleeping: e } = p;
			if (e) {
				p.sleeping = void 0, ae(T, x);
				for (let t of [...e.binds]) t();
			}
		}
		e.asleep?.(a) ? p.sleeping = {
			wake: S,
			binds: /* @__PURE__ */ new Set()
		} : x();
		let C = !1, w = (t, n) => be(s, t, e.sync?.(t), n), T = {
			types: void 0,
			name: n,
			id: o,
			get: s.get,
			subscribe: s.subscribe,
			get api() {
				return S(), b;
			},
			part: _,
			use: f,
			preview(e) {
				let t = w({
					...e,
					id: o
				}, s.get()), n = s.get();
				for (let e in t) if (!j(n[e], t[e])) return {
					...n,
					...t
				};
			},
			view(e, t, n) {
				let r = g;
				g = n;
				try {
					return s.view(e, t);
				} finally {
					g = r;
				}
			},
			setOptions(t) {
				let n = P(s);
				a = t.id === o ? t : {
					...t,
					id: o
				}, p.sleeping && !e.asleep(a) && S();
				let r = w(a, n), i;
				try {
					for (let e of l) i = e(a, r) ?? i;
					let e = P(s) === n ? r : w(a, P(s));
					e && ee(i, () => s.set(e, !0));
				} finally {}
			},
			startState: (t) => e.state({
				...t,
				id: o
			}),
			follow(e) {
				let t, n, r = (r = P(s), i) => {
					if (i) return w({
						...i,
						id: o
					}, r);
					if (C) return n;
					let a = e();
					return (t?.options !== a || t.state !== r) && (t = {
						options: a,
						state: r
					}, n = w({
						...a,
						id: o
					}, r)), n;
				};
				return s.follow(r), r;
			},
			destroy() {
				C || (C = !0, ce(T), ne(() => c.forEach((e) => e())));
			}
		};
		return ke(T, s), lt(T, m, e), T;
	}, a = (e) => re(() => i(e));
	return Object.defineProperty(a, "name", { value: n }), Object.assign(a, {
		options: e.options,
		slots: t
	});
}
var dt = /* @__PURE__ */ new WeakMap();
function ft(e) {
	let t = dt.get(e);
	if (!t) {
		let { options: n, slots: r = {} } = e;
		t = {
			options: {
				debug: "boolean",
				...n
			},
			slots: Object.fromEntries(Object.entries(r).map(([e, t]) => [e, t.props ?? {}]))
		}, dt.set(e, t);
	}
	return t;
}
var U = (e) => Oe(e), W = /* @__PURE__ */ e(t(), 1);
function pt(e) {
	let t = e;
	return !!(t?.isDefaultPrevented?.() ?? t?.defaultPrevented);
}
function mt(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = ht(i, r) : e === "ref" && i ? t.ref = vt(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), pt(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function ht(e, t) {
	if (typeof e != "function" && typeof t != "function") return {
		...e,
		...t
	};
	let n = (e, t) => typeof e == "function" ? e(t) : e;
	return (r) => ({
		...n(e, r),
		...n(t, r)
	});
}
var gt = /* @__PURE__ */ new WeakMap();
function _t(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function vt(e, t) {
	if (!e || !t) return e ?? t;
	let n = gt.get(e);
	n || gt.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [_t(e, n), _t(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : _t(r ? t : e, null));
	}, n.set(t, r)), r;
}
function G(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) t = n._init(n._payload), n = t;
	return t;
}
function yt(e, t, n, r = {}) {
	if (typeof t.className == "function" && (t = {
		...t,
		className: t.className(r)
	}), typeof t.style == "function" && (t = {
		...t,
		style: t.style(r)
	}), typeof t.children == "function" && (t = {
		...t,
		children: t.children(r)
	}), typeof n == "function") return n(t, r);
	let i = G(n);
	return i ? W.cloneElement(i, mt(t, i.props)) : W.createElement(e, t);
}
// node_modules/@ui-sdk/react/dist/use-primitive.js
var K = n(), bt = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), xt = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ bt("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, St = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), q = /* @__PURE__ */ new Map();
function Ct(e) {
	let t = q.get(e);
	if (t) return t;
	t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e === -1) continue;
		let r = n.slice(0, e).trim();
		t[r.startsWith("--") ? r : r.replace(/-(\w)/g, (e, t) => t.toUpperCase())] = n.slice(e + 1).trim();
	}
	return q.size >= 500 && q.clear(), q.set(e, t), t;
}
var wt = /* @__PURE__ */ Object.assign(/* @__PURE__ */ bt("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), Tt = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys(wt)
};
function Et(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[xt[n] ?? n] = St.has(n) ? !0 : n === "style" ? Ct(r) : r);
	}
	return t;
}
function Dt(e, t) {
	let n = `ui-sdk-${W.useId()}`, r = (r = {}) => ie(() => e({
		...t,
		...r,
		controller: void 0,
		id: n
	})), [i, a] = W.useState(() => r());
	W.useLayoutEffect(() => oe(i), [i]);
	let o = {
		...t,
		id: n
	}, s = jt(t), c = i.get(), l = Mt(s, () => i.preview(o)), u = l && {
		options: o,
		outers: s,
		base: c,
		state: l,
		handed: !1,
		pending: /* @__PURE__ */ new Set()
	};
	W.useLayoutEffect(() => {
		Ot(i, o, u, s);
	});
	let d = W.useRef({
		mounted: 0,
		destroyed: !1
	});
	W.useEffect(() => {
		let n = d.current;
		return n.mounted++, Z.delete(i), zt?.unregister(n), n.destroyed && (n.destroyed = !1, a(r(Ht(e, i, t)))), () => {
			n.mounted--, queueMicrotask(() => {
				if (n.mounted || n.destroyed) return;
				se(i);
				let e = () => {
					n.destroyed = !0, i.destroy();
				};
				Lt.has(i) ? Rt(i) ? Vt(i, e) : e() : zt?.register(n, i, n);
			});
		};
	}, [i]), W.useEffect(() => Se());
	let f = W.useMemo(() => ({
		primitive: e,
		instance: i,
		get state() {
			return It(this);
		},
		get api() {
			return i.api;
		}
	}), [i]);
	if (!u) return f;
	let p = Nt(f, {});
	return J.set(p, u), p;
}
var J = /* @__PURE__ */ new WeakMap(), Y;
function Ot(e, t, n, r) {
	n && (n.handed = !0);
	let i = Y;
	Y = n;
	try {
		Mt(r, () => e.setOptions(t));
	} finally {
		Y = i;
	}
}
var kt = /* @__PURE__ */ new WeakMap();
function At(e, t) {
	return kt.set(t, e), t;
}
function jt(e) {
	let t;
	for (let n in e) {
		let r = kt.get(e[n]);
		r && (t ??= []).push(r);
	}
	return t;
}
function Mt(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => X(t, e);
	}
	return n();
}
function Nt(e, t) {
	let n = Object.defineProperties({}, {
		...Object.getOwnPropertyDescriptors(e),
		...Object.getOwnPropertyDescriptors(t),
		state: {
			get: () => It(n),
			enumerable: !0
		}
	}), r = J.get(e);
	return r && J.set(n, r), n;
}
function Pt(e, t, n) {
	let r = e.instance.part(t, n);
	return X(e, (e) => z(r, r.props, e));
}
function Ft(e, t, n, r = {}) {
	let i = e.instance.part(t, n);
	return X(e, (e) => Gt(i, i.props, r, e));
}
function It(e) {
	let { instance: t } = e, n = t.get(), r = J.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = Mt(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function X(e, t, n) {
	let r = It(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var Lt = /* @__PURE__ */ new WeakMap(), Rt = (e) => !!Lt.get(e)?.isConnected, zt = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), Z = /* @__PURE__ */ new Map(), Bt;
function Vt(e, t) {
	Z.set(e, t), Bt ??= setInterval(() => {
		for (let [e, t] of Z) Rt(e) || (Z.delete(e), t());
		Z.size || (clearInterval(Bt), Bt = void 0);
	}, 1e3);
}
function Ht(e, t, n) {
	let r = ft(e).options, i = t.get(), a = {};
	for (let e in i) {
		let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
		t in r && n[e] === void 0 && (a[t] = i[e]);
	}
	return a;
}
var Ut = /* @__PURE__ */ new WeakMap();
function Wt(e) {
	let t = Ut.get(e);
	if (t) return t;
	let n = Ze(e, Tt), r = !1;
	return t = (e) => {
		if (r = !e, e) return n(e);
		queueMicrotask(() => {
			r && n(null);
		});
	}, Ut.set(e, t), t;
}
function Gt(e, t, n, r) {
	at(e, n.id);
	let i = {};
	for (let [t, n] of Object.entries(We(e))) {
		let e = wt[t];
		e && (i[e] = (e) => {
			n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
		});
	}
	return mt(i, n, Et(Ie(R(e, t, r), (e) => n[xt[e] ?? e] != null)), {
		id: n.id,
		ref: Wt(e)
	});
}
function Kt(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var qt = /* @__PURE__ */ new WeakMap();
function Jt(e, t) {
	for (let n in {
		...e,
		...t
	}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !j(e[n], t[n])) return !0;
	return !1;
}
function Yt(e, t, n, r) {
	let { instance: i } = e, [, a] = W.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = X(e, (t) => ({
		handle: e,
		around: r,
		props: n,
		snapshot: Re(o, n, t),
		read: /* @__PURE__ */ new Set(),
		attrs: R(o, n, t),
		present: z(o, n, t),
		version: U(i)
	}), r), c = new Proxy(s.snapshot, { get(e, t) {
		return typeof t == "string" && s.read.add(t), e[t];
	} }), l = W.useRef(s), u = J.get(e);
	u && !u.handed && u.pending.add(l);
	let d = W.useCallback((e, t = !1) => {
		let n = l.current;
		X(n.handle, (r) => {
			if (n.read.size) {
				let e = Re(o, n.props, r);
				for (let t of n.read) if (!we(e[t], n.snapshot[t])) return n.snapshot = e, !0;
			}
			let a = z(o, n.props, r);
			return a === n.present ? U(i) === n.version && !t ? !1 : (n.version = U(i), a && !Kt(R(o, n.props, r), n.attrs, e ? void 0 : Be(o))) : !0;
		}, n.around) && a();
	}, [i, o]);
	W.useLayoutEffect(() => {
		let e = o.props !== n && Jt(o.props, n);
		Ge(o, n), u?.pending.delete(l), o.el && !Rt(i) && Lt.set(i, o.el), l.current = s, d(!0), e && qt.get(i)?.forEach((e) => e());
	});
	let f = Ve(o, n);
	return W.useLayoutEffect(() => {
		let e = () => d(!0, !0), t = qt.get(i);
		t || qt.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
		let n = Ue(o, () => {
			Y?.pending.has(l) || d(!1);
		}, l.current.props);
		return () => {
			t.delete(e), n();
		};
	}, [
		o,
		f,
		d
	]), c;
}
var Xt = (e) => typeof e == "object" ? e.kind : e, Zt = (e, t) => {
	if (typeof e != "object") return;
	let [n, r = t] = e.from.split(".");
	return {
		slot: n,
		prop: r
	};
}, Q = (e) => e.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase());
function Qt(e, t) {
	let n = {}, r = {};
	for (let i in e) (i in t ? n : r)[i] = e[i];
	return [n, r];
}
var $t = /* @__PURE__ */ new WeakMap();
function $(e) {
	let t = $t.get(e);
	return t || $t.set(e, t = {
		context: W.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), t;
}
function en({ handle: e, children: t }) {
	let { context: n } = $(e.primitive), r = W.useMemo(() => ({
		handle: e,
		around: {}
	}), [e]);
	return /* @__PURE__ */ (0, K.jsx)(n.Provider, {
		value: r,
		children: t
	});
}
function tn(e) {
	return W.useContext($(e).context)?.handle;
}
function nn(e) {
	let t = tn(e);
	if (!t) throw Error(`The ${e.name} parts must be used inside their root.`);
	return t;
}
function rn(e, t, n, r = {}, i = "div") {
	let a = typeof e == "function" ? e : e.primitive, { context: o, provides: s, keyed: c } = $(a), l = W.useContext(o), u = typeof e == "function" ? l?.handle : e;
	if (!u) throw Error(`The ${a.name} ${t} part must be used inside its root.`);
	let { render: d, ...f } = r, p = W.useMemo(() => ({
		handle: u,
		around: {}
	}), [u]), m = l?.handle === u ? l : p, h = c.has(t) ? {
		...n,
		value: n.id
	} : n, g = s.has(t) ? {
		handle: u,
		around: {
			...m.around,
			[t]: h
		},
		shown: {
			...m.shown,
			[t]: n
		}
	} : m, _ = Yt(u, t, n, g.shown), v = u.instance.part(t, n, !0);
	W.useLayoutEffect(() => () => Ze(v, Tt)(null), [v]);
	let y = X(u, (e) => {
		if (!z(v, n, e)) return;
		let t = G(d), r = W.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? f : {
			...f,
			id: r
		};
		return Gt(v, n, i, e);
	}, g.shown), b = y ? yt(i, y, d, _) : null;
	return g === l ? b : /* @__PURE__ */ (0, K.jsx)(o.Provider, {
		value: g,
		children: b
	});
}
function an(e, t) {
	let n = ft(e), { context: r, provides: i, keyed: a } = $(e);
	for (let [e, t] of Object.entries(n.slots)) for (let n in t) {
		let r = Zt(t[n], n);
		r && i.add(r.slot), Xt(t[n]) === "key" && a.add(e);
	}
	let o = Q(e.name ?? ""), s = {};
	function c(r) {
		let [i, a] = Qt(r, n.options), o = Dt(e, i);
		return t.root ? rn(o, "root", ...Qt(a, n.slots.root ?? {}), t.root) : /* @__PURE__ */ (0, K.jsx)(en, {
			handle: o,
			children: r.children
		});
	}
	c.displayName = o, s.Root = c;
	for (let [i, a] of Object.entries(t)) {
		if (i === "root") continue;
		let t = n.slots[i] ?? {}, c = Object.keys(t).filter((e) => Xt(t[e]) === "id"), l = Object.keys(t).find((e) => Xt(t[e]) === "key"), u = (n) => {
			let [s, d] = Qt(n, t);
			n.id !== void 0 && (d.id = n.id);
			for (let e of c) {
				let t = W.useId();
				s[e] ??= t;
			}
			let f = W.useContext(r);
			l && (s.id ??= f?.handle.api?.internal.keyOf(s[l]));
			for (let e in t) {
				let n = t[e], r = Zt(n, e);
				if (!r || s[e] !== void 0) continue;
				let i = f?.around[r.slot];
				if (!i && n.required) throw Error(`<${u.displayName}> must be used inside <${o}${Q(r.slot)}>.`);
				s[e] = i?.[r.prop];
			}
			return rn(e, i, s, d, a);
		};
		u.displayName = o + Q(i), s[Q(i)] = u;
	}
	return s;
}
function on(e, t) {
	return W.useContext($(e).context)?.around[t];
}
function sn(e, t) {
	$(e).provides.add(t);
}
export { xe as A, _ as B, qe as C, De as D, L as E, C as F, c as G, h as H, y as I, d as K, S as L, ye as M, he as N, j as O, D as P, ee as R, Le as S, Ue as T, p as U, g as V, f as W, U as _, At as a, Fe as b, on as c, rn as d, Dt as f, ut as g, G as h, X as i, ve as j, Ee as k, nn as l, yt as m, an as n, sn as o, vt as p, s as q, Pt as r, Ft as s, en as t, tn as u, V as v, B as w, ze as x, R as y, m as z };
