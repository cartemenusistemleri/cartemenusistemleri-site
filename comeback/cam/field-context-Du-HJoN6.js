import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t } from "./jsx-runtime-CeLZwjoV.js";
import { S as n, T as r, _ as i, b as a, h as o, m as s, s as c, w as l, x as u, y as d } from "./use-primitive-pI7agA-m.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/live.js
function f(e) {
	return {
		read: e,
		attach(e, t) {
			let n = `live:${e.id}`, i = () => _(t, u(e), n);
			i();
			let a = r(e, i);
			return () => {
				a(), _(t, {}, n);
			};
		}
	};
}
function p(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return {
		names: e,
		attach: (n, i) => {
			let o = d(n), s = t.get(i) ?? /* @__PURE__ */ new Map();
			t.set(i, s);
			for (let [e, t] of s) o[e] === void 0 && i.getAttribute(e) === t && i.removeAttribute(e);
			s.clear();
			let c = () => {
				let t = d(n);
				for (let n of e) {
					let e = t[n];
					if (e === void 0) {
						o[n] !== void 0 && i.getAttribute(n) === o[n] && i.removeAttribute(n);
						continue;
					}
					let r = i.getAttribute(n);
					r !== e && (a.has(n) && r !== null && r !== o[n] || (i.setAttribute(n, e), s.set(n, e)));
				}
				o = t;
			};
			return c(), r(n, c);
		}
	};
}
var m = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new WeakMap(), g;
function _(e, t, n = "render") {
	v(e, t, n, !1);
}
function v(e, t, n, r) {
	let i = g;
	g = e;
	try {
		y(e, t, n, r);
	} finally {
		g = i;
	}
}
function y(e, t, r, i) {
	let o = m.get(e) ?? {}, s = o[r] ?? /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = t.style === void 0 ? [] : w(t.style);
	for (let [e, t] of l) c.set(`style:${e}`, t);
	for (let [e, n] of Object.entries(t)) n !== void 0 && e !== "style" && c.set(e, n);
	let u = c.has("id") || s.has("id") ? e.getAttribute("id") : null, d = S(u, o, r);
	d && c.delete("id");
	let f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map();
	for (let t of /* @__PURE__ */ new Set([...c.keys(), ...s.keys()])) {
		if (!a.has(t)) continue;
		let r = e.getAttribute(t);
		p.set(t, r), r === null || r === c.get(t) || t === "aria-labelledby" && n(r) || Object.values(o).some((e) => e.get(t) === r) || f.add(t);
	}
	for (let e of f) c.delete(e);
	for (let t of s.keys()) {
		if (c.has(t) || f.has(t) || t === "id" && d) continue;
		if (t.startsWith("style:")) {
			e.style.removeProperty(t.slice(6));
			continue;
		}
		if (!i) {
			e.removeAttribute(t), b(e, r, t, null);
			continue;
		}
		let n = e.getAttribute(t);
		if (n !== s.get(t)) continue;
		let a = h.get(e)?.[r]?.get(t);
		a === void 0 ? e.removeAttribute(t) : n !== a && e.setAttribute(t, a);
	}
	for (let [t, n] of l) e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n);
	for (let [n, i] of Object.entries(t)) {
		if (i === void 0 || !c.has(n)) continue;
		let t = n === "id" ? u : p.has(n) ? p.get(n) : e.getAttribute(n);
		t !== (s.get(n) ?? null) && b(e, r, n, t), t !== i && (n === "value" && C(e) && e.value !== i && (e.value = i), e.setAttribute(n, i));
	}
	o[r] = c, m.set(e, o), i && delete h.get(e)?.[r];
}
function b(e, t, n, r) {
	let i = r == null || n === "id" ? void 0 : l.includes(n) ? x(r) : r;
	if (i === void 0) {
		h.get(e)?.[t]?.delete(n);
		return;
	}
	let a = h.get(e);
	a || h.set(e, a = {}), (a[t] ??= /* @__PURE__ */ new Map()).set(n, i);
}
var x = (e) => e.split(/\s+/).filter((e) => e && !e.startsWith("ui-sdk-")).join(" ") || void 0;
function S(e, t, n) {
	return e === null || e === t[n]?.get("id") ? !1 : !e.startsWith("ui-sdk-") || Object.values(t).some((t) => t.get("id") === e);
}
var C = (e) => e.localName === "textarea" || e.localName === "input" && e.type !== "file";
function w(e) {
	let t = [];
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		e > 0 && t.push([n.slice(0, e).trim(), n.slice(e + 1).trim()]);
	}
	return t;
}
// node_modules/@ui-sdk/react/dist/field-context.js
var T = /* @__PURE__ */ e(t(), 1), E = T.createContext(null), D = () => () => {}, O = () => 0;
function k(e) {
	return A(T.useContext(E), e);
}
function A(e, t) {
	let r = e ? () => i(e.instance) : O;
	return T.useSyncExternalStore(e ? e.instance.subscribe : D, r, r), e ? {
		name: e.name,
		disabled: e.disabled,
		props: (r) => {
			let i = r["aria-labelledby"], a = c(e, "control", {
				id: (t ?? r).id,
				describedBy: r["aria-describedby"]
			}, {
				...r,
				id: void 0,
				"aria-labelledby": n(i) ? void 0 : i
			});
			return {
				...a,
				"aria-labelledby": a["aria-labelledby"] ?? i,
				"data-slot": r["data-slot"]
			};
		}
	} : null;
}
function j(e, t) {
	let n = o(t), r = T.isValidElement(n) ? n.props["aria-describedby"] : void 0;
	if (r === void 0 || !T.isValidElement(n)) return [e, n];
	let i = T.cloneElement(n, { "aria-describedby": void 0 });
	return [{
		...e,
		"aria-describedby": r
	}, i];
}
function M(e, t, n, r) {
	return !e && !r ? n : (i, a) => {
		let [o, c] = e ? j(i, n) : [i, n];
		return T.createElement(T.Fragment, null, s(t, e ? e.props(o) : o, c, a), r);
	};
}
export { f as a, p as i, k as n, _ as r, M as t };
