import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t } from "./jsx-runtime-CeLZwjoV.js";
import { F as n, N as r, j as i } from "./use-primitive-pI7agA-m.js";
import { G as a, c as o, s, u as c, v as l } from "./popup-S29s1Wk-.js";
import { a as u, s as d } from "./events-BMltcvYJ.js";
import { c as f, s as p } from "./presence-j-JhlKVp.js";
import { t as m } from "./env-DFdBg4kd.js";
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-steps.js
function h(e, t) {
	return a(Promise.resolve({
		reason: e,
		source: p(e, t)
	}));
}
function g(e) {
	let { popup: t, store: n, rules: r = {} } = e, i = "imperative", o, s, c;
	t.observe((e) => {
		let t = e ? void 0 : s ?? {
			reason: i,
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
				promise: a(new Promise((t) => e = t)),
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
	function d(a, o) {
		let { event: s, signal: u } = a;
		if (u?.aborted) return {
			opened: !1,
			result: h(i)
		};
		let d = a.reason ?? (s ? "trigger-press" : i), f = o ?? d, p = {
			...a,
			reason: f,
			payloadReason: d
		}, m = !1, g = (n = a.by ?? "imperative") => {
			c = a.anchor;
			let r = e.payload?.opening(a.trigger, a.payload, {
				reason: d,
				event: s
			});
			return t.opening(n, s), m = e.change(!0, {
				reason: f,
				event: s
			}), m || r?.(), m;
		};
		return n.get().open ? (t.opener() === "hover" && a.by !== "hover" && t.opening(a.by ?? "imperative", s), a.trigger === void 0 && e.payload?.reopening(a, { reason: d }) && a.anchor && (c = a.anchor), r.reopen?.(p, g), {
			opened: m,
			result: l(u)
		}) : (r.open ? r.open(p, g) : g(), {
			opened: m,
			result: m ? l(u) : h(f, s)
		});
	}
	function f(a = {}) {
		if (!n.get().open) return !1;
		let { event: o, returnValue: c } = a, l = a.reason ?? i;
		if (e.dismissal && !e.dismissal.allows(l, o)) return !1;
		let u = !1, d = () => {
			s = {
				reason: l,
				source: p(l, o),
				returnValue: c
			}, t.returnFocus(a.focus ?? e.returnFocus ?? !0);
			let n = e.change(!1, {
				reason: l,
				event: o,
				...c !== void 0 && { returnValue: c }
			});
			return n || (t.returnFocus(!0), s = void 0), u = n, n;
		};
		return r.close ? r.close({
			...a,
			reason: l
		}, d) : d(), u;
	}
	function m({ trigger: t, payload: n, anchor: r, reason: i, event: a }) {
		c = r, e.payload?.handOver(t, n, {
			reason: i,
			event: a
		});
	}
	let g = (e, t) => d({
		reason: i,
		event: t
	}, e).opened;
	return {
		api: {
			isOpen: () => n.get().open,
			setOpen: (e, { reason: t, event: n } = {}) => e ? g(t, n) : f({
				reason: t,
				event: n
			}),
			open: (e = {}) => u({
				...e,
				reason: e.reason ?? i
			}),
			close: ({ reason: e, event: t, returnValue: n } = {}) => f({
				reason: e,
				event: t,
				returnValue: n
			}),
			toggle: ({ reason: e, event: t } = {}) => n.get().open ? f({
				reason: e,
				event: t
			}) : g(e, t)
		},
		show: u,
		attempt: d,
		hide: f,
		takeOver: m,
		result: l,
		anchor: () => c
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/create-popup.js
function _(e, t) {
	let n = e, { store: r, element: a, options: l } = n, { preset: u } = t, d = t.slot ?? "content", p = t.trigger ?? "trigger", m = f(n), h = (e) => e !== void 0 && n.props(d, e) || s(n, d)[0]?.props || n.props(d) || {}, _ = () => {
		if (C?.trigger) return C.trigger();
		let e = r.get().trigger;
		return e !== null && a(p, e) || a(p);
	}, v = null, y, b = () => {
		let e = r.get().trigger;
		if (C?.trigger || e === null || e === v) return _();
		let t = y ?? s(n, p).length <= 1;
		return a(p, e) ?? (t ? a(p) : void 0);
	}, x = r.get().open;
	r.subscribe(() => {
		let { open: e, trigger: t } = r.get();
		e !== x && (x = e, e && (v = t !== null && !a(p, t) ? t : null, y = s(n, p).length <= 1));
	});
	let S = {
		label: n.label,
		role: t.role ?? u.role,
		store: r,
		options: l,
		onOptions: n.onOptions,
		onDestroy: n.onDestroy,
		element: a,
		parts: n.parts,
		preset: u,
		get popup() {
			return P;
		},
		get control() {
			return F;
		},
		triggerElement: _,
		triggerSlot: p,
		triggerDisabled: (e) => !!n.props(p, e)?.disabled,
		contentProps: h
	}, C = S.rules = t.rules?.(S), w = u.dismissal?.(l, C), T = u.presentation?.(S, w), E = u.press?.(S), D = u.group?.(S), O = u.hover?.(S, D), k = u.focus?.(S), A = u.triggerName?.(S);
	u.resetStyles?.prepare(n.label, d), u.placement?.prepare();
	function j(e, t) {
		if (u.modal !== void 0) return { modal: e.modal ?? (t.presentation === "sheet" || u.modal) };
	}
	function M() {
		let e = j(l(), r.get());
		e && r.set(e);
	}
	function N(e, t) {
		C?.dismiss ? C.dismiss(e, t) : F.hide({
			reason: e,
			...t
		});
	}
	let P = o({
		...t.behavior,
		preset: u.behavior,
		position: u.placement?.position,
		owner: {
			component: n.label,
			id: n.id
		},
		store: r,
		trigger: _,
		returnTrigger: b,
		contains: (e, t) => C?.contains ? C.contains(e, t) : !!_()?.contains(e) || !!E?.contains(e, t),
		close: N,
		modal: () => C?.modal?.() ?? c(r.get().modal),
		parent: () => C?.parent?.(),
		persistent: () => C?.persistent?.() ?? [],
		finalFocus: () => h().finalFocus,
		onEscape: (e) => C?.onEscape ? C.onEscape(e) : N("escape-key", {
			event: e,
			focus: !0
		}),
		onShow: (e) => C?.onShow?.(e),
		onOpenChange(e, t) {
			C?.onOpenChange?.(e, t), D?.change(e), e ? (T?.open(), M()) : (O?.clear(), k?.clear());
		},
		onOpenChangeComplete(e, t) {
			C?.onOpenChangeComplete?.(e, t), l().onOpenChangeComplete?.(e);
		}
	}), F = g({
		dismissal: w,
		popup: P,
		store: r,
		payload: u.payload?.(r, (e, t) => m("payload", e, t)),
		change: (e, t) => m("open", e, {
			...t,
			...C?.details?.()
		}),
		onDestroy: n.onDestroy,
		get returnFocus() {
			return C?.returnFocus;
		},
		rules: {
			open(e, t) {
				O?.clear(), D?.opening(e.event), C?.open ? C.open(e, t) : t();
			},
			reopen(e) {
				if (O?.clear(), C?.reopen) return C.reopen(e);
				let { trigger: t, payload: n, payloadReason: i, event: a } = e;
				t !== void 0 && t !== r.get().trigger && F.takeOver({
					trigger: t,
					payload: n,
					reason: i,
					event: a
				});
			},
			close: (e, t) => C?.close ? C.close(e, t) : t()
		}
	});
	M(), i(n, ["modal"], (e, t, n) => j(n, {
		...t,
		...e
	}));
	let I = r.get().modal;
	r.subscribe(() => {
		let { modal: e } = r.get();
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
		getPayload: () => r.get().payload,
		focus: () => _()?.focus(),
		internal: Object.assign(S, L)
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/dismissal.js
function v(e, t = {}) {
	let r = () => e().dismissible !== !1, i = (t, n) => e().onDismissAttempt?.({
		reason: t,
		event: n
	});
	return {
		allows(e, a) {
			let o = t.refusal?.(e) ?? (n(e) && !r() ? "attempt" : void 0);
			return !o || (o === "attempt" && e !== "focus-out" && e !== "window-blur" && (i(e, a), t.refused?.(e)), !1);
		},
		sheet: {
			dismissible: r,
			onDismissAttempt: (e) => i("swipe", e)
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/sides.js
function y(e, t = !1) {
	return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
var b = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
}, x;
function S() {
	return x ??= typeof CSS < "u" && typeof CSS.supports == "function" && [
		"position-anchor: --a",
		"position-try-fallbacks: flip-y",
		"position-visibility: always"
	].every((e) => CSS.supports(e)), x;
}
var C = (e) => {
	let t = document.documentElement;
	return !e.x && !e.y && Math.abs(e.width - t.clientWidth) < 1 && Math.abs(e.height - t.clientHeight) < 1;
};
function w(e, t, n, r, i) {
	if (!S() || e.getRootNode() !== n.getRootNode() || !(t.width || t.height) || !C(i)) return !1;
	let a = (e) => e.split(",").some((e) => parseFloat(e) > 0);
	return !a(r.transitionDuration) && (r.animationName === "none" || !a(r.animationDuration));
}
function T(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o, collisionPadding: s } = r, c = t === "top" || t === "bottom", [l, u] = c ? ["left", "right"] : ["top", "bottom"], d = c ? i.width : i.height, f = n === "start" ? `anchor(${l}) + ${o}px` : n === "end" ? `anchor(${u}) - ${d + o}px` : `anchor(center) - ${d / 2 - o}px`, p = b[t];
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
var E = /* @__PURE__ */ new WeakMap(), D = 0;
function O(e) {
	let t = E.get(e);
	if (t || (t = `--ui-anchor-${++D}`, E.set(e, t)), !e.style.getPropertyValue("anchor-name").split(",").some((e) => e.trim() === t)) {
		let n = getComputedStyle(e).getPropertyValue("anchor-name");
		e.style.setProperty("anchor-name", n && n !== "none" ? `${n}, ${t}` : t);
	}
	return t;
}
function k(e) {
	let t = E.get(e), n = e.style.getPropertyValue("anchor-name").split(",").map((e) => e.trim()).filter((e) => e && e !== t);
	n.length ? e.style.setProperty("anchor-name", n.join(", ")) : e.style.removeProperty("anchor-name"), e.getAttribute("style") || e.removeAttribute("style");
}
// node_modules/@ui-sdk/core/dist/foundation/platform/moves.js
var A = /* @__PURE__ */ new Map(), j = () => {}, M = j, N = (e) => A.forEach((t, n) => e.target instanceof Node && t?.contains(e.target) || n()), P = (e) => A.forEach((t, n) => e.some((e) => e.attributeName != "aria-activedescendant" && !t?.contains(e.target)) && n());
function F() {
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
	for (let [e, r] of n) for (let n of r) e?.addEventListener(n, N, t);
	let r = new MutationObserver(P);
	return r.observe(document, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		e.abort(), r.disconnect();
	};
}
var I = /* @__PURE__ */ new Map();
function L(e) {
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
	]) e.addEventListener(t, N, n);
	let r = new MutationObserver(P);
	return r.observe(e, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		t.abort(), r.disconnect();
	};
}
function R(e) {
	let t = [];
	for (let n = e; n;) n.nodeType === 11 && "host" in n ? (t.push(n), n = n.host) : n = n.assignedSlot ?? n.parentNode;
	return t;
}
function ee(e) {
	let t = [...e];
	for (let e of t) {
		let t = I.get(e) ?? {
			count: 0,
			stop: L(e)
		};
		t.count++, I.set(e, t);
	}
	return () => {
		for (let e of t.splice(0)) {
			let t = I.get(e);
			--t.count || (t.stop(), I.delete(e));
		}
	};
}
function z(e, t) {
	A.size || (M = F());
	let n = typeof ResizeObserver == "function" ? new ResizeObserver(e) : void 0;
	return t && n?.observe(t), A.set(e, n && t), () => {
		n?.disconnect(), A.delete(e), A.size || (M(), M = j);
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/position.js
function B(e) {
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
function te(e) {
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
var V = (e) => e === "top" || e === "bottom";
function H(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o } = i, s = n === "top" || n === "bottom", c = 0, l = 0;
	return n === "bottom" && (l = e.y + e.height + a), n === "top" && (l = e.y - t.height - a), n === "right" && (c = e.x + e.width + a), n === "left" && (c = e.x - t.width - a), s ? (r === "start" && (c = e.x + o), r === "center" && (c = e.x + e.width / 2 - t.width / 2 + o), r === "end" && (c = e.x + e.width - t.width - o)) : (r === "start" && (l = e.y + o), r === "center" && (l = e.y + e.height / 2 - t.height / 2 + o), r === "end" && (l = e.y + e.height - t.height - o)), {
		x: c,
		y: l
	};
}
function U(e, t, n, r, i) {
	return e === "bottom" ? t.y + n.height - (r.y + r.height - i) : e === "top" ? r.y + i - t.y : e === "right" ? t.x + n.width - (r.x + r.width - i) : r.x + i - t.x;
}
function W(e, t, n, r) {
	let { sideOffset: i, collisionPadding: a } = r, o = e === "bottom" ? n.y + n.height - a - (t.y + t.height + i) : e === "top" ? t.y - i - a - n.y : n.height - a * 2, s = e === "right" ? n.x + n.width - a - (t.x + t.width + i) : e === "left" ? t.x - i - a - n.x : n.width - a * 2;
	return {
		width: Math.max(0, s),
		height: Math.max(0, o)
	};
}
var ne = (e, t, n = !1) => n && V(e) && t !== "center" ? t === "start" ? "end" : "start" : t, G = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function re(e, t, n, r) {
	let i = {
		x: 0,
		y: 0,
		...n
	}, a = {
		...r,
		side: y(r.side, r.rtl)
	}, o = ne(a.side, a.align, a.rtl), s = a.side, c = H(e, t, s, o, a), l = U(s, c, t, i, a.collisionPadding);
	if (l > 0) {
		let n = b[s], r = H(e, t, n, o, a);
		U(n, r, t, i, a.collisionPadding) < l && (s = n, c = r);
	}
	let u = a.collisionPadding, d = W(s, e, i, a);
	if (U(s, c, t, i, u) > 0 && ((s === "top" || s === "bottom") && t.height && e.height >= t.height ? (c.y = G(G(c.y, i.y + u, i.y + i.height - t.height - u), e.y, e.y + e.height - t.height), d.height = Math.max(0, i.height - u * 2)) : (s === "left" || s === "right") && t.width && e.width >= t.width && (c.x = G(G(c.x, i.x + u, i.x + i.width - t.width - u), e.x, e.x + e.width - t.width), d.width = Math.max(0, i.width - u * 2))), s === "top" || s === "bottom") {
		let n = G(c.x, i.x + u, i.x + i.width - t.width - u);
		c.x = n === c.x ? n : G(n, e.x - t.width, e.x + e.width);
	} else {
		let n = G(c.y, i.y + u, i.y + i.height - t.height - u);
		c.y = n === c.y ? n : G(n, e.y - t.height, e.y + e.height);
	}
	return {
		...c,
		side: s,
		align: a.align,
		available: d
	};
}
var K = 3, q = 500, J = ["--available-height", "--available-width"], Y = !1;
function ie() {
	Y || (Y = !0, u(() => d(J)));
}
function ae(e) {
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
function oe() {
	let e = window.visualViewport;
	return {
		x: e?.offsetLeft ?? 0,
		y: e?.offsetTop ?? 0,
		width: e?.width ?? document.documentElement.clientWidth,
		height: e?.height ?? document.documentElement.clientHeight
	};
}
function X(e, t, n = {}) {
	let r = () => typeof n == "function" ? n() : n, i = () => typeof e == "function" ? e() : e, a = (e) => ({
		side: e.side ?? "bottom",
		align: e.align ?? "start",
		sideOffset: Number(e.sideOffset ?? 4),
		alignOffset: Number(e.alignOffset ?? 0),
		collisionPadding: Number(e.collisionPadding ?? 8)
	});
	d(J), Object.assign(t.style, {
		position: "fixed",
		inset: "auto",
		margin: "0",
		left: "0",
		top: "0"
	});
	let o = ae(t), s = getComputedStyle(t), c, l = "", u = !1, f = !1, p = !1, m = [], h = () => {}, g = !1, _, v = {
		left: "0",
		top: "0"
	}, b, x = /* @__PURE__ */ new Set();
	function S(e = {
		left: "0",
		top: "0"
	}) {
		_ && k(_.anchor), _ = void 0;
		for (let e of x) o.style(e, "");
		x.clear(), l = "", o.style("inset", "auto"), o.style("margin", "0"), o.style("left", e.left), o.style("top", e.top);
	}
	function E() {
		if (p) return !1;
		let e = r(), n = a(e), d = Number(e.arrowPadding ?? 6), D = i();
		if (!D) return !1;
		let k = "nodeType" in D ? D : void 0, A = k && B(k);
		if (k && u && (!k.isConnected || !A)) return _ && S(v), !1;
		let j = k ? R(k) : [];
		(j.length !== m.length || j.some((e, t) => e !== m[t])) && (h(), m = j, h = ee(j)), f = !k && "getBoundingClientRect" in D;
		let M = oe();
		if (_ && (k !== _.anchor || !C(M)) && S(), g) _ && O(_.anchor);
		else if (g = !0, k && A && w(k, A, t, s, M)) _ = {
			anchor: k,
			name: O(k)
		};
		else for (let e of se) t.style.getPropertyValue(e) && t.style.removeProperty(e);
		let N = !u, P = t.style.transition;
		N && (t.style.transition = "none");
		let F = te(A ?? D), I = {
			width: t.offsetWidth,
			height: t.offsetHeight
		}, L = ce(e), z = L ? {
			width: L.offsetWidth,
			height: L.offsetHeight
		} : void 0, H = [
			F.x,
			F.y,
			F.width,
			F.height,
			I.width,
			I.height,
			M.x,
			M.y,
			M.width,
			M.height,
			z?.width,
			z?.height,
			...Object.values(n),
			d
		].join();
		if (H === l && (!L || L === c?.el)) return !1;
		l = H;
		let U = {
			left: t.clientLeft,
			top: t.clientTop,
			width: t.clientWidth,
			height: t.clientHeight
		}, W = s.direction === "rtl", G = le(s, I);
		if (_) {
			let e = y(n.side, W), t = T(_.name, e, ne(e, n.align, W), n, G);
			for (let [e, n] of Object.entries(t)) x.add(e), o.style(e, n);
		}
		let K = de(t.getBoundingClientRect(), G, s), { scale: q } = K, J = {
			width: G.width * q.x,
			height: G.height * q.y
		}, Y = {
			...n,
			sideOffset: n.sideOffset * (V(n.side) ? q.y : q.x),
			alignOffset: n.alignOffset * (V(n.side) ? q.x : q.y),
			rtl: W
		}, ie = {
			x: F.x,
			y: F.y,
			width: F.width,
			height: F.height
		}, X = re(ie, J, M, Y), Z = b;
		b = ie;
		let ue = (e) => Math.abs(K.x - e.x) <= 1 && Math.abs(K.y - e.y) <= 1;
		if (_) {
			let e = ue(X), n = !e && !!Z && ue(re(Z, J, M, Y));
			if (!e && !n) return S(), t.style.transition = P, E();
			n && (l = ""), v = {
				left: `${parseFloat(s.left) + parseFloat(s.marginLeft)}px`,
				top: `${parseFloat(s.top) + parseFloat(s.marginTop)}px`
			};
		} else {
			let e = {
				x: K.x - (parseFloat(s.left) || 0) * q.x,
				y: K.y - (parseFloat(s.top) || 0) * q.y
			}, n = t.ownerDocument.defaultView?.devicePixelRatio || 1, r = (e) => Math.round(e * n) / n;
			o.style("left", `${r((X.x - e.x) / q.x)}px`), o.style("top", `${r((X.y - e.y) / q.y)}px`);
		}
		let Q = V(X.side) ? q.x : q.y;
		N && (u = !0, s.left, t.style.transition = P), o.attribute("data-side", X.side), o.attribute("data-align", X.align), o.style("--available-height", `${X.available.height / q.y}px`), o.style("--available-width", `${X.available.width / q.x}px`), o.style("--anchor-width", `${F.width / q.x}px`), o.style("--anchor-height", `${F.height / q.y}px`);
		let [he, ge] = me(X.side, X.align, W, F, J, X);
		o.style("--transform-origin", `${Math.round(he / q.x)}px ${Math.round(ge / q.y)}px`);
		let _e = {
			x: X.x + U.left * q.x,
			y: X.y + U.top * q.y,
			width: U.width * q.x,
			height: U.height * q.y
		}, ve = pe(F, _e, X.side, d * Q);
		if (o.style("--arrow-offset", `${Math.round(ve / Q)}px`), L && z) {
			let e = fe(F, {
				..._e,
				...J
			}, {
				width: z.width * q.x,
				height: z.height * q.y
			}, X.side, d * Q), t = Math.round(e.offset / Q);
			c?.el !== L && (c = {
				el: L,
				write: ae(L)
			});
			let { write: n } = c;
			n.style("position", "absolute"), n.style("left", V(X.side) ? `${t}px` : ""), n.style("top", V(X.side) ? "" : `${t}px`), n.attribute("data-side", X.side), n.attribute("data-align", X.align), n.attribute("data-arrow-clamped", e.clamped ? "" : null);
		}
		return !0;
	}
	let D = 0, A = 0;
	function j() {
		D = 0, A = E() ? 0 : A + 1, (A < K || f) && (D = requestAnimationFrame(j));
	}
	function M() {
		A = 0, D ||= requestAnimationFrame(j);
	}
	let N = z(M, t), P = setInterval(() => D || E() && M(), q);
	E(), M();
	let F = () => {
		cancelAnimationFrame(D), clearInterval(P), N(), h(), m = [], p = !0;
	}, I = r(), L = Z(I), H = ce(I);
	function U() {
		let e = r(), t = Z(e), n = ce(e);
		(t !== L || n !== H) && (L = t, H = n, M());
	}
	return Object.assign(F, {
		follow: U,
		place() {
			u = !1, l = "", o.reset(), c?.write.reset(), E();
		}
	});
}
var se = [
	"position-anchor",
	"position-try-fallbacks",
	"position-visibility"
], ce = (e) => typeof e.arrow == "function" ? e.arrow() : e.arrow, Z = (e) => [
	e.side,
	e.align,
	e.sideOffset,
	e.alignOffset,
	e.collisionPadding,
	e.arrowPadding
].join();
function le(e, t) {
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
var ue = (e) => {
	let t = parseFloat(e) || 0;
	return e.endsWith("turn") ? t * 2 * Math.PI : e.endsWith("grad") ? t * Math.PI / 200 : e.endsWith("rad") ? t : t * Math.PI / 180;
};
function de(e, t, n) {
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
	], _ = l.length ? ue(l[l.length - 1]) : 0, [v, y] = [Math.cos(_), Math.sin(_)], b = [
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
	], I = F.map(([e]) => e), L = F.map(([, e]) => e), R = Math.min(...I), ee = Math.min(...L), z = (e, t, n = !1) => t > .01 && Math.abs(e - t) >= (n ? .05 : 1) ? e / t : 1, B = {
		x: z(e.width, Math.max(...I) - R, t.exact?.width),
		y: z(e.height, Math.max(...L) - ee, t.exact?.height)
	};
	return {
		x: e.x - B.x * R,
		y: e.y - B.y * ee,
		scale: B
	};
}
function fe(e, t, n, r, i) {
	let a = r === "top" || r === "bottom", o = a ? n.width : n.height, s = (a ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y) - o / 2, c = (a ? t.width : t.height) - o - i, l = Math.max(i, Math.min(s, c));
	return {
		offset: Math.round(l),
		clamped: Math.abs(l - s) > .5
	};
}
function pe(e, t, n, r) {
	let i = n === "top" || n === "bottom", a = i ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y, o = i ? t.width : t.height;
	return Math.round(Math.min(Math.max(a, r), Math.max(r, o - r)));
}
function me(e, t, n, r, i, a) {
	if (e === "top" || e === "bottom") {
		let o = n ? r.right - a.x : r.left - a.x, s = n ? r.left - a.x : r.right - a.x;
		return [t === "center" ? r.left + r.width / 2 - a.x : t === "start" ? o : s, e === "bottom" ? 0 : i.height];
	}
	let o = t === "center" ? r.top + r.height / 2 - a.y : t === "start" ? r.top - a.y : r.bottom - a.y;
	return [e === "right" ? 0 : i.width, o];
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-features.js
function Q(e, t, n) {
	if (typeof t != "string") return t ?? n();
	let r = e.getRootNode();
	return (r === e.ownerDocument ? null : r.querySelector(t)) ?? e.ownerDocument.querySelector(t);
}
function he(e, t, n) {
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
var ge = {
	position: X,
	prepare: () => r(ie),
	anchor: Q,
	options: he
};
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-payload.js
function _e(e, t) {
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
var ve, ye = () => ve ??= import("./sheet-presentation-D1jMui_z.js"), be = (e) => m && matchMedia(e).matches;
function xe(e, t, n, r, i) {
	let a = () => {
		let e = n(), t = e === "auto" && be("(max-width: 640px) and (pointer: coarse)");
		return e === "sheet" || t ? "sheet" : r;
	}, o = () => e.set({ presentation: a() }), s = n();
	return s === "sheet" && o(), m && !ve && (s === "sheet" || s === "auto" && be("(pointer: coarse)")) && (window.requestIdleCallback ?? setTimeout)(() => ye().then((e) => e.prepareVariables())), {
		open: o,
		resolve: a,
		bind(r, a) {
			let s = t();
			if (n() === "auto" && s.opener() === "initial" && e.get().open && queueMicrotask(o), e.get().presentation !== "sheet") return s.bind(r, a);
			let c, u = !1, d = () => r.hidden ||= !0, f = new MutationObserver(d), p = (e) => {
				f.disconnect(), u || (c = e());
			};
			ye().then(({ presentSheet: e }) => p(() => e(r, s, {
				...i?.sheet,
				...a
			})), () => p(() => s.bind(r, a))), d(), f.observe(r, { attributeFilter: ["hidden"] });
			let m = l(r);
			return () => {
				u = !0, f.disconnect(), m(), c?.();
			};
		}
	};
}
var Se = (e, t, n) => t ?? (e === "sheet" || n);
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-presets.js
function Ce(e, t) {
	let n = e.preset.behavior === "dialog";
	return n && e.store.set({ presentation: "dialog" }), xe(e.store, () => e.popup, () => e.rules?.presentation ? e.rules.presentation() : e.options().presentation, n ? "dialog" : "popover", t);
}
var we = {
	payload: _e,
	behavior: "menu",
	role: "menu",
	dismissal: v,
	placement: ge,
	presentation: Ce
}, Te = {
	behavior: "select",
	modal: "pointer",
	dismissal: v,
	placement: ge,
	presentation: Ce
};
// node_modules/@ui-sdk/core/dist/foundation/popups/modal-attribute.js
function Ee(e) {
	if (e !== null) return e === "false" ? !1 : e !== "pointer" || "pointer";
}
// node_modules/@ui-sdk/react/dist/children.js
var $ = /* @__PURE__ */ e(t(), 1);
function De(e, t) {
	for (let n of $.Children.toArray(e)) if ($.isValidElement(n) && (n.type === t || De(n.props.children, t))) return !0;
	return !1;
}
var Oe = $.createContext(null);
function ke(e) {
	let [t, n] = $.useState(0), r = $.useCallback(() => (n((e) => e + 1), () => n((e) => e - 1)), []);
	return [t > 0, e ? r : null];
}
var Ae = Oe.Provider;
function je() {
	let e = $.useContext(Oe);
	$.useLayoutEffect(() => e?.(), [e]);
}
var Me = /* @__PURE__ */ Symbol.for("ui-sdk.not-label");
function Ne(e, t, n) {
	e.learnLabels((r) => {
		let i = [], a = (e) => typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(a).join("") : $.isValidElement(e) && !n.has(e.type) && !e.type[Me] && !e.props["aria-hidden"] ? a(e.props.children) : "", o = (t) => {
			if (Array.isArray(t)) return t.forEach(o);
			if (!$.isValidElement(t)) return;
			let { value: n, label: s, children: c } = t.props;
			if (n === void 0 || typeof t.type == "string" || !r.has(e.keyOf(n))) return o(c);
			let l = typeof s == "string" ? s : a(c).replace(/\s+/g, " ").trim();
			l && i.push({
				value: n,
				label: l
			});
		};
		return o(t), i;
	});
}
export { ke as a, Te as c, he as d, y as f, je as i, Se as l, De as n, Ee as o, _ as p, Ne as r, we as s, Ae as t, Q as u };
