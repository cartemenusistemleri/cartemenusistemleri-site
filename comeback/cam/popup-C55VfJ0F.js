import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { t as r } from "./react-dom-DiS7T4DR.js";
import { R as i, V as a, j as o, m as s, p as c, q as l, r as u, s as d, t as f, u as p } from "./use-primitive-DBU3jVmm.js";
import { a as m, c as h, i as g, l as _, n as v, o as y, t as b } from "./events-BMltcvYJ.js";
import { a as x, c as S, o as C, s as ee } from "./input-source-pET3ECMr.js";
import { n as w, t as T } from "./env-DFdBg4kd.js";
import { n as te, o as E, r as D, t as ne } from "./presence-C8Ujmvqy.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/action.js
var O = "Loading", k = 1e3, A = /* @__PURE__ */ new WeakSet(), j = (e) => (A.add(e), e), M = (e) => !!e && typeof e.then == "function" && !A.has(e), N = /* @__PURE__ */ Symbol("canceled action");
function P(e, t, n) {
	let r = (e) => {
		a("an action failed. The error is in its part's `error` state.", void 0, e), n.failed(e);
	}, o = () => i(t, n.done), s;
	try {
		s = e({ source: t });
	} catch (e) {
		return r(e);
	}
	if (s !== N) {
		if (!M(s)) return o();
		n.pending(!0), s.then(() => {
			n.pending(!1), o();
		}, (e) => {
			n.pending(!1), r(e);
		});
	}
}
function re(e, t) {
	let n = () => {
		let t = e.options().pendingAnnouncement ?? O;
		import("./announce-Zqa_XIYq.js").then((e) => e.n).then(({ announce: e }) => i && e(t), () => {});
	}, r, i = !1, a = e.store.subscribe(() => {
		let e = t();
		e !== i && (i = e, clearTimeout(r), e && (r = setTimeout(n, k)));
	});
	e.onDestroy(() => {
		i = !1, clearTimeout(r), a();
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/platform.js
function F() {
	return T && typeof HTMLElement.prototype.showPopover == "function";
}
function I(e) {
	return e || (T && !F() ? document.body : null);
}
function L(e = document) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
}
function R(e) {
	let t = [e], n = e;
	for (; n;) {
		let e = n.assignedSlot ?? n.parentNode ?? n.host;
		e && e !== n.parentNode && t.push(e), n = e;
	}
	return t;
}
function z(e, t) {
	return R(t).some((t) => e.contains(t));
}
function B(e, t) {
	for (let n of R(e)) {
		let e = n.closest?.(t);
		if (e) return e;
	}
	return null;
}
var ie;
function V() {
	return ie ??= T && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
}
function H() {
	return !1;
}
var U = {
	alt: "Alt",
	option: "Alt",
	opt: "Alt",
	shift: "Shift",
	ctrl: "Control",
	control: "Control",
	cmd: "Meta",
	command: "Meta",
	meta: "Meta",
	backspace: "Backspace",
	delete: "Delete",
	del: "Delete",
	enter: "Enter",
	return: "Enter",
	escape: "Escape",
	esc: "Escape",
	tab: "Tab",
	space: "Space",
	up: "ArrowUp",
	down: "ArrowDown",
	left: "ArrowLeft",
	right: "ArrowRight",
	arrowup: "ArrowUp",
	arrowdown: "ArrowDown",
	arrowleft: "ArrowLeft",
	arrowright: "ArrowRight",
	home: "Home",
	end: "End",
	pageup: "PageUp",
	pagedown: "PageDown"
};
function W(e, t = V()) {
	return e.split("+").map((e) => {
		let n = e.toLowerCase();
		return n === "mod" ? t ? "Meta" : "Control" : U[n] ? U[n] : e.length === 1 ? e.toUpperCase() : e[0].toUpperCase() + e.slice(1);
	}).join("+");
}
var ae = {
	Meta: "⌘",
	Control: "⌃",
	Alt: "⌥",
	Shift: "⇧",
	Backspace: "⌫",
	Delete: "⌦",
	Enter: "↩",
	Escape: "⎋",
	Tab: "⇥",
	Space: "␣",
	ArrowUp: "↑",
	ArrowDown: "↓",
	ArrowLeft: "←",
	ArrowRight: "→",
	PageUp: "⇞",
	PageDown: "⇟",
	Home: "↖",
	End: "↘"
}, oe = {
	Control: "Ctrl",
	Delete: "Del",
	Escape: "Esc",
	ArrowUp: "Up",
	ArrowDown: "Down",
	ArrowLeft: "Left",
	ArrowRight: "Right"
};
function se(e, t = V()) {
	let n = W(e, t).split("+");
	return `\u2066${t ? n.map((e) => ae[e] ?? e).join("") : n.map((e) => oe[e] ?? e).join("+")}\u2069`;
}
function G(e, t) {
	let n = e.key.length === 1 ? e.key.toLowerCase() : e.key;
	return t === "Space" ? n === " " : /^[A-Z0-9]$/.test(t) ? n === t.toLowerCase() || !/^[a-z0-9]$/.test(n) && e.code === (/\d/.test(t) ? `Digit${t}` : `Key${t}`) : n.toLowerCase() === t.toLowerCase();
}
var ce = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
function le(e, t, n = V()) {
	let r = ce[+n], i = r.get(t);
	return i || r.set(t, i = W(t, n).split("+")), G(e, i.at(-1)) && e.metaKey === i.includes("Meta") && e.ctrlKey === i.includes("Control") && e.altKey === i.includes("Alt") && e.shiftKey === i.includes("Shift");
}
function ue(e) {
	return /(^|\+)(Meta|Control|Alt)(\+|$)/.test(W(e, !0));
}
// node_modules/@ui-sdk/core/dist/foundation/platform/scrollbar.js
function de(e, t) {
	let { x: n, y: r } = e, { borders: i } = t, a = n >= i.left && n < t.width - i.right && r >= i.top && r < t.height - i.bottom, o = n >= t.clientLeft && n < t.clientLeft + t.clientWidth && r >= t.clientTop && r < t.clientTop + t.clientHeight;
	return a && !o;
}
function fe(e, t) {
	if (!(t instanceof Element)) return !1;
	if (t === t.ownerDocument.documentElement) return e.clientX >= t.clientWidth || e.clientY >= t.clientHeight;
	if (t.clientWidth === 0 && t.clientHeight === 0) return !1;
	let n = t.getBoundingClientRect(), r = getComputedStyle(t);
	return de({
		x: e.clientX - n.left,
		y: e.clientY - n.top
	}, {
		width: n.width,
		height: n.height,
		clientLeft: t.clientLeft,
		clientTop: t.clientTop,
		clientWidth: t.clientWidth,
		clientHeight: t.clientHeight,
		borders: {
			top: parseFloat(r.borderTopWidth) || 0,
			right: parseFloat(r.borderRightWidth) || 0,
			bottom: parseFloat(r.borderBottomWidth) || 0,
			left: parseFloat(r.borderLeftWidth) || 0
		}
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/layers.js
var K = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.layers@2")] ??= {
	stack: [],
	listening: /* @__PURE__ */ new Map()
};
function pe() {
	return K.persistent ??= /* @__PURE__ */ new Set();
}
function me(e) {
	pe().add(e);
	let t = q().flatMap((t) => t.keep && e instanceof HTMLElement ? [t.keep(e)] : []), n = _e(e.ownerDocument);
	return () => {
		pe().delete(e), t.forEach((e) => e()), n();
	};
}
function he(e) {
	for (let t of pe()) if (z(t, e)) return !0;
	return !1;
}
var ge = /* @__PURE__ */ new WeakMap();
function _e(e) {
	let t = ge.get(e);
	if (!t) {
		let n = (e) => {
			let t = e.target;
			if (e.newState === "open" && t instanceof Element && !he(t)) for (let e of ye()) e instanceof HTMLElement && ve(e);
		};
		e.addEventListener("toggle", n, !0), t = {
			count: 0,
			off: () => e.removeEventListener("toggle", n, !0)
		}, ge.set(e, t);
	}
	let n = t;
	n.count++;
	let r = !1;
	return () => {
		r || (r = !0, --n.count > 0 || (n.off(), ge.delete(e)));
	};
}
function ve(e) {
	if (!e.isConnected || !e.matches(":popover-open")) return;
	let t = e.ownerDocument.activeElement;
	try {
		e.hidePopover(), e.showPopover();
	} catch {}
	t && t !== e.ownerDocument.activeElement && t.focus({ preventScroll: !0 });
}
function ye() {
	return [...pe()].filter((e) => e.isConnected);
}
function be() {
	return K.pushed ?? 0;
}
function xe(e) {
	return q().some((t) => (t.order ?? 0) > e);
}
function q() {
	return K.stack.filter((e) => e.active());
}
function Se() {
	return q();
}
function Ce() {
	return K.escapeAt ?? -1e400;
}
function we(e, t, n) {
	return Te(e, R(t), n);
}
function Te(e, t, n) {
	return t.some((t) => e.contains(t, n)) ? !0 : q().some((r) => r.parent === e && Te(r, t, n));
}
function Ee(e, t) {
	let n = !1, r, i;
	function a(e, t, n) {
		let r = [], i = !1;
		if (he(t)) return {
			dismissed: r,
			consume: i
		};
		for (let a of [...K.stack].reverse()) if (a.active()) {
			if (we(a, t, e) || (a.modal !== !1 && (i = !0), r.push(a), a.shield)) break;
		} else if (a.exiting?.()) {
			if (we(a, t, e)) break;
			if (a.modal === !1) continue;
			a.overBackdrop?.(n.x, n.y) && (i = !0);
			break;
		}
		return {
			dismissed: r,
			consume: i
		};
	}
	function o(e, t, n) {
		let { dismissed: r, consume: i } = a(e, t, n);
		for (let t of r) t.onOutsidePress?.(e);
		return i;
	}
	let s = v(t, "pointerdown", (e) => {
		n = !1;
		let t = e.composedPath()[0];
		if (e.pointerType === "touch") {
			r = {
				x: e.clientX,
				y: e.clientY,
				target: t
			};
			return;
		}
		if (r = void 0, i = void 0, fe(e, t)) return;
		let o = {
			x: e.clientX,
			y: e.clientY
		}, { dismissed: s, consume: c } = a(e, t, o);
		if (s[0]?.outsidePress === "click") {
			if (e.button !== 0) return;
			i = {
				layer: s[0],
				target: t,
				point: o
			}, c && (e.preventDefault(), n = !0);
		} else {
			c && (e.preventDefault(), n = !0);
			for (let t of s) t.onOutsidePress?.(e);
		}
	}, { capture: !0 }), c = v(t, "pointerup", (e) => {
		let t = i;
		i = void 0, t && t.layer.active() && (we(t.layer, e.composedPath()[0], e) || o(e, t.target, t.point));
	}, { capture: !0 }), l = v(t, "click", (e) => {
		if (n && e.detail) {
			n = !1, e.preventDefault(), e.stopPropagation();
			return;
		}
		if (n = !1, !r) return;
		let t = r;
		r = void 0, Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10 || o(e, t.target, {
			x: t.x,
			y: t.y
		}) && (e.preventDefault(), e.stopPropagation());
	}, { capture: !0 }), u = v(e, "keydown", (t) => Me(e, t)), d = v(t, "blur", (e) => {
		for (let t of q().reverse()) t.onBlur?.(e);
	});
	return () => {
		if (s(), c(), u(), d(), !n) return l();
		let e = () => (l(), r(), i()), r = v(t, "pointerdown", e, { capture: !0 }), i = v(t, "click", e, { capture: !0 });
	};
}
function De(e, t) {
	return we(e, t);
}
function J(e) {
	let t = R(e);
	return q().reverse().find((e) => t.some((t) => e.contains(t)));
}
function Oe(e) {
	K.closed = e, setTimeout(() => {
		K.closed === e && (K.closed = void 0);
	});
}
function ke() {
	return K.closed;
}
function Ae(e) {
	let t = e.defaultView;
	if (!t) return () => {};
	let n = K.listening.get(e);
	n || K.listening.set(e, n = {
		layers: 0,
		stop: Ee(e, t)
	});
	let r = n;
	return r.layers++, () => {
		--r.layers > 0 || (K.listening.delete(e), r.stop());
	};
}
function je(e) {
	return e.el?.ownerDocument ?? document;
}
function Me(e, t, n) {
	if (t.key !== "Escape" || t.defaultPrevented || b(t)) return;
	let r = q().filter((t) => je(t) === e).at(-1);
	!r?.onEscape || n && r !== n || (K.escapeAt = performance.now(), r.onEscape(t));
}
function Ne(e, t) {
	Me(je(e), t, e);
}
function Pe(e) {
	K.pushed = (K.pushed ?? 0) + 1, e.order = K.pushed, K.stack.push(e);
	let t = Ae(je(e)), n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = K.stack.indexOf(e);
		r !== -1 && K.stack.splice(r, 1), t();
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/modal.js
var Y = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.modal@2")] ??= {
	holders: /* @__PURE__ */ new WeakMap(),
	thaw: /* @__PURE__ */ new WeakMap(),
	inert: /* @__PURE__ */ new WeakMap()
};
function Fe(e = document, t) {
	let n = {}, r = Y.holders.get(e);
	r || Y.holders.set(e, r = /* @__PURE__ */ new Set()), r.size || Y.thaw.set(e, Le(e)), r.add(n);
	let i = t && w() ? Ke(t) : void 0;
	return () => {
		r.delete(n) && (i?.(), r.size || (Y.thaw.get(e)?.(), Y.thaw.delete(e)));
	};
}
function Ie({ scrollbar: e, gutter: t, padding: n }) {
	let r = {
		overflow: "hidden",
		"scroll-behavior": "auto"
	};
	return e > 0 && (t ? r["scrollbar-gutter"] = "stable" : r["padding-right"] = `${n + e}px`), r;
}
function Le(e) {
	let { scroller: t, gutter: n, padding: r } = Re.get(e) ?? ze(e), i = Ie({
		scrollbar: n,
		gutter: typeof CSS < "u" && CSS.supports("scrollbar-gutter", "stable"),
		padding: r
	}), a = Object.entries(i).map(([e, n]) => h(t, e, n));
	return n > 0 && a.push(h(e.documentElement, "--scrollbar-width", `${n}px`)), () => a.forEach((e) => e());
}
var Re = /* @__PURE__ */ new WeakMap();
function ze(e) {
	let t = e.defaultView ?? window, n = Be(e, t), r = t.getComputedStyle(n);
	return {
		scroller: n,
		gutter: Ve(n, e, t, r),
		padding: parseFloat(r.paddingRight) || 0
	};
}
function Be(e, t) {
	let { body: n, documentElement: r } = e;
	return !n || t.getComputedStyle(r).overflowY === "visible" ? r : /auto|scroll/.test(t.getComputedStyle(n).overflowY) ? n : r;
}
function Ve(e, t, n, r) {
	if (e === t.documentElement) return n.innerWidth - e.clientWidth;
	let i = (parseFloat(r.borderLeftWidth) || 0) + (parseFloat(r.borderRightWidth) || 0);
	return e.offsetWidth - e.clientWidth - i;
}
function He(e, t) {
	let n = t.getComputedStyle(e), r = /auto|scroll/.test(n.overflowY) && e.scrollHeight > e.clientHeight, i = /auto|scroll/.test(n.overflowX) && e.scrollWidth > e.clientWidth;
	return r || i;
}
function Ue(e, t) {
	let { body: n, documentElement: r } = e.ownerDocument;
	for (let i = e; i && i !== n && i !== r; i = i.parentElement) if (He(i, t)) return !0;
	return !1;
}
function We(e) {
	return e.fingers > 1 || e.zoomed ? "browser" : e.scroller || e.slider || e.selecting ? "element" : "page";
}
var Ge = "@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }";
function Ke(e) {
	let t = e.ownerDocument, n = t.defaultView ?? window;
	_(t, "ui-sdk-scroll-guard", Ge);
	let r = !e.hasAttribute("data-scroll-guard");
	r && e.setAttribute("data-scroll-guard", "");
	let i = "browser", a = v(t, "touchstart", (e) => {
		let r = e.target instanceof Element ? e.target : null;
		i = We({
			fingers: e.touches.length,
			zoomed: (n.visualViewport?.scale ?? 1) !== 1,
			scroller: !!r && Ue(r, n),
			slider: !!r?.closest("input[type=\"range\"]"),
			selecting: t.getSelection()?.type === "Range"
		});
	}, {
		capture: !0,
		passive: !0
	}), o = v(t, "touchmove", (e) => {
		i === "page" && e.cancelable && e.preventDefault();
	}, { passive: !1 });
	return () => {
		a(), o(), r && e.removeAttribute("data-scroll-guard");
	};
}
var qe = "[aria-live]:not([aria-live=\"off\"]):not([data-slot=\"carousel-content\"]),[role=\"status\"],[role=\"alert\"],[role=\"log\"],output";
function Je(e) {
	let t = e.parentNode;
	return t instanceof ShadowRoot ? t.host : t;
}
function Ye(e) {
	let t = e[0]?.ownerDocument ?? document, n = [
		...e,
		...Array.from(t.querySelectorAll(qe)),
		...ye()
	], r = n.filter((e) => !n.some((t) => t !== e && t.contains(e))), i = /* @__PURE__ */ new Set();
	for (let e of r) for (let t = e; t; t = Je(t)) i.add(t);
	let a = [];
	for (let e of r) for (let n = e; n && n !== t.body; n = Je(n)) for (let e of Array.from(n.parentNode?.children ?? [])) {
		if (i.has(e) || !(e instanceof HTMLElement)) continue;
		let t = Y.inert.get(e) ?? (e.inert ? 1e400 : 0);
		t === 0 && (e.inert = !0), t !== 1e400 && Y.inert.set(e, t + 1), a.push(e);
	}
	return () => {
		for (let e of a) {
			let t = Y.inert.get(e);
			t !== void 0 && (t <= 1 ? (e.inert = !1, Y.inert.delete(e)) : Y.inert.set(e, t - 1));
		}
	};
}
function Xe(e) {
	let t = e, n = Ye(t), r = !1, i = (e) => {
		let r = n;
		t = e, n = Ye(e), r();
	};
	return Object.assign(() => {
		r || (r = !0, n());
	}, { keep(e) {
		return r ? () => {} : (i([...t, e]), () => {
			r || i(t.filter((t) => t !== e));
		});
	} });
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-behavior.js
var X = {
	tab: "close",
	blur: "always",
	outsidePress: "pointerdown",
	shield: !1,
	keepTrigger: !0,
	focusOnMount: !1,
	dismissOnFocusLoss: !0,
	closeWatcher: !1,
	blocking: !1,
	movesFocus: !0
}, Ze = (e) => e.trapFocus ? "trap" : "flow", Qe = {
	menu: X,
	select: X,
	combobox: {
		...X,
		tab: "native"
	},
	popover: {
		...X,
		tab: Ze,
		blur: "iframe"
	},
	dialog: {
		...X,
		tab: Ze,
		blur: "never",
		outsidePress: "click",
		shield: !0,
		keepTrigger: !1,
		focusOnMount: !0,
		dismissOnFocusLoss: !1,
		closeWatcher: !0,
		blocking: (e) => e.inertAndLock
	},
	tooltip: {
		...X,
		tab: "native",
		movesFocus: !1
	},
	hoverCard: {
		...X,
		tab: "flow"
	},
	navigationMenu: {
		...X,
		tab: "flow",
		blur: "never"
	}
};
function $e(e, t) {
	let n = { ...Qe[e] };
	for (let e of Object.keys(X)) {
		let r = t[e];
		r !== void 0 && Object.assign(n, { [e]: r });
	}
	return n;
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-elements.js
var et = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popup-elements@1")] ??= /* @__PURE__ */ new WeakMap();
function tt(e) {
	let t = et();
	t.set(e, (t.get(e) ?? 0) + 1);
	let n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = (t.get(e) ?? 1) - 1;
		r > 0 ? t.set(e, r) : t.delete(e);
	};
}
function nt(e) {
	let t = et();
	for (let n = e; n; n = n.parentNode ?? n.host ?? null) if (t.has(n)) return !0;
	return !1;
}
function rt(e, t, n = `[data-slot="${e.getAttribute("data-slot")}"]`) {
	return t.target.closest(n) === e;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/tabbable.js
var it = "a[href],area[href],button,input:not([type='hidden']),select,textarea,iframe,summary,audio[controls],video[controls],[contenteditable]:not([contenteditable='false']),[tabindex]";
function at(e) {
	return !(e instanceof HTMLElement) || e.tabIndex < 0 || e.matches(":disabled") || e.closest("[inert]") || (e.checked ? [] : ot(e)).some((e) => e.checked && at(e)) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility({ visibilityProperty: !0 }) : e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
}
function ot(e) {
	return !(e instanceof HTMLInputElement) || e.type !== "radio" || !e.name ? [] : (e.form ? Array.from(e.form.elements) : Array.from(e.getRootNode().querySelectorAll(`input[name="${CSS.escape(e.name)}"]`))).filter((t) => t instanceof HTMLInputElement && t.type === "radio" && t.name === e.name && t.form === e.form);
}
function Z(e) {
	return Array.from(e.querySelectorAll(it)).filter(at);
}
function st(e) {
	let t = (e) => [...e.filter((e) => e.index > 0).sort((e, t) => e.index - t.index), ...e.filter((e) => e.index <= 0)].flatMap((e) => e.stops), n = (e, r) => {
		for (let i of e) {
			let e = i.hasAttribute("tabindex") ? i.tabIndex : 0;
			if (i.hasAttribute("inert") || i.shadowRoot && e < 0) continue;
			let a = i.matches(it) && !i.shadowRoot?.delegatesFocus && at(i) ? [i] : [], o = i instanceof HTMLSlotElement ? i.assignedElements() : [];
			if (i.shadowRoot || o.length) {
				let s = [];
				n(i.shadowRoot?.children ?? o, s), r.push({
					index: e,
					stops: [...a, ...t(s)]
				});
			} else r.push({
				index: e,
				stops: a
			}), n(i.children, r);
		}
	}, r = [];
	return n(e.children, r), r.flatMap((e) => e.stops);
}
function ct(e, t) {
	let n = (e) => {
		for (let n = e; n && n !== t; n = n.parentElement) if (n.assignedSlot) return !0;
		return !1;
	};
	return e.filter((e) => e.tabIndex > 0 && !n(e)).sort((e, t) => e.tabIndex - t.tabIndex);
}
function lt(e, t) {
	return Z((e.ownerDocument ?? document).body).find((n) => !n.contains(e) && !t?.contains(n) && l(e, n));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/frame-guards.js
var ut = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";
function dt(e, t) {
	let n = e.ownerDocument, r, i = [], a = () => {
		i.forEach((e) => e.remove()), i = [], r = void 0;
	}, o = () => {
		let e = n.createElement("span");
		return e.tabIndex = 0, e.setAttribute("aria-hidden", "true"), e.style.cssText = ut, e;
	}, s = () => {
		let a = n.activeElement;
		!i.length && t() && a instanceof HTMLIFrameElement && e.contains(a) && (r = a, i = [o(), o()], a.before(i[0]), a.after(i[1]));
	}, c = () => {
		s(), setTimeout(s);
	}, l = v(n.defaultView ?? window, "blur", c), u = v(n, "focusout", c), d = v(n, "focusin", (t) => {
		let n = i.indexOf(t.target), o = r;
		if (a(), n < 0 || !o) return;
		let s = Z(e), c = n === 0 ? -1 : 1;
		(s.at((s.indexOf(o) + c) % s.length) ?? e).focus({ preventScroll: !0 });
	});
	return () => {
		l(), u(), d(), a();
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup.js
function ft(e) {
	return {
		consumeOutsidePress: e === !0 || e === "pointer",
		trapFocus: e === !0 || e === "trap-focus",
		inertAndLock: e === !0
	};
}
var pt = {
	mouse: "pointer",
	pen: "pointer",
	touch: "touch",
	keyboard: "keyboard",
	virtual: "keyboard",
	programmatic: "imperative",
	agent: "imperative"
}, mt = (e) => e ? pt[ee(e)] : "imperative";
function ht(e) {
	return e === "initial" || e === "hover" ? "none" : e === "touch" ? "popup" : "auto";
}
function gt(e) {
	return e.focusable && !e.consumed ? !1 : e.type !== "pointerdown" || "later";
}
var _t = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password"
]);
function vt(e) {
	e.localName === "input" && _t.has(e.type) && e.value && e.getAttribute("aria-expanded") !== "true" && e.select();
}
function yt(e, t) {
	for (let n of e) {
		let e = n();
		if (e && t(e)) return e;
	}
}
function bt(e, t, n) {
	o(e, t, (e, t) => "open" in e && e.open !== t.open ? n(!!e.open, t) : void 0);
}
function xt(e, t, n, r = "") {
	let i = e.trigger == null || e.trigger === r, a = e.open && i;
	return {
		id: i ? `${t}-trigger` : void 0,
		"aria-haspopup": n,
		"aria-expanded": String(a),
		"aria-controls": i && e.mounted ? `${t}-content` : void 0,
		...E(a)
	};
}
function St(e) {
	let t = e.disabled && e.focusableWhenDisabled;
	return {
		disabled: e.disabled && !t ? "" : void 0,
		"aria-disabled": t ? "true" : void 0,
		"data-disabled": e.disabled ? "" : void 0
	};
}
function Ct(e, t) {
	return {
		id: `${t}-content`,
		tabindex: "-1",
		hidden: e.mounted ? void 0 : "",
		...E(e.open)
	};
}
var wt = "a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";
function Tt(e, t) {
	return typeof e == "function" ? e() ?? void 0 : typeof e == "string" ? t.querySelector(e) ?? void 0 : e;
}
function Et(e) {
	return e.isConnected && !e.closest("[inert]");
}
function Dt(e) {
	let t = e.getRangeAt(0).cloneRange();
	return {
		range: t,
		backward: !t.collapsed && e.anchorNode === t.endContainer && e.anchorOffset === t.endOffset
	};
}
function Ot() {
	let e = L();
	return !e || e === e.ownerDocument.body || !Et(e) || e.checkVisibility?.() === !1;
}
function kt(e, t) {
	return e.x < t.left || e.x > t.right || e.y < t.top || e.y > t.bottom;
}
function At(e) {
	return e.getRootNode().activeElement;
}
var jt = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popover-reset@2")] ??= /* @__PURE__ */ new WeakMap();
function Mt(e, t) {
	let n = jt().get(e);
	n || jt().set(e, n = {
		selectors: /* @__PURE__ */ new Set(),
		css: ""
	});
	let r = n.selectors;
	t.every((e) => r.has(e)) || (t.forEach((e) => r.add(e)), n.css = `@layer ui-sdk { :where(${[...r].map((e) => `${e}[popover]`).join(", ")}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none } }`), n.css && _(e, "ui-sdk-popover-reset", n.css);
}
var Nt = /* @__PURE__ */ new WeakSet();
function Pt(e) {
	T && !Nt.has(e) && (Nt.add(e), m(() => {
		Mt(document, e), y(document);
	}));
}
function Ft(e) {
	let t = globalThis.CloseWatcher;
	if (!t || !/Android/.test(navigator.userAgent)) return;
	let n;
	try {
		n = new t();
	} catch {
		return;
	}
	return n.addEventListener("close", (t) => {
		performance.now() - Ce() < 100 || e(t);
	}), () => n?.destroy();
}
var It = /* @__PURE__ */ new WeakMap(), Lt = /* @__PURE__ */ new WeakSet(), Rt = /* @__PURE__ */ new WeakMap();
function zt(e, t) {
	for (let n = e; n; n = n.parent) if (n === t || Lt.has(n) && (n.order ?? 0) > (t.order ?? 0)) return !0;
	return !1;
}
function Bt(e) {
	let t = $e(e.preset, e), n = () => typeof t.tab == "function" ? t.tab(e.modal()) : t.tab, { store: r } = e, i, a, o, s, c, u, d = r.get().open ? "initial" : "imperative", f = t.focusOnMount && r.get().open, p = !1, m = !1, h = !1, _ = !0, y, b, ee = r.get().open, w = () => void 0, E = [], O = e.returnTrigger ?? e.trigger, k, A, j, M, N = (t, n) => e.onOpenChangeComplete?.(t, n), P = (e) => e || !!a?.el && T;
	bt({ store: r }, ["mounted"], (e) => P(e) === e ? { mounted: e } : void 0);
	function re(e) {
		y = e;
		let t = e?.isContentEditable ? e.ownerDocument.getSelection() : null;
		b = t?.rangeCount && e.contains(t.anchorNode) ? Dt(t) : void 0;
		let n = y && J(y), r = n ? void 0 : ke();
		w = n?.returnTarget ?? (() => r);
	}
	let I = r.get().open;
	r.subscribe(() => {
		let { open: n } = r.get();
		if (n === I) return;
		if (I = n, n) {
			if (M?.(!0), e.onOpenChange?.(!0), s?.(), s = void 0, a) for (let e of [a.el, a.backdrop]) e && D(e, !0);
			f = !0, p = !0, _ = !0;
			let t = T ? L() : null;
			re(t && t !== t.ownerDocument.body ? t : void 0);
			let n = O();
			ee = d === "imperative" || h && !!y && !J(y) && !ke() && !(n && z(n, y));
			let o = !!a;
			r.set({ mounted: !0 }), i ? (o && G(), ae()) : T || (p = !1, N(!0));
			return;
		}
		let l = t.movesFocus && _;
		_ = !0, f = !1, p = !1, d = "imperative", h = !1;
		let m = M?.(!1), g = a?.el;
		o && Oe(ie());
		let x = w, S = b;
		if (b = void 0, !g || !T) {
			e.onOpenChange?.(!1, m), r.set({ mounted: !1 }), N(!1, m);
			return;
		}
		let C = L(), E = e.trigger(), ne = !C || C === g.ownerDocument.body || z(g, C) || !!o && De(o, C) && !(E && z(E, C));
		e.onOpenChange?.(!1, m), i?.config.onClose?.();
		let k = be(), A = [g, ...a?.backdrop ? [a.backdrop] : []], j = A.length, P = A.map((e) => (D(e, !1), te(e, () => {
			--j > 0 || (s = void 0, r.set({ mounted: !1 }), G(), N(!1, m));
		})));
		if (j > 0 && (s = () => P.forEach((e) => e())), c?.(), c = void 0, u?.(), u = void 0, !l || !ne) return;
		if (l === !0) {
			H(g, x, !1, S);
			let e = L();
			setTimeout(() => {
				e && !e.isConnected && Ot() && !xe(k) && H(g, x);
			});
			return;
		}
		if (l === "unless-moved") {
			queueMicrotask(() => {
				let e = L();
				e && e !== g.ownerDocument.body && !z(g, e) || xe(k) || H(g, x, !1, S);
			});
			return;
		}
		let F = () => {
			R(), clearTimeout(B), setTimeout(() => {
				let e = L();
				e && e !== g.ownerDocument.body || H(g, x, !1, S);
			});
		}, R = v(window, "pointerup", F, { capture: !0 }), B = setTimeout(F, 1e3);
	});
	function R(t, n, r = w, i = !1) {
		let a = () => r(n, i), o = () => V(t, i);
		return ee ? [
			() => y,
			a,
			O,
			o,
			e.trigger
		] : [
			O,
			() => y,
			a,
			o,
			e.trigger
		];
	}
	let B = !1;
	function ie(e = Et, t = !1) {
		if (!B) {
			B = !0;
			try {
				return yt(R(a?.el, e, w, t), e);
			} finally {
				B = !1;
			}
		}
	}
	function V(e, t = !1) {
		let n = E[0]?.node;
		if (n?.isConnected && !e?.contains(n)) {
			for (let t of [...E.slice(1).map((e) => e.node), n.ownerDocument.body]) {
				let r = Z(t).filter((t) => !e?.contains(t)), i = r.find((e) => l(n, e) && !n.contains(e)) ?? r.filter((e) => l(e, n)).pop();
				if (i) return i;
			}
			return;
		}
		let r = E.findIndex((e, t) => !e.node.isConnected && E[t + 1]?.node.isConnected);
		if (r === -1) return;
		let { next: i, previous: a } = E[r], o = E[r + 1].node, s = (e) => !!e?.isConnected && e.parentNode === o, c = s(i) ? i.previousElementSibling === a : !i && (a ? s(a) && !a.nextElementSibling : !o.firstElementChild);
		if (t && !c) return;
		let u = (e, t) => e.contains(t) || l(e, t), d = s(i) ? (e) => u(i, e) : s(a) ? (e) => l(a, e) && !a.contains(e) : (e) => u(o, e);
		for (let { node: t } of E.slice(r + 1)) {
			let n = Z(t).filter((t) => !e?.contains(t)), r = s(a) ? n.filter((e) => !u(a, e) || a.contains(e)).pop() : void 0, i = n.find(d) ?? r ?? n[0];
			if (i) return i;
		}
	}
	function H(t, n, r = !1, i, a = e.finalFocus?.() ?? "trigger") {
		if (a === "none") return;
		let o = (e) => {
			if (!Et(e) || t.contains(e)) return !1;
			let n = e.ownerDocument.getSelection(), r = i && e === y ? n?.rangeCount && e.contains(n.anchorNode) ? Dt(n) : i : void 0;
			if (C(e), L() !== e) return !1;
			if (r && e.contains(r.range.startContainer)) {
				let { startContainer: e, startOffset: t, endContainer: i, endOffset: a } = r.range;
				r.backward ? n?.setBaseAndExtent(i, a, e, t) : n?.setBaseAndExtent(e, t, i, a);
			}
			return !0;
		}, s = R(t, o, n, r);
		a !== "trigger" && s.unshift(() => Tt(a, t.ownerDocument)), yt(s, o);
	}
	function U(e) {
		if (!f || !a || !r.get().open || !t.movesFocus) return;
		f = !1;
		let n = d === "initial" && t.focusOnMount ? "auto" : ht(d);
		if (n === "none") return;
		let i = () => {
			if (!a || !r.get().open) return;
			let t = n === "popup" ? a.el : e?.();
			t && (x(t), vt(t));
		};
		m ? requestAnimationFrame(() => {
			let e = L();
			a && e && z(a.el, e) || i();
		}) : i();
	}
	function W(i, s) {
		let l = [], m = e.trigger(), h = s.host?.() ?? i;
		if (d === "initial" && !y) {
			let e = L();
			re(e && e !== e.ownerDocument.body && !z(i, e) ? e : void 0);
		}
		i.removeAttribute("hidden"), h.removeAttribute("hidden");
		let _ = a?.backdrop;
		if (_) {
			let e = oe(_, s.inline);
			l.push(() => {
				e(), se(_);
			});
		}
		if (!s.inline) {
			h.setAttribute("popover", "manual");
			try {
				h.showPopover();
			} catch {}
		}
		if (s.position && e.position) {
			let t = e.position(() => s.anchor?.() ?? e.trigger(), i, s.position);
			k = t.place, A = t.follow, l.push(t, () => k = A = void 0), s.rendered && l.push(s.rendered(t.follow));
		}
		s.inline || F() || h.style.zIndex || (h.style.zIndex = "2147483000"), l.push(ne(i, p ? () => {
			p = !1, N(!0);
		} : void 0)), S();
		let b = e.modal(), x = t.blur, C = e.persistent?.() ?? [], ee = (e, t) => e === i && !!t && "clientX" in t && kt({
			x: t.clientX,
			y: t.clientY
		}, i.getBoundingClientRect()), w = O() ?? (!m && y?.isConnected ? y : void 0);
		(w || !m) && (E = []);
		for (let e = w ?? null; e && e !== i.ownerDocument.body; e = e.parentElement) E.push({
			node: e,
			next: e.nextElementSibling,
			previous: e.previousElementSibling
		});
		let T = {
			parent: e.parent?.() ?? (m && J(m)),
			active: () => r.get().open,
			exiting: () => !r.get().open && r.get().mounted,
			modal: b.consumeOutsidePress,
			blocking: typeof t.blocking == "function" ? t.blocking(b) : t.blocking,
			outsidePress: t.outsidePress,
			shield: t.shield,
			component: e.owner?.component,
			id: e.owner?.id,
			el: i,
			contains: (t, n) => i.contains(t) && !ee(t, n) || C.some((e) => e.contains(t)) || (e.contains ? e.contains(t, n) : !!e.trigger()?.contains(t)),
			overBackdrop: (e, t) => !!a?.backdrop && !kt({
				x: e,
				y: t
			}, a.backdrop.getBoundingClientRect()) && kt({
				x: e,
				y: t
			}, i.getBoundingClientRect()),
			returnTarget: ie,
			onOutsidePress: (t) => {
				let n = t.composedPath()[0];
				e.close("outside-press", {
					event: t,
					focus: gt({
						type: t.type,
						focusable: !!n?.closest?.(wt),
						consumed: b.consumeOutsidePress
					})
				});
			},
			onEscape: (t) => {
				t.preventDefault(), e.onEscape ? e.onEscape(t) : e.close("escape-key", {
					event: t,
					focus: !0
				});
			},
			onBlur: x === "never" ? void 0 : x === "always" ? (t) => e.close("window-blur", {
				event: t,
				focus: !1
			}) : ((t) => setTimeout(() => {
				let n = At(i) ?? i.ownerDocument.activeElement;
				n?.tagName === "IFRAME" && !i.contains(n) && e.close("focus-out", {
					event: t,
					focus: !1
				});
			}))
		};
		o = T, It.set(T, [i, ..._ ? [_] : []]), l.push(Pe(T)), Rt.set(T, {
			inside: (e) => e.contains(i) || !!m && e.contains(m),
			again: () => {
				let e = L();
				G();
				for (let e of [h, _]) try {
					e?.hidePopover();
				} catch {}
				ae(), e && e !== L() && e.focus({ preventScroll: !0 });
			}
		}), b.inertAndLock && Lt.add(T);
		for (let t of [e.onShow, s.onShow]) {
			let e = t?.(T);
			e && l.push(e);
		}
		let te, D, M, P = () => {
			let e = [
				i,
				...a?.backdrop ? [a.backdrop] : [],
				...C
			];
			m && t.keepTrigger && e.push(m);
			for (let t of Se()) t !== T && zt(t, T) && e.push(...It.get(t) ?? []);
			te = Fe(i.ownerDocument, i);
			let n = Xe(e);
			T.keep = n.keep, c = D = n;
		}, I = () => {
			M?.(), D?.(), te?.(), c === D && (c = void 0), D = te = T.keep = void 0;
		};
		b.inertAndLock && (M = g(() => {
			if (M = void 0, !r.get().open) return;
			let e = L();
			P(), n() === "trap" && e && !Et(e) && (f = !0, U(s.initialFocus));
		})), j = () => {
			let n = e.modal();
			T.modal = n.consumeOutsidePress, T.blocking = typeof t.blocking == "function" ? t.blocking(n) : t.blocking, n.inertAndLock ? Lt.add(T) : Lt.delete(T), n.inertAndLock && !b.inertAndLock && r.get().open ? P() : !n.inertAndLock && b.inertAndLock && I(), b = n;
		}, l.push(I, () => j = void 0);
		let R = new Set(Se());
		for (let e = T.parent; e; e = e.parent) R.add(e);
		R.delete(T);
		for (let e of R) if (e.keep && zt(T, e)) for (let t of [i, ..._ ? [_] : []]) l.push(e.keep(t));
		if (n() === "flow" && t.dismissOnFocusLoss) {
			let t;
			l.push(v(i.ownerDocument, "mousedown", (e) => {
				t = e, setTimeout(() => {
					t === e && (t = void 0);
				});
			}, { capture: !0 }), v(i.ownerDocument, "focusin", (n) => {
				let a = At(i) ?? n.target;
				r.get().open && !De(T, a) && (t && T.contains(a, t) || e.close("focus-out", {
					event: n,
					focus: !1
				}));
			}));
		}
		if (l.push(dt(i, () => n() === "trap")), t.closeWatcher) {
			let t = Ft((t) => e.close("back", {
				event: t,
				focus: !0
			}));
			t && (u = t, l.push(() => {
				t(), u === t && (u = void 0);
			}));
		}
		let B = (t) => {
			let n = t.target, r = t.submitter;
			(r?.getAttribute("formmethod") ?? n.getAttribute("method"))?.toLowerCase() === "dialog" && J(n) === T && (t.preventDefault(), e.close("close-press", {
				event: t,
				focus: !0,
				returnValue: r?.value || void 0
			}));
		};
		i.addEventListener("submit", B), l.push(() => i.removeEventListener("submit", B)), r.get().open && !f && n() === "trap" && Ot() && (f = !0);
		for (let e of Se()) {
			let t = Rt.get(e);
			e !== T && t?.inside(i) && t.again();
		}
		return queueMicrotask(() => U(s.initialFocus)), () => {
			if (l.forEach((e) => e()), o === T && (o = void 0), !r.get().mounted && !s.inline) try {
				h.hidePopover();
			} catch {}
		};
	}
	function ae() {
		if (!i || a) return;
		let { el: e, config: t } = i;
		a = {
			el: e,
			cleanup: () => {},
			backdrop: t.backdrop?.()
		}, a.cleanup = W(e, t);
	}
	function oe(e, t = !1) {
		if (e.removeAttribute("hidden"), t) return ne(e);
		e.setAttribute("popover", "manual");
		try {
			e.showPopover();
		} catch {}
		return !F() && !e.style.zIndex && (e.style.zIndex = "2147483000"), ne(e);
	}
	function se(e) {
		if (!r.get().mounted) try {
			e.hidePopover();
		} catch {}
	}
	function G() {
		if (!a) return;
		let { cleanup: e } = a;
		a = void 0, e();
	}
	function ce(t) {
		if (t.key === "Escape" && o) return Ne(o, t);
		let r = a?.el;
		if (t.key !== "Tab" || !r) return;
		let i = n();
		if (i === "native") return;
		if (i === "close") return e.close("focus-out", {
			event: t,
			focus: !1
		});
		let s = Z(r), c = st(r), l = c[0], u = c.at(-1), d = L(), f = !l || d === l || d === r, p = !u || d === u, m = i === "trap" ? ct(s, r) : [];
		if (m.length) {
			let e = [...m, ...s.filter((e) => !m.includes(e))], n = e.indexOf(d), i = d === r ? e.at(t.shiftKey ? -1 : 0) : e.at((n + (t.shiftKey ? -1 : 1)) % e.length), a = m.includes(d) || !!i && m.includes(i), o = d?.shadowRoot, c = !t.shiftKey && !!o && Z(o).length > 0;
			if (d !== r && (n < 0 || !a || c)) return;
			t.preventDefault(), i?.focus({ preventScroll: !0 });
			return;
		}
		if (i === "trap") {
			if (t.shiftKey ? f : p) {
				t.preventDefault(), ((t.shiftKey ? u : l) ?? r).focus({ preventScroll: !0 });
				return;
			}
			let e = s.indexOf(d), n = e < 0 ? void 0 : s[e + (t.shiftKey ? -1 : 1)], i = n && !n.checked ? ot(n) : [];
			i.some((e) => e.checked) && !i.includes(d) && (t.preventDefault(), n?.focus({ preventScroll: !0 }));
			return;
		}
		let h = e.trigger();
		if (h) {
			if (t.shiftKey && f) t.preventDefault(), h.focus({ preventScroll: !0 });
			else if (!t.shiftKey && p) {
				let e = lt(h, r);
				if (!e) return;
				t.preventDefault(), e.focus();
			}
		}
	}
	return {
		bind(n, o = {}) {
			let s = !1, c = tt(n), l = () => {
				i = {
					el: n,
					config: o
				}, r.get().mounted && (a && a.el !== n && G(), ae());
			};
			return n.isConnected ? l() : queueMicrotask(() => {
				!s && n.isConnected && l();
			}), () => {
				s = !0;
				let o = e.finalFocus?.() ?? "trigger";
				if (c(), i?.el === n && (i = void 0, a?.el === n)) {
					let e = L(), a = r.get().open && t.movesFocus && (!e || e === n.ownerDocument.body || z(n, e)), s = w;
					if (G(), a) {
						let e = b;
						b = void 0, queueMicrotask(() => {
							!i && !n.isConnected && Ot() && H(n, s, !0, e, o);
						});
					}
				}
			};
		},
		keydown: ce,
		triggerKeydown(e) {
			let t = a?.el;
			e.key === "Tab" && !e.shiftKey && t && r.get().open && n() === "flow" && (e.preventDefault(), (st(t)[0] ?? t).focus({ preventScroll: !0 }));
		},
		opening(e, t) {
			d = e, m = t?.type === "pointerdown", h = t?.type === "keydown";
		},
		opener: () => d,
		observe(e) {
			M = e;
		},
		requestClose: (t, n) => e.close(t, {
			event: n,
			focus: !0
		}),
		returnFocus(e) {
			_ = e;
		},
		initialFocus: U,
		place: () => k?.(),
		checkPlacement: () => A?.(),
		updateModal: () => j?.(),
		layer: () => o,
		element: () => a?.el,
		mountedAs: P,
		backdrop(e) {
			if (!a || a.backdrop === e) return () => {};
			let { el: t } = a, n = i?.config.host?.() ?? t, r = !!i?.config.inline;
			a.backdrop = e;
			let s = oe(e, r), c = L();
			if (!r) try {
				n.hidePopover(), n.showPopover();
			} catch {}
			c && c !== L() && c.focus({ preventScroll: !0 });
			let l = o?.keep?.(e);
			return () => {
				l?.(), s(), a?.backdrop === e && (a.backdrop = void 0), se(e);
			};
		}
	};
}
// node_modules/@ui-sdk/react/dist/controller-target.js
var Vt = r(), Q = /* @__PURE__ */ e(t(), 1), Ht = /* @__PURE__ */ new WeakMap();
function Ut(e) {
	let t = Ht.get(e);
	return t || Ht.set(e, t = {
		value: void 0,
		listeners: /* @__PURE__ */ new Set()
	}), t;
}
var Wt = () => () => {};
function Gt(e, t) {
	let n = Q.useCallback((t) => {
		if (!e) return () => {};
		let { listeners: n } = Ut(e);
		return n.add(t), () => {
			n.delete(t);
		};
	}, [e]);
	return Q.useSyncExternalStore(e ? n : Wt, () => e ? Ht.get(e)?.value : void 0, () => void 0) ?? t;
}
function Kt(e, t) {
	Q.useLayoutEffect(() => {
		if (!e) return;
		let n = Ut(e);
		return n.value = t, n.listeners.forEach((e) => e()), () => {
			n.value === t && (n.value = void 0, n.listeners.forEach((e) => e()));
		};
	}, [e, t]);
}
// node_modules/@ui-sdk/react/dist/popup.js
var $ = n(), qt = Q.createContext(void 0);
function Jt(e) {
	let t = Q.useContext(qt);
	return e ?? t;
}
function Yt(e, t) {
	let n = Q.useContext(t);
	return e ?? n;
}
function Xt(e, t) {
	return /* @__PURE__ */ (0, $.jsx)(Zt, {
		element: e,
		container: t
	});
}
function Zt({ element: e, container: t }) {
	let n = I(t), [r] = Q.useState(Qt);
	Q.useInsertionEffect(() => {
		n && r.placed(n);
	}, [r, n]);
	let i = e, a = Q.cloneElement(i, { ref: c(i.props.ref ?? null, r.track) }), o = t ? /* @__PURE__ */ (0, $.jsx)(qt.Provider, {
		value: t,
		children: a
	}) : a;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)($t, {
		tree: r,
		target: n
	}), n ? (0, Vt.createPortal)(o, n) : o] });
}
function Qt() {
	let e = [], t = !1, n, r = null, i = () => queueMicrotask(() => {
		if (e = e.filter((e) => e.isConnected), t || n) return;
		let r = e.map(en);
		r.length && (n = () => r.forEach((e) => e()));
	}), a = (t) => {
		t instanceof HTMLElement && !e.includes(t) && (e = [...e.filter((e) => e.isConnected), t]);
	};
	return {
		track: a,
		placing(e) {
			r = e.lastChild;
		},
		placed(e) {
			if (e.lastChild === r) return;
			let n = r ? r.parentNode === e ? r.nextSibling : e.lastChild : e.firstChild;
			for (let e = n; e; e = e.nextSibling) a(e);
			t || i();
		},
		shown() {
			t = !0, n?.(), n = void 0;
		},
		hidden() {
			t = !1, i();
		}
	};
}
function $t({ tree: e, target: t }) {
	return Q.useInsertionEffect(() => {
		t && e.placing(t);
	}, [e, t]), Q.useLayoutEffect(() => (e.shown(), e.hidden), [e]), null;
}
function en(e) {
	let t = e.ownerDocument;
	e.contains(t.activeElement) && t.activeElement.blur();
	for (let t of [e, ...e.querySelectorAll("[popover]")]) try {
		t.hidePopover();
	} catch {}
	let { style: n } = e;
	if (n.display === "none") return () => {};
	let r = n.getPropertyValue("display"), i = n.getPropertyPriority("display");
	return n.setProperty("display", "none", "important"), () => n.setProperty("display", r, i);
}
function tn(e, t) {
	return (n, r) => {
		let i = s("div", n, t, r);
		return u(e, "viewport") ? /* @__PURE__ */ (0, $.jsx)("div", {
			...d(e, "viewport", {}),
			children: i
		}) : i;
	};
}
function nn({ primitive: e, controller: t, fallback: n, children: r }) {
	let i = Gt(t, p(e));
	return i ? t ? /* @__PURE__ */ (0, $.jsx)(f, {
		handle: i,
		children: r
	}) : r : n();
}
export { ue as A, J as C, B as D, W as E, re as F, M as I, j as L, V as M, le as N, z as O, F as P, P as R, me as S, L as T, Z as _, Jt as a, tt as b, bt as c, mt as d, Ct as f, st as g, Mt as h, Yt as i, H as j, se as k, St as l, Pt as m, Xt as n, Kt as o, xt as p, tn as r, Bt as s, nn as t, ft as u, nt as v, he as w, Se as x, rt as y };
