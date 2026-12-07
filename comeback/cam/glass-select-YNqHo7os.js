import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { a as t, c as n, d as r, i, n as a, o, p as s, r as c, t as l, u } from "./children-6bS6TZsL.js";
import { A as d, C as f, H as p, K as m, M as h, O as g, U as _, d as v, f as y, g as b, i as x, j as S, l as C, m as w, n as T, s as E, t as D, u as O } from "./use-primitive-pI7agA-m.js";
import { i as k, n as A } from "./collection-Hh-JWlD_.js";
import { A as j, B as M, C as ee, D as N, F as P, I as F, M as I, O as te, T as ne, _ as re, a as ie, d as L, f as ae, i as oe, j as se, k as ce, l as le, n as ue, o as de, r as fe, s as pe, t as me, v as he, w as ge } from "./popup-S29s1Wk-.js";
import { c as _e, f as ve, l as ye, r as be, s as xe, t as Se, u as Ce } from "./glass-popup-IQCPoZWr.js";
import { a as R, c as we, h as Te, o as z, p as Ee, t as De, u as Oe } from "./presence-j-JhlKVp.js";
import { a as ke, c as Ae, f as je, i as Me, n as Ne, o as Pe, r as Fe, s as B, u as Ie } from "./form-BLe_4HxQ.js";
import { t as Le } from "./announce-Zqa_XIYq.js";
import { n as Re, t as ze } from "./events-BMltcvYJ.js";
import { a as V, i as Be, n as Ve, t as He } from "./field-context-Du-HJoN6.js";
import { n as Ue, t as We } from "./jsx-runtime-CeLZwjoV.js";
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-engine.js
function Ge(e, t) {
	if (e == null) return "";
	if (t) return t(e);
	if (typeof e == "string") return e;
	if (typeof e == "object") {
		let t = e.value ?? e.id;
		if (t != null && typeof t != "object") return String(t);
	}
	return String(e);
}
function H(e) {
	return typeof e == "string" ? {
		value: e,
		label: e
	} : e;
}
var U = (e) => typeof e == "object" && "type" in e && e.type === "group", W = (e) => typeof e == "object" && "type" in e && e.type === "separator";
function Ke(e, t) {
	let n = [];
	return e.forEach((e, r) => {
		if (!W(e)) {
			if (U(e)) for (let i of e.items) n.push(qe(H(i), t, `group-${r}`));
			else n.push(qe(H(e), t));
		}
	}), n;
}
function qe(e, t, n) {
	return {
		key: t(e.value),
		value: e.value,
		label: e.label,
		keywords: e.keywords,
		disabled: !!e.disabled,
		group: n
	};
}
function Je(e, t) {
	for (let n = e.parentElement; n; n = n.parentElement) {
		let r = getComputedStyle(n);
		if (/(auto|scroll)/.test(r.overflowY) && n.scrollHeight > n.clientHeight) {
			let t = e.getBoundingClientRect().top - n.getBoundingClientRect().top - n.clientTop + n.scrollTop, i = parseFloat(r.scrollPaddingTop) || 0, a = parseFloat(r.scrollPaddingBottom) || 0, o = k(n.scrollTop, n.clientHeight, t, e.offsetHeight, i, a), s = Math.min(o, n.scrollHeight - n.clientHeight);
			s !== n.scrollTop && (n.scrollTop = s);
			return;
		}
		if (n === t) return;
	}
}
function Ye(e, t) {
	let { store: n } = e, r = typeof e.focus == "function" ? e.focus : () => e.focus, i = _(), a = /* @__PURE__ */ new Map(), o = ee(), s = /* @__PURE__ */ new Set(), c, l, u, d, f = 0, p = 0, h = (t, n) => {
		if (n?.data === t) return n;
		let r = Ke(t, e.toKey);
		return {
			data: t,
			flat: r,
			byKey: new Map(r.map((e) => [e.key, e]))
		};
	};
	function g() {
		let t = e.items();
		if (t) return c = h(t, c);
	}
	function v() {
		let t = e.emptyItems?.();
		return t && (l = h(t, l));
	}
	function y() {
		if (e.items() && (e.showEmpty?.() ?? !e.query().trim())) return v();
	}
	function b(e) {
		return g()?.byKey.get(e) ?? v()?.byKey.get(e);
	}
	function x() {
		let n = y() ?? g();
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
				flat: Ke(o, e.toKey)
			};
		}
		return u;
	}
	function S(e, t) {
		let n = t.meta(), r = n.label ?? ne(t.el);
		if (n.pinned) return r;
		let i = a.get(e);
		return i?.label !== r && (a.set(e, {
			...i,
			label: r,
			value: n.value
		}), f++), r;
	}
	function C(e, t) {
		let n = t.meta();
		return {
			key: e,
			value: n.value,
			label: S(e, t),
			keywords: n.keywords,
			get disabled() {
				return !!t.meta().disabled;
			},
			group: n.group,
			pinned: n.pinned
		};
	}
	let w = /* @__PURE__ */ new Map(), T = (e, t) => !!g() || D(e, t);
	function E(e, t) {
		return w.set(e, t), T(e, t);
	}
	function D(n, r) {
		let o = i.get(n), s = r.label ?? (o ? S(n, o) : a.get(n)?.label) ?? (typeof r.value == "string" ? r.value : "");
		return t.matches({
			value: r.value,
			label: s,
			keywords: r.keywords
		}, e.query(), e.filter());
	}
	function O(e) {
		if (!s.size) return e;
		let t = e.length ? i.get(e[0].key)?.el : void 0, n = [], r = [];
		for (let e of s) {
			let a = i.get(e);
			a?.el.isConnected && (t?.isConnected && m(a.el, t) ? n : r).push(C(e, a));
		}
		return n.length || r.length ? [
			...n,
			...e,
			...r
		] : e;
	}
	function k() {
		let t = i.list(), n = e.query(), r = e.filter();
		if (d?.order === t && d.query === n && d.filter === r && d.version === f) return d.list;
		let a = t.map((e) => C(e.key, e)).filter((e, n) => t[n].meta().pinned || D(e.key, e));
		return d = {
			order: t,
			query: n,
			filter: r,
			version: f,
			list: a
		}, a;
	}
	function j() {
		let e = x();
		return e ? O(e.flat) : k();
	}
	let M = (t) => t.disabled || !!e.blocked?.(t);
	function N(e) {
		if (e === null) return;
		let t = b(e);
		if (t) return t;
		let n = i.get(e);
		if (n) return C(e, n);
		let r = a.get(e);
		if (r) return {
			key: e,
			value: r.value,
			label: r.label,
			disabled: !1
		};
	}
	function P(t, n) {
		r() === "real" && n && e.active() && t.focus({ preventScroll: !0 }), e.keepInView?.() !== !1 && Je(t, (e.scrollRoot ?? e.container)?.());
	}
	function F(t, { focus: r = !0, event: a } = {}) {
		n.set({ highlighted: t });
		let o = j(), s = t === null ? -1 : o.findIndex((e) => e.key === t);
		e.onHighlight?.(t, s, a);
		let c = o.length - 1;
		if (e.skipDisabled) for (; c > 0 && o[c].disabled;) c--;
		if (s !== -1 && s === c && e.onLastReached?.(), t === null) return;
		let l = i.get(t)?.el;
		l?.isConnected && P(l, r);
	}
	function I(t, { loop: r = e.loop() && Math.abs(Number(t)) === 1 } = {}) {
		let i = j(), a = e.skipDisabled ? i.filter((e) => !e.disabled) : i;
		if (!a.length) return;
		let o = n.get().highlighted, s = a.findIndex((e) => e.key === o);
		if (s !== -1 || typeof t != "number") return a[A(s, t, a.length, r)].key;
		let c = i.findIndex((e) => e.key === o);
		if (c !== -1) {
			let e = i.slice(0, c).filter((e) => !e.disabled).length;
			return a[A(t > 0 ? e - 1 : e, t, a.length, r)].key;
		}
		return a[t > 0 ? 0 : a.length - 1].key;
	}
	function te(e, t) {
		let n = I(e);
		n !== void 0 && F(n, { event: t });
	}
	function re(e, t) {
		let n = j().filter((e) => !e.pinned), r = o(e, n.map((e) => M(e) ? "" : e.label), n.findIndex((e) => e.key === t));
		return r === -1 ? void 0 : n[r];
	}
	function ie(e) {
		let t = e.ownerDocument;
		return !t.activeElement || t.activeElement === t.body;
	}
	let L = typeof MutationObserver > "u" ? void 0 : new MutationObserver(ae);
	function ae() {
		let e = n.get().highlighted, t = e === null ? void 0 : i.get(e)?.el;
		t?.isConnected && ie(t) && P(t, !0);
	}
	function oe(t, i) {
		let a = () => n.get().highlighted === t && e.active();
		r() === "real" && a() && i.ownerDocument.activeElement !== i && queueMicrotask(() => {
			a() && i.isConnected && P(i, !0);
		});
	}
	function se(t, n, r) {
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
			i.get(t) === o && o.el.isConnected && (S(t, o), o.el.parentNode && L?.observe(o.el.parentNode, { childList: !0 }));
		}), e.onRegister?.(t), oe(t, n), () => {
			i.get(t) === o && (c(), p++, s.delete(t), i.size() || L?.disconnect(), e.onRegister?.(t), queueMicrotask(() => ce(t, n)));
		};
	}
	function ce(t, a) {
		i.get(t) || b(t) || n.get().highlighted !== t || (n.set({ highlighted: null }), e.onHighlight?.(null, -1), r() === "real" && e.active() && ie(a) && e.container?.()?.focus({ preventScroll: !0 }));
	}
	return {
		entries: j,
		visibleData: x,
		dataItems: () => g()?.flat,
		find: N,
		disabled: M,
		isItemDisabled: (e) => !!N(e)?.disabled,
		highlight: F,
		move: te,
		stepKey: I,
		firstEnabled: () => j().find((e) => !e.pinned && !M(e))?.key,
		search: re,
		register: se,
		typing: () => o.active(),
		resetTyping: () => o.reset(),
		labelOf(e) {
			let t = b(e);
			if (t) return t.label;
			let n = i.get(e);
			return n ? S(e, n) : a.get(e)?.label;
		},
		valueOf(e) {
			let t = b(e);
			return t ? t.value : i.get(e)?.meta().value ?? a.get(e)?.value;
		},
		matches: E,
		listing(t) {
			let n = {}, r, o = !g() && e.query().trim() ? new Set(k().map((e) => e.key)) : void 0, s = (e, a, s) => {
				if (typeof n[e] == "string") return;
				let c = i.get(e), l = s ? a : c?.meta() ?? a, u = !o || o.has(e) || !c?.el.isConnected && D(e, l) ? "" : "-";
				l.index !== void 0 && (u += r ??= j().length), t && (u += t(e, l.value)), n[e] = u;
			};
			for (let [e, t] of w) s(e, t, !0);
			for (let [e, t] of a) s(e, t, !1);
			for (let e of g()?.flat ?? []) s(e.key, e, !1);
			for (let e of v()?.flat ?? []) s(e.key, e, !1);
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
			for (let n of j()) n.pinned || n.disabled || (e === void 0 || (i.get(n.key)?.meta().group ?? n.group) === e) && t.push(n.key);
			return t;
		},
		count() {
			let e = 0;
			for (let t of j()) t.pinned || e++;
			return e;
		},
		groupMatches(e) {
			return g() ? !0 : i.list().some((t) => t.meta().group === e && D(t.key, t.meta()));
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
function Xe(e, t, n) {
	let r = N(t.trim());
	if (!r) return !0;
	let i = N(e);
	return n === "startsWith" ? i.startsWith(r, te(i)) : i.includes(r);
}
function G(e, t, n) {
	if (n === !1 || n === void 0 || !t.trim()) return 1;
	if (typeof n == "function") {
		let r = n(e, t);
		return typeof r == "number" ? Math.max(0, r) : +!!r;
	}
	return +!![e.label, ...e.keywords ?? []].some((e) => Xe(e, t, n));
}
function K(e, t, n) {
	return G(e, t, n) > 0;
}
function Ze(e, t, n, { rank: r = !1 } = {}) {
	if (n === !1 || n === void 0 || !t.trim()) return e;
	if (r) return $e(e, t, n);
	let i = [], a, o = (e) => {
		a && i.length && i.push(a), a = void 0, i.push(e);
	};
	for (let r of e) if (W(r)) a = r;
	else if (U(r)) {
		let e = r.items.filter((e) => K(H(e), t, n));
		e.length && o({
			...r,
			items: e
		});
	} else K(H(r), t, n) && o(r);
	return i;
}
var Qe = (e, t) => t.score - e.score;
function $e(e, t, n) {
	let r = [], i, a = (e, t) => {
		r.push({
			entry: e,
			score: t,
			separator: r.length ? i : void 0
		}), i = void 0;
	};
	for (let r of e) {
		if (W(r)) {
			i = r;
			continue;
		}
		if (U(r)) {
			let e = [];
			for (let i of r.items) {
				let r = G(H(i), t, n);
				r > 0 && e.push({
					entry: i,
					score: r
				});
			}
			if (!e.length) continue;
			e.sort(Qe), a({
				...r,
				items: e.map((e) => e.entry)
			}, e[0].score);
			continue;
		}
		let e = G(H(r), t, n);
		e > 0 && a(r, e);
	}
	let o = [...r].sort(Qe);
	return o.some((e, t) => e !== r[t]) ? o.map((e) => e.entry) : r.flatMap((e) => e.separator ? [e.separator, e.entry] : [e.entry]);
}
var et = {
	data: Ze,
	matches: K
};
function tt(e) {
	return Ye(e, et);
}
function nt(e, t) {
	return (n) => {
		if (n !== null) return n === "false" ? !1 : e.includes(n) ? n : t;
	};
}
function rt(e, { apple: t }) {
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
var it = /* @__PURE__ */ new Map();
function at(e, { maxLabels: t, getMoreLabel: n } = {}, r = "en-US") {
	if (t === void 0) return e.join(", ");
	let i = e.length > t ? [...e.slice(0, t), (n ?? ((e) => `${e} more`))(e.length - t)] : e;
	if (typeof Intl.ListFormat != "function") return i.join(", ");
	let a = n ? r : "en-US", o = it.get(a);
	return o || it.set(a, o = new Intl.ListFormat(a, { type: "conjunction" })), o.format(i);
}
function q(e) {
	return Array.isArray(e) ? e : e == null ? [] : [e];
}
var ot = (e, t) => Array.isArray(t) ? g(e.values, t) : e.value === t;
function st(e) {
	let { store: t, options: n, listbox: r, toKey: i, onDestroy: a } = e, o, s = !1, c = !1, l = [], u, d, f = !1;
	a(m), S({ store: t }, ["value", "initial"], (e, t, n) => {
		if (e.multiple === void 0 || e.multiple === t.multiple) return;
		let r = (t) => e.multiple ? q(t) : Array.isArray(t) ? t[0] ?? null : t;
		return {
			initial: r(t.initial),
			...n.value === void 0 && { value: r(t.value) }
		};
	});
	function p(e) {
		let t = n(), { itemToValue: r } = t, a = u?.value === e ? u : void 0, s = o?.restoring === a ? o : void 0;
		if (s && s.value === e && s.options === t) return s;
		if (s && s.itemToValue === r && ot(s, e)) return s.value = e, s.options = t, s;
		let c = [...q(e)], l = c.map((e, t) => a?.keys.get(t) ?? i(e));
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
	function m() {
		d?.(), d = u = void 0;
	}
	function h() {
		let e = u;
		if (!e) return;
		if (t.get().value !== e.value) return m();
		let n = [...q(e.value)], i = new Map(e.keys);
		for (let [t, a] of e.keys) {
			let e = r.valueOf(a);
			e !== void 0 && (n[t] = e, i.delete(t));
		}
		if (i.size === e.keys.size) return;
		let a = Array.isArray(e.value) ? n : n[0];
		i.size ? u = {
			value: a,
			keys: i
		} : m(), f = !0;
		try {
			t.set({ value: a });
		} finally {
			f = !1;
		}
	}
	let _ = () => p(t.get().value).values, v = () => p(t.get().value).keys;
	function y(e, r) {
		let i = n().isItemEqualToValue;
		return i && r !== void 0 ? _().some((e) => i(r, e)) : p(t.get().value).set.has(e);
	}
	function b(e) {
		let t = n().itemToLabel;
		if (t) return t(e);
		let a = r.labelOf(i(e));
		return a === void 0 ? typeof e == "string" ? e : i(e) : a;
	}
	function x() {
		s || (s = !0, queueMicrotask(() => {
			s = !1, t.set({ labels: r.labelsVersion() });
		}));
	}
	let C = () => v().filter((e) => r.labelOf(e) === void 0);
	return {
		values: _,
		keys: v,
		keysOf: (e) => p(e).keys,
		isSelected: y,
		labelOf: b,
		labels() {
			let e = _().map(b);
			return (e.length !== l.length || e.some((e, t) => e !== l[t])) && (l = e), l;
		},
		queueLabels: x,
		learn(e) {
			if (n().itemToLabel) return !1;
			let t = new Set(v().filter((e) => !r.element(e)));
			if (!t.size) return !1;
			let a = r.labelsVersion();
			for (let { value: n, label: a } of e(t)) r.remember(i(n), a, n);
			let o = r.labelsVersion() !== a;
			return o && c && x(), c = !0, o;
		},
		needsItems: (e) => C().length > 0 || e && v().length > 0,
		toggled(e, t) {
			return y(e, t) ? _().filter((t) => i(t) !== e) : [..._(), t];
		},
		without: (e) => _().filter((t) => i(t) !== e),
		empty: () => t.get().multiple ? [] : null,
		restore(e, n) {
			m();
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
			if (!g(f, c)) return m();
			u = {
				value: f,
				keys: o
			}, d = t.subscribe(h);
		},
		stopRestoring: m,
		isFilling: () => f
	};
}
// node_modules/@ui-sdk/core/dist/foundation/text/accessible-name.js
var ct = [
	["button", "button"],
	["a[href]", "link"],
	["input[type=checkbox][switch]", "switch"],
	["input[type=checkbox]", "checkbox"],
	["input[type=radio]", "radio"],
	["input[type=range]", "slider"],
	["dialog", "dialog"],
	["h1, h2, h3, h4, h5, h6", "heading"]
], lt = /* @__PURE__ */ new Set([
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
function ut(e) {
	return e.getAttribute("role")?.trim().split(/\s+/)[0] || (ct.find(([t]) => e.matches(t))?.[1] ?? "");
}
function dt(e) {
	if (e.hasAttribute("hidden") || e.getAttribute("aria-hidden") === "true") return !0;
	let t = e.ownerDocument.defaultView?.getComputedStyle(e);
	return t?.display === "none" || t?.visibility === "hidden";
}
function ft(e, t) {
	return e.getRootNode().getElementById?.(t) ?? null;
}
function pt(e) {
	return (e.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((t) => t && ft(e, t)).filter((e) => !!e).map((e) => e.getAttribute("aria-label") ?? J(e, !0)).join(" ");
}
function mt(e) {
	return e.localName === "img" ? e.getAttribute("alt") ?? "" : e.localName === "svg" ? [...e.children].find((e) => e.localName === "title")?.textContent ?? "" : "";
}
function ht(e, t, n) {
	if (e.matches("input, select, textarea")) return "";
	let r = !t && pt(e) || e.getAttribute("aria-label")?.trim() || mt(e);
	if (r) return ` ${r} `;
	if (e.localName === "svg") return "";
	let i = J(e, t, n), a = e.getAttribute("title");
	return i || (a ? ` ${a} ` : "");
}
function J(e, t = !1, n = dt(e)) {
	let r = "";
	for (let i of e.childNodes) i.nodeType === Node.TEXT_NODE ? r += i.nodeValue : i.nodeType === Node.ELEMENT_NODE && (n || !dt(i)) && (r += ht(i, t, n));
	return r;
}
var gt = (e) => e.replace(/\s+/g, " ").trim(), _t = (e) => [...e.labels ?? []].map((e) => J(e)).join(" "), vt = [
	pt,
	(e) => e.getAttribute("aria-label") ?? "",
	_t,
	mt,
	(e) => lt.has(ut(e)) ? J(e) : "",
	(e) => e.getAttribute("title") ?? ""
];
[...vt.filter((e) => e !== _t)];
function yt(e, t) {
	for (let n of t) {
		let t = gt(n(e));
		if (t) return t;
	}
	return "";
}
function bt(e) {
	return yt(e, vt);
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-listing.js
var xt = {};
function St(e, t, n) {
	let r;
	h({ store: e }, ["listing"], (e) => {
		let i = [...t.listingInputs(), ...n?.inputs() ?? []];
		if (!r || !g(i, r.inputs)) {
			let a = t.listing(n?.entry);
			r = {
				inputs: i,
				listing: Ct(e.listing, a) ? e.listing : a
			};
		}
		return { listing: r.listing };
	}, { live: !1 });
}
function Ct(e, t) {
	for (let n in e) if (e[n] !== t[n]) return !1;
	for (let n in t) if (typeof e[n] != "string") return !1;
	return !0;
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-parts.js
var wt = [], Y = [
	"ArrowDown",
	"ArrowUp",
	"PageDown",
	"PageUp",
	"ctrl+n",
	"ctrl+p"
], Tt = (e) => B(e) || e.readOnly, Et = (e) => ({
	"data-disabled": B(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0
});
function Dt(e, t, n) {
	let r = e.ownerDocument.createDocumentFragment(), i = () => {
		t() && r.childNodes.length ? e.append(r) : !t() && e.childNodes.length && r.append(...Array.from(e.childNodes));
	};
	i();
	let a = n(i);
	return () => {
		a(), r.childNodes.length && e.append(r);
	};
}
function Ot(e, t) {
	return e === void 0 ? {} : {
		"aria-posinset": String(e + 1),
		"aria-setsize": String(t.entries().length)
	};
}
function kt(e, { api: t, key: n, props: r }) {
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
function At(e, { api: t, key: n, props: r }) {
	let i = kt(e, {
		api: t,
		key: n,
		props: r
	});
	return t.internal.selection.isSelected(n, r.value) && t.internal.selection.queueLabels(), i;
}
function jt() {
	return {
		props: { id: "id" },
		role: "group",
		attrs: (e, { id: t, key: n, api: r }) => ({
			"aria-labelledby": Mt(e, t, n),
			hidden: r.internal.listbox.groupMatches(n) ? void 0 : ""
		})
	};
}
var Mt = (e, t, n) => e.groupLabels.includes(n) ? `${t}-group-${R(n)}` : void 0;
function Nt() {
	return {
		role: "none",
		attrs: (e, { api: t }) => ({
			"aria-hidden": "true",
			hidden: t.internal.filterQuery() && !e.items ? "" : void 0
		})
	};
}
function Pt() {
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
			if (i.stash) return Dt(t, () => e(r.get(), n), r.subscribe);
		}
	};
}
function Ft() {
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
function It({ focusOnSelfClick: e }) {
	return {
		attrs: (e) => ({
			...Et(e),
			...z(e.open)
		}),
		bind: (t, n) => Lt(t, n, { focusOnSelfClick: e })
	};
}
function Lt(e, { api: t, store: n }, { focusOnSelfClick: r }) {
	let { selection: i } = t.internal, a = Ne(e, {
		value: () => {
			let e = i.keys();
			return n.get().multiple ? e : e[0] ?? null;
		},
		name: () => n.get().name,
		state: () => JSON.stringify(i.keys()),
		restore: t.internal.restore,
		valueMissing: () => n.get().required && i.keys().length === 0,
		message: () => Ie("select"),
		anchor: t.internal.controlElement,
		focus: t.focus,
		reset: t.internal.reset,
		disabled: t.internal.setFormDisabled,
		subscribe: n.subscribe
	}), o = () => {};
	queueMicrotask(() => {
		let n = t.internal.controlElement();
		n && (o = Ae(e, n));
	});
	let s = (n) => {
		n.target === e && t.focus();
	};
	return r && e.addEventListener("click", s), () => {
		a(), o(), e.removeEventListener("click", s);
	};
}
function Rt(e) {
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
				style: Pe
			};
		},
		bind: (e, { api: t, store: n }) => Fe(e, {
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
function zt() {
	return {
		props: { value: "string" },
		attrs: (e, { props: t }) => ({
			type: "hidden",
			name: e.name,
			value: t.value,
			form: e.form,
			disabled: B(e) ? "" : void 0
		})
	};
}
function Bt() {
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
		bind: (e, { api: t, props: n }) => t.internal.selection.isSelected(n.item) ? De(e) : void 0
	};
}
function Vt() {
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
		attrs: (e, { id: t, props: n }) => ({ id: `${t}-group-${R(n.group)}` }),
		bind: (e, { store: t, props: n }) => ye(t, "groupLabels", n.group)
	};
}
function Ht() {
	return {
		state: (e) => ({ open: e.open }),
		attrs: (e) => ({
			"aria-hidden": "true",
			...z(e.open)
		}),
		bind(e, { api: t }) {
			t.internal.popup.checkPlacement();
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-search.js
function Ut(e) {
	return e.type === "removed" ? `${e.label} removed` : e.loading ? "Loading" : e.count ? e.count === 1 ? "1 result" : `${e.count} results` : "No results";
}
function Wt(e) {
	return e === "contains" || e === "startsWith" || e === "fuzzy" ? e : void 0;
}
var Gt = (e) => ({
	segments: [{
		text: e,
		match: !1
	}],
	matched: !1
});
function Kt() {
	let e = /* @__PURE__ */ new WeakMap(), t = (t, n, r) => {
		let { matchQuery: i, matchMode: a } = t.internal, o = a() ? i() : "", s = e.get(t);
		s || e.set(t, s = /* @__PURE__ */ new Map());
		let c = s.get(n);
		if (c && c.text === r && c.query === o) return c.state;
		let l = o.trim() ? ce(r, o, a()) : [], u = l.length ? {
			segments: j(r, l),
			matched: !0
		} : c && !c.state.matched && c.text === r ? c.state : Gt(r);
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
var qt = (e) => !!e && p(e) && Ee(e) === "virtual", Jt = 500;
function Yt({ store: e, query: t, count: n, loading: r, shown: i, silent: a, announcement: o }) {
	let s, c = t(), l = r(), u = !1, d = () => {
		if (s = void 0, !i() || a() || !t().trim()) return;
		let e = {
			type: "results",
			count: n(),
			query: t(),
			loading: r()
		}, c = (o() ?? Ut)(e);
		c && Le(c), u = e.loading;
	};
	e.subscribe(() => {
		let e = t(), n = r(), i = e !== c, a = l && !n && u;
		c = e, l = n, (i || a) && (clearTimeout(s), s = setTimeout(d, Jt));
	});
}
function Xt({ count: e, status: t, onLoadMore: n }) {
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
var Zt = "\0select-all", Qt = (e) => e.startsWith(Zt);
function $t(e, t) {
	return t.startsWith("\0") ? `${e}-${t.slice(1).replace(/[^\w-]/g, "-")}` : `${e}-option-${R(t)}`;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/press-keeps-focus.js
var en = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])";
function tn(e, { el: t }) {
	let n = e.target.closest(en);
	(!n || n.contains(t ?? null)) && e.preventDefault();
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-popup.js
function nn(e, t, n, i, a) {
	let { aligned: o } = a, s = !0;
	d(() => s && n.set({ settled: !0 }));
	let c = i.loadMore.bind(e), l = i.presentation.bind(e, {
		snapPoints: a.snapPoints,
		anchor: () => u(e, i.contentProps(t).anchor, () => o?.() || a.anchor()),
		position: () => {
			let e = i.contentProps(t), n = o?.() ? {
				...e,
				side: "bottom",
				align: "start",
				sideOffset: 0
			} : e;
			return r(n, { align: "start" }, i.arrowElement());
		},
		rendered: (e) => f(a.part, e),
		initialFocus: i.initialFocus
	});
	return () => {
		s = !1, c(), l(), n.set({ settled: !1 });
	};
}
// node_modules/@ui-sdk/core/dist/components/select/select-keyboard.js
var rn = 200, an = 4;
function on({ store: e, listbox: t, selection: n, show: r, hide: i, choose: a, setValue: o, prepare: s, searchElement: c, popupKeyDown: l }) {
	let u = !1;
	function d(r) {
		let i = e.get();
		if (i.multiple || i.readOnly || B(i)) return !1;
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
		let u = cn(n.key);
		u ? (n.preventDefault(), r({
			event: n,
			by: "keyboard",
			focus: u
		})) : i?.tagName !== "BUTTON" && (n.key === "Enter" || n.key === " ") ? (n.preventDefault(), r({
			event: n,
			by: "keyboard"
		})) : ge(n) && n.key !== " " && (s(), d(n) && n.preventDefault());
	}
	function p(e) {
		if (e.target === c()) return h(e);
		m(e);
	}
	function m(t, n) {
		let { highlighted: r } = e.get();
		if (t.altKey && t.key === "ArrowDown") return;
		if (t.altKey && t.key === "ArrowUp") return _(t);
		let a = sn(t, { field: !1 });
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
		ge(t) && y(t, r);
	}
	function h(n) {
		if (ze(n)) return;
		let { highlighted: r } = e.get();
		if (n.altKey && n.key === "ArrowUp") return _(n);
		let i = sn(n, { field: !0 });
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
		}, l = Re(window, "pointerup", (e) => {
			l();
			let r = e.composedPath()[0];
			if (F(n, r) || (u = !1), !s) return;
			let i = performance.now() - c.time >= rn, o = Math.hypot(e.clientX - c.x, e.clientY - c.y) > an;
			if (!i && !o || F(n, r)) return;
			let d = P(r, "[role=\"option\"]"), f = d && t.entries().find((e) => t.element(e.key) === d);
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
function sn(e, { field: t }) {
	return e.key === "PageUp" || !t && e.key === "Home" ? "first" : e.key === "PageDown" || !t && e.key === "End" ? "last" : rt(e, { apple: M() });
}
function cn(e) {
	if (e === "ArrowDown" || e === "ArrowUp") return "selected";
	if (e === "Home") return "first";
	if (e === "End") return "last";
}
// node_modules/@ui-sdk/core/dist/components/select/select-api.js
var X = (e) => (e.searchable || e.virtualFocus) && !e.focusInList;
function ln(e) {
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
		listing: xt
	};
}
function un(e) {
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
function dn(e) {
	let { id: t, store: r, options: i, element: a } = e;
	le(e, ["highlighted", "prepared"], (e) => e ? void 0 : {
		highlighted: null,
		prepared: !0
	});
	let o = we(e), c = "selected", l, u = "imperative", f = !1, p = (e) => Ge(e, i().itemToValue), m = () => a("trigger"), h = (e) => m()?.focus(e), g = () => E.element() ?? a("content"), _ = () => a("input"), v = () => X(r.get()), y = () => {
		let { searchable: e, mounted: t, query: n } = r.get();
		return e && t ? n : "";
	}, b = Xt({
		count: () => x.count(),
		status: () => r.get().status,
		onLoadMore: () => i().onLoadMore
	}), x = tt({
		store: r,
		focus: () => v() ? "virtual" : "real",
		items: () => r.get().items,
		emptyItems: () => i().emptyItems,
		showEmpty: () => r.get().searchable && r.get().mounted && !r.get().query.trim(),
		toKey: p,
		filter: () => r.get().searchable ? i().filter ?? "contains" : void 0,
		rank: () => typeof i().filter == "function",
		query: y,
		loop: () => i().loop ?? !0,
		skipDisabled: !0,
		active: () => r.get().open,
		onHighlight: (e, t, n) => i().onHighlight?.(e === null || Qt(e) ? null : x.valueOf(e) ?? null, {
			index: t,
			event: n
		}),
		onLastReached: b.reached,
		container: () => a("list") ?? g(),
		scrollRoot: g,
		onRegister() {
			f || (f = !0, d(() => {
				f = !1, r.set({ mounts: r.get().mounts + 1 });
			}));
		}
	}), S = st({
		store: r,
		options: i,
		listbox: x,
		toKey: p,
		onDestroy: e.onDestroy
	});
	St(r, x, {
		entry: (e, t) => S.isSelected(e, t) ? "s" : "",
		inputs: () => [r.get().value]
	});
	let C = {}, w = s(e, {
		preset: n,
		rules: () => ({
			dismiss(e, { event: t, focus: n }) {
				if (e === "focus-out") return m()?.focus({ preventScroll: !0 }), k({
					reason: e,
					event: t,
					focus: !1
				});
				k({
					reason: e,
					event: t,
					focus: n
				});
			},
			onOpenChange(e) {
				e || (l = void 0, x.resetTyping(), r.set({ highlighted: null }));
			},
			onOpenChangeComplete(e, t) {
				t && (r.set({ focusInList: !1 }), r.get().query && M("", t.reason));
			},
			onShow() {
				r.get().presentation === "sheet" && queueMicrotask(A);
				let e = a("content");
				if (e) return Te(e, Oe(u), () => r.get().virtualFocus ? [m()] : []);
			},
			open(e, t) {
				let { event: n, by: i } = e;
				if (B(r.get())) return;
				c = e.focus ?? "selected";
				let a = qt(n);
				r.set({ focusInList: a }), u = a ? "keyboard" : i ?? L(n), t(u);
			}
		})
	}), { control: T, popup: E } = w.internal, D = w.internal.presentation, { show: O, hide: k } = T;
	function A() {
		let e = x.entries().find((e) => S.isSelected(e.key, e.value)), t = e && x.element(e.key);
		t && Je(t, g());
	}
	function j() {
		let e = x.entries().filter((e) => !e.pinned && !x.disabled(e)), t = e.find((e) => S.isSelected(e.key, e.value)), n = c === "last" ? e.at(-1) : c === "first" ? e[0] : t ?? e[0];
		return c = "selected", n && x.highlight(n.key, { focus: !1 }), v() ? _() ?? (r.get().virtualFocus ? m() : void 0) ?? g() : n ? x.element(n.key) ?? g() : g();
	}
	function M(e, t, n) {
		if (!o("query", e, {
			reason: t,
			event: n
		})) return !1;
		if (!r.get().open) return !0;
		let i = x.firstEnabled() ?? null;
		return r.get().highlighted !== i && x.highlight(i, {
			focus: !1,
			event: n
		}), !0;
	}
	let ee = () => {
		let e = a("root");
		return ke(e) ? e : a("form-input");
	};
	function N(e, { reason: t = "imperative", event: n } = {}) {
		let i = r.get();
		if (t !== "reset" && (B(i) || i.readOnly)) return !1;
		S.stopRestoring();
		let a = o("value", e, {
			reason: t,
			event: n
		});
		return a && t !== "reset" && t !== "restore" && Me(ee()), a;
	}
	function P(e, t) {
		let n = r.get();
		if (Qt(e)) {
			!B(n) && !n.readOnly && C.choose?.(e, t);
			return;
		}
		let i = x.find(e);
		!i || x.disabled(i) || B(n) || n.readOnly || (x.remember(e, i.label, i.value), n.multiple ? N(S.toggled(e, i.value), {
			reason: "item-press",
			event: t
		}) : (N(i.value, {
			reason: "item-press",
			event: t
		}), k({
			reason: "item-press",
			event: t
		})));
	}
	function F() {
		r.get().prepared || r.set({ prepared: !0 });
	}
	let I = on({
		store: r,
		listbox: x,
		selection: S,
		show: O,
		hide: k,
		choose: P,
		setValue: N,
		prepare: F,
		searchElement: _,
		popupKeyDown: (e) => E.keydown(e)
	});
	Yt({
		store: r,
		query: y,
		count: () => x.count(),
		loading: () => r.get().status === "loading",
		shown: () => r.get().open && r.get().searchable,
		silent: () => pe(e, "status").length > 0,
		announcement: () => i().announcement
	});
	function te(e) {
		let t = m();
		if (!t || E.opener() === "touch") return null;
		let n = x.entries().find((e) => S.isSelected(e.key, e.value)), r = n && x.element(n.key);
		if (!r) return null;
		let i = t.getBoundingClientRect(), a = e.getBoundingClientRect(), o = r.getBoundingClientRect();
		l ??= o.top - a.top + o.height / 2;
		let s = i.top + i.height / 2 - l, c = e.ownerDocument.documentElement;
		return s < 8 || s + a.height > c.clientHeight - 8 ? null : { getBoundingClientRect: () => ({
			x: i.x,
			y: s,
			width: i.width,
			height: 0
		}) };
	}
	let ne = r.get().value;
	return r.subscribe(() => {
		let { value: e, items: t, prepared: n } = r.get();
		e !== ne && (ne = e, n || t || i().itemToLabel || S.needsItems(!1) && r.set({ prepared: !0 }));
	}), {
		id: t,
		...w,
		getValue: () => r.get().value,
		setValue: (e, { reason: t, event: n } = {}) => N(e, {
			reason: t,
			event: n
		}),
		clear: ({ reason: e, event: t } = {}) => N(S.empty(), {
			reason: e,
			event: t
		}),
		getQuery: () => r.get().query,
		setQuery: (e, { reason: t = "imperative", event: n } = {}) => M(e, t, n),
		focus: () => h(),
		internal: {
			focusTrigger: h,
			options: i,
			listbox: x,
			selection: S,
			hooks: C,
			store: r,
			get icons() {
				return C.icons;
			},
			changeValue: N,
			popup: E,
			presentation: D,
			show: O,
			hide: k,
			choose: P,
			hasValueIcon: () => e.props("value-icon") !== void 0,
			prepare: F,
			initialFocus: j,
			loadMore: b,
			searchElement: _,
			filterQuery: y,
			matchQuery: y,
			matchMode: () => Wt(i().filter ?? "contains"),
			typed: (e) => M(e.target.value, "input-change", e),
			hover(e, t) {
				let { open: n, highlighted: i } = r.get();
				if (t.pointerType === "touch" || !n || x.isItemDisabled(e)) return;
				let a = x.element(e), o = v() || a?.ownerDocument.activeElement === a;
				i === e && o || x.highlight(e, { event: t });
			},
			isEmpty: (e) => (!!e.items || e.settled) && x.count() === 0,
			itemCount: () => x.count(),
			activeDescendant(e) {
				let { highlighted: n } = e;
				if (e.open && !e.focusInList && n !== null && x.element(n)?.isConnected) return $t(t, n);
			},
			alignedAnchor: te,
			triggerElement: m,
			controlElement: m,
			formElement: ee,
			onContentKeyDown: I.onContentKeyDown,
			onTriggerKeyDown: I.onTriggerKeyDown,
			pointerPress: I.pointerPress,
			consumePressClick: I.consumePressClick,
			keyOf: p,
			isSelected: S.isSelected,
			labels: S.labels,
			queueLabels: S.queueLabels,
			learnLabels: S.learn,
			serialized: S.keys,
			arrowElement: () => a("arrow"),
			itemProps: (t) => e.props("item", t),
			contentProps: (e) => w.internal.contentProps(e),
			adoptValue: (e) => r.set({ value: e }),
			reset() {
				je(i().value, i().defaultValue) || N(r.get().initial, { reason: "reset" });
			},
			setFormDisabled(e) {
				r.set({ formDisabled: e });
			},
			autofill(e) {
				let t = e.toLowerCase(), n = x.entries().find((e) => e.key.toLowerCase() === t || e.label.toLowerCase() === t);
				n && !r.get().multiple && N(n.value, { reason: "item-press" });
			},
			restore(e) {
				S.restore(e, (e) => o("value", e, { reason: "restore" }));
			}
		}
	};
}
var fn = dn, pn = (e) => q(e.value).length > 0;
function mn(e, t) {
	return {
		open: e.open,
		disabled: B(e) || !!t.disabled,
		readOnly: e.readOnly,
		required: e.required,
		placeholder: !pn(e)
	};
}
function hn(e, t, n, r) {
	return {
		highlighted: e.highlighted === t,
		selected: r.internal.selection.isSelected(t, n.value),
		disabled: !!n.disabled
	};
}
function gn(e, { api: t }) {
	return {
		open: e.open,
		presentation: e.presentation,
		multiple: e.multiple,
		items: t.internal.listbox.visibleData()?.list ?? wt,
		status: e.status
	};
}
function _n(e, t, n) {
	if (e.labeled) return { "aria-labelledby": `${t}-label` };
	let r = e.open && e.labeled === !1 ? n.internal.triggerElement() : void 0, i = r && bt(r) || void 0;
	return {
		"aria-labelledby": i ? void 0 : `${t}-trigger`,
		"aria-label": i
	};
}
var vn = {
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
}, yn = (e) => e.searchable && !e.focusInList, bn = (e) => ({
	root: e(It({ focusOnSelfClick: !0 })),
	label: e({
		attrs: (e, { id: t }) => ({
			id: `${t}-label`,
			...Et(e)
		}),
		press: ({ api: e }) => e.focus(),
		bind: (e, { store: t }) => _e(t, "labeled")
	}),
	trigger: e({
		role: "combobox",
		focus: "native",
		keys: (e) => e.virtualFocus ? [
			...Y,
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
		state: (e, { props: t }) => mn(e, t),
		attrs: (e, { id: t, props: n }) => {
			let { disabled: r, placeholder: i } = mn(e, n);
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
				"data-placeholder": i ? "" : void 0,
				...z(e.open),
				...Et(e),
				"data-disabled": r ? "" : void 0
			};
		},
		direct: Be(["aria-labelledby"]),
		live: V((e, { api: t }) => ({ "aria-activedescendant": e.virtualFocus && !e.searchable ? t.internal.activeDescendant(e) : void 0 })),
		on: {
			keydown: (e, { api: t, el: n }) => t.internal.onTriggerKeyDown(e, n),
			pointerdown(e, { api: t, el: n, props: r, store: i }) {
				e.button !== 0 || e.pointerType === "touch" || r.disabled || B(i.get()) || t.internal.pointerPress(n, e);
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
			Ce(r, "labeled"), se(e, (e) => r.set({ pageLocale: e })), !r.get().items && !t.internal.options().itemToLabel && queueMicrotask(() => t.internal.selection.needsItems(t.internal.hasValueIcon()) && t.internal.prepare());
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
				label: at(r, n, I(e)),
				labels: r,
				placeholder: r.length === 0
			};
		},
		attrs: (e, { id: t }) => ({
			id: `${t}-value`,
			"data-placeholder": pn(e) ? void 0 : ""
		}),
		bind(e, { api: t, store: n, props: r }) {
			if (!r.text) return;
			let i = () => {
				let i = t.internal.selection.labels(), a = i.length ? at(i, r, I(n.get())) : r.placeholder ?? n.get().placeholder ?? "";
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
		connect: he,
		state: gn,
		present: (e, { props: t }) => e.mounted || !!t.keepMounted || e.prepared,
		role: (e) => e.listed ? void 0 : "listbox",
		roles: ["listbox"],
		keys: (e) => yn(e) ? [
			...Y,
			"Enter",
			"Tab"
		] : [
			...Y,
			"Home",
			"End",
			"Enter",
			" ",
			"Tab",
			"typeahead"
		],
		attrs: (e, { id: t, api: n }) => ({
			...ae(e, t),
			"aria-multiselectable": !e.listed && e.multiple ? "true" : void 0,
			...e.listed ? void 0 : _n(e, t, n),
			"aria-busy": !e.listed && e.status === "loading" ? "true" : void 0,
			"data-presentation": e.presentation
		}),
		on: { keydown(e, { api: t, el: n }) {
			re(n, e) && t.internal.onContentKeyDown(e);
		} },
		bind(e, t) {
			let { internal: n } = t.api;
			return nn(e, t.key, t.store, n, {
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
		state: gn,
		attrs: (e, { id: t, api: n }) => ({
			id: `${t}-list`,
			"aria-multiselectable": e.multiple ? "true" : void 0,
			..._n(e, t, n),
			"aria-busy": e.status === "loading" ? "true" : void 0
		}),
		bind: (e, { store: t }) => _e(t, "listed")
	}),
	input: e({
		role: "combobox",
		focus: "native",
		keys: { none: "The content around it handles them as they bubble from the field." },
		state: (e) => ({
			open: e.open,
			disabled: B(e)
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
			disabled: B(e) ? "" : void 0
		}),
		live: V((e, { api: t }) => ({ "aria-activedescendant": t.internal.activeDescendant(e) })),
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
		focus: (e) => X(e) ? "active-descendant" : "roving",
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
		selects: ve({
			highlighted: ({ key: e }) => [e],
			listing: ({ key: e }) => [e],
			...vn
		}),
		state: (e, { key: t, props: n, api: r }) => hn(e, t, n, r),
		attrs: (e, { id: t, key: n, props: r, api: i }) => {
			let { selected: a, disabled: o } = hn(e, n, r, i);
			return {
				id: `${t}-option-${R(n)}`,
				tabindex: "-1",
				"aria-selected": String(a),
				"aria-disabled": o ? "true" : void 0,
				...Ot(r.index, i.internal.listbox),
				hidden: i.internal.listbox.matches(n, r) ? void 0 : "",
				"data-selected": a ? "" : void 0,
				"data-disabled": o ? "" : void 0
			};
		},
		direct: Be(["hidden"]),
		live: V((e, { key: t }) => ({ "data-highlighted": e.highlighted === t ? "" : void 0 })),
		on: {
			pointermove: (e, { api: t, key: n }) => t.internal.hover(n, e),
			pointerdown: (e, t) => X(t.store.get()) && tn(e, t),
			mousedown: (e, t) => X(t.store.get()) && tn(e, t)
		},
		press: ({ api: e, key: t }, n) => e.internal.choose(t, n),
		bind(e, t) {
			return At(e, t);
		}
	}),
	"item-text": e(Kt()),
	"item-indicator": e(Bt()),
	group: e(jt()),
	"group-label": e(Vt()),
	separator: e(Nt()),
	empty: e(Pt()),
	status: e(Ft()),
	clear: e({
		props: { keepMounted: "boolean" },
		present: (e, { props: t }) => !!t.keepMounted || pn(e) && !Tt(e),
		state: (e) => ({ disabled: Tt(e) }),
		attrs: (e) => ({
			type: "button",
			disabled: B(e) ? "" : void 0,
			"data-disabled": Tt(e) ? "" : void 0
		}),
		press({ api: e }) {
			e.internal.focusTrigger({ preventScroll: !0 }), e.clear({ reason: "clear-press" });
		}
	}),
	arrow: e(Ht()),
	"form-input": e(Rt("form-input")),
	"value-input": e(zt())
}), Z = /* @__PURE__ */ b({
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
		filter: nt(["contains", "startsWith"], "contains"),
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
		modal: o,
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
	state: ln,
	live: ["highlighted", "labels"],
	controlled: [
		"open",
		"value",
		"query"
	],
	sync: un,
	api: fn,
	slots: (e) => bn(e),
	agent: {
		actions: [
			"setOpen",
			"setValue",
			"clear",
			"setQuery"
		],
		closed: !0
	}
}), xn = /* @__PURE__ */ e(Ue(), 1), Q = We();
function Sn({ handle: e }) {
	return v(e, "form-input", {}, { render: ({ value: t, ...n }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("textarea", {
		...n,
		defaultValue: t
	}), e.state.multiple && x(e, () => e.api.internal.serialized()).map((t) => {
		let { value: n, ...r } = E(e, "value-input", {
			id: t,
			value: t
		});
		return /* @__PURE__ */ (0, Q.jsx)("input", {
			...r,
			defaultValue: n
		}, t);
	})] }) }, "textarea");
}
// node_modules/@ui-sdk/react/dist/list-items.js
function Cn({ items: e, parts: t, keyOf: n }) {
	let { Item: r, Group: i, GroupLabel: a, Separator: o } = t;
	return e.map((e, s) => {
		if (typeof e == "string") return /* @__PURE__ */ (0, Q.jsx)(r, {
			value: e,
			children: e
		}, e);
		if ("type" in e && e.type === "separator") return /* @__PURE__ */ (0, Q.jsx)(o, {}, `separator-${s}`);
		if ("type" in e && e.type === "group") return /* @__PURE__ */ (0, Q.jsxs)(i, { children: [e.label && /* @__PURE__ */ (0, Q.jsx)(a, { children: e.label }), /* @__PURE__ */ (0, Q.jsx)(Cn, {
			items: e.items,
			parts: t,
			keyOf: n
		})] }, `group-${e.label ?? s}`);
		let { value: c, label: l, disabled: u, keywords: d } = e;
		return /* @__PURE__ */ (0, Q.jsx)(r, {
			value: c,
			label: l,
			disabled: u,
			...d && { keywords: d },
			children: l
		}, n(c));
	});
}
// node_modules/@ui-sdk/react/dist/select.js
var $ = T(Z, {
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
}), wn = xn.createContext(void 0);
function Tn() {
	return C(Z);
}
function En({ children: e, container: n, ...r }) {
	let i = Ve(), o = y(Z, {
		...r,
		name: r.name ?? i?.name,
		disabled: r.disabled || i?.disabled
	});
	de(r.controller, o), c(o.api.internal, e, Rn);
	let s = a(e, Nn), [u, d] = t(!!r.items && !s), f = u || s;
	return /* @__PURE__ */ (0, Q.jsx)(D, {
		handle: o,
		children: /* @__PURE__ */ (0, Q.jsxs)(wn.Provider, {
			value: n,
			children: [
				/* @__PURE__ */ (0, Q.jsx)(l, {
					value: d,
					children: e
				}),
				/* @__PURE__ */ (0, Q.jsx)(l, {
					value: null,
					children: r.items && !f && /* @__PURE__ */ (0, Q.jsx)(Nn, {})
				}),
				/* @__PURE__ */ (0, Q.jsx)(Sn, { handle: o })
			]
		})
	});
}
var Dn = $.Label;
function On({ disabled: e, controller: t, render: n, ...r }) {
	let i = Ve(r);
	return /* @__PURE__ */ (0, Q.jsx)(me, {
		primitive: Z,
		controller: t,
		fallback: () => w("button", {
			type: "button",
			disabled: e,
			...r
		}, He(i, "button", n), {
			open: !1,
			disabled: !!e,
			readOnly: !1,
			required: !1,
			placeholder: !0
		}),
		children: /* @__PURE__ */ (0, Q.jsx)(kn, {
			field: i,
			disabled: e,
			render: n,
			...r
		})
	});
}
function kn({ field: e, disabled: t, render: n, children: r = /* @__PURE__ */ (0, Q.jsx)(jn, {}), ...i }) {
	let a = {
		...i,
		children: r,
		render: He(e, "button", n)
	};
	return v(Z, "trigger", {
		disabled: t,
		named: !!e || i["aria-labelledby"] != null
	}, a, "button");
}
var An = {
	value: null,
	label: "",
	labels: [],
	placeholder: !0
};
function jn({ placeholder: e, maxLabels: t, getMoreLabel: n, render: r, children: i, ...a }) {
	return O(Z) ? /* @__PURE__ */ (0, Q.jsx)(Mn, {
		part: {
			placeholder: e,
			maxLabels: t,
			getMoreLabel: n
		},
		render: r,
		props: a,
		children: i
	}) : w("span", {
		...a,
		children: i ?? e ?? null
	}, r, An);
}
function Mn({ part: e, render: t, props: n, children: r }) {
	let i = Tn(), { placeholder: a } = e, o = (e) => typeof r == "function" ? r(e) : r ?? (e.placeholder ? a ?? i.state.placeholder ?? null : e.label);
	return v(i, "value", e, {
		...n,
		children: o,
		render: t
	}, "span");
}
function Nn({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: a, arrowPadding: o, anchor: s, alignItemWithTrigger: c, keepMounted: l, container: u, render: d, children: f, ...p }) {
	i();
	let m = Tn(), h = ie(oe(u, wn)), g = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: a,
		arrowPadding: o,
		anchor: s,
		alignItemWithTrigger: c,
		keepMounted: l
	}, _ = (e) => typeof f == "function" ? f(e) : f ?? (e.items && m.state.items && /* @__PURE__ */ (0, Q.jsx)(Hn, { items: e.items })), y = v(m, "content", g, {
		...p,
		children: _,
		render: fe(m, d)
	});
	return y && ue(y, h);
}
function Pn({ children: e = Fn, ...t }) {
	return v(Z, "list", {}, {
		...t,
		children: e
	});
}
var Fn = (e) => /* @__PURE__ */ (0, Q.jsx)(Hn, { items: e.items });
$.Input, $.Status;
var In = $.Item, Ln = $.ItemIndicator, Rn = /* @__PURE__ */ new Set([Ln]), zn = $.Group, Bn = $.GroupLabel, Vn = $.Separator;
$.Clear, $.Arrow;
function Hn({ items: e }) {
	let t = Tn();
	return /* @__PURE__ */ (0, Q.jsx)(Cn, {
		items: e,
		parts: Un,
		keyOf: t.api.internal.keyOf
	});
}
var Un = {
	Item: In,
	Group: zn,
	GroupLabel: Bn,
	Separator: Vn
};
// src/components/liquid-glass/glass-select.tsx
function Wn({ label: e, options: t, value: n, defaultValue: r, onValueChange: i, placeholder: a, disabled: o, name: s, tempo: c, className: l = "" }) {
	let u = xe({
		matchWidth: !0,
		tempo: c
	}), d = n === void 0 ? {} : { value: n }, f = r === void 0 ? {} : { defaultValue: r };
	return /* @__PURE__ */ (0, Q.jsxs)(En, {
		...d,
		...f,
		onValueChange: (e) => i?.(e ?? null),
		placeholder: a,
		disabled: o,
		name: s,
		children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
			className: `flex w-64 flex-col gap-2 ${l}`,
			children: [/* @__PURE__ */ (0, Q.jsx)(Dn, {
				className: "text-sm font-medium text-neutral-900 dark:text-white",
				children: e
			}), /* @__PURE__ */ (0, Q.jsxs)(On, {
				"data-glass-host": "",
				className: "flex h-12 w-full cursor-pointer items-center justify-between rounded-full border border-black/10 bg-white/60 pr-4 pl-5 text-[15px] font-medium text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(Se, { popup: u }),
					/* @__PURE__ */ (0, Q.jsx)(jn, {}),
					/* @__PURE__ */ (0, Q.jsx)("svg", {
						"aria-hidden": !0,
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						className: "size-4 shrink-0 opacity-60",
						children: /* @__PURE__ */ (0, Q.jsx)("path", { d: "m6 9 6 6 6-6" })
					})
				]
			})]
		}), /* @__PURE__ */ (0, Q.jsxs)(Nn, {
			"data-glass-popup": "",
			"data-glass-skip": "",
			sideOffset: 12,
			className: "rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
			children: [/* @__PURE__ */ (0, Q.jsx)(be, { popup: u }), /* @__PURE__ */ (0, Q.jsx)(Pn, {
				className: "max-h-72 overflow-y-auto rounded-[18px] outline-none",
				children: t.map((e, t) => /* @__PURE__ */ (0, Q.jsx)(In, {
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
export { Wn as GlassSelect, Wn as default };
