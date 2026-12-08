import { F as e, L as t, O as n, R as r, U as i, v as a } from "./use-primitive-DBU3jVmm.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/option-names.js
var o = (e) => `${e[0].toUpperCase()}${e.slice(1)}`, s = (e, t) => `on${o(e)}${t}`;
function c(t, i) {
	let { store: o, options: c } = t, l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
	return t.onOptions((e, t) => {
		if (!t) return;
		let r;
		for (let [e, i] of l) e in t && (n(t[e], i.value) && (r = i.source), l.delete(e));
		return r;
	}), (f, p, m) => {
		if (d.has(f) && n(d.get(f), p)) return !1;
		let h = (u.get(f) ?? 0) + 1;
		u.set(f, h);
		let g = o.get()[f];
		if (n(g, p)) return !1;
		let { reason: _, event: v } = m, y = e(m, m.source ?? i(_, v));
		y.source;
		let b = c(), x = b[f] !== void 0, S = d.has(f), C = d.get(f);
		d.set(f, p);
		try {
			r(y.source, () => {
				let e = s(f, "Change"), t = b[e];
				typeof t == "function" && t(p, y);
				let n = u.get(f) !== h;
				y.canceled || x || n || o.set({ [f]: p });
			});
		} finally {
			S ? d.set(f, C) : d.delete(f);
		}
		return !y.canceled && (a.change?.(t.id, f, p, y, g), x && l.set(f, {
			value: p,
			source: y.source
		}), !0);
	};
}
function l(e, n, r, i) {
	i.source ?? t(i.reason), i.reason;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/modality.js
var u = "pointer", d = !1, f = !1, p = "mouse", m = !1, h = () => m = !1, g = null, _ = () => g = null;
function v(e) {
	(e.key === "Enter" || e.key === " ") && (g = e.target, setTimeout(_));
}
function y(e) {
	v(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (u = "keyboard");
}
function b(e) {
	if (u = "pointer", !("pointerType" in e)) {
		m || (p = "touch");
		return;
	}
	m = !0, setTimeout(h);
	let t = e.pointerType;
	p = C(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function x() {
	d || typeof document > "u" || (d = !0, document.addEventListener("keydown", y, !0), document.addEventListener("keyup", v, !0), document.addEventListener("pointerdown", b, !0), document.addEventListener("touchstart", b, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function S() {
	d || f || (f = !0, queueMicrotask(x));
}
function C(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
function w(e) {
	return e.detail > 0 ? p : g && g.contains(e.target) ? "keyboard" : "virtual";
}
var T = () => u === "keyboard" ? "keyboard" : p;
function E(e) {
	if (x(), !e) return T();
	if (!i(e)) return "programmatic";
	if (e.type.startsWith("key")) return "keyboard";
	if (e.type.startsWith("touch")) return "touch";
	if (e.type === "click") return w(e);
	let t = e.pointerType;
	return t === "mouse" || t === "touch" || t === "pen" ? C(e) ? "virtual" : t : "button" in e ? p : T();
}
function D(e) {
	x();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
function O(e) {
	x();
	try {
		e.focus({ preventScroll: !0 });
	} finally {}
}
var k = (e) => e === "pointer" || e === "touch" ? "pointer" : "keyboard";
function A(e, t, n = () => []) {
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
var j = (e, n) => t(e, n && (() => E(n)));
function M() {
	return S(), j;
}
function N(e, t = M()) {
	return c(e, t);
}
export { O as a, S as c, k as i, A as l, N as n, D as o, M as r, E as s, j as t, l as u };
