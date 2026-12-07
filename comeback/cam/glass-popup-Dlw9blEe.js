import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { i as r, o as i } from "./glass-layer-Cm8-kkmL.js";
import { n as a, t as o } from "./dom-snapshot-l-MGEeLN.js";
import { C as s, S as c, _ as l, a as u, b as d, c as f, f as p, h as m, i as h, l as g, m as _, n as v, p as y, r as b, s as x, u as S, v as C, w, x as T, y as E } from "./engine-CDeSXBpO.js";
import { C as D, G as O, H as k, J as A, K as j, S as M, V as N, W as P, X as F } from "./use-primitive-BNPjnd12.js";
import { G as I, c as L, s as R, u as z, v as B } from "./popup-RwDytneV.js";
import { a as V, s as ee } from "./events-BMltcvYJ.js";
import { t as H } from "./env-DFdBg4kd.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/selects.js
var te = (e) => typeof e == "object" && !!e && !Array.isArray(e), ne = /* @__PURE__ */ new WeakMap();
function re(e) {
	let t = ne.get(e);
	if (t) return t;
	let n = {
		selectors: /* @__PURE__ */ new Map(),
		selecting: /* @__PURE__ */ new Map()
	};
	return ne.set(e, n), e.setFanout((t, r, i) => {
		let a = e.get();
		for (let e of t) {
			let t = n.selecting.get(e);
			if (!t) continue;
			let o = (t) => n.selectors.get(`${String(e)}:${t}`)?.forEach(i), s = r[e];
			for (let [n, r] of t) n(s, a[e], o) === !0 && r.forEach(i);
		}
	}), n;
}
function ie(e) {
	let t = Object.entries(e).filter(([, e]) => te(e) || typeof e == "function" || e.length > 0), n = (e, t) => te(e) ? e.values(t) : typeof e == "function" ? e(t) : e, r = (e, r) => {
		let i = N(e, r);
		return t.map(([e, t]) => [e, n(t, i)]);
	};
	return {
		reading(t, r) {
			let i = N(t, r);
			return new Map(Object.entries(e).flatMap(([e, t]) => te(t) ? [] : [[e, n(t, i)]]));
		},
		selection(e, t) {
			let n = r(e, t);
			return n.length ? JSON.stringify(n) : "";
		},
		subscribe(t, n, i) {
			let a = [P(t.store, e, n)];
			for (let [o, s] of r(t, i)) {
				let r = e[o], i = te(r) ? r.moved : oe;
				a.push(...s.map((e) => U(t.store, o, e, n, i))), i !== oe && a.push(ae(t.store, o, i, n));
			}
			return () => a.forEach((e) => e());
		}
	};
}
function U(e, t, n, r, i = oe) {
	let a = ae(e, t, i, () => {}), o = k(re(e).selectors, `${String(t)}:${n}`, r);
	return () => {
		o(), a();
	};
}
function ae(e, t, n, r) {
	let { selecting: i } = re(e), a = i.get(t);
	a || i.set(t, a = /* @__PURE__ */ new Map());
	let o = k(a, n, r);
	return () => {
		o(), !a.size && i.get(t) === a && i.delete(t);
	};
}
function oe(e, t, n) {
	if (e == null ? e = ue(t, e) : t ??= ue(e, t), se(e) && se(t)) {
		for (let r in e) Object.hasOwn(t, r) && Object.is(e[r], t[r]) || n(r);
		for (let r in t) Object.hasOwn(e, r) || n(r);
		return;
	}
	if (!Array.isArray(e) || !Array.isArray(t)) return [e, t].forEach(n);
	let r = 0, i = 0;
	for (; r < e.length && e[r] === t[r];) r++;
	for (; i < e.length - r && i < t.length - r && e[e.length - 1 - i] === t[t.length - 1 - i];) i++;
	for (let a of [e, t]) for (let e = r; e < a.length - i; e++) n(a[e]);
}
var se = (e) => !!e && Object.getPrototypeOf(e) === Object.prototype, ce = [], le = {}, ue = (e, t) => Array.isArray(e) ? ce : se(e) ? le : t, de = /* @__PURE__ */ new WeakMap();
function fe(e, t) {
	let n = de.get(e);
	if (n) {
		n.push(t);
		return;
	}
	let r = [t];
	de.set(e, r), O(() => {
		de.delete(e);
		let t = {};
		for (let e of r) e(t);
		e.set(t);
	});
}
function pe(e, t, n) {
	let r = (n) => fe(e, (r) => {
		r[t] = n(r[t] ?? e.get()[t]);
	}), i = !0, a = !1;
	return r((e) => i ? (a = !0, [...e, n]) : e), () => {
		i = !1, r((e) => {
			if (!a) return e;
			let t = e.indexOf(n);
			return t === -1 ? e : e.filter((e, n) => n !== t);
		});
	};
}
function me(e, t, { now: n = !1 } = {}) {
	let r = (r) => n ? e.set({ [t]: r }) : fe(e, (e) => e[t] = r);
	return r(!0), () => r(!1);
}
function he(e, t) {
	fe(e, (n) => {
		n[t] === void 0 && e.get()[t] === null && (n[t] = !1);
	});
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-steps.js
function ge(e, t) {
	return I(Promise.resolve({
		reason: e,
		source: M(e, t)
	}));
}
function _e(e) {
	let { popup: t, store: n, rules: r = {} } = e, i = "imperative", a, o, s;
	t.observe((e) => {
		let t = e ? void 0 : o ?? {
			reason: i,
			source: "programmatic"
		};
		if (o = void 0, t) return a?.resolve(t), a = void 0, t;
	}), e.onDestroy(() => {
		a?.resolve({
			reason: "unmount",
			source: "programmatic"
		}), a = void 0;
	});
	function c(e) {
		if (!a) {
			let e;
			a = {
				promise: I(new Promise((t) => e = t)),
				resolve: e
			};
		}
		if (e && !e.aborted) {
			let n = () => t.requestClose("imperative");
			e.addEventListener("abort", n, { once: !0 }), a.promise.then(() => e.removeEventListener("abort", n));
		}
		return a.promise;
	}
	function l(e = {}, t) {
		return u(e, t).result;
	}
	function u(a, o) {
		let { event: l, signal: u } = a;
		if (u?.aborted) return {
			opened: !1,
			result: ge(i)
		};
		let d = a.reason ?? (l ? "trigger-press" : i), f = o ?? d, p = {
			...a,
			reason: f,
			payloadReason: d
		}, m = !1, h = (n = a.by ?? "imperative") => {
			s = a.anchor;
			let r = e.payload?.opening(a.trigger, a.payload, {
				reason: d,
				event: l
			});
			return t.opening(n, l), m = e.change(!0, {
				reason: f,
				event: l
			}), m || r?.(), m;
		};
		return n.get().open ? (t.opener() === "hover" && a.by !== "hover" && t.opening(a.by ?? "imperative", l), a.trigger === void 0 && e.payload?.reopening(a, { reason: d }) && a.anchor && (s = a.anchor), r.reopen?.(p, h), {
			opened: m,
			result: c(u)
		}) : (r.open ? r.open(p, h) : h(), {
			opened: m,
			result: m ? c(u) : ge(f, l)
		});
	}
	function d(a = {}) {
		if (!n.get().open) return !1;
		let { event: s, returnValue: c } = a, l = a.reason ?? i;
		if (e.dismissal && !e.dismissal.allows(l, s)) return !1;
		let u = !1, d = () => {
			o = {
				reason: l,
				source: M(l, s),
				returnValue: c
			}, t.returnFocus(a.focus ?? e.returnFocus ?? !0);
			let n = e.change(!1, {
				reason: l,
				event: s,
				...c !== void 0 && { returnValue: c }
			});
			return n || (t.returnFocus(!0), o = void 0), u = n, n;
		};
		return r.close ? r.close({
			...a,
			reason: l
		}, d) : d(), u;
	}
	function f({ trigger: t, payload: n, anchor: r, reason: i, event: a }) {
		s = r, e.payload?.handOver(t, n, {
			reason: i,
			event: a
		});
	}
	let p = (e, t) => u({
		reason: i,
		event: t
	}, e).opened;
	return {
		api: {
			isOpen: () => n.get().open,
			setOpen: (e, { reason: t, event: n } = {}) => e ? p(t, n) : d({
				reason: t,
				event: n
			}),
			open: (e = {}) => l({
				...e,
				reason: e.reason ?? i
			}),
			close: ({ reason: e, event: t, returnValue: n } = {}) => d({
				reason: e,
				event: t,
				returnValue: n
			}),
			toggle: ({ reason: e, event: t } = {}) => n.get().open ? d({
				reason: e,
				event: t
			}) : p(e, t)
		},
		show: l,
		attempt: u,
		hide: d,
		takeOver: f,
		result: c,
		anchor: () => s
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/create-popup.js
function ve(e, t) {
	let n = e, { store: r, element: i, options: a } = n, { preset: o } = t, s = t.slot ?? "content", c = t.trigger ?? "trigger", l = D(n), u = (e) => e !== void 0 && n.props(s, e) || R(n, s)[0]?.props || n.props(s) || {}, d = () => {
		if (_?.trigger) return _.trigger();
		let e = r.get().trigger;
		return e !== null && i(c, e) || i(c);
	}, f = null, p, m = () => {
		let e = r.get().trigger;
		if (_?.trigger || e === null || e === f) return d();
		let t = p ?? R(n, c).length <= 1;
		return i(c, e) ?? (t ? i(c) : void 0);
	}, h = r.get().open;
	r.subscribe(() => {
		let { open: e, trigger: t } = r.get();
		e !== h && (h = e, e && (f = t !== null && !i(c, t) ? t : null, p = R(n, c).length <= 1));
	});
	let g = {
		label: n.label,
		role: t.role ?? o.role,
		store: r,
		options: a,
		onOptions: n.onOptions,
		onDestroy: n.onDestroy,
		element: i,
		parts: n.parts,
		preset: o,
		get popup() {
			return k;
		},
		get control() {
			return A;
		},
		triggerElement: d,
		triggerSlot: c,
		triggerDisabled: (e) => !!n.props(c, e)?.disabled,
		contentProps: u
	}, _ = g.rules = t.rules?.(g), v = o.dismissal?.(a, _), y = o.presentation?.(g, v), b = o.press?.(g), x = o.group?.(g), S = o.hover?.(g, x), C = o.focus?.(g), w = o.triggerName?.(g);
	o.resetStyles?.prepare(n.label, s), o.placement?.prepare();
	function T(e, t) {
		if (o.modal !== void 0) return { modal: e.modal ?? (t.presentation === "sheet" || o.modal) };
	}
	function E() {
		let e = T(a(), r.get());
		e && r.set(e);
	}
	function O(e, t) {
		_?.dismiss ? _.dismiss(e, t) : A.hide({
			reason: e,
			...t
		});
	}
	let k = L({
		...t.behavior,
		preset: o.behavior,
		position: o.placement?.position,
		owner: {
			component: n.label,
			id: n.id
		},
		store: r,
		trigger: d,
		returnTrigger: m,
		contains: (e, t) => _?.contains ? _.contains(e, t) : !!d()?.contains(e) || !!b?.contains(e, t),
		close: O,
		modal: () => _?.modal?.() ?? z(r.get().modal),
		parent: () => _?.parent?.(),
		persistent: () => _?.persistent?.() ?? [],
		finalFocus: () => u().finalFocus,
		onEscape: (e) => _?.onEscape ? _.onEscape(e) : O("escape-key", {
			event: e,
			focus: !0
		}),
		onShow: (e) => _?.onShow?.(e),
		onOpenChange(e, t) {
			_?.onOpenChange?.(e, t), x?.change(e), e ? (y?.open(), E()) : (S?.clear(), C?.clear());
		},
		onOpenChangeComplete(e, t) {
			_?.onOpenChangeComplete?.(e, t), a().onOpenChangeComplete?.(e);
		}
	}), A = _e({
		dismissal: v,
		popup: k,
		store: r,
		payload: o.payload?.(r, (e, t) => l("payload", e, t)),
		change: (e, t) => l("open", e, {
			...t,
			..._?.details?.()
		}),
		onDestroy: n.onDestroy,
		get returnFocus() {
			return _?.returnFocus;
		},
		rules: {
			open(e, t) {
				S?.clear(), x?.opening(e.event), _?.open ? _.open(e, t) : t();
			},
			reopen(e) {
				if (S?.clear(), _?.reopen) return _.reopen(e);
				let { trigger: t, payload: n, payloadReason: i, event: a } = e;
				t !== void 0 && t !== r.get().trigger && A.takeOver({
					trigger: t,
					payload: n,
					reason: i,
					event: a
				});
			},
			close: (e, t) => _?.close ? _.close(e, t) : t()
		}
	});
	E(), j(n, ["modal"], (e, t, n) => T(n, {
		...t,
		...e
	}));
	let M = r.get().modal;
	r.subscribe(() => {
		let { modal: e } = r.get();
		e !== M && (M = e, k.updateModal());
	});
	let N = {
		dismissal: v,
		presentation: y,
		press: b,
		group: x,
		hover: S,
		focus: C,
		triggerName: w,
		rules: _
	};
	return {
		...A.api,
		getPayload: () => r.get().payload,
		focus: () => d()?.focus(),
		internal: Object.assign(g, N)
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/dismissal.js
function ye(e, t = {}) {
	let n = () => e().dismissible !== !1, r = (t, n) => e().onDismissAttempt?.({
		reason: t,
		event: n
	});
	return {
		allows(e, i) {
			let a = t.refusal?.(e) ?? (F(e) && !n() ? "attempt" : void 0);
			return !a || (a === "attempt" && e !== "focus-out" && e !== "window-blur" && (r(e, i), t.refused?.(e)), !1);
		},
		sheet: {
			dismissible: n,
			onDismissAttempt: (e) => r("swipe", e)
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/sides.js
function be(e, t = !1) {
	return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
var xe = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
}, W;
function Se() {
	return W ??= typeof CSS < "u" && typeof CSS.supports == "function" && [
		"position-anchor: --a",
		"position-try-fallbacks: flip-y",
		"position-visibility: always"
	].every((e) => CSS.supports(e)), W;
}
var Ce = (e) => {
	let t = document.documentElement;
	return !e.x && !e.y && Math.abs(e.width - t.clientWidth) < 1 && Math.abs(e.height - t.clientHeight) < 1;
};
function we(e, t, n, r, i) {
	if (!Se() || e.getRootNode() !== n.getRootNode() || !(t.width || t.height) || !Ce(i)) return !1;
	let a = (e) => e.split(",").some((e) => parseFloat(e) > 0);
	return !a(r.transitionDuration) && (r.animationName === "none" || !a(r.animationDuration));
}
function Te(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o, collisionPadding: s } = r, c = t === "top" || t === "bottom", [l, u] = c ? ["left", "right"] : ["top", "bottom"], d = c ? i.width : i.height, f = n === "start" ? `anchor(${l}) + ${o}px` : n === "end" ? `anchor(${u}) - ${d + o}px` : `anchor(center) - ${d / 2 - o}px`, p = xe[t];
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
var G = /* @__PURE__ */ new WeakMap(), Ee = 0;
function K(e) {
	let t = G.get(e);
	if (t || (t = `--ui-anchor-${++Ee}`, G.set(e, t)), !e.style.getPropertyValue("anchor-name").split(",").some((e) => e.trim() === t)) {
		let n = getComputedStyle(e).getPropertyValue("anchor-name");
		e.style.setProperty("anchor-name", n && n !== "none" ? `${n}, ${t}` : t);
	}
	return t;
}
function De(e) {
	let t = G.get(e), n = e.style.getPropertyValue("anchor-name").split(",").map((e) => e.trim()).filter((e) => e && e !== t);
	n.length ? e.style.setProperty("anchor-name", n.join(", ")) : e.style.removeProperty("anchor-name"), e.getAttribute("style") || e.removeAttribute("style");
}
// node_modules/@ui-sdk/core/dist/foundation/platform/moves.js
var Oe = /* @__PURE__ */ new Map(), q = () => {}, ke = q, Ae = (e) => Oe.forEach((t, n) => e.target instanceof Node && t?.contains(e.target) || n()), je = (e) => Oe.forEach((t, n) => e.some((e) => e.attributeName != "aria-activedescendant" && !t?.contains(e.target)) && n());
function Me() {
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
	for (let [e, r] of n) for (let n of r) e?.addEventListener(n, Ae, t);
	let r = new MutationObserver(je);
	return r.observe(document, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		e.abort(), r.disconnect();
	};
}
var Ne = /* @__PURE__ */ new Map();
function Pe(e) {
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
	]) e.addEventListener(t, Ae, n);
	let r = new MutationObserver(je);
	return r.observe(e, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		t.abort(), r.disconnect();
	};
}
function Fe(e) {
	let t = [];
	for (let n = e; n;) n.nodeType === 11 && "host" in n ? (t.push(n), n = n.host) : n = n.assignedSlot ?? n.parentNode;
	return t;
}
function Ie(e) {
	let t = [...e];
	for (let e of t) {
		let t = Ne.get(e) ?? {
			count: 0,
			stop: Pe(e)
		};
		t.count++, Ne.set(e, t);
	}
	return () => {
		for (let e of t.splice(0)) {
			let t = Ne.get(e);
			--t.count || (t.stop(), Ne.delete(e));
		}
	};
}
function Le(e, t) {
	Oe.size || (ke = Me());
	let n = typeof ResizeObserver == "function" ? new ResizeObserver(e) : void 0;
	return t && n?.observe(t), Oe.set(e, n && t), () => {
		n?.disconnect(), Oe.delete(e), Oe.size || (ke(), ke = q);
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/position.js
function Re(e) {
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
function J(e) {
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
var ze = (e) => e === "top" || e === "bottom";
function Be(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o } = i, s = n === "top" || n === "bottom", c = 0, l = 0;
	return n === "bottom" && (l = e.y + e.height + a), n === "top" && (l = e.y - t.height - a), n === "right" && (c = e.x + e.width + a), n === "left" && (c = e.x - t.width - a), s ? (r === "start" && (c = e.x + o), r === "center" && (c = e.x + e.width / 2 - t.width / 2 + o), r === "end" && (c = e.x + e.width - t.width - o)) : (r === "start" && (l = e.y + o), r === "center" && (l = e.y + e.height / 2 - t.height / 2 + o), r === "end" && (l = e.y + e.height - t.height - o)), {
		x: c,
		y: l
	};
}
function Ve(e, t, n, r, i) {
	return e === "bottom" ? t.y + n.height - (r.y + r.height - i) : e === "top" ? r.y + i - t.y : e === "right" ? t.x + n.width - (r.x + r.width - i) : r.x + i - t.x;
}
function He(e, t, n, r) {
	let { sideOffset: i, collisionPadding: a } = r, o = e === "bottom" ? n.y + n.height - a - (t.y + t.height + i) : e === "top" ? t.y - i - a - n.y : n.height - a * 2, s = e === "right" ? n.x + n.width - a - (t.x + t.width + i) : e === "left" ? t.x - i - a - n.x : n.width - a * 2;
	return {
		width: Math.max(0, s),
		height: Math.max(0, o)
	};
}
var Ue = (e, t, n = !1) => n && ze(e) && t !== "center" ? t === "start" ? "end" : "start" : t, We = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function Ge(e, t, n, r) {
	let i = {
		x: 0,
		y: 0,
		...n
	}, a = {
		...r,
		side: be(r.side, r.rtl)
	}, o = Ue(a.side, a.align, a.rtl), s = a.side, c = Be(e, t, s, o, a), l = Ve(s, c, t, i, a.collisionPadding);
	if (l > 0) {
		let n = xe[s], r = Be(e, t, n, o, a);
		Ve(n, r, t, i, a.collisionPadding) < l && (s = n, c = r);
	}
	let u = a.collisionPadding, d = He(s, e, i, a);
	if (Ve(s, c, t, i, u) > 0 && ((s === "top" || s === "bottom") && t.height && e.height >= t.height ? (c.y = We(We(c.y, i.y + u, i.y + i.height - t.height - u), e.y, e.y + e.height - t.height), d.height = Math.max(0, i.height - u * 2)) : (s === "left" || s === "right") && t.width && e.width >= t.width && (c.x = We(We(c.x, i.x + u, i.x + i.width - t.width - u), e.x, e.x + e.width - t.width), d.width = Math.max(0, i.width - u * 2))), s === "top" || s === "bottom") {
		let n = We(c.x, i.x + u, i.x + i.width - t.width - u);
		c.x = n === c.x ? n : We(n, e.x - t.width, e.x + e.width);
	} else {
		let n = We(c.y, i.y + u, i.y + i.height - t.height - u);
		c.y = n === c.y ? n : We(n, e.y - t.height, e.y + e.height);
	}
	return {
		...c,
		side: s,
		align: a.align,
		available: d
	};
}
var Ke = 3, qe = 500, Je = ["--available-height", "--available-width"], Y = !1;
function Ye() {
	Y || (Y = !0, V(() => ee(Je)));
}
function Xe(e) {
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
function Ze() {
	let e = window.visualViewport;
	return {
		x: e?.offsetLeft ?? 0,
		y: e?.offsetTop ?? 0,
		width: e?.width ?? document.documentElement.clientWidth,
		height: e?.height ?? document.documentElement.clientHeight
	};
}
function Qe(e, t, n = {}) {
	let r = () => typeof n == "function" ? n() : n, i = () => typeof e == "function" ? e() : e, a = (e) => ({
		side: e.side ?? "bottom",
		align: e.align ?? "start",
		sideOffset: Number(e.sideOffset ?? 4),
		alignOffset: Number(e.alignOffset ?? 0),
		collisionPadding: Number(e.collisionPadding ?? 8)
	});
	ee(Je), Object.assign(t.style, {
		position: "fixed",
		inset: "auto",
		margin: "0",
		left: "0",
		top: "0"
	});
	let o = Xe(t), s = getComputedStyle(t), c, l = "", u = !1, d = !1, f = !1, p = [], m = () => {}, h = !1, g, _ = {
		left: "0",
		top: "0"
	}, v, y = /* @__PURE__ */ new Set();
	function b(e = {
		left: "0",
		top: "0"
	}) {
		g && De(g.anchor), g = void 0;
		for (let e of y) o.style(e, "");
		y.clear(), l = "", o.style("inset", "auto"), o.style("margin", "0"), o.style("left", e.left), o.style("top", e.top);
	}
	function x() {
		if (f) return !1;
		let e = r(), n = a(e), S = Number(e.arrowPadding ?? 6), C = i();
		if (!C) return !1;
		let w = "nodeType" in C ? C : void 0, T = w && Re(w);
		if (w && u && (!w.isConnected || !T)) return g && b(_), !1;
		let E = w ? Fe(w) : [];
		(E.length !== p.length || E.some((e, t) => e !== p[t])) && (m(), p = E, m = Ie(E)), d = !w && "getBoundingClientRect" in C;
		let D = Ze();
		if (g && (w !== g.anchor || !Ce(D)) && b(), h) g && K(g.anchor);
		else if (h = !0, w && T && we(w, T, t, s, D)) g = {
			anchor: w,
			name: K(w)
		};
		else for (let e of $e) t.style.getPropertyValue(e) && t.style.removeProperty(e);
		let O = !u, k = t.style.transition;
		O && (t.style.transition = "none");
		let A = J(T ?? C), j = {
			width: t.offsetWidth,
			height: t.offsetHeight
		}, M = et(e), N = M ? {
			width: M.offsetWidth,
			height: M.offsetHeight
		} : void 0, P = [
			A.x,
			A.y,
			A.width,
			A.height,
			j.width,
			j.height,
			D.x,
			D.y,
			D.width,
			D.height,
			N?.width,
			N?.height,
			...Object.values(n),
			S
		].join();
		if (P === l && (!M || M === c?.el)) return !1;
		l = P;
		let F = {
			left: t.clientLeft,
			top: t.clientTop,
			width: t.clientWidth,
			height: t.clientHeight
		}, I = s.direction === "rtl", L = nt(s, j);
		if (g) {
			let e = be(n.side, I), t = Te(g.name, e, Ue(e, n.align, I), n, L);
			for (let [e, n] of Object.entries(t)) y.add(e), o.style(e, n);
		}
		let R = it(t.getBoundingClientRect(), L, s), { scale: z } = R, B = {
			width: L.width * z.x,
			height: L.height * z.y
		}, V = {
			...n,
			sideOffset: n.sideOffset * (ze(n.side) ? z.y : z.x),
			alignOffset: n.alignOffset * (ze(n.side) ? z.x : z.y),
			rtl: I
		}, ee = {
			x: A.x,
			y: A.y,
			width: A.width,
			height: A.height
		}, H = Ge(ee, B, D, V), te = v;
		v = ee;
		let ne = (e) => Math.abs(R.x - e.x) <= 1 && Math.abs(R.y - e.y) <= 1;
		if (g) {
			let e = ne(H), n = !e && !!te && ne(Ge(te, B, D, V));
			if (!e && !n) return b(), t.style.transition = k, x();
			n && (l = ""), _ = {
				left: `${parseFloat(s.left) + parseFloat(s.marginLeft)}px`,
				top: `${parseFloat(s.top) + parseFloat(s.marginTop)}px`
			};
		} else {
			let e = {
				x: R.x - (parseFloat(s.left) || 0) * z.x,
				y: R.y - (parseFloat(s.top) || 0) * z.y
			}, n = t.ownerDocument.defaultView?.devicePixelRatio || 1, r = (e) => Math.round(e * n) / n;
			o.style("left", `${r((H.x - e.x) / z.x)}px`), o.style("top", `${r((H.y - e.y) / z.y)}px`);
		}
		let re = ze(H.side) ? z.x : z.y;
		O && (u = !0, s.left, t.style.transition = k), o.attribute("data-side", H.side), o.attribute("data-align", H.align), o.style("--available-height", `${H.available.height / z.y}px`), o.style("--available-width", `${H.available.width / z.x}px`), o.style("--anchor-width", `${A.width / z.x}px`), o.style("--anchor-height", `${A.height / z.y}px`);
		let [ie, U] = st(H.side, H.align, I, A, B, H);
		o.style("--transform-origin", `${Math.round(ie / z.x)}px ${Math.round(U / z.y)}px`);
		let ae = {
			x: H.x + F.left * z.x,
			y: H.y + F.top * z.y,
			width: F.width * z.x,
			height: F.height * z.y
		}, oe = ot(A, ae, H.side, S * re);
		if (o.style("--arrow-offset", `${Math.round(oe / re)}px`), M && N) {
			let e = at(A, {
				...ae,
				...B
			}, {
				width: N.width * z.x,
				height: N.height * z.y
			}, H.side, S * re), t = Math.round(e.offset / re);
			c?.el !== M && (c = {
				el: M,
				write: Xe(M)
			});
			let { write: n } = c;
			n.style("position", "absolute"), n.style("left", ze(H.side) ? `${t}px` : ""), n.style("top", ze(H.side) ? "" : `${t}px`), n.attribute("data-side", H.side), n.attribute("data-align", H.align), n.attribute("data-arrow-clamped", e.clamped ? "" : null);
		}
		return !0;
	}
	let S = 0, C = 0;
	function w() {
		S = 0, C = x() ? 0 : C + 1, (C < Ke || d) && (S = requestAnimationFrame(w));
	}
	function T() {
		C = 0, S ||= requestAnimationFrame(w);
	}
	let E = Le(T, t), D = setInterval(() => S || x() && T(), qe);
	x(), T();
	let O = () => {
		cancelAnimationFrame(S), clearInterval(D), E(), m(), p = [], f = !0;
	}, k = r(), A = tt(k), j = et(k);
	function M() {
		let e = r(), t = tt(e), n = et(e);
		(t !== A || n !== j) && (A = t, j = n, T());
	}
	return Object.assign(O, {
		follow: M,
		place() {
			u = !1, l = "", o.reset(), c?.write.reset(), x();
		}
	});
}
var $e = [
	"position-anchor",
	"position-try-fallbacks",
	"position-visibility"
], et = (e) => typeof e.arrow == "function" ? e.arrow() : e.arrow, tt = (e) => [
	e.side,
	e.align,
	e.sideOffset,
	e.alignOffset,
	e.collisionPadding,
	e.arrowPadding
].join();
function nt(e, t) {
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
var rt = (e) => {
	let t = parseFloat(e) || 0;
	return e.endsWith("turn") ? t * 2 * Math.PI : e.endsWith("grad") ? t * Math.PI / 200 : e.endsWith("rad") ? t : t * Math.PI / 180;
};
function it(e, t, n) {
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
	], _ = l.length ? rt(l[l.length - 1]) : 0, [v, y] = [Math.cos(_), Math.sin(_)], b = [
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
function at(e, t, n, r, i) {
	let a = r === "top" || r === "bottom", o = a ? n.width : n.height, s = (a ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y) - o / 2, c = (a ? t.width : t.height) - o - i, l = Math.max(i, Math.min(s, c));
	return {
		offset: Math.round(l),
		clamped: Math.abs(l - s) > .5
	};
}
function ot(e, t, n, r) {
	let i = n === "top" || n === "bottom", a = i ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y, o = i ? t.width : t.height;
	return Math.round(Math.min(Math.max(a, r), Math.max(r, o - r)));
}
function st(e, t, n, r, i, a) {
	if (e === "top" || e === "bottom") {
		let o = n ? r.right - a.x : r.left - a.x, s = n ? r.left - a.x : r.right - a.x;
		return [t === "center" ? r.left + r.width / 2 - a.x : t === "start" ? o : s, e === "bottom" ? 0 : i.height];
	}
	let o = t === "center" ? r.top + r.height / 2 - a.y : t === "start" ? r.top - a.y : r.bottom - a.y;
	return [e === "right" ? 0 : i.width, o];
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-features.js
function ct(e, t, n) {
	if (typeof t != "string") return t ?? n();
	let r = e.getRootNode();
	return (r === e.ownerDocument ? null : r.querySelector(t)) ?? e.ownerDocument.querySelector(t);
}
function lt(e, t, n) {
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
var ut = {
	position: Qe,
	prepare: () => A(Ye),
	anchor: ct,
	options: lt
};
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-payload.js
function dt(e, t) {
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
var ft, pt = () => ft ??= import("./sheet-presentation-C537K6BL.js"), mt = (e) => H && matchMedia(e).matches;
function ht(e, t, n, r, i) {
	let a = () => {
		let e = n(), t = e === "auto" && mt("(max-width: 640px) and (pointer: coarse)");
		return e === "sheet" || t ? "sheet" : r;
	}, o = () => e.set({ presentation: a() }), s = n();
	return s === "sheet" && o(), H && !ft && (s === "sheet" || s === "auto" && mt("(pointer: coarse)")) && (window.requestIdleCallback ?? setTimeout)(() => pt().then((e) => e.prepareVariables())), {
		open: o,
		resolve: a,
		bind(r, a) {
			let s = t();
			if (n() === "auto" && s.opener() === "initial" && e.get().open && queueMicrotask(o), e.get().presentation !== "sheet") return s.bind(r, a);
			let c, l = !1, u = () => r.hidden ||= !0, d = new MutationObserver(u), f = (e) => {
				d.disconnect(), l || (c = e());
			};
			pt().then(({ presentSheet: e }) => f(() => e(r, s, {
				...i?.sheet,
				...a
			})), () => f(() => s.bind(r, a))), u(), d.observe(r, { attributeFilter: ["hidden"] });
			let p = B(r);
			return () => {
				l = !0, d.disconnect(), p(), c?.();
			};
		}
	};
}
var gt = (e, t, n) => t ?? (e === "sheet" || n);
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-presets.js
function _t(e, t) {
	let n = e.preset.behavior === "dialog";
	return n && e.store.set({ presentation: "dialog" }), ht(e.store, () => e.popup, () => e.rules?.presentation ? e.rules.presentation() : e.options().presentation, n ? "dialog" : "popover", t);
}
var vt = {
	payload: dt,
	behavior: "menu",
	role: "menu",
	dismissal: ye,
	placement: ut,
	presentation: _t
}, yt = {
	behavior: "select",
	modal: "pointer",
	dismissal: ye,
	placement: ut,
	presentation: _t
};
// node_modules/@ui-sdk/core/dist/foundation/popups/modal-attribute.js
function bt(e) {
	if (e !== null) return e === "false" ? !1 : e !== "pointer" || "pointer";
}
// node_modules/@ui-sdk/react/dist/children.js
var X = /* @__PURE__ */ e(t(), 1);
function xt(e, t) {
	for (let n of X.Children.toArray(e)) if (X.isValidElement(n) && (n.type === t || xt(n.props.children, t))) return !0;
	return !1;
}
var St = X.createContext(null);
function Ct(e) {
	let [t, n] = X.useState(0), r = X.useCallback(() => (n((e) => e + 1), () => n((e) => e - 1)), []);
	return [t > 0, e ? r : null];
}
var wt = St.Provider;
function Tt() {
	let e = X.useContext(St);
	X.useLayoutEffect(() => e?.(), [e]);
}
var Et = /* @__PURE__ */ Symbol.for("ui-sdk.not-label");
function Dt(e, t, n) {
	e.learnLabels((r) => {
		let i = [], a = (e) => typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(a).join("") : X.isValidElement(e) && !n.has(e.type) && !e.type[Et] && !e.props["aria-hidden"] ? a(e.props.children) : "", o = (t) => {
			if (Array.isArray(t)) return t.forEach(o);
			if (!X.isValidElement(t)) return;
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
// src/components/liquid-glass/glass-popup.tsx
var Z = n(), Ot = 120, kt = .6, Q = {
	tint: .6,
	darkTint: .6,
	dark: [
		0,
		0,
		0
	],
	blur: 10.25,
	frostMix: .89,
	frostEdge: 1.15,
	saturation: 1.5,
	bendCurve: 12,
	bendDepth: .7
}, At = .92, jt = {
	alpha: .08,
	darkAlpha: .79,
	width: .3
};
Q.tint, Q.blur, jt.alpha, jt.width, Q.frostMix, Q.frostEdge, Q.saturation, Q.bendDepth, Q.bendCurve, jt.darkAlpha;
var Mt = 16, Nt = 1, Pt = 28, Ft = 56, $ = h, It = ":is([role=option],[role=menuitem],[data-glass-item])", Lt = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Rt = ":is([role=listbox],[role=menu],[data-glass-list])", zt = .07, Bt = [
	"--glass-ride-x",
	"--glass-ride-y",
	"--glass-zoom",
	"--glass-clip",
	"--glass-soft"
], Vt = {
	omega: 28,
	zeta: 1
}, Ht = {
	omega: 16,
	zeta: 1
}, Ut = .3, Wt = 1.08, Gt = 1.04, Kt = .08, qt = .16, Jt = .7, Yt = {
	lift: .55,
	bloom: 7,
	alpha: .65
}, Xt = {
	duration: .4,
	gap: .01,
	blur: 10
}, Zt = 1.06, Qt = 2, $t = (e, t) => e * (window.devicePixelRatio || 1) >= Qt ? `blur(${e.toFixed(t)}px)` : "";
function en(e, t, n, r, i) {
	let a = Math.min(e.r, e.hx, e.hy), o = (o) => {
		let s = Math.abs(t * o) + r * o, c = Math.abs(n * o) + i * o;
		if (s > e.hx + .5 || c > e.hy + .5) return !1;
		let l = s - (e.hx - a), u = c - (e.hy - a);
		return l <= 0 || u <= 0 || l * l + u * u <= (a + .5) * (a + .5);
	};
	if (o(1)) return 1;
	let s = .2, c = 1;
	for (let e = 0; e < 12; e++) {
		let e = (s + c) / 2;
		o(e) ? s = e : c = e;
	}
	return s;
}
var tn = `
${_}
${[...Bt, "--glass-list-lit"].map((e) => `@property ${e}{syntax:'*';inherits:false}`).join("\n")}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - var(--glass-i,0) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${Xt.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${Xt.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${Xt.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`, nn = () => ({
	canvas: document.createElement("canvas"),
	ctx: null,
	key: "",
	at: 0,
	stale: !0,
	fill: "",
	size: "",
	left: 0,
	top: 0,
	sx: 0,
	sy: 0,
	pinned: [],
	rigid: !1,
	scrolled: !1,
	timer: 0
});
function rn(e, t, n) {
	let r, h = () => w(r) === "quick", _ = t === "morph", D = t === "grow", O = n === "bottom" ? -1 : 1, k = null, A = null, j = null, M = null, N = null, P = null, F = {
		x: 0,
		v: 0
	}, I = {
		x: 0,
		v: 0
	}, L = {
		x: 0,
		v: 0
	}, R = {
		x: 0,
		v: 0
	}, z = {
		x: 0,
		v: 0
	}, B = 0, V = {
		x: 0,
		v: 0
	}, ee = 0, H = !1, te = {
		x: 0,
		v: 0
	}, ne = {
		x: 0,
		v: 0
	}, re = {
		x: 0,
		v: 0
	}, ie = {
		x: 1,
		v: 0
	}, U = {
		x: 0,
		v: 0
	}, ae = {
		x: 0,
		v: 0
	}, oe = {
		x: 0,
		y: 0
	}, se = 0, ce = !1, le = !1, ue = "", de = (e) => {
		ue !== e && (ue = e, A && (e ? A.dataset.glassLabel = e : delete A.dataset.glassLabel));
	}, fe = 0, pe = (e, t) => 1 - T(2, 2.4, e / Math.max(t, 1)), me = () => {
		let e = _ ? g : v, t = _ ? S : b;
		if (fe <= 0) return e;
		if (fe >= 1) return t;
		let n = { ...e };
		for (let r of Object.keys(n)) n[r] = C(e[r], t[r], fe);
		return n;
	}, he = 0, ge = !1, _e = !1, ve = !1, ye = !1, be = 0, xe = !0, W = !1, Se = !1, Ce = !1, we = !1, Te = !1, G = [], Ee = 0, K = null, De = !1, Oe = !1, q = 1, ke = [
		1,
		1,
		1
	], Ae = [
		1,
		1,
		1
	], je = kt, Me = Q.tint, Ne = [
		1,
		1,
		1
	], Pe = !0, Fe = 24, Ie = () => !!j && j.hasAttribute("data-open") && !j.hasAttribute("data-ending-style"), Le = () => M?.getAnimations().forEach((e) => e.finish()), Re = 0, J = 0, ze = -1, Be = -1, Ve = (e, t, n, r) => {
		if (!j) return !1;
		if (D) {
			let r = n ? e : T(x.contentFrom, Math.max(x.contentTo, x.contentFrom + .01), m(F.x));
			J = !n && !e ? Math.min(r, Math.max(0, J - t / Math.max(x.closeFade, .01))) : r, Re = J > 0 ? 99 : 0;
		} else if (_) {
			let r = n ? e : T(0, Math.max(f.contentFade, .01), m(z.x));
			J = !n && !e && f.closeSoft > .5 ? Math.min(r, Math.max(0, J - t / Math.max(f.closeFade, .01))) : r, Re = J > 0 ? 99 : 0;
		} else r === void 0 ? n ? (Re = e ? 99 : 0, J = e) : e ? (J = 1, F.x > $.itemsAt && (Re = Math.min(Re + t, 99))) : (J = Math.max(0, J - t / zt), J || (Re = 0)) : (Re = r, J = Math.max(0, J - t / zt));
		let i = j.style, a = (e, t) => {
			i.getPropertyValue(e) !== t && i.setProperty(e, t);
		}, o = j.querySelectorAll(It), s = o.length;
		if (Re === 0) ze = -1;
		else if (ze < 0 || s !== Be) {
			ze = 0, Be = s;
			for (let e of o) ze = Math.max(ze, parseFloat(e.style.getPropertyValue("--glass-i") || getComputedStyle(e).getPropertyValue("--glass-i")) || 0);
		}
		let c = Math.max($.itemsFade, .01);
		a("--glass-items", (ze < 0 ? Re : Math.min(Re, Math.max(ze, s) * $.itemsGap + c)).toFixed(3)), a("--glass-out", J.toFixed(3)), a("--glass-gap", String($.itemsGap)), a("--glass-fade", String(c));
		let l = !_ && !D && (!!e || r !== void 0) && Re < s * $.itemsGap + $.itemsFade;
		return l !== "glassArriving" in j.dataset && (l ? j.dataset.glassArriving = "" : delete j.dataset.glassArriving), _ || D ? !1 : e ? l : J > 0;
	}, He = /* @__PURE__ */ new WeakMap(), Ue = (e, t, n) => {
		let r = He.get(e);
		r || He.set(e, r = {}), r[t] !== n && (r[t] = n, e.style.setProperty(t, n));
	}, We = null, Ge = () => We?.isConnected && j?.contains(We) ? We : We = j?.querySelector(Rt) ?? null, Ke = () => {
		let e = j?.getBoundingClientRect();
		return e && e.width > 2 && e.height > 2 ? e : null;
	}, qe = !1, Je = () => {
		if (!_ || !A || f.closeSoft > .5) return;
		let e = Ke(), t = A.getBoundingClientRect(), n = e ? e.top + e.height / 2 - (t.top + t.height / 2) : 0;
		L.x = 0, L.v = (n < -4 ? 1 : -1) * f.kick * f.closeKick / Math.max(f.weight, .1), qe = L.v !== 0;
	}, Y = () => {
		N && (N.dirty = !0), P && (P.dirty = !0), k?.wake();
	}, Ye = (e, t, n = 1, r = !1, i = !r && !Ie()) => {
		if (!A || D && r) return;
		D && (i = !1);
		let a = A.getBoundingClientRect();
		U.x < .08 && (ae.x = ae.v = 0);
		let o = r ? 1e400 : .5;
		oe.x = e === void 0 ? 0 : m(e - (a.left + a.width / 2), -a.width * o, a.width * o), oe.y = t === void 0 ? 0 : m(t - (a.top + a.height / 2), -a.height * o, a.height * o), fe = pe(A.offsetWidth, A.offsetHeight);
		let s = me();
		he = Math.min(Math.max(U.x, 0) + n * (r ? s.select : 1), s.stack), ce = i, le = r, se = s.hold;
	}, Xe = (e) => {
		let t = ce && Ie(), n = me(), r = t ? F.x < n.coverUntil : _e || N?.held === !0 || se > 0;
		se = Math.max(0, se - e);
		let i = c(U, r ? he : 0, {
			omega: r ? n.riseSpeed : t ? n.coverFadeSpeed : n.fadeSpeed,
			zeta: 1
		}, e), a = c(ae, r || U.x > .004 ? 1 : 0, {
			omega: n.spreadSpeed,
			zeta: 1
		}, e);
		return se > 0 || i || a && U.x > .004;
	}, Ze = () => 1 + 12 / Math.max(A?.offsetWidth ?? 1, 1), Qe = (e, t) => {
		if (!A) return !1;
		let n = !Ie() && F.x < .004;
		if (t) return te.x = ne.x = re.x = te.v = ne.v = re.v = ie.v = 0, ie.x = 1, U.x = U.v = ae.x = ae.v = se = 0, N && (N.grow = 1), be = 0, xe = n, de(""), !1;
		n && !xe && (_ && f.closeSoft > .5 || (be = qt), _ && f.closeSoft <= .5 && U.x < Jt && Ye(void 0, void 0, Jt - Math.max(U.x, 0), !1, !1), _ && de("in")), n || de(""), xe = n;
		let r = be > 0;
		be = Math.max(0, be - e);
		let i = (ge || r) && n ? 1 : 0;
		N && (N.pull = n);
		let a = (_e || N?.held === !0) && n, o = a ? Math.min(Wt, Ze()) : i ? Math.min(Gt, Ze()) : 1, s = c(te, +!!a, y.press, e), l = c(ne, i, y.hoverX, e), u = c(re, i, y.hoverY, e), d = c(ie, o, y.press, e);
		N && (N.grow = ie.x);
		let p = Xe(e);
		return s || l || u || d || p || r;
	}, $e = () => ({
		frost: Me,
		blur: Q.blur,
		bendCurve: Q.bendCurve,
		bendDepth: Q.bendDepth,
		borderAlpha: Pe ? jt.alpha : jt.darkAlpha,
		borderWidth: jt.width,
		color: Ne,
		saturation: Q.saturation,
		borderShade: +!Pe
	}), et = () => {
		if (!A) return null;
		let e = A.getBoundingClientRect(), t = Math.max(.5, Number(ie.x.toFixed(4))), n = {
			x: N?.pulled?.sx ?? 1,
			y: N?.pulled?.sy ?? 1
		}, r = t === 1 && n.x === 1 && n.y === 1 ? e : new DOMRect(e.left + (e.width - A.offsetWidth) / 2, e.top + (e.height - A.offsetHeight) / 2, A.offsetWidth, A.offsetHeight);
		if (r.width < 2 || r.height < 2) return null;
		fe = pe(r.width, r.height);
		let i = C(1, Math.min(Wt, Ze()), m(te.x, -.12, 1.15)), a = r.height * Kt, o = Ke(), s = m(I.x, 0, 1.1), c = Math.round(L.x * 128) / 128, l = _ ? 0 : c;
		o && (q = o.top < r.top ? -1 : 1);
		let u = o ? s * T(0, .6, m(F.x)) : 0, d = {
			cx: r.left + r.width / 2,
			cy: r.top + r.height / 2 + q * ($.triggerSag * u - $.triggerJolt * l) + (_ ? O * f.throw * c : 0),
			hx: (r.width / 2 * i + a * ne.x) * n.x - 1.5 * u + 3.2 * l,
			hy: (r.height / 2 * i + a * re.x) * n.y + u - 2 * l
		}, p, h = 0;
		if (Se = !1, o && !_ && !D) {
			let e = m(F.x, -.04, 1.08), t = m(e), n = q < 0 ? r.top : r.bottom, i = q < 0 ? o.bottom : o.top, a = q < 0 ? o.top : o.bottom, c = q * $.panelJolt * l * T(0, .35, t), u = C(n - q * 6, i - q * $.neckPull * s, T(0, Ut, t)) + c, f = C(n - q, a, e) + c * .5, g = C(r.width * .3, o.width / 2, e) * (1 - .012 * l), _ = Math.max(Math.abs(f - u) / 2, .5);
			h = T(0, 48, q * (f - n));
			let v = 1 - T(2, 2.4, r.width / r.height), y = Math.max(C($.neckSoftness, $.smallNeckSoftness, v) * s * T(0, 90, q * (f - n)), .05);
			Se = y > 2 * Math.max(q * (u - (d.cy + q * d.hy)), 0), p = {
				x: C(d.cx, o.left + o.width / 2, t) - d.cx,
				y: (u + f) / 2 - d.cy,
				hx: g,
				hy: _,
				r: Math.min(C(Fe, Fe * 1.8, s), g, _),
				k: y,
				neck: {
					x: 0,
					w: Math.max(r.width * C(.2, .6, m(s)), v * r.height * C($.smallNeck, $.smallNeckWide, m(s)))
				},
				fade: {
					amount: m($.smallEdgeFade) * v,
					reach: $.smallEdgeReach
				},
				material: $e()
			};
		}
		let g;
		if (o && _ && j) {
			let e = Math.abs(o.height - r.height) >= Math.abs(o.width - r.width), t = F.x, n = R.x, i = m(1 - f.pinch * (t - n), .5, 1.3), a = Math.max(C(C(Math.min(d.hx, d.hy), d.hx, m(f.seed)), o.width / 2, e ? n : t) * (e ? i : 1), 1), s = Math.max(C(d.hy, o.height / 2, e ? t : n) * (e ? 1 : i), 1), c = C(d.cx, o.left + o.width / 2, e ? n : t), l = C(d.cy, o.top + o.height / 2, e ? t : n) - O * f.drop * (m(t) - Math.min(V.x, m(t))), u = Math.min(C(Math.min(a, s), Fe, T(Math.min(f.cornersFrom, .99), 1, m(z.x))), a, s), _ = Ge();
			h = T(0, 48, 2 * Math.max(a - d.hx, s - d.hy)), p = {
				x: c - d.cx,
				y: l - d.cy,
				hx: a,
				hy: s,
				r: u,
				k: f.gooey > .5 ? Math.max(f.softness, .05) : .05,
				material: $e()
			};
			let v = a / (o.width / 2), y = s / (o.height / 2), b = Math.sqrt(v * y);
			g = {
				cx: c,
				cy: l,
				hx: a,
				hy: s,
				r: u,
				zoomX: C(1, m(b * m(v / b, 1 / Zt, Zt), .1, 1.5), m(f.zoom)),
				zoomY: C(1, m(b * m(y / b, 1 / Zt, Zt), .1, 1.5), m(f.zoom)),
				list: _ && {
					L: o.left + j.clientLeft + _.offsetLeft,
					T: o.top + j.clientTop + _.offsetTop,
					W: _.offsetWidth,
					H: _.offsetHeight
				}
			};
		}
		let v;
		if (o && D && j) {
			let e = F.x, t = o.top >= r.bottom - .5 || o.bottom <= r.top + .5, n = o.left >= r.right - .5 || o.right <= r.left + .5, i = Math.abs(o.left + o.width / 2 - d.cx) / Math.max(o.width, 1), a = Math.abs(o.top + o.height / 2 - d.cy) / Math.max(o.height, 1), s = t === n ? a >= i : t, c = (t) => e >= 1 ? e : t ? 1 - (1 - Math.max(e, 0)) ** x.lead : Math.max(e, 0) ** x.follow, l = c(!s), u = c(s), f = Math.max(C(d.hx, o.width / 2, l), .5), g = Math.max(C(d.hy, o.height / 2, u), .5), _ = C(d.cx, o.left + o.width / 2, l), y = C(d.cy, o.top + o.height / 2, u), b = Math.min(f, g), S = m(e), w = C(Math.min(d.hx, d.hy), Math.min(Fe, b), S), E = Math.min(b, Math.max(w, 2 * x.round * b)), D = Math.min(b, C(w, E, 1 - T(x.roundFrom, Math.max(x.roundUntil, x.roundFrom + .01), S))), O = Ge();
			h = T(0, 48, 2 * Math.max(f - d.hx, g - d.hy)), p = {
				x: _ - d.cx,
				y: y - d.cy,
				hx: f,
				hy: g,
				r: D,
				k: .05,
				material: $e()
			}, v = {
				cx: _,
				cy: y,
				hx: f,
				hy: g,
				r: D,
				list: O && {
					L: o.left + j.clientLeft + O.offsetLeft,
					T: o.top + j.clientTop + O.offsetTop,
					W: O.offsetWidth,
					H: O.offsetHeight
				}
			};
		}
		let y = m(F.x), b = o ? D ? T(x.frostFrom, Math.max(x.frostTo, x.frostFrom + .01), y) : _ ? T(f.frostFrom, Math.max(f.frostTo, f.frostFrom + .01), m(z.x)) : (1 - T(0, .35, m(s))) * T(.35, .8, y) : 0, S = {
			y: d.cy - (r.top + r.height / 2),
			sx: 1 + (3.2 * l - 1.5 * u) / (r.width / 2),
			sy: 1 + (u - 2 * l) / (r.height / 2)
		}, w = o ? .75 * q * $.panelJolt * l * T(0, .35, m(F.x)) : 0, E = me(), k = ce && p && E.cover > 0 ? T(0, 1, y) : 0, M = m(ae.x), P = _ && le && f.closeSoft > .5 && !Ie(), B = P ? 1 - T(0, 1, y) : 0, ee = r.height * t * (le ? E.selectReach + E.selectSpread * M : E.reach + E.spread * M), H = U.x > .004 ? {
			x: C(C(oe.x, 0, B), p?.x ?? 0, k),
			y: C(C(oe.y - S.y, 0, B), p?.y ?? 0, k),
			r: C(C(ee, Math.min(ee, r.height * t * f.closeGlowReach), B), Math.max(ee, 2 * E.cover * Math.hypot(p?.hx ?? 0, p?.hy ?? 0)), k),
			amount: Math.max(0, U.x) * E.amount * (le && !P ? T(Math.min(E.selectLeave, .99), 1, y) : 1),
			blob: ce || le ? 1 : 0,
			spill: E.halo
		} : void 0, se = {
			hostLeft: A.clientLeft,
			hostTop: A.clientTop,
			left: j?.clientLeft ?? 0,
			top: j?.clientTop ?? 0
		}, ue = !!g && De && (y >= .004 || Ie()), de = window.devicePixelRatio || 1, he = (e) => Math.round(e * de) / de, ge = {
			left: he(r.left),
			top: he(r.top),
			right: he(r.right),
			bottom: he(r.bottom)
		}, _e = !!v && b >= .999 && y >= x.labelTo;
		return {
			a: r,
			c: o,
			sc: t,
			stretch: n,
			seam: ge,
			body: d,
			blob: p,
			t: y,
			card: b,
			out: h,
			sway: S,
			ride: w,
			lit: H,
			edge: se,
			morph: g,
			grow: v,
			onPanel: ue,
			parted: D ? _e : _ ? !!p && b >= .999 : b > 0 && !Se
		};
	}, tt = null, nt = !1, rt = () => (nt || (nt = !0, tt = et(), queueMicrotask(() => nt = !1)), tt), it = (e) => {
		let t = (e, t, n, r) => {
			e && (n === r ? e.style.removeProperty(t) : e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n));
		}, n = Ge();
		if (t(A, "--glass-sway-y", `${e.sway.y.toFixed(2)}px`, "0.00px"), t(A, "--glass-sway-sx", e.sway.sx.toFixed(4), "1.0000"), t(A, "--glass-sway-sy", e.sway.sy.toFixed(4), "1.0000"), D) {
			let r = e.grow ? T(x.labelFrom, Math.max(x.labelTo, x.labelFrom + .01), e.t) : 0;
			A && r > 0 != "glassMorphing" in A.dataset && (r > 0 ? A.dataset.glassMorphing = "" : delete A.dataset.glassMorphing), t(A, "--glass-label", (1 - r).toFixed(3), "1.000"), t(A, "--glass-label-blur", `${(x.labelBlur * r).toFixed(2)}px`, "0.00px");
			let i = e.grow, a = i?.list, o = i && a ? [
				i.cy - i.hy - a.T,
				a.L + a.W - (i.cx + i.hx),
				a.T + a.H - (i.cy + i.hy),
				i.cx - i.hx - a.L
			] : null;
			t(n, "--glass-clip", i && o && J > 0 && o.some((e) => e > .5) ? `inset(${o.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${i.r.toFixed(1)}px)` : "", ""), t(n, "--glass-soft", $t(J > 0 && J < 1 ? x.contentBlur * (1 - J) : 0, 1), "");
			return;
		}
		if (!_) return t(n, "--glass-ride-y", `${e.ride.toFixed(2)}px`, "0.00px");
		let r = T(0, f.labelOut, e.t);
		A && r > 0 != "glassMorphing" in A.dataset && (r > 0 ? A.dataset.glassMorphing = "" : delete A.dataset.glassMorphing), t(A, "--glass-label", (1 - r).toFixed(3), "1.000"), t(A, "--glass-label-blur", `${(f.labelBlur * r).toFixed(2)}px`, "0.00px");
		let i = e.morph, a = i?.list, o = (t, n) => {
			if (!e.lit) return "";
			let r = Math.hypot(t - e.lit.x, n - e.lit.y) / Math.max(e.lit.r, 1), i = e.lit.amount * Math.exp(-r * r);
			return i < .02 ? "" : `brightness(${(1 + i * Yt.lift).toFixed(3)}) drop-shadow(0 0 ${(Yt.bloom * Math.min(i, 1)).toFixed(1)}px rgb(255 255 255 / ${(Yt.alpha * Math.min(i / 2, 1)).toFixed(3)}))`;
		};
		if (t(A, "--glass-lit", o(0, 0), ""), t(n, "--glass-list-lit", i && e.lit?.blob ? o(i.cx - e.body.cx, i.cy - e.body.cy) : "", ""), !i || !a || !e.c || Math.abs(F.x - 1) < .001 && Math.abs(R.x - 1) < .001 && z.x > .999 && V.x > .9995) {
			for (let e of Bt) t(n, e, "", "");
			return;
		}
		let s = en(i, (a.L + a.W / 2 - (e.c.left + e.c.width / 2)) * i.zoomX, (a.T + a.H / 2 - (e.c.top + e.c.height / 2)) * i.zoomY, a.W / 2 * i.zoomX, a.H / 2 * i.zoomY), c = i.zoomX * s, l = i.zoomY * s, u = a.L + a.W / 2, d = a.T + a.H / 2, p = i.cx + (u - (e.c.left + e.c.width / 2)) * c, h = i.cy + (d - (e.c.top + e.c.height / 2)) * l, g = [
			a.H / 2 + (i.cy - i.hy - h) / l,
			a.W / 2 - (i.cx + i.hx - p) / c,
			a.H / 2 - (i.cy + i.hy - h) / l,
			a.W / 2 + (i.cx - i.hx - p) / c
		], v = f.contentBlur * (1 - T(0, 1, m(z.x)));
		t(n, "--glass-ride-x", `${(p - u).toFixed(2)}px`, ""), t(n, "--glass-ride-y", `${(h - d).toFixed(2)}px`, ""), t(n, "--glass-zoom", `${c.toFixed(4)} ${l.toFixed(4)}`, ""), t(n, "--glass-clip", `inset(${g.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / c).toFixed(1)}px / ${(i.r / l).toFixed(1)}px)`, ""), t(n, "--glass-soft", $t(v, 2), "");
	}, at = (e, t, n, r, o = 0) => {
		let s = t.a.height * t.sc / Ot;
		return {
			width: e.W,
			height: e.H,
			unit: s,
			cx: t.body.cx - e.L,
			cy: t.body.cy - e.T,
			hx: t.body.hx,
			hy: t.body.hy,
			radius: 999,
			bodyX: 0,
			blob: t.blob,
			bevel: Ot * .42,
			shadow: .12 * C(.55, 1, t.t),
			shadowSoftness: 34 * C(.6, 1, t.t),
			shadowOffset: 22 * C(.5, 1, t.t),
			strength: 1 - o,
			tune: {
				bendCurve: C(1.6, Q.bendCurve, o),
				bendDepth: C(1, Q.bendDepth, o),
				saturation: C(1, Q.saturation, o),
				frostEdge: Q.frostEdge,
				fresnel: 1 - o
			},
			color: o > 0 ? E(Ae, Ne, o) : Ae,
			border: o > 0 ? Pe ? [
				0,
				0,
				0
			] : [
				1,
				1,
				1
			] : void 0,
			borderAlpha: o > 0 ? o * (Pe ? jt.alpha : jt.darkAlpha) : void 0,
			borderWidth: o > 0 ? jt.width : void 0,
			surface: ke,
			edgeClear: .2,
			cursorLight: o < .5,
			glow: t.lit && (t.blob && !t.parted && t.lit.blob ? {
				...t.lit,
				halo: {
					around: "blob",
					amount: t.out * t.lit.spill
				}
			} : t.lit),
			refraction: {
				paint: (t) => {
					let o = d(ke), s = o !== n.fill;
					n.fill = o, t.fillStyle = o, t.fillRect(0, 0, e.W, e.H);
					let c = t.canvas, l = `${c.width}:${c.height}:${e.L}:${e.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`, u = performance.now();
					n.ctx ||= n.canvas.getContext("2d");
					let f = {
						left: e.L,
						top: e.T,
						right: e.L + e.W,
						bottom: e.T + e.H
					}, p = n.rigid && n.size === `${c.width}:${c.height}` && Math.abs(e.L - n.left + scrollX - n.sx) < .05 && Math.abs(e.T - n.top + scrollY - n.sy) < .05 && !n.pinned.some((e) => {
						let t = e.getBoundingClientRect();
						return t.width > 0 && t.height > 0 && t.right > f.left && t.left < f.right && t.bottom > f.top && t.top < f.bottom;
					}), m = u - n.at > 120, h = p && n.scrolled;
					n.scrolled = !1;
					let g = !!n.ctx && (n.stale || l !== n.key && !p || !W && m && !h);
					if (clearTimeout(n.timer), n.timer = 0, h && m && !g && !W && i((e) => n.timer = e, () => {
						n.stale = !0, N && (N.repaint = !0), P && (P.repaint = !0), k?.wake();
					}), n.ctx && g) {
						n.stale = !1, n.key = l, n.at = u, n.size = `${c.width}:${c.height}`, n.left = e.L, n.top = e.T, n.sx = scrollX, n.sy = scrollY, (n.canvas.width !== c.width || n.canvas.height !== c.height) && (n.canvas.width = c.width, n.canvas.height = c.height), n.ctx.setTransform(1, 0, 0, 1, 0, 0), n.ctx.clearRect(0, 0, c.width, c.height), n.ctx.setTransform(t.getTransform());
						let i = {
							pinned: [],
							touched: !1,
							loose: !1
						};
						a(n.ctx, document.body, {
							origin: {
								left: e.L,
								top: e.T
							},
							region: f,
							skip: (e) => e === A || e === j || e.hasAttribute("data-glass-skip"),
							onStale: () => {
								n.stale = !0, r();
							},
							found: i
						}), n.pinned = i.pinned, n.rigid = !i.loose && !i.touched;
					}
					return t.save(), t.setTransform(1, 0, 0, 1, 0, 0), t.drawImage(n.canvas, 0, 0), t.restore(), g || s;
				},
				refract: 44,
				magnify: 0,
				dispersion: C(.12, 0, o),
				blurCenter: .35,
				blurEdge: 2.2,
				frost: C(je, Me, o),
				blur: Q.blur * o,
				blurMix: Q.frostMix
			},
			screenX: t.body.cx,
			screenY: t.body.cy
		};
	}, ot = (e, t) => ({
		height: t,
		paint: (t, n) => {
			o(t, document.body, {
				left: e.L,
				top: e.T,
				width: e.W,
				height: e.H
			}, n, {
				skip: (e) => e === A || e === j || e.hasAttribute("data-glass-skip"),
				onStale: Y
			});
		}
	}), st = (e, t) => e.grow && e.blob ? {
		cx: e.grow.cx - t.L,
		cy: e.grow.cy - t.T,
		hx: e.grow.hx,
		hy: e.grow.hy,
		radius: e.grow.r,
		blob: void 0,
		glow: e.lit && {
			...e.lit,
			x: e.lit.x - e.blob.x,
			y: e.lit.y - e.blob.y,
			halo: void 0
		},
		screenX: e.grow.cx,
		screenY: e.grow.cy
	} : null, ct = () => {
		if (!A || !k) return;
		let t = k.resolveColor(s(A.parentElement));
		ke = [
			t[0],
			t[1],
			t[2]
		];
		let n = .2126 * t[0] + .7152 * t[1] + .0722 * t[2] > .5;
		if (Ae = n ? [
			1,
			1,
			1
		] : [
			0,
			0,
			0
		], je = kt, Me = n ? Q.tint : Q.darkTint, Ne = n ? [
			1,
			1,
			1
		] : Q.dark, "glassFill" in A.dataset) {
			let e = "glassReady" in A.dataset;
			e && delete A.dataset.glassReady;
			let t = k.resolveColor(getComputedStyle(A).backgroundColor);
			e && (A.dataset.glassReady = ""), t[3] > .02 && (Ae = [
				t[0],
				t[1],
				t[2]
			], je = 1, Me = At, Ne = Ae, n = .2126 * Ae[0] + .7152 * Ae[1] + .0722 * Ae[2] > .5);
		}
		Pe = n;
		let r = n ? "light" : "dark";
		if (A.dataset.glassTone !== r && (A.dataset.glassTone = r), j) {
			j.dataset.glassTone !== r && (j.dataset.glassTone = r), Fe = parseFloat(getComputedStyle(j).borderTopLeftRadius) || 24;
			let t = `${A.offsetWidth}px`;
			e && j.style.width !== t && (j.style.width = t);
		}
	}, lt = (e) => {
		let t = e?.parentElement, n = e?.getContext("2d");
		if (k = l(), !e || !t || !n || !k) return () => {};
		let i = k;
		A = t, t.dataset.glassAnchor = "", r && (t.dataset.glassTempo = r);
		let a = nn(), o = [a], s = (e, t) => {
			let n = +!!Ie(), r = !!Ke();
			if (t) return F.x = R.x = z.x = V.x = n, F.v = R.v = z.v = V.v = I.x = I.v = L.x = L.v = 0, qe = !1, Ve(n, e, !0), G = [], K = null, n || Le(), W = !1;
			if (n && F.x === 0 && !we) {
				!_e && !se && U.x < .08 && Ye(void 0, void 0, 1, !1, !0);
				for (let e of [...o, ut]) e && (e.stale = !0);
				G = [], Ee = 0;
			}
			if (D) {
				if (we = !!n, n && !r) return W = !0;
				let t = n ? {
					omega: 2 * Math.PI / Math.max(h() ? p.menu.open : x.open, .05),
					zeta: 1 - m(x.openBounce, 0, .95)
				} : {
					omega: 2 * Math.PI / Math.max(h() ? p.menu.close : x.close, .05),
					zeta: 1 - m(x.closeBounce, 0, .95)
				};
				return W = c(F, n, t, e), Ve(n, e, !1), !n && F.x <= .012 && Math.abs(F.v) <= .15 ? (F.x = F.v = 0, H || (H = !0, Ve(0, e, !0), Le(), Y()), W = !1) : H = !1, W;
			}
			if (h()) {
				let t = _ ? p.morph : p.stretch;
				e *= n ? t.open : t.close;
			}
			if (n) ee = 0, qe = !1;
			else if (_ && K === null && F.x > .004 && ee < f.closeDelay) return ee += e, W = !0;
			let i = _ && f.closeSoft > .5;
			if (!n && K === null && G.length > 1 && F.x > .004 && !i) {
				let e = (j?.querySelectorAll(It).length ?? 0) * $.itemsGap + $.itemsFade, t = G.length - 1, n = (t) => _ ? Math.abs(t.open - 1) < .012 && Math.abs(t.cross - 1) < .012 && t.calm > .95 && Math.abs(t.rc) < .01 && t.drop > .995 : t.open >= .995 && t.bridge <= .02 && t.reveal >= e;
				for (; t > 0 && n(G[t]);) t--;
				K = G[Math.min(t + 1, G.length - 1)].t;
			}
			if (n && K !== null) {
				let e = K;
				G = G.filter((t) => t.t <= e), Ee = e, K = null, F.v = R.v = z.v = I.v = L.v = 0, we = F.x > .02;
			}
			if (K !== null) {
				if (K -= e * (_ ? f.closePace : $.closeSpeed / Math.max($.openSpeed, .1)), K <= 0) return K = null, G = [], F.x = F.v = R.x = R.v = z.x = z.v = V.x = V.v = I.x = I.v = L.x = L.v = 0, we = Te = Ce = !1, Ve(0, e, !0), Je(), Le(), Y(), W = qe;
				let t = G.length - 2;
				for (; t > 0 && G[t].t > K;) t--;
				let n = G[t], r = G[t + 1], i = m((K - n.t) / Math.max(r.t - n.t, 1e-4));
				return F.x = C(n.open, r.open, i), I.x = C(n.bridge, r.bridge, i), L.x = C(n.rc, r.rc, i), R.x = C(n.cross, r.cross, i), z.x = C(n.calm, r.calm, i), V.x = C(n.drop, r.drop, i), V.v = 0, F.v = R.v = z.v = I.v = L.v = 0, Te = n.snapped, Ce = Se, Ve(0, e, !1, C(n.reveal, r.reveal, i)), W = !0;
			}
			if (_) {
				let t = {
					omega: i ? f.closeSpeed : f.openSpeed * 1.5,
					zeta: 1
				}, r = Math.max(f.weight, .1);
				n && !we && (we = !0, F.x > .02 ? B = Math.max(f.openDelay, f.dropDelay) : (B = 0, L.v += f.kick / r)), n || (we = !1);
				let a = n === 1 && B < f.openDelay;
				n && (B += e);
				let o = a || c(F, n, n ? {
					omega: f.openSpeed,
					zeta: f.openDamping
				} : t, e), s = a || c(R, n, n ? {
					omega: f.crossSpeed,
					zeta: f.crossDamping
				} : t, e), l = a || c(z, n, n ? {
					omega: f.calmSpeed,
					zeta: 1
				} : t, e), u = n === 1 && B >= f.dropDelay, d = n === 1 && !u || c(V, u ? 1 : n, n ? {
					omega: f.dropSpeed,
					zeta: Math.min(f.dropDamping, 1)
				} : t, e), p = c(L, 0, n || qe ? {
					omega: f.swingSpeed / Math.sqrt(r),
					zeta: Math.min(f.swingDamping, .999)
				} : t, e);
				return p && Math.abs(L.x) < .006 && Math.abs(L.v) < .02 && (L.x = L.v = 0, p = !1), Ve(n, e, !1), !n && Math.max(F.x, R.x, z.x) < .004 ? ((F.x || R.x || z.x) && (Je(), p = qe), F.x = F.v = R.x = R.v = z.x = z.v = V.x = V.v = 0, p || (L.x = L.v = 0, qe = !1), (qe || !H) && (Le(), Y()), H = !qe, W = qe) : (H = !1, W = o || s || l || p || d, n && W && G.length < 1500 && (Ee += e, G.push({
					t: Ee,
					open: F.x,
					bridge: 0,
					rc: L.x,
					reveal: Re,
					snapped: !1,
					cross: R.x,
					calm: z.x,
					drop: V.x
				})), W);
			}
			let a = Math.max($.weight, .1), s = $.kick / a, l = c(F, n, n ? {
				omega: $.openSpeed,
				zeta: $.openDamping
			} : {
				omega: $.closeSpeed,
				zeta: .7
			}, e), u = r && (!n || F.x < $.detachAt), d = c(I, +!!u, u || !n ? Vt : Te ? Ht : {
				omega: $.snapSpeed,
				zeta: 1
			}, e);
			n && !we && F.x > .02 && (we = !0, L.v += s * .5), n || (we = Te = !1), Ce && !Se && n && !Te && (Te = !0, L.v += s), !Ce && Se && !n && (L.v += s * .5), Ce = Se;
			let g = c(L, 0, {
				omega: $.recoilSpeed / Math.sqrt(a),
				zeta: Math.min($.recoilDamping, .999)
			}, e);
			g && Math.abs(L.x) < .006 && Math.abs(L.v) < .02 && (L.x = L.v = 0, g = !1);
			let v = Ve(n, e, !1);
			return !n && F.x < .004 && Le(), W = l || d || g || v, n && W && G.length < 1500 && (Ee += e, G.push({
				t: Ee,
				open: F.x,
				bridge: I.x,
				rc: L.x,
				reveal: Re,
				snapped: Te,
				cross: 0,
				calm: 0,
				drop: 0
			})), W;
		}, d = {
			canvas: e,
			ctx: n,
			dirty: !0,
			visible: !1,
			choices: D,
			pull: !0,
			grow: 1,
			step: (e, t) => {
				let n = Ie(), r = t || n !== ye && ve;
				ye = n;
				let i = s(e, r);
				return Qe(e, r) || i;
			},
			lens: (t) => {
				t && ct();
				let n = rt();
				if (!n || (it(n), n.onPanel || n.grow && n.parted && De)) return null;
				let { a: r } = n, i = _ ? Math.ceil(Math.abs(f.throw) * f.kick / (Math.sqrt(Math.max(f.weight, .1)) * Math.max(f.swingSpeed, 1))) : 0, o = Math.ceil(Math.max(0, n.stretch.x - 1) * r.width * .5), s = Math.ceil(Math.max(0, n.stretch.y - 1) * r.height * .5), c = {
					L: Math.floor(r.left - Mt - o),
					T: Math.floor(r.top - Mt - i - s),
					W: Math.ceil(r.width + 2 * (Mt + o)) + 1,
					H: Math.ceil(r.height * 1.8 + 2 * (Mt + s) + i) + 1
				}, l = n.sc * n.stretch.x, u = n.sc * n.stretch.y;
				Ue(e, "transform-origin", `${r.left + r.width / 2 - c.L}px ${r.top + r.height / 2 - c.T}px`), Ue(e, "scale", l === 1 && u === 1 ? "" : l === u ? (1 / l).toFixed(6) : `${(1 / l).toFixed(6)} ${(1 / u).toFixed(6)}`);
				let d = Nt;
				return Ue(e, "clip-path", n.c && De && !n.parted ? `inset(${n.seam.top - c.T - d}px ${c.L + c.W - n.seam.right - d}px ${c.T + c.H - n.seam.bottom - d}px ${n.seam.left - c.L - d}px)` : ""), {
					...at(c, n, a, Y, n.grow ? n.card : 0),
					reflection: ot(c, r.height),
					blob: n.parted ? void 0 : n.blob,
					...st(n, c),
					left: c.L - r.left - n.edge.hostLeft,
					top: c.T - r.top - n.edge.hostTop
				};
			},
			drawn: () => {
				Oe || (Oe = !0, t.dataset.glassReady = "");
			},
			lost: () => {
				Oe = !1, delete t.dataset.glassReady, d.grow = 1, delete t.dataset.glassMorphing, j && (j.dataset.glassOff = ""), Le();
			}
		};
		N = d;
		let g = () => t.matches(":disabled, [aria-disabled='true']"), v = (e) => {
			g() || e.button > 0 || u.has(e) || (_e = !0, Ye(e.clientX, e.clientY), Y());
		}, y = () => {
			_e = !1, Y();
		}, b = null, S = (e) => {
			if (u.has(e) || e.button !== 0 || e.pointerType === "touch" || !(e.target instanceof Element)) return;
			let n = e.target.closest("[aria-haspopup]");
			n && t.contains(n) && !n.matches(":disabled, [data-disabled], [aria-disabled='true']") && (n.getAttribute("aria-expanded") === "true" || Ie() || (e.stopPropagation(), b = {
				id: e.pointerId,
				control: n
			}, v(e)));
		}, w = (e) => {
			let t = b;
			if (!t || e.pointerId !== t.id || (b = null, _e = !1, Y(), e.type !== "pointerup" || !(e.target instanceof Node) || !t.control.contains(e.target))) return;
			let n = new PointerEvent("pointerdown", {
				bubbles: !0,
				cancelable: !0,
				composed: !0,
				view: window,
				pointerId: e.pointerId,
				pointerType: e.pointerType,
				isPrimary: e.isPrimary,
				button: 0,
				buttons: 1,
				pressure: .5,
				width: e.width,
				height: e.height,
				clientX: e.clientX,
				clientY: e.clientY,
				screenX: e.screenX,
				screenY: e.screenY,
				ctrlKey: e.ctrlKey,
				shiftKey: e.shiftKey,
				altKey: e.altKey,
				metaKey: e.metaKey
			});
			u.add(n), t.control.dispatchEvent(n), Y();
		}, T = (e) => {
			e.pointerType !== "mouse" || g() || (ge = !0, Y());
		}, E = () => {
			_e = ge = !1, Y();
		}, O = () => {
			ve = !0;
		}, M = () => {
			ve = !1;
		};
		addEventListener("keydown", O, { capture: !0 }), addEventListener("pointerdown", M, { capture: !0 }), t.addEventListener("pointerdown", S, { capture: !0 }), addEventListener("pointerup", w, { capture: !0 }), addEventListener("pointercancel", w, { capture: !0 }), t.addEventListener("pointerdown", v), t.addEventListener("pointerup", y), t.addEventListener("pointercancel", y), t.addEventListener("pointerenter", T), t.addEventListener("pointerleave", E);
		let te = new IntersectionObserver(([e]) => {
			d.visible = e.isIntersecting, Y();
		});
		te.observe(t);
		let ne = new ResizeObserver(Y);
		ne.observe(t);
		let re = (e) => {
			if (!(e.target instanceof Element)) for (let e of [...o, ut]) e && (e.scrolled = !0);
			N && (N.repaint = !0), P && (P.repaint = !0), i.wake();
		};
		return addEventListener("scroll", re, {
			passive: !0,
			capture: !0
		}), i.add(d), () => {
			removeEventListener("keydown", O, { capture: !0 }), removeEventListener("pointerdown", M, { capture: !0 }), t.removeEventListener("pointerdown", S, { capture: !0 }), removeEventListener("pointerup", w, { capture: !0 }), removeEventListener("pointercancel", w, { capture: !0 }), t.removeEventListener("pointerdown", v), t.removeEventListener("pointerup", y), t.removeEventListener("pointercancel", y), t.removeEventListener("pointerenter", T), t.removeEventListener("pointerleave", E);
			for (let e of [
				"--glass-sway-y",
				"--glass-sway-sx",
				"--glass-sway-sy",
				"--glass-label",
				"--glass-label-blur",
				"--glass-lit"
			]) t.style.removeProperty(e);
			delete t.dataset.glassAnchor, delete t.dataset.glassMorphing, de(""), _e = ge = !1, i.remove(d), n.clearRect(0, 0, e.width, e.height), te.disconnect(), ne.disconnect(), removeEventListener("scroll", re, { capture: !0 });
			for (let e of o) clearTimeout(e.timer);
			delete t.dataset.glassReady, delete t.dataset.glassTone, N = null, A = null;
		};
	}, ut = null;
	return {
		setTrigger: lt,
		setPanel: (e, t, n) => {
			let r = e?.parentElement, i = e?.getContext("2d");
			if (!e || !r || !i) return () => {};
			let a = l();
			if (!a) return r.dataset.glassOff = "", () => {};
			k = a, j = r, M = t;
			let o = ut = nn(), s = {
				canvas: e,
				ctx: i,
				dirty: !0,
				visible: r.hasAttribute("data-open"),
				choices: D,
				step: () => W,
				lens: (t) => {
					t && ct();
					let r = rt();
					if (!r?.c || r.t < .004 && !Ie()) return De = !1, null;
					let { a: i, c: a } = r, s = Math.floor(Math.min(i.left, a.left) - Pt), c = _ ? O * f.drop : 0, l = Math.floor(Math.min(i.top, a.top) - Pt - Math.max(c, 0)), u = {
						L: s,
						T: l,
						W: Math.ceil(Math.max(i.right, a.right) + Pt - s),
						H: Math.ceil(Math.max(i.bottom, a.bottom) + Ft + Math.max(-c, 0) - l)
					}, d = r.seam.left - s, p = r.seam.top - l;
					if (Ue(e, "clip-path", r.parted || r.morph ? "" : `path(evenodd,"M0 0H${u.W}V${u.H}H0Z M${d} ${p}H${r.seam.right - s}V${r.seam.bottom - l}H${d}Z")`), n && r.blob) {
						let e = r.body.cx + r.blob.x, t = r.body.cy + r.blob.y;
						Ue(n, "inset", `${(t - r.blob.hy - a.top - r.edge.top).toFixed(1)}px ${(a.right - e - r.blob.hx - r.edge.left).toFixed(1)}px ${(a.bottom - t - r.blob.hy - r.edge.top).toFixed(1)}px ${(e - r.blob.hx - a.left - r.edge.left).toFixed(1)}px`), Ue(n, "border-radius", `${r.blob.r.toFixed(1)}px`), Ue(n, "opacity", r.out.toFixed(3));
					}
					let m = r.parted && r.blob && !r.grow ? {
						cx: r.body.cx + r.blob.x - u.L,
						cy: r.body.cy + r.blob.y - u.T,
						hx: r.blob.hx,
						hy: r.blob.hy,
						radius: r.blob.r,
						blob: void 0,
						glow: r.lit && r.lit.blob ? {
							...r.lit,
							x: r.lit.x - r.blob.x,
							y: r.lit.y - r.blob.y,
							halo: {
								around: "body",
								amount: r.out * r.lit.spill
							}
						} : void 0,
						screenX: r.body.cx + r.blob.x,
						screenY: r.body.cy + r.blob.y
					} : {}, h = !r.parted && !r.morph && N ? N : void 0;
					return r.grow ? {
						...at(u, r, o, Y, r.card),
						...st(r, u),
						reflection: r.parted ? void 0 : ot(u, i.height),
						lightOf: h,
						left: s - a.left - r.edge.left,
						top: l - a.top - r.edge.top
					} : {
						...at(u, r, o, Y, r.parted ? 1 : r.morph ? r.card : 0),
						...m,
						lightOf: h,
						left: s - a.left - r.edge.left,
						top: l - a.top - r.edge.top
					};
				},
				drawn: () => {
					De || (De = !0, N && (N.dirty = !0));
				},
				lost: () => {
					r.dataset.glassOff = "";
				}
			};
			P = s;
			let c = (e) => !!e && !e.matches("[data-disabled], [aria-disabled='true']"), u = (e) => {
				e.button > 0 || !(e.target instanceof Element) || !c(e.target.closest(Lt)) || (Ye(e.clientX, e.clientY, 1, !0), Y());
			}, d = (e) => {
				if (e.key !== "Enter" && e.key !== " ") return;
				let t = document.activeElement?.closest(Lt) ?? r.querySelector(`${It}[data-highlighted]`);
				if (!c(t) || !r.contains(t)) return;
				let n = t.getBoundingClientRect();
				Ye(n.left + n.width / 2, n.top + n.height / 2, 1, !0), Y();
			};
			r.addEventListener("pointerdown", u), r.addEventListener("keydown", d);
			let p = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g, m = new MutationObserver((e) => {
				let t = (r.getAttribute("style") ?? "").replace(p, "");
				e.every((e) => e.attributeName === "style") ? e.some((e) => (e.oldValue ?? "").replace(p, "") !== t) && (N && (N.repaint = !0), s.repaint = !0, a.wake()) : (Ie() && (s.visible = !0), Y());
			});
			m.observe(r, {
				attributes: !0,
				attributeOldValue: !0,
				attributeFilter: [
					"data-open",
					"data-closed",
					"data-ending-style",
					"data-side",
					"style"
				]
			});
			let h = new ResizeObserver(Y);
			h.observe(r);
			let g = new IntersectionObserver(([e]) => {
				s.visible = e.isIntersecting, Y();
			});
			return g.observe(r), a.add(s), Y(), () => {
				a.remove(s), r.removeEventListener("pointerdown", u), r.removeEventListener("keydown", d), i.clearRect(0, 0, e.width, e.height), m.disconnect(), h.disconnect(), g.disconnect(), delete r.dataset.glassTone, P = null, clearTimeout(o.timer), ut = null, De = !1, j = null, M = null, Y();
			};
		},
		setTempo: (e) => {
			r = e, A && (e ? A.dataset.glassTempo = e : delete A.dataset.glassTempo);
		}
	};
}
var an = "[position-try-fallbacks:none]! data-[side=bottom]:-translate-y-1/2 data-[side=top]:translate-y-1/2 data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-0.5))] data-[side=top]:[transform:translateY(calc(var(--anchor-height)*0.5))]", on = "data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-1))] data-[side=top]:[transform:translateY(var(--anchor-height))]", sn = (0, X.createContext)(null), cn = {
	position: "absolute",
	zIndex: -1,
	maxWidth: "none",
	pointerEvents: "none",
	width: 0,
	height: 0
};
function ln({ popup: e }) {
	let t = (0, X.useRef)(null), n = (0, X.useRef)(null), r = (0, X.useRef)(null);
	return (0, X.useEffect)(() => e.setPanel(t.current, n.current, r.current), [e]), /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [
		/* @__PURE__ */ (0, Z.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: cn
		}),
		/* @__PURE__ */ (0, Z.jsx)("span", {
			ref: n,
			"aria-hidden": !0,
			"data-glass-hold": ""
		}),
		/* @__PURE__ */ (0, Z.jsx)("span", {
			ref: r,
			"aria-hidden": !0,
			"data-glass-card-shadow": ""
		})
	] });
}
function un({ popup: e }) {
	let t = (0, X.useRef)(null);
	return (0, X.useEffect)(() => e.setTrigger(t.current), [e]), /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [
		/* @__PURE__ */ (0, Z.jsx)(r, {}),
		/* @__PURE__ */ (0, Z.jsx)("style", {
			href: "liquid-glass-popup",
			precedence: "default",
			children: tn
		}),
		/* @__PURE__ */ (0, Z.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: cn
		})
	] });
}
function dn({ children: e, delay: t = 0, className: n }) {
	return /* @__PURE__ */ (0, Z.jsxs)("span", {
		className: n,
		children: [/* @__PURE__ */ (0, Z.jsx)("span", {
			className: "sr-only",
			children: e
		}), /* @__PURE__ */ (0, Z.jsx)("span", {
			"aria-hidden": !0,
			style: { "--glass-at": `${t}s` },
			children: Array.from(e, (e, t) => /* @__PURE__ */ (0, Z.jsx)("span", {
				"data-glass-char": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		})]
	});
}
var fn = (e) => X.Children.map(e, (e) => typeof e == "string" && e.trim() ? /* @__PURE__ */ (0, Z.jsx)(dn, { children: e }) : e);
function pn({ matchWidth: e = !1, opening: t = "stretch", from: n = "top", tempo: r } = {}) {
	let i = (0, X.useMemo)(() => rn(e, t, n), [
		e,
		t,
		n
	]);
	return i.setTempo(r), i;
}
export { he as C, pe as S, ct as _, on as a, ve as b, wt as c, Tt as d, Ct as f, gt as g, yt as h, an as i, xt as l, vt as m, sn as n, fn as o, bt as p, ln as r, pn as s, un as t, Dt as u, lt as v, ie as w, me as x, be as y };
