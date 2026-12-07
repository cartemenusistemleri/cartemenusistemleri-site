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
	return w.set(r, n), t ? t.starts.push(() => (se(r), () => D(r))) : !E && typeof document < "u" && se(r), r;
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
function ae(e) {
	T && T.starts.push(e);
}
function oe(e, t) {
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
function se(e) {
	let t = w.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function D(e) {
	let t = w.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
function ce(e) {
	D(e), w.delete(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var le = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), ue = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function de(e, t) {
	e?.[le]?.(t);
}
function fe(e, t) {
	e?.[ue]?.(t);
}
function pe(e, t) {
	let n = e.options().controller, r = !1;
	ae(() => (r = !0, de(n, t), () => {
		r = !1, fe(n, t);
	})), e.onOptions(({ controller: e }) => {
		e !== n && (fe(n, t), n = e, r && de(e, t));
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
var me = /* @__PURE__ */ new WeakMap();
function he(e, t) {
	let n = me.get(e);
	n || me.set(e, n = []), n.push(t);
}
function ge(e, t, n) {
	he(e.store, {
		from: "options",
		keys: t,
		derive: n
	});
}
function _e(e, t, n, { live: r = !0 } = {}) {
	let { store: i } = e;
	he(i, {
		from: "state",
		keys: t,
		derive: n
	}), i.subscribe((e) => {
		if (e && !r) return;
		let t = n(i.get());
		t && i.set(t);
	});
}
function ve(e, t, n, r) {
	let i = me.get(e);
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
var O = /* @__PURE__ */ new Set();
function ye(e) {
	O.add(e), queueMicrotask(() => {
		O.delete(e) && e();
	});
}
function be() {
	for (let e of O) O.delete(e), e();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/store.js
var k = /* @__PURE__ */ new WeakSet();
function A(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || k.has(e) || k.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var xe = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function Se(e, t) {
	return Ce(e, t, void 0);
}
function Ce(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(xe(e) && xe(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			let n = e, r = t;
			if (n.length !== r.length || k.has(n) || k.has(r)) return !1;
			for (let e = 0; e < n.length; e++) if (!Ce(n[e], r[e], i)) return !1;
			return !0;
		}
		let n = e, a = t, o = Object.keys(n);
		if (o.length !== Object.keys(a).length) return !1;
		for (let e of o) if (!(e in a) || !Ce(n[e], a[e], i)) return !1;
		return !0;
	} finally {
		i.length -= 2;
	}
}
function we(e, t) {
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
			for (let t in e) A(n[t], e[t]) || i.push(t);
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
		for (let r in e) if (!A(n[r], e[r])) {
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
	return j.set(f, {
		state: () => n,
		renders: () => r,
		writes: () => i,
		touch: () => m([], n, !1, !1),
		skipping: u
	}), f;
}
var j = /* @__PURE__ */ new WeakMap();
function Te(e, t, n) {
	return Ee(j.get(e).skipping, t, n);
}
function Ee(e, t, n) {
	let r = e.get(t);
	return r || e.set(t, r = /* @__PURE__ */ new Set()), r.add(n), () => {
		r.delete(n), !r.size && e.get(t) === r && e.delete(t);
	};
}
var M = (e) => j.get(e).state(), De = (e) => j.get(e).renders(), Oe = (e, t) => {
	j.set(e, j.get(t));
}, ke = (e) => j.get(e).touch(), N = (e) => e.owner, P = (e) => N(e).slots[e.slot], F = (e, t) => ({
	id: e.id,
	key: e.key,
	props: t,
	api: e.api
}), Ae = (e, t = e.props) => ({
	el: e.el,
	id: e.id,
	key: e.key,
	props: t,
	store: e.store,
	api: e.api
});
function je(e) {
	let { parts: t } = e.owner, n = `${e.slot}:${e.key}`;
	t.has(n) || t.set(n, e), e.leases++;
	let r = !0;
	return () => {
		if (!r || (r = !1, --e.leases)) return;
		let { owner: t } = e;
		t.released.length || queueMicrotask(() => Ne(t)), t.released.push(e);
	};
}
function Me(e) {
	let { owner: t } = e;
	t.released.length || queueMicrotask(() => Ne(t)), t.released.push(e);
}
function Ne(e) {
	for (let t of e.released) {
		let n = `${t.slot}:${t.key}`;
		!t.leases && e.parts.get(n) === t && e.parts.delete(n);
	}
	e.released = [];
}
function I(e, t = e.props, n = e.store.get()) {
	let r = P(e), i = F(e, t), a = r.attrs?.(n, i), o = r.role, s = typeof o == "function" ? o(n, i) : o, { name: c } = N(e), l = {
		"data-slot": e.slot === "root" ? c : `${c}-${e.slot}`,
		...o === void 0 ? void 0 : { role: s },
		...a
	};
	return o !== void 0 && (l.role = s), $e(e, l);
}
var Pe = /* @__PURE__ */ new Set([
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
function Fe(e, t) {
	let n;
	for (let r in e) e[r] !== void 0 && Pe.has(r) && t(r) && ((n ??= { ...e })[r] = void 0);
	return n ?? e;
}
var Ie = (e) => typeof e == "string" && e.split(/\s+/).every((e) => e.startsWith("ui-sdk-"));
function Le(e, t = e.props, n = e.store.get()) {
	return P(e).state?.(n, F(e, t)) ?? {};
}
function L(e, t = e.props, n = e.store.get()) {
	return P(e).present?.(n, F(e, t)) ?? !0;
}
function Re(e, t = e.props) {
	return $e(e, P(e).live?.read(e.store.get(), F(e, t)) ?? {});
}
var ze = (e) => P(e).direct?.names, Be = (e, t = e.props) => P(e).selects?.selection(e, t) ?? "", Ve = {};
function He(e, t, n = e.props) {
	let r = P(e).selects, i = [je(e), r ? r.subscribe(e, t, n) : Te(e.store, Ve, t)];
	return () => i.forEach((e) => e());
}
function Ue(e) {
	let { on: t, press: n } = P(e), r = {};
	for (let n in t) {
		let i = t[n];
		r[n] = (t) => {
			t.defaultPrevented || st(t) || (N(e).sleeping?.wake(), i(t, Ae(e)));
		};
	}
	return typeof n == "function" && !r.click && (r.click = (t) => {
		t.defaultPrevented || (N(e).sleeping?.wake(), n(Ae(e), t));
	}), r;
}
function We(e, t) {
	e.props !== t && (e.props = t, Ge(e));
}
function Ge(e) {
	e.propsListeners?.forEach((e) => e());
}
function Ke(e, t) {
	let n = e.propsListeners ??= /* @__PURE__ */ new Set();
	return n.add(t), () => {
		n.delete(t);
	};
}
var qe = /* @__PURE__ */ new WeakMap();
function Je(e) {
	let t = P(e), n = qe.get(t);
	return n === void 0 && (n = !!t.attrs && "hidden" in t.attrs(e.store.get(), F(e, e.props)), qe.set(t, n)), n;
}
function Ye(e, t, n = { by: "core" }) {
	let a = e, { parts: o } = a.owner, s = `${e.slot}:${e.key}`;
	!e.el && (o.get(s) ?? a) === a && (o.delete(s), o.set(s, a));
	let c = {};
	e.el = t, a.binding = c;
	let l = [je(a)];
	Je(e) && i(t.ownerDocument);
	for (let [i, a] of Object.entries(Ue(e))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(i)) && l.push(r(t, i, a));
	let u = P(e);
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
function Xe(e, t) {
	let n = e;
	if (n.ref) return n.ref;
	let r = null, i = () => {};
	return n.ref = (n) => {
		n !== r && (i(), r = n, i = n ? Ye(e, n, t) : () => {});
	};
}
var Ze = [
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
], Qe = (e) => P(e).attrs?.(e.store.get(), F(e, {
	...e.props,
	id: void 0
})).id;
function $e(e, t) {
	let { owner: n } = e;
	if (!n.named?.size || !Ze.some((e) => t[e])) return t;
	let r = et(n, e.store);
	if (!r.size) return t;
	let i = { ...t };
	for (let e of Ze) {
		let t = i[e];
		t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
	}
	return i;
}
function et(e, t) {
	let n = De(t);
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
	t.unread || (t.unread = /* @__PURE__ */ new Set(), ye(() => rt(t, e.store))), t.unread.add(e);
}
function rt(e, t) {
	let n = e.unread;
	e.unread = void 0;
	let r = e.renamed === !0;
	e.renamed = void 0;
	for (let e of n) r = ot(e, e.el && it(e.el)) || r;
	r && ke(t);
}
var it = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function at(e, t) {
	!e.el && typeof t == "string" && P(e).attrs && ot(e, t) && (N(e).renamed = !0);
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
var R = {}, z = /* @__PURE__ */ new Set(), ct = /* @__PURE__ */ new WeakMap();
function lt(e, t, n) {
	let r, i, a = () => {
		r?.(), r = void 0, i && z.delete(i), i = void 0;
	};
	ae(() => {
		if (R.add) r = R.add(e, t, n);
		else if (typeof document < "u" && (z.add(i = new WeakRef(e)), ct.set(e, () => r = R.add?.(e, t, n)), z.size % 1e3 == 0)) for (let e of z) e.deref() || z.delete(e);
		return a;
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function ut(e) {
	let t = e.slots((e) => e), n = e.name, r = e.label ?? n, i = (i) => {
		let a = i, o = i.id, s = we({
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
			}), n && Me(a);
			else if (n) return a;
			return a.props = t, Ge(a), a;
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
			b = e.api(y), pe(y, b);
		}
		function S() {
			let { sleeping: e } = p;
			if (e) {
				p.sleeping = void 0, oe(T, x);
				for (let t of [...e.binds]) t();
			}
		}
		e.asleep?.(a) ? p.sleeping = {
			wake: S,
			binds: /* @__PURE__ */ new Set()
		} : x();
		let C = !1, w = (t, n) => ve(s, t, e.sync?.(t), n), T = {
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
				for (let e in t) if (!A(n[e], t[e])) return {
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
				let n = M(s);
				a = t.id === o ? t : {
					...t,
					id: o
				}, p.sleeping && !e.asleep(a) && S();
				let r = w(a, n), i;
				try {
					for (let e of l) i = e(a, r) ?? i;
					let e = M(s) === n ? r : w(a, M(s));
					e && ee(i, () => s.set(e, !0));
				} finally {}
			},
			startState: (t) => e.state({
				...t,
				id: o
			}),
			follow(e) {
				let t, n, r = (r = M(s), i) => {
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
		return Oe(T, s), lt(T, m, e), T;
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
var B = (e) => De(e), pt = (e) => `${e[0].toUpperCase()}${e.slice(1)}`, mt = (e, t) => `on${pt(e)}${t}`;
function ht(e, t) {
	let { store: n, options: r } = e, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	return e.onOptions((e, t) => {
		if (!t) return;
		let n;
		for (let [e, r] of i) e in t && (A(t[e], r.value) && (n = r.source), i.delete(e));
		return n;
	}), (s, c, l) => {
		if (o.has(s) && A(o.get(s), c)) return !1;
		let u = (a.get(s) ?? 0) + 1;
		a.set(s, u);
		let d = n.get()[s];
		if (A(d, c)) return !1;
		let { reason: f, event: p } = l, m = C(l, l.source ?? t(f, p));
		m.source;
		let h = r(), g = h[s] !== void 0, _ = o.has(s), v = o.get(s);
		o.set(s, c);
		try {
			ee(m.source, () => {
				let e = mt(s, "Change"), t = h[e];
				typeof t == "function" && t(c, m);
				let r = a.get(s) !== u;
				m.canceled || g || r || n.set({ [s]: c });
			});
		} finally {
			_ ? o.set(s, v) : o.delete(s);
		}
		return !m.canceled && (R.change?.(e.id, s, c, m, d), g && i.set(s, {
			value: c,
			source: m.source
		}), !0);
	};
}
function gt(e, t, n, r) {
	r.source ?? S(r.reason), r.reason;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/modality.js
var _t = "pointer", vt = !1, yt = !1, V = "mouse", bt = !1, xt = () => bt = !1, H = null, St = () => H = null;
function Ct(e) {
	(e.key === "Enter" || e.key === " ") && (H = e.target, setTimeout(St));
}
function wt(e) {
	Ct(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (_t = "keyboard");
}
function Tt(e) {
	if (_t = "pointer", !("pointerType" in e)) {
		bt || (V = "touch");
		return;
	}
	bt = !0, setTimeout(xt);
	let t = e.pointerType;
	V = Dt(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function U() {
	vt || typeof document > "u" || (vt = !0, document.addEventListener("keydown", wt, !0), document.addEventListener("keyup", Ct, !0), document.addEventListener("pointerdown", Tt, !0), document.addEventListener("touchstart", Tt, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function Et() {
	vt || yt || (yt = !0, queueMicrotask(U));
}
function Dt(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
function Ot(e) {
	return e.detail > 0 ? V : H && H.contains(e.target) ? "keyboard" : "virtual";
}
var kt = () => _t === "keyboard" ? "keyboard" : V;
function At(e) {
	if (U(), !e) return kt();
	if (!p(e)) return "programmatic";
	if (e.type.startsWith("key")) return "keyboard";
	if (e.type.startsWith("touch")) return "touch";
	if (e.type === "click") return Ot(e);
	let t = e.pointerType;
	return t === "mouse" || t === "touch" || t === "pen" ? Dt(e) ? "virtual" : t : "button" in e ? V : kt();
}
function jt(e) {
	U();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
function Mt(e) {
	U();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
var Nt = (e) => e === "pointer" || e === "touch" ? "pointer" : "keyboard";
function Pt(e, t, n = () => []) {
	let r = t, i, a = (t) => {
		r = t, e.getAttribute("data-modality") !== t && e.setAttribute("data-modality", t);
	};
	a(t);
	let o = (e) => {
		e.metaKey || e.ctrlKey || /^(Meta|Control|Alt|Shift)$/.test(e.key) || a("keyboard");
	}, s = () => a("pointer"), c = (e) => {
		let t = {
			x: e.clientX,
			y: e.clientY
		}, n = i && Math.hypot(t.x - i.x, t.y - i.y) > 2;
		i = t, n && r !== "pointer" && a("pointer");
	}, l = [e, ...n().filter((e) => !!e)];
	for (let e of l) e.addEventListener("keydown", o, !0);
	return e.addEventListener("pointerdown", s, !0), e.addEventListener("pointermove", c, !0), () => {
		for (let e of l) e.removeEventListener("keydown", o, !0);
		e.removeEventListener("pointerdown", s, !0), e.removeEventListener("pointermove", c, !0), e.removeAttribute("data-modality");
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/input-source.js
var Ft = (e, t) => S(e, t && (() => At(t)));
function It() {
	return Et(), Ft;
}
function Lt(e, t = It()) {
	return ht(e, t);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/attrs.js
function Rt(e) {
	return {
		"data-open": e ? "" : void 0,
		"data-closed": e ? void 0 : ""
	};
}
function zt(e) {
	return {
		"data-checked": e === !0 ? "" : void 0,
		"data-unchecked": e === !1 ? "" : void 0,
		"data-indeterminate": e === "indeterminate" ? "" : void 0
	};
}
function Bt(e) {
	return e.replace(/[\s%]/g, encodeURIComponent);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/presence.js
var W = /* @__PURE__ */ new WeakMap();
function Vt(e, t) {
	W.get(e)?.();
	let n = e.getAnimations?.({ subtree: !0 }).filter(Ht), r = n?.every((t) => G(t) !== e);
	if (e.setAttribute("data-starting-style", ""), n && r) for (let t of e.getAnimations({ subtree: !0 })) Ht(t) && !n.some((e) => Ut(t, e)) && t.finish();
	let i, a, o = requestAnimationFrame(() => a = setTimeout(() => {
		e.removeAttribute("data-starting-style"), t && (i = Jt(e, t));
	}));
	return () => {
		cancelAnimationFrame(o), clearTimeout(a), i?.(), e.removeAttribute("data-starting-style");
	};
}
var Ht = (e) => "transitionProperty" in e, G = (e) => e.effect?.target, Ut = (e, t) => G(e) === G(t) && e.transitionProperty === t.transitionProperty;
function Wt(e) {
	return e.split(",").map((e) => {
		let t = parseFloat(e) || 0;
		return e.trim().endsWith("ms") ? t / 1e3 : t;
	});
}
function Gt(e) {
	return Math.max(Kt(getComputedStyle(e)), Kt(getComputedStyle(e, "::backdrop")));
}
function Kt(e) {
	let t = (e, t, n = "1") => {
		let r = Wt(e), i = Wt(t), a = n.split(",").map((e) => e.trim() === "infinite" ? 1 : parseFloat(e) || 1);
		return r.map((e, t) => (e * (a[t % a.length] ?? 1) + (i[t % i.length] ?? 0)) * 1e3);
	};
	return Math.max(0, ...t(e.transitionDuration, e.transitionDelay), ...t(e.animationDuration, e.animationDelay, e.animationIterationCount));
}
function qt(e) {
	let t = 0;
	for (let n of e) {
		let e = n.effect?.getComputedTiming(), r = Number(e?.endTime);
		e && Number.isFinite(r) && (t = Math.max(t, r - (Number(e.localTime) || 0)));
	}
	return t;
}
function Jt(e, t) {
	let n = !1, r = e.getAnimations({ subtree: !0 }), i = () => {
		n || (n = !0, clearTimeout(a), t());
	}, a = r.length ? setTimeout(i, Math.max(Gt(e), qt(r)) + 50) : void 0;
	return r.length ? Promise.allSettled(r.map((e) => e.finished)).then(i) : _(i), () => {
		n = !0, clearTimeout(a);
	};
}
function Yt(e, t) {
	e.toggleAttribute("data-open", t), e.toggleAttribute("data-closed", !t);
}
function Xt(e, t) {
	W.get(e)?.(), e.removeAttribute("data-starting-style"), e.setAttribute("data-ending-style", "");
	let n = e.hasAttribute("inert");
	e.setAttribute("inert", "");
	let r = e.ownerDocument?.defaultView?.MutationObserver, i = !1, a = r && new r(() => i = !0);
	a?.observe(e, { attributeFilter: ["inert"] });
	let o = 0, s = () => {
		cancelAnimationFrame(o), W.delete(e), e.removeAttribute("data-ending-style"), i ||= !!a?.takeRecords().length, a?.disconnect(), i || e.toggleAttribute("inert", n);
	}, c = !1, l = Jt(e, () => {
		if (!c) return s(), t();
		W.set(e, s), o = requestAnimationFrame(() => {
			o = requestAnimationFrame(s);
		}), t();
	});
	return c = !0, () => {
		l(), s();
	};
}
// node_modules/@ui-sdk/react/dist/render-element.js
var K = /* @__PURE__ */ e(t(), 1);
function Zt(e) {
	let t = e;
	return !!(t?.isDefaultPrevented?.() ?? t?.defaultPrevented);
}
function Qt(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = $t(i, r) : e === "ref" && i ? t.ref = nn(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), Zt(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function $t(e, t) {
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
var en = /* @__PURE__ */ new WeakMap();
function tn(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function nn(e, t) {
	if (!e || !t) return e ?? t;
	let n = en.get(e);
	n || en.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [tn(e, n), tn(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : tn(r ? t : e, null));
	}, n.set(t, r)), r;
}
function rn(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) t = n._init(n._payload), n = t;
	return t;
}
function an(e, t, n, r = {}) {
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
	let i = rn(n);
	return i ? K.cloneElement(i, Qt(t, i.props)) : K.createElement(e, t);
}
// node_modules/@ui-sdk/react/dist/use-primitive.js
var on = n(), sn = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), cn = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ sn("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, ln = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), q = /* @__PURE__ */ new Map();
function un(e) {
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
var dn = /* @__PURE__ */ Object.assign(/* @__PURE__ */ sn("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), fn = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys(dn)
};
function pn(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[cn[n] ?? n] = ln.has(n) ? !0 : n === "style" ? un(r) : r);
	}
	return t;
}
function mn(e, t) {
	let n = `ui-sdk-${K.useId()}`, r = (r = {}) => ie(() => e({
		...t,
		...r,
		controller: void 0,
		id: n
	})), [i, a] = K.useState(() => r());
	K.useLayoutEffect(() => se(i), [i]);
	let o = {
		...t,
		id: n
	}, s = vn(t), c = i.get(), l = yn(s, () => i.preview(o)), u = l && {
		options: o,
		outers: s,
		base: c,
		state: l,
		handed: !1,
		pending: /* @__PURE__ */ new Set()
	};
	K.useLayoutEffect(() => {
		hn(i, o, u, s);
	});
	let d = K.useRef({
		mounted: 0,
		destroyed: !1
	});
	K.useEffect(() => {
		let n = d.current;
		return n.mounted++, Z.delete(i), En?.unregister(n), n.destroyed && (n.destroyed = !1, a(r(kn(e, i, t)))), () => {
			n.mounted--, queueMicrotask(() => {
				if (n.mounted || n.destroyed) return;
				D(i);
				let e = () => {
					n.destroyed = !0, i.destroy();
				};
				wn.has(i) ? Tn(i) ? On(i, e) : e() : En?.register(n, i, n);
			});
		};
	}, [i]), K.useEffect(() => be());
	let f = K.useMemo(() => ({
		primitive: e,
		instance: i,
		get state() {
			return Cn(this);
		},
		get api() {
			return i.api;
		}
	}), [i]);
	if (!u) return f;
	let p = bn(f, {});
	return J.set(p, u), p;
}
var J = /* @__PURE__ */ new WeakMap(), Y;
function hn(e, t, n, r) {
	n && (n.handed = !0);
	let i = Y;
	Y = n;
	try {
		yn(r, () => e.setOptions(t));
	} finally {
		Y = i;
	}
}
var gn = /* @__PURE__ */ new WeakMap();
function _n(e, t) {
	return gn.set(t, e), t;
}
function vn(e) {
	let t;
	for (let n in e) {
		let r = gn.get(e[n]);
		r && (t ??= []).push(r);
	}
	return t;
}
function yn(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => X(t, e);
	}
	return n();
}
function bn(e, t) {
	let n = Object.defineProperties({}, {
		...Object.getOwnPropertyDescriptors(e),
		...Object.getOwnPropertyDescriptors(t),
		state: {
			get: () => Cn(n),
			enumerable: !0
		}
	}), r = J.get(e);
	return r && J.set(n, r), n;
}
function xn(e, t, n) {
	let r = e.instance.part(t, n);
	return X(e, (e) => L(r, r.props, e));
}
function Sn(e, t, n, r = {}) {
	let i = e.instance.part(t, n);
	return X(e, (e) => Mn(i, i.props, r, e));
}
function Cn(e) {
	let { instance: t } = e, n = t.get(), r = J.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = yn(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function X(e, t, n) {
	let r = Cn(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var wn = /* @__PURE__ */ new WeakMap(), Tn = (e) => !!wn.get(e)?.isConnected, En = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), Z = /* @__PURE__ */ new Map(), Dn;
function On(e, t) {
	Z.set(e, t), Dn ??= setInterval(() => {
		for (let [e, t] of Z) Tn(e) || (Z.delete(e), t());
		Z.size || (clearInterval(Dn), Dn = void 0);
	}, 1e3);
}
function kn(e, t, n) {
	let r = ft(e).options, i = t.get(), a = {};
	for (let e in i) {
		let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
		t in r && n[e] === void 0 && (a[t] = i[e]);
	}
	return a;
}
var An = /* @__PURE__ */ new WeakMap();
function jn(e) {
	let t = An.get(e);
	if (t) return t;
	let n = Xe(e, fn), r = !1;
	return t = (e) => {
		if (r = !e, e) return n(e);
		queueMicrotask(() => {
			r && n(null);
		});
	}, An.set(e, t), t;
}
function Mn(e, t, n, r) {
	at(e, n.id);
	let i = {};
	for (let [t, n] of Object.entries(Ue(e))) {
		let e = dn[t];
		e && (i[e] = (e) => {
			n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
		});
	}
	return Qt(i, n, pn(Fe(I(e, t, r), (e) => n[cn[e] ?? e] != null)), {
		id: n.id,
		ref: jn(e)
	});
}
function Nn(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var Pn = /* @__PURE__ */ new WeakMap();
function Fn(e, t) {
	for (let n in {
		...e,
		...t
	}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !A(e[n], t[n])) return !0;
	return !1;
}
function In(e, t, n, r) {
	let { instance: i } = e, [, a] = K.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = X(e, (t) => ({
		handle: e,
		around: r,
		props: n,
		snapshot: Le(o, n, t),
		read: /* @__PURE__ */ new Set(),
		attrs: I(o, n, t),
		present: L(o, n, t),
		version: B(i)
	}), r), c = new Proxy(s.snapshot, { get(e, t) {
		return typeof t == "string" && s.read.add(t), e[t];
	} }), l = K.useRef(s), u = J.get(e);
	u && !u.handed && u.pending.add(l);
	let d = K.useCallback((e, t = !1) => {
		let n = l.current;
		X(n.handle, (r) => {
			if (n.read.size) {
				let e = Le(o, n.props, r);
				for (let t of n.read) if (!Se(e[t], n.snapshot[t])) return n.snapshot = e, !0;
			}
			let a = L(o, n.props, r);
			return a === n.present ? B(i) === n.version && !t ? !1 : (n.version = B(i), a && !Nn(I(o, n.props, r), n.attrs, e ? void 0 : ze(o))) : !0;
		}, n.around) && a();
	}, [i, o]);
	K.useLayoutEffect(() => {
		let e = o.props !== n && Fn(o.props, n);
		We(o, n), u?.pending.delete(l), o.el && !Tn(i) && wn.set(i, o.el), l.current = s, d(!0), e && Pn.get(i)?.forEach((e) => e());
	});
	let f = Be(o, n);
	return K.useLayoutEffect(() => {
		let e = () => d(!0, !0), t = Pn.get(i);
		t || Pn.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
		let n = He(o, () => {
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
var Ln = (e) => typeof e == "object" ? e.kind : e, Rn = (e, t) => {
	if (typeof e != "object") return;
	let [n, r = t] = e.from.split(".");
	return {
		slot: n,
		prop: r
	};
}, Q = (e) => e.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase());
function zn(e, t) {
	let n = {}, r = {};
	for (let i in e) (i in t ? n : r)[i] = e[i];
	return [n, r];
}
var Bn = /* @__PURE__ */ new WeakMap();
function $(e) {
	let t = Bn.get(e);
	return t || Bn.set(e, t = {
		context: K.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), t;
}
function Vn({ handle: e, children: t }) {
	let { context: n } = $(e.primitive), r = K.useMemo(() => ({
		handle: e,
		around: {}
	}), [e]);
	return /* @__PURE__ */ (0, on.jsx)(n.Provider, {
		value: r,
		children: t
	});
}
function Hn(e) {
	return K.useContext($(e).context)?.handle;
}
function Un(e) {
	let t = Hn(e);
	if (!t) throw Error(`The ${e.name} parts must be used inside their root.`);
	return t;
}
function Wn(e, t, n, r = {}, i = "div") {
	let a = typeof e == "function" ? e : e.primitive, { context: o, provides: s, keyed: c } = $(a), l = K.useContext(o), u = typeof e == "function" ? l?.handle : e;
	if (!u) throw Error(`The ${a.name} ${t} part must be used inside its root.`);
	let { render: d, ...f } = r, p = K.useMemo(() => ({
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
	} : m, _ = In(u, t, n, g.shown), v = u.instance.part(t, n, !0);
	K.useLayoutEffect(() => () => Xe(v, fn)(null), [v]);
	let y = X(u, (e) => {
		if (!L(v, n, e)) return;
		let t = rn(d), r = K.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? f : {
			...f,
			id: r
		};
		return Mn(v, n, i, e);
	}, g.shown), b = y ? an(i, y, d, _) : null;
	return g === l ? b : /* @__PURE__ */ (0, on.jsx)(o.Provider, {
		value: g,
		children: b
	});
}
function Gn(e, t) {
	let n = ft(e), { context: r, provides: i, keyed: a } = $(e);
	for (let [e, t] of Object.entries(n.slots)) for (let n in t) {
		let r = Rn(t[n], n);
		r && i.add(r.slot), Ln(t[n]) === "key" && a.add(e);
	}
	let o = Q(e.name ?? ""), s = {};
	function c(r) {
		let [i, a] = zn(r, n.options), o = mn(e, i);
		return t.root ? Wn(o, "root", ...zn(a, n.slots.root ?? {}), t.root) : /* @__PURE__ */ (0, on.jsx)(Vn, {
			handle: o,
			children: r.children
		});
	}
	c.displayName = o, s.Root = c;
	for (let [i, a] of Object.entries(t)) {
		if (i === "root") continue;
		let t = n.slots[i] ?? {}, c = Object.keys(t).filter((e) => Ln(t[e]) === "id"), l = Object.keys(t).find((e) => Ln(t[e]) === "key"), u = (n) => {
			let [s, d] = zn(n, t);
			n.id !== void 0 && (d.id = n.id);
			for (let e of c) {
				let t = K.useId();
				s[e] ??= t;
			}
			let f = K.useContext(r);
			l && (s.id ??= f?.handle.api?.internal.keyOf(s[l]));
			for (let e in t) {
				let n = t[e], r = Rn(n, e);
				if (!r || s[e] !== void 0) continue;
				let i = f?.around[r.slot];
				if (!i && n.required) throw Error(`<${u.displayName}> must be used inside <${o}${Q(r.slot)}>.`);
				s[e] = i?.[r.prop];
			}
			return Wn(e, i, s, d, a);
		};
		u.displayName = o + Q(i), s[Q(i)] = u;
	}
	return s;
}
function Kn(e, t) {
	return K.useContext($(e).context)?.around[t];
}
function qn(e, t) {
	$(e).provides.add(t);
}
export { g as $, Pt as A, He as B, Lt as C, jt as D, Mt as E, Pe as F, ye as G, Ee as H, Re as I, ae as J, ge as K, Ie as L, ut as M, B as N, At as O, I as P, m as Q, Ke as R, Ft as S, Nt as T, A as U, F as V, Te as W, y as X, C as Y, ee as Z, Xt as _, _n as a, s as at, Bt as b, Kn as c, Wn as d, h as et, mn as f, Vt as g, rn as h, X as i, d as it, gt as j, Et as k, Un as l, an as m, Gn as n, f as nt, qn as o, nn as p, _e as q, xn as r, c as rt, Sn as s, Vn as t, p as tt, Hn as u, Yt as v, It as w, Rt as x, zt as y, Ze as z };
