import { B as e } from "./use-primitive-DBU3jVmm.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/attrs.js
function t(e) {
	return {
		"data-open": e ? "" : void 0,
		"data-closed": e ? void 0 : ""
	};
}
function n(e) {
	return {
		"data-checked": e === !0 ? "" : void 0,
		"data-unchecked": e === !1 ? "" : void 0,
		"data-indeterminate": e === "indeterminate" ? "" : void 0
	};
}
function r(e) {
	return e.replace(/[\s%]/g, encodeURIComponent);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/presence.js
var i = /* @__PURE__ */ new WeakMap();
function a(e, t) {
	i.get(e)?.();
	let n = e.getAnimations?.({ subtree: !0 }).filter(o), r = n?.every((t) => s(t) !== e);
	if (e.setAttribute("data-starting-style", ""), n && r) for (let t of e.getAnimations({ subtree: !0 })) o(t) && !n.some((e) => c(t, e)) && t.finish();
	let a, l, u = requestAnimationFrame(() => l = setTimeout(() => {
		e.removeAttribute("data-starting-style"), t && (a = p(e, t));
	}));
	return () => {
		cancelAnimationFrame(u), clearTimeout(l), a?.(), e.removeAttribute("data-starting-style");
	};
}
var o = (e) => "transitionProperty" in e, s = (e) => e.effect?.target, c = (e, t) => s(e) === s(t) && e.transitionProperty === t.transitionProperty;
function l(e) {
	return e.split(",").map((e) => {
		let t = parseFloat(e) || 0;
		return e.trim().endsWith("ms") ? t / 1e3 : t;
	});
}
function u(e) {
	return Math.max(d(getComputedStyle(e)), d(getComputedStyle(e, "::backdrop")));
}
function d(e) {
	let t = (e, t, n = "1") => {
		let r = l(e), i = l(t), a = n.split(",").map((e) => e.trim() === "infinite" ? 1 : parseFloat(e) || 1);
		return r.map((e, t) => (e * (a[t % a.length] ?? 1) + (i[t % i.length] ?? 0)) * 1e3);
	};
	return Math.max(0, ...t(e.transitionDuration, e.transitionDelay), ...t(e.animationDuration, e.animationDelay, e.animationIterationCount));
}
function f(e) {
	let t = 0;
	for (let n of e) {
		let e = n.effect?.getComputedTiming(), r = Number(e?.endTime);
		e && Number.isFinite(r) && (t = Math.max(t, r - (Number(e.localTime) || 0)));
	}
	return t;
}
function p(t, n) {
	let r = !1, i = t.getAnimations({ subtree: !0 }), a = () => {
		r || (r = !0, clearTimeout(o), n());
	}, o = i.length ? setTimeout(a, Math.max(u(t), f(i)) + 50) : void 0;
	return i.length ? Promise.allSettled(i.map((e) => e.finished)).then(a) : e(a), () => {
		r = !0, clearTimeout(o);
	};
}
function m(e, t) {
	e.toggleAttribute("data-open", t), e.toggleAttribute("data-closed", !t);
}
function h(e, t) {
	i.get(e)?.(), e.removeAttribute("data-starting-style"), e.setAttribute("data-ending-style", "");
	let n = e.hasAttribute("inert");
	e.setAttribute("inert", "");
	let r = e.ownerDocument?.defaultView?.MutationObserver, a = !1, o = r && new r(() => a = !0);
	o?.observe(e, { attributeFilter: ["inert"] });
	let s = 0, c = () => {
		cancelAnimationFrame(s), i.delete(e), e.removeAttribute("data-ending-style"), a ||= !!o?.takeRecords().length, o?.disconnect(), a || e.toggleAttribute("inert", n);
	}, l = !1, u = p(e, () => {
		if (!l) return c(), t();
		i.set(e, c), s = requestAnimationFrame(() => {
			s = requestAnimationFrame(c);
		}), t();
	});
	return l = !0, () => {
		u(), c();
	};
}
export { r as a, n as i, h as n, t as o, m as r, a as t };
