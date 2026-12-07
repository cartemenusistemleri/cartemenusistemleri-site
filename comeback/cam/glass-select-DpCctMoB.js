import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { $ as t, A as n, B as r, C as i, D as a, F as o, G as s, H as c, I as l, L as u, M as d, P as f, Q as p, R as m, S as h, T as g, U as _, V as v, Z as y, _ as b, at as x, c as S, ct as C, d as w, dt as T, et as E, f as D, g as O, i as k, l as A, lt as j, m as M, n as N, nt as P, o as F, r as ee, rt as te, st as ne, t as I, tt as L, u as re, v as ie, w as R, z } from "./field-context-BV7r7itN.js";
import { A as B, C as ae, D as oe, E as se, F as ce, H as V, O as le, P as ue, R as de, S as fe, _ as H, a as pe, c as me, d as he, f as ge, g as _e, i as ve, j as ye, k as be, l as xe, n as Se, o as U, r as Ce, s as we, t as Te, u as Ee, w as De } from "./popup-e0SteE61.js";
import { i as Oe, n as ke, o as Ae, t as je } from "./events-BW74lAXq.js";
import { t as Me } from "./announce-Zqa_XIYq.js";
import { t as W } from "./env-DFdBg4kd.js";
import { n as Ne, t as Pe } from "./jsx-runtime-CeLZwjoV.js";
import { n as Fe, t as Ie } from "./dom-snapshot-l-MGEeLN.js";
import { C as Le, S as Re, _ as ze, a as Be, b as Ve, c as G, f as He, h as K, i as Ue, l as We, m as Ge, n as Ke, p as qe, r as Je, s as q, u as Ye, v as J, w as Xe, x as Y, y as Ze } from "./engine-CDeSXBpO.js";
import { i as Qe, o as $e } from "./glass-layer-Cm8-kkmL.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/selects.js
var et = (e) => typeof e == "object" && !!e && !Array.isArray(e), tt = /* @__PURE__ */ new WeakMap();
function nt(e) {
	let t = tt.get(e);
	if (t) return t;
	let n = {
		selectors: /* @__PURE__ */ new Map(),
		selecting: /* @__PURE__ */ new Map()
	};
	return tt.set(e, n), e.setFanout((t, r, i) => {
		let a = e.get();
		for (let e of t) {
			let t = n.selecting.get(e);
			if (!t) continue;
			let o = (t) => n.selectors.get(`${String(e)}:${t}`)?.forEach(i), s = r[e];
			for (let [n, r] of t) n(s, a[e], o) === !0 && r.forEach(i);
		}
	}), n;
}
function rt(e) {
	let t = Object.entries(e).filter(([, e]) => et(e) || typeof e == "function" || e.length > 0), n = (e, t) => et(e) ? e.values(t) : typeof e == "function" ? e(t) : e, r = (e, r) => {
		let i = l(e, r);
		return t.map(([e, t]) => [e, n(t, i)]);
	};
	return {
		reading(t, r) {
			let i = l(t, r);
			return new Map(Object.entries(e).flatMap(([e, t]) => et(t) ? [] : [[e, n(t, i)]]));
		},
		selection(e, t) {
			let n = r(e, t);
			return n.length ? JSON.stringify(n) : "";
		},
		subscribe(t, n, i) {
			let a = [z(t.store, e, n)];
			for (let [o, s] of r(t, i)) {
				let r = e[o], i = et(r) ? r.moved : ot;
				a.push(...s.map((e) => it(t.store, o, e, n, i))), i !== ot && a.push(at(t.store, o, i, n));
			}
			return () => a.forEach((e) => e());
		}
	};
}
function it(e, t, n, r, i = ot) {
	let a = at(e, t, i, () => {}), o = u(nt(e).selectors, `${String(t)}:${n}`, r);
	return () => {
		o(), a();
	};
}
function at(e, t, n, r) {
	let { selecting: i } = nt(e), a = i.get(t);
	a || i.set(t, a = /* @__PURE__ */ new Map());
	let o = u(a, n, r);
	return () => {
		o(), !a.size && i.get(t) === a && i.delete(t);
	};
}
function ot(e, t, n) {
	if (e == null ? e = ut(t, e) : t ??= ut(e, t), st(e) && st(t)) {
		for (let r in e) Object.hasOwn(t, r) && Object.is(e[r], t[r]) || n(r);
		for (let r in t) Object.hasOwn(e, r) || n(r);
		return;
	}
	if (!Array.isArray(e) || !Array.isArray(t)) return [e, t].forEach(n);
	let r = 0, i = 0;
	for (; r < e.length && e[r] === t[r];) r++;
	for (; i < e.length - r && i < t.length - r && e[e.length - 1 - i] === t[t.length - 1 - i];) i++;
	for (let a of [e, t]) for (let e = r; e < a.length - i; e++) n(a[e]);
}
var st = (e) => !!e && Object.getPrototypeOf(e) === Object.prototype, ct = [], lt = {}, ut = (e, t) => Array.isArray(e) ? ct : st(e) ? lt : t;
// node_modules/@ui-sdk/core/dist/foundation/focus/collection.js
function dt(e, t, n, r) {
	if (t === "first") return 0;
	if (t === "last") return n - 1;
	let i = e + t;
	return r ? (i % n + n) % n : Math.max(0, Math.min(n - 1, i));
}
function ft(e, t, n, r, i = 0, a = 0) {
	return n - i < e ? Math.max(0, n - i) : n + r + a > e + t ? Math.max(0, n + r + a - t) : e;
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-engine.js
function pt(e, t) {
	if (e == null) return "";
	if (t) return t(e);
	if (typeof e == "string") return e;
	if (typeof e == "object") {
		let t = e.value ?? e.id;
		if (t != null && typeof t != "object") return String(t);
	}
	return String(e);
}
function mt(e) {
	return typeof e == "string" ? {
		value: e,
		label: e
	} : e;
}
var ht = (e) => typeof e == "object" && "type" in e && e.type === "group", gt = (e) => typeof e == "object" && "type" in e && e.type === "separator";
function _t(e, t) {
	let n = [];
	return e.forEach((e, r) => {
		if (!gt(e)) {
			if (ht(e)) for (let i of e.items) n.push(vt(mt(i), t, `group-${r}`));
			else n.push(vt(mt(e), t));
		}
	}), n;
}
function vt(e, t, n) {
	return {
		key: t(e.value),
		value: e.value,
		label: e.label,
		keywords: e.keywords,
		disabled: !!e.disabled,
		group: n
	};
}
function yt(e, t) {
	for (let n = e.parentElement; n; n = n.parentElement) {
		let r = getComputedStyle(n);
		if (/(auto|scroll)/.test(r.overflowY) && n.scrollHeight > n.clientHeight) {
			let t = e.getBoundingClientRect().top - n.getBoundingClientRect().top - n.clientTop + n.scrollTop, i = parseFloat(r.scrollPaddingTop) || 0, a = parseFloat(r.scrollPaddingBottom) || 0, o = ft(n.scrollTop, n.clientHeight, t, e.offsetHeight, i, a), s = Math.min(o, n.scrollHeight - n.clientHeight);
			s !== n.scrollTop && (n.scrollTop = s);
			return;
		}
		if (n === t) return;
	}
}
function bt(e, t) {
	let { store: n } = e, r = typeof e.focus == "function" ? e.focus : () => e.focus, i = j(), a = /* @__PURE__ */ new Map(), o = fe(), s = /* @__PURE__ */ new Set(), c, l, u, d, f = 0, p = 0, m = (t, n) => {
		if (n?.data === t) return n;
		let r = _t(t, e.toKey);
		return {
			data: t,
			flat: r,
			byKey: new Map(r.map((e) => [e.key, e]))
		};
	};
	function h() {
		let t = e.items();
		if (t) return c = m(t, c);
	}
	function g() {
		let t = e.emptyItems?.();
		return t && (l = m(t, l));
	}
	function _() {
		if (e.items() && (e.showEmpty?.() ?? !e.query().trim())) return g();
	}
	function v(e) {
		return h()?.byKey.get(e) ?? g()?.byKey.get(e);
	}
	function y() {
		let n = _() ?? h();
		if (!n) return;
		let r = e.query(), i = e.filter(), a = e.rank?.() ?? !1;
		if (u?.data !== n.data || u.query !== r || u.filter !== i || u.rank !== a) {
			let o = t.data(n.data, r, i, { rank: a });
			u = {
				data: n.data,
				query: r,
				filter: i,
				rank: a,
				list: o,
				flat: _t(o, e.toKey)
			};
		}
		return u;
	}
	function b(e, t) {
		let n = t.meta(), r = n.label ?? De(t.el);
		if (n.pinned) return r;
		let i = a.get(e);
		return i?.label !== r && (a.set(e, {
			...i,
			label: r,
			value: n.value
		}), f++), r;
	}
	function x(e, t) {
		let n = t.meta();
		return {
			key: e,
			value: n.value,
			label: b(e, t),
			keywords: n.keywords,
			get disabled() {
				return !!t.meta().disabled;
			},
			group: n.group,
			pinned: n.pinned
		};
	}
	let S = /* @__PURE__ */ new Map(), C = (e, t) => !!h() || E(e, t);
	function w(e, t) {
		return S.set(e, t), C(e, t);
	}
	function E(n, r) {
		let o = i.get(n), s = r.label ?? (o ? b(n, o) : a.get(n)?.label) ?? (typeof r.value == "string" ? r.value : "");
		return t.matches({
			value: r.value,
			label: s,
			keywords: r.keywords
		}, e.query(), e.filter());
	}
	function D(e) {
		if (!s.size) return e;
		let t = e.length ? i.get(e[0].key)?.el : void 0, n = [], r = [];
		for (let e of s) {
			let a = i.get(e);
			a?.el.isConnected && (t?.isConnected && T(a.el, t) ? n : r).push(x(e, a));
		}
		return n.length || r.length ? [
			...n,
			...e,
			...r
		] : e;
	}
	function O() {
		let t = i.list(), n = e.query(), r = e.filter();
		if (d?.order === t && d.query === n && d.filter === r && d.version === f) return d.list;
		let a = t.map((e) => x(e.key, e)).filter((e, n) => t[n].meta().pinned || E(e.key, e));
		return d = {
			order: t,
			query: n,
			filter: r,
			version: f,
			list: a
		}, a;
	}
	function k() {
		let e = y();
		return e ? D(e.flat) : O();
	}
	let A = (t) => t.disabled || !!e.blocked?.(t);
	function M(e) {
		if (e === null) return;
		let t = v(e);
		if (t) return t;
		let n = i.get(e);
		if (n) return x(e, n);
		let r = a.get(e);
		if (r) return {
			key: e,
			value: r.value,
			label: r.label,
			disabled: !1
		};
	}
	function N(t, n) {
		r() === "real" && n && e.active() && t.focus({ preventScroll: !0 }), e.keepInView?.() !== !1 && yt(t, (e.scrollRoot ?? e.container)?.());
	}
	function P(t, { focus: r = !0, event: a } = {}) {
		n.set({ highlighted: t });
		let o = k(), s = t === null ? -1 : o.findIndex((e) => e.key === t);
		e.onHighlight?.(t, s, a);
		let c = o.length - 1;
		if (e.skipDisabled) for (; c > 0 && o[c].disabled;) c--;
		if (s !== -1 && s === c && e.onLastReached?.(), t === null) return;
		let l = i.get(t)?.el;
		l?.isConnected && N(l, r);
	}
	function F(t, { loop: r = e.loop() && Math.abs(Number(t)) === 1 } = {}) {
		let i = k(), a = e.skipDisabled ? i.filter((e) => !e.disabled) : i;
		if (!a.length) return;
		let o = n.get().highlighted, s = a.findIndex((e) => e.key === o);
		if (s !== -1 || typeof t != "number") return a[dt(s, t, a.length, r)].key;
		let c = i.findIndex((e) => e.key === o);
		if (c !== -1) {
			let e = i.slice(0, c).filter((e) => !e.disabled).length;
			return a[dt(t > 0 ? e - 1 : e, t, a.length, r)].key;
		}
		return a[t > 0 ? 0 : a.length - 1].key;
	}
	function ee(e, t) {
		let n = F(e);
		n !== void 0 && P(n, { event: t });
	}
	function te(e, t) {
		let n = k().filter((e) => !e.pinned), r = o(e, n.map((e) => A(e) ? "" : e.label), n.findIndex((e) => e.key === t));
		return r === -1 ? void 0 : n[r];
	}
	function ne(e) {
		let t = e.ownerDocument;
		return !t.activeElement || t.activeElement === t.body;
	}
	let I = typeof MutationObserver > "u" ? void 0 : new MutationObserver(L);
	function L() {
		let e = n.get().highlighted, t = e === null ? void 0 : i.get(e)?.el;
		t?.isConnected && ne(t) && N(t, !0);
	}
	function re(t, i) {
		let a = () => n.get().highlighted === t && e.active();
		r() === "real" && a() && i.ownerDocument.activeElement !== i && queueMicrotask(() => {
			a() && i.isConnected && N(i, !0);
		});
	}
	function ie(t, n, r) {
		p++;
		let o = {
			key: t,
			el: n,
			meta: r
		}, c = i.add(o), l = r();
		if (l.pinned) s.add(t);
		else {
			let e = a.get(t);
			l.label !== void 0 && e?.label !== l.label && f++, a.set(t, {
				...e,
				label: l.label ?? e?.label ?? "",
				value: l.value,
				keywords: l.keywords,
				group: l.group
			});
		}
		return queueMicrotask(() => {
			i.get(t) === o && o.el.isConnected && (b(t, o), o.el.parentNode && I?.observe(o.el.parentNode, { childList: !0 }));
		}), e.onRegister?.(t), re(t, n), () => {
			i.get(t) === o && (c(), p++, s.delete(t), i.size() || I?.disconnect(), e.onRegister?.(t), queueMicrotask(() => R(t, n)));
		};
	}
	function R(t, a) {
		i.get(t) || v(t) || n.get().highlighted !== t || (n.set({ highlighted: null }), e.onHighlight?.(null, -1), r() === "real" && e.active() && ne(a) && e.container?.()?.focus({ preventScroll: !0 }));
	}
	return {
		entries: k,
		visibleData: y,
		dataItems: () => h()?.flat,
		find: M,
		disabled: A,
		isItemDisabled: (e) => !!M(e)?.disabled,
		highlight: P,
		move: ee,
		stepKey: F,
		firstEnabled: () => k().find((e) => !e.pinned && !A(e))?.key,
		search: te,
		register: ie,
		typing: () => o.active(),
		resetTyping: () => o.reset(),
		labelOf(e) {
			let t = v(e);
			if (t) return t.label;
			let n = i.get(e);
			return n ? b(e, n) : a.get(e)?.label;
		},
		valueOf(e) {
			let t = v(e);
			return t ? t.value : i.get(e)?.meta().value ?? a.get(e)?.value;
		},
		matches: w,
		listing(t) {
			let n = {}, r, o = !h() && e.query().trim() ? new Set(O().map((e) => e.key)) : void 0, s = (e, a, s) => {
				if (typeof n[e] == "string") return;
				let c = i.get(e), l = s ? a : c?.meta() ?? a, u = !o || o.has(e) || !c?.el.isConnected && E(e, l) ? "" : "-";
				l.index !== void 0 && (u += r ??= k().length), t && (u += t(e, l.value)), n[e] = u;
			};
			for (let [e, t] of S) s(e, t, !0);
			for (let [e, t] of a) s(e, t, !1);
			for (let e of h()?.flat ?? []) s(e.key, e, !1);
			for (let e of g()?.flat ?? []) s(e.key, e, !1);
			return n;
		},
		listingInputs: () => [
			e.items() ? s.size : p,
			e.items() ? 0 : f,
			e.query(),
			e.filter(),
			e.items(),
			e.emptyItems?.(),
			e.showEmpty?.(),
			e.rank?.()
		],
		selectable(e) {
			let t = [];
			for (let n of k()) n.pinned || n.disabled || (e === void 0 || (i.get(n.key)?.meta().group ?? n.group) === e) && t.push(n.key);
			return t;
		},
		count() {
			let e = 0;
			for (let t of k()) t.pinned || e++;
			return e;
		},
		groupMatches(e) {
			return h() ? !0 : i.list().some((t) => t.meta().group === e && E(t.key, t.meta()));
		},
		element: (e) => i.get(e)?.el,
		labelsVersion: () => f,
		remember(e, t, n, r) {
			let i = a.get(e), o = i?.keywords, s = i?.label === t && (!r || o?.length === r.length && r.every((e, t) => e === o[t]));
			i && s ? i.value !== n && a.set(e, {
				...i,
				value: n
			}) : (a.set(e, {
				...i,
				label: t,
				value: n,
				...r && { keywords: r }
			}), f++);
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox.js
function xt(e, t, n) {
	let r = se(t.trim());
	if (!r) return !0;
	let i = se(e);
	return n === "startsWith" ? i.startsWith(r, oe(i)) : i.includes(r);
}
function St(e, t, n) {
	if (n === !1 || n === void 0 || !t.trim()) return 1;
	if (typeof n == "function") {
		let r = n(e, t);
		return typeof r == "number" ? Math.max(0, r) : +!!r;
	}
	return +!![e.label, ...e.keywords ?? []].some((e) => xt(e, t, n));
}
function Ct(e, t, n) {
	return St(e, t, n) > 0;
}
function wt(e, t, n, { rank: r = !1 } = {}) {
	if (n === !1 || n === void 0 || !t.trim()) return e;
	if (r) return Et(e, t, n);
	let i = [], a, o = (e) => {
		a && i.length && i.push(a), a = void 0, i.push(e);
	};
	for (let r of e) if (gt(r)) a = r;
	else if (ht(r)) {
		let e = r.items.filter((e) => Ct(mt(e), t, n));
		e.length && o({
			...r,
			items: e
		});
	} else Ct(mt(r), t, n) && o(r);
	return i;
}
var Tt = (e, t) => t.score - e.score;
function Et(e, t, n) {
	let r = [], i, a = (e, t) => {
		r.push({
			entry: e,
			score: t,
			separator: r.length ? i : void 0
		}), i = void 0;
	};
	for (let r of e) {
		if (gt(r)) {
			i = r;
			continue;
		}
		if (ht(r)) {
			let e = [];
			for (let i of r.items) {
				let r = St(mt(i), t, n);
				r > 0 && e.push({
					entry: i,
					score: r
				});
			}
			if (!e.length) continue;
			e.sort(Tt), a({
				...r,
				items: e.map((e) => e.entry)
			}, e[0].score);
			continue;
		}
		let e = St(mt(r), t, n);
		e > 0 && a(r, e);
	}
	let o = [...r].sort(Tt);
	return o.some((e, t) => e !== r[t]) ? o.map((e) => e.entry) : r.flatMap((e) => e.separator ? [e.separator, e.entry] : [e.entry]);
}
var Dt = {
	data: wt,
	matches: Ct
};
function Ot(e) {
	return bt(e, Dt);
}
function kt(e, t) {
	return (n) => {
		if (n !== null) return n === "false" ? !1 : e.includes(n) ? n : t;
	};
}
function At(e, { apple: t }) {
	let { key: n } = e;
	if (n === "ArrowDown") return e.metaKey ? "last" : 1;
	if (n === "ArrowUp") return e.metaKey ? "first" : -1;
	if (n === "PageDown") return 10;
	if (n === "PageUp") return -10;
	let r = t && e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey;
	if (r && n === "n") return 1;
	if (r && n === "p") return -1;
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-value.js
var jt = /* @__PURE__ */ new Map();
function Mt(e, { maxLabels: t, getMoreLabel: n } = {}, r = "en-US") {
	if (t === void 0) return e.join(", ");
	let i = e.length > t ? [...e.slice(0, t), (n ?? ((e) => `${e} more`))(e.length - t)] : e;
	if (typeof Intl.ListFormat != "function") return i.join(", ");
	let a = n ? r : "en-US", o = jt.get(a);
	return o || jt.set(a, o = new Intl.ListFormat(a, { type: "conjunction" })), o.format(i);
}
function Nt(e) {
	return Array.isArray(e) ? e : e == null ? [] : [e];
}
var Pt = (e, t) => Array.isArray(t) ? m(e.values, t) : e.value === t;
function Ft(e) {
	let { store: t, options: n, listbox: r, toKey: i, onDestroy: a } = e, o, s = !1, c = !1, l = [], u, d, f = !1;
	a(h), v({ store: t }, ["value", "initial"], (e, t, n) => {
		if (e.multiple === void 0 || e.multiple === t.multiple) return;
		let r = (t) => e.multiple ? Nt(t) : Array.isArray(t) ? t[0] ?? null : t;
		return {
			initial: r(t.initial),
			...n.value === void 0 && { value: r(t.value) }
		};
	});
	function p(e) {
		let t = n(), { itemToValue: r } = t, a = u?.value === e ? u : void 0, s = o?.restoring === a ? o : void 0;
		if (s && s.value === e && s.options === t) return s;
		if (s && s.itemToValue === r && Pt(s, e)) return s.value = e, s.options = t, s;
		let c = [...Nt(e)], l = c.map((e, t) => a?.keys.get(t) ?? i(e));
		return o = {
			value: e,
			options: t,
			itemToValue: r,
			values: c,
			keys: l,
			set: new Set(l),
			restoring: a
		};
	}
	function h() {
		d?.(), d = u = void 0;
	}
	function g() {
		let e = u;
		if (!e) return;
		if (t.get().value !== e.value) return h();
		let n = [...Nt(e.value)], i = new Map(e.keys);
		for (let [t, a] of e.keys) {
			let e = r.valueOf(a);
			e !== void 0 && (n[t] = e, i.delete(t));
		}
		if (i.size === e.keys.size) return;
		let a = Array.isArray(e.value) ? n : n[0];
		i.size ? u = {
			value: a,
			keys: i
		} : h(), f = !0;
		try {
			t.set({ value: a });
		} finally {
			f = !1;
		}
	}
	let _ = () => p(t.get().value).values, y = () => p(t.get().value).keys;
	function b(e, r) {
		let i = n().isItemEqualToValue;
		return i && r !== void 0 ? _().some((e) => i(r, e)) : p(t.get().value).set.has(e);
	}
	function x(e) {
		let t = n().itemToLabel;
		if (t) return t(e);
		let a = r.labelOf(i(e));
		return a === void 0 ? typeof e == "string" ? e : i(e) : a;
	}
	function S() {
		s || (s = !0, queueMicrotask(() => {
			s = !1, t.set({ labels: r.labelsVersion() });
		}));
	}
	let C = () => y().filter((e) => r.labelOf(e) === void 0);
	return {
		values: _,
		keys: y,
		keysOf: (e) => p(e).keys,
		isSelected: b,
		labelOf: x,
		labels() {
			let e = _().map(x);
			return (e.length !== l.length || e.some((e, t) => e !== l[t])) && (l = e), l;
		},
		queueLabels: S,
		learn(e) {
			if (n().itemToLabel) return !1;
			let t = new Set(y().filter((e) => !r.element(e)));
			if (!t.size) return !1;
			let a = r.labelsVersion();
			for (let { value: n, label: a } of e(t)) r.remember(i(n), a, n);
			let o = r.labelsVersion() !== a;
			return o && c && S(), c = !0, o;
		},
		needsItems: (e) => C().length > 0 || e && y().length > 0,
		toggled(e, t) {
			return b(e, t) ? _().filter((t) => i(t) !== e) : [..._(), t];
		},
		without: (e) => _().filter((t) => i(t) !== e),
		empty: () => t.get().multiple ? [] : null,
		restore(e, n) {
			h();
			let i = [];
			try {
				let t = JSON.parse(e);
				Array.isArray(t) && (i = t);
			} catch {}
			let { multiple: a } = t.get();
			a || (i = i.slice(0, 1));
			let o = /* @__PURE__ */ new Map(), s = i.map((e, t) => {
				let n = r.valueOf(e);
				return n === void 0 && o.set(t, e), n ?? e;
			}), c = a ? s : s[0] ?? null;
			if (!o.size) return n(c);
			let l = {
				value: c,
				keys: o
			};
			if (u = l, n(c), u !== l) return;
			let f = t.get().value;
			if (!m(f, c)) return h();
			u = {
				value: f,
				keys: o
			}, d = t.subscribe(g);
		},
		stopRestoring: h,
		isFilling: () => f
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/bound-keys.js
var It = /* @__PURE__ */ new WeakMap();
function Lt(e, t) {
	let n = It.get(e);
	if (n) {
		n.push(t);
		return;
	}
	let i = [t];
	It.set(e, i), r(() => {
		It.delete(e);
		let t = {};
		for (let e of i) e(t);
		e.set(t);
	});
}
function Rt(e, t, n) {
	let r = (n) => Lt(e, (r) => {
		r[t] = n(r[t] ?? e.get()[t]);
	}), i = !0, a = !1;
	return r((e) => i ? (a = !0, [...e, n]) : e), () => {
		i = !1, r((e) => {
			if (!a) return e;
			let t = e.indexOf(n);
			return t === -1 ? e : e.filter((e, n) => n !== t);
		});
	};
}
function zt(e, t, { now: n = !1 } = {}) {
	let r = (r) => n ? e.set({ [t]: r }) : Lt(e, (e) => e[t] = r);
	return r(!0), () => r(!1);
}
function Bt(e, t) {
	Lt(e, (n) => {
		n[t] === void 0 && e.get()[t] === null && (n[t] = !1);
	});
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-steps.js
function Vt(e, t) {
	return V(Promise.resolve({
		reason: e,
		source: R(e, t)
	}));
}
function Ht(e) {
	let { popup: t, store: n, rules: r = {} } = e, i = "imperative", a, o, s;
	t.observe((e) => {
		let t = e ? void 0 : o ?? {
			reason: i,
			source: "programmatic"
		};
		if (o = void 0, t) return a?.resolve(t), a = void 0, t;
	}), e.onDestroy(() => {
		a?.resolve({
			reason: "unmount",
			source: "programmatic"
		}), a = void 0;
	});
	function c(e) {
		if (!a) {
			let e;
			a = {
				promise: V(new Promise((t) => e = t)),
				resolve: e
			};
		}
		if (e && !e.aborted) {
			let n = () => t.requestClose("imperative");
			e.addEventListener("abort", n, { once: !0 }), a.promise.then(() => e.removeEventListener("abort", n));
		}
		return a.promise;
	}
	function l(e = {}, t) {
		return u(e, t).result;
	}
	function u(a, o) {
		let { event: l, signal: u } = a;
		if (u?.aborted) return {
			opened: !1,
			result: Vt(i)
		};
		let d = a.reason ?? (l ? "trigger-press" : i), f = o ?? d, p = {
			...a,
			reason: f,
			payloadReason: d
		}, m = !1, h = (n = a.by ?? "imperative") => {
			s = a.anchor;
			let r = e.payload?.opening(a.trigger, a.payload, {
				reason: d,
				event: l
			});
			return t.opening(n, l), m = e.change(!0, {
				reason: f,
				event: l
			}), m || r?.(), m;
		};
		return n.get().open ? (t.opener() === "hover" && a.by !== "hover" && t.opening(a.by ?? "imperative", l), a.trigger === void 0 && e.payload?.reopening(a, { reason: d }) && a.anchor && (s = a.anchor), r.reopen?.(p, h), {
			opened: m,
			result: c(u)
		}) : (r.open ? r.open(p, h) : h(), {
			opened: m,
			result: m ? c(u) : Vt(f, l)
		});
	}
	function d(a = {}) {
		if (!n.get().open) return !1;
		let { event: s, returnValue: c } = a, l = a.reason ?? i;
		if (e.dismissal && !e.dismissal.allows(l, s)) return !1;
		let u = !1, d = () => {
			o = {
				reason: l,
				source: R(l, s),
				returnValue: c
			}, t.returnFocus(a.focus ?? e.returnFocus ?? !0);
			let n = e.change(!1, {
				reason: l,
				event: s,
				...c !== void 0 && { returnValue: c }
			});
			return n || (t.returnFocus(!0), o = void 0), u = n, n;
		};
		return r.close ? r.close({
			...a,
			reason: l
		}, d) : d(), u;
	}
	function f({ trigger: t, payload: n, anchor: r, reason: i, event: a }) {
		s = r, e.payload?.handOver(t, n, {
			reason: i,
			event: a
		});
	}
	let p = (e, t) => u({
		reason: i,
		event: t
	}, e).opened;
	return {
		api: {
			isOpen: () => n.get().open,
			setOpen: (e, { reason: t, event: n } = {}) => e ? p(t, n) : d({
				reason: t,
				event: n
			}),
			open: (e = {}) => l({
				...e,
				reason: e.reason ?? i
			}),
			close: ({ reason: e, event: t, returnValue: n } = {}) => d({
				reason: e,
				event: t,
				returnValue: n
			}),
			toggle: ({ reason: e, event: t } = {}) => n.get().open ? d({
				reason: e,
				event: t
			}) : p(e, t)
		},
		show: l,
		attempt: u,
		hide: d,
		takeOver: f,
		result: c,
		anchor: () => s
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/create-popup.js
function Ut(e, t) {
	let n = e, { store: r, element: i, options: a } = n, { preset: o } = t, s = t.slot ?? "content", c = t.trigger ?? "trigger", l = g(n), u = (e) => e !== void 0 && n.props(s, e) || we(n, s)[0]?.props || n.props(s) || {}, d = () => {
		if (y?.trigger) return y.trigger();
		let e = r.get().trigger;
		return e !== null && i(c, e) || i(c);
	}, f = null, p, m = () => {
		let e = r.get().trigger;
		if (y?.trigger || e === null || e === f) return d();
		let t = p ?? we(n, c).length <= 1;
		return i(c, e) ?? (t ? i(c) : void 0);
	}, h = r.get().open;
	r.subscribe(() => {
		let { open: e, trigger: t } = r.get();
		e !== h && (h = e, e && (f = t !== null && !i(c, t) ? t : null, p = we(n, c).length <= 1));
	});
	let _ = {
		label: n.label,
		role: t.role ?? o.role,
		store: r,
		options: a,
		onOptions: n.onOptions,
		onDestroy: n.onDestroy,
		element: i,
		parts: n.parts,
		preset: o,
		get popup() {
			return A;
		},
		get control() {
			return j;
		},
		triggerElement: d,
		triggerSlot: c,
		triggerDisabled: (e) => !!n.props(c, e)?.disabled,
		contentProps: u
	}, y = _.rules = t.rules?.(_), b = o.dismissal?.(a, y), x = o.presentation?.(_, b), S = o.press?.(_), C = o.group?.(_), w = o.hover?.(_, C), T = o.focus?.(_), E = o.triggerName?.(_);
	o.resetStyles?.prepare(n.label, s), o.placement?.prepare();
	function D(e, t) {
		if (o.modal !== void 0) return { modal: e.modal ?? (t.presentation === "sheet" || o.modal) };
	}
	function O() {
		let e = D(a(), r.get());
		e && r.set(e);
	}
	function k(e, t) {
		y?.dismiss ? y.dismiss(e, t) : j.hide({
			reason: e,
			...t
		});
	}
	let A = me({
		...t.behavior,
		preset: o.behavior,
		position: o.placement?.position,
		owner: {
			component: n.label,
			id: n.id
		},
		store: r,
		trigger: d,
		returnTrigger: m,
		contains: (e, t) => y?.contains ? y.contains(e, t) : !!d()?.contains(e) || !!S?.contains(e, t),
		close: k,
		modal: () => y?.modal?.() ?? Ee(r.get().modal),
		parent: () => y?.parent?.(),
		persistent: () => y?.persistent?.() ?? [],
		finalFocus: () => u().finalFocus,
		onEscape: (e) => y?.onEscape ? y.onEscape(e) : k("escape-key", {
			event: e,
			focus: !0
		}),
		onShow: (e) => y?.onShow?.(e),
		onOpenChange(e, t) {
			y?.onOpenChange?.(e, t), C?.change(e), e ? (x?.open(), O()) : (w?.clear(), T?.clear());
		},
		onOpenChangeComplete(e, t) {
			y?.onOpenChangeComplete?.(e, t), a().onOpenChangeComplete?.(e);
		}
	}), j = Ht({
		dismissal: b,
		popup: A,
		store: r,
		payload: o.payload?.(r, (e, t) => l("payload", e, t)),
		change: (e, t) => l("open", e, {
			...t,
			...y?.details?.()
		}),
		onDestroy: n.onDestroy,
		get returnFocus() {
			return y?.returnFocus;
		},
		rules: {
			open(e, t) {
				w?.clear(), C?.opening(e.event), y?.open ? y.open(e, t) : t();
			},
			reopen(e) {
				if (w?.clear(), y?.reopen) return y.reopen(e);
				let { trigger: t, payload: n, payloadReason: i, event: a } = e;
				t !== void 0 && t !== r.get().trigger && j.takeOver({
					trigger: t,
					payload: n,
					reason: i,
					event: a
				});
			},
			close: (e, t) => y?.close ? y.close(e, t) : t()
		}
	});
	O(), v(n, ["modal"], (e, t, n) => D(n, {
		...t,
		...e
	}));
	let M = r.get().modal;
	r.subscribe(() => {
		let { modal: e } = r.get();
		e !== M && (M = e, A.updateModal());
	});
	let N = {
		dismissal: b,
		presentation: x,
		press: S,
		group: C,
		hover: w,
		focus: T,
		triggerName: E,
		rules: y
	};
	return {
		...j.api,
		getPayload: () => r.get().payload,
		focus: () => d()?.focus(),
		internal: Object.assign(_, N)
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/dismissal.js
function Wt(e, t = {}) {
	let n = () => e().dismissible !== !1, r = (t, n) => e().onDismissAttempt?.({
		reason: t,
		event: n
	});
	return {
		allows(e, i) {
			let a = t.refusal?.(e) ?? (s(e) && !n() ? "attempt" : void 0);
			return !a || (a === "attempt" && e !== "focus-out" && e !== "window-blur" && (r(e, i), t.refused?.(e)), !1);
		},
		sheet: {
			dismissible: n,
			onDismissAttempt: (e) => r("swipe", e)
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/sides.js
function Gt(e, t = !1) {
	return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
var Kt = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
}, qt;
function Jt() {
	return qt ??= typeof CSS < "u" && typeof CSS.supports == "function" && [
		"position-anchor: --a",
		"position-try-fallbacks: flip-y",
		"position-visibility: always"
	].every((e) => CSS.supports(e)), qt;
}
var Yt = (e) => {
	let t = document.documentElement;
	return !e.x && !e.y && Math.abs(e.width - t.clientWidth) < 1 && Math.abs(e.height - t.clientHeight) < 1;
};
function Xt(e, t, n, r, i) {
	if (!Jt() || e.getRootNode() !== n.getRootNode() || !(t.width || t.height) || !Yt(i)) return !1;
	let a = (e) => e.split(",").some((e) => parseFloat(e) > 0);
	return !a(r.transitionDuration) && (r.animationName === "none" || !a(r.animationDuration));
}
function Zt(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o, collisionPadding: s } = r, c = t === "top" || t === "bottom", [l, u] = c ? ["left", "right"] : ["top", "bottom"], d = c ? i.width : i.height, f = n === "start" ? `anchor(${l}) + ${o}px` : n === "end" ? `anchor(${u}) - ${d + o}px` : `anchor(center) - ${d / 2 - o}px`, p = Kt[t];
	return {
		[p]: `round(anchor(${t}), 1px)`,
		[t]: "auto",
		[`margin-${p}`]: `${a}px`,
		[`margin-${t}`]: `${s}px`,
		[l]: `round(min(max(${f}, min(${s}px, anchor(${u}))), max(100% - ${d + s}px, anchor(${l}) - ${d}px)), 1px)`,
		"position-anchor": e,
		"position-try-fallbacks": c ? "flip-y" : "flip-x",
		"position-visibility": "always"
	};
}
var Qt = /* @__PURE__ */ new WeakMap(), $t = 0;
function en(e) {
	let t = Qt.get(e);
	if (t || (t = `--ui-anchor-${++$t}`, Qt.set(e, t)), !e.style.getPropertyValue("anchor-name").split(",").some((e) => e.trim() === t)) {
		let n = getComputedStyle(e).getPropertyValue("anchor-name");
		e.style.setProperty("anchor-name", n && n !== "none" ? `${n}, ${t}` : t);
	}
	return t;
}
function tn(e) {
	let t = Qt.get(e), n = e.style.getPropertyValue("anchor-name").split(",").map((e) => e.trim()).filter((e) => e && e !== t);
	n.length ? e.style.setProperty("anchor-name", n.join(", ")) : e.style.removeProperty("anchor-name"), e.getAttribute("style") || e.removeAttribute("style");
}
// node_modules/@ui-sdk/core/dist/foundation/platform/moves.js
var nn = /* @__PURE__ */ new Map(), rn = () => {}, an = rn, on = (e) => nn.forEach((t, n) => e.target instanceof Node && t?.contains(e.target) || n()), sn = (e) => nn.forEach((t, n) => e.some((e) => e.attributeName != "aria-activedescendant" && !t?.contains(e.target)) && n());
function cn() {
	let e = new AbortController(), t = {
		capture: !0,
		passive: !0,
		signal: e.signal
	}, n = [
		[document, [
			"scroll",
			"load",
			"input",
			"pointermove",
			"focusin",
			"transitionstart",
			"animationstart"
		]],
		[window, ["resize"]],
		[window.visualViewport, ["resize", "scroll"]],
		[document.fonts, ["loadingdone"]]
	];
	for (let [e, r] of n) for (let n of r) e?.addEventListener(n, on, t);
	let r = new MutationObserver(sn);
	return r.observe(document, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		e.abort(), r.disconnect();
	};
}
var ln = /* @__PURE__ */ new Map();
function un(e) {
	let t = new AbortController(), n = {
		capture: !0,
		passive: !0,
		signal: t.signal
	};
	for (let t of [
		"scroll",
		"load",
		"transitionstart",
		"animationstart"
	]) e.addEventListener(t, on, n);
	let r = new MutationObserver(sn);
	return r.observe(e, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		t.abort(), r.disconnect();
	};
}
function dn(e) {
	let t = [];
	for (let n = e; n;) n.nodeType === 11 && "host" in n ? (t.push(n), n = n.host) : n = n.assignedSlot ?? n.parentNode;
	return t;
}
function fn(e) {
	let t = [...e];
	for (let e of t) {
		let t = ln.get(e) ?? {
			count: 0,
			stop: un(e)
		};
		t.count++, ln.set(e, t);
	}
	return () => {
		for (let e of t.splice(0)) {
			let t = ln.get(e);
			--t.count || (t.stop(), ln.delete(e));
		}
	};
}
function pn(e, t) {
	nn.size || (an = cn());
	let n = typeof ResizeObserver == "function" ? new ResizeObserver(e) : void 0;
	return t && n?.observe(t), nn.set(e, n && t), () => {
		n?.disconnect(), nn.delete(e), nn.size || (an(), an = rn);
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/position.js
function mn(e) {
	let t = e;
	if (!e.getClientRects().length && (getComputedStyle(e).display !== "contents" || (t = e.ownerDocument.createRange(), t.selectNodeContents(e), !t.getClientRects().length))) return;
	let { x: n, y: r, width: i, height: a } = t.getBoundingClientRect();
	return {
		x: n,
		y: r,
		width: i,
		height: a
	};
}
function hn(e) {
	let t = "getBoundingClientRect" in e ? e.getBoundingClientRect() : {
		width: 0,
		height: 0,
		...e
	};
	return {
		x: t.x,
		y: t.y,
		width: t.width,
		height: t.height,
		left: t.x,
		top: t.y,
		right: t.x + t.width,
		bottom: t.y + t.height
	};
}
var gn = (e) => e === "top" || e === "bottom";
function _n(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o } = i, s = n === "top" || n === "bottom", c = 0, l = 0;
	return n === "bottom" && (l = e.y + e.height + a), n === "top" && (l = e.y - t.height - a), n === "right" && (c = e.x + e.width + a), n === "left" && (c = e.x - t.width - a), s ? (r === "start" && (c = e.x + o), r === "center" && (c = e.x + e.width / 2 - t.width / 2 + o), r === "end" && (c = e.x + e.width - t.width - o)) : (r === "start" && (l = e.y + o), r === "center" && (l = e.y + e.height / 2 - t.height / 2 + o), r === "end" && (l = e.y + e.height - t.height - o)), {
		x: c,
		y: l
	};
}
function vn(e, t, n, r, i) {
	return e === "bottom" ? t.y + n.height - (r.y + r.height - i) : e === "top" ? r.y + i - t.y : e === "right" ? t.x + n.width - (r.x + r.width - i) : r.x + i - t.x;
}
function yn(e, t, n, r) {
	let { sideOffset: i, collisionPadding: a } = r, o = e === "bottom" ? n.y + n.height - a - (t.y + t.height + i) : e === "top" ? t.y - i - a - n.y : n.height - a * 2, s = e === "right" ? n.x + n.width - a - (t.x + t.width + i) : e === "left" ? t.x - i - a - n.x : n.width - a * 2;
	return {
		width: Math.max(0, s),
		height: Math.max(0, o)
	};
}
var bn = (e, t, n = !1) => n && gn(e) && t !== "center" ? t === "start" ? "end" : "start" : t, xn = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function Sn(e, t, n, r) {
	let i = {
		x: 0,
		y: 0,
		...n
	}, a = {
		...r,
		side: Gt(r.side, r.rtl)
	}, o = bn(a.side, a.align, a.rtl), s = a.side, c = _n(e, t, s, o, a), l = vn(s, c, t, i, a.collisionPadding);
	if (l > 0) {
		let n = Kt[s], r = _n(e, t, n, o, a);
		vn(n, r, t, i, a.collisionPadding) < l && (s = n, c = r);
	}
	let u = a.collisionPadding, d = yn(s, e, i, a);
	if (vn(s, c, t, i, u) > 0 && ((s === "top" || s === "bottom") && t.height && e.height >= t.height ? (c.y = xn(xn(c.y, i.y + u, i.y + i.height - t.height - u), e.y, e.y + e.height - t.height), d.height = Math.max(0, i.height - u * 2)) : (s === "left" || s === "right") && t.width && e.width >= t.width && (c.x = xn(xn(c.x, i.x + u, i.x + i.width - t.width - u), e.x, e.x + e.width - t.width), d.width = Math.max(0, i.width - u * 2))), s === "top" || s === "bottom") {
		let n = xn(c.x, i.x + u, i.x + i.width - t.width - u);
		c.x = n === c.x ? n : xn(n, e.x - t.width, e.x + e.width);
	} else {
		let n = xn(c.y, i.y + u, i.y + i.height - t.height - u);
		c.y = n === c.y ? n : xn(n, e.y - t.height, e.y + e.height);
	}
	return {
		...c,
		side: s,
		align: a.align,
		available: d
	};
}
var Cn = 3, wn = 500, Tn = ["--available-height", "--available-width"], En = !1;
function Dn() {
	En || (En = !0, Oe(() => Ae(Tn)));
}
function On(e) {
	let t = /* @__PURE__ */ new Map(), n = (e, n) => t.get(e) !== n && (t.set(e, n), !0);
	return {
		style(t, r) {
			n(`style:${t}`, r) && e.style.setProperty(t, r);
		},
		attribute(t, r) {
			n(t, r) && (r === null ? e.removeAttribute(t) : e.setAttribute(t, r));
		},
		reset: () => t.clear()
	};
}
function kn() {
	let e = window.visualViewport;
	return {
		x: e?.offsetLeft ?? 0,
		y: e?.offsetTop ?? 0,
		width: e?.width ?? document.documentElement.clientWidth,
		height: e?.height ?? document.documentElement.clientHeight
	};
}
function An(e, t, n = {}) {
	let r = () => typeof n == "function" ? n() : n, i = () => typeof e == "function" ? e() : e, a = (e) => ({
		side: e.side ?? "bottom",
		align: e.align ?? "start",
		sideOffset: Number(e.sideOffset ?? 4),
		alignOffset: Number(e.alignOffset ?? 0),
		collisionPadding: Number(e.collisionPadding ?? 8)
	});
	Ae(Tn), Object.assign(t.style, {
		position: "fixed",
		inset: "auto",
		margin: "0",
		left: "0",
		top: "0"
	});
	let o = On(t), s = getComputedStyle(t), c, l = "", u = !1, d = !1, f = !1, p = [], m = () => {}, h = !1, g, _ = {
		left: "0",
		top: "0"
	}, v, y = /* @__PURE__ */ new Set();
	function b(e = {
		left: "0",
		top: "0"
	}) {
		g && tn(g.anchor), g = void 0;
		for (let e of y) o.style(e, "");
		y.clear(), l = "", o.style("inset", "auto"), o.style("margin", "0"), o.style("left", e.left), o.style("top", e.top);
	}
	function x() {
		if (f) return !1;
		let e = r(), n = a(e), S = Number(e.arrowPadding ?? 6), C = i();
		if (!C) return !1;
		let w = "nodeType" in C ? C : void 0, T = w && mn(w);
		if (w && u && (!w.isConnected || !T)) return g && b(_), !1;
		let E = w ? dn(w) : [];
		(E.length !== p.length || E.some((e, t) => e !== p[t])) && (m(), p = E, m = fn(E)), d = !w && "getBoundingClientRect" in C;
		let D = kn();
		if (g && (w !== g.anchor || !Yt(D)) && b(), h) g && en(g.anchor);
		else if (h = !0, w && T && Xt(w, T, t, s, D)) g = {
			anchor: w,
			name: en(w)
		};
		else for (let e of jn) t.style.getPropertyValue(e) && t.style.removeProperty(e);
		let O = !u, k = t.style.transition;
		O && (t.style.transition = "none");
		let A = hn(T ?? C), j = {
			width: t.offsetWidth,
			height: t.offsetHeight
		}, M = Mn(e), N = M ? {
			width: M.offsetWidth,
			height: M.offsetHeight
		} : void 0, P = [
			A.x,
			A.y,
			A.width,
			A.height,
			j.width,
			j.height,
			D.x,
			D.y,
			D.width,
			D.height,
			N?.width,
			N?.height,
			...Object.values(n),
			S
		].join();
		if (P === l && (!M || M === c?.el)) return !1;
		l = P;
		let F = {
			left: t.clientLeft,
			top: t.clientTop,
			width: t.clientWidth,
			height: t.clientHeight
		}, ee = s.direction === "rtl", te = Pn(s, j);
		if (g) {
			let e = Gt(n.side, ee), t = Zt(g.name, e, bn(e, n.align, ee), n, te);
			for (let [e, n] of Object.entries(t)) y.add(e), o.style(e, n);
		}
		let ne = In(t.getBoundingClientRect(), te, s), { scale: I } = ne, L = {
			width: te.width * I.x,
			height: te.height * I.y
		}, re = {
			...n,
			sideOffset: n.sideOffset * (gn(n.side) ? I.y : I.x),
			alignOffset: n.alignOffset * (gn(n.side) ? I.x : I.y),
			rtl: ee
		}, ie = {
			x: A.x,
			y: A.y,
			width: A.width,
			height: A.height
		}, R = Sn(ie, L, D, re), z = v;
		v = ie;
		let B = (e) => Math.abs(ne.x - e.x) <= 1 && Math.abs(ne.y - e.y) <= 1;
		if (g) {
			let e = B(R), n = !e && !!z && B(Sn(z, L, D, re));
			if (!e && !n) return b(), t.style.transition = k, x();
			n && (l = ""), _ = {
				left: `${parseFloat(s.left) + parseFloat(s.marginLeft)}px`,
				top: `${parseFloat(s.top) + parseFloat(s.marginTop)}px`
			};
		} else {
			let e = {
				x: ne.x - (parseFloat(s.left) || 0) * I.x,
				y: ne.y - (parseFloat(s.top) || 0) * I.y
			}, n = t.ownerDocument.defaultView?.devicePixelRatio || 1, r = (e) => Math.round(e * n) / n;
			o.style("left", `${r((R.x - e.x) / I.x)}px`), o.style("top", `${r((R.y - e.y) / I.y)}px`);
		}
		let ae = gn(R.side) ? I.x : I.y;
		O && (u = !0, s.left, t.style.transition = k), o.attribute("data-side", R.side), o.attribute("data-align", R.align), o.style("--available-height", `${R.available.height / I.y}px`), o.style("--available-width", `${R.available.width / I.x}px`), o.style("--anchor-width", `${A.width / I.x}px`), o.style("--anchor-height", `${A.height / I.y}px`);
		let [oe, se] = zn(R.side, R.align, ee, A, L, R);
		o.style("--transform-origin", `${Math.round(oe / I.x)}px ${Math.round(se / I.y)}px`);
		let ce = {
			x: R.x + F.left * I.x,
			y: R.y + F.top * I.y,
			width: F.width * I.x,
			height: F.height * I.y
		}, V = Rn(A, ce, R.side, S * ae);
		if (o.style("--arrow-offset", `${Math.round(V / ae)}px`), M && N) {
			let e = Ln(A, {
				...ce,
				...L
			}, {
				width: N.width * I.x,
				height: N.height * I.y
			}, R.side, S * ae), t = Math.round(e.offset / ae);
			c?.el !== M && (c = {
				el: M,
				write: On(M)
			});
			let { write: n } = c;
			n.style("position", "absolute"), n.style("left", gn(R.side) ? `${t}px` : ""), n.style("top", gn(R.side) ? "" : `${t}px`), n.attribute("data-side", R.side), n.attribute("data-align", R.align), n.attribute("data-arrow-clamped", e.clamped ? "" : null);
		}
		return !0;
	}
	let S = 0, C = 0;
	function w() {
		S = 0, C = x() ? 0 : C + 1, (C < Cn || d) && (S = requestAnimationFrame(w));
	}
	function T() {
		C = 0, S ||= requestAnimationFrame(w);
	}
	let E = pn(T, t), D = setInterval(() => S || x() && T(), wn);
	x(), T();
	let O = () => {
		cancelAnimationFrame(S), clearInterval(D), E(), m(), p = [], f = !0;
	}, k = r(), A = Nn(k), j = Mn(k);
	function M() {
		let e = r(), t = Nn(e), n = Mn(e);
		(t !== A || n !== j) && (A = t, j = n, T());
	}
	return Object.assign(O, {
		follow: M,
		place() {
			u = !1, l = "", o.reset(), c?.write.reset(), x();
		}
	});
}
var jn = [
	"position-anchor",
	"position-try-fallbacks",
	"position-visibility"
], Mn = (e) => typeof e.arrow == "function" ? e.arrow() : e.arrow, Nn = (e) => [
	e.side,
	e.align,
	e.sideOffset,
	e.alignOffset,
	e.collisionPadding,
	e.arrowPadding
].join();
function Pn(e, t) {
	let n = (t) => parseFloat(e.getPropertyValue(t)) || 0, r = (t, r) => e.boxSizing === "border-box" ? 0 : n(`padding-${t}`) + n(`padding-${r}`) + n(`border-${t}-width`) + n(`border-${r}-width`), i = parseFloat(e.width) + r("left", "right"), a = parseFloat(e.height) + r("top", "bottom"), o = {
		width: Math.abs(i - t.width) < 1,
		height: Math.abs(a - t.height) < 1
	};
	return {
		width: o.width ? i : t.width,
		height: o.height ? a : t.height,
		exact: o
	};
}
var Fn = (e) => {
	let t = parseFloat(e) || 0;
	return e.endsWith("turn") ? t * 2 * Math.PI : e.endsWith("grad") ? t * Math.PI / 200 : e.endsWith("rad") ? t : t * Math.PI / 180;
};
function In(e, t, n) {
	let [r = 0, i = 0] = n.transformOrigin.split(" ").map((e) => parseFloat(e) || 0), a = (e, t) => e ? e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0 : 0, o = n.translate && n.translate !== "none" ? n.translate.split(" ") : [], s = a(o[0], t.width), c = a(o[1], t.height), l = n.rotate && n.rotate !== "none" ? n.rotate.split(" ") : [], [u, d, f] = {
		x: [
			1,
			0,
			0
		],
		y: [
			0,
			1,
			0
		],
		z: [
			0,
			0,
			1
		]
	}[l[0]] ?? (l.length === 4 ? l.slice(0, 3).map(parseFloat) : [
		0,
		0,
		1
	]), p = Math.hypot(u, d, f) || 1, [m, h, g] = [
		u / p,
		d / p,
		f / p
	], _ = l.length ? Fn(l[l.length - 1]) : 0, [v, y] = [Math.cos(_), Math.sin(_)], b = [
		v + (1 - v) * m * m,
		(1 - v) * m * h - y * g,
		(1 - v) * m * h + y * g,
		v + (1 - v) * h * h
	], [x = 1, S = x] = n.scale && n.scale !== "none" ? n.scale.split(" ").map(parseFloat) : [], C = /^matrix(3d)?\((.*)\)$/.exec(n.transform ?? ""), w = C?.[2].split(",").map(parseFloat) ?? [], [T, E, D, O, k, A, j, M, N] = C ? C[1] ? [
		w[0],
		w[1],
		w[4],
		w[5],
		w[12],
		w[13],
		w[3],
		w[7],
		w[15]
	] : [
		...w,
		0,
		0,
		1
	] : [
		1,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		1
	], P = (e, t) => {
		let [n, a] = [e - r, t - i], o = j * n + M * a + N || 1, l = x * (T * n + D * a + k) / o, u = S * (E * n + O * a + A) / o;
		return [r + s + b[0] * l + b[1] * u, i + c + b[2] * l + b[3] * u];
	}, F = [
		P(0, 0),
		P(t.width, 0),
		P(0, t.height),
		P(t.width, t.height)
	], ee = F.map(([e]) => e), te = F.map(([, e]) => e), ne = Math.min(...ee), I = Math.min(...te), L = (e, t, n = !1) => t > .01 && Math.abs(e - t) >= (n ? .05 : 1) ? e / t : 1, re = {
		x: L(e.width, Math.max(...ee) - ne, t.exact?.width),
		y: L(e.height, Math.max(...te) - I, t.exact?.height)
	};
	return {
		x: e.x - re.x * ne,
		y: e.y - re.y * I,
		scale: re
	};
}
function Ln(e, t, n, r, i) {
	let a = r === "top" || r === "bottom", o = a ? n.width : n.height, s = (a ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y) - o / 2, c = (a ? t.width : t.height) - o - i, l = Math.max(i, Math.min(s, c));
	return {
		offset: Math.round(l),
		clamped: Math.abs(l - s) > .5
	};
}
function Rn(e, t, n, r) {
	let i = n === "top" || n === "bottom", a = i ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y, o = i ? t.width : t.height;
	return Math.round(Math.min(Math.max(a, r), Math.max(r, o - r)));
}
function zn(e, t, n, r, i, a) {
	if (e === "top" || e === "bottom") {
		let o = n ? r.right - a.x : r.left - a.x, s = n ? r.left - a.x : r.right - a.x;
		return [t === "center" ? r.left + r.width / 2 - a.x : t === "start" ? o : s, e === "bottom" ? 0 : i.height];
	}
	let o = t === "center" ? r.top + r.height / 2 - a.y : t === "start" ? r.top - a.y : r.bottom - a.y;
	return [e === "right" ? 0 : i.width, o];
}
// node_modules/@ui-sdk/core/dist/foundation/text/accessible-name.js
var Bn = [
	["button", "button"],
	["a[href]", "link"],
	["input[type=checkbox][switch]", "switch"],
	["input[type=checkbox]", "checkbox"],
	["input[type=radio]", "radio"],
	["input[type=range]", "slider"],
	["dialog", "dialog"],
	["h1, h2, h3, h4, h5, h6", "heading"]
], Vn = /* @__PURE__ */ new Set([
	"button",
	"cell",
	"checkbox",
	"columnheader",
	"gridcell",
	"heading",
	"link",
	"menuitem",
	"menuitemcheckbox",
	"menuitemradio",
	"option",
	"radio",
	"row",
	"rowheader",
	"switch",
	"tab",
	"treeitem"
]);
function Hn(e) {
	return e.getAttribute("role")?.trim().split(/\s+/)[0] || (Bn.find(([t]) => e.matches(t))?.[1] ?? "");
}
function Un(e) {
	if (e.hasAttribute("hidden") || e.getAttribute("aria-hidden") === "true") return !0;
	let t = e.ownerDocument.defaultView?.getComputedStyle(e);
	return t?.display === "none" || t?.visibility === "hidden";
}
function Wn(e, t) {
	return e.getRootNode().getElementById?.(t) ?? null;
}
function Gn(e) {
	return (e.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((t) => t && Wn(e, t)).filter((e) => !!e).map((e) => e.getAttribute("aria-label") ?? Jn(e, !0)).join(" ");
}
function Kn(e) {
	return e.localName === "img" ? e.getAttribute("alt") ?? "" : e.localName === "svg" ? [...e.children].find((e) => e.localName === "title")?.textContent ?? "" : "";
}
function qn(e, t, n) {
	if (e.matches("input, select, textarea")) return "";
	let r = !t && Gn(e) || e.getAttribute("aria-label")?.trim() || Kn(e);
	if (r) return ` ${r} `;
	if (e.localName === "svg") return "";
	let i = Jn(e, t, n), a = e.getAttribute("title");
	return i || (a ? ` ${a} ` : "");
}
function Jn(e, t = !1, n = Un(e)) {
	let r = "";
	for (let i of e.childNodes) i.nodeType === Node.TEXT_NODE ? r += i.nodeValue : i.nodeType === Node.ELEMENT_NODE && (n || !Un(i)) && (r += qn(i, t, n));
	return r;
}
var Yn = (e) => e.replace(/\s+/g, " ").trim(), Xn = (e) => [...e.labels ?? []].map((e) => Jn(e)).join(" "), Zn = [
	Gn,
	(e) => e.getAttribute("aria-label") ?? "",
	Xn,
	Kn,
	(e) => Vn.has(Hn(e)) ? Jn(e) : "",
	(e) => e.getAttribute("title") ?? ""
];
[...Zn.filter((e) => e !== Xn)];
function Qn(e, t) {
	for (let n of t) {
		let t = Yn(n(e));
		if (t) return t;
	}
	return "";
}
function $n(e) {
	return Qn(e, Zn);
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-features.js
function er(e, t, n) {
	if (typeof t != "string") return t ?? n();
	let r = e.getRootNode();
	return (r === e.ownerDocument ? null : r.querySelector(t)) ?? e.ownerDocument.querySelector(t);
}
function tr(e, t, n) {
	return {
		side: e.side ?? t.side ?? "bottom",
		align: e.align ?? t.align,
		sideOffset: e.sideOffset ?? t.sideOffset ?? 4,
		alignOffset: e.alignOffset ?? t.alignOffset ?? 0,
		collisionPadding: e.collisionPadding,
		arrow: n,
		arrowPadding: e.arrowPadding
	};
}
var nr = {
	position: An,
	prepare: () => _(Dn),
	anchor: er,
	options: tr
}, rr, ir = () => rr ??= import("./sheet-presentation-BKxZMwo0.js"), ar = (e) => W && matchMedia(e).matches;
function or(e, t, n, r, i) {
	let a = () => {
		let e = n(), t = e === "auto" && ar("(max-width: 640px) and (pointer: coarse)");
		return e === "sheet" || t ? "sheet" : r;
	}, o = () => e.set({ presentation: a() }), s = n();
	return s === "sheet" && o(), W && !rr && (s === "sheet" || s === "auto" && ar("(pointer: coarse)")) && (window.requestIdleCallback ?? setTimeout)(() => ir().then((e) => e.prepareVariables())), {
		open: o,
		resolve: a,
		bind(r, a) {
			let s = t();
			if (n() === "auto" && s.opener() === "initial" && e.get().open && queueMicrotask(o), e.get().presentation !== "sheet") return s.bind(r, a);
			let c, l = !1, u = () => r.hidden ||= !0, d = new MutationObserver(u), f = (e) => {
				d.disconnect(), l || (c = e());
			};
			ir().then(({ presentSheet: e }) => f(() => e(r, s, {
				...i?.sheet,
				...a
			})), () => f(() => s.bind(r, a))), u(), d.observe(r, { attributeFilter: ["hidden"] });
			let p = H(r);
			return () => {
				l = !0, d.disconnect(), p(), c?.();
			};
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-presets.js
function sr(e, t) {
	let n = e.preset.behavior === "dialog";
	return n && e.store.set({ presentation: "dialog" }), or(e.store, () => e.popup, () => e.rules?.presentation ? e.rules.presentation() : e.options().presentation, n ? "dialog" : "popover", t);
}
var cr = {
	behavior: "select",
	modal: "pointer",
	dismissal: Wt,
	placement: nr,
	presentation: sr
}, lr = {};
function ur(e, t, n) {
	let r;
	c({ store: e }, ["listing"], (e) => {
		let i = [...t.listingInputs(), ...n?.inputs() ?? []];
		if (!r || !m(i, r.inputs)) {
			let a = t.listing(n?.entry);
			r = {
				inputs: i,
				listing: dr(e.listing, a) ? e.listing : a
			};
		}
		return { listing: r.listing };
	}, { live: !1 });
}
function dr(e, t) {
	for (let n in e) if (e[n] !== t[n]) return !1;
	for (let n in t) if (typeof e[n] != "string") return !1;
	return !0;
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-parts.js
var fr = [], pr = [
	"ArrowDown",
	"ArrowUp",
	"PageDown",
	"PageUp",
	"ctrl+n",
	"ctrl+p"
], mr = (e) => P(e) || e.readOnly, hr = (e) => ({
	"data-disabled": P(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0
});
function gr(e, t, n) {
	let r = e.ownerDocument.createDocumentFragment(), i = () => {
		t() && r.childNodes.length ? e.append(r) : !t() && e.childNodes.length && r.append(...Array.from(e.childNodes));
	};
	i();
	let a = n(i);
	return () => {
		a(), r.childNodes.length && e.append(r);
	};
}
function _r(e, t) {
	return e === void 0 ? {} : {
		"aria-posinset": String(e + 1),
		"aria-setsize": String(t.entries().length)
	};
}
function vr(e, { api: t, key: n, props: r }) {
	return t.internal.listbox.register(n, e, () => {
		let e = t.internal.itemProps(n) ?? r;
		return {
			value: e.value,
			label: e.label,
			keywords: e.keywords,
			disabled: e.disabled,
			group: e.group,
			index: e.index
		};
	});
}
function yr(e, { api: t, key: n, props: r }) {
	let i = vr(e, {
		api: t,
		key: n,
		props: r
	});
	return t.internal.selection.isSelected(n, r.value) && t.internal.selection.queueLabels(), i;
}
function br() {
	return {
		props: { id: "id" },
		role: "group",
		attrs: (e, { id: t, key: n, api: r }) => ({
			"aria-labelledby": xr(e, t, n),
			hidden: r.internal.listbox.groupMatches(n) ? void 0 : ""
		})
	};
}
var xr = (e, t, n) => e.groupLabels.includes(n) ? `${t}-group-${h(n)}` : void 0;
function Sr() {
	return {
		role: "none",
		attrs: (e, { api: t }) => ({
			"aria-hidden": "true",
			hidden: t.internal.filterQuery() && !e.items ? "" : void 0
		})
	};
}
function Cr() {
	let e = (e, t) => t.internal.isEmpty(e);
	return {
		props: { stash: "boolean" },
		state: (t, { api: n }) => ({
			loading: t.status === "loading",
			empty: e(t, n),
			query: t.query
		}),
		role: "status",
		attrs: (t, { api: n }) => ({
			"aria-live": "polite",
			"aria-atomic": "true",
			"data-empty": e(t, n) ? "" : void 0,
			"data-loading": t.status === "loading" ? "" : void 0
		}),
		bind(t, { api: n, store: r, props: i }) {
			if (i.stash) return gr(t, () => e(r.get(), n), r.subscribe);
		}
	};
}
function wr() {
	return {
		state: (e, { api: t }) => ({
			status: e.status,
			loading: e.status === "loading",
			count: t.internal.itemCount()
		}),
		role: "status",
		attrs: (e) => ({
			"aria-live": "polite",
			"aria-atomic": "true",
			"data-loading": e.status === "loading" ? "" : void 0
		})
	};
}
function Tr({ focusOnSelfClick: e }) {
	return {
		attrs: (e) => ({
			...hr(e),
			...i(e.open)
		}),
		bind: (t, n) => Er(t, n, { focusOnSelfClick: e })
	};
}
function Er(e, { api: t, store: n }, { focusOnSelfClick: r }) {
	let { selection: i } = t.internal, a = y(e, {
		value: () => {
			let e = i.keys();
			return n.get().multiple ? e : e[0] ?? null;
		},
		name: () => n.get().name,
		state: () => JSON.stringify(i.keys()),
		restore: t.internal.restore,
		valueMissing: () => n.get().required && i.keys().length === 0,
		message: () => x("select"),
		anchor: t.internal.controlElement,
		focus: t.focus,
		reset: t.internal.reset,
		disabled: t.internal.setFormDisabled,
		subscribe: n.subscribe
	}), o = () => {};
	queueMicrotask(() => {
		let n = t.internal.controlElement();
		n && (o = te(e, n));
	});
	let s = (n) => {
		n.target === e && t.focus();
	};
	return r && e.addEventListener("click", s), () => {
		a(), o(), e.removeEventListener("click", s);
	};
}
function Dr(e) {
	return {
		attrs: (t, { id: n, api: r }) => {
			let i = r.internal.selection.keysOf(t.value);
			return {
				id: `${n}-${e}`,
				name: t.multiple ? void 0 : t.name,
				value: t.multiple ? i.join(",") : i[0] ?? "",
				form: t.form,
				autocomplete: t.autoComplete,
				required: t.required ? "" : void 0,
				disabled: t.disabled ? "" : void 0,
				"aria-hidden": "true",
				tabindex: "-1",
				style: L
			};
		},
		bind: (e, { api: t, store: n }) => p(e, {
			value: () => {
				let e = t.internal.selection.keys();
				return n.get().multiple ? e.join(",") : e[0] ?? "";
			},
			subscribe: n.subscribe,
			focus: t.focus,
			autofill: t.internal.autofill,
			reset: t.internal.reset,
			disabled: t.internal.setFormDisabled
		})
	};
}
function Or() {
	return {
		props: { value: "string" },
		attrs: (e, { props: t }) => ({
			type: "hidden",
			name: e.name,
			value: t.value,
			form: e.form,
			disabled: P(e) ? "" : void 0
		})
	};
}
function kr() {
	return {
		props: {
			item: {
				kind: "string",
				from: "item.value",
				required: !0
			},
			keepMounted: "boolean",
			id: "id"
		},
		present: (e, { props: t, api: n }) => !!t.keepMounted || n.internal.selection.isSelected(t.item),
		state: (e, { props: t, api: n }) => ({ selected: n.internal.selection.isSelected(t.item) }),
		attrs: (e, { props: t, api: n }) => ({
			"aria-hidden": "true",
			"data-selected": n.internal.selection.isSelected(t.item) ? "" : void 0
		}),
		bind: (e, { api: t, props: n }) => t.internal.selection.isSelected(n.item) ? ie(e) : void 0
	};
}
function Ar() {
	return {
		props: {
			id: {
				kind: "string",
				from: "group.id",
				required: !0
			},
			group: {
				kind: "string",
				from: "group.id",
				required: !0
			}
		},
		attrs: (e, { id: t, props: n }) => ({ id: `${t}-group-${h(n.group)}` }),
		bind: (e, { store: t, props: n }) => Rt(t, "groupLabels", n.group)
	};
}
function jr() {
	return {
		state: (e) => ({ open: e.open }),
		attrs: (e) => ({
			"aria-hidden": "true",
			...i(e.open)
		}),
		bind(e, { api: t }) {
			t.internal.popup.checkPlacement();
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-search.js
function Mr(e) {
	return e.type === "removed" ? `${e.label} removed` : e.loading ? "Loading" : e.count ? e.count === 1 ? "1 result" : `${e.count} results` : "No results";
}
function Nr(e) {
	return e === "contains" || e === "startsWith" || e === "fuzzy" ? e : void 0;
}
var Pr = (e) => ({
	segments: [{
		text: e,
		match: !1
	}],
	matched: !1
});
function Fr() {
	let e = /* @__PURE__ */ new WeakMap(), t = (t, n, r) => {
		let { matchQuery: i, matchMode: a } = t.internal, o = a() ? i() : "", s = e.get(t);
		s || e.set(t, s = /* @__PURE__ */ new Map());
		let c = s.get(n);
		if (c && c.text === r && c.query === o) return c.state;
		let l = o.trim() ? le(r, o, a()) : [], u = l.length ? {
			segments: be(r, l),
			matched: !0
		} : c && !c.state.matched && c.text === r ? c.state : Pr(r);
		return s.set(n, {
			text: r,
			query: o,
			state: u
		}), u;
	};
	return {
		props: {
			text: "string",
			write: "boolean",
			id: "id"
		},
		state: (e, { api: n, key: r, props: i }) => t(n, r, i.text),
		attrs: (e, { api: n, key: r, props: i }) => ({ "data-matched": t(n, r, i.text).matched ? "" : void 0 }),
		bind(e, { api: n, key: r, props: i, store: a }) {
			if (!i.write) return;
			let o, s = () => {
				let a = t(n, r, i.text);
				a !== o && (o = a, e.replaceChildren(...a.segments.map(({ text: t, match: n }) => {
					if (!n) return t;
					let r = e.ownerDocument.createElement("mark");
					return r.textContent = t, r;
				})));
			};
			s();
			let c = a.subscribe(s);
			return () => {
				c(), e.textContent = i.text;
			};
		}
	};
}
var Ir = (e) => !!e && C(e) && n(e) === "virtual", Lr = 500;
function Rr({ store: e, query: t, count: n, loading: r, shown: i, silent: a, announcement: o }) {
	let s, c = t(), l = r(), u = !1, d = () => {
		if (s = void 0, !i() || a() || !t().trim()) return;
		let e = {
			type: "results",
			count: n(),
			query: t(),
			loading: r()
		}, c = (o() ?? Mr)(e);
		c && Me(c), u = e.loading;
	};
	e.subscribe(() => {
		let e = t(), n = r(), i = e !== c, a = l && !n && u;
		c = e, l = n, (i || a) && (clearTimeout(s), s = setTimeout(d, Lr));
	});
}
function zr({ count: e, status: t, onLoadMore: n }) {
	let r = -1;
	function i() {
		let i = n(), a = t();
		i && a !== "loading" && (e() !== r || a === "error") && (r = e(), i());
	}
	function a(e) {
		let t = (e) => {
			let t = e.target;
			t instanceof HTMLElement && t.scrollTop + t.clientHeight >= t.scrollHeight - 40 && i();
		};
		return e.addEventListener("scroll", t, {
			capture: !0,
			passive: !0
		}), () => e.removeEventListener("scroll", t, { capture: !0 });
	}
	return {
		reached: i,
		bind: a
	};
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-keys.js
var Br = "\0select-all", Vr = (e) => e.startsWith(Br);
function Hr(e, t) {
	return t.startsWith("\0") ? `${e}-${t.slice(1).replace(/[^\w-]/g, "-")}` : `${e}-option-${h(t)}`;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/press-keeps-focus.js
var Ur = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])";
function Wr(e, { el: t }) {
	let n = e.target.closest(Ur);
	(!n || n.contains(t ?? null)) && e.preventDefault();
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-popup.js
function Gr(e, t, n, i, a) {
	let { aligned: s } = a, c = !0;
	r(() => c && n.set({ settled: !0 }));
	let l = i.loadMore.bind(e), u = i.presentation.bind(e, {
		snapPoints: a.snapPoints,
		anchor: () => er(e, i.contentProps(t).anchor, () => s?.() || a.anchor()),
		position: () => {
			let e = i.contentProps(t);
			return tr(s?.() ? {
				...e,
				side: "bottom",
				align: "start",
				sideOffset: 0
			} : e, { align: "start" }, i.arrowElement());
		},
		rendered: (e) => o(a.part, e),
		initialFocus: i.initialFocus
	});
	return () => {
		c = !1, l(), u(), n.set({ settled: !1 });
	};
}
// node_modules/@ui-sdk/core/dist/components/select/select-keyboard.js
var Kr = 200, qr = 4;
function Jr({ store: e, listbox: t, selection: n, show: r, hide: i, choose: a, setValue: o, prepare: s, searchElement: c, popupKeyDown: l }) {
	let u = !1;
	function d(r) {
		let i = e.get();
		if (i.multiple || i.readOnly || P(i)) return !1;
		let a = t.search(r.key, n.keys()[0] ?? null);
		if (!a) return r.key !== " ";
		let s = t.find(a.key) ?? a;
		return t.remember(s.key, s.label, s.value), o(s.value, {
			reason: "list-navigation",
			event: r
		}), !0;
	}
	function f(n, i) {
		let { open: a, virtualFocus: o, searchable: c, focusInList: l } = e.get();
		if (a) {
			o && !c && !l && m(n, i);
			return;
		}
		if (n.key === " " && t.typing() && (n.preventDefault(), d(n))) return;
		let u = Xr(n.key);
		u ? (n.preventDefault(), r({
			event: n,
			by: "keyboard",
			focus: u
		})) : i?.tagName !== "BUTTON" && (n.key === "Enter" || n.key === " ") ? (n.preventDefault(), r({
			event: n,
			by: "keyboard"
		})) : ae(n) && n.key !== " " && (s(), d(n) && n.preventDefault());
	}
	function p(e) {
		if (e.target === c()) return h(e);
		m(e);
	}
	function m(t, n) {
		let { highlighted: r } = e.get();
		if (t.altKey && t.key === "ArrowDown") return;
		if (t.altKey && t.key === "ArrowUp") return _(t);
		let a = Yr(t, { field: !1 });
		if (a !== void 0) return g(t, a);
		switch (t.key) {
			case "Tab": return n ? i({
				reason: "focus-out",
				event: t,
				focus: !1
			}) : l(t);
			case "Escape": return l(t);
			case "Enter":
			case " ": return v(t, r);
		}
		ae(t) && y(t, r);
	}
	function h(n) {
		if (je(n)) return;
		let { highlighted: r } = e.get();
		if (n.altKey && n.key === "ArrowUp") return _(n);
		let i = Yr(n, { field: !0 });
		if (i !== void 0) return g(n, i);
		switch (n.key) {
			case "Tab":
			case "Escape": return l(n);
			case "Enter": return n.preventDefault(), r === null ? void 0 : t.element(r)?.matches("a[href]") ? t.element(r)?.click() : a(r, n);
		}
	}
	function g(e, n) {
		e.preventDefault(), t.move(n, e);
	}
	function _(t) {
		let { highlighted: n, multiple: r } = e.get();
		t.preventDefault(), n !== null && !r ? a(n, t) : i({
			reason: "item-press",
			event: t
		});
	}
	function v(e, n) {
		if (e.key === " " && t.typing()) {
			if (y(e, n)) return;
			t.resetTyping();
		}
		if (e.preventDefault(), n === null) return;
		let r = t.element(n);
		if (r?.matches("a[href]")) return r.click();
		a(n, e);
	}
	function y(e, n) {
		let r = t.search(e.key, n);
		return r ? (e.preventDefault(), t.highlight(r.key, { event: e }), !0) : !1;
	}
	function b(n, o) {
		u = !0;
		let s = !e.get().open;
		s ? r({
			event: o,
			by: "pointer"
		}) : i({
			reason: "trigger-press",
			event: o
		});
		let c = {
			x: o.clientX,
			y: o.clientY,
			time: performance.now()
		}, l = ke(window, "pointerup", (e) => {
			l();
			let r = e.composedPath()[0];
			if (ce(n, r) || (u = !1), !s) return;
			let i = performance.now() - c.time >= Kr, o = Math.hypot(e.clientX - c.x, e.clientY - c.y) > qr;
			if (!i && !o || ce(n, r)) return;
			let d = ue(r, "[role=\"option\"]"), f = d && t.entries().find((e) => t.element(e.key) === d);
			f && a(f.key, e);
		});
	}
	return {
		onTriggerKeyDown: f,
		onContentKeyDown: p,
		pointerPress: b,
		consumePressClick() {
			let e = u;
			return u = !1, e;
		}
	};
}
function Yr(e, { field: t }) {
	return e.key === "PageUp" || !t && e.key === "Home" ? "first" : e.key === "PageDown" || !t && e.key === "End" ? "last" : At(e, { apple: de() });
}
function Xr(e) {
	if (e === "ArrowDown" || e === "ArrowUp") return "selected";
	if (e === "Home") return "first";
	if (e === "End") return "last";
}
// node_modules/@ui-sdk/core/dist/components/select/select-api.js
var Zr = (e) => (e.searchable || e.virtualFocus) && !e.focusInList;
function Qr(e) {
	let t = () => e.multiple ? [] : null;
	return {
		open: e.defaultOpen ?? !1,
		mounted: e.open ?? e.defaultOpen ?? !1,
		payload: void 0,
		titled: !1,
		described: !1,
		modal: !1,
		value: e.value === void 0 ? e.defaultValue ?? t() : e.value,
		initial: e.defaultValue ?? t(),
		highlighted: null,
		trigger: null,
		prepared: !1,
		listed: !1,
		labeled: null,
		multiple: !!e.multiple,
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		form: e.form,
		autoComplete: e.autoComplete,
		formDisabled: !1,
		placeholder: e.placeholder,
		items: e.items,
		labels: 0,
		icons: 0,
		pageLocale: null,
		query: e.query ?? e.defaultQuery ?? "",
		searchable: !1,
		focusInList: !1,
		virtualFocus: !!e.virtualFocus,
		status: e.status ?? "idle",
		mounts: 0,
		settled: !1,
		presentation: "popover",
		groupLabels: [],
		listing: lr
	};
}
function $r(e) {
	return {
		multiple: !!e.multiple,
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		virtualFocus: !!e.virtualFocus,
		name: e.name,
		form: e.form,
		autoComplete: e.autoComplete,
		placeholder: e.placeholder,
		items: e.items,
		status: e.status ?? "idle",
		...e.defaultValue === void 0 ? {} : { initial: e.defaultValue },
		...e.open === void 0 ? {} : { open: e.open },
		...e.value === void 0 ? {} : { value: e.value },
		...e.query === void 0 ? {} : { query: e.query }
	};
}
function ei(e) {
	let { id: n, store: i, options: o, element: s } = e;
	xe(e, ["highlighted", "prepared"], (e) => e ? void 0 : {
		highlighted: null,
		prepared: !0
	});
	let c = g(e), l = "selected", u, f = "imperative", p = !1, m = (e) => pt(e, o().itemToValue), h = () => s("trigger"), _ = (e) => h()?.focus(e), v = () => k.element() ?? s("content"), y = () => s("input"), b = () => Zr(i.get()), x = () => {
		let { searchable: e, mounted: t, query: n } = i.get();
		return e && t ? n : "";
	}, S = zr({
		count: () => C.count(),
		status: () => i.get().status,
		onLoadMore: () => o().onLoadMore
	}), C = Ot({
		store: i,
		focus: () => b() ? "virtual" : "real",
		items: () => i.get().items,
		emptyItems: () => o().emptyItems,
		showEmpty: () => i.get().searchable && i.get().mounted && !i.get().query.trim(),
		toKey: m,
		filter: () => i.get().searchable ? o().filter ?? "contains" : void 0,
		rank: () => typeof o().filter == "function",
		query: x,
		loop: () => o().loop ?? !0,
		skipDisabled: !0,
		active: () => i.get().open,
		onHighlight: (e, t, n) => o().onHighlight?.(e === null || Vr(e) ? null : C.valueOf(e) ?? null, {
			index: t,
			event: n
		}),
		onLastReached: S.reached,
		container: () => s("list") ?? v(),
		scrollRoot: v,
		onRegister() {
			p || (p = !0, r(() => {
				p = !1, i.set({ mounts: i.get().mounts + 1 });
			}));
		}
	}), w = Ft({
		store: i,
		options: o,
		listbox: C,
		toKey: m,
		onDestroy: e.onDestroy
	});
	ur(i, C, {
		entry: (e, t) => w.isSelected(e, t) ? "s" : "",
		inputs: () => [i.get().value]
	});
	let T = {}, D = Ut(e, {
		preset: cr,
		rules: () => ({
			dismiss(e, { event: t, focus: n }) {
				if (e === "focus-out") return h()?.focus({ preventScroll: !0 }), M({
					reason: e,
					event: t,
					focus: !1
				});
				M({
					reason: e,
					event: t,
					focus: n
				});
			},
			onOpenChange(e) {
				e || (u = void 0, C.resetTyping(), i.set({ highlighted: null }));
			},
			onOpenChangeComplete(e, t) {
				t && (i.set({ focusInList: !1 }), i.get().query && ee("", t.reason));
			},
			onShow() {
				i.get().presentation === "sheet" && queueMicrotask(N);
				let e = s("content");
				if (e) return d(e, a(f), () => i.get().virtualFocus ? [h()] : []);
			},
			open(e, t) {
				let { event: n, by: r } = e;
				if (P(i.get())) return;
				l = e.focus ?? "selected";
				let a = Ir(n);
				i.set({ focusInList: a }), f = a ? "keyboard" : r ?? he(n), t(f);
			}
		})
	}), { control: O, popup: k } = D.internal, A = D.internal.presentation, { show: j, hide: M } = O;
	function N() {
		let e = C.entries().find((e) => w.isSelected(e.key, e.value)), t = e && C.element(e.key);
		t && yt(t, v());
	}
	function F() {
		let e = C.entries().filter((e) => !e.pinned && !C.disabled(e)), t = e.find((e) => w.isSelected(e.key, e.value)), n = l === "last" ? e.at(-1) : l === "first" ? e[0] : t ?? e[0];
		return l = "selected", n && C.highlight(n.key, { focus: !1 }), b() ? y() ?? (i.get().virtualFocus ? h() : void 0) ?? v() : n ? C.element(n.key) ?? v() : v();
	}
	function ee(e, t, n) {
		if (!c("query", e, {
			reason: t,
			event: n
		})) return !1;
		if (!i.get().open) return !0;
		let r = C.firstEnabled() ?? null;
		return i.get().highlighted !== r && C.highlight(r, {
			focus: !1,
			event: n
		}), !0;
	}
	let te = () => {
		let e = s("root");
		return E(e) ? e : s("form-input");
	};
	function I(e, { reason: n = "imperative", event: r } = {}) {
		let a = i.get();
		if (n !== "reset" && (P(a) || a.readOnly)) return !1;
		w.stopRestoring();
		let o = c("value", e, {
			reason: n,
			event: r
		});
		return o && n !== "reset" && n !== "restore" && t(te()), o;
	}
	function L(e, t) {
		let n = i.get();
		if (Vr(e)) {
			!P(n) && !n.readOnly && T.choose?.(e, t);
			return;
		}
		let r = C.find(e);
		!r || C.disabled(r) || P(n) || n.readOnly || (C.remember(e, r.label, r.value), n.multiple ? I(w.toggled(e, r.value), {
			reason: "item-press",
			event: t
		}) : (I(r.value, {
			reason: "item-press",
			event: t
		}), M({
			reason: "item-press",
			event: t
		})));
	}
	function re() {
		i.get().prepared || i.set({ prepared: !0 });
	}
	let ie = Jr({
		store: i,
		listbox: C,
		selection: w,
		show: j,
		hide: M,
		choose: L,
		setValue: I,
		prepare: re,
		searchElement: y,
		popupKeyDown: (e) => k.keydown(e)
	});
	Rr({
		store: i,
		query: x,
		count: () => C.count(),
		loading: () => i.get().status === "loading",
		shown: () => i.get().open && i.get().searchable,
		silent: () => we(e, "status").length > 0,
		announcement: () => o().announcement
	});
	function R(e) {
		let t = h();
		if (!t || k.opener() === "touch") return null;
		let n = C.entries().find((e) => w.isSelected(e.key, e.value)), r = n && C.element(n.key);
		if (!r) return null;
		let i = t.getBoundingClientRect(), a = e.getBoundingClientRect(), o = r.getBoundingClientRect();
		u ??= o.top - a.top + o.height / 2;
		let s = i.top + i.height / 2 - u, c = e.ownerDocument.documentElement;
		return s < 8 || s + a.height > c.clientHeight - 8 ? null : { getBoundingClientRect: () => ({
			x: i.x,
			y: s,
			width: i.width,
			height: 0
		}) };
	}
	let z = i.get().value;
	return i.subscribe(() => {
		let { value: e, items: t, prepared: n } = i.get();
		e !== z && (z = e, n || t || o().itemToLabel || w.needsItems(!1) && i.set({ prepared: !0 }));
	}), {
		id: n,
		...D,
		getValue: () => i.get().value,
		setValue: (e, { reason: t, event: n } = {}) => I(e, {
			reason: t,
			event: n
		}),
		clear: ({ reason: e, event: t } = {}) => I(w.empty(), {
			reason: e,
			event: t
		}),
		getQuery: () => i.get().query,
		setQuery: (e, { reason: t = "imperative", event: n } = {}) => ee(e, t, n),
		focus: () => _(),
		internal: {
			focusTrigger: _,
			options: o,
			listbox: C,
			selection: w,
			hooks: T,
			store: i,
			get icons() {
				return T.icons;
			},
			changeValue: I,
			popup: k,
			presentation: A,
			show: j,
			hide: M,
			choose: L,
			hasValueIcon: () => e.props("value-icon") !== void 0,
			prepare: re,
			initialFocus: F,
			loadMore: S,
			searchElement: y,
			filterQuery: x,
			matchQuery: x,
			matchMode: () => Nr(o().filter ?? "contains"),
			typed: (e) => ee(e.target.value, "input-change", e),
			hover(e, t) {
				let { open: n, highlighted: r } = i.get();
				if (t.pointerType === "touch" || !n || C.isItemDisabled(e)) return;
				let a = C.element(e), o = b() || a?.ownerDocument.activeElement === a;
				r === e && o || C.highlight(e, { event: t });
			},
			isEmpty: (e) => (!!e.items || e.settled) && C.count() === 0,
			itemCount: () => C.count(),
			activeDescendant(e) {
				let { highlighted: t } = e;
				if (e.open && !e.focusInList && t !== null && C.element(t)?.isConnected) return Hr(n, t);
			},
			alignedAnchor: R,
			triggerElement: h,
			controlElement: h,
			formElement: te,
			onContentKeyDown: ie.onContentKeyDown,
			onTriggerKeyDown: ie.onTriggerKeyDown,
			pointerPress: ie.pointerPress,
			consumePressClick: ie.consumePressClick,
			keyOf: m,
			isSelected: w.isSelected,
			labels: w.labels,
			queueLabels: w.queueLabels,
			learnLabels: w.learn,
			serialized: w.keys,
			arrowElement: () => s("arrow"),
			itemProps: (t) => e.props("item", t),
			contentProps: (e) => D.internal.contentProps(e),
			adoptValue: (e) => i.set({ value: e }),
			reset() {
				ne(o().value, o().defaultValue) || I(i.get().initial, { reason: "reset" });
			},
			setFormDisabled(e) {
				i.set({ formDisabled: e });
			},
			autofill(e) {
				let t = e.toLowerCase(), n = C.entries().find((e) => e.key.toLowerCase() === t || e.label.toLowerCase() === t);
				n && !i.get().multiple && I(n.value, { reason: "item-press" });
			},
			restore(e) {
				w.restore(e, (e) => c("value", e, { reason: "restore" }));
			}
		}
	};
}
var ti = ei, ni = (e) => Nt(e.value).length > 0;
function ri(e, t) {
	return {
		open: e.open,
		disabled: P(e) || !!t.disabled,
		readOnly: e.readOnly,
		required: e.required,
		placeholder: !ni(e)
	};
}
function ii(e, t, n, r) {
	return {
		highlighted: e.highlighted === t,
		selected: r.internal.selection.isSelected(t, n.value),
		disabled: !!n.disabled
	};
}
function ai(e, { api: t }) {
	return {
		open: e.open,
		presentation: e.presentation,
		multiple: e.multiple,
		items: t.internal.listbox.visibleData()?.list ?? fr,
		status: e.status
	};
}
function oi(e, t, n) {
	if (e.labeled) return { "aria-labelledby": `${t}-label` };
	let r = e.open && e.labeled === !1 ? n.internal.triggerElement() : void 0, i = r && $n(r) || void 0;
	return {
		"aria-labelledby": i ? void 0 : `${t}-trigger`,
		"aria-label": i
	};
}
var si = {
	open: [],
	mounted: [],
	value: [],
	initial: [],
	trigger: [],
	prepared: [],
	listed: [],
	labeled: [],
	multiple: [],
	disabled: [],
	readOnly: [],
	required: [],
	name: [],
	form: [],
	autoComplete: [],
	formDisabled: [],
	placeholder: [],
	items: [],
	labels: [],
	icons: [],
	pageLocale: [],
	query: [],
	searchable: [],
	focusInList: [],
	virtualFocus: [],
	status: [],
	mounts: [],
	settled: [],
	presentation: [],
	groupLabels: [],
	payload: [],
	titled: [],
	described: [],
	modal: []
}, ci = (e) => e.searchable && !e.focusInList, li = (e) => ({
	root: e(Tr({ focusOnSelfClick: !0 })),
	label: e({
		attrs: (e, { id: t }) => ({
			id: `${t}-label`,
			...hr(e)
		}),
		press: ({ api: e }) => e.focus(),
		bind: (e, { store: t }) => zt(t, "labeled")
	}),
	trigger: e({
		role: "combobox",
		focus: "native",
		keys: (e) => e.virtualFocus ? [
			...pr,
			"Home",
			"End",
			"Enter",
			" ",
			"Tab",
			"typeahead"
		] : [
			"ArrowDown",
			"ArrowUp",
			"Home",
			"End",
			"Enter",
			" ",
			"typeahead"
		],
		props: {
			disabled: "boolean",
			named: {
				kind: "boolean",
				from: "field"
			}
		},
		state: (e, { props: t }) => ri(e, t),
		attrs: (e, { id: t, props: n }) => {
			let { disabled: r, placeholder: a } = ri(e, n);
			return {
				id: `${t}-trigger`,
				type: "button",
				"aria-haspopup": "listbox",
				"aria-expanded": String(e.open),
				"aria-controls": e.mounted ? `${t}-${e.listed ? "list" : "content"}` : void 0,
				"aria-labelledby": e.labeled || e.labeled === null && !n.named ? `${t}-label` : void 0,
				"aria-readonly": e.readOnly ? "true" : void 0,
				"aria-required": e.required ? "true" : void 0,
				disabled: r ? "" : void 0,
				"data-placeholder": a ? "" : void 0,
				...i(e.open),
				...hr(e),
				"data-disabled": r ? "" : void 0
			};
		},
		direct: O(["aria-labelledby"]),
		live: b((e, { api: t }) => ({ "aria-activedescendant": e.virtualFocus && !e.searchable ? t.internal.activeDescendant(e) : void 0 })),
		on: {
			keydown: (e, { api: t, el: n }) => t.internal.onTriggerKeyDown(e, n),
			pointerdown(e, { api: t, el: n, props: r, store: i }) {
				e.button !== 0 || e.pointerType === "touch" || r.disabled || P(i.get()) || t.internal.pointerPress(n, e);
			},
			pointerenter: (e, { api: t }) => t.internal.prepare(),
			focusin: (e, { api: t }) => t.internal.prepare()
		},
		press({ api: e, props: t, store: n }, r) {
			t.disabled || e.internal.consumePressClick() || (n.get().open ? e.internal.hide({
				reason: "trigger-press",
				event: r
			}) : e.internal.show({
				event: r,
				reason: "trigger-press"
			}));
		},
		bind(e, { api: t, id: n, store: r }) {
			Bt(r, "labeled"), B(e, (e) => r.set({ pageLocale: e })), !r.get().items && !t.internal.options().itemToLabel && queueMicrotask(() => t.internal.selection.needsItems(t.internal.hasValueIcon()) && t.internal.prepare());
		}
	}),
	value: e({
		props: {
			placeholder: "string",
			maxLabels: "number",
			getMoreLabel: "value",
			text: "boolean"
		},
		state: (e, { api: t, props: n }) => {
			let r = t.internal.selection.labels();
			return {
				value: e.value,
				label: Mt(r, n, ye(e)),
				labels: r,
				placeholder: r.length === 0
			};
		},
		attrs: (e, { id: t }) => ({
			id: `${t}-value`,
			"data-placeholder": ni(e) ? void 0 : ""
		}),
		bind(e, { api: t, store: n, props: r }) {
			if (!r.text) return;
			let i = () => {
				let i = t.internal.selection.labels(), a = i.length ? Mt(i, r, ye(n.get())) : r.placeholder ?? n.get().placeholder ?? "";
				e.textContent !== a && (e.textContent = a);
			};
			return i(), n.subscribe(i);
		}
	}),
	content: e({
		props: {
			side: "string",
			align: "string",
			sideOffset: "number",
			alignOffset: "number",
			collisionPadding: "number",
			arrowPadding: "number",
			container: "value",
			anchor: "string",
			alignItemWithTrigger: "boolean",
			keepMounted: "boolean"
		},
		connect: H,
		state: ai,
		present: (e, { props: t }) => e.mounted || !!t.keepMounted || e.prepared,
		role: (e) => e.listed ? void 0 : "listbox",
		roles: ["listbox"],
		keys: (e) => ci(e) ? [
			...pr,
			"Enter",
			"Tab"
		] : [
			...pr,
			"Home",
			"End",
			"Enter",
			" ",
			"Tab",
			"typeahead"
		],
		attrs: (e, { id: t, api: n }) => ({
			...ge(e, t),
			"aria-multiselectable": !e.listed && e.multiple ? "true" : void 0,
			...e.listed ? void 0 : oi(e, t, n),
			"aria-busy": !e.listed && e.status === "loading" ? "true" : void 0,
			"data-presentation": e.presentation
		}),
		on: { keydown(e, { api: t, el: n }) {
			_e(n, e) && t.internal.onContentKeyDown(e);
		} },
		bind(e, t) {
			let { internal: n } = t.api;
			return Gr(e, t.key, t.store, n, {
				part: t,
				anchor: n.triggerElement,
				aligned: () => !!n.contentProps(t.key).alignItemWithTrigger && n.alignedAnchor(e)
			});
		}
	}),
	viewport: e({ present: (e) => e.presentation === "sheet" }),
	list: e({
		role: "listbox",
		keys: { none: "The content around it handles them." },
		state: ai,
		attrs: (e, { id: t, api: n }) => ({
			id: `${t}-list`,
			"aria-multiselectable": e.multiple ? "true" : void 0,
			...oi(e, t, n),
			"aria-busy": e.status === "loading" ? "true" : void 0
		}),
		bind: (e, { store: t }) => zt(t, "listed")
	}),
	input: e({
		role: "combobox",
		focus: "native",
		keys: { none: "The content around it handles them as they bubble from the field." },
		state: (e) => ({
			open: e.open,
			disabled: P(e)
		}),
		attrs: (e, { id: t }) => ({
			id: `${t}-input`,
			type: "text",
			value: e.query,
			autocomplete: "off",
			autocapitalize: "none",
			spellcheck: "false",
			"aria-autocomplete": "list",
			"aria-expanded": String(e.open),
			"aria-controls": `${t}-list`,
			disabled: P(e) ? "" : void 0
		}),
		live: b((e, { api: t }) => ({ "aria-activedescendant": t.internal.activeDescendant(e) })),
		on: { input: (e, { api: t }) => t.internal.typed(e) },
		bind(e, { api: t, id: n, store: r }) {
			r.set({ searchable: !0 });
			let i = e, a = () => {
				i.value !== r.get().query && (i.value = r.get().query);
			};
			a();
			let o = r.subscribe(a);
			return () => {
				o(), queueMicrotask(() => !t.internal.searchElement() && r.set({ searchable: !1 }));
			};
		}
	}),
	item: e({
		role: "option",
		focus: (e) => Zr(e) ? "active-descendant" : "roving",
		props: {
			label: "string",
			disabled: "boolean",
			index: "number",
			value: "key",
			group: {
				kind: "string",
				from: "group.id"
			}
		},
		selects: rt({
			highlighted: ({ key: e }) => [e],
			listing: ({ key: e }) => [e],
			...si
		}),
		state: (e, { key: t, props: n, api: r }) => ii(e, t, n, r),
		attrs: (e, { id: t, key: n, props: r, api: i }) => {
			let { selected: a, disabled: o } = ii(e, n, r, i);
			return {
				id: `${t}-option-${h(n)}`,
				tabindex: "-1",
				"aria-selected": String(a),
				"aria-disabled": o ? "true" : void 0,
				..._r(r.index, i.internal.listbox),
				hidden: i.internal.listbox.matches(n, r) ? void 0 : "",
				"data-selected": a ? "" : void 0,
				"data-disabled": o ? "" : void 0
			};
		},
		direct: O(["hidden"]),
		live: b((e, { key: t }) => ({ "data-highlighted": e.highlighted === t ? "" : void 0 })),
		on: {
			pointermove: (e, { api: t, key: n }) => t.internal.hover(n, e),
			pointerdown: (e, t) => Zr(t.store.get()) && Wr(e, t),
			mousedown: (e, t) => Zr(t.store.get()) && Wr(e, t)
		},
		press: ({ api: e, key: t }, n) => e.internal.choose(t, n),
		bind(e, t) {
			return yr(e, t);
		}
	}),
	"item-text": e(Fr()),
	"item-indicator": e(kr()),
	group: e(br()),
	"group-label": e(Ar()),
	separator: e(Sr()),
	empty: e(Cr()),
	status: e(wr()),
	clear: e({
		props: { keepMounted: "boolean" },
		present: (e, { props: t }) => !!t.keepMounted || ni(e) && !mr(e),
		state: (e) => ({ disabled: mr(e) }),
		attrs: (e) => ({
			type: "button",
			disabled: P(e) ? "" : void 0,
			"data-disabled": mr(e) ? "" : void 0
		}),
		press({ api: e }) {
			e.internal.focusTrigger({ preventScroll: !0 }), e.clear({ reason: "clear-press" });
		}
	}),
	arrow: e(jr()),
	"form-input": e(Dr("form-input")),
	"value-input": e(Or())
});
// node_modules/@ui-sdk/core/dist/foundation/popups/modal-attribute.js
function ui(e) {
	if (e !== null) return e === "false" ? !1 : e !== "pointer" || "pointer";
}
// node_modules/@ui-sdk/core/dist/components/select/select.js
var di = /* @__PURE__ */ f({
	name: "select",
	options: {
		container: "value",
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		multiple: "boolean",
		items: "value",
		emptyItems: "value",
		query: "string",
		defaultQuery: "string",
		onQueryChange: "callback",
		filter: kt(["contains", "startsWith"], "contains"),
		status: "string",
		onLoadMore: "callback",
		announcement: "value",
		placeholder: "string",
		itemToValue: "value",
		itemToLabel: "value",
		isItemEqualToValue: "value",
		onHighlight: "callback",
		loop: "boolean",
		virtualFocus: "boolean",
		modal: ui,
		presentation: "string",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		autoComplete: "string",
		controller: "value",
		dismissible: "boolean",
		onDismissAttempt: "callback"
	},
	state: Qr,
	live: ["highlighted", "labels"],
	controlled: [
		"open",
		"value",
		"query"
	],
	sync: $r,
	api: ti,
	slots: (e) => li(e),
	agent: {
		actions: [
			"setOpen",
			"setValue",
			"clear",
			"setQuery"
		],
		closed: !0
	}
}), X = /* @__PURE__ */ e(Ne(), 1);
function fi(e, t) {
	for (let n of X.Children.toArray(e)) if (X.isValidElement(n) && (n.type === t || fi(n.props.children, t))) return !0;
	return !1;
}
var pi = X.createContext(null);
function mi(e) {
	let [t, n] = X.useState(0), r = X.useCallback(() => (n((e) => e + 1), () => n((e) => e - 1)), []);
	return [t > 0, e ? r : null];
}
var hi = pi.Provider;
function gi() {
	let e = X.useContext(pi);
	X.useLayoutEffect(() => e?.(), [e]);
}
var _i = /* @__PURE__ */ Symbol.for("ui-sdk.not-label");
function vi(e, t, n) {
	e.learnLabels((r) => {
		let i = [], a = (e) => typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(a).join("") : X.isValidElement(e) && !n.has(e.type) && !e.type[_i] && !e.props["aria-hidden"] ? a(e.props.children) : "", o = (t) => {
			if (Array.isArray(t)) return t.forEach(o);
			if (!X.isValidElement(t)) return;
			let { value: n, label: s, children: c } = t.props;
			if (n === void 0 || typeof t.type == "string" || !r.has(e.keyOf(n))) return o(c);
			let l = typeof s == "string" ? s : a(c).replace(/\s+/g, " ").trim();
			l && i.push({
				value: n,
				label: l
			});
		};
		return o(t), i;
	});
}
// node_modules/@ui-sdk/react/dist/form-inputs.js
var Z = Pe();
function yi({ handle: e }) {
	return w(e, "form-input", {}, { render: ({ value: t, ...n }) => /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [/* @__PURE__ */ (0, Z.jsx)("textarea", {
		...n,
		defaultValue: t
	}), e.state.multiple && F(e, () => e.api.internal.serialized()).map((t) => {
		let { value: n, ...r } = S(e, "value-input", {
			id: t,
			value: t
		});
		return /* @__PURE__ */ (0, Z.jsx)("input", {
			...r,
			defaultValue: n
		}, t);
	})] }) }, "textarea");
}
// node_modules/@ui-sdk/react/dist/list-items.js
function bi({ items: e, parts: t, keyOf: n }) {
	let { Item: r, Group: i, GroupLabel: a, Separator: o } = t;
	return e.map((e, s) => {
		if (typeof e == "string") return /* @__PURE__ */ (0, Z.jsx)(r, {
			value: e,
			children: e
		}, e);
		if ("type" in e && e.type === "separator") return /* @__PURE__ */ (0, Z.jsx)(o, {}, `separator-${s}`);
		if ("type" in e && e.type === "group") return /* @__PURE__ */ (0, Z.jsxs)(i, { children: [e.label && /* @__PURE__ */ (0, Z.jsx)(a, { children: e.label }), /* @__PURE__ */ (0, Z.jsx)(bi, {
			items: e.items,
			parts: t,
			keyOf: n
		})] }, `group-${e.label ?? s}`);
		let { value: c, label: l, disabled: u, keywords: d } = e;
		return /* @__PURE__ */ (0, Z.jsx)(r, {
			value: c,
			label: l,
			disabled: u,
			...d && { keywords: d },
			children: l
		}, n(c));
	});
}
// node_modules/@ui-sdk/react/dist/select.js
var xi = k(di, {
	label: "div",
	input: "input",
	status: "div",
	item: "div",
	"item-indicator": "span",
	group: "div",
	"group-label": "div",
	separator: "div",
	clear: "button",
	arrow: "div"
}), Si = X.createContext(void 0);
function Ci() {
	return A(di);
}
function wi({ children: e, container: t, ...n }) {
	let r = N(), i = D(di, {
		...n,
		name: n.name ?? r?.name,
		disabled: n.disabled || r?.disabled
	});
	U(n.controller, i), vi(i.api.internal, e, Ii);
	let a = fi(e, ji), [o, s] = mi(!!n.items && !a), c = o || a;
	return /* @__PURE__ */ (0, Z.jsx)(ee, {
		handle: i,
		children: /* @__PURE__ */ (0, Z.jsxs)(Si.Provider, {
			value: t,
			children: [
				/* @__PURE__ */ (0, Z.jsx)(hi, {
					value: s,
					children: e
				}),
				/* @__PURE__ */ (0, Z.jsx)(hi, {
					value: null,
					children: n.items && !c && /* @__PURE__ */ (0, Z.jsx)(ji, {})
				}),
				/* @__PURE__ */ (0, Z.jsx)(yi, { handle: i })
			]
		})
	});
}
var Ti = xi.Label;
function Ei({ disabled: e, controller: t, render: n, ...r }) {
	let i = N(r);
	return /* @__PURE__ */ (0, Z.jsx)(Te, {
		primitive: di,
		controller: t,
		fallback: () => M("button", {
			type: "button",
			disabled: e,
			...r
		}, I(i, "button", n), {
			open: !1,
			disabled: !!e,
			readOnly: !1,
			required: !1,
			placeholder: !0
		}),
		children: /* @__PURE__ */ (0, Z.jsx)(Di, {
			field: i,
			disabled: e,
			render: n,
			...r
		})
	});
}
function Di({ field: e, disabled: t, render: n, children: r = /* @__PURE__ */ (0, Z.jsx)(ki, {}), ...i }) {
	let a = {
		...i,
		children: r,
		render: I(e, "button", n)
	};
	return w(di, "trigger", {
		disabled: t,
		named: !!e || i["aria-labelledby"] != null
	}, a, "button");
}
var Oi = {
	value: null,
	label: "",
	labels: [],
	placeholder: !0
};
function ki({ placeholder: e, maxLabels: t, getMoreLabel: n, render: r, children: i, ...a }) {
	return re(di) ? /* @__PURE__ */ (0, Z.jsx)(Ai, {
		part: {
			placeholder: e,
			maxLabels: t,
			getMoreLabel: n
		},
		render: r,
		props: a,
		children: i
	}) : M("span", {
		...a,
		children: i ?? e ?? null
	}, r, Oi);
}
function Ai({ part: e, render: t, props: n, children: r }) {
	let i = Ci(), { placeholder: a } = e, o = (e) => typeof r == "function" ? r(e) : r ?? (e.placeholder ? a ?? i.state.placeholder ?? null : e.label);
	return w(i, "value", e, {
		...n,
		children: o,
		render: t
	}, "span");
}
function ji({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, alignItemWithTrigger: s, keepMounted: c, container: l, render: u, children: d, ...f }) {
	gi();
	let p = Ci(), m = pe(ve(l, Si)), h = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: i,
		arrowPadding: a,
		anchor: o,
		alignItemWithTrigger: s,
		keepMounted: c
	}, g = (e) => typeof d == "function" ? d(e) : d ?? (e.items && p.state.items && /* @__PURE__ */ (0, Z.jsx)(Bi, { items: e.items })), _ = w(p, "content", h, {
		...f,
		children: g,
		render: Ce(p, u)
	});
	return _ && Se(_, m);
}
function Mi({ children: e = Ni, ...t }) {
	return w(di, "list", {}, {
		...t,
		children: e
	});
}
var Ni = (e) => /* @__PURE__ */ (0, Z.jsx)(Bi, { items: e.items });
xi.Input, xi.Status;
var Pi = xi.Item, Fi = xi.ItemIndicator, Ii = /* @__PURE__ */ new Set([Fi]), Li = xi.Group, Ri = xi.GroupLabel, zi = xi.Separator;
xi.Clear, xi.Arrow;
function Bi({ items: e }) {
	let t = Ci();
	return /* @__PURE__ */ (0, Z.jsx)(bi, {
		items: e,
		parts: Vi,
		keyOf: t.api.internal.keyOf
	});
}
var Vi = {
	Item: Pi,
	Group: Li,
	GroupLabel: Ri,
	Separator: zi
}, Hi = 120, Ui = .6, Q = {
	tint: .6,
	darkTint: .6,
	dark: [
		0,
		0,
		0
	],
	blur: 10.25,
	frostMix: .89,
	frostEdge: 1.15,
	saturation: 1.5,
	bendCurve: 12,
	bendDepth: .7
}, Wi = .92, Gi = {
	alpha: .08,
	darkAlpha: .79,
	width: .3
};
Q.tint, Q.blur, Gi.alpha, Gi.width, Q.frostMix, Q.frostEdge, Q.saturation, Q.bendDepth, Q.bendCurve, Gi.darkAlpha;
var Ki = 16, qi = 1, Ji = 28, Yi = 56, $ = Ue, Xi = ":is([role=option],[role=menuitem],[data-glass-item])", Zi = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Qi = ":is([role=listbox],[role=menu],[data-glass-list])", $i = .07, ea = [
	"--glass-ride-x",
	"--glass-ride-y",
	"--glass-zoom",
	"--glass-clip",
	"--glass-soft"
], ta = {
	omega: 28,
	zeta: 1
}, na = {
	omega: 16,
	zeta: 1
}, ra = .3, ia = 1.08, aa = 1.04, oa = .08, sa = .16, ca = .7, la = {
	lift: .55,
	bloom: 7,
	alpha: .65
}, ua = {
	duration: .4,
	gap: .01,
	blur: 10
}, da = 1.06, fa = 2, pa = (e, t) => e * (window.devicePixelRatio || 1) >= fa ? `blur(${e.toFixed(t)}px)` : "";
function ma(e, t, n, r, i) {
	let a = Math.min(e.r, e.hx, e.hy), o = (o) => {
		let s = Math.abs(t * o) + r * o, c = Math.abs(n * o) + i * o;
		if (s > e.hx + .5 || c > e.hy + .5) return !1;
		let l = s - (e.hx - a), u = c - (e.hy - a);
		return l <= 0 || u <= 0 || l * l + u * u <= (a + .5) * (a + .5);
	};
	if (o(1)) return 1;
	let s = .2, c = 1;
	for (let e = 0; e < 12; e++) {
		let e = (s + c) / 2;
		o(e) ? s = e : c = e;
	}
	return s;
}
var ha = `
${Ge}
${[...ea, "--glass-list-lit"].map((e) => `@property ${e}{syntax:'*';inherits:false}`).join("\n")}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - var(--glass-i,0) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${ua.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${ua.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${ua.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`, ga = () => ({
	canvas: document.createElement("canvas"),
	ctx: null,
	key: "",
	at: 0,
	stale: !0,
	fill: "",
	size: "",
	left: 0,
	top: 0,
	sx: 0,
	sy: 0,
	pinned: [],
	rigid: !1,
	scrolled: !1,
	timer: 0
});
function _a(e, t, n) {
	let r, i = () => Xe(r) === "quick", a = t === "morph", o = t === "grow", s = n === "bottom" ? -1 : 1, c = null, l = null, u = null, d = null, f = null, p = null, m = {
		x: 0,
		v: 0
	}, h = {
		x: 0,
		v: 0
	}, g = {
		x: 0,
		v: 0
	}, _ = {
		x: 0,
		v: 0
	}, v = {
		x: 0,
		v: 0
	}, y = 0, b = {
		x: 0,
		v: 0
	}, x = 0, S = !1, C = {
		x: 0,
		v: 0
	}, w = {
		x: 0,
		v: 0
	}, T = {
		x: 0,
		v: 0
	}, E = {
		x: 1,
		v: 0
	}, D = {
		x: 0,
		v: 0
	}, O = {
		x: 0,
		v: 0
	}, k = {
		x: 0,
		y: 0
	}, A = 0, j = !1, M = !1, N = "", P = (e) => {
		N !== e && (N = e, l && (e ? l.dataset.glassLabel = e : delete l.dataset.glassLabel));
	}, F = 0, ee = (e, t) => 1 - Y(2, 2.4, e / Math.max(t, 1)), te = () => {
		let e = a ? We : Ke, t = a ? Ye : Je;
		if (F <= 0) return e;
		if (F >= 1) return t;
		let n = { ...e };
		for (let r of Object.keys(n)) n[r] = J(e[r], t[r], F);
		return n;
	}, ne = 0, I = !1, L = !1, re = !1, ie = !1, R = 0, z = !0, B = !1, ae = !1, oe = !1, se = !1, ce = !1, V = [], le = 0, ue = null, de = !1, fe = !1, H = 1, pe = [
		1,
		1,
		1
	], me = [
		1,
		1,
		1
	], he = Ui, ge = Q.tint, _e = [
		1,
		1,
		1
	], ve = !0, ye = 24, be = () => !!u && u.hasAttribute("data-open") && !u.hasAttribute("data-ending-style"), xe = () => d?.getAnimations().forEach((e) => e.finish()), Se = 0, U = 0, Ce = -1, we = -1, Te = (e, t, n, r) => {
		if (!u) return !1;
		if (o) {
			let r = n ? e : Y(q.contentFrom, Math.max(q.contentTo, q.contentFrom + .01), K(m.x));
			U = !n && !e ? Math.min(r, Math.max(0, U - t / Math.max(q.closeFade, .01))) : r, Se = U > 0 ? 99 : 0;
		} else if (a) {
			let r = n ? e : Y(0, Math.max(G.contentFade, .01), K(v.x));
			U = !n && !e && G.closeSoft > .5 ? Math.min(r, Math.max(0, U - t / Math.max(G.closeFade, .01))) : r, Se = U > 0 ? 99 : 0;
		} else r === void 0 ? n ? (Se = e ? 99 : 0, U = e) : e ? (U = 1, m.x > $.itemsAt && (Se = Math.min(Se + t, 99))) : (U = Math.max(0, U - t / $i), U || (Se = 0)) : (Se = r, U = Math.max(0, U - t / $i));
		let i = u.style, s = (e, t) => {
			i.getPropertyValue(e) !== t && i.setProperty(e, t);
		}, c = u.querySelectorAll(Xi), l = c.length;
		if (Se === 0) Ce = -1;
		else if (Ce < 0 || l !== we) {
			Ce = 0, we = l;
			for (let e of c) Ce = Math.max(Ce, parseFloat(e.style.getPropertyValue("--glass-i") || getComputedStyle(e).getPropertyValue("--glass-i")) || 0);
		}
		let d = Math.max($.itemsFade, .01);
		s("--glass-items", (Ce < 0 ? Se : Math.min(Se, Math.max(Ce, l) * $.itemsGap + d)).toFixed(3)), s("--glass-out", U.toFixed(3)), s("--glass-gap", String($.itemsGap)), s("--glass-fade", String(d));
		let f = !a && !o && (!!e || r !== void 0) && Se < l * $.itemsGap + $.itemsFade;
		return f !== "glassArriving" in u.dataset && (f ? u.dataset.glassArriving = "" : delete u.dataset.glassArriving), a || o ? !1 : e ? f : U > 0;
	}, Ee = /* @__PURE__ */ new WeakMap(), De = (e, t, n) => {
		let r = Ee.get(e);
		r || Ee.set(e, r = {}), r[t] !== n && (r[t] = n, e.style.setProperty(t, n));
	}, Oe = null, ke = () => Oe?.isConnected && u?.contains(Oe) ? Oe : Oe = u?.querySelector(Qi) ?? null, Ae = () => {
		let e = u?.getBoundingClientRect();
		return e && e.width > 2 && e.height > 2 ? e : null;
	}, je = !1, Me = () => {
		if (!a || !l || G.closeSoft > .5) return;
		let e = Ae(), t = l.getBoundingClientRect(), n = e ? e.top + e.height / 2 - (t.top + t.height / 2) : 0;
		g.x = 0, g.v = (n < -4 ? 1 : -1) * G.kick * G.closeKick / Math.max(G.weight, .1), je = g.v !== 0;
	}, W = () => {
		f && (f.dirty = !0), p && (p.dirty = !0), c?.wake();
	}, Ne = (e, t, n = 1, r = !1, i = !r && !be()) => {
		if (!l || o && r) return;
		o && (i = !1);
		let a = l.getBoundingClientRect();
		D.x < .08 && (O.x = O.v = 0);
		let s = r ? 1e400 : .5;
		k.x = e === void 0 ? 0 : K(e - (a.left + a.width / 2), -a.width * s, a.width * s), k.y = t === void 0 ? 0 : K(t - (a.top + a.height / 2), -a.height * s, a.height * s), F = ee(l.offsetWidth, l.offsetHeight);
		let c = te();
		ne = Math.min(Math.max(D.x, 0) + n * (r ? c.select : 1), c.stack), j = i, M = r, A = c.hold;
	}, Pe = (e) => {
		let t = j && be(), n = te(), r = t ? m.x < n.coverUntil : L || f?.held === !0 || A > 0;
		A = Math.max(0, A - e);
		let i = Re(D, r ? ne : 0, {
			omega: r ? n.riseSpeed : t ? n.coverFadeSpeed : n.fadeSpeed,
			zeta: 1
		}, e), a = Re(O, r || D.x > .004 ? 1 : 0, {
			omega: n.spreadSpeed,
			zeta: 1
		}, e);
		return A > 0 || i || a && D.x > .004;
	}, Ue = () => 1 + 12 / Math.max(l?.offsetWidth ?? 1, 1), Ge = (e, t) => {
		if (!l) return !1;
		let n = !be() && m.x < .004;
		if (t) return C.x = w.x = T.x = C.v = w.v = T.v = E.v = 0, E.x = 1, D.x = D.v = O.x = O.v = A = 0, f && (f.grow = 1), R = 0, z = n, P(""), !1;
		n && !z && (a && G.closeSoft > .5 || (R = sa), a && G.closeSoft <= .5 && D.x < ca && Ne(void 0, void 0, ca - Math.max(D.x, 0), !1, !1), a && P("in")), n || P(""), z = n;
		let r = R > 0;
		R = Math.max(0, R - e);
		let i = (I || r) && n ? 1 : 0;
		f && (f.pull = n);
		let o = (L || f?.held === !0) && n, s = o ? Math.min(ia, Ue()) : i ? Math.min(aa, Ue()) : 1, c = Re(C, +!!o, qe.press, e), u = Re(w, i, qe.hoverX, e), d = Re(T, i, qe.hoverY, e), p = Re(E, s, qe.press, e);
		f && (f.grow = E.x);
		let h = Pe(e);
		return c || u || d || p || h || r;
	}, Qe = () => ({
		frost: ge,
		blur: Q.blur,
		bendCurve: Q.bendCurve,
		bendDepth: Q.bendDepth,
		borderAlpha: ve ? Gi.alpha : Gi.darkAlpha,
		borderWidth: Gi.width,
		color: _e,
		saturation: Q.saturation,
		borderShade: +!ve
	}), et = () => {
		if (!l) return null;
		let e = l.getBoundingClientRect(), t = Math.max(.5, Number(E.x.toFixed(4))), n = {
			x: f?.pulled?.sx ?? 1,
			y: f?.pulled?.sy ?? 1
		}, r = t === 1 && n.x === 1 && n.y === 1 ? e : new DOMRect(e.left + (e.width - l.offsetWidth) / 2, e.top + (e.height - l.offsetHeight) / 2, l.offsetWidth, l.offsetHeight);
		if (r.width < 2 || r.height < 2) return null;
		F = ee(r.width, r.height);
		let i = J(1, Math.min(ia, Ue()), K(C.x, -.12, 1.15)), c = r.height * oa, d = Ae(), p = K(h.x, 0, 1.1), y = Math.round(g.x * 128) / 128, x = a ? 0 : y;
		d && (H = d.top < r.top ? -1 : 1);
		let S = d ? p * Y(0, .6, K(m.x)) : 0, A = {
			cx: r.left + r.width / 2,
			cy: r.top + r.height / 2 + H * ($.triggerSag * S - $.triggerJolt * x) + (a ? s * G.throw * y : 0),
			hx: (r.width / 2 * i + c * w.x) * n.x - 1.5 * S + 3.2 * x,
			hy: (r.height / 2 * i + c * T.x) * n.y + S - 2 * x
		}, N, P = 0;
		if (ae = !1, d && !a && !o) {
			let e = K(m.x, -.04, 1.08), t = K(e), n = H < 0 ? r.top : r.bottom, i = H < 0 ? d.bottom : d.top, a = H < 0 ? d.top : d.bottom, o = H * $.panelJolt * x * Y(0, .35, t), s = J(n - H * 6, i - H * $.neckPull * p, Y(0, ra, t)) + o, c = J(n - H, a, e) + o * .5, l = J(r.width * .3, d.width / 2, e) * (1 - .012 * x), u = Math.max(Math.abs(c - s) / 2, .5);
			P = Y(0, 48, H * (c - n));
			let f = 1 - Y(2, 2.4, r.width / r.height), h = Math.max(J($.neckSoftness, $.smallNeckSoftness, f) * p * Y(0, 90, H * (c - n)), .05);
			ae = h > 2 * Math.max(H * (s - (A.cy + H * A.hy)), 0), N = {
				x: J(A.cx, d.left + d.width / 2, t) - A.cx,
				y: (s + c) / 2 - A.cy,
				hx: l,
				hy: u,
				r: Math.min(J(ye, ye * 1.8, p), l, u),
				k: h,
				neck: {
					x: 0,
					w: Math.max(r.width * J(.2, .6, K(p)), f * r.height * J($.smallNeck, $.smallNeckWide, K(p)))
				},
				fade: {
					amount: K($.smallEdgeFade) * f,
					reach: $.smallEdgeReach
				},
				material: Qe()
			};
		}
		let ne;
		if (d && a && u) {
			let e = Math.abs(d.height - r.height) >= Math.abs(d.width - r.width), t = m.x, n = _.x, i = K(1 - G.pinch * (t - n), .5, 1.3), a = Math.max(J(J(Math.min(A.hx, A.hy), A.hx, K(G.seed)), d.width / 2, e ? n : t) * (e ? i : 1), 1), o = Math.max(J(A.hy, d.height / 2, e ? t : n) * (e ? 1 : i), 1), c = J(A.cx, d.left + d.width / 2, e ? n : t), l = J(A.cy, d.top + d.height / 2, e ? t : n) - s * G.drop * (K(t) - Math.min(b.x, K(t))), f = Math.min(J(Math.min(a, o), ye, Y(Math.min(G.cornersFrom, .99), 1, K(v.x))), a, o), p = ke();
			P = Y(0, 48, 2 * Math.max(a - A.hx, o - A.hy)), N = {
				x: c - A.cx,
				y: l - A.cy,
				hx: a,
				hy: o,
				r: f,
				k: G.gooey > .5 ? Math.max(G.softness, .05) : .05,
				material: Qe()
			};
			let h = a / (d.width / 2), g = o / (d.height / 2), y = Math.sqrt(h * g);
			ne = {
				cx: c,
				cy: l,
				hx: a,
				hy: o,
				r: f,
				zoomX: J(1, K(y * K(h / y, 1 / da, da), .1, 1.5), K(G.zoom)),
				zoomY: J(1, K(y * K(g / y, 1 / da, da), .1, 1.5), K(G.zoom)),
				list: p && {
					L: d.left + u.clientLeft + p.offsetLeft,
					T: d.top + u.clientTop + p.offsetTop,
					W: p.offsetWidth,
					H: p.offsetHeight
				}
			};
		}
		let I;
		if (d && o && u) {
			let e = m.x, t = d.top >= r.bottom - .5 || d.bottom <= r.top + .5, n = d.left >= r.right - .5 || d.right <= r.left + .5, i = Math.abs(d.left + d.width / 2 - A.cx) / Math.max(d.width, 1), a = Math.abs(d.top + d.height / 2 - A.cy) / Math.max(d.height, 1), o = t === n ? a >= i : t, s = (t) => e >= 1 ? e : t ? 1 - (1 - Math.max(e, 0)) ** q.lead : Math.max(e, 0) ** q.follow, c = s(!o), l = s(o), f = Math.max(J(A.hx, d.width / 2, c), .5), p = Math.max(J(A.hy, d.height / 2, l), .5), h = J(A.cx, d.left + d.width / 2, c), g = J(A.cy, d.top + d.height / 2, l), _ = Math.min(f, p), v = K(e), y = J(Math.min(A.hx, A.hy), Math.min(ye, _), v), b = Math.min(_, Math.max(y, 2 * q.round * _)), x = Math.min(_, J(y, b, 1 - Y(q.roundFrom, Math.max(q.roundUntil, q.roundFrom + .01), v))), S = ke();
			P = Y(0, 48, 2 * Math.max(f - A.hx, p - A.hy)), N = {
				x: h - A.cx,
				y: g - A.cy,
				hx: f,
				hy: p,
				r: x,
				k: .05,
				material: Qe()
			}, I = {
				cx: h,
				cy: g,
				hx: f,
				hy: p,
				r: x,
				list: S && {
					L: d.left + u.clientLeft + S.offsetLeft,
					T: d.top + u.clientTop + S.offsetTop,
					W: S.offsetWidth,
					H: S.offsetHeight
				}
			};
		}
		let L = K(m.x), re = d ? o ? Y(q.frostFrom, Math.max(q.frostTo, q.frostFrom + .01), L) : a ? Y(G.frostFrom, Math.max(G.frostTo, G.frostFrom + .01), K(v.x)) : (1 - Y(0, .35, K(p))) * Y(.35, .8, L) : 0, ie = {
			y: A.cy - (r.top + r.height / 2),
			sx: 1 + (3.2 * x - 1.5 * S) / (r.width / 2),
			sy: 1 + (S - 2 * x) / (r.height / 2)
		}, R = d ? .75 * H * $.panelJolt * x * Y(0, .35, K(m.x)) : 0, z = te(), B = j && N && z.cover > 0 ? Y(0, 1, L) : 0, oe = K(O.x), se = a && M && G.closeSoft > .5 && !be(), ce = se ? 1 - Y(0, 1, L) : 0, V = r.height * t * (M ? z.selectReach + z.selectSpread * oe : z.reach + z.spread * oe), le = D.x > .004 ? {
			x: J(J(k.x, 0, ce), N?.x ?? 0, B),
			y: J(J(k.y - ie.y, 0, ce), N?.y ?? 0, B),
			r: J(J(V, Math.min(V, r.height * t * G.closeGlowReach), ce), Math.max(V, 2 * z.cover * Math.hypot(N?.hx ?? 0, N?.hy ?? 0)), B),
			amount: Math.max(0, D.x) * z.amount * (M && !se ? Y(Math.min(z.selectLeave, .99), 1, L) : 1),
			blob: j || M ? 1 : 0,
			spill: z.halo
		} : void 0, ue = {
			hostLeft: l.clientLeft,
			hostTop: l.clientTop,
			left: u?.clientLeft ?? 0,
			top: u?.clientTop ?? 0
		}, fe = !!ne && de && (L >= .004 || be()), pe = window.devicePixelRatio || 1, me = (e) => Math.round(e * pe) / pe, he = {
			left: me(r.left),
			top: me(r.top),
			right: me(r.right),
			bottom: me(r.bottom)
		}, ge = !!I && re >= .999 && L >= q.labelTo;
		return {
			a: r,
			c: d,
			sc: t,
			stretch: n,
			seam: he,
			body: A,
			blob: N,
			t: L,
			card: re,
			out: P,
			sway: ie,
			ride: R,
			lit: le,
			edge: ue,
			morph: ne,
			grow: I,
			onPanel: fe,
			parted: o ? ge : a ? !!N && re >= .999 : re > 0 && !ae
		};
	}, tt = null, nt = !1, rt = () => (nt || (nt = !0, tt = et(), queueMicrotask(() => nt = !1)), tt), it = (e) => {
		let t = (e, t, n, r) => {
			e && (n === r ? e.style.removeProperty(t) : e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n));
		}, n = ke();
		if (t(l, "--glass-sway-y", `${e.sway.y.toFixed(2)}px`, "0.00px"), t(l, "--glass-sway-sx", e.sway.sx.toFixed(4), "1.0000"), t(l, "--glass-sway-sy", e.sway.sy.toFixed(4), "1.0000"), o) {
			let r = e.grow ? Y(q.labelFrom, Math.max(q.labelTo, q.labelFrom + .01), e.t) : 0;
			l && r > 0 != "glassMorphing" in l.dataset && (r > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), t(l, "--glass-label", (1 - r).toFixed(3), "1.000"), t(l, "--glass-label-blur", `${(q.labelBlur * r).toFixed(2)}px`, "0.00px");
			let i = e.grow, a = i?.list, o = i && a ? [
				i.cy - i.hy - a.T,
				a.L + a.W - (i.cx + i.hx),
				a.T + a.H - (i.cy + i.hy),
				i.cx - i.hx - a.L
			] : null;
			t(n, "--glass-clip", i && o && U > 0 && o.some((e) => e > .5) ? `inset(${o.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${i.r.toFixed(1)}px)` : "", ""), t(n, "--glass-soft", pa(U > 0 && U < 1 ? q.contentBlur * (1 - U) : 0, 1), "");
			return;
		}
		if (!a) return t(n, "--glass-ride-y", `${e.ride.toFixed(2)}px`, "0.00px");
		let r = Y(0, G.labelOut, e.t);
		l && r > 0 != "glassMorphing" in l.dataset && (r > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), t(l, "--glass-label", (1 - r).toFixed(3), "1.000"), t(l, "--glass-label-blur", `${(G.labelBlur * r).toFixed(2)}px`, "0.00px");
		let i = e.morph, s = i?.list, c = (t, n) => {
			if (!e.lit) return "";
			let r = Math.hypot(t - e.lit.x, n - e.lit.y) / Math.max(e.lit.r, 1), i = e.lit.amount * Math.exp(-r * r);
			return i < .02 ? "" : `brightness(${(1 + i * la.lift).toFixed(3)}) drop-shadow(0 0 ${(la.bloom * Math.min(i, 1)).toFixed(1)}px rgb(255 255 255 / ${(la.alpha * Math.min(i / 2, 1)).toFixed(3)}))`;
		};
		if (t(l, "--glass-lit", c(0, 0), ""), t(n, "--glass-list-lit", i && e.lit?.blob ? c(i.cx - e.body.cx, i.cy - e.body.cy) : "", ""), !i || !s || !e.c || Math.abs(m.x - 1) < .001 && Math.abs(_.x - 1) < .001 && v.x > .999 && b.x > .9995) {
			for (let e of ea) t(n, e, "", "");
			return;
		}
		let u = ma(i, (s.L + s.W / 2 - (e.c.left + e.c.width / 2)) * i.zoomX, (s.T + s.H / 2 - (e.c.top + e.c.height / 2)) * i.zoomY, s.W / 2 * i.zoomX, s.H / 2 * i.zoomY), d = i.zoomX * u, f = i.zoomY * u, p = s.L + s.W / 2, h = s.T + s.H / 2, g = i.cx + (p - (e.c.left + e.c.width / 2)) * d, y = i.cy + (h - (e.c.top + e.c.height / 2)) * f, x = [
			s.H / 2 + (i.cy - i.hy - y) / f,
			s.W / 2 - (i.cx + i.hx - g) / d,
			s.H / 2 - (i.cy + i.hy - y) / f,
			s.W / 2 + (i.cx - i.hx - g) / d
		], S = G.contentBlur * (1 - Y(0, 1, K(v.x)));
		t(n, "--glass-ride-x", `${(g - p).toFixed(2)}px`, ""), t(n, "--glass-ride-y", `${(y - h).toFixed(2)}px`, ""), t(n, "--glass-zoom", `${d.toFixed(4)} ${f.toFixed(4)}`, ""), t(n, "--glass-clip", `inset(${x.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / d).toFixed(1)}px / ${(i.r / f).toFixed(1)}px)`, ""), t(n, "--glass-soft", pa(S, 2), "");
	}, at = (e, t, n, r, i = 0) => {
		let a = t.a.height * t.sc / Hi;
		return {
			width: e.W,
			height: e.H,
			unit: a,
			cx: t.body.cx - e.L,
			cy: t.body.cy - e.T,
			hx: t.body.hx,
			hy: t.body.hy,
			radius: 999,
			bodyX: 0,
			blob: t.blob,
			bevel: Hi * .42,
			shadow: .12 * J(.55, 1, t.t),
			shadowSoftness: 34 * J(.6, 1, t.t),
			shadowOffset: 22 * J(.5, 1, t.t),
			strength: 1 - i,
			tune: {
				bendCurve: J(1.6, Q.bendCurve, i),
				bendDepth: J(1, Q.bendDepth, i),
				saturation: J(1, Q.saturation, i),
				frostEdge: Q.frostEdge,
				fresnel: 1 - i
			},
			color: i > 0 ? Ze(me, _e, i) : me,
			border: i > 0 ? ve ? [
				0,
				0,
				0
			] : [
				1,
				1,
				1
			] : void 0,
			borderAlpha: i > 0 ? i * (ve ? Gi.alpha : Gi.darkAlpha) : void 0,
			borderWidth: i > 0 ? Gi.width : void 0,
			surface: pe,
			edgeClear: .2,
			cursorLight: i < .5,
			glow: t.lit && (t.blob && !t.parted && t.lit.blob ? {
				...t.lit,
				halo: {
					around: "blob",
					amount: t.out * t.lit.spill
				}
			} : t.lit),
			refraction: {
				paint: (t) => {
					let i = Ve(pe), a = i !== n.fill;
					n.fill = i, t.fillStyle = i, t.fillRect(0, 0, e.W, e.H);
					let o = t.canvas, s = `${o.width}:${o.height}:${e.L}:${e.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`, d = performance.now();
					n.ctx ||= n.canvas.getContext("2d");
					let m = {
						left: e.L,
						top: e.T,
						right: e.L + e.W,
						bottom: e.T + e.H
					}, h = n.rigid && n.size === `${o.width}:${o.height}` && Math.abs(e.L - n.left + scrollX - n.sx) < .05 && Math.abs(e.T - n.top + scrollY - n.sy) < .05 && !n.pinned.some((e) => {
						let t = e.getBoundingClientRect();
						return t.width > 0 && t.height > 0 && t.right > m.left && t.left < m.right && t.bottom > m.top && t.top < m.bottom;
					}), g = d - n.at > 120, _ = h && n.scrolled;
					n.scrolled = !1;
					let v = !!n.ctx && (n.stale || s !== n.key && !h || !B && g && !_);
					if (clearTimeout(n.timer), n.timer = 0, _ && g && !v && !B && $e((e) => n.timer = e, () => {
						n.stale = !0, f && (f.repaint = !0), p && (p.repaint = !0), c?.wake();
					}), n.ctx && v) {
						n.stale = !1, n.key = s, n.at = d, n.size = `${o.width}:${o.height}`, n.left = e.L, n.top = e.T, n.sx = scrollX, n.sy = scrollY, (n.canvas.width !== o.width || n.canvas.height !== o.height) && (n.canvas.width = o.width, n.canvas.height = o.height), n.ctx.setTransform(1, 0, 0, 1, 0, 0), n.ctx.clearRect(0, 0, o.width, o.height), n.ctx.setTransform(t.getTransform());
						let i = {
							pinned: [],
							touched: !1,
							loose: !1
						};
						Fe(n.ctx, document.body, {
							origin: {
								left: e.L,
								top: e.T
							},
							region: m,
							skip: (e) => e === l || e === u || e.hasAttribute("data-glass-skip"),
							onStale: () => {
								n.stale = !0, r();
							},
							found: i
						}), n.pinned = i.pinned, n.rigid = !i.loose && !i.touched;
					}
					return t.save(), t.setTransform(1, 0, 0, 1, 0, 0), t.drawImage(n.canvas, 0, 0), t.restore(), v || a;
				},
				refract: 44,
				magnify: 0,
				dispersion: J(.12, 0, i),
				blurCenter: .35,
				blurEdge: 2.2,
				frost: J(he, ge, i),
				blur: Q.blur * i,
				blurMix: Q.frostMix
			},
			screenX: t.body.cx,
			screenY: t.body.cy
		};
	}, ot = (e, t) => ({
		height: t,
		paint: (t, n) => {
			Ie(t, document.body, {
				left: e.L,
				top: e.T,
				width: e.W,
				height: e.H
			}, n, {
				skip: (e) => e === l || e === u || e.hasAttribute("data-glass-skip"),
				onStale: W
			});
		}
	}), st = (e, t) => e.grow && e.blob ? {
		cx: e.grow.cx - t.L,
		cy: e.grow.cy - t.T,
		hx: e.grow.hx,
		hy: e.grow.hy,
		radius: e.grow.r,
		blob: void 0,
		glow: e.lit && {
			...e.lit,
			x: e.lit.x - e.blob.x,
			y: e.lit.y - e.blob.y,
			halo: void 0
		},
		screenX: e.grow.cx,
		screenY: e.grow.cy
	} : null, ct = () => {
		if (!l || !c) return;
		let t = c.resolveColor(Le(l.parentElement));
		pe = [
			t[0],
			t[1],
			t[2]
		];
		let n = .2126 * t[0] + .7152 * t[1] + .0722 * t[2] > .5;
		if (me = n ? [
			1,
			1,
			1
		] : [
			0,
			0,
			0
		], he = Ui, ge = n ? Q.tint : Q.darkTint, _e = n ? [
			1,
			1,
			1
		] : Q.dark, "glassFill" in l.dataset) {
			let e = "glassReady" in l.dataset;
			e && delete l.dataset.glassReady;
			let t = c.resolveColor(getComputedStyle(l).backgroundColor);
			e && (l.dataset.glassReady = ""), t[3] > .02 && (me = [
				t[0],
				t[1],
				t[2]
			], he = 1, ge = Wi, _e = me, n = .2126 * me[0] + .7152 * me[1] + .0722 * me[2] > .5);
		}
		ve = n;
		let r = n ? "light" : "dark";
		if (l.dataset.glassTone !== r && (l.dataset.glassTone = r), u) {
			u.dataset.glassTone !== r && (u.dataset.glassTone = r), ye = parseFloat(getComputedStyle(u).borderTopLeftRadius) || 24;
			let t = `${l.offsetWidth}px`;
			e && u.style.width !== t && (u.style.width = t);
		}
	}, lt = (e) => {
		let t = e?.parentElement, n = e?.getContext("2d");
		if (c = ze(), !e || !t || !n || !c) return () => {};
		let s = c;
		l = t, t.dataset.glassAnchor = "", r && (t.dataset.glassTempo = r);
		let d = ga(), C = [d], w = (e, t) => {
			let n = +!!be(), r = !!Ae();
			if (t) return m.x = _.x = v.x = b.x = n, m.v = _.v = v.v = b.v = h.x = h.v = g.x = g.v = 0, je = !1, Te(n, e, !0), V = [], ue = null, n || xe(), B = !1;
			if (n && m.x === 0 && !se) {
				!L && !A && D.x < .08 && Ne(void 0, void 0, 1, !1, !0);
				for (let e of [...C, ut]) e && (e.stale = !0);
				V = [], le = 0;
			}
			if (o) {
				if (se = !!n, n && !r) return B = !0;
				let t = n ? {
					omega: 2 * Math.PI / Math.max(i() ? He.menu.open : q.open, .05),
					zeta: 1 - K(q.openBounce, 0, .95)
				} : {
					omega: 2 * Math.PI / Math.max(i() ? He.menu.close : q.close, .05),
					zeta: 1 - K(q.closeBounce, 0, .95)
				};
				return B = Re(m, n, t, e), Te(n, e, !1), !n && m.x <= .012 && Math.abs(m.v) <= .15 ? (m.x = m.v = 0, S || (S = !0, Te(0, e, !0), xe(), W()), B = !1) : S = !1, B;
			}
			if (i()) {
				let t = a ? He.morph : He.stretch;
				e *= n ? t.open : t.close;
			}
			if (n) x = 0, je = !1;
			else if (a && ue === null && m.x > .004 && x < G.closeDelay) return x += e, B = !0;
			let s = a && G.closeSoft > .5;
			if (!n && ue === null && V.length > 1 && m.x > .004 && !s) {
				let e = (u?.querySelectorAll(Xi).length ?? 0) * $.itemsGap + $.itemsFade, t = V.length - 1, n = (t) => a ? Math.abs(t.open - 1) < .012 && Math.abs(t.cross - 1) < .012 && t.calm > .95 && Math.abs(t.rc) < .01 && t.drop > .995 : t.open >= .995 && t.bridge <= .02 && t.reveal >= e;
				for (; t > 0 && n(V[t]);) t--;
				ue = V[Math.min(t + 1, V.length - 1)].t;
			}
			if (n && ue !== null) {
				let e = ue;
				V = V.filter((t) => t.t <= e), le = e, ue = null, m.v = _.v = v.v = h.v = g.v = 0, se = m.x > .02;
			}
			if (ue !== null) {
				if (ue -= e * (a ? G.closePace : $.closeSpeed / Math.max($.openSpeed, .1)), ue <= 0) return ue = null, V = [], m.x = m.v = _.x = _.v = v.x = v.v = b.x = b.v = h.x = h.v = g.x = g.v = 0, se = ce = oe = !1, Te(0, e, !0), Me(), xe(), W(), B = je;
				let t = V.length - 2;
				for (; t > 0 && V[t].t > ue;) t--;
				let n = V[t], r = V[t + 1], i = K((ue - n.t) / Math.max(r.t - n.t, 1e-4));
				return m.x = J(n.open, r.open, i), h.x = J(n.bridge, r.bridge, i), g.x = J(n.rc, r.rc, i), _.x = J(n.cross, r.cross, i), v.x = J(n.calm, r.calm, i), b.x = J(n.drop, r.drop, i), b.v = 0, m.v = _.v = v.v = h.v = g.v = 0, ce = n.snapped, oe = ae, Te(0, e, !1, J(n.reveal, r.reveal, i)), B = !0;
			}
			if (a) {
				let t = {
					omega: s ? G.closeSpeed : G.openSpeed * 1.5,
					zeta: 1
				}, r = Math.max(G.weight, .1);
				n && !se && (se = !0, m.x > .02 ? y = Math.max(G.openDelay, G.dropDelay) : (y = 0, g.v += G.kick / r)), n || (se = !1);
				let i = n === 1 && y < G.openDelay;
				n && (y += e);
				let a = i || Re(m, n, n ? {
					omega: G.openSpeed,
					zeta: G.openDamping
				} : t, e), o = i || Re(_, n, n ? {
					omega: G.crossSpeed,
					zeta: G.crossDamping
				} : t, e), c = i || Re(v, n, n ? {
					omega: G.calmSpeed,
					zeta: 1
				} : t, e), l = n === 1 && y >= G.dropDelay, u = n === 1 && !l || Re(b, l ? 1 : n, n ? {
					omega: G.dropSpeed,
					zeta: Math.min(G.dropDamping, 1)
				} : t, e), d = Re(g, 0, n || je ? {
					omega: G.swingSpeed / Math.sqrt(r),
					zeta: Math.min(G.swingDamping, .999)
				} : t, e);
				return d && Math.abs(g.x) < .006 && Math.abs(g.v) < .02 && (g.x = g.v = 0, d = !1), Te(n, e, !1), !n && Math.max(m.x, _.x, v.x) < .004 ? ((m.x || _.x || v.x) && (Me(), d = je), m.x = m.v = _.x = _.v = v.x = v.v = b.x = b.v = 0, d || (g.x = g.v = 0, je = !1), (je || !S) && (xe(), W()), S = !je, B = je) : (S = !1, B = a || o || c || d || u, n && B && V.length < 1500 && (le += e, V.push({
					t: le,
					open: m.x,
					bridge: 0,
					rc: g.x,
					reveal: Se,
					snapped: !1,
					cross: _.x,
					calm: v.x,
					drop: b.x
				})), B);
			}
			let c = Math.max($.weight, .1), l = $.kick / c, d = Re(m, n, n ? {
				omega: $.openSpeed,
				zeta: $.openDamping
			} : {
				omega: $.closeSpeed,
				zeta: .7
			}, e), f = r && (!n || m.x < $.detachAt), p = Re(h, +!!f, f || !n ? ta : ce ? na : {
				omega: $.snapSpeed,
				zeta: 1
			}, e);
			n && !se && m.x > .02 && (se = !0, g.v += l * .5), n || (se = ce = !1), oe && !ae && n && !ce && (ce = !0, g.v += l), !oe && ae && !n && (g.v += l * .5), oe = ae;
			let w = Re(g, 0, {
				omega: $.recoilSpeed / Math.sqrt(c),
				zeta: Math.min($.recoilDamping, .999)
			}, e);
			w && Math.abs(g.x) < .006 && Math.abs(g.v) < .02 && (g.x = g.v = 0, w = !1);
			let T = Te(n, e, !1);
			return !n && m.x < .004 && xe(), B = d || p || w || T, n && B && V.length < 1500 && (le += e, V.push({
				t: le,
				open: m.x,
				bridge: h.x,
				rc: g.x,
				reveal: Se,
				snapped: ce,
				cross: 0,
				calm: 0,
				drop: 0
			})), B;
		}, T = {
			canvas: e,
			ctx: n,
			dirty: !0,
			visible: !1,
			choices: o,
			pull: !0,
			grow: 1,
			step: (e, t) => {
				let n = be(), r = t || n !== ie && re;
				ie = n;
				let i = w(e, r);
				return Ge(e, r) || i;
			},
			lens: (t) => {
				t && ct();
				let n = rt();
				if (!n || (it(n), n.onPanel || n.grow && n.parted && de)) return null;
				let { a: r } = n, i = a ? Math.ceil(Math.abs(G.throw) * G.kick / (Math.sqrt(Math.max(G.weight, .1)) * Math.max(G.swingSpeed, 1))) : 0, o = Math.ceil(Math.max(0, n.stretch.x - 1) * r.width * .5), s = Math.ceil(Math.max(0, n.stretch.y - 1) * r.height * .5), c = {
					L: Math.floor(r.left - Ki - o),
					T: Math.floor(r.top - Ki - i - s),
					W: Math.ceil(r.width + 2 * (Ki + o)) + 1,
					H: Math.ceil(r.height * 1.8 + 2 * (Ki + s) + i) + 1
				}, l = n.sc * n.stretch.x, u = n.sc * n.stretch.y;
				De(e, "transform-origin", `${r.left + r.width / 2 - c.L}px ${r.top + r.height / 2 - c.T}px`), De(e, "scale", l === 1 && u === 1 ? "" : l === u ? (1 / l).toFixed(6) : `${(1 / l).toFixed(6)} ${(1 / u).toFixed(6)}`);
				let f = qi;
				return De(e, "clip-path", n.c && de && !n.parted ? `inset(${n.seam.top - c.T - f}px ${c.L + c.W - n.seam.right - f}px ${c.T + c.H - n.seam.bottom - f}px ${n.seam.left - c.L - f}px)` : ""), {
					...at(c, n, d, W, n.grow ? n.card : 0),
					reflection: ot(c, r.height),
					blob: n.parted ? void 0 : n.blob,
					...st(n, c),
					left: c.L - r.left - n.edge.hostLeft,
					top: c.T - r.top - n.edge.hostTop
				};
			},
			drawn: () => {
				fe || (fe = !0, t.dataset.glassReady = "");
			},
			lost: () => {
				fe = !1, delete t.dataset.glassReady, T.grow = 1, delete t.dataset.glassMorphing, u && (u.dataset.glassOff = ""), xe();
			}
		};
		f = T;
		let E = () => t.matches(":disabled, [aria-disabled='true']"), O = (e) => {
			E() || e.button > 0 || Be.has(e) || (L = !0, Ne(e.clientX, e.clientY), W());
		}, k = () => {
			L = !1, W();
		}, j = null, M = (e) => {
			if (Be.has(e) || e.button !== 0 || e.pointerType === "touch" || !(e.target instanceof Element)) return;
			let n = e.target.closest("[aria-haspopup]");
			n && t.contains(n) && !n.matches(":disabled, [data-disabled], [aria-disabled='true']") && (n.getAttribute("aria-expanded") === "true" || be() || (e.stopPropagation(), j = {
				id: e.pointerId,
				control: n
			}, O(e)));
		}, N = (e) => {
			let t = j;
			if (!t || e.pointerId !== t.id || (j = null, L = !1, W(), e.type !== "pointerup" || !(e.target instanceof Node) || !t.control.contains(e.target))) return;
			let n = new PointerEvent("pointerdown", {
				bubbles: !0,
				cancelable: !0,
				composed: !0,
				view: window,
				pointerId: e.pointerId,
				pointerType: e.pointerType,
				isPrimary: e.isPrimary,
				button: 0,
				buttons: 1,
				pressure: .5,
				width: e.width,
				height: e.height,
				clientX: e.clientX,
				clientY: e.clientY,
				screenX: e.screenX,
				screenY: e.screenY,
				ctrlKey: e.ctrlKey,
				shiftKey: e.shiftKey,
				altKey: e.altKey,
				metaKey: e.metaKey
			});
			Be.add(n), t.control.dispatchEvent(n), W();
		}, F = (e) => {
			e.pointerType !== "mouse" || E() || (I = !0, W());
		}, ee = () => {
			L = I = !1, W();
		}, te = () => {
			re = !0;
		}, ne = () => {
			re = !1;
		};
		addEventListener("keydown", te, { capture: !0 }), addEventListener("pointerdown", ne, { capture: !0 }), t.addEventListener("pointerdown", M, { capture: !0 }), addEventListener("pointerup", N, { capture: !0 }), addEventListener("pointercancel", N, { capture: !0 }), t.addEventListener("pointerdown", O), t.addEventListener("pointerup", k), t.addEventListener("pointercancel", k), t.addEventListener("pointerenter", F), t.addEventListener("pointerleave", ee);
		let R = new IntersectionObserver(([e]) => {
			T.visible = e.isIntersecting, W();
		});
		R.observe(t);
		let z = new ResizeObserver(W);
		z.observe(t);
		let H = (e) => {
			if (!(e.target instanceof Element)) for (let e of [...C, ut]) e && (e.scrolled = !0);
			f && (f.repaint = !0), p && (p.repaint = !0), s.wake();
		};
		return addEventListener("scroll", H, {
			passive: !0,
			capture: !0
		}), s.add(T), () => {
			removeEventListener("keydown", te, { capture: !0 }), removeEventListener("pointerdown", ne, { capture: !0 }), t.removeEventListener("pointerdown", M, { capture: !0 }), removeEventListener("pointerup", N, { capture: !0 }), removeEventListener("pointercancel", N, { capture: !0 }), t.removeEventListener("pointerdown", O), t.removeEventListener("pointerup", k), t.removeEventListener("pointercancel", k), t.removeEventListener("pointerenter", F), t.removeEventListener("pointerleave", ee);
			for (let e of [
				"--glass-sway-y",
				"--glass-sway-sx",
				"--glass-sway-sy",
				"--glass-label",
				"--glass-label-blur",
				"--glass-lit"
			]) t.style.removeProperty(e);
			delete t.dataset.glassAnchor, delete t.dataset.glassMorphing, P(""), L = I = !1, s.remove(T), n.clearRect(0, 0, e.width, e.height), R.disconnect(), z.disconnect(), removeEventListener("scroll", H, { capture: !0 });
			for (let e of C) clearTimeout(e.timer);
			delete t.dataset.glassReady, delete t.dataset.glassTone, f = null, l = null;
		};
	}, ut = null;
	return {
		setTrigger: lt,
		setPanel: (e, t, n) => {
			let r = e?.parentElement, i = e?.getContext("2d");
			if (!e || !r || !i) return () => {};
			let l = ze();
			if (!l) return r.dataset.glassOff = "", () => {};
			c = l, u = r, d = t;
			let m = ut = ga(), h = {
				canvas: e,
				ctx: i,
				dirty: !0,
				visible: r.hasAttribute("data-open"),
				choices: o,
				step: () => B,
				lens: (t) => {
					t && ct();
					let r = rt();
					if (!r?.c || r.t < .004 && !be()) return de = !1, null;
					let { a: i, c: o } = r, c = Math.floor(Math.min(i.left, o.left) - Ji), l = a ? s * G.drop : 0, u = Math.floor(Math.min(i.top, o.top) - Ji - Math.max(l, 0)), d = {
						L: c,
						T: u,
						W: Math.ceil(Math.max(i.right, o.right) + Ji - c),
						H: Math.ceil(Math.max(i.bottom, o.bottom) + Yi + Math.max(-l, 0) - u)
					}, p = r.seam.left - c, h = r.seam.top - u;
					if (De(e, "clip-path", r.parted || r.morph ? "" : `path(evenodd,"M0 0H${d.W}V${d.H}H0Z M${p} ${h}H${r.seam.right - c}V${r.seam.bottom - u}H${p}Z")`), n && r.blob) {
						let e = r.body.cx + r.blob.x, t = r.body.cy + r.blob.y;
						De(n, "inset", `${(t - r.blob.hy - o.top - r.edge.top).toFixed(1)}px ${(o.right - e - r.blob.hx - r.edge.left).toFixed(1)}px ${(o.bottom - t - r.blob.hy - r.edge.top).toFixed(1)}px ${(e - r.blob.hx - o.left - r.edge.left).toFixed(1)}px`), De(n, "border-radius", `${r.blob.r.toFixed(1)}px`), De(n, "opacity", r.out.toFixed(3));
					}
					let g = r.parted && r.blob && !r.grow ? {
						cx: r.body.cx + r.blob.x - d.L,
						cy: r.body.cy + r.blob.y - d.T,
						hx: r.blob.hx,
						hy: r.blob.hy,
						radius: r.blob.r,
						blob: void 0,
						glow: r.lit && r.lit.blob ? {
							...r.lit,
							x: r.lit.x - r.blob.x,
							y: r.lit.y - r.blob.y,
							halo: {
								around: "body",
								amount: r.out * r.lit.spill
							}
						} : void 0,
						screenX: r.body.cx + r.blob.x,
						screenY: r.body.cy + r.blob.y
					} : {}, _ = !r.parted && !r.morph && f ? f : void 0;
					return r.grow ? {
						...at(d, r, m, W, r.card),
						...st(r, d),
						reflection: r.parted ? void 0 : ot(d, i.height),
						lightOf: _,
						left: c - o.left - r.edge.left,
						top: u - o.top - r.edge.top
					} : {
						...at(d, r, m, W, r.parted ? 1 : r.morph ? r.card : 0),
						...g,
						lightOf: _,
						left: c - o.left - r.edge.left,
						top: u - o.top - r.edge.top
					};
				},
				drawn: () => {
					de || (de = !0, f && (f.dirty = !0));
				},
				lost: () => {
					r.dataset.glassOff = "";
				}
			};
			p = h;
			let g = (e) => !!e && !e.matches("[data-disabled], [aria-disabled='true']"), _ = (e) => {
				e.button > 0 || !(e.target instanceof Element) || !g(e.target.closest(Zi)) || (Ne(e.clientX, e.clientY, 1, !0), W());
			}, v = (e) => {
				if (e.key !== "Enter" && e.key !== " ") return;
				let t = document.activeElement?.closest(Zi) ?? r.querySelector(`${Xi}[data-highlighted]`);
				if (!g(t) || !r.contains(t)) return;
				let n = t.getBoundingClientRect();
				Ne(n.left + n.width / 2, n.top + n.height / 2, 1, !0), W();
			};
			r.addEventListener("pointerdown", _), r.addEventListener("keydown", v);
			let y = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g, b = new MutationObserver((e) => {
				let t = (r.getAttribute("style") ?? "").replace(y, "");
				e.every((e) => e.attributeName === "style") ? e.some((e) => (e.oldValue ?? "").replace(y, "") !== t) && (f && (f.repaint = !0), h.repaint = !0, l.wake()) : (be() && (h.visible = !0), W());
			});
			b.observe(r, {
				attributes: !0,
				attributeOldValue: !0,
				attributeFilter: [
					"data-open",
					"data-closed",
					"data-ending-style",
					"data-side",
					"style"
				]
			});
			let x = new ResizeObserver(W);
			x.observe(r);
			let S = new IntersectionObserver(([e]) => {
				h.visible = e.isIntersecting, W();
			});
			return S.observe(r), l.add(h), W(), () => {
				l.remove(h), r.removeEventListener("pointerdown", _), r.removeEventListener("keydown", v), i.clearRect(0, 0, e.width, e.height), b.disconnect(), x.disconnect(), S.disconnect(), delete r.dataset.glassTone, p = null, clearTimeout(m.timer), ut = null, de = !1, u = null, d = null, W();
			};
		},
		setTempo: (e) => {
			r = e, l && (e ? l.dataset.glassTempo = e : delete l.dataset.glassTempo);
		}
	};
}
(0, X.createContext)(null);
var va = {
	position: "absolute",
	zIndex: -1,
	maxWidth: "none",
	pointerEvents: "none",
	width: 0,
	height: 0
};
function ya({ popup: e }) {
	let t = (0, X.useRef)(null), n = (0, X.useRef)(null), r = (0, X.useRef)(null);
	return (0, X.useEffect)(() => e.setPanel(t.current, n.current, r.current), [e]), /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [
		/* @__PURE__ */ (0, Z.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: va
		}),
		/* @__PURE__ */ (0, Z.jsx)("span", {
			ref: n,
			"aria-hidden": !0,
			"data-glass-hold": ""
		}),
		/* @__PURE__ */ (0, Z.jsx)("span", {
			ref: r,
			"aria-hidden": !0,
			"data-glass-card-shadow": ""
		})
	] });
}
function ba({ popup: e }) {
	let t = (0, X.useRef)(null);
	return (0, X.useEffect)(() => e.setTrigger(t.current), [e]), /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [
		/* @__PURE__ */ (0, Z.jsx)(Qe, {}),
		/* @__PURE__ */ (0, Z.jsx)("style", {
			href: "liquid-glass-popup",
			precedence: "default",
			children: ha
		}),
		/* @__PURE__ */ (0, Z.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: va
		})
	] });
}
function xa({ matchWidth: e = !1, opening: t = "stretch", from: n = "top", tempo: r } = {}) {
	let i = (0, X.useMemo)(() => _a(e, t, n), [
		e,
		t,
		n
	]);
	return i.setTempo(r), i;
}
// src/components/liquid-glass/glass-select.tsx
function Sa({ label: e, options: t, value: n, defaultValue: r, onValueChange: i, placeholder: a, disabled: o, name: s, tempo: c, className: l = "" }) {
	let u = xa({
		matchWidth: !0,
		tempo: c
	}), d = n === void 0 ? {} : { value: n }, f = r === void 0 ? {} : { defaultValue: r };
	return /* @__PURE__ */ (0, Z.jsxs)(wi, {
		...d,
		...f,
		onValueChange: (e) => i?.(e ?? null),
		placeholder: a,
		disabled: o,
		name: s,
		children: [/* @__PURE__ */ (0, Z.jsxs)("div", {
			className: `flex w-64 flex-col gap-2 ${l}`,
			children: [/* @__PURE__ */ (0, Z.jsx)(Ti, {
				className: "text-sm font-medium text-neutral-900 dark:text-white",
				children: e
			}), /* @__PURE__ */ (0, Z.jsxs)(Ei, {
				"data-glass-host": "",
				className: "flex h-12 w-full cursor-pointer items-center justify-between rounded-full border border-black/10 bg-white/60 pr-4 pl-5 text-[15px] font-medium text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
				children: [
					/* @__PURE__ */ (0, Z.jsx)(ba, { popup: u }),
					/* @__PURE__ */ (0, Z.jsx)(ki, {}),
					/* @__PURE__ */ (0, Z.jsx)("svg", {
						"aria-hidden": !0,
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						className: "size-4 shrink-0 opacity-60",
						children: /* @__PURE__ */ (0, Z.jsx)("path", { d: "m6 9 6 6 6-6" })
					})
				]
			})]
		}), /* @__PURE__ */ (0, Z.jsxs)(ji, {
			"data-glass-popup": "",
			"data-glass-skip": "",
			sideOffset: 12,
			className: "rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
			children: [/* @__PURE__ */ (0, Z.jsx)(ya, { popup: u }), /* @__PURE__ */ (0, Z.jsx)(Mi, {
				className: "max-h-72 overflow-y-auto rounded-[18px] outline-none",
				children: t.map((e, t) => /* @__PURE__ */ (0, Z.jsx)(Pi, {
					value: e.value,
					disabled: e.disabled,
					style: { "--glass-i": t },
					className: "relative flex h-10 cursor-pointer items-center rounded-2xl px-3.5 font-medium outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-black/8 data-[selected]:font-semibold dark:data-[highlighted]:bg-white/12",
					children: e.label
				}, e.value))
			})]
		})]
	});
}
export { Sa as GlassSelect, Sa as default, Gt as t };
