import { S as e, T as t, b as n, w as r, x as i, y as a } from "./use-primitive-DBU3jVmm.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/live.js
function o(e) {
	return {
		read: e,
		attach(e, n) {
			let r = `live:${e.id}`, a = () => d(n, i(e), r);
			a();
			let o = t(e, a);
			return () => {
				o(), d(n, {}, r);
			};
		}
	};
}
function s(e) {
	let r = /* @__PURE__ */ new WeakMap();
	return {
		names: e,
		attach: (i, o) => {
			let s = a(i), c = r.get(o) ?? /* @__PURE__ */ new Map();
			r.set(o, c);
			for (let [e, t] of c) s[e] === void 0 && o.getAttribute(e) === t && o.removeAttribute(e);
			c.clear();
			let l = () => {
				let t = a(i);
				for (let r of e) {
					let e = t[r];
					if (e === void 0) {
						s[r] !== void 0 && o.getAttribute(r) === s[r] && o.removeAttribute(r);
						continue;
					}
					let i = o.getAttribute(r);
					i !== e && (n.has(r) && i !== null && i !== s[r] || (o.setAttribute(r, e), c.set(r, e)));
				}
				s = t;
			};
			return l(), t(i, l);
		}
	};
}
var c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), u;
function d(e, t, n = "render") {
	f(e, t, n, !1);
}
function f(e, t, n, r) {
	let i = u;
	u = e;
	try {
		p(e, t, n, r);
	} finally {
		u = i;
	}
}
function p(t, r, i, a) {
	let o = c.get(t) ?? {}, s = o[i] ?? /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = r.style === void 0 ? [] : v(r.style);
	for (let [e, t] of d) u.set(`style:${e}`, t);
	for (let [e, t] of Object.entries(r)) t !== void 0 && e !== "style" && u.set(e, t);
	let f = u.has("id") || s.has("id") ? t.getAttribute("id") : null, p = g(f, o, i);
	p && u.delete("id");
	let h = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Map();
	for (let r of /* @__PURE__ */ new Set([...u.keys(), ...s.keys()])) {
		if (!n.has(r)) continue;
		let i = t.getAttribute(r);
		y.set(r, i), i === null || i === u.get(r) || r === "aria-labelledby" && e(i) || Object.values(o).some((e) => e.get(r) === i) || h.add(r);
	}
	for (let e of h) u.delete(e);
	for (let e of s.keys()) {
		if (u.has(e) || h.has(e) || e === "id" && p) continue;
		if (e.startsWith("style:")) {
			t.style.removeProperty(e.slice(6));
			continue;
		}
		if (!a) {
			t.removeAttribute(e), m(t, i, e, null);
			continue;
		}
		let n = t.getAttribute(e);
		if (n !== s.get(e)) continue;
		let r = l.get(t)?.[i]?.get(e);
		r === void 0 ? t.removeAttribute(e) : n !== r && t.setAttribute(e, r);
	}
	for (let [e, n] of d) t.style.getPropertyValue(e) !== n && t.style.setProperty(e, n);
	for (let [e, n] of Object.entries(r)) {
		if (n === void 0 || !u.has(e)) continue;
		let r = e === "id" ? f : y.has(e) ? y.get(e) : t.getAttribute(e);
		r !== (s.get(e) ?? null) && m(t, i, e, r), r !== n && (e === "value" && _(t) && t.value !== n && (t.value = n), t.setAttribute(e, n));
	}
	o[i] = u, c.set(t, o), a && delete l.get(t)?.[i];
}
function m(e, t, n, i) {
	let a = i == null || n === "id" ? void 0 : r.includes(n) ? h(i) : i;
	if (a === void 0) {
		l.get(e)?.[t]?.delete(n);
		return;
	}
	let o = l.get(e);
	o || l.set(e, o = {}), (o[t] ??= /* @__PURE__ */ new Map()).set(n, a);
}
var h = (e) => e.split(/\s+/).filter((e) => e && !e.startsWith("ui-sdk-")).join(" ") || void 0;
function g(e, t, n) {
	return e === null || e === t[n]?.get("id") ? !1 : !e.startsWith("ui-sdk-") || Object.values(t).some((t) => t.get("id") === e);
}
var _ = (e) => e.localName === "textarea" || e.localName === "input" && e.type !== "file";
function v(e) {
	let t = [];
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		e > 0 && t.push([n.slice(0, e).trim(), n.slice(e + 1).trim()]);
	}
	return t;
}
export { s as n, o as r, d as t };
