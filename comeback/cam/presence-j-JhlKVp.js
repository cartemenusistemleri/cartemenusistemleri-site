import { H as e, I as t, L as n, O as r, P as i, v as a, z as o } from "./use-primitive-pI7agA-m.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/option-names.js
var s = (e) => `${e[0].toUpperCase()}${e.slice(1)}`, c = (e, t) => `on${s(e)}${t}`;
function l(e, t) {
	let { store: o, options: s } = e, l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
	return e.onOptions((e, t) => {
		if (!t) return;
		let n;
		for (let [e, i] of l) e in t && (r(t[e], i.value) && (n = i.source), l.delete(e));
		return n;
	}), (f, p, m) => {
		if (d.has(f) && r(d.get(f), p)) return !1;
		let h = (u.get(f) ?? 0) + 1;
		u.set(f, h);
		let g = o.get()[f];
		if (r(g, p)) return !1;
		let { reason: _, event: v } = m, y = i(m, m.source ?? t(_, v));
		y.source;
		let b = s(), x = b[f] !== void 0, S = d.has(f), C = d.get(f);
		d.set(f, p);
		try {
			n(y.source, () => {
				let e = c(f, "Change"), t = b[e];
				typeof t == "function" && t(p, y);
				let n = u.get(f) !== h;
				y.canceled || x || n || o.set({ [f]: p });
			});
		} finally {
			S ? d.set(f, C) : d.delete(f);
		}
		return !y.canceled && (a.change?.(e.id, f, p, y, g), x && l.set(f, {
			value: p,
			source: y.source
		}), !0);
	};
}
function u(e, n, r, i) {
	i.source ?? t(i.reason), i.reason;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/modality.js
var d = "pointer", f = !1, p = !1, m = "mouse", h = !1, g = () => h = !1, _ = null, v = () => _ = null;
function y(e) {
	(e.key === "Enter" || e.key === " ") && (_ = e.target, setTimeout(v));
}
function b(e) {
	y(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (d = "keyboard");
}
function x(e) {
	if (d = "pointer", !("pointerType" in e)) {
		h || (m = "touch");
		return;
	}
	h = !0, setTimeout(g);
	let t = e.pointerType;
	m = w(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function S() {
	f || typeof document > "u" || (f = !0, document.addEventListener("keydown", b, !0), document.addEventListener("keyup", y, !0), document.addEventListener("pointerdown", x, !0), document.addEventListener("touchstart", x, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function C() {
	f || p || (p = !0, queueMicrotask(S));
}
function w(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
function T(e) {
	return e.detail > 0 ? m : _ && _.contains(e.target) ? "keyboard" : "virtual";
}
var E = () => d === "keyboard" ? "keyboard" : m;
function D(t) {
	if (S(), !t) return E();
	if (!e(t)) return "programmatic";
	if (t.type.startsWith("key")) return "keyboard";
	if (t.type.startsWith("touch")) return "touch";
	if (t.type === "click") return T(t);
	let n = t.pointerType;
	return n === "mouse" || n === "touch" || n === "pen" ? w(t) ? "virtual" : n : "button" in t ? m : E();
}
function O(e) {
	S();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
function k(e) {
	S();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
var A = (e) => e === "pointer" || e === "touch" ? "pointer" : "keyboard";
function j(e, t, n = () => []) {
	let r = t, i, a = (t) => {
		r = t, e.getAttribute("data-modality") !== t && e.setAttribute("data-modality", t);
	};
	a(t);
	let o = (e) => {
		e.metaKey || e.ctrlKey || /^(Meta|Control|Alt|Shift)$/.test(e.key) || a("keyboard");
	}, s = () => a("pointer"), c = (e) => {
		let t = {
			x: e.clientX,
			y: e.clientY
		}, n = i && Math.hypot(t.x - i.x, t.y - i.y) > 2;
		i = t, n && r !== "pointer" && a("pointer");
	}, l = [e, ...n().filter((e) => !!e)];
	for (let e of l) e.addEventListener("keydown", o, !0);
	return e.addEventListener("pointerdown", s, !0), e.addEventListener("pointermove", c, !0), () => {
		for (let e of l) e.removeEventListener("keydown", o, !0);
		e.removeEventListener("pointerdown", s, !0), e.removeEventListener("pointermove", c, !0), e.removeAttribute("data-modality");
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/input-source.js
var M = (e, n) => t(e, n && (() => D(n)));
function N() {
	return C(), M;
}
function P(e, t = N()) {
	return l(e, t);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/attrs.js
function F(e) {
	return {
		"data-open": e ? "" : void 0,
		"data-closed": e ? void 0 : ""
	};
}
function I(e) {
	return {
		"data-checked": e === !0 ? "" : void 0,
		"data-unchecked": e === !1 ? "" : void 0,
		"data-indeterminate": e === "indeterminate" ? "" : void 0
	};
}
function L(e) {
	return e.replace(/[\s%]/g, encodeURIComponent);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/presence.js
var R = /* @__PURE__ */ new WeakMap();
function z(e, t) {
	R.get(e)?.();
	let n = e.getAnimations?.({ subtree: !0 }).filter(B), r = n?.every((t) => V(t) !== e);
	if (e.setAttribute("data-starting-style", ""), n && r) for (let t of e.getAnimations({ subtree: !0 })) B(t) && !n.some((e) => H(t, e)) && t.finish();
	let i, a, o = requestAnimationFrame(() => a = setTimeout(() => {
		e.removeAttribute("data-starting-style"), t && (i = q(e, t));
	}));
	return () => {
		cancelAnimationFrame(o), clearTimeout(a), i?.(), e.removeAttribute("data-starting-style");
	};
}
var B = (e) => "transitionProperty" in e, V = (e) => e.effect?.target, H = (e, t) => V(e) === V(t) && e.transitionProperty === t.transitionProperty;
function U(e) {
	return e.split(",").map((e) => {
		let t = parseFloat(e) || 0;
		return e.trim().endsWith("ms") ? t / 1e3 : t;
	});
}
function W(e) {
	return Math.max(G(getComputedStyle(e)), G(getComputedStyle(e, "::backdrop")));
}
function G(e) {
	let t = (e, t, n = "1") => {
		let r = U(e), i = U(t), a = n.split(",").map((e) => e.trim() === "infinite" ? 1 : parseFloat(e) || 1);
		return r.map((e, t) => (e * (a[t % a.length] ?? 1) + (i[t % i.length] ?? 0)) * 1e3);
	};
	return Math.max(0, ...t(e.transitionDuration, e.transitionDelay), ...t(e.animationDuration, e.animationDelay, e.animationIterationCount));
}
function K(e) {
	let t = 0;
	for (let n of e) {
		let e = n.effect?.getComputedTiming(), r = Number(e?.endTime);
		e && Number.isFinite(r) && (t = Math.max(t, r - (Number(e.localTime) || 0)));
	}
	return t;
}
function q(e, t) {
	let n = !1, r = e.getAnimations({ subtree: !0 }), i = () => {
		n || (n = !0, clearTimeout(a), t());
	}, a = r.length ? setTimeout(i, Math.max(W(e), K(r)) + 50) : void 0;
	return r.length ? Promise.allSettled(r.map((e) => e.finished)).then(i) : o(i), () => {
		n = !0, clearTimeout(a);
	};
}
function J(e, t) {
	e.toggleAttribute("data-open", t), e.toggleAttribute("data-closed", !t);
}
function Y(e, t) {
	R.get(e)?.(), e.removeAttribute("data-starting-style"), e.setAttribute("data-ending-style", "");
	let n = e.hasAttribute("inert");
	e.setAttribute("inert", "");
	let r = e.ownerDocument?.defaultView?.MutationObserver, i = !1, a = r && new r(() => i = !0);
	a?.observe(e, { attributeFilter: ["inert"] });
	let o = 0, s = () => {
		cancelAnimationFrame(o), R.delete(e), e.removeAttribute("data-ending-style"), i ||= !!a?.takeRecords().length, a?.disconnect(), i || e.toggleAttribute("inert", n);
	}, c = !1, l = q(e, () => {
		if (!c) return s(), t();
		R.set(e, s), o = requestAnimationFrame(() => {
			o = requestAnimationFrame(s);
		}), t();
	});
	return c = !0, () => {
		l(), s();
	};
}
export { L as a, P as c, k as d, O as f, u as g, j as h, I as i, N as l, C as m, Y as n, F as o, D as p, J as r, M as s, z as t, A as u };
