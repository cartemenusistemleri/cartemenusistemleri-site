import { A as e, D as t, N as n, P as r, S as i, T as a, j as o, w as s, y as c } from "./popup-mHmygy36.js";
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
	return t(e, !0).split("+").sort().join("+");
}
function _() {
	let _ = [], v = /* @__PURE__ */ new Set(), y = 0, b;
	function x() {
		return i().filter((e) => e.blocking).at(-1)?.order;
	}
	function S(e, t) {
		let { scope: n, when: r, layer: i } = e.options;
		if (n !== void 0 && !v.has(n) || r && !r()) return null;
		let o = f(i, s, a, c);
		return p(o, t) ? o : null;
	}
	function C(e) {
		if (e.defaultPrevented || d(e)) return;
		let t, i, a = n();
		for (let n of _) {
			let s = h(n);
			if (!s || e.repeat && !n.options.repeat || !r(e, s, a) || (t ??= {
				typing: m(e.composedPath()[0]),
				blocking: x()
			}, t.typing && !n.options.allowInInput && !o(s))) continue;
			let c = S(n, t.blocking);
			c !== null && (!i || c > i.order || c === i.order && n.id > i.entry.id) && (i = {
				entry: n,
				order: c
			});
		}
		i && (e.preventDefault(), i.entry.handler(e));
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
			let r = l ? x() : void 0, i = n();
			return _.filter((e) => !!h(e) && S(e, r) !== null).map((n) => ({
				keys: h(n),
				hint: e(h(n), i),
				ariaKeyshortcuts: t(h(n), i),
				description: n.options.description,
				scope: n.options.scope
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
