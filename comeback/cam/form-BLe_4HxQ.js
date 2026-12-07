import { H as e, W as t } from "./use-primitive-pI7agA-m.js";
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
var f = /* @__PURE__ */ new Set([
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
]), p = /* @__PURE__ */ new WeakSet(), m = (e) => Array.from(e.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")).find((t) => t.form === e && (t.type === "submit" || t.type === "image")), h = (e) => e.filter((e) => e instanceof HTMLInputElement && f.has(e.type));
function g(e) {
	if (!e) return;
	let t = m(e);
	t ? t.disabled || t.click() : h(Array.from(e.elements)).filter((e) => !p.has(e)).length <= 1 && e.requestSubmit();
}
function _(e, t = ["input", "change"]) {
	e && !a(e) && queueMicrotask(() => {
		e.isConnected && (t.includes("input") && e.dispatchEvent(new Event("input", {
			bubbles: !0,
			composed: !0
		})), t.includes("change") && e.dispatchEvent(new Event("change", { bubbles: !0 })));
	});
}
function v(e) {
	for (let t = e.parentElement; t; t = t.parentElement) if (t instanceof HTMLFieldSetElement && t.disabled && !t.querySelector(":scope > legend")?.contains(e)) return !0;
	return !1;
}
var y = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function b(e, t) {
	let n = [], i = (n) => {
		n.target === e.form && r(n, () => {
			t.reset(), t.write();
		});
	};
	e.ownerDocument.addEventListener("reset", i, !0), n.push(() => e.ownerDocument.removeEventListener("reset", i, !0));
	let a = () => t.focus();
	return e.addEventListener("focus", a), n.push(() => e.removeEventListener("focus", a)), n.push(S(e, t.disabled)), () => n.forEach((e) => e());
}
var x = /* @__PURE__ */ new WeakMap();
function S(e, t) {
	let n, r, i = !0, a = () => {
		if (r) {
			r.disconnect();
			for (let t = e.parentElement; t?.closest("fieldset"); t = t.parentElement) r.observe(t, {
				childList: !0,
				attributeFilter: ["disabled"]
			});
		}
		let i = v(e);
		i !== n && t(n = i);
	}, o = () => {
		i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), x.set(e, a));
	};
	return e.isConnected ? o() : queueMicrotask(o), () => {
		i = !1, r?.disconnect(), x.delete(e);
	};
}
var C = (e) => e.disabled || e.formDisabled, w = (e, t) => S(e, (e) => t.set({ formDisabled: e }));
function T(e, t) {
	let n = () => {
		let n = t.checked();
		e.checked !== n && (e.checked = n);
		let r = t.indeterminate?.() ?? !1;
		e.indeterminate !== r && (e.indeterminate = r);
	};
	n();
	let r = [t.subscribe(n), b(e, {
		...t,
		write: n
	})], i = (e) => {
		let n = t.control?.();
		n && !k(n) && (e.preventDefault(), t.focus(), t.activate?.(e));
	};
	return e.addEventListener("click", i), r.push(() => e.removeEventListener("click", i)), queueMicrotask(() => {
		let n = t.control?.();
		n && !k(n) && r.push(M(n, () => j(e)));
	}), () => r.forEach((e) => e());
}
function E(t, n) {
	let r = () => o(t, n.value());
	r();
	let i = (i) => {
		e(i) && t.value !== n.value() && (n.autofill?.(t.value), r());
	};
	t.addEventListener("change", i);
	let a = [
		n.subscribe(r),
		b(t, {
			...n,
			write: r
		}),
		() => t.removeEventListener("change", i)
	];
	return () => a.forEach((e) => e());
}
function D(e, t) {
	let n = c.get(e);
	return n ? n.bind(e, n.internals, t) : () => {};
}
var O = 0;
function k(e) {
	return e instanceof HTMLButtonElement || e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement || e instanceof HTMLMeterElement || e instanceof HTMLOutputElement || e instanceof HTMLProgressElement || c.has(e);
}
function A(e, t = e) {
	return l(e) ? M(t, () => j(e), e) : () => {};
}
function j(e) {
	let n = [], r = e.closest("label");
	return r?.control === e && n.push(r), e.id && e.getRootNode().querySelectorAll(`label[for="${CSS.escape(e.id)}"]`).forEach((t) => {
		t !== r && t.control === e && n.push(t);
	}), n.sort(t);
}
function M(e, t, n = e) {
	let r, i = () => {
		let n = e.getAttribute("aria-labelledby");
		if (e.hasAttribute("aria-label") || n !== null && n !== r) return;
		let i = t();
		for (let e of i) e.id ||= `ui-sdk-label-${++O}`;
		let a = i.map((e) => e.id).join(" ");
		a ? (r = a, n !== a && e.setAttribute("aria-labelledby", a)) : (r !== void 0 && e.removeAttribute("aria-labelledby"), r = void 0);
	};
	return queueMicrotask(i), n.addEventListener("focusin", i), () => n.removeEventListener("focusin", i);
}
export { l as a, A as c, w as d, s as f, _ as i, g as l, D as n, y as o, E as r, C as s, T as t, d as u };
