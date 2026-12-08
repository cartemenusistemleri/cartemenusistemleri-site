import { I as e, P as t, j as n } from "./use-primitive-DBU3jVmm.js";
import { L as r, b as i, d as a, g as o, h as s, l as c, m as l, p as u, s as d, u as f } from "./popup-C55VfJ0F.js";
import { a as p, n as m, s as h } from "./events-BMltcvYJ.js";
import { n as g, t as _ } from "./input-source-pET3ECMr.js";
import { t as v } from "./env-DFdBg4kd.js";
import { t as y } from "./elements-Zv1pfuf1.js";
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-steps.js
function b(e, t) {
	return r(Promise.resolve({
		reason: e,
		source: _(e, t)
	}));
}
function x(e) {
	let { popup: t, store: n, rules: i = {} } = e, a = "imperative", o, s, c;
	t.observe((e) => {
		let t = e ? void 0 : s ?? {
			reason: a,
			source: "programmatic"
		};
		if (s = void 0, t) return o?.resolve(t), o = void 0, t;
	}), e.onDestroy(() => {
		o?.resolve({
			reason: "unmount",
			source: "programmatic"
		}), o = void 0;
	});
	function l(e) {
		if (!o) {
			let e;
			o = {
				promise: r(new Promise((t) => e = t)),
				resolve: e
			};
		}
		if (e && !e.aborted) {
			let n = () => t.requestClose("imperative");
			e.addEventListener("abort", n, { once: !0 }), o.promise.then(() => e.removeEventListener("abort", n));
		}
		return o.promise;
	}
	function u(e = {}, t) {
		return d(e, t).result;
	}
	function d(r, o) {
		let { event: s, signal: u } = r;
		if (u?.aborted) return {
			opened: !1,
			result: b(a)
		};
		let d = r.reason ?? (s ? "trigger-press" : a), f = o ?? d, p = {
			...r,
			reason: f,
			payloadReason: d
		}, m = !1, h = (n = r.by ?? "imperative") => {
			c = r.anchor;
			let i = e.payload?.opening(r.trigger, r.payload, {
				reason: d,
				event: s
			});
			return t.opening(n, s), m = e.change(!0, {
				reason: f,
				event: s
			}), m || i?.(), m;
		};
		return n.get().open ? (t.opener() === "hover" && r.by !== "hover" && t.opening(r.by ?? "imperative", s), r.trigger === void 0 && e.payload?.reopening(r, { reason: d }) && r.anchor && (c = r.anchor), i.reopen?.(p, h), {
			opened: m,
			result: l(u)
		}) : (i.open ? i.open(p, h) : h(), {
			opened: m,
			result: m ? l(u) : b(f, s)
		});
	}
	function f(r = {}) {
		if (!n.get().open) return !1;
		let { event: o, returnValue: c } = r, l = r.reason ?? a;
		if (e.dismissal && !e.dismissal.allows(l, o)) return !1;
		let u = !1, d = () => {
			s = {
				reason: l,
				source: _(l, o),
				returnValue: c
			}, t.returnFocus(r.focus ?? e.returnFocus ?? !0);
			let n = e.change(!1, {
				reason: l,
				event: o,
				...c !== void 0 && { returnValue: c }
			});
			return n || (t.returnFocus(!0), s = void 0), u = n, n;
		};
		return i.close ? i.close({
			...r,
			reason: l
		}, d) : d(), u;
	}
	function p({ trigger: t, payload: n, anchor: r, reason: i, event: a }) {
		c = r, e.payload?.handOver(t, n, {
			reason: i,
			event: a
		});
	}
	let m = (e, t) => d({
		reason: a,
		event: t
	}, e).opened;
	return {
		api: {
			isOpen: () => n.get().open,
			setOpen: (e, { reason: t, event: n } = {}) => e ? m(t, n) : f({
				reason: t,
				event: n
			}),
			open: (e = {}) => u({
				...e,
				reason: e.reason ?? a
			}),
			close: ({ reason: e, event: t, returnValue: n } = {}) => f({
				reason: e,
				event: t,
				returnValue: n
			}),
			toggle: ({ reason: e, event: t } = {}) => n.get().open ? f({
				reason: e,
				event: t
			}) : m(e, t)
		},
		show: u,
		attempt: d,
		hide: f,
		takeOver: p,
		result: l,
		anchor: () => c
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/create-popup.js
function S(e, t) {
	let r = e, { store: i, element: a, options: o } = r, { preset: s } = t, c = t.slot ?? "content", l = t.trigger ?? "trigger", u = g(r), p = (e) => e !== void 0 && r.props(c, e) || y(r, c)[0]?.props || r.props(c) || {}, m = () => {
		if (C?.trigger) return C.trigger();
		let e = i.get().trigger;
		return e !== null && a(l, e) || a(l);
	}, h = null, _, v = () => {
		let e = i.get().trigger;
		if (C?.trigger || e === null || e === h) return m();
		let t = _ ?? y(r, l).length <= 1;
		return a(l, e) ?? (t ? a(l) : void 0);
	}, b = i.get().open;
	i.subscribe(() => {
		let { open: e, trigger: t } = i.get();
		e !== b && (b = e, e && (h = t !== null && !a(l, t) ? t : null, _ = y(r, l).length <= 1));
	});
	let S = {
		label: r.label,
		role: t.role ?? s.role,
		store: i,
		options: o,
		onOptions: r.onOptions,
		onDestroy: r.onDestroy,
		element: a,
		parts: r.parts,
		preset: s,
		get popup() {
			return P;
		},
		get control() {
			return F;
		},
		triggerElement: m,
		triggerSlot: l,
		triggerDisabled: (e) => !!r.props(l, e)?.disabled,
		contentProps: p
	}, C = S.rules = t.rules?.(S), w = s.dismissal?.(o, C), T = s.presentation?.(S, w), E = s.press?.(S), D = s.group?.(S), O = s.hover?.(S, D), k = s.focus?.(S), A = s.triggerName?.(S);
	s.resetStyles?.prepare(r.label, c), s.placement?.prepare();
	function j(e, t) {
		if (s.modal !== void 0) return { modal: e.modal ?? (t.presentation === "sheet" || s.modal) };
	}
	function M() {
		let e = j(o(), i.get());
		e && i.set(e);
	}
	function N(e, t) {
		C?.dismiss ? C.dismiss(e, t) : F.hide({
			reason: e,
			...t
		});
	}
	let P = d({
		...t.behavior,
		preset: s.behavior,
		position: s.placement?.position,
		owner: {
			component: r.label,
			id: r.id
		},
		store: i,
		trigger: m,
		returnTrigger: v,
		contains: (e, t) => C?.contains ? C.contains(e, t) : !!m()?.contains(e) || !!E?.contains(e, t),
		close: N,
		modal: () => C?.modal?.() ?? f(i.get().modal),
		parent: () => C?.parent?.(),
		persistent: () => C?.persistent?.() ?? [],
		finalFocus: () => p().finalFocus,
		onEscape: (e) => C?.onEscape ? C.onEscape(e) : N("escape-key", {
			event: e,
			focus: !0
		}),
		onShow: (e) => C?.onShow?.(e),
		onOpenChange(e, t) {
			C?.onOpenChange?.(e, t), D?.change(e), e ? (T?.open(), M()) : (O?.clear(), k?.clear());
		},
		onOpenChangeComplete(e, t) {
			C?.onOpenChangeComplete?.(e, t), o().onOpenChangeComplete?.(e);
		}
	}), F = x({
		dismissal: w,
		popup: P,
		store: i,
		payload: s.payload?.(i, (e, t) => u("payload", e, t)),
		change: (e, t) => u("open", e, {
			...t,
			...C?.details?.()
		}),
		onDestroy: r.onDestroy,
		get returnFocus() {
			return C?.returnFocus;
		},
		rules: {
			open(e, t) {
				O?.clear(), D?.opening(e.event), C?.open ? C.open(e, t) : t();
			},
			reopen(e) {
				if (O?.clear(), C?.reopen) return C.reopen(e);
				let { trigger: t, payload: n, payloadReason: r, event: a } = e;
				t !== void 0 && t !== i.get().trigger && F.takeOver({
					trigger: t,
					payload: n,
					reason: r,
					event: a
				});
			},
			close: (e, t) => C?.close ? C.close(e, t) : t()
		}
	});
	M(), n(r, ["modal"], (e, t, n) => j(n, {
		...t,
		...e
	}));
	let I = i.get().modal;
	i.subscribe(() => {
		let { modal: e } = i.get();
		e !== I && (I = e, P.updateModal());
	});
	let L = {
		dismissal: w,
		presentation: T,
		press: E,
		group: D,
		hover: O,
		focus: k,
		triggerName: A,
		rules: C
	};
	return {
		...F.api,
		getPayload: () => i.get().payload,
		focus: () => m()?.focus(),
		internal: Object.assign(S, L)
	};
}
function C(e) {
	let t = e.open ?? e.defaultOpen ?? !1;
	return {
		open: t,
		mounted: t,
		trigger: null,
		payload: void 0,
		titled: null,
		described: !1,
		modal: !1,
		presentation: "popover"
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/dismissal.js
function w(t, n = {}) {
	let r = () => t().dismissible !== !1, i = (e, n) => t().onDismissAttempt?.({
		reason: e,
		event: n
	});
	return {
		allows(t, a) {
			let o = n.refusal?.(t) ?? (e(t) && !r() ? "attempt" : void 0);
			return !o || (o === "attempt" && t !== "focus-out" && t !== "window-blur" && (i(t, a), n.refused?.(t)), !1);
		},
		sheet: {
			dismissible: r,
			onDismissAttempt: (e) => i("swipe", e)
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/sides.js
function T(e, t = !1) {
	return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
var E = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
}, D;
function O() {
	return D ??= typeof CSS < "u" && typeof CSS.supports == "function" && [
		"position-anchor: --a",
		"position-try-fallbacks: flip-y",
		"position-visibility: always"
	].every((e) => CSS.supports(e)), D;
}
var k = (e) => {
	let t = document.documentElement;
	return !e.x && !e.y && Math.abs(e.width - t.clientWidth) < 1 && Math.abs(e.height - t.clientHeight) < 1;
};
function A(e, t, n, r, i) {
	if (!O() || e.getRootNode() !== n.getRootNode() || !(t.width || t.height) || !k(i)) return !1;
	let a = (e) => e.split(",").some((e) => parseFloat(e) > 0);
	return !a(r.transitionDuration) && (r.animationName === "none" || !a(r.animationDuration));
}
function j(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o, collisionPadding: s } = r, c = t === "top" || t === "bottom", [l, u] = c ? ["left", "right"] : ["top", "bottom"], d = c ? i.width : i.height, f = n === "start" ? `anchor(${l}) + ${o}px` : n === "end" ? `anchor(${u}) - ${d + o}px` : `anchor(center) - ${d / 2 - o}px`, p = E[t];
	return {
		[p]: `round(anchor(${t}), 1px)`,
		[t]: "auto",
		[`margin-${p}`]: `${a}px`,
		[`margin-${t}`]: `${s}px`,
		[l]: `round(min(max(${f}, min(${s}px, anchor(${u}))), max(100% - ${d + s}px, anchor(${l}) - ${d}px)), 1px)`,
		"position-anchor": e,
		"position-try-fallbacks": c ? "flip-y" : "flip-x",
		"position-visibility": "always"
	};
}
var M = /* @__PURE__ */ new WeakMap(), N = 0;
function P(e) {
	let t = M.get(e);
	if (t || (t = `--ui-anchor-${++N}`, M.set(e, t)), !e.style.getPropertyValue("anchor-name").split(",").some((e) => e.trim() === t)) {
		let n = getComputedStyle(e).getPropertyValue("anchor-name");
		e.style.setProperty("anchor-name", n && n !== "none" ? `${n}, ${t}` : t);
	}
	return t;
}
function F(e) {
	let t = M.get(e), n = e.style.getPropertyValue("anchor-name").split(",").map((e) => e.trim()).filter((e) => e && e !== t);
	n.length ? e.style.setProperty("anchor-name", n.join(", ")) : e.style.removeProperty("anchor-name"), e.getAttribute("style") || e.removeAttribute("style");
}
// node_modules/@ui-sdk/core/dist/foundation/platform/moves.js
var I = /* @__PURE__ */ new Map(), L = () => {}, R = L, z = (e) => I.forEach((t, n) => e.target instanceof Node && t?.contains(e.target) || n()), B = (e) => I.forEach((t, n) => e.some((e) => e.attributeName != "aria-activedescendant" && !t?.contains(e.target)) && n());
function V() {
	let e = new AbortController(), t = {
		capture: !0,
		passive: !0,
		signal: e.signal
	}, n = [
		[document, [
			"scroll",
			"load",
			"input",
			"pointermove",
			"focusin",
			"transitionstart",
			"animationstart"
		]],
		[window, ["resize"]],
		[window.visualViewport, ["resize", "scroll"]],
		[document.fonts, ["loadingdone"]]
	];
	for (let [e, r] of n) for (let n of r) e?.addEventListener(n, z, t);
	let r = new MutationObserver(B);
	return r.observe(document, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		e.abort(), r.disconnect();
	};
}
var H = /* @__PURE__ */ new Map();
function U(e) {
	let t = new AbortController(), n = {
		capture: !0,
		passive: !0,
		signal: t.signal
	};
	for (let t of [
		"scroll",
		"load",
		"transitionstart",
		"animationstart"
	]) e.addEventListener(t, z, n);
	let r = new MutationObserver(B);
	return r.observe(e, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		t.abort(), r.disconnect();
	};
}
function ee(e) {
	let t = [];
	for (let n = e; n;) n.nodeType === 11 && "host" in n ? (t.push(n), n = n.host) : n = n.assignedSlot ?? n.parentNode;
	return t;
}
function te(e) {
	let t = [...e];
	for (let e of t) {
		let t = H.get(e) ?? {
			count: 0,
			stop: U(e)
		};
		t.count++, H.set(e, t);
	}
	return () => {
		for (let e of t.splice(0)) {
			let t = H.get(e);
			--t.count || (t.stop(), H.delete(e));
		}
	};
}
function W(e, t) {
	I.size || (R = V());
	let n = typeof ResizeObserver == "function" ? new ResizeObserver(e) : void 0;
	return t && n?.observe(t), I.set(e, n && t), () => {
		n?.disconnect(), I.delete(e), I.size || (R(), R = L);
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/position.js
function ne(e) {
	let t = e;
	if (!e.getClientRects().length && (getComputedStyle(e).display !== "contents" || (t = e.ownerDocument.createRange(), t.selectNodeContents(e), !t.getClientRects().length))) return;
	let { x: n, y: r, width: i, height: a } = t.getBoundingClientRect();
	return {
		x: n,
		y: r,
		width: i,
		height: a
	};
}
function re(e) {
	let t = "getBoundingClientRect" in e ? e.getBoundingClientRect() : {
		width: 0,
		height: 0,
		...e
	};
	return {
		x: t.x,
		y: t.y,
		width: t.width,
		height: t.height,
		left: t.x,
		top: t.y,
		right: t.x + t.width,
		bottom: t.y + t.height
	};
}
var G = (e) => e === "top" || e === "bottom";
function K(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o } = i, s = n === "top" || n === "bottom", c = 0, l = 0;
	return n === "bottom" && (l = e.y + e.height + a), n === "top" && (l = e.y - t.height - a), n === "right" && (c = e.x + e.width + a), n === "left" && (c = e.x - t.width - a), s ? (r === "start" && (c = e.x + o), r === "center" && (c = e.x + e.width / 2 - t.width / 2 + o), r === "end" && (c = e.x + e.width - t.width - o)) : (r === "start" && (l = e.y + o), r === "center" && (l = e.y + e.height / 2 - t.height / 2 + o), r === "end" && (l = e.y + e.height - t.height - o)), {
		x: c,
		y: l
	};
}
function q(e, t, n, r, i) {
	return e === "bottom" ? t.y + n.height - (r.y + r.height - i) : e === "top" ? r.y + i - t.y : e === "right" ? t.x + n.width - (r.x + r.width - i) : r.x + i - t.x;
}
function J(e, t, n, r) {
	let { sideOffset: i, collisionPadding: a } = r, o = e === "bottom" ? n.y + n.height - a - (t.y + t.height + i) : e === "top" ? t.y - i - a - n.y : n.height - a * 2, s = e === "right" ? n.x + n.width - a - (t.x + t.width + i) : e === "left" ? t.x - i - a - n.x : n.width - a * 2;
	return {
		width: Math.max(0, s),
		height: Math.max(0, o)
	};
}
var ie = (e, t, n = !1) => n && G(e) && t !== "center" ? t === "start" ? "end" : "start" : t, Y = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function ae(e, t, n, r) {
	let i = {
		x: 0,
		y: 0,
		...n
	}, a = {
		...r,
		side: T(r.side, r.rtl)
	}, o = ie(a.side, a.align, a.rtl), s = a.side, c = K(e, t, s, o, a), l = q(s, c, t, i, a.collisionPadding);
	if (l > 0) {
		let n = E[s], r = K(e, t, n, o, a);
		q(n, r, t, i, a.collisionPadding) < l && (s = n, c = r);
	}
	let u = a.collisionPadding, d = J(s, e, i, a);
	if (q(s, c, t, i, u) > 0 && ((s === "top" || s === "bottom") && t.height && e.height >= t.height ? (c.y = Y(Y(c.y, i.y + u, i.y + i.height - t.height - u), e.y, e.y + e.height - t.height), d.height = Math.max(0, i.height - u * 2)) : (s === "left" || s === "right") && t.width && e.width >= t.width && (c.x = Y(Y(c.x, i.x + u, i.x + i.width - t.width - u), e.x, e.x + e.width - t.width), d.width = Math.max(0, i.width - u * 2))), s === "top" || s === "bottom") {
		let n = Y(c.x, i.x + u, i.x + i.width - t.width - u);
		c.x = n === c.x ? n : Y(n, e.x - t.width, e.x + e.width);
	} else {
		let n = Y(c.y, i.y + u, i.y + i.height - t.height - u);
		c.y = n === c.y ? n : Y(n, e.y - t.height, e.y + e.height);
	}
	return {
		...c,
		side: s,
		align: a.align,
		available: d
	};
}
var X = 3, Z = 500, Q = ["--available-height", "--available-width"], oe = !1;
function se() {
	oe || (oe = !0, p(() => h(Q)));
}
function ce(e) {
	let t = /* @__PURE__ */ new Map(), n = (e, n) => t.get(e) !== n && (t.set(e, n), !0);
	return {
		style(t, r) {
			n(`style:${t}`, r) && e.style.setProperty(t, r);
		},
		attribute(t, r) {
			n(t, r) && (r === null ? e.removeAttribute(t) : e.setAttribute(t, r));
		},
		reset: () => t.clear()
	};
}
function le() {
	let e = window.visualViewport;
	return {
		x: e?.offsetLeft ?? 0,
		y: e?.offsetTop ?? 0,
		width: e?.width ?? document.documentElement.clientWidth,
		height: e?.height ?? document.documentElement.clientHeight
	};
}
function ue(e, t, n = {}) {
	let r = () => typeof n == "function" ? n() : n, i = () => typeof e == "function" ? e() : e, a = (e) => ({
		side: e.side ?? "bottom",
		align: e.align ?? "start",
		sideOffset: Number(e.sideOffset ?? 4),
		alignOffset: Number(e.alignOffset ?? 0),
		collisionPadding: Number(e.collisionPadding ?? 8)
	});
	h(Q), Object.assign(t.style, {
		position: "fixed",
		inset: "auto",
		margin: "0",
		left: "0",
		top: "0"
	});
	let o = ce(t), s = getComputedStyle(t), c, l = "", u = !1, d = !1, f = !1, p = [], m = () => {}, g = !1, _, v = {
		left: "0",
		top: "0"
	}, y, b = /* @__PURE__ */ new Set();
	function x(e = {
		left: "0",
		top: "0"
	}) {
		_ && F(_.anchor), _ = void 0;
		for (let e of b) o.style(e, "");
		b.clear(), l = "", o.style("inset", "auto"), o.style("margin", "0"), o.style("left", e.left), o.style("top", e.top);
	}
	function S() {
		if (f) return !1;
		let e = r(), n = a(e), h = Number(e.arrowPadding ?? 6), C = i();
		if (!C) return !1;
		let w = "nodeType" in C ? C : void 0, E = w && ne(w);
		if (w && u && (!w.isConnected || !E)) return _ && x(v), !1;
		let D = w ? ee(w) : [];
		(D.length !== p.length || D.some((e, t) => e !== p[t])) && (m(), p = D, m = te(D)), d = !w && "getBoundingClientRect" in C;
		let O = le();
		if (_ && (w !== _.anchor || !k(O)) && x(), g) _ && P(_.anchor);
		else if (g = !0, w && E && A(w, E, t, s, O)) _ = {
			anchor: w,
			name: P(w)
		};
		else for (let e of de) t.style.getPropertyValue(e) && t.style.removeProperty(e);
		let M = !u, N = t.style.transition;
		M && (t.style.transition = "none");
		let F = re(E ?? C), I = {
			width: t.offsetWidth,
			height: t.offsetHeight
		}, L = fe(e), R = L ? {
			width: L.offsetWidth,
			height: L.offsetHeight
		} : void 0, z = [
			F.x,
			F.y,
			F.width,
			F.height,
			I.width,
			I.height,
			O.x,
			O.y,
			O.width,
			O.height,
			R?.width,
			R?.height,
			...Object.values(n),
			h
		].join();
		if (z === l && (!L || L === c?.el)) return !1;
		l = z;
		let B = {
			left: t.clientLeft,
			top: t.clientTop,
			width: t.clientWidth,
			height: t.clientHeight
		}, V = s.direction === "rtl", H = me(s, I);
		if (_) {
			let e = T(n.side, V), t = j(_.name, e, ie(e, n.align, V), n, H);
			for (let [e, n] of Object.entries(t)) b.add(e), o.style(e, n);
		}
		let U = ge(t.getBoundingClientRect(), H, s), { scale: W } = U, K = {
			width: H.width * W.x,
			height: H.height * W.y
		}, q = {
			...n,
			sideOffset: n.sideOffset * (G(n.side) ? W.y : W.x),
			alignOffset: n.alignOffset * (G(n.side) ? W.x : W.y),
			rtl: V
		}, J = {
			x: F.x,
			y: F.y,
			width: F.width,
			height: F.height
		}, Y = ae(J, K, O, q), X = y;
		y = J;
		let Z = (e) => Math.abs(U.x - e.x) <= 1 && Math.abs(U.y - e.y) <= 1;
		if (_) {
			let e = Z(Y), n = !e && !!X && Z(ae(X, K, O, q));
			if (!e && !n) return x(), t.style.transition = N, S();
			n && (l = ""), v = {
				left: `${parseFloat(s.left) + parseFloat(s.marginLeft)}px`,
				top: `${parseFloat(s.top) + parseFloat(s.marginTop)}px`
			};
		} else {
			let e = {
				x: U.x - (parseFloat(s.left) || 0) * W.x,
				y: U.y - (parseFloat(s.top) || 0) * W.y
			}, n = t.ownerDocument.defaultView?.devicePixelRatio || 1, r = (e) => Math.round(e * n) / n;
			o.style("left", `${r((Y.x - e.x) / W.x)}px`), o.style("top", `${r((Y.y - e.y) / W.y)}px`);
		}
		let Q = G(Y.side) ? W.x : W.y;
		M && (u = !0, s.left, t.style.transition = N), o.attribute("data-side", Y.side), o.attribute("data-align", Y.align), o.style("--available-height", `${Y.available.height / W.y}px`), o.style("--available-width", `${Y.available.width / W.x}px`), o.style("--anchor-width", `${F.width / W.x}px`), o.style("--anchor-height", `${F.height / W.y}px`);
		let [oe, se] = ye(Y.side, Y.align, V, F, K, Y);
		o.style("--transform-origin", `${Math.round(oe / W.x)}px ${Math.round(se / W.y)}px`);
		let ue = {
			x: Y.x + B.left * W.x,
			y: Y.y + B.top * W.y,
			width: B.width * W.x,
			height: B.height * W.y
		}, pe = ve(F, ue, Y.side, h * Q);
		if (o.style("--arrow-offset", `${Math.round(pe / Q)}px`), L && R) {
			let e = _e(F, {
				...ue,
				...K
			}, {
				width: R.width * W.x,
				height: R.height * W.y
			}, Y.side, h * Q), t = Math.round(e.offset / Q);
			c?.el !== L && (c = {
				el: L,
				write: ce(L)
			});
			let { write: n } = c;
			n.style("position", "absolute"), n.style("left", G(Y.side) ? `${t}px` : ""), n.style("top", G(Y.side) ? "" : `${t}px`), n.attribute("data-side", Y.side), n.attribute("data-align", Y.align), n.attribute("data-arrow-clamped", e.clamped ? "" : null);
		}
		return !0;
	}
	let C = 0, w = 0;
	function E() {
		C = 0, w = S() ? 0 : w + 1, (w < X || d) && (C = requestAnimationFrame(E));
	}
	function D() {
		w = 0, C ||= requestAnimationFrame(E);
	}
	let O = W(D, t), M = setInterval(() => C || S() && D(), Z);
	S(), D();
	let N = () => {
		cancelAnimationFrame(C), clearInterval(M), O(), m(), p = [], f = !0;
	}, I = r(), L = pe(I), R = fe(I);
	function z() {
		let e = r(), t = pe(e), n = fe(e);
		(t !== L || n !== R) && (L = t, R = n, D());
	}
	return Object.assign(N, {
		follow: z,
		place() {
			u = !1, l = "", o.reset(), c?.write.reset(), S();
		}
	});
}
var de = [
	"position-anchor",
	"position-try-fallbacks",
	"position-visibility"
], fe = (e) => typeof e.arrow == "function" ? e.arrow() : e.arrow, pe = (e) => [
	e.side,
	e.align,
	e.sideOffset,
	e.alignOffset,
	e.collisionPadding,
	e.arrowPadding
].join();
function me(e, t) {
	let n = (t) => parseFloat(e.getPropertyValue(t)) || 0, r = (t, r) => e.boxSizing === "border-box" ? 0 : n(`padding-${t}`) + n(`padding-${r}`) + n(`border-${t}-width`) + n(`border-${r}-width`), i = parseFloat(e.width) + r("left", "right"), a = parseFloat(e.height) + r("top", "bottom"), o = {
		width: Math.abs(i - t.width) < 1,
		height: Math.abs(a - t.height) < 1
	};
	return {
		width: o.width ? i : t.width,
		height: o.height ? a : t.height,
		exact: o
	};
}
var he = (e) => {
	let t = parseFloat(e) || 0;
	return e.endsWith("turn") ? t * 2 * Math.PI : e.endsWith("grad") ? t * Math.PI / 200 : e.endsWith("rad") ? t : t * Math.PI / 180;
};
function ge(e, t, n) {
	let [r = 0, i = 0] = n.transformOrigin.split(" ").map((e) => parseFloat(e) || 0), a = (e, t) => e ? e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0 : 0, o = n.translate && n.translate !== "none" ? n.translate.split(" ") : [], s = a(o[0], t.width), c = a(o[1], t.height), l = n.rotate && n.rotate !== "none" ? n.rotate.split(" ") : [], [u, d, f] = {
		x: [
			1,
			0,
			0
		],
		y: [
			0,
			1,
			0
		],
		z: [
			0,
			0,
			1
		]
	}[l[0]] ?? (l.length === 4 ? l.slice(0, 3).map(parseFloat) : [
		0,
		0,
		1
	]), p = Math.hypot(u, d, f) || 1, [m, h, g] = [
		u / p,
		d / p,
		f / p
	], _ = l.length ? he(l[l.length - 1]) : 0, [v, y] = [Math.cos(_), Math.sin(_)], b = [
		v + (1 - v) * m * m,
		(1 - v) * m * h - y * g,
		(1 - v) * m * h + y * g,
		v + (1 - v) * h * h
	], [x = 1, S = x] = n.scale && n.scale !== "none" ? n.scale.split(" ").map(parseFloat) : [], C = /^matrix(3d)?\((.*)\)$/.exec(n.transform ?? ""), w = C?.[2].split(",").map(parseFloat) ?? [], [T, E, D, O, k, A, j, M, N] = C ? C[1] ? [
		w[0],
		w[1],
		w[4],
		w[5],
		w[12],
		w[13],
		w[3],
		w[7],
		w[15]
	] : [
		...w,
		0,
		0,
		1
	] : [
		1,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		1
	], P = (e, t) => {
		let [n, a] = [e - r, t - i], o = j * n + M * a + N || 1, l = x * (T * n + D * a + k) / o, u = S * (E * n + O * a + A) / o;
		return [r + s + b[0] * l + b[1] * u, i + c + b[2] * l + b[3] * u];
	}, F = [
		P(0, 0),
		P(t.width, 0),
		P(0, t.height),
		P(t.width, t.height)
	], I = F.map(([e]) => e), L = F.map(([, e]) => e), R = Math.min(...I), z = Math.min(...L), B = (e, t, n = !1) => t > .01 && Math.abs(e - t) >= (n ? .05 : 1) ? e / t : 1, V = {
		x: B(e.width, Math.max(...I) - R, t.exact?.width),
		y: B(e.height, Math.max(...L) - z, t.exact?.height)
	};
	return {
		x: e.x - V.x * R,
		y: e.y - V.y * z,
		scale: V
	};
}
function _e(e, t, n, r, i) {
	let a = r === "top" || r === "bottom", o = a ? n.width : n.height, s = (a ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y) - o / 2, c = (a ? t.width : t.height) - o - i, l = Math.max(i, Math.min(s, c));
	return {
		offset: Math.round(l),
		clamped: Math.abs(l - s) > .5
	};
}
function ve(e, t, n, r) {
	let i = n === "top" || n === "bottom", a = i ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y, o = i ? t.width : t.height;
	return Math.round(Math.min(Math.max(a, r), Math.max(r, o - r)));
}
function ye(e, t, n, r, i, a) {
	if (e === "top" || e === "bottom") {
		let o = n ? r.right - a.x : r.left - a.x, s = n ? r.left - a.x : r.right - a.x;
		return [t === "center" ? r.left + r.width / 2 - a.x : t === "start" ? o : s, e === "bottom" ? 0 : i.height];
	}
	let o = t === "center" ? r.top + r.height / 2 - a.y : t === "start" ? r.top - a.y : r.bottom - a.y;
	return [e === "right" ? 0 : i.width, o];
}
// node_modules/@ui-sdk/core/dist/foundation/popups/bridge.js
function be(e, t, n = 4) {
	let r = Se([e, t].flatMap((e) => [
		{
			x: e.left - n,
			y: e.top - n
		},
		{
			x: e.right + n,
			y: e.top - n
		},
		{
			x: e.right + n,
			y: e.bottom + n
		},
		{
			x: e.left - n,
			y: e.bottom + n
		}
	]));
	return (e, t) => {
		for (let n = 0; n < r.length; n++) {
			let i = r[n], a = r[(n + 1) % r.length];
			if ((a.x - i.x) * (t - i.y) - (a.y - i.y) * (e - i.x) < 0) return !1;
		}
		return !0;
	};
}
function xe(e, t, n) {
	return (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x);
}
function Se(e) {
	let t = [...e].sort((e, t) => e.x - t.x || e.y - t.y), n = (e) => {
		let t = [];
		for (let n of e) {
			for (; t.length >= 2 && xe(t[t.length - 2], t[t.length - 1], n) <= 0;) t.pop();
			t.push(n);
		}
		return t.pop(), t;
	};
	return [...n(t), ...n(t.reverse())];
}
// node_modules/@ui-sdk/core/dist/foundation/popups/hover.js
function Ce(e) {
	let t, n, r;
	function i() {
		r?.(), r = void 0;
	}
	function a() {
		clearTimeout(t), clearTimeout(n), i();
	}
	function o(t) {
		i(), clearTimeout(n), n = setTimeout(() => e.close(t), e.closeDelay());
	}
	return {
		clear: a,
		enter(e, r, a = 0) {
			e.pointerType !== "touch" && (clearTimeout(n), i(), r && (clearTimeout(t), a > 0 ? t = setTimeout(r, a) : r()));
		},
		leave(n) {
			if (n.pointerType === "touch" || (clearTimeout(t), !e.closesOnLeave())) return;
			let a = e.trigger(), s = e.popup();
			if (!a || !s) return o(n);
			let c = be(a.getBoundingClientRect(), s.getBoundingClientRect());
			if (!c(n.clientX, n.clientY)) return o(n);
			i(), r = m(s.ownerDocument, "pointermove", (e) => {
				c(e.clientX, e.clientY) || o(e);
			});
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-features.js
function we(e, t, n) {
	if (typeof t != "string") return t ?? n();
	let r = e.getRootNode();
	return (r === e.ownerDocument ? null : r.querySelector(t)) ?? e.ownerDocument.querySelector(t);
}
function Te(e, t, n) {
	return {
		side: e.side ?? t.side ?? "bottom",
		align: e.align ?? t.align,
		sideOffset: e.sideOffset ?? t.sideOffset ?? 4,
		alignOffset: e.alignOffset ?? t.alignOffset ?? 0,
		collisionPadding: e.collisionPadding,
		arrow: n,
		arrowPadding: e.arrowPadding
	};
}
var Ee = {
	position: ue,
	prepare: () => t(se),
	anchor: we,
	options: Te
};
function De(e) {
	let { store: t, preset: n } = e;
	function r(n, r, i) {
		if (r.disabled) return;
		let o = a(i);
		if (!t.get().open) return e.control.show({
			event: i,
			by: o,
			reason: "trigger-press",
			trigger: n,
			payload: r.payload
		});
		let s = t.get().trigger;
		if (s !== null && s !== n) return e.control.takeOver({
			trigger: n,
			payload: r.payload,
			reason: "trigger-press",
			event: i
		});
		if (e.popup.opener() === "hover") return e.control.show({
			event: i,
			by: o
		});
		e.control.hide({
			reason: "trigger-press",
			event: i
		});
	}
	return {
		press: r,
		keydown(e, t, n, i) {
			return t.tagName === "BUTTON" || e.key !== "Enter" && e.key !== " " ? !1 : (e.preventDefault(), r(n, i, e), !0);
		},
		contains: (t, n) => !!n && y(e, e.triggerSlot).some(({ el: e, props: n }) => e.contains(t) && !n.disabled),
		initialFocus(e, t = "auto", n) {
			if (t !== "none") return t === "content" ? e : t === "auto" ? n?.() ?? o(e)[0] ?? e : typeof t == "function" ? t() ?? e : typeof t == "string" ? e.querySelector(t) ?? e : v && t instanceof HTMLElement ? t : e;
		},
		contentAttrs: (e, t, r) => ({
			"aria-labelledby": r ? e.titled ? `${t}-title` : `${t}-trigger` : void 0,
			"aria-describedby": e.described ? `${t}-description` : void 0,
			"aria-modal": (r === "dialog" || r === "alertdialog") && e.modal === !0 ? "true" : void 0,
			"data-presentation": n.presentation && e.presentation
		}),
		triggerAttrs(e, t, n, r, i) {
			let a = i === "menu" || i === "listbox" ? i : i && "dialog";
			return {
				...u(e, t, a ?? "", n),
				"aria-haspopup": a,
				type: "button",
				...c(r)
			};
		}
	};
}
var $ = /* @__PURE__ */ new Set();
function Oe(e, t, n) {
	for (let r of $) {
		let i = r.popup.element();
		!r.store.get().open || r.popup.opener() !== "hover" ? $.delete(r) : r !== e && !i?.contains(t ?? null) && !i?.contains(document.activeElement) && r.control.hide({
			reason: "trigger-hover",
			event: n,
			focus: !1
		});
	}
}
function ke(e, t) {
	let { store: n, options: r, preset: i } = e;
	e.onDestroy(() => $.delete(e));
	let a = Ce({
		trigger: e.triggerElement,
		popup: () => e.popup.element(),
		closesOnLeave: () => n.get().open && e.popup.opener() === "hover",
		closeDelay: () => r().closeDelay ?? i.closeDelay ?? 0,
		close(t) {
			e.popup.element()?.contains(document.activeElement) || e.control.hide({
				reason: "trigger-hover",
				event: t,
				focus: !1
			});
		}
	});
	e.onDestroy(a.clear);
	let o = () => (!i.press || !!r().openOnHover) && !r().disabled, s = (e) => o() && a.leave(e);
	return {
		clear: a.clear,
		enter(s, c, l) {
			if (!o()) return;
			if (c === void 0) return a.enter(s);
			let u = () => {
				o() && !e.triggerDisabled(c) && (t || (Oe(e, e.element(e.triggerSlot, c), s), $.add(e)), e.control.show({
					by: "hover",
					event: s,
					reason: "trigger-hover",
					trigger: c,
					payload: l
				}));
			};
			if (n.get().open) {
				a.enter(s), n.get().trigger !== c && u();
				return;
			}
			let d = r().delay ?? i.delay ?? 300;
			a.enter(s, u, t ? t.delay(d) : d);
		},
		leave: s,
		leaveContent(t) {
			let n = t.relatedTarget;
			n && e.triggerElement()?.contains(n) || s(t);
		}
	};
}
var Ae = /* @__PURE__ */ new Map(), je = {
	prepare(e, n) {
		let r = `${e}-${n}`, i = Ae.get(r) ?? [`[data-slot="${r}"]`, `[data-slot="${e}-backdrop"]`];
		Ae.set(r, i), t(() => l(i));
	},
	bind(e) {
		s(e.ownerDocument, [`[data-slot="${e.getAttribute("data-slot")}"]`]);
	}
};
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-payload.js
function Me(e, t) {
	return {
		opening(n, r, i) {
			let a = {
				trigger: e.get().trigger,
				payload: e.get().payload
			};
			return n !== void 0 && e.set({ trigger: n }), t(r, i), () => e.set(a);
		},
		handOver(n, r, i) {
			e.set({ trigger: n }), t(r, i);
		},
		reopening(e, n) {
			return "payload" in e && t(e.payload, n);
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/presentation.js
var Ne, Pe = () => Ne ??= import("./sheet-presentation-BBnJns-U.js"), Fe = (e) => v && matchMedia(e).matches;
function Ie(e, t, n, r, a) {
	let o = () => {
		let e = n(), t = e === "auto" && Fe("(max-width: 640px) and (pointer: coarse)");
		return e === "sheet" || t ? "sheet" : r;
	}, s = () => e.set({ presentation: o() }), c = n();
	return c === "sheet" && s(), v && !Ne && (c === "sheet" || c === "auto" && Fe("(pointer: coarse)")) && (window.requestIdleCallback ?? setTimeout)(() => Pe().then((e) => e.prepareVariables())), {
		open: s,
		resolve: o,
		bind(r, o) {
			let c = t();
			if (n() === "auto" && c.opener() === "initial" && e.get().open && queueMicrotask(s), e.get().presentation !== "sheet") return c.bind(r, o);
			let l, u = !1, d = () => r.hidden ||= !0, f = new MutationObserver(d), p = (e) => {
				f.disconnect(), u || (l = e());
			};
			Pe().then(({ presentSheet: e }) => p(() => e(r, c, {
				...a?.sheet,
				...o
			})), () => p(() => c.bind(r, o))), d(), f.observe(r, { attributeFilter: ["hidden"] });
			let m = i(r);
			return () => {
				u = !0, f.disconnect(), m(), l?.();
			};
		}
	};
}
var Le = (e, t, n) => t ?? (e === "sheet" || n);
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-presets.js
function Re(e, t) {
	let n = e.preset.behavior === "dialog";
	return n && e.store.set({ presentation: "dialog" }), Ie(e.store, () => e.popup, () => e.rules?.presentation ? e.rules.presentation() : e.options().presentation, n ? "dialog" : "popover", t);
}
var ze = {
	payload: Me,
	behavior: "popover",
	role: "dialog",
	dismissal: w,
	modal: !1,
	placement: Ee,
	presentation: Re,
	press: De,
	hover: ke,
	resetStyles: je
}, Be = {
	payload: Me,
	behavior: "menu",
	role: "menu",
	dismissal: w,
	placement: Ee,
	presentation: Re
}, Ve = {
	behavior: "select",
	modal: "pointer",
	dismissal: w,
	placement: Ee,
	presentation: Re
};
// node_modules/@ui-sdk/core/dist/foundation/popups/modal-attribute.js
function He(e) {
	if (e !== null) return e === "false" ? !1 : e === "pointer" || e === "trap-focus" ? e : !0;
}
function Ue(e) {
	if (e !== null) return e === "false" ? !1 : e !== "pointer" || "pointer";
}
export { Ve as a, Te as c, C as d, ze as i, T as l, Ue as n, Le as o, Be as r, we as s, He as t, S as u };
