import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { a as r, n as i, t as a } from "./events-BW74lAXq.js";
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
// node_modules/@ui-sdk/core/dist/foundation/forms/value.js
function m(e) {
	return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), "value");
}
function h(e, t) {
	setTimeout(() => {
		e.defaultPrevented || t();
	});
}
var g = /* @__PURE__ */ new Set();
function _(e) {
	for (let t = e; t; t = t.parentElement) if (g.has(t)) return !0;
	return !1;
}
function v(e, t, n) {
	n?.asUser && !_(e) ? (m(e).set.call(e, t), e.dispatchEvent(new Event("input", {
		bubbles: !0,
		composed: !0
	}))) : e.value !== t && (e.value = t);
}
function y(e, t) {
	return e !== void 0 && t === void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/forms/form.js
var b = /* @__PURE__ */ new WeakMap();
function x(e) {
	return e ? b.get(e)?.internals : void 0;
}
var S = /* @__PURE__ */ new Map();
function C(e) {
	if (typeof document > "u") return "";
	if (!S.has(e)) {
		let t = e === "select" ? document.createElement("select") : Object.assign(document.createElement("input"), { type: e });
		t.name = "message", t.required = !0, S.set(e, t.validationMessage);
	}
	return S.get(e);
}
var w = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password",
	"date",
	"month",
	"week",
	"time",
	"datetime-local",
	"number"
]), T = /* @__PURE__ */ new WeakSet(), ee = (e) => Array.from(e.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")).find((t) => t.form === e && (t.type === "submit" || t.type === "image")), te = (e) => e.filter((e) => e instanceof HTMLInputElement && w.has(e.type));
function ne(e) {
	if (!e) return;
	let t = ee(e);
	t ? t.disabled || t.click() : te(Array.from(e.elements)).filter((e) => !T.has(e)).length <= 1 && e.requestSubmit();
}
function re(e, t = ["input", "change"]) {
	e && !_(e) && queueMicrotask(() => {
		e.isConnected && (t.includes("input") && e.dispatchEvent(new Event("input", {
			bubbles: !0,
			composed: !0
		})), t.includes("change") && e.dispatchEvent(new Event("change", { bubbles: !0 })));
	});
}
function ie(e) {
	for (let t = e.parentElement; t; t = t.parentElement) if (t instanceof HTMLFieldSetElement && t.disabled && !t.querySelector(":scope > legend")?.contains(e)) return !0;
	return !1;
}
var ae = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function oe(e, t) {
	let n = [], r = (n) => {
		n.target === e.form && h(n, () => {
			t.reset(), t.write();
		});
	};
	e.ownerDocument.addEventListener("reset", r, !0), n.push(() => e.ownerDocument.removeEventListener("reset", r, !0));
	let i = () => t.focus();
	return e.addEventListener("focus", i), n.push(() => e.removeEventListener("focus", i)), n.push(ce(e, t.disabled)), () => n.forEach((e) => e());
}
var se = /* @__PURE__ */ new WeakMap();
function ce(e, t) {
	let n, r, i = !0, a = () => {
		if (r) {
			r.disconnect();
			for (let t = e.parentElement; t?.closest("fieldset"); t = t.parentElement) r.observe(t, {
				childList: !0,
				attributeFilter: ["disabled"]
			});
		}
		let i = ie(e);
		i !== n && t(n = i);
	}, o = () => {
		i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), se.set(e, a));
	};
	return e.isConnected ? o() : queueMicrotask(o), () => {
		i = !1, r?.disconnect(), se.delete(e);
	};
}
var le = (e) => e.disabled || e.formDisabled, ue = (e, t) => ce(e, (e) => t.set({ formDisabled: e }));
function de(e, t) {
	let n = () => {
		let n = t.checked();
		e.checked !== n && (e.checked = n);
		let r = t.indeterminate?.() ?? !1;
		e.indeterminate !== r && (e.indeterminate = r);
	};
	n();
	let r = [t.subscribe(n), oe(e, {
		...t,
		write: n
	})], i = (e) => {
		let n = t.control?.();
		n && !he(n) && (e.preventDefault(), t.focus(), t.activate?.(e));
	};
	return e.addEventListener("click", i), r.push(() => e.removeEventListener("click", i)), queueMicrotask(() => {
		let n = t.control?.();
		n && !he(n) && r.push(ve(n, () => _e(e)));
	}), () => r.forEach((e) => e());
}
function fe(e, t) {
	let n = () => v(e, t.value());
	n();
	let r = (r) => {
		p(r) && e.value !== t.value() && (t.autofill?.(e.value), n());
	};
	e.addEventListener("change", r);
	let i = [
		t.subscribe(n),
		oe(e, {
			...t,
			write: n
		}),
		() => e.removeEventListener("change", r)
	];
	return () => i.forEach((e) => e());
}
function pe(e, t) {
	let n = b.get(e);
	return n ? n.bind(e, n.internals, t) : () => {};
}
var me = 0;
function he(e) {
	return e instanceof HTMLButtonElement || e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement || e instanceof HTMLMeterElement || e instanceof HTMLOutputElement || e instanceof HTMLProgressElement || b.has(e);
}
function ge(e, t = e) {
	return x(e) ? ve(t, () => _e(e), e) : () => {};
}
function _e(e) {
	let t = [], n = e.closest("label");
	return n?.control === e && t.push(n), e.id && e.getRootNode().querySelectorAll(`label[for="${CSS.escape(e.id)}"]`).forEach((r) => {
		r !== n && r.control === e && t.push(r);
	}), t.sort(c);
}
function ve(e, t, n = e) {
	let r, i = () => {
		let n = e.getAttribute("aria-labelledby");
		if (e.hasAttribute("aria-label") || n !== null && n !== r) return;
		let i = t();
		for (let e of i) e.id ||= `ui-sdk-label-${++me}`;
		let a = i.map((e) => e.id).join(" ");
		a ? (r = a, n !== a && e.setAttribute("aria-labelledby", a)) : (r !== void 0 && e.removeAttribute("aria-labelledby"), r = void 0);
	};
	return queueMicrotask(i), n.addEventListener("focusin", i), () => n.removeEventListener("focusin", i);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/dev-stub.js
function ye(e) {}
function be(e, t, n) {}
function xe(e, t, n) {}
function Se(e) {
	e();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/details.js
var Ce = [
	"escape-key",
	"outside-press",
	"focus-out",
	"window-blur",
	"back",
	"swipe"
];
function we(e) {
	return Ce.includes(e);
}
var Te = /* @__PURE__ */ new Set([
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
]), E;
function Ee(e, t) {
	if (E === "agent") return E;
	if (Te.has(e)) return "programmatic";
	if (t) {
		let e = t();
		return e === "programmatic" && E ? E : e;
	}
	return E ?? "programmatic";
}
function De(e, t) {
	let n = E;
	E = e;
	try {
		return t();
	} finally {
		E = n;
	}
}
function Oe(e, t, n = !0) {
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
var D = /* @__PURE__ */ new WeakMap(), O, k = !1, ke = 0;
function Ae(e) {
	ke++;
	try {
		e();
	} finally {
		ke--;
	}
}
function je(e) {
	let t = O, n = { starts: [] };
	O = n;
	let r;
	try {
		r = e();
	} finally {
		O = t;
	}
	return D.set(r, n), t ? t.starts.push(() => (Fe(r), () => Ie(r))) : !k && typeof document < "u" && Fe(r), r;
}
function Me(e) {
	let t = k;
	k = !0;
	try {
		return e();
	} finally {
		k = t;
	}
}
function Ne(e) {
	O && O.starts.push(e);
}
function Pe(e, t) {
	let n = O, r = { starts: [] };
	O = r;
	try {
		t();
	} finally {
		O = n;
	}
	let i = D.get(e);
	if (i) {
		i.starts.push(...r.starts);
		for (let e of i.stops ? r.starts : []) {
			let t = e();
			t && i.stops.push(t);
		}
	}
}
function Fe(e) {
	let t = D.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function Ie(e) {
	let t = D.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
function Le(e) {
	Ie(e), D.delete(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var Re = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), ze = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function Be(e, t) {
	e?.[Re]?.(t);
}
function Ve(e, t) {
	e?.[ze]?.(t);
}
function He(e, t) {
	let n = e.options().controller, r = !1;
	Ne(() => (r = !0, Be(n, t), () => {
		r = !1, Ve(n, t);
	})), e.onOptions(({ controller: e }) => {
		e !== n && (Ve(n, t), n = e, r && Be(e, t));
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
var Ue = /* @__PURE__ */ new WeakMap();
function We(e, t) {
	let n = Ue.get(e);
	n || Ue.set(e, n = []), n.push(t);
}
function Ge(e, t, n) {
	We(e.store, {
		from: "options",
		keys: t,
		derive: n
	});
}
function Ke(e, t, n, { live: r = !0 } = {}) {
	let { store: i } = e;
	We(i, {
		from: "state",
		keys: t,
		derive: n
	}), i.subscribe((e) => {
		if (e && !r) return;
		let t = n(i.get());
		t && i.set(t);
	});
}
function qe(e, t, n, r) {
	let i = Ue.get(e);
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
var A = /* @__PURE__ */ new Set();
function Je(e) {
	A.add(e), queueMicrotask(() => {
		A.delete(e) && e();
	});
}
function Ye() {
	for (let e of A) A.delete(e), e();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/store.js
var j = /* @__PURE__ */ new WeakSet();
function M(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || j.has(e) || j.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var Xe = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function Ze(e, t) {
	return Qe(e, t, void 0);
}
function Qe(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(Xe(e) && Xe(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			let n = e, r = t;
			if (n.length !== r.length || j.has(n) || j.has(r)) return !1;
			for (let e = 0; e < n.length; e++) if (!Qe(n[e], r[e], i)) return !1;
			return !0;
		}
		let n = e, a = t, o = Object.keys(n);
		if (o.length !== Object.keys(a).length) return !1;
		for (let e of o) if (!(e in a) || !Qe(n[e], a[e], i)) return !1;
		return !0;
	} finally {
		i.length -= 2;
	}
}
function $e(e, t) {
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
			for (let t in e) M(n[t], e[t]) || i.push(t);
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
		for (let r in e) if (!M(n[r], e[r])) {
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
function et(e, t, n) {
	return tt(N.get(e).skipping, t, n);
}
function tt(e, t, n) {
	let r = e.get(t);
	return r || e.set(t, r = /* @__PURE__ */ new Set()), r.add(n), () => {
		r.delete(n), !r.size && e.get(t) === r && e.delete(t);
	};
}
var P = (e) => N.get(e).state(), nt = (e) => N.get(e).renders(), rt = (e, t) => {
	N.set(e, N.get(t));
}, it = (e) => N.get(e).touch(), F = (e) => e.owner, I = (e) => F(e).slots[e.slot], L = (e, t) => ({
	id: e.id,
	key: e.key,
	props: t,
	api: e.api
}), at = (e, t = e.props) => ({
	el: e.el,
	id: e.id,
	key: e.key,
	props: t,
	store: e.store,
	api: e.api
});
function ot(e) {
	let { parts: t } = e.owner, n = `${e.slot}:${e.key}`;
	t.has(n) || t.set(n, e), e.leases++;
	let r = !0;
	return () => {
		if (!r || (r = !1, --e.leases)) return;
		let { owner: t } = e;
		t.released.length || queueMicrotask(() => ct(t)), t.released.push(e);
	};
}
function st(e) {
	let { owner: t } = e;
	t.released.length || queueMicrotask(() => ct(t)), t.released.push(e);
}
function ct(e) {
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
	return o !== void 0 && (l.role = s), Ot(e, l);
}
var lt = /* @__PURE__ */ new Set([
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
function ut(e, t) {
	let n;
	for (let r in e) e[r] !== void 0 && lt.has(r) && t(r) && ((n ??= { ...e })[r] = void 0);
	return n ?? e;
}
var dt = (e) => typeof e == "string" && e.split(/\s+/).every((e) => e.startsWith("ui-sdk-"));
function ft(e, t = e.props, n = e.store.get()) {
	return I(e).state?.(n, L(e, t)) ?? {};
}
function z(e, t = e.props, n = e.store.get()) {
	return I(e).present?.(n, L(e, t)) ?? !0;
}
function pt(e, t = e.props) {
	return Ot(e, I(e).live?.read(e.store.get(), L(e, t)) ?? {});
}
var mt = (e) => I(e).direct?.names, ht = (e, t = e.props) => I(e).selects?.selection(e, t) ?? "", gt = {};
function _t(e, t, n = e.props) {
	let r = I(e).selects, i = [ot(e), r ? r.subscribe(e, t, n) : et(e.store, gt, t)];
	return () => i.forEach((e) => e());
}
function vt(e) {
	let { on: t, press: n } = I(e), r = {};
	for (let n in t) {
		let i = t[n];
		r[n] = (t) => {
			t.defaultPrevented || It(t) || (F(e).sleeping?.wake(), i(t, at(e)));
		};
	}
	return typeof n == "function" && !r.click && (r.click = (t) => {
		t.defaultPrevented || (F(e).sleeping?.wake(), n(at(e), t));
	}), r;
}
function yt(e, t) {
	e.props !== t && (e.props = t, bt(e));
}
function bt(e) {
	e.propsListeners?.forEach((e) => e());
}
function xt(e, t) {
	let n = e.propsListeners ??= /* @__PURE__ */ new Set();
	return n.add(t), () => {
		n.delete(t);
	};
}
var St = /* @__PURE__ */ new WeakMap();
function Ct(e) {
	let t = I(e), n = St.get(t);
	return n === void 0 && (n = !!t.attrs && "hidden" in t.attrs(e.store.get(), L(e, e.props)), St.set(t, n)), n;
}
function wt(e, t, n = { by: "core" }) {
	let a = e, { parts: o } = a.owner, s = `${e.slot}:${e.key}`;
	!e.el && (o.get(s) ?? a) === a && (o.delete(s), o.set(s, a));
	let c = {};
	e.el = t, a.binding = c;
	let l = [ot(a)];
	Ct(e) && r(t.ownerDocument);
	for (let [r, a] of Object.entries(vt(e))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(r)) && l.push(i(t, r, a));
	let u = I(e);
	u.live && l.push(u.live.attach(e, t)), n.by === "framework" && u.direct && l.push(u.direct.attach(e, t));
	let d = u.asleep?.(t, e);
	d && l.push(d);
	let f = () => {
		let n = u.bind?.(t, e);
		n && l.push(n);
	}, { sleeping: p } = a.owner;
	return p && u.bind ? (p.binds.add(f), l.push(() => p.binds.delete(f))) : f(), u.attrs && typeof MutationObserver < "u" && l.push(At(a, t)), () => {
		l.forEach((e) => e()), a.binding === c && (e.el = a.binding = void 0, a.own !== void 0 && jt(a));
	};
}
function Tt(e, t) {
	let n = e;
	if (n.ref) return n.ref;
	let r = null, i = () => {};
	return n.ref = (n) => {
		n !== r && (i(), r = n, i = n ? wt(e, n, t) : () => {});
	};
}
var Et = [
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
], Dt = (e) => I(e).attrs?.(e.store.get(), L(e, {
	...e.props,
	id: void 0
})).id;
function Ot(e, t) {
	let { owner: n } = e;
	if (!n.named?.size || !Et.some((e) => t[e])) return t;
	let r = kt(n, e.store);
	if (!r.size) return t;
	let i = { ...t };
	for (let e of Et) {
		let t = i[e];
		t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
	}
	return i;
}
function kt(e, t) {
	let n = nt(t);
	if (e.aliases?.version === n) return e.aliases.map;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.named) {
		let e = Dt(t);
		e !== void 0 && e !== t.own && r.set(e, t.own);
	}
	return e.aliases = {
		version: n,
		map: r
	}, r;
}
function At(e, t) {
	(t.hasAttribute("id") || e.own !== void 0) && jt(e);
	let n = new MutationObserver(() => jt(e));
	return n.observe(t, { attributeFilter: ["id"] }), () => n.disconnect();
}
function jt(e) {
	let { owner: t } = e;
	t.unread || (t.unread = /* @__PURE__ */ new Set(), Je(() => Mt(t, e.store))), t.unread.add(e);
}
function Mt(e, t) {
	let n = e.unread;
	e.unread = void 0;
	let r = e.renamed === !0;
	e.renamed = void 0;
	for (let e of n) r = Ft(e, e.el && Nt(e.el)) || r;
	r && it(t);
}
var Nt = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function Pt(e, t) {
	!e.el && typeof t == "string" && I(e).attrs && Ft(e, t) && (F(e).renamed = !0);
}
function Ft(e, t) {
	let n = Dt(e), r = t && t !== n ? t : void 0;
	if (r === e.own) return !1;
	let { owner: i } = e;
	return e.own = r, i.named ??= /* @__PURE__ */ new Set(), r === void 0 ? i.named.delete(e) : i.named.add(e), i.aliases = void 0, n !== void 0;
}
function It(e) {
	return (e.type === "keydown" || e.type === "keyup") && a(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/watchers.js
var B = {}, V = /* @__PURE__ */ new Set(), Lt = /* @__PURE__ */ new WeakMap();
function Rt(e, t, n) {
	let r, i, a = () => {
		r?.(), r = void 0, i && V.delete(i), i = void 0;
	};
	Ne(() => {
		if (B.add) r = B.add(e, t, n);
		else if (typeof document < "u" && (V.add(i = new WeakRef(e)), Lt.set(e, () => r = B.add?.(e, t, n)), V.size % 1e3 == 0)) for (let e of V) e.deref() || V.delete(e);
		return a;
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function zt(e) {
	let t = e.slots((e) => e), n = e.name, r = e.label ?? n, i = (i) => {
		let a = i, o = i.id, s = $e({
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
			}), n && st(a);
			else if (n) return a;
			return a.props = t, bt(a), a;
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
			b = e.api(y), He(y, b);
		}
		function S() {
			let { sleeping: e } = p;
			if (e) {
				p.sleeping = void 0, Pe(T, x);
				for (let t of [...e.binds]) t();
			}
		}
		e.asleep?.(a) ? p.sleeping = {
			wake: S,
			binds: /* @__PURE__ */ new Set()
		} : x();
		let C = !1, w = (t, n) => qe(s, t, e.sync?.(t), n), T = {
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
				for (let e in t) if (!M(n[e], t[e])) return {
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
					e && De(i, () => s.set(e, !0));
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
				C || (C = !0, Le(T), Ae(() => c.forEach((e) => e())));
			}
		};
		return rt(T, s), Rt(T, m, e), T;
	}, a = (e) => je(() => i(e));
	return Object.defineProperty(a, "name", { value: n }), Object.assign(a, {
		options: e.options,
		slots: t
	});
}
var Bt = /* @__PURE__ */ new WeakMap();
function Vt(e) {
	let t = Bt.get(e);
	if (!t) {
		let { options: n, slots: r = {} } = e;
		t = {
			options: {
				debug: "boolean",
				...n
			},
			slots: Object.fromEntries(Object.entries(r).map(([e, t]) => [e, t.props ?? {}]))
		}, Bt.set(e, t);
	}
	return t;
}
var H = (e) => nt(e), Ht = (e) => `${e[0].toUpperCase()}${e.slice(1)}`, Ut = (e, t) => `on${Ht(e)}${t}`;
function Wt(e, t) {
	let { store: n, options: r } = e, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	return e.onOptions((e, t) => {
		if (!t) return;
		let n;
		for (let [e, r] of i) e in t && (M(t[e], r.value) && (n = r.source), i.delete(e));
		return n;
	}), (s, c, l) => {
		if (o.has(s) && M(o.get(s), c)) return !1;
		let u = (a.get(s) ?? 0) + 1;
		a.set(s, u);
		let d = n.get()[s];
		if (M(d, c)) return !1;
		let { reason: f, event: p } = l, m = Oe(l, l.source ?? t(f, p));
		m.source;
		let h = r(), g = h[s] !== void 0, _ = o.has(s), v = o.get(s);
		o.set(s, c);
		try {
			De(m.source, () => {
				let e = Ut(s, "Change"), t = h[e];
				typeof t == "function" && t(c, m);
				let r = a.get(s) !== u;
				m.canceled || g || r || n.set({ [s]: c });
			});
		} finally {
			_ ? o.set(s, v) : o.delete(s);
		}
		return !m.canceled && (B.change?.(e.id, s, c, m, d), g && i.set(s, {
			value: c,
			source: m.source
		}), !0);
	};
}
function Gt(e, t, n, r) {
	r.source ?? Ee(r.reason), r.reason;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/modality.js
var Kt = "pointer", qt = !1, Jt = !1, U = "mouse", Yt = !1, Xt = () => Yt = !1, W = null, Zt = () => W = null;
function Qt(e) {
	(e.key === "Enter" || e.key === " ") && (W = e.target, setTimeout(Zt));
}
function $t(e) {
	Qt(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (Kt = "keyboard");
}
function en(e) {
	if (Kt = "pointer", !("pointerType" in e)) {
		Yt || (U = "touch");
		return;
	}
	Yt = !0, setTimeout(Xt);
	let t = e.pointerType;
	U = nn(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function G() {
	qt || typeof document > "u" || (qt = !0, document.addEventListener("keydown", $t, !0), document.addEventListener("keyup", Qt, !0), document.addEventListener("pointerdown", en, !0), document.addEventListener("touchstart", en, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function tn() {
	qt || Jt || (Jt = !0, queueMicrotask(G));
}
function nn(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
function rn(e) {
	return e.detail > 0 ? U : W && W.contains(e.target) ? "keyboard" : "virtual";
}
var an = () => Kt === "keyboard" ? "keyboard" : U;
function on(e) {
	if (G(), !e) return an();
	if (!p(e)) return "programmatic";
	if (e.type.startsWith("key")) return "keyboard";
	if (e.type.startsWith("touch")) return "touch";
	if (e.type === "click") return rn(e);
	let t = e.pointerType;
	return t === "mouse" || t === "touch" || t === "pen" ? nn(e) ? "virtual" : t : "button" in e ? U : an();
}
function sn(e) {
	G();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
function cn(e) {
	G();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
var ln = (e) => e === "pointer" || e === "touch" ? "pointer" : "keyboard";
function un(e, t, n = () => []) {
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
var dn = (e, t) => Ee(e, t && (() => on(t)));
function fn() {
	return tn(), dn;
}
function pn(e, t = fn()) {
	return Wt(e, t);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/attrs.js
function mn(e) {
	return {
		"data-open": e ? "" : void 0,
		"data-closed": e ? void 0 : ""
	};
}
function hn(e) {
	return {
		"data-checked": e === !0 ? "" : void 0,
		"data-unchecked": e === !1 ? "" : void 0,
		"data-indeterminate": e === "indeterminate" ? "" : void 0
	};
}
function gn(e) {
	return e.replace(/[\s%]/g, encodeURIComponent);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/presence.js
var K = /* @__PURE__ */ new WeakMap();
function _n(e, t) {
	K.get(e)?.();
	let n = e.getAnimations?.({ subtree: !0 }).filter(vn), r = n?.every((t) => yn(t) !== e);
	if (e.setAttribute("data-starting-style", ""), n && r) for (let t of e.getAnimations({ subtree: !0 })) vn(t) && !n.some((e) => bn(t, e)) && t.finish();
	let i, a, o = requestAnimationFrame(() => a = setTimeout(() => {
		e.removeAttribute("data-starting-style"), t && (i = Tn(e, t));
	}));
	return () => {
		cancelAnimationFrame(o), clearTimeout(a), i?.(), e.removeAttribute("data-starting-style");
	};
}
var vn = (e) => "transitionProperty" in e, yn = (e) => e.effect?.target, bn = (e, t) => yn(e) === yn(t) && e.transitionProperty === t.transitionProperty;
function xn(e) {
	return e.split(",").map((e) => {
		let t = parseFloat(e) || 0;
		return e.trim().endsWith("ms") ? t / 1e3 : t;
	});
}
function Sn(e) {
	return Math.max(Cn(getComputedStyle(e)), Cn(getComputedStyle(e, "::backdrop")));
}
function Cn(e) {
	let t = (e, t, n = "1") => {
		let r = xn(e), i = xn(t), a = n.split(",").map((e) => e.trim() === "infinite" ? 1 : parseFloat(e) || 1);
		return r.map((e, t) => (e * (a[t % a.length] ?? 1) + (i[t % i.length] ?? 0)) * 1e3);
	};
	return Math.max(0, ...t(e.transitionDuration, e.transitionDelay), ...t(e.animationDuration, e.animationDelay, e.animationIterationCount));
}
function wn(e) {
	let t = 0;
	for (let n of e) {
		let e = n.effect?.getComputedTiming(), r = Number(e?.endTime);
		e && Number.isFinite(r) && (t = Math.max(t, r - (Number(e.localTime) || 0)));
	}
	return t;
}
function Tn(e, t) {
	let n = !1, r = e.getAnimations({ subtree: !0 }), i = () => {
		n || (n = !0, clearTimeout(a), t());
	}, a = r.length ? setTimeout(i, Math.max(Sn(e), wn(r)) + 50) : void 0;
	return r.length ? Promise.allSettled(r.map((e) => e.finished)).then(i) : Se(i), () => {
		n = !0, clearTimeout(a);
	};
}
function En(e, t) {
	e.toggleAttribute("data-open", t), e.toggleAttribute("data-closed", !t);
}
function Dn(e, t) {
	K.get(e)?.(), e.removeAttribute("data-starting-style"), e.setAttribute("data-ending-style", "");
	let n = e.hasAttribute("inert");
	e.setAttribute("inert", "");
	let r = e.ownerDocument?.defaultView?.MutationObserver, i = !1, a = r && new r(() => i = !0);
	a?.observe(e, { attributeFilter: ["inert"] });
	let o = 0, s = () => {
		cancelAnimationFrame(o), K.delete(e), e.removeAttribute("data-ending-style"), i ||= !!a?.takeRecords().length, a?.disconnect(), i || e.toggleAttribute("inert", n);
	}, c = !1, l = Tn(e, () => {
		if (!c) return s(), t();
		K.set(e, s), o = requestAnimationFrame(() => {
			o = requestAnimationFrame(s);
		}), t();
	});
	return c = !0, () => {
		l(), s();
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/live.js
function On(e) {
	return {
		read: e,
		attach(e, t) {
			let n = `live:${e.id}`, r = () => Mn(t, pt(e), n);
			r();
			let i = _t(e, r);
			return () => {
				i(), Mn(t, {}, n);
			};
		}
	};
}
function kn(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return {
		names: e,
		attach: (n, r) => {
			let i = R(n), a = t.get(r) ?? /* @__PURE__ */ new Map();
			t.set(r, a);
			for (let [e, t] of a) i[e] === void 0 && r.getAttribute(e) === t && r.removeAttribute(e);
			a.clear();
			let o = () => {
				let t = R(n);
				for (let n of e) {
					let e = t[n];
					if (e === void 0) {
						i[n] !== void 0 && r.getAttribute(n) === i[n] && r.removeAttribute(n);
						continue;
					}
					let o = r.getAttribute(n);
					o !== e && (lt.has(n) && o !== null && o !== i[n] || (r.setAttribute(n, e), a.set(n, e)));
				}
				i = t;
			};
			return o(), _t(n, o);
		}
	};
}
var An = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new WeakMap(), jn;
function Mn(e, t, n = "render") {
	Nn(e, t, n, !1);
}
function Nn(e, t, n, r) {
	let i = jn;
	jn = e;
	try {
		Pn(e, t, n, r);
	} finally {
		jn = i;
	}
}
function Pn(e, t, n, r) {
	let i = An.get(e) ?? {}, a = i[n] ?? /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = t.style === void 0 ? [] : zn(t.style);
	for (let [e, t] of s) o.set(`style:${e}`, t);
	for (let [e, n] of Object.entries(t)) n !== void 0 && e !== "style" && o.set(e, n);
	let c = o.has("id") || a.has("id") ? e.getAttribute("id") : null, l = Ln(c, i, n);
	l && o.delete("id");
	let u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map();
	for (let t of /* @__PURE__ */ new Set([...o.keys(), ...a.keys()])) {
		if (!lt.has(t)) continue;
		let n = e.getAttribute(t);
		d.set(t, n), n === null || n === o.get(t) || t === "aria-labelledby" && dt(n) || Object.values(i).some((e) => e.get(t) === n) || u.add(t);
	}
	for (let e of u) o.delete(e);
	for (let t of a.keys()) {
		if (o.has(t) || u.has(t) || t === "id" && l) continue;
		if (t.startsWith("style:")) {
			e.style.removeProperty(t.slice(6));
			continue;
		}
		if (!r) {
			e.removeAttribute(t), Fn(e, n, t, null);
			continue;
		}
		let i = e.getAttribute(t);
		if (i !== a.get(t)) continue;
		let s = q.get(e)?.[n]?.get(t);
		s === void 0 ? e.removeAttribute(t) : i !== s && e.setAttribute(t, s);
	}
	for (let [t, n] of s) e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n);
	for (let [r, i] of Object.entries(t)) {
		if (i === void 0 || !o.has(r)) continue;
		let t = r === "id" ? c : d.has(r) ? d.get(r) : e.getAttribute(r);
		t !== (a.get(r) ?? null) && Fn(e, n, r, t), t !== i && (r === "value" && Rn(e) && e.value !== i && (e.value = i), e.setAttribute(r, i));
	}
	i[n] = o, An.set(e, i), r && delete q.get(e)?.[n];
}
function Fn(e, t, n, r) {
	let i = r == null || n === "id" ? void 0 : Et.includes(n) ? In(r) : r;
	if (i === void 0) {
		q.get(e)?.[t]?.delete(n);
		return;
	}
	let a = q.get(e);
	a || q.set(e, a = {}), (a[t] ??= /* @__PURE__ */ new Map()).set(n, i);
}
var In = (e) => e.split(/\s+/).filter((e) => e && !e.startsWith("ui-sdk-")).join(" ") || void 0;
function Ln(e, t, n) {
	return e === null || e === t[n]?.get("id") ? !1 : !e.startsWith("ui-sdk-") || Object.values(t).some((t) => t.get("id") === e);
}
var Rn = (e) => e.localName === "textarea" || e.localName === "input" && e.type !== "file";
function zn(e) {
	let t = [];
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		e > 0 && t.push([n.slice(0, e).trim(), n.slice(e + 1).trim()]);
	}
	return t;
}
// node_modules/@ui-sdk/react/dist/render-element.js
var J = /* @__PURE__ */ e(t(), 1);
function Bn(e) {
	let t = e;
	return !!(t?.isDefaultPrevented?.() ?? t?.defaultPrevented);
}
function Vn(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = Hn(i, r) : e === "ref" && i ? t.ref = Gn(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), Bn(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function Hn(e, t) {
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
var Un = /* @__PURE__ */ new WeakMap();
function Wn(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function Gn(e, t) {
	if (!e || !t) return e ?? t;
	let n = Un.get(e);
	n || Un.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [Wn(e, n), Wn(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : Wn(r ? t : e, null));
	}, n.set(t, r)), r;
}
function Kn(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) t = n._init(n._payload), n = t;
	return t;
}
function qn(e, t, n, r = {}) {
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
	let i = Kn(n);
	return i ? J.cloneElement(i, Vn(t, i.props)) : J.createElement(e, t);
}
// node_modules/@ui-sdk/react/dist/use-primitive.js
var Jn = n(), Yn = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), Xn = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ Yn("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, Zn = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), Y = /* @__PURE__ */ new Map();
function Qn(e) {
	let t = Y.get(e);
	if (t) return t;
	t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e === -1) continue;
		let r = n.slice(0, e).trim();
		t[r.startsWith("--") ? r : r.replace(/-(\w)/g, (e, t) => t.toUpperCase())] = n.slice(e + 1).trim();
	}
	return Y.size >= 500 && Y.clear(), Y.set(e, t), t;
}
var $n = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Yn("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), er = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys($n)
};
function tr(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[Xn[n] ?? n] = Zn.has(n) ? !0 : n === "style" ? Qn(r) : r);
	}
	return t;
}
function nr(e, t) {
	let n = `ui-sdk-${J.useId()}`, r = (r = {}) => Me(() => e({
		...t,
		...r,
		controller: void 0,
		id: n
	})), [i, a] = J.useState(() => r());
	J.useLayoutEffect(() => Fe(i), [i]);
	let o = {
		...t,
		id: n
	}, s = or(t), c = i.get(), l = sr(s, () => i.preview(o)), u = l && {
		options: o,
		outers: s,
		base: c,
		state: l,
		handed: !1,
		pending: /* @__PURE__ */ new Set()
	};
	J.useLayoutEffect(() => {
		rr(i, o, u, s);
	});
	let d = J.useRef({
		mounted: 0,
		destroyed: !1
	});
	J.useEffect(() => {
		let n = d.current;
		return n.mounted++, $.delete(i), mr?.unregister(n), n.destroyed && (n.destroyed = !1, a(r(_r(e, i, t)))), () => {
			n.mounted--, queueMicrotask(() => {
				if (n.mounted || n.destroyed) return;
				Ie(i);
				let e = () => {
					n.destroyed = !0, i.destroy();
				};
				fr.has(i) ? pr(i) ? gr(i, e) : e() : mr?.register(n, i, n);
			});
		};
	}, [i]), J.useEffect(() => Ye());
	let f = J.useMemo(() => ({
		primitive: e,
		instance: i,
		get state() {
			return dr(this);
		},
		get api() {
			return i.api;
		}
	}), [i]);
	if (!u) return f;
	let p = cr(f, {});
	return X.set(p, u), p;
}
var X = /* @__PURE__ */ new WeakMap(), Z;
function rr(e, t, n, r) {
	n && (n.handed = !0);
	let i = Z;
	Z = n;
	try {
		sr(r, () => e.setOptions(t));
	} finally {
		Z = i;
	}
}
var ir = /* @__PURE__ */ new WeakMap();
function ar(e, t) {
	return ir.set(t, e), t;
}
function or(e) {
	let t;
	for (let n in e) {
		let r = ir.get(e[n]);
		r && (t ??= []).push(r);
	}
	return t;
}
function sr(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => Q(t, e);
	}
	return n();
}
function cr(e, t) {
	let n = Object.defineProperties({}, {
		...Object.getOwnPropertyDescriptors(e),
		...Object.getOwnPropertyDescriptors(t),
		state: {
			get: () => dr(n),
			enumerable: !0
		}
	}), r = X.get(e);
	return r && X.set(n, r), n;
}
function lr(e, t, n) {
	let r = e.instance.part(t, n);
	return Q(e, (e) => z(r, r.props, e));
}
function ur(e, t, n, r = {}) {
	let i = e.instance.part(t, n);
	return Q(e, (e) => br(i, i.props, r, e));
}
function dr(e) {
	let { instance: t } = e, n = t.get(), r = X.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = sr(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function Q(e, t, n) {
	let r = dr(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var fr = /* @__PURE__ */ new WeakMap(), pr = (e) => !!fr.get(e)?.isConnected, mr = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), $ = /* @__PURE__ */ new Map(), hr;
function gr(e, t) {
	$.set(e, t), hr ??= setInterval(() => {
		for (let [e, t] of $) pr(e) || ($.delete(e), t());
		$.size || (clearInterval(hr), hr = void 0);
	}, 1e3);
}
function _r(e, t, n) {
	let r = Vt(e).options, i = t.get(), a = {};
	for (let e in i) {
		let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
		t in r && n[e] === void 0 && (a[t] = i[e]);
	}
	return a;
}
var vr = /* @__PURE__ */ new WeakMap();
function yr(e) {
	let t = vr.get(e);
	if (t) return t;
	let n = Tt(e, er), r = !1;
	return t = (e) => {
		if (r = !e, e) return n(e);
		queueMicrotask(() => {
			r && n(null);
		});
	}, vr.set(e, t), t;
}
function br(e, t, n, r) {
	Pt(e, n.id);
	let i = {};
	for (let [t, n] of Object.entries(vt(e))) {
		let e = $n[t];
		e && (i[e] = (e) => {
			n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
		});
	}
	return Vn(i, n, tr(ut(R(e, t, r), (e) => n[Xn[e] ?? e] != null)), {
		id: n.id,
		ref: yr(e)
	});
}
function xr(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var Sr = /* @__PURE__ */ new WeakMap();
function Cr(e, t) {
	for (let n in {
		...e,
		...t
	}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !M(e[n], t[n])) return !0;
	return !1;
}
function wr(e, t, n, r) {
	let { instance: i } = e, [, a] = J.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = Q(e, (t) => ({
		handle: e,
		around: r,
		props: n,
		snapshot: ft(o, n, t),
		read: /* @__PURE__ */ new Set(),
		attrs: R(o, n, t),
		present: z(o, n, t),
		version: H(i)
	}), r), c = new Proxy(s.snapshot, { get(e, t) {
		return typeof t == "string" && s.read.add(t), e[t];
	} }), l = J.useRef(s), u = X.get(e);
	u && !u.handed && u.pending.add(l);
	let d = J.useCallback((e, t = !1) => {
		let n = l.current;
		Q(n.handle, (r) => {
			if (n.read.size) {
				let e = ft(o, n.props, r);
				for (let t of n.read) if (!Ze(e[t], n.snapshot[t])) return n.snapshot = e, !0;
			}
			let a = z(o, n.props, r);
			return a === n.present ? H(i) === n.version && !t ? !1 : (n.version = H(i), a && !xr(R(o, n.props, r), n.attrs, e ? void 0 : mt(o))) : !0;
		}, n.around) && a();
	}, [i, o]);
	J.useLayoutEffect(() => {
		let e = o.props !== n && Cr(o.props, n);
		yt(o, n), u?.pending.delete(l), o.el && !pr(i) && fr.set(i, o.el), l.current = s, d(!0), e && Sr.get(i)?.forEach((e) => e());
	});
	let f = ht(o, n);
	return J.useLayoutEffect(() => {
		let e = () => d(!0, !0), t = Sr.get(i);
		t || Sr.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
		let n = _t(o, () => {
			Z?.pending.has(l) || d(!1);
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
var Tr = (e) => typeof e == "object" ? e.kind : e, Er = (e, t) => {
	if (typeof e != "object") return;
	let [n, r = t] = e.from.split(".");
	return {
		slot: n,
		prop: r
	};
}, Dr = (e) => e.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase());
function Or(e, t) {
	let n = {}, r = {};
	for (let i in e) (i in t ? n : r)[i] = e[i];
	return [n, r];
}
var kr = /* @__PURE__ */ new WeakMap();
function Ar(e) {
	let t = kr.get(e);
	return t || kr.set(e, t = {
		context: J.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), t;
}
function jr({ handle: e, children: t }) {
	let { context: n } = Ar(e.primitive), r = J.useMemo(() => ({
		handle: e,
		around: {}
	}), [e]);
	return /* @__PURE__ */ (0, Jn.jsx)(n.Provider, {
		value: r,
		children: t
	});
}
function Mr(e) {
	return J.useContext(Ar(e).context)?.handle;
}
function Nr(e) {
	let t = Mr(e);
	if (!t) throw Error(`The ${e.name} parts must be used inside their root.`);
	return t;
}
function Pr(e, t, n, r = {}, i = "div") {
	let a = typeof e == "function" ? e : e.primitive, { context: o, provides: s, keyed: c } = Ar(a), l = J.useContext(o), u = typeof e == "function" ? l?.handle : e;
	if (!u) throw Error(`The ${a.name} ${t} part must be used inside its root.`);
	let { render: d, ...f } = r, p = J.useMemo(() => ({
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
	} : m, _ = wr(u, t, n, g.shown), v = u.instance.part(t, n, !0);
	J.useLayoutEffect(() => () => Tt(v, er)(null), [v]);
	let y = Q(u, (e) => {
		if (!z(v, n, e)) return;
		let t = Kn(d), r = J.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? f : {
			...f,
			id: r
		};
		return br(v, n, i, e);
	}, g.shown), b = y ? qn(i, y, d, _) : null;
	return g === l ? b : /* @__PURE__ */ (0, Jn.jsx)(o.Provider, {
		value: g,
		children: b
	});
}
function Fr(e, t) {
	let n = Vt(e), { context: r, provides: i, keyed: a } = Ar(e);
	for (let [e, t] of Object.entries(n.slots)) for (let n in t) {
		let r = Er(t[n], n);
		r && i.add(r.slot), Tr(t[n]) === "key" && a.add(e);
	}
	let o = Dr(e.name ?? ""), s = {};
	function c(r) {
		let [i, a] = Or(r, n.options), o = nr(e, i);
		return t.root ? Pr(o, "root", ...Or(a, n.slots.root ?? {}), t.root) : /* @__PURE__ */ (0, Jn.jsx)(jr, {
			handle: o,
			children: r.children
		});
	}
	c.displayName = o, s.Root = c;
	for (let [i, a] of Object.entries(t)) {
		if (i === "root") continue;
		let t = n.slots[i] ?? {}, c = Object.keys(t).filter((e) => Tr(t[e]) === "id"), l = Object.keys(t).find((e) => Tr(t[e]) === "key"), u = (n) => {
			let [s, d] = Or(n, t);
			n.id !== void 0 && (d.id = n.id);
			for (let e of c) {
				let t = J.useId();
				s[e] ??= t;
			}
			let f = J.useContext(r);
			l && (s.id ??= f?.handle.api?.internal.keyOf(s[l]));
			for (let e in t) {
				let n = t[e], r = Er(n, e);
				if (!r || s[e] !== void 0) continue;
				let i = f?.around[r.slot];
				if (!i && n.required) throw Error(`<${u.displayName}> must be used inside <${o}${Dr(r.slot)}>.`);
				s[e] = i?.[r.prop];
			}
			return Pr(e, i, s, d, a);
		};
		u.displayName = o + Dr(i), s[Dr(i)] = u;
	}
	return s;
}
// node_modules/@ui-sdk/react/dist/field-context.js
var Ir = J.createContext(null), Lr = () => () => {}, Rr = () => 0;
function zr(e) {
	return Br(J.useContext(Ir), e);
}
function Br(e, t) {
	let n = e ? () => H(e.instance) : Rr;
	return J.useSyncExternalStore(e ? e.instance.subscribe : Lr, n, n), e ? {
		name: e.name,
		disabled: e.disabled,
		props: (n) => {
			let r = n["aria-labelledby"], i = ur(e, "control", {
				id: (t ?? n).id,
				describedBy: n["aria-describedby"]
			}, {
				...n,
				id: void 0,
				"aria-labelledby": dt(r) ? void 0 : r
			});
			return {
				...i,
				"aria-labelledby": i["aria-labelledby"] ?? r,
				"data-slot": n["data-slot"]
			};
		}
	} : null;
}
function Vr(e, t) {
	let n = Kn(t), r = J.isValidElement(n) ? n.props["aria-describedby"] : void 0;
	if (r === void 0 || !J.isValidElement(n)) return [e, n];
	let i = J.cloneElement(n, { "aria-describedby": void 0 });
	return [{
		...e,
		"aria-describedby": r
	}, i];
}
function Hr(e, t, n, r) {
	return !e && !r ? n : (i, a) => {
		let [o, s] = e ? Vr(i, n) : [i, n];
		return J.createElement(J.Fragment, null, qn(t, e ? e.props(o) : o, s, a), r);
	};
}
export { re as $, on as A, Je as B, mn as C, ln as D, fn as E, xt as F, we as G, Ke as H, L as I, xe as J, De as K, tt as L, un as M, Gt as N, cn as O, zt as P, fe as Q, M as R, gn as S, pn as T, Ne as U, Ge as V, Oe as W, de as X, be as Y, pe as Z, On as _, lr as a, C as at, En as b, ur as c, p as ct, Pr as d, s as dt, x as et, nr as f, kn as g, Mn as h, Fr as i, ne as it, tn as j, sn as k, Nr as l, f as lt, qn as m, zr as n, le as nt, Q as o, ue as ot, Gn as p, ye as q, jr as r, ge as rt, ar as s, y as st, Hr as t, ae as tt, Mr as u, d as ut, _n as v, dn as w, hn as x, Dn as y, et as z };
