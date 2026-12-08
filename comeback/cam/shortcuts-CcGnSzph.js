import { A as e, C as t, E as n, M as r, N as i, k as a, v as o, w as s, x as c } from "./popup-C55VfJ0F.js";
import { t as l } from "./env-DFdBg4kd.js";
import { n as u, t as d } from "./events-BMltcvYJ.js";
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcut-order.js
function f(e, t, n = () => !1, r = () => !1) {
	if (!e) return 0;
	let i = typeof e == "function" ? e() : e;
	if (!i || !i.isConnected) return null;
	if (n(i)) return 1e400;
	let a = t(i);
	return a ? a.order ?? 0 : r(i) ? null : 0;
}
function p(e, t) {
	return e === null ? !1 : t === void 0 || e >= t;
}
function m(e) {
	if (!e || !e.tagName) return !1;
	let t = e;
	if (t.isContentEditable || t.tagName === "TEXTAREA" || t.tagName === "SELECT") return !0;
	if (t.tagName !== "INPUT") return !1;
	let n = t.type;
	return !/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(n);
}
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/create-shortcuts.js
var h = (e) => (typeof e.keys == "function" ? e.keys() : e.keys) || void 0;
function g(e) {
	return n(e, !0).split("+").sort().join("+");
}
function _() {
	let _ = [], v = /* @__PURE__ */ new Set(), y = 0, b;
	function x() {
		return c().filter((e) => e.blocking).at(-1)?.order;
	}
	function S(e, n) {
		let { scope: r, when: i, layer: a } = e.options;
		if (r !== void 0 && !v.has(r) || i && !i()) return null;
		let c = f(a, t, s, o);
		return p(c, n) ? c : null;
	}
	function C(t) {
		if (t.defaultPrevented || d(t)) return;
		let n, a, o = r();
		for (let r of _) {
			let s = h(r);
			if (!s || t.repeat && !r.options.repeat || !i(t, s, o) || (n ??= {
				typing: m(t.composedPath()[0]),
				blocking: x()
			}, n.typing && !r.options.allowInInput && !e(s))) continue;
			let c = S(r, n.blocking);
			c !== null && (!a || c > a.order || c === a.order && r.id > a.entry.id) && (a = {
				entry: r,
				order: c
			});
		}
		a && (t.preventDefault(), a.entry.handler(t));
	}
	function w() {
		!b && l && (b = u(document, "keydown", C));
	}
	return {
		register(e, t, n = {}) {
			typeof e == "string" && g(e);
			let r = {
				keys: e,
				handler: t,
				options: n,
				id: y++
			};
			return _.push(r), w(), () => {
				let e = _.indexOf(r);
				e !== -1 && _.splice(e, 1), _.length || (b?.(), b = void 0);
			};
		},
		list() {
			let e = l ? x() : void 0, t = r();
			return _.filter((t) => !!h(t) && S(t, e) !== null).map((e) => ({
				keys: h(e),
				hint: a(h(e), t),
				ariaKeyshortcuts: n(h(e), t),
				description: e.options.description,
				scope: e.options.scope
			}));
		},
		setScope(e, t) {
			t ? v.add(e) : v.delete(e);
		},
		isScopeActive: (e) => v.has(e),
		destroy() {
			_.length = 0, v.clear(), b?.(), b = void 0;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcuts.js
function v(e, t, n) {
	return y.register(e, t, n);
}
var y = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.shortcuts@1")] ??= _();
export { y as n, v as t };
