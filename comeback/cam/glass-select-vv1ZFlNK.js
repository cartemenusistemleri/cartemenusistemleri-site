import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { C as t, S as n, _ as r, b as i, c as a, d as o, f as s, h as c, l, p as u, r as d, s as f, t as p, u as m, v as h, w as g, x as _ } from "./glass-popup-Dlw9blEe.js";
import { A as v, C as y, G as b, K as x, M as S, O as C, R as w, T, U as E, at as D, b as O, d as k, f as A, g as j, i as M, l as N, m as P, n as F, nt as I, q as L, s as R, t as z, tt as B, u as V, x as H } from "./use-primitive-BNPjnd12.js";
import { A as ee, B as te, C as ne, D as re, F as ie, I as ae, M as oe, O as se, T as ce, _ as le, a as ue, d as de, f as fe, i as pe, j as me, k as he, l as ge, n as _e, o as ve, r as ye, s as be, t as xe, v as Se, w as Ce } from "./popup-RwDytneV.js";
import { _ as we, a as U, c as Te, d as Ee, f as W, h as De, i as Oe, l as ke, n as Ae, p as je, s as Me, t as Ne, u as Pe } from "./field-context-vG7D46an.js";
import { t as Fe } from "./announce-Zqa_XIYq.js";
import { n as Ie, t as Le } from "./events-BMltcvYJ.js";
import { n as Re, t as ze } from "./jsx-runtime-CeLZwjoV.js";
// node_modules/@ui-sdk/core/dist/foundation/focus/collection.js
function Be(e, t, n, r) {
	if (t === "first") return 0;
	if (t === "last") return n - 1;
	let i = e + t;
	return r ? (i % n + n) % n : Math.max(0, Math.min(n - 1, i));
}
function Ve(e, t, n, r, i = 0, a = 0) {
	return n - i < e ? Math.max(0, n - i) : n + r + a > e + t ? Math.max(0, n + r + a - t) : e;
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-engine.js
function He(e, t) {
	if (e == null) return "";
	if (t) return t(e);
	if (typeof e == "string") return e;
	if (typeof e == "object") {
		let t = e.value ?? e.id;
		if (t != null && typeof t != "object") return String(t);
	}
	return String(e);
}
function G(e) {
	return typeof e == "string" ? {
		value: e,
		label: e
	} : e;
}
var K = (e) => typeof e == "object" && "type" in e && e.type === "group", q = (e) => typeof e == "object" && "type" in e && e.type === "separator";
function Ue(e, t) {
	let n = [];
	return e.forEach((e, r) => {
		if (!q(e)) {
			if (K(e)) for (let i of e.items) n.push(We(G(i), t, `group-${r}`));
			else n.push(We(G(e), t));
		}
	}), n;
}
function We(e, t, n) {
	return {
		key: t(e.value),
		value: e.value,
		label: e.label,
		keywords: e.keywords,
		disabled: !!e.disabled,
		group: n
	};
}
function Ge(e, t) {
	for (let n = e.parentElement; n; n = n.parentElement) {
		let r = getComputedStyle(n);
		if (/(auto|scroll)/.test(r.overflowY) && n.scrollHeight > n.clientHeight) {
			let t = e.getBoundingClientRect().top - n.getBoundingClientRect().top - n.clientTop + n.scrollTop, i = parseFloat(r.scrollPaddingTop) || 0, a = parseFloat(r.scrollPaddingBottom) || 0, o = Ve(n.scrollTop, n.clientHeight, t, e.offsetHeight, i, a), s = Math.min(o, n.scrollHeight - n.clientHeight);
			s !== n.scrollTop && (n.scrollTop = s);
			return;
		}
		if (n === t) return;
	}
}
function Ke(e, t) {
	let { store: n } = e, r = typeof e.focus == "function" ? e.focus : () => e.focus, i = I(), a = /* @__PURE__ */ new Map(), o = ne(), s = /* @__PURE__ */ new Set(), c, l, u, d, f = 0, p = 0, m = (t, n) => {
		if (n?.data === t) return n;
		let r = Ue(t, e.toKey);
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
				flat: Ue(o, e.toKey)
			};
		}
		return u;
	}
	function b(e, t) {
		let n = t.meta(), r = n.label ?? ce(t.el);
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
	let S = /* @__PURE__ */ new Map(), C = (e, t) => !!h() || T(e, t);
	function w(e, t) {
		return S.set(e, t), C(e, t);
	}
	function T(n, r) {
		let o = i.get(n), s = r.label ?? (o ? b(n, o) : a.get(n)?.label) ?? (typeof r.value == "string" ? r.value : "");
		return t.matches({
			value: r.value,
			label: s,
			keywords: r.keywords
		}, e.query(), e.filter());
	}
	function E(e) {
		if (!s.size) return e;
		let t = e.length ? i.get(e[0].key)?.el : void 0, n = [], r = [];
		for (let e of s) {
			let a = i.get(e);
			a?.el.isConnected && (t?.isConnected && D(a.el, t) ? n : r).push(x(e, a));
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
		let a = t.map((e) => x(e.key, e)).filter((e, n) => t[n].meta().pinned || T(e.key, e));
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
		return e ? E(e.flat) : O();
	}
	let A = (t) => t.disabled || !!e.blocked?.(t);
	function j(e) {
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
	function M(t, n) {
		r() === "real" && n && e.active() && t.focus({ preventScroll: !0 }), e.keepInView?.() !== !1 && Ge(t, (e.scrollRoot ?? e.container)?.());
	}
	function N(t, { focus: r = !0, event: a } = {}) {
		n.set({ highlighted: t });
		let o = k(), s = t === null ? -1 : o.findIndex((e) => e.key === t);
		e.onHighlight?.(t, s, a);
		let c = o.length - 1;
		if (e.skipDisabled) for (; c > 0 && o[c].disabled;) c--;
		if (s !== -1 && s === c && e.onLastReached?.(), t === null) return;
		let l = i.get(t)?.el;
		l?.isConnected && M(l, r);
	}
	function P(t, { loop: r = e.loop() && Math.abs(Number(t)) === 1 } = {}) {
		let i = k(), a = e.skipDisabled ? i.filter((e) => !e.disabled) : i;
		if (!a.length) return;
		let o = n.get().highlighted, s = a.findIndex((e) => e.key === o);
		if (s !== -1 || typeof t != "number") return a[Be(s, t, a.length, r)].key;
		let c = i.findIndex((e) => e.key === o);
		if (c !== -1) {
			let e = i.slice(0, c).filter((e) => !e.disabled).length;
			return a[Be(t > 0 ? e - 1 : e, t, a.length, r)].key;
		}
		return a[t > 0 ? 0 : a.length - 1].key;
	}
	function F(e, t) {
		let n = P(e);
		n !== void 0 && N(n, { event: t });
	}
	function L(e, t) {
		let n = k().filter((e) => !e.pinned), r = o(e, n.map((e) => A(e) ? "" : e.label), n.findIndex((e) => e.key === t));
		return r === -1 ? void 0 : n[r];
	}
	function R(e) {
		let t = e.ownerDocument;
		return !t.activeElement || t.activeElement === t.body;
	}
	let z = typeof MutationObserver > "u" ? void 0 : new MutationObserver(B);
	function B() {
		let e = n.get().highlighted, t = e === null ? void 0 : i.get(e)?.el;
		t?.isConnected && R(t) && M(t, !0);
	}
	function V(t, i) {
		let a = () => n.get().highlighted === t && e.active();
		r() === "real" && a() && i.ownerDocument.activeElement !== i && queueMicrotask(() => {
			a() && i.isConnected && M(i, !0);
		});
	}
	function H(t, n, r) {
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
			i.get(t) === o && o.el.isConnected && (b(t, o), o.el.parentNode && z?.observe(o.el.parentNode, { childList: !0 }));
		}), e.onRegister?.(t), V(t, n), () => {
			i.get(t) === o && (c(), p++, s.delete(t), i.size() || z?.disconnect(), e.onRegister?.(t), queueMicrotask(() => ee(t, n)));
		};
	}
	function ee(t, a) {
		i.get(t) || v(t) || n.get().highlighted !== t || (n.set({ highlighted: null }), e.onHighlight?.(null, -1), r() === "real" && e.active() && R(a) && e.container?.()?.focus({ preventScroll: !0 }));
	}
	return {
		entries: k,
		visibleData: y,
		dataItems: () => h()?.flat,
		find: j,
		disabled: A,
		isItemDisabled: (e) => !!j(e)?.disabled,
		highlight: N,
		move: F,
		stepKey: P,
		firstEnabled: () => k().find((e) => !e.pinned && !A(e))?.key,
		search: L,
		register: H,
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
				let c = i.get(e), l = s ? a : c?.meta() ?? a, u = !o || o.has(e) || !c?.el.isConnected && T(e, l) ? "" : "-";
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
			return h() ? !0 : i.list().some((t) => t.meta().group === e && T(t.key, t.meta()));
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
function qe(e, t, n) {
	let r = re(t.trim());
	if (!r) return !0;
	let i = re(e);
	return n === "startsWith" ? i.startsWith(r, se(i)) : i.includes(r);
}
function Je(e, t, n) {
	if (n === !1 || n === void 0 || !t.trim()) return 1;
	if (typeof n == "function") {
		let r = n(e, t);
		return typeof r == "number" ? Math.max(0, r) : +!!r;
	}
	return +!![e.label, ...e.keywords ?? []].some((e) => qe(e, t, n));
}
function Ye(e, t, n) {
	return Je(e, t, n) > 0;
}
function Xe(e, t, n, { rank: r = !1 } = {}) {
	if (n === !1 || n === void 0 || !t.trim()) return e;
	if (r) return Qe(e, t, n);
	let i = [], a, o = (e) => {
		a && i.length && i.push(a), a = void 0, i.push(e);
	};
	for (let r of e) if (q(r)) a = r;
	else if (K(r)) {
		let e = r.items.filter((e) => Ye(G(e), t, n));
		e.length && o({
			...r,
			items: e
		});
	} else Ye(G(r), t, n) && o(r);
	return i;
}
var Ze = (e, t) => t.score - e.score;
function Qe(e, t, n) {
	let r = [], i, a = (e, t) => {
		r.push({
			entry: e,
			score: t,
			separator: r.length ? i : void 0
		}), i = void 0;
	};
	for (let r of e) {
		if (q(r)) {
			i = r;
			continue;
		}
		if (K(r)) {
			let e = [];
			for (let i of r.items) {
				let r = Je(G(i), t, n);
				r > 0 && e.push({
					entry: i,
					score: r
				});
			}
			if (!e.length) continue;
			e.sort(Ze), a({
				...r,
				items: e.map((e) => e.entry)
			}, e[0].score);
			continue;
		}
		let e = Je(G(r), t, n);
		e > 0 && a(r, e);
	}
	let o = [...r].sort(Ze);
	return o.some((e, t) => e !== r[t]) ? o.map((e) => e.entry) : r.flatMap((e) => e.separator ? [e.separator, e.entry] : [e.entry]);
}
var $e = {
	data: Xe,
	matches: Ye
};
function et(e) {
	return Ke(e, $e);
}
function tt(e, t) {
	return (n) => {
		if (n !== null) return n === "false" ? !1 : e.includes(n) ? n : t;
	};
}
function nt(e, { apple: t }) {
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
var rt = /* @__PURE__ */ new Map();
function it(e, { maxLabels: t, getMoreLabel: n } = {}, r = "en-US") {
	if (t === void 0) return e.join(", ");
	let i = e.length > t ? [...e.slice(0, t), (n ?? ((e) => `${e} more`))(e.length - t)] : e;
	if (typeof Intl.ListFormat != "function") return i.join(", ");
	let a = n ? r : "en-US", o = rt.get(a);
	return o || rt.set(a, o = new Intl.ListFormat(a, { type: "conjunction" })), o.format(i);
}
function J(e) {
	return Array.isArray(e) ? e : e == null ? [] : [e];
}
var at = (e, t) => Array.isArray(t) ? E(e.values, t) : e.value === t;
function ot(e) {
	let { store: t, options: n, listbox: r, toKey: i, onDestroy: a } = e, o, s = !1, c = !1, l = [], u, d, f = !1;
	a(m), x({ store: t }, ["value", "initial"], (e, t, n) => {
		if (e.multiple === void 0 || e.multiple === t.multiple) return;
		let r = (t) => e.multiple ? J(t) : Array.isArray(t) ? t[0] ?? null : t;
		return {
			initial: r(t.initial),
			...n.value === void 0 && { value: r(t.value) }
		};
	});
	function p(e) {
		let t = n(), { itemToValue: r } = t, a = u?.value === e ? u : void 0, s = o?.restoring === a ? o : void 0;
		if (s && s.value === e && s.options === t) return s;
		if (s && s.itemToValue === r && at(s, e)) return s.value = e, s.options = t, s;
		let c = [...J(e)], l = c.map((e, t) => a?.keys.get(t) ?? i(e));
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
		let n = [...J(e.value)], i = new Map(e.keys);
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
	let g = () => p(t.get().value).values, _ = () => p(t.get().value).keys;
	function v(e, r) {
		let i = n().isItemEqualToValue;
		return i && r !== void 0 ? g().some((e) => i(r, e)) : p(t.get().value).set.has(e);
	}
	function y(e) {
		let t = n().itemToLabel;
		if (t) return t(e);
		let a = r.labelOf(i(e));
		return a === void 0 ? typeof e == "string" ? e : i(e) : a;
	}
	function b() {
		s || (s = !0, queueMicrotask(() => {
			s = !1, t.set({ labels: r.labelsVersion() });
		}));
	}
	let S = () => _().filter((e) => r.labelOf(e) === void 0);
	return {
		values: g,
		keys: _,
		keysOf: (e) => p(e).keys,
		isSelected: v,
		labelOf: y,
		labels() {
			let e = g().map(y);
			return (e.length !== l.length || e.some((e, t) => e !== l[t])) && (l = e), l;
		},
		queueLabels: b,
		learn(e) {
			if (n().itemToLabel) return !1;
			let t = new Set(_().filter((e) => !r.element(e)));
			if (!t.size) return !1;
			let a = r.labelsVersion();
			for (let { value: n, label: a } of e(t)) r.remember(i(n), a, n);
			let o = r.labelsVersion() !== a;
			return o && c && b(), c = !0, o;
		},
		needsItems: (e) => S().length > 0 || e && _().length > 0,
		toggled(e, t) {
			return v(e, t) ? g().filter((t) => i(t) !== e) : [...g(), t];
		},
		without: (e) => g().filter((t) => i(t) !== e),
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
			if (!E(f, c)) return m();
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
var st = [
	["button", "button"],
	["a[href]", "link"],
	["input[type=checkbox][switch]", "switch"],
	["input[type=checkbox]", "checkbox"],
	["input[type=radio]", "radio"],
	["input[type=range]", "slider"],
	["dialog", "dialog"],
	["h1, h2, h3, h4, h5, h6", "heading"]
], ct = /* @__PURE__ */ new Set([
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
function lt(e) {
	return e.getAttribute("role")?.trim().split(/\s+/)[0] || (st.find(([t]) => e.matches(t))?.[1] ?? "");
}
function ut(e) {
	if (e.hasAttribute("hidden") || e.getAttribute("aria-hidden") === "true") return !0;
	let t = e.ownerDocument.defaultView?.getComputedStyle(e);
	return t?.display === "none" || t?.visibility === "hidden";
}
function dt(e, t) {
	return e.getRootNode().getElementById?.(t) ?? null;
}
function ft(e) {
	return (e.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((t) => t && dt(e, t)).filter((e) => !!e).map((e) => e.getAttribute("aria-label") ?? Y(e, !0)).join(" ");
}
function pt(e) {
	return e.localName === "img" ? e.getAttribute("alt") ?? "" : e.localName === "svg" ? [...e.children].find((e) => e.localName === "title")?.textContent ?? "" : "";
}
function mt(e, t, n) {
	if (e.matches("input, select, textarea")) return "";
	let r = !t && ft(e) || e.getAttribute("aria-label")?.trim() || pt(e);
	if (r) return ` ${r} `;
	if (e.localName === "svg") return "";
	let i = Y(e, t, n), a = e.getAttribute("title");
	return i || (a ? ` ${a} ` : "");
}
function Y(e, t = !1, n = ut(e)) {
	let r = "";
	for (let i of e.childNodes) i.nodeType === Node.TEXT_NODE ? r += i.nodeValue : i.nodeType === Node.ELEMENT_NODE && (n || !ut(i)) && (r += mt(i, t, n));
	return r;
}
var ht = (e) => e.replace(/\s+/g, " ").trim(), gt = (e) => [...e.labels ?? []].map((e) => Y(e)).join(" "), _t = [
	ft,
	(e) => e.getAttribute("aria-label") ?? "",
	gt,
	pt,
	(e) => ct.has(lt(e)) ? Y(e) : "",
	(e) => e.getAttribute("title") ?? ""
];
[..._t.filter((e) => e !== gt)];
function vt(e, t) {
	for (let n of t) {
		let t = ht(n(e));
		if (t) return t;
	}
	return "";
}
function yt(e) {
	return vt(e, _t);
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-listing.js
var bt = {};
function xt(e, t, n) {
	let r;
	L({ store: e }, ["listing"], (e) => {
		let i = [...t.listingInputs(), ...n?.inputs() ?? []];
		if (!r || !E(i, r.inputs)) {
			let a = t.listing(n?.entry);
			r = {
				inputs: i,
				listing: St(e.listing, a) ? e.listing : a
			};
		}
		return { listing: r.listing };
	}, { live: !1 });
}
function St(e, t) {
	for (let n in e) if (e[n] !== t[n]) return !1;
	for (let n in t) if (typeof e[n] != "string") return !1;
	return !0;
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-parts.js
var Ct = [], wt = [
	"ArrowDown",
	"ArrowUp",
	"PageDown",
	"PageUp",
	"ctrl+n",
	"ctrl+p"
], Tt = (e) => W(e) || e.readOnly, Et = (e) => ({
	"data-disabled": W(e) ? "" : void 0,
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
var Mt = (e, t, n) => e.groupLabels.includes(n) ? `${t}-group-${O(n)}` : void 0;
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
			...H(e.open)
		}),
		bind: (t, n) => Lt(t, n, { focusOnSelfClick: e })
	};
}
function Lt(e, { api: t, store: n }, { focusOnSelfClick: r }) {
	let { selection: i } = t.internal, a = Me(e, {
		value: () => {
			let e = i.keys();
			return n.get().multiple ? e : e[0] ?? null;
		},
		name: () => n.get().name,
		state: () => JSON.stringify(i.keys()),
		restore: t.internal.restore,
		valueMissing: () => n.get().required && i.keys().length === 0,
		message: () => De("select"),
		anchor: t.internal.controlElement,
		focus: t.focus,
		reset: t.internal.reset,
		disabled: t.internal.setFormDisabled,
		subscribe: n.subscribe
	}), o = () => {};
	queueMicrotask(() => {
		let n = t.internal.controlElement();
		n && (o = je(e, n));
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
				style: Ee
			};
		},
		bind: (e, { api: t, store: n }) => Te(e, {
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
			disabled: W(e) ? "" : void 0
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
		bind: (e, { api: t, props: n }) => t.internal.selection.isSelected(n.item) ? j(e) : void 0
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
		attrs: (e, { id: t, props: n }) => ({ id: `${t}-group-${O(n.group)}` }),
		bind: (e, { store: t, props: r }) => n(t, "groupLabels", r.group)
	};
}
function Ht() {
	return {
		state: (e) => ({ open: e.open }),
		attrs: (e) => ({
			"aria-hidden": "true",
			...H(e.open)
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
		let l = o.trim() ? he(r, o, a()) : [], u = l.length ? {
			segments: ee(r, l),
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
var qt = (e) => !!e && B(e) && C(e) === "virtual", Jt = 500;
function Yt({ store: e, query: t, count: n, loading: r, shown: i, silent: a, announcement: o }) {
	let s, c = t(), l = r(), u = !1, d = () => {
		if (s = void 0, !i() || a() || !t().trim()) return;
		let e = {
			type: "results",
			count: n(),
			query: t(),
			loading: r()
		}, c = (o() ?? Ut)(e);
		c && Fe(c), u = e.loading;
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
	return t.startsWith("\0") ? `${e}-${t.slice(1).replace(/[^\w-]/g, "-")}` : `${e}-option-${O(t)}`;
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
	b(() => s && n.set({ settled: !0 }));
	let c = i.loadMore.bind(e), l = i.presentation.bind(e, {
		snapPoints: a.snapPoints,
		anchor: () => r(e, i.contentProps(t).anchor, () => o?.() || a.anchor()),
		position: () => {
			let e = i.contentProps(t), n = o?.() ? {
				...e,
				side: "bottom",
				align: "start",
				sideOffset: 0
			} : e;
			return h(n, { align: "start" }, i.arrowElement());
		},
		rendered: (e) => w(a.part, e),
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
		if (i.multiple || i.readOnly || W(i)) return !1;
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
		})) : Ce(n) && n.key !== " " && (s(), d(n) && n.preventDefault());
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
		Ce(t) && y(t, r);
	}
	function h(n) {
		if (Le(n)) return;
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
		}, l = Ie(window, "pointerup", (e) => {
			l();
			let r = e.composedPath()[0];
			if (ae(n, r) || (u = !1), !s) return;
			let i = performance.now() - c.time >= rn, o = Math.hypot(e.clientX - c.x, e.clientY - c.y) > an;
			if (!i && !o || ae(n, r)) return;
			let d = ie(r, "[role=\"option\"]"), f = d && t.entries().find((e) => t.element(e.key) === d);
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
	return e.key === "PageUp" || !t && e.key === "Home" ? "first" : e.key === "PageDown" || !t && e.key === "End" ? "last" : nt(e, { apple: te() });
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
		listing: bt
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
	let { id: t, store: n, options: r, element: a } = e;
	ge(e, ["highlighted", "prepared"], (e) => e ? void 0 : {
		highlighted: null,
		prepared: !0
	});
	let o = y(e), s = "selected", l, u = "imperative", d = !1, f = (e) => He(e, r().itemToValue), p = () => a("trigger"), m = (e) => p()?.focus(e), h = () => k.element() ?? a("content"), g = () => a("input"), _ = () => X(n.get()), x = () => {
		let { searchable: e, mounted: t, query: r } = n.get();
		return e && t ? r : "";
	}, S = Xt({
		count: () => C.count(),
		status: () => n.get().status,
		onLoadMore: () => r().onLoadMore
	}), C = et({
		store: n,
		focus: () => _() ? "virtual" : "real",
		items: () => n.get().items,
		emptyItems: () => r().emptyItems,
		showEmpty: () => n.get().searchable && n.get().mounted && !n.get().query.trim(),
		toKey: f,
		filter: () => n.get().searchable ? r().filter ?? "contains" : void 0,
		rank: () => typeof r().filter == "function",
		query: x,
		loop: () => r().loop ?? !0,
		skipDisabled: !0,
		active: () => n.get().open,
		onHighlight: (e, t, n) => r().onHighlight?.(e === null || Qt(e) ? null : C.valueOf(e) ?? null, {
			index: t,
			event: n
		}),
		onLastReached: S.reached,
		container: () => a("list") ?? h(),
		scrollRoot: h,
		onRegister() {
			d || (d = !0, b(() => {
				d = !1, n.set({ mounts: n.get().mounts + 1 });
			}));
		}
	}), w = ot({
		store: n,
		options: r,
		listbox: C,
		toKey: f,
		onDestroy: e.onDestroy
	});
	xt(n, C, {
		entry: (e, t) => w.isSelected(e, t) ? "s" : "",
		inputs: () => [n.get().value]
	});
	let E = {}, D = i(e, {
		preset: c,
		rules: () => ({
			dismiss(e, { event: t, focus: n }) {
				if (e === "focus-out") return p()?.focus({ preventScroll: !0 }), M({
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
				e || (l = void 0, C.resetTyping(), n.set({ highlighted: null }));
			},
			onOpenChangeComplete(e, t) {
				t && (n.set({ focusInList: !1 }), n.get().query && F("", t.reason));
			},
			onShow() {
				n.get().presentation === "sheet" && queueMicrotask(N);
				let e = a("content");
				if (e) return v(e, T(u), () => n.get().virtualFocus ? [p()] : []);
			},
			open(e, t) {
				let { event: r, by: i } = e;
				if (W(n.get())) return;
				s = e.focus ?? "selected";
				let a = qt(r);
				n.set({ focusInList: a }), u = a ? "keyboard" : i ?? de(r), t(u);
			}
		})
	}), { control: O, popup: k } = D.internal, A = D.internal.presentation, { show: j, hide: M } = O;
	function N() {
		let e = C.entries().find((e) => w.isSelected(e.key, e.value)), t = e && C.element(e.key);
		t && Ge(t, h());
	}
	function P() {
		let e = C.entries().filter((e) => !e.pinned && !C.disabled(e)), t = e.find((e) => w.isSelected(e.key, e.value)), r = s === "last" ? e.at(-1) : s === "first" ? e[0] : t ?? e[0];
		return s = "selected", r && C.highlight(r.key, { focus: !1 }), _() ? g() ?? (n.get().virtualFocus ? p() : void 0) ?? h() : r ? C.element(r.key) ?? h() : h();
	}
	function F(e, t, r) {
		if (!o("query", e, {
			reason: t,
			event: r
		})) return !1;
		if (!n.get().open) return !0;
		let i = C.firstEnabled() ?? null;
		return n.get().highlighted !== i && C.highlight(i, {
			focus: !1,
			event: r
		}), !0;
	}
	let I = () => {
		let e = a("root");
		return Pe(e) ? e : a("form-input");
	};
	function L(e, { reason: t = "imperative", event: r } = {}) {
		let i = n.get();
		if (t !== "reset" && (W(i) || i.readOnly)) return !1;
		w.stopRestoring();
		let a = o("value", e, {
			reason: t,
			event: r
		});
		return a && t !== "reset" && t !== "restore" && ke(I()), a;
	}
	function R(e, t) {
		let r = n.get();
		if (Qt(e)) {
			!W(r) && !r.readOnly && E.choose?.(e, t);
			return;
		}
		let i = C.find(e);
		!i || C.disabled(i) || W(r) || r.readOnly || (C.remember(e, i.label, i.value), r.multiple ? L(w.toggled(e, i.value), {
			reason: "item-press",
			event: t
		}) : (L(i.value, {
			reason: "item-press",
			event: t
		}), M({
			reason: "item-press",
			event: t
		})));
	}
	function z() {
		n.get().prepared || n.set({ prepared: !0 });
	}
	let B = on({
		store: n,
		listbox: C,
		selection: w,
		show: j,
		hide: M,
		choose: R,
		setValue: L,
		prepare: z,
		searchElement: g,
		popupKeyDown: (e) => k.keydown(e)
	});
	Yt({
		store: n,
		query: x,
		count: () => C.count(),
		loading: () => n.get().status === "loading",
		shown: () => n.get().open && n.get().searchable,
		silent: () => be(e, "status").length > 0,
		announcement: () => r().announcement
	});
	function V(e) {
		let t = p();
		if (!t || k.opener() === "touch") return null;
		let n = C.entries().find((e) => w.isSelected(e.key, e.value)), r = n && C.element(n.key);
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
	let H = n.get().value;
	return n.subscribe(() => {
		let { value: e, items: t, prepared: i } = n.get();
		e !== H && (H = e, i || t || r().itemToLabel || w.needsItems(!1) && n.set({ prepared: !0 }));
	}), {
		id: t,
		...D,
		getValue: () => n.get().value,
		setValue: (e, { reason: t, event: n } = {}) => L(e, {
			reason: t,
			event: n
		}),
		clear: ({ reason: e, event: t } = {}) => L(w.empty(), {
			reason: e,
			event: t
		}),
		getQuery: () => n.get().query,
		setQuery: (e, { reason: t = "imperative", event: n } = {}) => F(e, t, n),
		focus: () => m(),
		internal: {
			focusTrigger: m,
			options: r,
			listbox: C,
			selection: w,
			hooks: E,
			store: n,
			get icons() {
				return E.icons;
			},
			changeValue: L,
			popup: k,
			presentation: A,
			show: j,
			hide: M,
			choose: R,
			hasValueIcon: () => e.props("value-icon") !== void 0,
			prepare: z,
			initialFocus: P,
			loadMore: S,
			searchElement: g,
			filterQuery: x,
			matchQuery: x,
			matchMode: () => Wt(r().filter ?? "contains"),
			typed: (e) => F(e.target.value, "input-change", e),
			hover(e, t) {
				let { open: r, highlighted: i } = n.get();
				if (t.pointerType === "touch" || !r || C.isItemDisabled(e)) return;
				let a = C.element(e), o = _() || a?.ownerDocument.activeElement === a;
				i === e && o || C.highlight(e, { event: t });
			},
			isEmpty: (e) => (!!e.items || e.settled) && C.count() === 0,
			itemCount: () => C.count(),
			activeDescendant(e) {
				let { highlighted: n } = e;
				if (e.open && !e.focusInList && n !== null && C.element(n)?.isConnected) return $t(t, n);
			},
			alignedAnchor: V,
			triggerElement: p,
			controlElement: p,
			formElement: I,
			onContentKeyDown: B.onContentKeyDown,
			onTriggerKeyDown: B.onTriggerKeyDown,
			pointerPress: B.pointerPress,
			consumePressClick: B.consumePressClick,
			keyOf: f,
			isSelected: w.isSelected,
			labels: w.labels,
			queueLabels: w.queueLabels,
			learnLabels: w.learn,
			serialized: w.keys,
			arrowElement: () => a("arrow"),
			itemProps: (t) => e.props("item", t),
			contentProps: (e) => D.internal.contentProps(e),
			adoptValue: (e) => n.set({ value: e }),
			reset() {
				we(r().value, r().defaultValue) || L(n.get().initial, { reason: "reset" });
			},
			setFormDisabled(e) {
				n.set({ formDisabled: e });
			},
			autofill(e) {
				let t = e.toLowerCase(), r = C.entries().find((e) => e.key.toLowerCase() === t || e.label.toLowerCase() === t);
				r && !n.get().multiple && L(r.value, { reason: "item-press" });
			},
			restore(e) {
				w.restore(e, (e) => o("value", e, { reason: "restore" }));
			}
		}
	};
}
var fn = dn, pn = (e) => J(e.value).length > 0;
function mn(e, t) {
	return {
		open: e.open,
		disabled: W(e) || !!t.disabled,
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
		items: t.internal.listbox.visibleData()?.list ?? Ct,
		status: e.status
	};
}
function _n(e, t, n) {
	if (e.labeled) return { "aria-labelledby": `${t}-label` };
	let r = e.open && e.labeled === !1 ? n.internal.triggerElement() : void 0, i = r && yt(r) || void 0;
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
		bind: (e, { store: t }) => _(t, "labeled")
	}),
	trigger: e({
		role: "combobox",
		focus: "native",
		keys: (e) => e.virtualFocus ? [
			...wt,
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
				...H(e.open),
				...Et(e),
				"data-disabled": r ? "" : void 0
			};
		},
		direct: Oe(["aria-labelledby"]),
		live: U((e, { api: t }) => ({ "aria-activedescendant": e.virtualFocus && !e.searchable ? t.internal.activeDescendant(e) : void 0 })),
		on: {
			keydown: (e, { api: t, el: n }) => t.internal.onTriggerKeyDown(e, n),
			pointerdown(e, { api: t, el: n, props: r, store: i }) {
				e.button !== 0 || e.pointerType === "touch" || r.disabled || W(i.get()) || t.internal.pointerPress(n, e);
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
		bind(e, { api: n, id: r, store: i }) {
			t(i, "labeled"), me(e, (e) => i.set({ pageLocale: e })), !i.get().items && !n.internal.options().itemToLabel && queueMicrotask(() => n.internal.selection.needsItems(n.internal.hasValueIcon()) && n.internal.prepare());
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
				label: it(r, n, oe(e)),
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
				let i = t.internal.selection.labels(), a = i.length ? it(i, r, oe(n.get())) : r.placeholder ?? n.get().placeholder ?? "";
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
		connect: Se,
		state: gn,
		present: (e, { props: t }) => e.mounted || !!t.keepMounted || e.prepared,
		role: (e) => e.listed ? void 0 : "listbox",
		roles: ["listbox"],
		keys: (e) => yn(e) ? [
			...wt,
			"Enter",
			"Tab"
		] : [
			...wt,
			"Home",
			"End",
			"Enter",
			" ",
			"Tab",
			"typeahead"
		],
		attrs: (e, { id: t, api: n }) => ({
			...fe(e, t),
			"aria-multiselectable": !e.listed && e.multiple ? "true" : void 0,
			...e.listed ? void 0 : _n(e, t, n),
			"aria-busy": !e.listed && e.status === "loading" ? "true" : void 0,
			"data-presentation": e.presentation
		}),
		on: { keydown(e, { api: t, el: n }) {
			le(n, e) && t.internal.onContentKeyDown(e);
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
		bind: (e, { store: t }) => _(t, "listed")
	}),
	input: e({
		role: "combobox",
		focus: "native",
		keys: { none: "The content around it handles them as they bubble from the field." },
		state: (e) => ({
			open: e.open,
			disabled: W(e)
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
			disabled: W(e) ? "" : void 0
		}),
		live: U((e, { api: t }) => ({ "aria-activedescendant": t.internal.activeDescendant(e) })),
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
		selects: g({
			highlighted: ({ key: e }) => [e],
			listing: ({ key: e }) => [e],
			...vn
		}),
		state: (e, { key: t, props: n, api: r }) => hn(e, t, n, r),
		attrs: (e, { id: t, key: n, props: r, api: i }) => {
			let { selected: a, disabled: o } = hn(e, n, r, i);
			return {
				id: `${t}-option-${O(n)}`,
				tabindex: "-1",
				"aria-selected": String(a),
				"aria-disabled": o ? "true" : void 0,
				...Ot(r.index, i.internal.listbox),
				hidden: i.internal.listbox.matches(n, r) ? void 0 : "",
				"data-selected": a ? "" : void 0,
				"data-disabled": o ? "" : void 0
			};
		},
		direct: Oe(["hidden"]),
		live: U((e, { key: t }) => ({ "data-highlighted": e.highlighted === t ? "" : void 0 })),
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
			disabled: W(e) ? "" : void 0,
			"data-disabled": Tt(e) ? "" : void 0
		}),
		press({ api: e }) {
			e.internal.focusTrigger({ preventScroll: !0 }), e.clear({ reason: "clear-press" });
		}
	}),
	arrow: e(Ht()),
	"form-input": e(Rt("form-input")),
	"value-input": e(zt())
}), Z = /* @__PURE__ */ S({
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
		filter: tt(["contains", "startsWith"], "contains"),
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
		modal: u,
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
}), xn = /* @__PURE__ */ e(Re(), 1), Q = ze();
function Sn({ handle: e }) {
	return k(e, "form-input", {}, { render: ({ value: t, ...n }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("textarea", {
		...n,
		defaultValue: t
	}), e.state.multiple && M(e, () => e.api.internal.serialized()).map((t) => {
		let { value: n, ...r } = R(e, "value-input", {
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
var $ = F(Z, {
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
	return N(Z);
}
function En({ children: e, container: t, ...n }) {
	let r = Ae(), i = A(Z, {
		...n,
		name: n.name ?? r?.name,
		disabled: n.disabled || r?.disabled
	});
	ve(n.controller, i), m(i.api.internal, e, Rn);
	let o = l(e, Nn), [c, u] = s(!!n.items && !o), d = c || o;
	return /* @__PURE__ */ (0, Q.jsx)(z, {
		handle: i,
		children: /* @__PURE__ */ (0, Q.jsxs)(wn.Provider, {
			value: t,
			children: [
				/* @__PURE__ */ (0, Q.jsx)(a, {
					value: u,
					children: e
				}),
				/* @__PURE__ */ (0, Q.jsx)(a, {
					value: null,
					children: n.items && !d && /* @__PURE__ */ (0, Q.jsx)(Nn, {})
				}),
				/* @__PURE__ */ (0, Q.jsx)(Sn, { handle: i })
			]
		})
	});
}
var Dn = $.Label;
function On({ disabled: e, controller: t, render: n, ...r }) {
	let i = Ae(r);
	return /* @__PURE__ */ (0, Q.jsx)(xe, {
		primitive: Z,
		controller: t,
		fallback: () => P("button", {
			type: "button",
			disabled: e,
			...r
		}, Ne(i, "button", n), {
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
		render: Ne(e, "button", n)
	};
	return k(Z, "trigger", {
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
	return V(Z) ? /* @__PURE__ */ (0, Q.jsx)(Mn, {
		part: {
			placeholder: e,
			maxLabels: t,
			getMoreLabel: n
		},
		render: r,
		props: a,
		children: i
	}) : P("span", {
		...a,
		children: i ?? e ?? null
	}, r, An);
}
function Mn({ part: e, render: t, props: n, children: r }) {
	let i = Tn(), { placeholder: a } = e, o = (e) => typeof r == "function" ? r(e) : r ?? (e.placeholder ? a ?? i.state.placeholder ?? null : e.label);
	return k(i, "value", e, {
		...n,
		children: o,
		render: t
	}, "span");
}
function Nn({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: s, alignItemWithTrigger: c, keepMounted: l, container: u, render: d, children: f, ...p }) {
	o();
	let m = Tn(), h = ue(pe(u, wn)), g = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: i,
		arrowPadding: a,
		anchor: s,
		alignItemWithTrigger: c,
		keepMounted: l
	}, _ = (e) => typeof f == "function" ? f(e) : f ?? (e.items && m.state.items && /* @__PURE__ */ (0, Q.jsx)(Hn, { items: e.items })), v = k(m, "content", g, {
		...p,
		children: _,
		render: ye(m, d)
	});
	return v && _e(v, h);
}
function Pn({ children: e = Fn, ...t }) {
	return k(Z, "list", {}, {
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
	let u = f({
		matchWidth: !0,
		tempo: c
	}), m = n === void 0 ? {} : { value: n }, h = r === void 0 ? {} : { defaultValue: r };
	return /* @__PURE__ */ (0, Q.jsxs)(En, {
		...m,
		...h,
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
					/* @__PURE__ */ (0, Q.jsx)(p, { popup: u }),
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
			children: [/* @__PURE__ */ (0, Q.jsx)(d, { popup: u }), /* @__PURE__ */ (0, Q.jsx)(Pn, {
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
