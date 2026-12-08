import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { a as t, c as n, n as r, s as i, u as a } from "./modal-attribute-CiXGDqk0.js";
import { A as o, C as s, M as c, O as l, U as u, W as d, d as f, f as p, g as m, i as h, j as g, l as _, m as v, n as y, q as b, s as x, t as S, u as C } from "./use-primitive-DBU3jVmm.js";
import { i as w, n as T } from "./collection-Hh-JWlD_.js";
import { a as E, c as ee, n as D, o as O, r as te, s as k, t as A } from "./typeahead-DcF_X0nP.js";
import { D as j, M, O as N, a as P, b as F, c as I, d as ne, f as re, i as L, n as ie, o as ae, r as oe, t as se, y as ce } from "./popup-C55VfJ0F.js";
import { c as le, d as ue, l as de, r as fe, t as pe, u as me } from "./glass-popup-CDHp2GML.js";
import { a as R, o as z, t as he } from "./presence-C8Ujmvqy.js";
import { a as ge, c as B, f as _e, h as ve, i as ye, l as be, n as xe, o as Se, s as Ce } from "./form-C-9FIhsY.js";
import { t as we } from "./announce-Zqa_XIYq.js";
import { i as Te, l as Ee, n as De, s as Oe } from "./input-source-pET3ECMr.js";
import { n as ke, t as Ae } from "./events-BMltcvYJ.js";
import { t as je } from "./elements-Zv1pfuf1.js";
import { n as Me, t as Ne } from "./locale-CpZMNvjP.js";
import { n as Pe } from "./selects-MKo4R9c4.js";
import { n as Fe, r as V } from "./live-ZiqFTyS5.js";
import { n as Ie, t as Le } from "./jsx-runtime-CeLZwjoV.js";
import { a as Re, i as ze, n as Be, r as Ve, t as He } from "./children-D-xVt2rq.js";
import { n as Ue, t as We } from "./field-context-CkDo3Iox.js";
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
			let t = e.getBoundingClientRect().top - n.getBoundingClientRect().top - n.clientTop + n.scrollTop, i = parseFloat(r.scrollPaddingTop) || 0, a = parseFloat(r.scrollPaddingBottom) || 0, o = w(n.scrollTop, n.clientHeight, t, e.offsetHeight, i, a), s = Math.min(o, n.scrollHeight - n.clientHeight);
			s !== n.scrollTop && (n.scrollTop = s);
			return;
		}
		if (n === t) return;
	}
}
function Ye(e, t) {
	let { store: n } = e, r = typeof e.focus == "function" ? e.focus : () => e.focus, i = d(), a = /* @__PURE__ */ new Map(), o = A(), s = /* @__PURE__ */ new Set(), c, l, u, f, p = 0, m = 0, h = (t, n) => {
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
	function _() {
		let t = e.emptyItems?.();
		return t && (l = h(t, l));
	}
	function v() {
		if (e.items() && (e.showEmpty?.() ?? !e.query().trim())) return _();
	}
	function y(e) {
		return g()?.byKey.get(e) ?? _()?.byKey.get(e);
	}
	function x() {
		let n = v() ?? g();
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
		let n = t.meta(), r = n.label ?? te(t.el);
		if (n.pinned) return r;
		let i = a.get(e);
		return i?.label !== r && (a.set(e, {
			...i,
			label: r,
			value: n.value
		}), p++), r;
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
	let w = /* @__PURE__ */ new Map(), E = (e, t) => !!g() || D(e, t);
	function ee(e, t) {
		return w.set(e, t), E(e, t);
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
			a?.el.isConnected && (t?.isConnected && b(a.el, t) ? n : r).push(C(e, a));
		}
		return n.length || r.length ? [
			...n,
			...e,
			...r
		] : e;
	}
	function k() {
		let t = i.list(), n = e.query(), r = e.filter();
		if (f?.order === t && f.query === n && f.filter === r && f.version === p) return f.list;
		let a = t.map((e) => C(e.key, e)).filter((e, n) => t[n].meta().pinned || D(e.key, e));
		return f = {
			order: t,
			query: n,
			filter: r,
			version: p,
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
		let t = y(e);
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
		if (s !== -1 || typeof t != "number") return a[T(s, t, a.length, r)].key;
		let c = i.findIndex((e) => e.key === o);
		if (c !== -1) {
			let e = i.slice(0, c).filter((e) => !e.disabled).length;
			return a[T(t > 0 ? e - 1 : e, t, a.length, r)].key;
		}
		return a[t > 0 ? 0 : a.length - 1].key;
	}
	function ne(e, t) {
		let n = I(e);
		n !== void 0 && F(n, { event: t });
	}
	function re(e, t) {
		let n = j().filter((e) => !e.pinned), r = o(e, n.map((e) => M(e) ? "" : e.label), n.findIndex((e) => e.key === t));
		return r === -1 ? void 0 : n[r];
	}
	function L(e) {
		let t = e.ownerDocument;
		return !t.activeElement || t.activeElement === t.body;
	}
	let ie = typeof MutationObserver > "u" ? void 0 : new MutationObserver(ae);
	function ae() {
		let e = n.get().highlighted, t = e === null ? void 0 : i.get(e)?.el;
		t?.isConnected && L(t) && P(t, !0);
	}
	function oe(t, i) {
		let a = () => n.get().highlighted === t && e.active();
		r() === "real" && a() && i.ownerDocument.activeElement !== i && queueMicrotask(() => {
			a() && i.isConnected && P(i, !0);
		});
	}
	function se(t, n, r) {
		m++;
		let o = {
			key: t,
			el: n,
			meta: r
		}, c = i.add(o), l = r();
		if (l.pinned) s.add(t);
		else {
			let e = a.get(t);
			l.label !== void 0 && e?.label !== l.label && p++, a.set(t, {
				...e,
				label: l.label ?? e?.label ?? "",
				value: l.value,
				keywords: l.keywords,
				group: l.group
			});
		}
		return queueMicrotask(() => {
			i.get(t) === o && o.el.isConnected && (S(t, o), o.el.parentNode && ie?.observe(o.el.parentNode, { childList: !0 }));
		}), e.onRegister?.(t), oe(t, n), () => {
			i.get(t) === o && (c(), m++, s.delete(t), i.size() || ie?.disconnect(), e.onRegister?.(t), queueMicrotask(() => ce(t, n)));
		};
	}
	function ce(t, a) {
		i.get(t) || y(t) || n.get().highlighted !== t || (n.set({ highlighted: null }), e.onHighlight?.(null, -1), r() === "real" && e.active() && L(a) && e.container?.()?.focus({ preventScroll: !0 }));
	}
	return {
		entries: j,
		visibleData: x,
		dataItems: () => g()?.flat,
		find: N,
		disabled: M,
		isItemDisabled: (e) => !!N(e)?.disabled,
		highlight: F,
		move: ne,
		stepKey: I,
		firstEnabled: () => j().find((e) => !e.pinned && !M(e))?.key,
		search: re,
		register: se,
		typing: () => o.active(),
		resetTyping: () => o.reset(),
		labelOf(e) {
			let t = y(e);
			if (t) return t.label;
			let n = i.get(e);
			return n ? S(e, n) : a.get(e)?.label;
		},
		valueOf(e) {
			let t = y(e);
			return t ? t.value : i.get(e)?.meta().value ?? a.get(e)?.value;
		},
		matches: ee,
		listing(t) {
			let n = {}, r, o = !g() && e.query().trim() ? new Set(k().map((e) => e.key)) : void 0, s = (e, a, s) => {
				if (typeof n[e] == "string") return;
				let c = i.get(e), l = s ? a : c?.meta() ?? a, u = !o || o.has(e) || !c?.el.isConnected && D(e, l) ? "" : "-";
				l.index !== void 0 && (u += r ??= j().length), t && (u += t(e, l.value)), n[e] = u;
			};
			for (let [e, t] of w) s(e, t, !0);
			for (let [e, t] of a) s(e, t, !1);
			for (let e of g()?.flat ?? []) s(e.key, e, !1);
			for (let e of _()?.flat ?? []) s(e.key, e, !1);
			return n;
		},
		listingInputs: () => [
			e.items() ? s.size : m,
			e.items() ? 0 : p,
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
		labelsVersion: () => p,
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
			}), p++);
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox.js
function Xe(e, t, n) {
	let r = E(t.trim());
	if (!r) return !0;
	let i = E(e);
	return n === "startsWith" ? i.startsWith(r, O(i)) : i.includes(r);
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
var ot = (e, t) => Array.isArray(t) ? l(e.values, t) : e.value === t;
function st(e) {
	let { store: t, options: n, listbox: r, toKey: i, onDestroy: a } = e, o, s = !1, c = !1, u = [], d, f, p = !1;
	a(h), g({ store: t }, ["value", "initial"], (e, t, n) => {
		if (e.multiple === void 0 || e.multiple === t.multiple) return;
		let r = (t) => e.multiple ? q(t) : Array.isArray(t) ? t[0] ?? null : t;
		return {
			initial: r(t.initial),
			...n.value === void 0 && { value: r(t.value) }
		};
	});
	function m(e) {
		let t = n(), { itemToValue: r } = t, a = d?.value === e ? d : void 0, s = o?.restoring === a ? o : void 0;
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
	function h() {
		f?.(), f = d = void 0;
	}
	function _() {
		let e = d;
		if (!e) return;
		if (t.get().value !== e.value) return h();
		let n = [...q(e.value)], i = new Map(e.keys);
		for (let [t, a] of e.keys) {
			let e = r.valueOf(a);
			e !== void 0 && (n[t] = e, i.delete(t));
		}
		if (i.size === e.keys.size) return;
		let a = Array.isArray(e.value) ? n : n[0];
		i.size ? d = {
			value: a,
			keys: i
		} : h(), p = !0;
		try {
			t.set({ value: a });
		} finally {
			p = !1;
		}
	}
	let v = () => m(t.get().value).values, y = () => m(t.get().value).keys;
	function b(e, r) {
		let i = n().isItemEqualToValue;
		return i && r !== void 0 ? v().some((e) => i(r, e)) : m(t.get().value).set.has(e);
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
		values: v,
		keys: y,
		keysOf: (e) => m(e).keys,
		isSelected: b,
		labelOf: x,
		labels() {
			let e = v().map(x);
			return (e.length !== u.length || e.some((e, t) => e !== u[t])) && (u = e), u;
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
			return b(e, t) ? v().filter((t) => i(t) !== e) : [...v(), t];
		},
		without: (e) => v().filter((t) => i(t) !== e),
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
			let u = {
				value: c,
				keys: o
			};
			if (d = u, n(c), d !== u) return;
			let p = t.get().value;
			if (!l(p, c)) return h();
			d = {
				value: p,
				keys: o
			}, f = t.subscribe(_);
		},
		stopRestoring: h,
		isFilling: () => p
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
	c({ store: e }, ["listing"], (e) => {
		let i = [...t.listingInputs(), ...n?.inputs() ?? []];
		if (!r || !l(i, r.inputs)) {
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
var wt = [], Tt = [
	"ArrowDown",
	"ArrowUp",
	"PageDown",
	"PageUp",
	"ctrl+n",
	"ctrl+p"
], Et = (e) => B(e) || e.readOnly, Dt = (e) => ({
	"data-disabled": B(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0
});
function Ot(e, t, n) {
	let r = e.ownerDocument.createDocumentFragment(), i = () => {
		t() && r.childNodes.length ? e.append(r) : !t() && e.childNodes.length && r.append(...Array.from(e.childNodes));
	};
	i();
	let a = n(i);
	return () => {
		a(), r.childNodes.length && e.append(r);
	};
}
function kt(e, t) {
	return e === void 0 ? {} : {
		"aria-posinset": String(e + 1),
		"aria-setsize": String(t.entries().length)
	};
}
function At(e, { api: t, key: n, props: r }) {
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
function jt(e, { api: t, key: n, props: r }) {
	let i = At(e, {
		api: t,
		key: n,
		props: r
	});
	return t.internal.selection.isSelected(n, r.value) && t.internal.selection.queueLabels(), i;
}
function Mt() {
	return {
		props: { id: "id" },
		role: "group",
		attrs: (e, { id: t, key: n, api: r }) => ({
			"aria-labelledby": Nt(e, t, n),
			hidden: r.internal.listbox.groupMatches(n) ? void 0 : ""
		})
	};
}
var Nt = (e, t, n) => e.groupLabels.includes(n) ? `${t}-group-${R(n)}` : void 0;
function Pt() {
	return {
		role: "none",
		attrs: (e, { api: t }) => ({
			"aria-hidden": "true",
			hidden: t.internal.filterQuery() && !e.items ? "" : void 0
		})
	};
}
function Ft() {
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
			if (i.stash) return Ot(t, () => e(r.get(), n), r.subscribe);
		}
	};
}
function It() {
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
function Lt({ focusOnSelfClick: e }) {
	return {
		attrs: (e) => ({
			...Dt(e),
			...z(e.open)
		}),
		bind: (t, n) => Rt(t, n, { focusOnSelfClick: e })
	};
}
function Rt(e, { api: t, store: n }, { focusOnSelfClick: r }) {
	let { selection: i } = t.internal, a = xe(e, {
		value: () => {
			let e = i.keys();
			return n.get().multiple ? e : e[0] ?? null;
		},
		name: () => n.get().name,
		state: () => JSON.stringify(i.keys()),
		restore: t.internal.restore,
		valueMissing: () => n.get().required && i.keys().length === 0,
		message: () => _e("select"),
		anchor: t.internal.controlElement,
		focus: t.focus,
		reset: t.internal.reset,
		disabled: t.internal.setFormDisabled,
		subscribe: n.subscribe
	}), o = () => {};
	queueMicrotask(() => {
		let n = t.internal.controlElement();
		n && (o = be(e, n));
	});
	let s = (n) => {
		n.target === e && t.focus();
	};
	return r && e.addEventListener("click", s), () => {
		a(), o(), e.removeEventListener("click", s);
	};
}
function zt(e) {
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
				style: Ce
			};
		},
		bind: (e, { api: t, store: n }) => ye(e, {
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
function Bt() {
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
function Vt() {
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
		bind: (e, { api: t, props: n }) => t.internal.selection.isSelected(n.item) ? he(e) : void 0
	};
}
function Ht() {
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
		bind: (e, { store: t, props: n }) => me(t, "groupLabels", n.group)
	};
}
function Ut() {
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
function Wt(e) {
	return e.type === "removed" ? `${e.label} removed` : e.loading ? "Loading" : e.count ? e.count === 1 ? "1 result" : `${e.count} results` : "No results";
}
function Gt(e) {
	return e === "contains" || e === "startsWith" || e === "fuzzy" ? e : void 0;
}
var Kt = (e) => ({
	segments: [{
		text: e,
		match: !1
	}],
	matched: !1
});
function qt() {
	let e = /* @__PURE__ */ new WeakMap(), t = (t, n, r) => {
		let { matchQuery: i, matchMode: a } = t.internal, o = a() ? i() : "", s = e.get(t);
		s || e.set(t, s = /* @__PURE__ */ new Map());
		let c = s.get(n);
		if (c && c.text === r && c.query === o) return c.state;
		let l = o.trim() ? k(r, o, a()) : [], u = l.length ? {
			segments: ee(r, l),
			matched: !0
		} : c && !c.state.matched && c.text === r ? c.state : Kt(r);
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
var Jt = (e) => !!e && u(e) && Oe(e) === "virtual", Yt = 500;
function Xt({ store: e, query: t, count: n, loading: r, shown: i, silent: a, announcement: o }) {
	let s, c = t(), l = r(), u = !1, d = () => {
		if (s = void 0, !i() || a() || !t().trim()) return;
		let e = {
			type: "results",
			count: n(),
			query: t(),
			loading: r()
		}, c = (o() ?? Wt)(e);
		c && we(c), u = e.loading;
	};
	e.subscribe(() => {
		let e = t(), n = r(), i = e !== c, a = l && !n && u;
		c = e, l = n, (i || a) && (clearTimeout(s), s = setTimeout(d, Yt));
	});
}
function Zt({ count: e, status: t, onLoadMore: n }) {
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
var Qt = "\0select-all", $t = (e) => e.startsWith(Qt);
function en(e, t) {
	return t.startsWith("\0") ? `${e}-${t.slice(1).replace(/[^\w-]/g, "-")}` : `${e}-option-${R(t)}`;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/press-keeps-focus.js
var tn = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])";
function nn(e, { el: t }) {
	let n = e.target.closest(tn);
	(!n || n.contains(t ?? null)) && e.preventDefault();
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-popup.js
function rn(e, t, r, a, c) {
	let { aligned: l } = c, u = !0;
	o(() => u && r.set({ settled: !0 }));
	let d = a.loadMore.bind(e), f = a.presentation.bind(e, {
		snapPoints: c.snapPoints,
		anchor: () => i(e, a.contentProps(t).anchor, () => l?.() || c.anchor()),
		position: () => {
			let e = a.contentProps(t), r = l?.() ? {
				...e,
				side: "bottom",
				align: "start",
				sideOffset: 0
			} : e;
			return n(r, { align: "start" }, a.arrowElement());
		},
		rendered: (e) => s(c.part, e),
		initialFocus: a.initialFocus
	});
	return () => {
		u = !1, d(), f(), r.set({ settled: !1 });
	};
}
// node_modules/@ui-sdk/core/dist/components/select/select-keyboard.js
var an = 200, on = 4;
function sn({ store: e, listbox: t, selection: n, show: r, hide: i, choose: a, setValue: o, prepare: s, searchElement: c, popupKeyDown: l }) {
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
		let u = ln(n.key);
		u ? (n.preventDefault(), r({
			event: n,
			by: "keyboard",
			focus: u
		})) : i?.tagName !== "BUTTON" && (n.key === "Enter" || n.key === " ") ? (n.preventDefault(), r({
			event: n,
			by: "keyboard"
		})) : D(n) && n.key !== " " && (s(), d(n) && n.preventDefault());
	}
	function p(e) {
		if (e.target === c()) return h(e);
		m(e);
	}
	function m(t, n) {
		let { highlighted: r } = e.get();
		if (t.altKey && t.key === "ArrowDown") return;
		if (t.altKey && t.key === "ArrowUp") return _(t);
		let a = cn(t, { field: !1 });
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
		D(t) && y(t, r);
	}
	function h(n) {
		if (Ae(n)) return;
		let { highlighted: r } = e.get();
		if (n.altKey && n.key === "ArrowUp") return _(n);
		let i = cn(n, { field: !0 });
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
			if (N(n, r) || (u = !1), !s) return;
			let i = performance.now() - c.time >= an, o = Math.hypot(e.clientX - c.x, e.clientY - c.y) > on;
			if (!i && !o || N(n, r)) return;
			let d = j(r, "[role=\"option\"]"), f = d && t.entries().find((e) => t.element(e.key) === d);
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
function cn(e, { field: t }) {
	return e.key === "PageUp" || !t && e.key === "Home" ? "first" : e.key === "PageDown" || !t && e.key === "End" ? "last" : rt(e, { apple: M() });
}
function ln(e) {
	if (e === "ArrowDown" || e === "ArrowUp") return "selected";
	if (e === "Home") return "first";
	if (e === "End") return "last";
}
// node_modules/@ui-sdk/core/dist/components/select/select-api.js
var Y = (e) => (e.searchable || e.virtualFocus) && !e.focusInList;
function un(e) {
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
function dn(e) {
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
function fn(e) {
	let { id: n, store: r, options: i, element: s } = e;
	I(e, ["highlighted", "prepared"], (e) => e ? void 0 : {
		highlighted: null,
		prepared: !0
	});
	let c = De(e), l = "selected", u, d = "imperative", f = !1, p = (e) => Ge(e, i().itemToValue), m = () => s("trigger"), h = (e) => m()?.focus(e), g = () => E.element() ?? s("content"), _ = () => s("input"), v = () => Y(r.get()), y = () => {
		let { searchable: e, mounted: t, query: n } = r.get();
		return e && t ? n : "";
	}, b = Zt({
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
		onHighlight: (e, t, n) => i().onHighlight?.(e === null || $t(e) ? null : x.valueOf(e) ?? null, {
			index: t,
			event: n
		}),
		onLastReached: b.reached,
		container: () => s("list") ?? g(),
		scrollRoot: g,
		onRegister() {
			f || (f = !0, o(() => {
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
	let C = {}, w = a(e, {
		preset: t,
		rules: () => ({
			dismiss(e, { event: t, focus: n }) {
				if (e === "focus-out") return m()?.focus({ preventScroll: !0 }), O({
					reason: e,
					event: t,
					focus: !1
				});
				O({
					reason: e,
					event: t,
					focus: n
				});
			},
			onOpenChange(e) {
				e || (u = void 0, x.resetTyping(), r.set({ highlighted: null }));
			},
			onOpenChangeComplete(e, t) {
				t && (r.set({ focusInList: !1 }), r.get().query && A("", t.reason));
			},
			onShow() {
				r.get().presentation === "sheet" && queueMicrotask(te);
				let e = s("content");
				if (e) return Ee(e, Te(d), () => r.get().virtualFocus ? [m()] : []);
			},
			open(e, t) {
				let { event: n, by: i } = e;
				if (B(r.get())) return;
				l = e.focus ?? "selected";
				let a = Jt(n);
				r.set({ focusInList: a }), d = a ? "keyboard" : i ?? ne(n), t(d);
			}
		})
	}), { control: T, popup: E } = w.internal, ee = w.internal.presentation, { show: D, hide: O } = T;
	function te() {
		let e = x.entries().find((e) => S.isSelected(e.key, e.value)), t = e && x.element(e.key);
		t && Je(t, g());
	}
	function k() {
		let e = x.entries().filter((e) => !e.pinned && !x.disabled(e)), t = e.find((e) => S.isSelected(e.key, e.value)), n = l === "last" ? e.at(-1) : l === "first" ? e[0] : t ?? e[0];
		return l = "selected", n && x.highlight(n.key, { focus: !1 }), v() ? _() ?? (r.get().virtualFocus ? m() : void 0) ?? g() : n ? x.element(n.key) ?? g() : g();
	}
	function A(e, t, n) {
		if (!c("query", e, {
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
	let j = () => {
		let e = s("root");
		return Se(e) ? e : s("form-input");
	};
	function M(e, { reason: t = "imperative", event: n } = {}) {
		let i = r.get();
		if (t !== "reset" && (B(i) || i.readOnly)) return !1;
		S.stopRestoring();
		let a = c("value", e, {
			reason: t,
			event: n
		});
		return a && t !== "reset" && t !== "restore" && ge(j()), a;
	}
	function N(e, t) {
		let n = r.get();
		if ($t(e)) {
			!B(n) && !n.readOnly && C.choose?.(e, t);
			return;
		}
		let i = x.find(e);
		!i || x.disabled(i) || B(n) || n.readOnly || (x.remember(e, i.label, i.value), n.multiple ? M(S.toggled(e, i.value), {
			reason: "item-press",
			event: t
		}) : (M(i.value, {
			reason: "item-press",
			event: t
		}), O({
			reason: "item-press",
			event: t
		})));
	}
	function P() {
		r.get().prepared || r.set({ prepared: !0 });
	}
	let F = sn({
		store: r,
		listbox: x,
		selection: S,
		show: D,
		hide: O,
		choose: N,
		setValue: M,
		prepare: P,
		searchElement: _,
		popupKeyDown: (e) => E.keydown(e)
	});
	Xt({
		store: r,
		query: y,
		count: () => x.count(),
		loading: () => r.get().status === "loading",
		shown: () => r.get().open && r.get().searchable,
		silent: () => je(e, "status").length > 0,
		announcement: () => i().announcement
	});
	function re(e) {
		let t = m();
		if (!t || E.opener() === "touch") return null;
		let n = x.entries().find((e) => S.isSelected(e.key, e.value)), r = n && x.element(n.key);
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
	let L = r.get().value;
	return r.subscribe(() => {
		let { value: e, items: t, prepared: n } = r.get();
		e !== L && (L = e, n || t || i().itemToLabel || S.needsItems(!1) && r.set({ prepared: !0 }));
	}), {
		id: n,
		...w,
		getValue: () => r.get().value,
		setValue: (e, { reason: t, event: n } = {}) => M(e, {
			reason: t,
			event: n
		}),
		clear: ({ reason: e, event: t } = {}) => M(S.empty(), {
			reason: e,
			event: t
		}),
		getQuery: () => r.get().query,
		setQuery: (e, { reason: t = "imperative", event: n } = {}) => A(e, t, n),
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
			changeValue: M,
			popup: E,
			presentation: ee,
			show: D,
			hide: O,
			choose: N,
			hasValueIcon: () => e.props("value-icon") !== void 0,
			prepare: P,
			initialFocus: k,
			loadMore: b,
			searchElement: _,
			filterQuery: y,
			matchQuery: y,
			matchMode: () => Gt(i().filter ?? "contains"),
			typed: (e) => A(e.target.value, "input-change", e),
			hover(e, t) {
				let { open: n, highlighted: i } = r.get();
				if (t.pointerType === "touch" || !n || x.isItemDisabled(e)) return;
				let a = x.element(e), o = v() || a?.ownerDocument.activeElement === a;
				i === e && o || x.highlight(e, { event: t });
			},
			isEmpty: (e) => (!!e.items || e.settled) && x.count() === 0,
			itemCount: () => x.count(),
			activeDescendant(e) {
				let { highlighted: t } = e;
				if (e.open && !e.focusInList && t !== null && x.element(t)?.isConnected) return en(n, t);
			},
			alignedAnchor: re,
			triggerElement: m,
			controlElement: m,
			formElement: j,
			onContentKeyDown: F.onContentKeyDown,
			onTriggerKeyDown: F.onTriggerKeyDown,
			pointerPress: F.pointerPress,
			consumePressClick: F.consumePressClick,
			keyOf: p,
			isSelected: S.isSelected,
			labels: S.labels,
			queueLabels: S.queueLabels,
			learnLabels: S.learn,
			serialized: S.keys,
			arrowElement: () => s("arrow"),
			itemProps: (t) => e.props("item", t),
			contentProps: (e) => w.internal.contentProps(e),
			adoptValue: (e) => r.set({ value: e }),
			reset() {
				ve(i().value, i().defaultValue) || M(r.get().initial, { reason: "reset" });
			},
			setFormDisabled(e) {
				r.set({ formDisabled: e });
			},
			autofill(e) {
				let t = e.toLowerCase(), n = x.entries().find((e) => e.key.toLowerCase() === t || e.label.toLowerCase() === t);
				n && !r.get().multiple && M(n.value, { reason: "item-press" });
			},
			restore(e) {
				S.restore(e, (e) => c("value", e, { reason: "restore" }));
			}
		}
	};
}
var pn = fn, mn = (e) => q(e.value).length > 0;
function hn(e, t) {
	return {
		open: e.open,
		disabled: B(e) || !!t.disabled,
		readOnly: e.readOnly,
		required: e.required,
		placeholder: !mn(e)
	};
}
function gn(e, t, n, r) {
	return {
		highlighted: e.highlighted === t,
		selected: r.internal.selection.isSelected(t, n.value),
		disabled: !!n.disabled
	};
}
function _n(e, { api: t }) {
	return {
		open: e.open,
		presentation: e.presentation,
		multiple: e.multiple,
		items: t.internal.listbox.visibleData()?.list ?? wt,
		status: e.status
	};
}
function vn(e, t, n) {
	if (e.labeled) return { "aria-labelledby": `${t}-label` };
	let r = e.open && e.labeled === !1 ? n.internal.triggerElement() : void 0, i = r && bt(r) || void 0;
	return {
		"aria-labelledby": i ? void 0 : `${t}-trigger`,
		"aria-label": i
	};
}
var yn = {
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
}, bn = (e) => e.searchable && !e.focusInList, xn = (e) => ({
	root: e(Lt({ focusOnSelfClick: !0 })),
	label: e({
		attrs: (e, { id: t }) => ({
			id: `${t}-label`,
			...Dt(e)
		}),
		press: ({ api: e }) => e.focus(),
		bind: (e, { store: t }) => de(t, "labeled")
	}),
	trigger: e({
		role: "combobox",
		focus: "native",
		keys: (e) => e.virtualFocus ? [
			...Tt,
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
		state: (e, { props: t }) => hn(e, t),
		attrs: (e, { id: t, props: n }) => {
			let { disabled: r, placeholder: i } = hn(e, n);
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
				...Dt(e),
				"data-disabled": r ? "" : void 0
			};
		},
		direct: Fe(["aria-labelledby"]),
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
			ue(r, "labeled"), Ne(e, (e) => r.set({ pageLocale: e })), !r.get().items && !t.internal.options().itemToLabel && queueMicrotask(() => t.internal.selection.needsItems(t.internal.hasValueIcon()) && t.internal.prepare());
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
				label: at(r, n, Me(e)),
				labels: r,
				placeholder: r.length === 0
			};
		},
		attrs: (e, { id: t }) => ({
			id: `${t}-value`,
			"data-placeholder": mn(e) ? void 0 : ""
		}),
		bind(e, { api: t, store: n, props: r }) {
			if (!r.text) return;
			let i = () => {
				let i = t.internal.selection.labels(), a = i.length ? at(i, r, Me(n.get())) : r.placeholder ?? n.get().placeholder ?? "";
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
		connect: F,
		state: _n,
		present: (e, { props: t }) => e.mounted || !!t.keepMounted || e.prepared,
		role: (e) => e.listed ? void 0 : "listbox",
		roles: ["listbox"],
		keys: (e) => bn(e) ? [
			...Tt,
			"Enter",
			"Tab"
		] : [
			...Tt,
			"Home",
			"End",
			"Enter",
			" ",
			"Tab",
			"typeahead"
		],
		attrs: (e, { id: t, api: n }) => ({
			...re(e, t),
			"aria-multiselectable": !e.listed && e.multiple ? "true" : void 0,
			...e.listed ? void 0 : vn(e, t, n),
			"aria-busy": !e.listed && e.status === "loading" ? "true" : void 0,
			"data-presentation": e.presentation
		}),
		on: { keydown(e, { api: t, el: n }) {
			ce(n, e) && t.internal.onContentKeyDown(e);
		} },
		bind(e, t) {
			let { internal: n } = t.api;
			return rn(e, t.key, t.store, n, {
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
		state: _n,
		attrs: (e, { id: t, api: n }) => ({
			id: `${t}-list`,
			"aria-multiselectable": e.multiple ? "true" : void 0,
			...vn(e, t, n),
			"aria-busy": e.status === "loading" ? "true" : void 0
		}),
		bind: (e, { store: t }) => de(t, "listed")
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
		focus: (e) => Y(e) ? "active-descendant" : "roving",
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
		selects: Pe({
			highlighted: ({ key: e }) => [e],
			listing: ({ key: e }) => [e],
			...yn
		}),
		state: (e, { key: t, props: n, api: r }) => gn(e, t, n, r),
		attrs: (e, { id: t, key: n, props: r, api: i }) => {
			let { selected: a, disabled: o } = gn(e, n, r, i);
			return {
				id: `${t}-option-${R(n)}`,
				tabindex: "-1",
				"aria-selected": String(a),
				"aria-disabled": o ? "true" : void 0,
				...kt(r.index, i.internal.listbox),
				hidden: i.internal.listbox.matches(n, r) ? void 0 : "",
				"data-selected": a ? "" : void 0,
				"data-disabled": o ? "" : void 0
			};
		},
		direct: Fe(["hidden"]),
		live: V((e, { key: t }) => ({ "data-highlighted": e.highlighted === t ? "" : void 0 })),
		on: {
			pointermove: (e, { api: t, key: n }) => t.internal.hover(n, e),
			pointerdown: (e, t) => Y(t.store.get()) && nn(e, t),
			mousedown: (e, t) => Y(t.store.get()) && nn(e, t)
		},
		press: ({ api: e, key: t }, n) => e.internal.choose(t, n),
		bind(e, t) {
			return jt(e, t);
		}
	}),
	"item-text": e(qt()),
	"item-indicator": e(Vt()),
	group: e(Mt()),
	"group-label": e(Ht()),
	separator: e(Pt()),
	empty: e(Ft()),
	status: e(It()),
	clear: e({
		props: { keepMounted: "boolean" },
		present: (e, { props: t }) => !!t.keepMounted || mn(e) && !Et(e),
		state: (e) => ({ disabled: Et(e) }),
		attrs: (e) => ({
			type: "button",
			disabled: B(e) ? "" : void 0,
			"data-disabled": Et(e) ? "" : void 0
		}),
		press({ api: e }) {
			e.internal.focusTrigger({ preventScroll: !0 }), e.clear({ reason: "clear-press" });
		}
	}),
	arrow: e(Ut()),
	"form-input": e(zt("form-input")),
	"value-input": e(Bt())
}), X = /* @__PURE__ */ m({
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
		modal: r,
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
	state: un,
	live: ["highlighted", "labels"],
	controlled: [
		"open",
		"value",
		"query"
	],
	sync: dn,
	api: pn,
	slots: (e) => xn(e),
	agent: {
		actions: [
			"setOpen",
			"setValue",
			"clear",
			"setQuery"
		],
		closed: !0
	}
}), Sn = /* @__PURE__ */ e(Ie(), 1), Z = Le();
function Cn({ handle: e }) {
	return f(e, "form-input", {}, { render: ({ value: t, ...n }) => /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [/* @__PURE__ */ (0, Z.jsx)("textarea", {
		...n,
		defaultValue: t
	}), e.state.multiple && h(e, () => e.api.internal.serialized()).map((t) => {
		let { value: n, ...r } = x(e, "value-input", {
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
function wn({ items: e, parts: t, keyOf: n }) {
	let { Item: r, Group: i, GroupLabel: a, Separator: o } = t;
	return e.map((e, s) => {
		if (typeof e == "string") return /* @__PURE__ */ (0, Z.jsx)(r, {
			value: e,
			children: e
		}, e);
		if ("type" in e && e.type === "separator") return /* @__PURE__ */ (0, Z.jsx)(o, {}, `separator-${s}`);
		if ("type" in e && e.type === "group") return /* @__PURE__ */ (0, Z.jsxs)(i, { children: [e.label && /* @__PURE__ */ (0, Z.jsx)(a, { children: e.label }), /* @__PURE__ */ (0, Z.jsx)(wn, {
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
var Q = y(X, {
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
}), Tn = Sn.createContext(void 0);
function En() {
	return _(X);
}
function Dn({ children: e, container: t, ...n }) {
	let r = Ue(), i = p(X, {
		...n,
		name: n.name ?? r?.name,
		disabled: n.disabled || r?.disabled
	});
	ae(n.controller, i), Ve(i.api.internal, e, Rn);
	let a = Be(e, $), [o, s] = Re(!!n.items && !a), c = o || a;
	return /* @__PURE__ */ (0, Z.jsx)(S, {
		handle: i,
		children: /* @__PURE__ */ (0, Z.jsxs)(Tn.Provider, {
			value: t,
			children: [
				/* @__PURE__ */ (0, Z.jsx)(He, {
					value: s,
					children: e
				}),
				/* @__PURE__ */ (0, Z.jsx)(He, {
					value: null,
					children: n.items && !c && /* @__PURE__ */ (0, Z.jsx)($, {})
				}),
				/* @__PURE__ */ (0, Z.jsx)(Cn, { handle: i })
			]
		})
	});
}
var On = Q.Label;
function kn({ disabled: e, controller: t, render: n, ...r }) {
	let i = Ue(r);
	return /* @__PURE__ */ (0, Z.jsx)(se, {
		primitive: X,
		controller: t,
		fallback: () => v("button", {
			type: "button",
			disabled: e,
			...r
		}, We(i, "button", n), {
			open: !1,
			disabled: !!e,
			readOnly: !1,
			required: !1,
			placeholder: !0
		}),
		children: /* @__PURE__ */ (0, Z.jsx)(An, {
			field: i,
			disabled: e,
			render: n,
			...r
		})
	});
}
function An({ field: e, disabled: t, render: n, children: r = /* @__PURE__ */ (0, Z.jsx)(Mn, {}), ...i }) {
	let a = {
		...i,
		children: r,
		render: We(e, "button", n)
	};
	return f(X, "trigger", {
		disabled: t,
		named: !!e || i["aria-labelledby"] != null
	}, a, "button");
}
var jn = {
	value: null,
	label: "",
	labels: [],
	placeholder: !0
};
function Mn({ placeholder: e, maxLabels: t, getMoreLabel: n, render: r, children: i, ...a }) {
	return C(X) ? /* @__PURE__ */ (0, Z.jsx)(Nn, {
		part: {
			placeholder: e,
			maxLabels: t,
			getMoreLabel: n
		},
		render: r,
		props: a,
		children: i
	}) : v("span", {
		...a,
		children: i ?? e ?? null
	}, r, jn);
}
function Nn({ part: e, render: t, props: n, children: r }) {
	let i = En(), { placeholder: a } = e, o = (e) => typeof r == "function" ? r(e) : r ?? (e.placeholder ? a ?? i.state.placeholder ?? null : e.label);
	return f(i, "value", e, {
		...n,
		children: o,
		render: t
	}, "span");
}
function $({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, alignItemWithTrigger: s, keepMounted: c, container: l, render: u, children: d, ...p }) {
	ze();
	let m = En(), h = P(L(l, Tn)), g = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: i,
		arrowPadding: a,
		anchor: o,
		alignItemWithTrigger: s,
		keepMounted: c
	}, _ = (e) => typeof d == "function" ? d(e) : d ?? (e.items && m.state.items && /* @__PURE__ */ (0, Z.jsx)(Hn, { items: e.items })), v = f(m, "content", g, {
		...p,
		children: _,
		render: oe(m, u)
	});
	return v && ie(v, h);
}
function Pn({ children: e = Fn, ...t }) {
	return f(X, "list", {}, {
		...t,
		children: e
	});
}
var Fn = (e) => /* @__PURE__ */ (0, Z.jsx)(Hn, { items: e.items });
Q.Input, Q.Status;
var In = Q.Item, Ln = Q.ItemIndicator, Rn = /* @__PURE__ */ new Set([Ln]), zn = Q.Group, Bn = Q.GroupLabel, Vn = Q.Separator;
Q.Clear, Q.Arrow;
function Hn({ items: e }) {
	let t = En();
	return /* @__PURE__ */ (0, Z.jsx)(wn, {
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
	let u = le({
		matchWidth: !0,
		tempo: c
	}), d = n === void 0 ? {} : { value: n }, f = r === void 0 ? {} : { defaultValue: r };
	return /* @__PURE__ */ (0, Z.jsxs)(Dn, {
		...d,
		...f,
		onValueChange: (e) => i?.(e ?? null),
		placeholder: a,
		disabled: o,
		name: s,
		children: [/* @__PURE__ */ (0, Z.jsxs)("div", {
			className: `flex w-64 flex-col gap-2 ${l}`,
			children: [/* @__PURE__ */ (0, Z.jsx)(On, {
				className: "text-sm font-medium text-neutral-900 dark:text-white",
				children: e
			}), /* @__PURE__ */ (0, Z.jsxs)(kn, {
				"data-glass-host": "",
				className: "flex h-12 w-full cursor-pointer items-center justify-between rounded-full border border-black/10 bg-white/60 pr-4 pl-5 text-[15px] font-medium text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
				children: [
					/* @__PURE__ */ (0, Z.jsx)(pe, { popup: u }),
					/* @__PURE__ */ (0, Z.jsx)(Mn, {}),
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
		}), /* @__PURE__ */ (0, Z.jsxs)($, {
			"data-glass-popup": "",
			"data-glass-skip": "",
			sideOffset: 12,
			className: "rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
			children: [/* @__PURE__ */ (0, Z.jsx)(fe, { popup: u }), /* @__PURE__ */ (0, Z.jsx)(Pn, {
				className: "max-h-72 overflow-y-auto rounded-[18px] outline-none",
				children: t.map((e, t) => /* @__PURE__ */ (0, Z.jsx)(In, {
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
