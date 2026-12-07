import { Z as e, tt as t } from "./use-primitive-BNPjnd12.js";
import { B as n, L as r, P as i, R as a, S as o, V as s, g as c, x as l, y as u } from "./popup-RwDytneV.js";
import { n as d, t as f } from "./events-BMltcvYJ.js";
import { t as p } from "./env-DFdBg4kd.js";
// node_modules/@ui-sdk/core/dist/foundation/platform/button.js
function m(e) {
	return e.tagName === "BUTTON" ? "button" : e.matches("a[href]") ? "link" : "other";
}
function h(e) {
	return {
		role: (t, n) => e(t, n) === "other" ? "button" : void 0,
		roles: ["button"]
	};
}
function g(e, t) {
	let n = e === "button", r = e === "unknown", i = n || r, a = t.disabled && !t.focusable, o = a && !i ? "-1" : e === "other" ? "0" : void 0;
	return {
		type: i ? t.type : void 0,
		disabled: i && a ? "" : void 0,
		"aria-disabled": t.disabled && (r || !(n && a)) ? "true" : void 0,
		tabindex: t.tabindex ?? o
	};
}
function _(n, r) {
	t(n) ? e("keyboard", () => r.click()) : r.click();
}
function v(e, t) {
	e.target === t && m(t) === "other" && (e.key === "Enter" ? (e.preventDefault(), e.repeat || _(e, t)) : e.key === " " && e.preventDefault());
}
function y(e, t) {
	e.target === t && e.key === " " && m(t) === "other" && _(e, t);
}
function b(e, t) {
	if (!e || !t || !(e instanceof MouseEvent) || !t.matches("a[href]")) return !1;
	let n = t.getAttribute("target");
	return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || t.hasAttribute("download") || !!n && n !== "_self";
}
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcut-order.js
function x(e, t, n = () => !1, r = () => !1) {
	if (!e) return 0;
	let i = typeof e == "function" ? e() : e;
	if (!i || !i.isConnected) return null;
	if (n(i)) return 1e400;
	let a = t(i);
	return a ? a.order ?? 0 : r(i) ? null : 0;
}
function S(e, t) {
	return e === null ? !1 : t === void 0 || e >= t;
}
function C(e) {
	if (!e || !e.tagName) return !1;
	let t = e;
	if (t.isContentEditable || t.tagName === "TEXTAREA" || t.tagName === "SELECT") return !0;
	if (t.tagName !== "INPUT") return !1;
	let n = t.type;
	return !/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(n);
}
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/create-shortcuts.js
var w = (e) => (typeof e.keys == "function" ? e.keys() : e.keys) || void 0;
function T(e) {
	return i(e, !0).split("+").sort().join("+");
}
function E() {
	let e = [], t = /* @__PURE__ */ new Set(), m = 0, h;
	function g() {
		return u().filter((e) => e.blocking).at(-1)?.order;
	}
	function _(e, n) {
		let { scope: r, when: i, layer: a } = e.options;
		if (r !== void 0 && !t.has(r) || i && !i()) return null;
		let s = x(a, l, o, c);
		return S(s, n) ? s : null;
	}
	function v(t) {
		if (t.defaultPrevented || f(t)) return;
		let r, i, o = n();
		for (let n of e) {
			let e = w(n);
			if (!e || t.repeat && !n.options.repeat || !s(t, e, o) || (r ??= {
				typing: C(t.composedPath()[0]),
				blocking: g()
			}, r.typing && !n.options.allowInInput && !a(e))) continue;
			let c = _(n, r.blocking);
			c !== null && (!i || c > i.order || c === i.order && n.id > i.entry.id) && (i = {
				entry: n,
				order: c
			});
		}
		i && (t.preventDefault(), i.entry.handler(t));
	}
	function y() {
		!h && p && (h = d(document, "keydown", v));
	}
	return {
		register(t, n, r = {}) {
			typeof t == "string" && T(t);
			let i = {
				keys: t,
				handler: n,
				options: r,
				id: m++
			};
			return e.push(i), y(), () => {
				let t = e.indexOf(i);
				t !== -1 && e.splice(t, 1), e.length || (h?.(), h = void 0);
			};
		},
		list() {
			let t = p ? g() : void 0, a = n();
			return e.filter((e) => !!w(e) && _(e, t) !== null).map((e) => ({
				keys: w(e),
				hint: r(w(e), a),
				ariaKeyshortcuts: i(w(e), a),
				description: e.options.description,
				scope: e.options.scope
			}));
		},
		setScope(e, n) {
			n ? t.add(e) : t.delete(e);
		},
		isScopeActive: (e) => t.has(e),
		destroy() {
			e.length = 0, t.clear(), h?.(), h = void 0;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcuts.js
function D(e, t, n) {
	return O.register(e, t, n);
}
var O = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.shortcuts@1")] ??= E();
export { v as a, b as c, g as i, O as n, y as o, m as r, h as s, D as t };
