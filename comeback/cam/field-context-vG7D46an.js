import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t } from "./jsx-runtime-CeLZwjoV.js";
import { B as n, F as r, I as i, L as a, N as o, P as s, h as c, m as l, rt as u, s as d, tt as f, z as p } from "./use-primitive-BNPjnd12.js";
// node_modules/@ui-sdk/core/dist/foundation/forms/value.js
function m(e) {
	return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), "value");
}
function h(e, t) {
	setTimeout(() => {
		e.defaultPrevented || t();
	});
}
var g = /* @__PURE__ */ new Set();
function _(e) {
	for (let t = e; t; t = t.parentElement) if (g.has(t)) return !0;
	return !1;
}
function v(e, t, n) {
	n?.asUser && !_(e) ? (m(e).set.call(e, t), e.dispatchEvent(new Event("input", {
		bubbles: !0,
		composed: !0
	}))) : e.value !== t && (e.value = t);
}
function y(e, t) {
	return e !== void 0 && t === void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/forms/form.js
var b = /* @__PURE__ */ new WeakMap();
function x(e) {
	return e ? b.get(e)?.internals : void 0;
}
var S = /* @__PURE__ */ new Map();
function C(e) {
	if (typeof document > "u") return "";
	if (!S.has(e)) {
		let t = e === "select" ? document.createElement("select") : Object.assign(document.createElement("input"), { type: e });
		t.name = "message", t.required = !0, S.set(e, t.validationMessage);
	}
	return S.get(e);
}
var ee = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password",
	"date",
	"month",
	"week",
	"time",
	"datetime-local",
	"number"
]), w = /* @__PURE__ */ new WeakSet(), T = (e) => Array.from(e.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")).find((t) => t.form === e && (t.type === "submit" || t.type === "image")), E = (e) => e.filter((e) => e instanceof HTMLInputElement && ee.has(e.type));
function D(e) {
	if (!e) return;
	let t = T(e);
	t ? t.disabled || t.click() : E(Array.from(e.elements)).filter((e) => !w.has(e)).length <= 1 && e.requestSubmit();
}
function te(e, t = ["input", "change"]) {
	e && !_(e) && queueMicrotask(() => {
		e.isConnected && (t.includes("input") && e.dispatchEvent(new Event("input", {
			bubbles: !0,
			composed: !0
		})), t.includes("change") && e.dispatchEvent(new Event("change", { bubbles: !0 })));
	});
}
function ne(e) {
	for (let t = e.parentElement; t; t = t.parentElement) if (t instanceof HTMLFieldSetElement && t.disabled && !t.querySelector(":scope > legend")?.contains(e)) return !0;
	return !1;
}
var O = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function k(e, t) {
	let n = [], r = (n) => {
		n.target === e.form && h(n, () => {
			t.reset(), t.write();
		});
	};
	e.ownerDocument.addEventListener("reset", r, !0), n.push(() => e.ownerDocument.removeEventListener("reset", r, !0));
	let i = () => t.focus();
	return e.addEventListener("focus", i), n.push(() => e.removeEventListener("focus", i)), n.push(j(e, t.disabled)), () => n.forEach((e) => e());
}
var A = /* @__PURE__ */ new WeakMap();
function j(e, t) {
	let n, r, i = !0, a = () => {
		if (r) {
			r.disconnect();
			for (let t = e.parentElement; t?.closest("fieldset"); t = t.parentElement) r.observe(t, {
				childList: !0,
				attributeFilter: ["disabled"]
			});
		}
		let i = ne(e);
		i !== n && t(n = i);
	}, o = () => {
		i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), A.set(e, a));
	};
	return e.isConnected ? o() : queueMicrotask(o), () => {
		i = !1, r?.disconnect(), A.delete(e);
	};
}
var M = (e) => e.disabled || e.formDisabled, N = (e, t) => j(e, (e) => t.set({ formDisabled: e }));
function P(e, t) {
	let n = () => {
		let n = t.checked();
		e.checked !== n && (e.checked = n);
		let r = t.indeterminate?.() ?? !1;
		e.indeterminate !== r && (e.indeterminate = r);
	};
	n();
	let r = [t.subscribe(n), k(e, {
		...t,
		write: n
	})], i = (e) => {
		let n = t.control?.();
		n && !R(n) && (e.preventDefault(), t.focus(), t.activate?.(e));
	};
	return e.addEventListener("click", i), r.push(() => e.removeEventListener("click", i)), queueMicrotask(() => {
		let n = t.control?.();
		n && !R(n) && r.push(V(n, () => B(e)));
	}), () => r.forEach((e) => e());
}
function F(e, t) {
	let n = () => v(e, t.value());
	n();
	let r = (r) => {
		f(r) && e.value !== t.value() && (t.autofill?.(e.value), n());
	};
	e.addEventListener("change", r);
	let i = [
		t.subscribe(n),
		k(e, {
			...t,
			write: n
		}),
		() => e.removeEventListener("change", r)
	];
	return () => i.forEach((e) => e());
}
function I(e, t) {
	let n = b.get(e);
	return n ? n.bind(e, n.internals, t) : () => {};
}
var L = 0;
function R(e) {
	return e instanceof HTMLButtonElement || e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement || e instanceof HTMLMeterElement || e instanceof HTMLOutputElement || e instanceof HTMLProgressElement || b.has(e);
}
function z(e, t = e) {
	return x(e) ? V(t, () => B(e), e) : () => {};
}
function B(e) {
	let t = [], n = e.closest("label");
	return n?.control === e && t.push(n), e.id && e.getRootNode().querySelectorAll(`label[for="${CSS.escape(e.id)}"]`).forEach((r) => {
		r !== n && r.control === e && t.push(r);
	}), t.sort(u);
}
function V(e, t, n = e) {
	let r, i = () => {
		let n = e.getAttribute("aria-labelledby");
		if (e.hasAttribute("aria-label") || n !== null && n !== r) return;
		let i = t();
		for (let e of i) e.id ||= `ui-sdk-label-${++L}`;
		let a = i.map((e) => e.id).join(" ");
		a ? (r = a, n !== a && e.setAttribute("aria-labelledby", a)) : (r !== void 0 && e.removeAttribute("aria-labelledby"), r = void 0);
	};
	return queueMicrotask(i), n.addEventListener("focusin", i), () => n.removeEventListener("focusin", i);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/live.js
function H(e) {
	return {
		read: e,
		attach(e, t) {
			let r = `live:${e.id}`, a = () => q(t, i(e), r);
			a();
			let o = n(e, a);
			return () => {
				o(), q(t, {}, r);
			};
		}
	};
}
function U(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return {
		names: e,
		attach: (i, a) => {
			let o = s(i), c = t.get(a) ?? /* @__PURE__ */ new Map();
			t.set(a, c);
			for (let [e, t] of c) o[e] === void 0 && a.getAttribute(e) === t && a.removeAttribute(e);
			c.clear();
			let l = () => {
				let t = s(i);
				for (let n of e) {
					let e = t[n];
					if (e === void 0) {
						o[n] !== void 0 && a.getAttribute(n) === o[n] && a.removeAttribute(n);
						continue;
					}
					let i = a.getAttribute(n);
					i !== e && (r.has(n) && i !== null && i !== o[n] || (a.setAttribute(n, e), c.set(n, e)));
				}
				o = t;
			};
			return l(), n(i, l);
		}
	};
}
var W = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap(), K;
function q(e, t, n = "render") {
	J(e, t, n, !1);
}
function J(e, t, n, r) {
	let i = K;
	K = e;
	try {
		Y(e, t, n, r);
	} finally {
		K = i;
	}
}
function Y(e, t, n, i) {
	let o = W.get(e) ?? {}, s = o[n] ?? /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = t.style === void 0 ? [] : ae(t.style);
	for (let [e, t] of l) c.set(`style:${e}`, t);
	for (let [e, n] of Object.entries(t)) n !== void 0 && e !== "style" && c.set(e, n);
	let u = c.has("id") || s.has("id") ? e.getAttribute("id") : null, d = re(u, o, n);
	d && c.delete("id");
	let f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map();
	for (let t of /* @__PURE__ */ new Set([...c.keys(), ...s.keys()])) {
		if (!r.has(t)) continue;
		let n = e.getAttribute(t);
		p.set(t, n), n === null || n === c.get(t) || t === "aria-labelledby" && a(n) || Object.values(o).some((e) => e.get(t) === n) || f.add(t);
	}
	for (let e of f) c.delete(e);
	for (let t of s.keys()) {
		if (c.has(t) || f.has(t) || t === "id" && d) continue;
		if (t.startsWith("style:")) {
			e.style.removeProperty(t.slice(6));
			continue;
		}
		if (!i) {
			e.removeAttribute(t), X(e, n, t, null);
			continue;
		}
		let r = e.getAttribute(t);
		if (r !== s.get(t)) continue;
		let a = G.get(e)?.[n]?.get(t);
		a === void 0 ? e.removeAttribute(t) : r !== a && e.setAttribute(t, a);
	}
	for (let [t, n] of l) e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n);
	for (let [r, i] of Object.entries(t)) {
		if (i === void 0 || !c.has(r)) continue;
		let t = r === "id" ? u : p.has(r) ? p.get(r) : e.getAttribute(r);
		t !== (s.get(r) ?? null) && X(e, n, r, t), t !== i && (r === "value" && ie(e) && e.value !== i && (e.value = i), e.setAttribute(r, i));
	}
	o[n] = c, W.set(e, o), i && delete G.get(e)?.[n];
}
function X(e, t, n, r) {
	let i = r == null || n === "id" ? void 0 : p.includes(n) ? Z(r) : r;
	if (i === void 0) {
		G.get(e)?.[t]?.delete(n);
		return;
	}
	let a = G.get(e);
	a || G.set(e, a = {}), (a[t] ??= /* @__PURE__ */ new Map()).set(n, i);
}
var Z = (e) => e.split(/\s+/).filter((e) => e && !e.startsWith("ui-sdk-")).join(" ") || void 0;
function re(e, t, n) {
	return e === null || e === t[n]?.get("id") ? !1 : !e.startsWith("ui-sdk-") || Object.values(t).some((t) => t.get("id") === e);
}
var ie = (e) => e.localName === "textarea" || e.localName === "input" && e.type !== "file";
function ae(e) {
	let t = [];
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		e > 0 && t.push([n.slice(0, e).trim(), n.slice(e + 1).trim()]);
	}
	return t;
}
// node_modules/@ui-sdk/react/dist/field-context.js
var Q = /* @__PURE__ */ e(t(), 1), oe = Q.createContext(null), $ = () => () => {}, se = () => 0;
function ce(e) {
	return le(Q.useContext(oe), e);
}
function le(e, t) {
	let n = e ? () => o(e.instance) : se;
	return Q.useSyncExternalStore(e ? e.instance.subscribe : $, n, n), e ? {
		name: e.name,
		disabled: e.disabled,
		props: (n) => {
			let r = n["aria-labelledby"], i = d(e, "control", {
				id: (t ?? n).id,
				describedBy: n["aria-describedby"]
			}, {
				...n,
				id: void 0,
				"aria-labelledby": a(r) ? void 0 : r
			});
			return {
				...i,
				"aria-labelledby": i["aria-labelledby"] ?? r,
				"data-slot": n["data-slot"]
			};
		}
	} : null;
}
function ue(e, t) {
	let n = c(t), r = Q.isValidElement(n) ? n.props["aria-describedby"] : void 0;
	if (r === void 0 || !Q.isValidElement(n)) return [e, n];
	let i = Q.cloneElement(n, { "aria-describedby": void 0 });
	return [{
		...e,
		"aria-describedby": r
	}, i];
}
function de(e, t, n, r) {
	return !e && !r ? n : (i, a) => {
		let [o, s] = e ? ue(i, n) : [i, n];
		return Q.createElement(Q.Fragment, null, l(t, e ? e.props(o) : o, s, a), r);
	};
}
export { y as _, H as a, F as c, O as d, M as f, N as g, C as h, U as i, te as l, D as m, ce as n, P as o, z as p, q as r, I as s, de as t, x as u };
