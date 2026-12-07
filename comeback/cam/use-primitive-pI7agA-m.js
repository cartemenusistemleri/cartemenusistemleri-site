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
function ee(e) {
	e();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/details.js
var _ = [
	"escape-key",
	"outside-press",
	"focus-out",
	"window-blur",
	"back",
	"swipe"
];
function v(e) {
	return _.includes(e);
}
var y = /* @__PURE__ */ new Set([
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
]), b;
function x(e, t) {
	if (b === "agent") return b;
	if (y.has(e)) return "programmatic";
	if (t) {
		let e = t();
		return e === "programmatic" && b ? b : e;
	}
	return b ?? "programmatic";
}
function te(e, t) {
	let n = b;
	b = e;
	try {
		return t();
	} finally {
		b = n;
	}
}
function S(e, t, n = !0) {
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
var C = /* @__PURE__ */ new WeakMap(), w, T = !1, ne = 0;
function re(e) {
	ne++;
	try {
		e();
	} finally {
		ne--;
	}
}
function ie(e) {
	let t = w, n = { starts: [] };
	w = n;
	let r;
	try {
		r = e();
	} finally {
		w = t;
	}
	return C.set(r, n), t ? t.starts.push(() => (ce(r), () => le(r))) : !T && typeof document < "u" && ce(r), r;
}
function ae(e) {
	let t = T;
	T = !0;
	try {
		return e();
	} finally {
		T = t;
	}
}
function oe(e) {
	w && w.starts.push(e);
}
function se(e, t) {
	let n = w, r = { starts: [] };
	w = r;
	try {
		t();
	} finally {
		w = n;
	}
	let i = C.get(e);
	if (i) {
		i.starts.push(...r.starts);
		for (let e of i.stops ? r.starts : []) {
			let t = e();
			t && i.stops.push(t);
		}
	}
}
function ce(e) {
	let t = C.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function le(e) {
	let t = C.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
function ue(e) {
	le(e), C.delete(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var de = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), fe = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function pe(e, t) {
	e?.[de]?.(t);
}
function me(e, t) {
	e?.[fe]?.(t);
}
function he(e, t) {
	let n = e.options().controller, r = !1;
	oe(() => (r = !0, pe(n, t), () => {
		r = !1, me(n, t);
	})), e.onOptions(({ controller: e }) => {
		e !== n && (me(n, t), n = e, r && pe(e, t));
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
var E = /* @__PURE__ */ new WeakMap();
function ge(e, t) {
	let n = E.get(e);
	n || E.set(e, n = []), n.push(t);
}
function _e(e, t, n) {
	ge(e.store, {
		from: "options",
		keys: t,
		derive: n
	});
}
function ve(e, t, n, { live: r = !0 } = {}) {
	let { store: i } = e;
	ge(i, {
		from: "state",
		keys: t,
		derive: n
	}), i.subscribe((e) => {
		if (e && !r) return;
		let t = n(i.get());
		t && i.set(t);
	});
}
function ye(e, t, n, r) {
	let i = E.get(e);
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
var D = /* @__PURE__ */ new Set();
function be(e) {
	D.add(e), queueMicrotask(() => {
		D.delete(e) && e();
	});
}
function xe() {
	for (let e of D) D.delete(e), e();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/store.js
var O = /* @__PURE__ */ new WeakSet();
function k(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || O.has(e) || O.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var Se = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function Ce(e, t) {
	return A(e, t, void 0);
}
function A(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(Se(e) && Se(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			let n = e, r = t;
			if (n.length !== r.length || O.has(n) || O.has(r)) return !1;
			for (let e = 0; e < n.length; e++) if (!A(n[e], r[e], i)) return !1;
			return !0;
		}
		let n = e, a = t, o = Object.keys(n);
		if (o.length !== Object.keys(a).length) return !1;
		for (let e of o) if (!(e in a) || !A(n[e], a[e], i)) return !1;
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
			for (let t in e) k(n[t], e[t]) || i.push(t);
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
		for (let r in e) if (!k(n[r], e[r])) {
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
	return o !== void 0 && (l.role = s), Qe(e, l);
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
	return Qe(e, P(e).live?.read(e.store.get(), F(e, t)) ?? {});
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
			t.defaultPrevented || at(t) || (N(e).sleeping?.wake(), i(t, Ae(e)));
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
	return p && u.bind ? (p.binds.add(f), l.push(() => p.binds.delete(f))) : f(), u.attrs && typeof MutationObserver < "u" && l.push(et(a, t)), () => {
		l.forEach((e) => e()), a.binding === c && (e.el = a.binding = void 0, a.own !== void 0 && z(a));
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
var R = [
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
], Ze = (e) => P(e).attrs?.(e.store.get(), F(e, {
	...e.props,
	id: void 0
})).id;
function Qe(e, t) {
	let { owner: n } = e;
	if (!n.named?.size || !R.some((e) => t[e])) return t;
	let r = $e(n, e.store);
	if (!r.size) return t;
	let i = { ...t };
	for (let e of R) {
		let t = i[e];
		t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
	}
	return i;
}
function $e(e, t) {
	let n = De(t);
	if (e.aliases?.version === n) return e.aliases.map;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.named) {
		let e = Ze(t);
		e !== void 0 && e !== t.own && r.set(e, t.own);
	}
	return e.aliases = {
		version: n,
		map: r
	}, r;
}
function et(e, t) {
	(t.hasAttribute("id") || e.own !== void 0) && z(e);
	let n = new MutationObserver(() => z(e));
	return n.observe(t, { attributeFilter: ["id"] }), () => n.disconnect();
}
function z(e) {
	let { owner: t } = e;
	t.unread || (t.unread = /* @__PURE__ */ new Set(), be(() => tt(t, e.store))), t.unread.add(e);
}
function tt(e, t) {
	let n = e.unread;
	e.unread = void 0;
	let r = e.renamed === !0;
	e.renamed = void 0;
	for (let e of n) r = it(e, e.el && nt(e.el)) || r;
	r && ke(t);
}
var nt = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function rt(e, t) {
	!e.el && typeof t == "string" && P(e).attrs && it(e, t) && (N(e).renamed = !0);
}
function it(e, t) {
	let n = Ze(e), r = t && t !== n ? t : void 0;
	if (r === e.own) return !1;
	let { owner: i } = e;
	return e.own = r, i.named ??= /* @__PURE__ */ new Set(), r === void 0 ? i.named.delete(e) : i.named.add(e), i.aliases = void 0, n !== void 0;
}
function at(e) {
	return (e.type === "keydown" || e.type === "keyup") && a(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/watchers.js
var B = {}, V = /* @__PURE__ */ new Set(), ot = /* @__PURE__ */ new WeakMap();
function st(e, t, n) {
	let r, i, a = () => {
		r?.(), r = void 0, i && V.delete(i), i = void 0;
	};
	oe(() => {
		if (B.add) r = B.add(e, t, n);
		else if (typeof document < "u" && (V.add(i = new WeakRef(e)), ot.set(e, () => r = B.add?.(e, t, n)), V.size % 1e3 == 0)) for (let e of V) e.deref() || V.delete(e);
		return a;
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function ct(e) {
	let t = e.slots((e) => e), n = e.name, r = e.label ?? n, i = (i) => {
		let a = i, o = i.id, s = we({
			...e.state(a),
			...e.sync?.(a)
		}, e.live ?? []), c = [], l = [], u = Object.create(t), d = /* @__PURE__ */ new Set();
		function f(e) {
			d.has(e) || (d.add(e), Object.assign(u, e.slots), x(), e.extend?.(y));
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
		function ee(e, t = {}, n = !1) {
			let r = h(t), i = `${e}:${r}`, a = m.get(i);
			if (!a) m.set(i, a = {
				slot: e,
				key: r,
				id: o,
				get api() {
					return y;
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
		function _(e, t) {
			if (t === void 0) {
				for (let t of m.values()) if (t.slot === e && t.el?.isConnected) return t.el;
				return;
			}
			let n = m.get(`${e}:${t}`)?.el;
			return n?.isConnected ? n : void 0;
		}
		let v = {
			id: o,
			label: r,
			store: s,
			options: () => a,
			onOptions: (e) => l.push(e),
			onDestroy: (e) => c.push(e),
			parts: () => m.values(),
			element: _,
			props: (e, t = "") => {
				let n = g?.[e];
				return n && h(n) === t ? n : m.get(`${e}:${t}`)?.props;
			}
		}, y;
		function b() {
			y = e.api(v), he(v, y);
		}
		function x() {
			let { sleeping: e } = p;
			if (e) {
				p.sleeping = void 0, se(w, b);
				for (let t of [...e.binds]) t();
			}
		}
		e.asleep?.(a) ? p.sleeping = {
			wake: x,
			binds: /* @__PURE__ */ new Set()
		} : b();
		let S = !1, C = (t, n) => ye(s, t, e.sync?.(t), n), w = {
			types: void 0,
			name: n,
			id: o,
			get: s.get,
			subscribe: s.subscribe,
			get api() {
				return x(), y;
			},
			part: ee,
			use: f,
			preview(e) {
				let t = C({
					...e,
					id: o
				}, s.get()), n = s.get();
				for (let e in t) if (!k(n[e], t[e])) return {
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
				}, p.sleeping && !e.asleep(a) && x();
				let r = C(a, n), i;
				try {
					for (let e of l) i = e(a, r) ?? i;
					let e = M(s) === n ? r : C(a, M(s));
					e && te(i, () => s.set(e, !0));
				} finally {}
			},
			startState: (t) => e.state({
				...t,
				id: o
			}),
			follow(e) {
				let t, n, r = (r = M(s), i) => {
					if (i) return C({
						...i,
						id: o
					}, r);
					if (S) return n;
					let a = e();
					return (t?.options !== a || t.state !== r) && (t = {
						options: a,
						state: r
					}, n = C({
						...a,
						id: o
					}, r)), n;
				};
				return s.follow(r), r;
			},
			destroy() {
				S || (S = !0, ue(w), re(() => c.forEach((e) => e())));
			}
		};
		return Oe(w, s), st(w, m, e), w;
	}, a = (e) => ie(() => i(e));
	return Object.defineProperty(a, "name", { value: n }), Object.assign(a, {
		options: e.options,
		slots: t
	});
}
var lt = /* @__PURE__ */ new WeakMap();
function ut(e) {
	let t = lt.get(e);
	if (!t) {
		let { options: n, slots: r = {} } = e;
		t = {
			options: {
				debug: "boolean",
				...n
			},
			slots: Object.fromEntries(Object.entries(r).map(([e, t]) => [e, t.props ?? {}]))
		}, lt.set(e, t);
	}
	return t;
}
var H = (e) => De(e), U = /* @__PURE__ */ e(t(), 1);
function dt(e) {
	let t = e;
	return !!(t?.isDefaultPrevented?.() ?? t?.defaultPrevented);
}
function ft(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = pt(i, r) : e === "ref" && i ? t.ref = gt(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), dt(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function pt(e, t) {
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
var mt = /* @__PURE__ */ new WeakMap();
function ht(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function gt(e, t) {
	if (!e || !t) return e ?? t;
	let n = mt.get(e);
	n || mt.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [ht(e, n), ht(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : ht(r ? t : e, null));
	}, n.set(t, r)), r;
}
function _t(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) t = n._init(n._payload), n = t;
	return t;
}
function vt(e, t, n, r = {}) {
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
	let i = _t(n);
	return i ? U.cloneElement(i, ft(t, i.props)) : U.createElement(e, t);
}
// node_modules/@ui-sdk/react/dist/use-primitive.js
var W = n(), yt = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), bt = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ yt("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, xt = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), G = /* @__PURE__ */ new Map();
function St(e) {
	let t = G.get(e);
	if (t) return t;
	t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e === -1) continue;
		let r = n.slice(0, e).trim();
		t[r.startsWith("--") ? r : r.replace(/-(\w)/g, (e, t) => t.toUpperCase())] = n.slice(e + 1).trim();
	}
	return G.size >= 500 && G.clear(), G.set(e, t), t;
}
var Ct = /* @__PURE__ */ Object.assign(/* @__PURE__ */ yt("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), wt = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys(Ct)
};
function Tt(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[bt[n] ?? n] = xt.has(n) ? !0 : n === "style" ? St(r) : r);
	}
	return t;
}
function Et(e, t) {
	let n = `ui-sdk-${U.useId()}`, r = (r = {}) => ae(() => e({
		...t,
		...r,
		controller: void 0,
		id: n
	})), [i, a] = U.useState(() => r());
	U.useLayoutEffect(() => ce(i), [i]);
	let o = {
		...t,
		id: n
	}, s = At(t), c = i.get(), l = J(s, () => i.preview(o)), u = l && {
		options: o,
		outers: s,
		base: c,
		state: l,
		handed: !1,
		pending: /* @__PURE__ */ new Set()
	};
	U.useLayoutEffect(() => {
		Dt(i, o, u, s);
	});
	let d = U.useRef({
		mounted: 0,
		destroyed: !1
	});
	U.useEffect(() => {
		let n = d.current;
		return n.mounted++, Z.delete(i), It?.unregister(n), n.destroyed && (n.destroyed = !1, a(r(zt(e, i, t)))), () => {
			n.mounted--, queueMicrotask(() => {
				if (n.mounted || n.destroyed) return;
				le(i);
				let e = () => {
					n.destroyed = !0, i.destroy();
				};
				X.has(i) ? Ft(i) ? Rt(i, e) : e() : It?.register(n, i, n);
			});
		};
	}, [i]), U.useEffect(() => xe());
	let f = U.useMemo(() => ({
		primitive: e,
		instance: i,
		get state() {
			return Pt(this);
		},
		get api() {
			return i.api;
		}
	}), [i]);
	if (!u) return f;
	let p = jt(f, {});
	return K.set(p, u), p;
}
var K = /* @__PURE__ */ new WeakMap(), q;
function Dt(e, t, n, r) {
	n && (n.handed = !0);
	let i = q;
	q = n;
	try {
		J(r, () => e.setOptions(t));
	} finally {
		q = i;
	}
}
var Ot = /* @__PURE__ */ new WeakMap();
function kt(e, t) {
	return Ot.set(t, e), t;
}
function At(e) {
	let t;
	for (let n in e) {
		let r = Ot.get(e[n]);
		r && (t ??= []).push(r);
	}
	return t;
}
function J(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => Y(t, e);
	}
	return n();
}
function jt(e, t) {
	let n = Object.defineProperties({}, {
		...Object.getOwnPropertyDescriptors(e),
		...Object.getOwnPropertyDescriptors(t),
		state: {
			get: () => Pt(n),
			enumerable: !0
		}
	}), r = K.get(e);
	return r && K.set(n, r), n;
}
function Mt(e, t, n) {
	let r = e.instance.part(t, n);
	return Y(e, (e) => L(r, r.props, e));
}
function Nt(e, t, n, r = {}) {
	let i = e.instance.part(t, n);
	return Y(e, (e) => Ht(i, i.props, r, e));
}
function Pt(e) {
	let { instance: t } = e, n = t.get(), r = K.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = J(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function Y(e, t, n) {
	let r = Pt(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var X = /* @__PURE__ */ new WeakMap(), Ft = (e) => !!X.get(e)?.isConnected, It = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), Z = /* @__PURE__ */ new Map(), Lt;
function Rt(e, t) {
	Z.set(e, t), Lt ??= setInterval(() => {
		for (let [e, t] of Z) Ft(e) || (Z.delete(e), t());
		Z.size || (clearInterval(Lt), Lt = void 0);
	}, 1e3);
}
function zt(e, t, n) {
	let r = ut(e).options, i = t.get(), a = {};
	for (let e in i) {
		let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
		t in r && n[e] === void 0 && (a[t] = i[e]);
	}
	return a;
}
var Bt = /* @__PURE__ */ new WeakMap();
function Vt(e) {
	let t = Bt.get(e);
	if (t) return t;
	let n = Xe(e, wt), r = !1;
	return t = (e) => {
		if (r = !e, e) return n(e);
		queueMicrotask(() => {
			r && n(null);
		});
	}, Bt.set(e, t), t;
}
function Ht(e, t, n, r) {
	rt(e, n.id);
	let i = {};
	for (let [t, n] of Object.entries(Ue(e))) {
		let e = Ct[t];
		e && (i[e] = (e) => {
			n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
		});
	}
	return ft(i, n, Tt(Fe(I(e, t, r), (e) => n[bt[e] ?? e] != null)), {
		id: n.id,
		ref: Vt(e)
	});
}
function Ut(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var Wt = /* @__PURE__ */ new WeakMap();
function Gt(e, t) {
	for (let n in {
		...e,
		...t
	}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !k(e[n], t[n])) return !0;
	return !1;
}
function Kt(e, t, n, r) {
	let { instance: i } = e, [, a] = U.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = Y(e, (t) => ({
		handle: e,
		around: r,
		props: n,
		snapshot: Le(o, n, t),
		read: /* @__PURE__ */ new Set(),
		attrs: I(o, n, t),
		present: L(o, n, t),
		version: H(i)
	}), r), c = new Proxy(s.snapshot, { get(e, t) {
		return typeof t == "string" && s.read.add(t), e[t];
	} }), l = U.useRef(s), u = K.get(e);
	u && !u.handed && u.pending.add(l);
	let d = U.useCallback((e, t = !1) => {
		let n = l.current;
		Y(n.handle, (r) => {
			if (n.read.size) {
				let e = Le(o, n.props, r);
				for (let t of n.read) if (!Ce(e[t], n.snapshot[t])) return n.snapshot = e, !0;
			}
			let a = L(o, n.props, r);
			return a === n.present ? H(i) === n.version && !t ? !1 : (n.version = H(i), a && !Ut(I(o, n.props, r), n.attrs, e ? void 0 : ze(o))) : !0;
		}, n.around) && a();
	}, [i, o]);
	U.useLayoutEffect(() => {
		let e = o.props !== n && Gt(o.props, n);
		We(o, n), u?.pending.delete(l), o.el && !Ft(i) && X.set(i, o.el), l.current = s, d(!0), e && Wt.get(i)?.forEach((e) => e());
	});
	let f = Be(o, n);
	return U.useLayoutEffect(() => {
		let e = () => d(!0, !0), t = Wt.get(i);
		t || Wt.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
		let n = He(o, () => {
			q?.pending.has(l) || d(!1);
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
var qt = (e) => typeof e == "object" ? e.kind : e, Jt = (e, t) => {
	if (typeof e != "object") return;
	let [n, r = t] = e.from.split(".");
	return {
		slot: n,
		prop: r
	};
}, Q = (e) => e.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase());
function Yt(e, t) {
	let n = {}, r = {};
	for (let i in e) (i in t ? n : r)[i] = e[i];
	return [n, r];
}
var Xt = /* @__PURE__ */ new WeakMap();
function $(e) {
	let t = Xt.get(e);
	return t || Xt.set(e, t = {
		context: U.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), t;
}
function Zt({ handle: e, children: t }) {
	let { context: n } = $(e.primitive), r = U.useMemo(() => ({
		handle: e,
		around: {}
	}), [e]);
	return /* @__PURE__ */ (0, W.jsx)(n.Provider, {
		value: r,
		children: t
	});
}
function Qt(e) {
	return U.useContext($(e).context)?.handle;
}
function $t(e) {
	let t = Qt(e);
	if (!t) throw Error(`The ${e.name} parts must be used inside their root.`);
	return t;
}
function en(e, t, n, r = {}, i = "div") {
	let a = typeof e == "function" ? e : e.primitive, { context: o, provides: s, keyed: c } = $(a), l = U.useContext(o), u = typeof e == "function" ? l?.handle : e;
	if (!u) throw Error(`The ${a.name} ${t} part must be used inside its root.`);
	let { render: d, ...f } = r, p = U.useMemo(() => ({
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
	} : m, ee = Kt(u, t, n, g.shown), _ = u.instance.part(t, n, !0);
	U.useLayoutEffect(() => () => Xe(_, wt)(null), [_]);
	let v = Y(u, (e) => {
		if (!L(_, n, e)) return;
		let t = _t(d), r = U.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? f : {
			...f,
			id: r
		};
		return Ht(_, n, i, e);
	}, g.shown), y = v ? vt(i, v, d, ee) : null;
	return g === l ? y : /* @__PURE__ */ (0, W.jsx)(o.Provider, {
		value: g,
		children: y
	});
}
function tn(e, t) {
	let n = ut(e), { context: r, provides: i, keyed: a } = $(e);
	for (let [e, t] of Object.entries(n.slots)) for (let n in t) {
		let r = Jt(t[n], n);
		r && i.add(r.slot), qt(t[n]) === "key" && a.add(e);
	}
	let o = Q(e.name ?? ""), s = {};
	function c(r) {
		let [i, a] = Yt(r, n.options), o = Et(e, i);
		return t.root ? en(o, "root", ...Yt(a, n.slots.root ?? {}), t.root) : /* @__PURE__ */ (0, W.jsx)(Zt, {
			handle: o,
			children: r.children
		});
	}
	c.displayName = o, s.Root = c;
	for (let [i, a] of Object.entries(t)) {
		if (i === "root") continue;
		let t = n.slots[i] ?? {}, c = Object.keys(t).filter((e) => qt(t[e]) === "id"), l = Object.keys(t).find((e) => qt(t[e]) === "key"), u = (n) => {
			let [s, d] = Yt(n, t);
			n.id !== void 0 && (d.id = n.id);
			for (let e of c) {
				let t = U.useId();
				s[e] ??= t;
			}
			let f = U.useContext(r);
			l && (s.id ??= f?.handle.api?.internal.keyOf(s[l]));
			for (let e in t) {
				let n = t[e], r = Jt(n, e);
				if (!r || s[e] !== void 0) continue;
				let i = f?.around[r.slot];
				if (!i && n.required) throw Error(`<${u.displayName}> must be used inside <${o}${Q(r.slot)}>.`);
				s[e] = i?.[r.prop];
			}
			return en(e, i, s, d, a);
		};
		u.displayName = o + Q(i), s[Q(i)] = u;
	}
	return s;
}
function nn(e, t) {
	return U.useContext($(e).context)?.around[t];
}
function rn(e, t) {
	$(e).provides.add(t);
}
export { be as A, g as B, Ke as C, Ee as D, F as E, v as F, d as G, p as H, x as I, s as K, te as L, ve as M, oe as N, k as O, S as P, m as R, Ie as S, He as T, f as U, h as V, c as W, H as _, kt as a, Pe as b, nn as c, en as d, Et as f, ct as g, _t as h, Y as i, _e as j, Te as k, $t as l, vt as m, tn as n, rn as o, gt as p, Mt as r, Nt as s, Zt as t, Qt as u, B as v, R as w, Re as x, I as y, ee as z };
