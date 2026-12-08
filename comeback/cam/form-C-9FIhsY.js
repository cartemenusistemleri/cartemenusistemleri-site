import { G as e, U as t } from "./use-primitive-DBU3jVmm.js";
// node_modules/@ui-sdk/core/dist/foundation/forms/value.js
function n(e) {
	return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), "value");
}
function r(e, t) {
	setTimeout(() => {
		e.defaultPrevented || t();
	});
}
var i = /* @__PURE__ */ new Set();
function a(e) {
	for (let t = e; t; t = t.parentElement) if (i.has(t)) return !0;
	return !1;
}
function o(e, t, r) {
	r?.asUser && !a(e) ? (n(e).set.call(e, t), e.dispatchEvent(new Event("input", {
		bubbles: !0,
		composed: !0
	}))) : e.value !== t && (e.value = t);
}
function s(e, t) {
	return e !== void 0 && t === void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/forms/form.js
var c = /* @__PURE__ */ new WeakMap();
function l(e) {
	return e ? c.get(e)?.internals : void 0;
}
var u = /* @__PURE__ */ new Map();
function d(e) {
	if (typeof document > "u") return "";
	if (!u.has(e)) {
		let t = e === "select" ? document.createElement("select") : Object.assign(document.createElement("input"), { type: e });
		t.name = "message", t.required = !0, u.set(e, t.validationMessage);
	}
	return u.get(e);
}
var f = /* @__PURE__ */ new Set();
function p(e) {
	f.forEach((t) => t(e));
}
var m = /* @__PURE__ */ new WeakMap();
function h(e, t, n) {
	let r = m.get(e);
	((r?.message ?? "") !== t || r?.flag !== n) && (t ? (r ? (r.message = t, r.flag = n) : m.set(e, {
		message: t,
		app: e.validity.customError ? e.validationMessage : "",
		flag: n
	}), e.setCustomValidity(t)) : (m.delete(e), e.willValidate && e.validationMessage !== r.message || e.setCustomValidity(r.app)), p(e));
}
var g = /* @__PURE__ */ new Set([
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
]), _ = /* @__PURE__ */ new WeakSet(), v = /* @__PURE__ */ new WeakSet(), y = (e) => Array.from(e.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")).find((t) => t.form === e && (t.type === "submit" || t.type === "image")), b = (e) => e.filter((e) => e instanceof HTMLInputElement && g.has(e.type));
function x(e) {
	if (!e) return;
	let t = y(e);
	t ? t.disabled || t.click() : b(Array.from(e.elements)).filter((e) => !_.has(e)).length <= 1 && e.requestSubmit();
}
function S(e) {
	_.add(e);
	let t = e.ownerDocument, n = (t) => {
		let n = t.composedPath()[0], r = e.form;
		if (!r || t.key !== "Enter" || t.defaultPrevented || t.isComposing || v.has(t) || !(n instanceof HTMLInputElement) || n.form !== r || !g.has(n.type)) return;
		v.add(t);
		let i = b(Array.from(r.elements));
		!y(r) && i.length > 1 && i.filter((e) => !_.has(e)).length <= 1 && r.requestSubmit();
	};
	return t.addEventListener("keydown", n), () => {
		_.delete(e), t.removeEventListener("keydown", n);
	};
}
function C(e, t = ["input", "change"]) {
	e && !a(e) && queueMicrotask(() => {
		e.isConnected && (t.includes("input") && e.dispatchEvent(new Event("input", {
			bubbles: !0,
			composed: !0
		})), t.includes("change") && e.dispatchEvent(new Event("change", { bubbles: !0 })));
	});
}
function w(e) {
	for (let t = e.parentElement; t; t = t.parentElement) if (t instanceof HTMLFieldSetElement && t.disabled && !t.querySelector(":scope > legend")?.contains(e)) return !0;
	return !1;
}
var T = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function E(e, t) {
	let n = [], i = (n) => {
		n.target === e.form && r(n, () => {
			t.reset(), t.write();
		});
	};
	e.ownerDocument.addEventListener("reset", i, !0), n.push(() => e.ownerDocument.removeEventListener("reset", i, !0));
	let a = () => t.focus();
	return e.addEventListener("focus", a), n.push(() => e.removeEventListener("focus", a)), n.push(O(e, t.disabled)), () => n.forEach((e) => e());
}
var D = /* @__PURE__ */ new WeakMap();
function O(e, t) {
	let n, r, i = !0, a = () => {
		if (r) {
			r.disconnect();
			for (let t = e.parentElement; t?.closest("fieldset"); t = t.parentElement) r.observe(t, {
				childList: !0,
				attributeFilter: ["disabled"]
			});
		}
		let i = w(e);
		i !== n && t(n = i);
	}, o = () => {
		i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), D.set(e, a));
	};
	return e.isConnected ? o() : queueMicrotask(o), () => {
		i = !1, r?.disconnect(), D.delete(e);
	};
}
var k = (e) => e.disabled || e.formDisabled, A = (e, t) => O(e, (e) => t.set({ formDisabled: e }));
function j(e, t) {
	let n = () => {
		let n = t.checked();
		e.checked !== n && (e.checked = n);
		let r = t.indeterminate?.() ?? !1;
		e.indeterminate !== r && (e.indeterminate = r);
	};
	n();
	let r = [t.subscribe(n), E(e, {
		...t,
		write: n
	})], i = (e) => {
		let n = t.control?.();
		n && !F(n) && (e.preventDefault(), t.focus(), t.activate?.(e));
	};
	return e.addEventListener("click", i), r.push(() => e.removeEventListener("click", i)), queueMicrotask(() => {
		let n = t.control?.();
		n && !F(n) && r.push(R(n, () => L(e)));
	}), () => r.forEach((e) => e());
}
function M(e, n) {
	let r = () => o(e, n.value());
	r();
	let i = (i) => {
		t(i) && e.value !== n.value() && (n.autofill?.(e.value), r());
	};
	e.addEventListener("change", i);
	let a = [
		n.subscribe(r),
		E(e, {
			...n,
			write: r
		}),
		() => e.removeEventListener("change", i)
	];
	return () => a.forEach((e) => e());
}
function N(e, t) {
	let n = c.get(e);
	return n ? n.bind(e, n.internals, t) : () => {};
}
var P = 0;
function F(e) {
	return e instanceof HTMLButtonElement || e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement || e instanceof HTMLMeterElement || e instanceof HTMLOutputElement || e instanceof HTMLProgressElement || c.has(e);
}
function I(e, t = e) {
	return l(e) ? R(t, () => L(e), e) : () => {};
}
function L(t) {
	let n = [], r = t.closest("label");
	return r?.control === t && n.push(r), t.id && t.getRootNode().querySelectorAll(`label[for="${CSS.escape(t.id)}"]`).forEach((e) => {
		e !== r && e.control === t && n.push(e);
	}), n.sort(e);
}
function R(e, t, n = e) {
	let r, i = () => {
		let n = e.getAttribute("aria-labelledby");
		if (e.hasAttribute("aria-label") || n !== null && n !== r) return;
		let i = t();
		for (let e of i) e.id ||= `ui-sdk-label-${++P}`;
		let a = i.map((e) => e.id).join(" ");
		a ? (r = a, n !== a && e.setAttribute("aria-labelledby", a)) : (r !== void 0 && e.removeAttribute("aria-labelledby"), r = void 0);
	};
	return queueMicrotask(i), n.addEventListener("focusin", i), () => n.removeEventListener("focusin", i);
}
export { C as a, k as c, x as d, d as f, s as h, M as i, I as l, A as m, N as n, l as o, O as p, S as r, T as s, j as t, h as u };
