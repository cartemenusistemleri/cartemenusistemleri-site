import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { a as t, c as n, n as r, s as i, u as a } from "./modal-attribute-sNpmugpF.js";
import { A as o, C as s, H as c, K as l, M as u, O as d, U as f, d as p, f as m, g as h, i as g, j as _, l as v, m as y, n as b, s as x, t as S, u as C } from "./use-primitive-pI7agA-m.js";
import { i as w, n as T } from "./collection-Hh-JWlD_.js";
import { a as E, c as D, l as O, n as k, o as A, r as ee, s as j, t as te, u as M } from "./typeahead-CeS_XskI.js";
import { N, O as P, a as F, b as I, f as ne, i as L, k as R, l as re, n as ie, o as ae, p as oe, r as se, s as ce, t as le, x as ue } from "./popup-mHmygy36.js";
import { c as de, d as fe, l as pe, r as me, t as he, u as ge } from "./glass-popup-_iZbIfPc.js";
import { a as z, c as _e, h as ve, o as B, p as ye, t as be, u as xe } from "./presence-j-JhlKVp.js";
import { a as Se, c as Ce, f as we, i as Te, n as Ee, o as De, r as Oe, s as V, u as ke } from "./form-BLe_4HxQ.js";
import { t as Ae } from "./announce-Zqa_XIYq.js";
import { n as je, t as Me } from "./events-BMltcvYJ.js";
import { n as Ne } from "./selects-CC7cn8qJ.js";
import { a as H, i as Pe, n as Fe, t as Ie } from "./field-context-Du-HJoN6.js";
import { n as Le, t as Re } from "./jsx-runtime-CeLZwjoV.js";
import { a as ze, i as Be, n as Ve, r as He, t as Ue } from "./children-D-xVt2rq.js";
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-engine.js
function We(e, t) {
	if (e == null) return "";
	if (t) return t(e);
	if (typeof e == "string") return e;
	if (typeof e == "object") {
		let t = e.value ?? e.id;
		if (t != null && typeof t != "object") return String(t);
	}
	return String(e);
}
function U(e) {
	return typeof e == "string" ? {
		value: e,
		label: e
	} : e;
}
var W = (e) => typeof e == "object" && "type" in e && e.type === "group", G = (e) => typeof e == "object" && "type" in e && e.type === "separator";
function Ge(e, t) {
	let n = [];
	return e.forEach((e, r) => {
		if (!G(e)) {
			if (W(e)) for (let i of e.items) n.push(Ke(U(i), t, `group-${r}`));
			else n.push(Ke(U(e), t));
		}
	}), n;
}
function Ke(e, t, n) {
	return {
		key: t(e.value),
		value: e.value,
		label: e.label,
		keywords: e.keywords,
		disabled: !!e.disabled,
		group: n
	};
}
function qe(e, t) {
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
function Je(e, t) {
	let { store: n } = e, r = typeof e.focus == "function" ? e.focus : () => e.focus, i = f(), a = /* @__PURE__ */ new Map(), o = te(), s = /* @__PURE__ */ new Set(), c, u, d, p, m = 0, h = 0, g = (t, n) => {
		if (n?.data === t) return n;
		let r = Ge(t, e.toKey);
		return {
			data: t,
			flat: r,
			byKey: new Map(r.map((e) => [e.key, e]))
		};
	};
	function _() {
		let t = e.items();
		if (t) return c = g(t, c);
	}
	function v() {
		let t = e.emptyItems?.();
		return t && (u = g(t, u));
	}
	function y() {
		if (e.items() && (e.showEmpty?.() ?? !e.query().trim())) return v();
	}
	function b(e) {
		return _()?.byKey.get(e) ?? v()?.byKey.get(e);
	}
	function x() {
		let n = y() ?? _();
		if (!n) return;
		let r = e.query(), i = e.filter(), a = e.rank?.() ?? !1;
		if (d?.data !== n.data || d.query !== r || d.filter !== i || d.rank !== a) {
			let o = t.data(n.data, r, i, { rank: a });
			d = {
				data: n.data,
				query: r,
				filter: i,
				rank: a,
				list: o,
				flat: Ge(o, e.toKey)
			};
		}
		return d;
	}
	function S(e, t) {
		let n = t.meta(), r = n.label ?? ee(t.el);
		if (n.pinned) return r;
		let i = a.get(e);
		return i?.label !== r && (a.set(e, {
			...i,
			label: r,
			value: n.value
		}), m++), r;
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
	let w = /* @__PURE__ */ new Map(), E = (e, t) => !!_() || O(e, t);
	function D(e, t) {
		return w.set(e, t), E(e, t);
	}
	function O(n, r) {
		let o = i.get(n), s = r.label ?? (o ? S(n, o) : a.get(n)?.label) ?? (typeof r.value == "string" ? r.value : "");
		return t.matches({
			value: r.value,
			label: s,
			keywords: r.keywords
		}, e.query(), e.filter());
	}
	function k(e) {
		if (!s.size) return e;
		let t = e.length ? i.get(e[0].key)?.el : void 0, n = [], r = [];
		for (let e of s) {
			let a = i.get(e);
			a?.el.isConnected && (t?.isConnected && l(a.el, t) ? n : r).push(C(e, a));
		}
		return n.length || r.length ? [
			...n,
			...e,
			...r
		] : e;
	}
	function A() {
		let t = i.list(), n = e.query(), r = e.filter();
		if (p?.order === t && p.query === n && p.filter === r && p.version === m) return p.list;
		let a = t.map((e) => C(e.key, e)).filter((e, n) => t[n].meta().pinned || O(e.key, e));
		return p = {
			order: t,
			query: n,
			filter: r,
			version: m,
			list: a
		}, a;
	}
	function j() {
		let e = x();
		return e ? k(e.flat) : A();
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
		r() === "real" && n && e.active() && t.focus({ preventScroll: !0 }), e.keepInView?.() !== !1 && qe(t, (e.scrollRoot ?? e.container)?.());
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
	function L(e, t) {
		let n = j().filter((e) => !e.pinned), r = o(e, n.map((e) => M(e) ? "" : e.label), n.findIndex((e) => e.key === t));
		return r === -1 ? void 0 : n[r];
	}
	function R(e) {
		let t = e.ownerDocument;
		return !t.activeElement || t.activeElement === t.body;
	}
	let re = typeof MutationObserver > "u" ? void 0 : new MutationObserver(ie);
	function ie() {
		let e = n.get().highlighted, t = e === null ? void 0 : i.get(e)?.el;
		t?.isConnected && R(t) && P(t, !0);
	}
	function ae(t, i) {
		let a = () => n.get().highlighted === t && e.active();
		r() === "real" && a() && i.ownerDocument.activeElement !== i && queueMicrotask(() => {
			a() && i.isConnected && P(i, !0);
		});
	}
	function oe(t, n, r) {
		h++;
		let o = {
			key: t,
			el: n,
			meta: r
		}, c = i.add(o), l = r();
		if (l.pinned) s.add(t);
		else {
			let e = a.get(t);
			l.label !== void 0 && e?.label !== l.label && m++, a.set(t, {
				...e,
				label: l.label ?? e?.label ?? "",
				value: l.value,
				keywords: l.keywords,
				group: l.group
			});
		}
		return queueMicrotask(() => {
			i.get(t) === o && o.el.isConnected && (S(t, o), o.el.parentNode && re?.observe(o.el.parentNode, { childList: !0 }));
		}), e.onRegister?.(t), ae(t, n), () => {
			i.get(t) === o && (c(), h++, s.delete(t), i.size() || re?.disconnect(), e.onRegister?.(t), queueMicrotask(() => se(t, n)));
		};
	}
	function se(t, a) {
		i.get(t) || b(t) || n.get().highlighted !== t || (n.set({ highlighted: null }), e.onHighlight?.(null, -1), r() === "real" && e.active() && R(a) && e.container?.()?.focus({ preventScroll: !0 }));
	}
	return {
		entries: j,
		visibleData: x,
		dataItems: () => _()?.flat,
		find: N,
		disabled: M,
		isItemDisabled: (e) => !!N(e)?.disabled,
		highlight: F,
		move: ne,
		stepKey: I,
		firstEnabled: () => j().find((e) => !e.pinned && !M(e))?.key,
		search: L,
		register: oe,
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
		matches: D,
		listing(t) {
			let n = {}, r, o = !_() && e.query().trim() ? new Set(A().map((e) => e.key)) : void 0, s = (e, a, s) => {
				if (typeof n[e] == "string") return;
				let c = i.get(e), l = s ? a : c?.meta() ?? a, u = !o || o.has(e) || !c?.el.isConnected && O(e, l) ? "" : "-";
				l.index !== void 0 && (u += r ??= j().length), t && (u += t(e, l.value)), n[e] = u;
			};
			for (let [e, t] of w) s(e, t, !0);
			for (let [e, t] of a) s(e, t, !1);
			for (let e of _()?.flat ?? []) s(e.key, e, !1);
			for (let e of v()?.flat ?? []) s(e.key, e, !1);
			return n;
		},
		listingInputs: () => [
			e.items() ? s.size : h,
			e.items() ? 0 : m,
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
			return _() ? !0 : i.list().some((t) => t.meta().group === e && O(t.key, t.meta()));
		},
		element: (e) => i.get(e)?.el,
		labelsVersion: () => m,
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
			}), m++);
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox.js
function Ye(e, t, n) {
	let r = E(t.trim());
	if (!r) return !0;
	let i = E(e);
	return n === "startsWith" ? i.startsWith(r, A(i)) : i.includes(r);
}
function K(e, t, n) {
	if (n === !1 || n === void 0 || !t.trim()) return 1;
	if (typeof n == "function") {
		let r = n(e, t);
		return typeof r == "number" ? Math.max(0, r) : +!!r;
	}
	return +!![e.label, ...e.keywords ?? []].some((e) => Ye(e, t, n));
}
function q(e, t, n) {
	return K(e, t, n) > 0;
}
function Xe(e, t, n, { rank: r = !1 } = {}) {
	if (n === !1 || n === void 0 || !t.trim()) return e;
	if (r) return Qe(e, t, n);
	let i = [], a, o = (e) => {
		a && i.length && i.push(a), a = void 0, i.push(e);
	};
	for (let r of e) if (G(r)) a = r;
	else if (W(r)) {
		let e = r.items.filter((e) => q(U(e), t, n));
		e.length && o({
			...r,
			items: e
		});
	} else q(U(r), t, n) && o(r);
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
		if (G(r)) {
			i = r;
			continue;
		}
		if (W(r)) {
			let e = [];
			for (let i of r.items) {
				let r = K(U(i), t, n);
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
		let e = K(U(r), t, n);
		e > 0 && a(r, e);
	}
	let o = [...r].sort(Ze);
	return o.some((e, t) => e !== r[t]) ? o.map((e) => e.entry) : r.flatMap((e) => e.separator ? [e.separator, e.entry] : [e.entry]);
}
var $e = {
	data: Xe,
	matches: q
};
function et(e) {
	return Je(e, $e);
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
var at = (e, t) => Array.isArray(t) ? d(e.values, t) : e.value === t;
function ot(e) {
	let { store: t, options: n, listbox: r, toKey: i, onDestroy: a } = e, o, s = !1, c = !1, l = [], u, f, p = !1;
	a(h), _({ store: t }, ["value", "initial"], (e, t, n) => {
		if (e.multiple === void 0 || e.multiple === t.multiple) return;
		let r = (t) => e.multiple ? J(t) : Array.isArray(t) ? t[0] ?? null : t;
		return {
			initial: r(t.initial),
			...n.value === void 0 && { value: r(t.value) }
		};
	});
	function m(e) {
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
	function h() {
		f?.(), f = u = void 0;
	}
	function g() {
		let e = u;
		if (!e) return;
		if (t.get().value !== e.value) return h();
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
			let l = {
				value: c,
				keys: o
			};
			if (u = l, n(c), u !== l) return;
			let p = t.get().value;
			if (!d(p, c)) return h();
			u = {
				value: p,
				keys: o
			}, f = t.subscribe(g);
		},
		stopRestoring: h,
		isFilling: () => p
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
	u({ store: e }, ["listing"], (e) => {
		let i = [...t.listingInputs(), ...n?.inputs() ?? []];
		if (!r || !d(i, r.inputs)) {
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
], Tt = (e) => V(e) || e.readOnly, Et = (e) => ({
	"data-disabled": V(e) ? "" : void 0,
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
var Mt = (e, t, n) => e.groupLabels.includes(n) ? `${t}-group-${z(n)}` : void 0;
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
			...B(e.open)
		}),
		bind: (t, n) => Lt(t, n, { focusOnSelfClick: e })
	};
}
function Lt(e, { api: t, store: n }, { focusOnSelfClick: r }) {
	let { selection: i } = t.internal, a = Ee(e, {
		value: () => {
			let e = i.keys();
			return n.get().multiple ? e : e[0] ?? null;
		},
		name: () => n.get().name,
		state: () => JSON.stringify(i.keys()),
		restore: t.internal.restore,
		valueMissing: () => n.get().required && i.keys().length === 0,
		message: () => ke("select"),
		anchor: t.internal.controlElement,
		focus: t.focus,
		reset: t.internal.reset,
		disabled: t.internal.setFormDisabled,
		subscribe: n.subscribe
	}), o = () => {};
	queueMicrotask(() => {
		let n = t.internal.controlElement();
		n && (o = Ce(e, n));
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
				style: De
			};
		},
		bind: (e, { api: t, store: n }) => Oe(e, {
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
			disabled: V(e) ? "" : void 0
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
		bind: (e, { api: t, props: n }) => t.internal.selection.isSelected(n.item) ? be(e) : void 0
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
		attrs: (e, { id: t, props: n }) => ({ id: `${t}-group-${z(n.group)}` }),
		bind: (e, { store: t, props: n }) => ge(t, "groupLabels", n.group)
	};
}
function Ht() {
	return {
		state: (e) => ({ open: e.open }),
		attrs: (e) => ({
			"aria-hidden": "true",
			...B(e.open)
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
		let l = o.trim() ? j(r, o, a()) : [], u = l.length ? {
			segments: D(r, l),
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
var qt = (e) => !!e && c(e) && ye(e) === "virtual", Jt = 500;
function Yt({ store: e, query: t, count: n, loading: r, shown: i, silent: a, announcement: o }) {
	let s, c = t(), l = r(), u = !1, d = () => {
		if (s = void 0, !i() || a() || !t().trim()) return;
		let e = {
			type: "results",
			count: n(),
			query: t(),
			loading: r()
		}, c = (o() ?? Ut)(e);
		c && Ae(c), u = e.loading;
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
	return t.startsWith("\0") ? `${e}-${t.slice(1).replace(/[^\w-]/g, "-")}` : `${e}-option-${z(t)}`;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/press-keeps-focus.js
var en = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])";
function tn(e, { el: t }) {
	let n = e.target.closest(en);
	(!n || n.contains(t ?? null)) && e.preventDefault();
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-popup.js
function nn(e, t, r, a, c) {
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
var rn = 200, an = 4;
function on({ store: e, listbox: t, selection: n, show: r, hide: i, choose: a, setValue: o, prepare: s, searchElement: c, popupKeyDown: l }) {
	let u = !1;
	function d(r) {
		let i = e.get();
		if (i.multiple || i.readOnly || V(i)) return !1;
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
		})) : k(n) && n.key !== " " && (s(), d(n) && n.preventDefault());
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
		k(t) && y(t, r);
	}
	function h(n) {
		if (Me(n)) return;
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
		}, l = je(window, "pointerup", (e) => {
			l();
			let r = e.composedPath()[0];
			if (R(n, r) || (u = !1), !s) return;
			let i = performance.now() - c.time >= rn, o = Math.hypot(e.clientX - c.x, e.clientY - c.y) > an;
			if (!i && !o || R(n, r)) return;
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
	return e.key === "PageUp" || !t && e.key === "Home" ? "first" : e.key === "PageDown" || !t && e.key === "End" ? "last" : nt(e, { apple: N() });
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
	let { id: n, store: r, options: i, element: s } = e;
	re(e, ["highlighted", "prepared"], (e) => e ? void 0 : {
		highlighted: null,
		prepared: !0
	});
	let c = _e(e), l = "selected", u, d = "imperative", f = !1, p = (e) => We(e, i().itemToValue), m = () => s("trigger"), h = (e) => m()?.focus(e), g = () => E.element() ?? s("content"), _ = () => s("input"), v = () => X(r.get()), y = () => {
		let { searchable: e, mounted: t, query: n } = r.get();
		return e && t ? n : "";
	}, b = Xt({
		count: () => x.count(),
		status: () => r.get().status,
		onLoadMore: () => i().onLoadMore
	}), x = et({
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
		container: () => s("list") ?? g(),
		scrollRoot: g,
		onRegister() {
			f || (f = !0, o(() => {
				f = !1, r.set({ mounts: r.get().mounts + 1 });
			}));
		}
	}), S = ot({
		store: r,
		options: i,
		listbox: x,
		toKey: p,
		onDestroy: e.onDestroy
	});
	xt(r, x, {
		entry: (e, t) => S.isSelected(e, t) ? "s" : "",
		inputs: () => [r.get().value]
	});
	let C = {}, w = a(e, {
		preset: t,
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
				e || (u = void 0, x.resetTyping(), r.set({ highlighted: null }));
			},
			onOpenChangeComplete(e, t) {
				t && (r.set({ focusInList: !1 }), r.get().query && j("", t.reason));
			},
			onShow() {
				r.get().presentation === "sheet" && queueMicrotask(A);
				let e = s("content");
				if (e) return ve(e, xe(d), () => r.get().virtualFocus ? [m()] : []);
			},
			open(e, t) {
				let { event: n, by: i } = e;
				if (V(r.get())) return;
				l = e.focus ?? "selected";
				let a = qt(n);
				r.set({ focusInList: a }), d = a ? "keyboard" : i ?? ne(n), t(d);
			}
		})
	}), { control: T, popup: E } = w.internal, D = w.internal.presentation, { show: O, hide: k } = T;
	function A() {
		let e = x.entries().find((e) => S.isSelected(e.key, e.value)), t = e && x.element(e.key);
		t && qe(t, g());
	}
	function ee() {
		let e = x.entries().filter((e) => !e.pinned && !x.disabled(e)), t = e.find((e) => S.isSelected(e.key, e.value)), n = l === "last" ? e.at(-1) : l === "first" ? e[0] : t ?? e[0];
		return l = "selected", n && x.highlight(n.key, { focus: !1 }), v() ? _() ?? (r.get().virtualFocus ? m() : void 0) ?? g() : n ? x.element(n.key) ?? g() : g();
	}
	function j(e, t, n) {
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
	let te = () => {
		let e = s("root");
		return Se(e) ? e : s("form-input");
	};
	function M(e, { reason: t = "imperative", event: n } = {}) {
		let i = r.get();
		if (t !== "reset" && (V(i) || i.readOnly)) return !1;
		S.stopRestoring();
		let a = c("value", e, {
			reason: t,
			event: n
		});
		return a && t !== "reset" && t !== "restore" && Te(te()), a;
	}
	function N(e, t) {
		let n = r.get();
		if (Qt(e)) {
			!V(n) && !n.readOnly && C.choose?.(e, t);
			return;
		}
		let i = x.find(e);
		!i || x.disabled(i) || V(n) || n.readOnly || (x.remember(e, i.label, i.value), n.multiple ? M(S.toggled(e, i.value), {
			reason: "item-press",
			event: t
		}) : (M(i.value, {
			reason: "item-press",
			event: t
		}), k({
			reason: "item-press",
			event: t
		})));
	}
	function P() {
		r.get().prepared || r.set({ prepared: !0 });
	}
	let F = on({
		store: r,
		listbox: x,
		selection: S,
		show: O,
		hide: k,
		choose: N,
		setValue: M,
		prepare: P,
		searchElement: _,
		popupKeyDown: (e) => E.keydown(e)
	});
	Yt({
		store: r,
		query: y,
		count: () => x.count(),
		loading: () => r.get().status === "loading",
		shown: () => r.get().open && r.get().searchable,
		silent: () => ce(e, "status").length > 0,
		announcement: () => i().announcement
	});
	function I(e) {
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
		setQuery: (e, { reason: t = "imperative", event: n } = {}) => j(e, t, n),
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
			presentation: D,
			show: O,
			hide: k,
			choose: N,
			hasValueIcon: () => e.props("value-icon") !== void 0,
			prepare: P,
			initialFocus: ee,
			loadMore: b,
			searchElement: _,
			filterQuery: y,
			matchQuery: y,
			matchMode: () => Wt(i().filter ?? "contains"),
			typed: (e) => j(e.target.value, "input-change", e),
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
				if (e.open && !e.focusInList && t !== null && x.element(t)?.isConnected) return $t(n, t);
			},
			alignedAnchor: I,
			triggerElement: m,
			controlElement: m,
			formElement: te,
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
				we(i().value, i().defaultValue) || M(r.get().initial, { reason: "reset" });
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
var fn = dn, pn = (e) => J(e.value).length > 0;
function mn(e, t) {
	return {
		open: e.open,
		disabled: V(e) || !!t.disabled,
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
		bind: (e, { store: t }) => pe(t, "labeled")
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
				...B(e.open),
				...Et(e),
				"data-disabled": r ? "" : void 0
			};
		},
		direct: Pe(["aria-labelledby"]),
		live: H((e, { api: t }) => ({ "aria-activedescendant": e.virtualFocus && !e.searchable ? t.internal.activeDescendant(e) : void 0 })),
		on: {
			keydown: (e, { api: t, el: n }) => t.internal.onTriggerKeyDown(e, n),
			pointerdown(e, { api: t, el: n, props: r, store: i }) {
				e.button !== 0 || e.pointerType === "touch" || r.disabled || V(i.get()) || t.internal.pointerPress(n, e);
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
			fe(r, "labeled"), O(e, (e) => r.set({ pageLocale: e })), !r.get().items && !t.internal.options().itemToLabel && queueMicrotask(() => t.internal.selection.needsItems(t.internal.hasValueIcon()) && t.internal.prepare());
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
				label: it(r, n, M(e)),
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
				let i = t.internal.selection.labels(), a = i.length ? it(i, r, M(n.get())) : r.placeholder ?? n.get().placeholder ?? "";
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
		connect: ue,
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
			...oe(e, t),
			"aria-multiselectable": !e.listed && e.multiple ? "true" : void 0,
			...e.listed ? void 0 : _n(e, t, n),
			"aria-busy": !e.listed && e.status === "loading" ? "true" : void 0,
			"data-presentation": e.presentation
		}),
		on: { keydown(e, { api: t, el: n }) {
			I(n, e) && t.internal.onContentKeyDown(e);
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
		bind: (e, { store: t }) => pe(t, "listed")
	}),
	input: e({
		role: "combobox",
		focus: "native",
		keys: { none: "The content around it handles them as they bubble from the field." },
		state: (e) => ({
			open: e.open,
			disabled: V(e)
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
			disabled: V(e) ? "" : void 0
		}),
		live: H((e, { api: t }) => ({ "aria-activedescendant": t.internal.activeDescendant(e) })),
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
		selects: Ne({
			highlighted: ({ key: e }) => [e],
			listing: ({ key: e }) => [e],
			...vn
		}),
		state: (e, { key: t, props: n, api: r }) => hn(e, t, n, r),
		attrs: (e, { id: t, key: n, props: r, api: i }) => {
			let { selected: a, disabled: o } = hn(e, n, r, i);
			return {
				id: `${t}-option-${z(n)}`,
				tabindex: "-1",
				"aria-selected": String(a),
				"aria-disabled": o ? "true" : void 0,
				...Ot(r.index, i.internal.listbox),
				hidden: i.internal.listbox.matches(n, r) ? void 0 : "",
				"data-selected": a ? "" : void 0,
				"data-disabled": o ? "" : void 0
			};
		},
		direct: Pe(["hidden"]),
		live: H((e, { key: t }) => ({ "data-highlighted": e.highlighted === t ? "" : void 0 })),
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
			disabled: V(e) ? "" : void 0,
			"data-disabled": Tt(e) ? "" : void 0
		}),
		press({ api: e }) {
			e.internal.focusTrigger({ preventScroll: !0 }), e.clear({ reason: "clear-press" });
		}
	}),
	arrow: e(Ht()),
	"form-input": e(Rt("form-input")),
	"value-input": e(zt())
}), Z = /* @__PURE__ */ h({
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
}), xn = /* @__PURE__ */ e(Le(), 1), Q = Re();
function Sn({ handle: e }) {
	return p(e, "form-input", {}, { render: ({ value: t, ...n }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("textarea", {
		...n,
		defaultValue: t
	}), e.state.multiple && g(e, () => e.api.internal.serialized()).map((t) => {
		let { value: n, ...r } = x(e, "value-input", {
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
var $ = b(Z, {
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
	return v(Z);
}
function En({ children: e, container: t, ...n }) {
	let r = Fe(), i = m(Z, {
		...n,
		name: n.name ?? r?.name,
		disabled: n.disabled || r?.disabled
	});
	ae(n.controller, i), He(i.api.internal, e, Rn);
	let a = Ve(e, Nn), [o, s] = ze(!!n.items && !a), c = o || a;
	return /* @__PURE__ */ (0, Q.jsx)(S, {
		handle: i,
		children: /* @__PURE__ */ (0, Q.jsxs)(wn.Provider, {
			value: t,
			children: [
				/* @__PURE__ */ (0, Q.jsx)(Ue, {
					value: s,
					children: e
				}),
				/* @__PURE__ */ (0, Q.jsx)(Ue, {
					value: null,
					children: n.items && !c && /* @__PURE__ */ (0, Q.jsx)(Nn, {})
				}),
				/* @__PURE__ */ (0, Q.jsx)(Sn, { handle: i })
			]
		})
	});
}
var Dn = $.Label;
function On({ disabled: e, controller: t, render: n, ...r }) {
	let i = Fe(r);
	return /* @__PURE__ */ (0, Q.jsx)(le, {
		primitive: Z,
		controller: t,
		fallback: () => y("button", {
			type: "button",
			disabled: e,
			...r
		}, Ie(i, "button", n), {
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
		render: Ie(e, "button", n)
	};
	return p(Z, "trigger", {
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
	return C(Z) ? /* @__PURE__ */ (0, Q.jsx)(Mn, {
		part: {
			placeholder: e,
			maxLabels: t,
			getMoreLabel: n
		},
		render: r,
		props: a,
		children: i
	}) : y("span", {
		...a,
		children: i ?? e ?? null
	}, r, An);
}
function Mn({ part: e, render: t, props: n, children: r }) {
	let i = Tn(), { placeholder: a } = e, o = (e) => typeof r == "function" ? r(e) : r ?? (e.placeholder ? a ?? i.state.placeholder ?? null : e.label);
	return p(i, "value", e, {
		...n,
		children: o,
		render: t
	}, "span");
}
function Nn({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, alignItemWithTrigger: s, keepMounted: c, container: l, render: u, children: d, ...f }) {
	Be();
	let m = Tn(), h = F(L(l, wn)), g = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: i,
		arrowPadding: a,
		anchor: o,
		alignItemWithTrigger: s,
		keepMounted: c
	}, _ = (e) => typeof d == "function" ? d(e) : d ?? (e.items && m.state.items && /* @__PURE__ */ (0, Q.jsx)(Hn, { items: e.items })), v = p(m, "content", g, {
		...f,
		children: _,
		render: se(m, u)
	});
	return v && ie(v, h);
}
function Pn({ children: e = Fn, ...t }) {
	return p(Z, "list", {}, {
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
	let u = de({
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
					/* @__PURE__ */ (0, Q.jsx)(he, { popup: u }),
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
			children: [/* @__PURE__ */ (0, Q.jsx)(me, { popup: u }), /* @__PURE__ */ (0, Q.jsx)(Pn, {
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
