import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { t as r } from "./react-dom-DiS7T4DR.js";
import { B as i, G as a, K as o, L as s, j as c, m as l, p as u, r as d, s as f, t as p, u as m } from "./use-primitive-pI7agA-m.js";
import { a as h, c as g, i as _, l as v, n as y, o as b, t as x } from "./events-BMltcvYJ.js";
import { d as S, f as C, m as w, n as ee, o as T, p as E, r as D, t as te } from "./presence-j-JhlKVp.js";
import { n as O, t as k } from "./env-DFdBg4kd.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/action.js
var A = "Loading", j = 1e3, M = /* @__PURE__ */ new WeakSet(), N = (e) => (M.add(e), e), P = (e) => !!e && typeof e.then == "function" && !M.has(e), F = /* @__PURE__ */ Symbol("canceled action");
function ne(e, t, n) {
	let r = (e) => {
		i("an action failed. The error is in its part's `error` state.", void 0, e), n.failed(e);
	}, a = () => s(t, n.done), o;
	try {
		o = e({ source: t });
	} catch (e) {
		return r(e);
	}
	if (o !== F) {
		if (!P(o)) return a();
		n.pending(!0), o.then(() => {
			n.pending(!1), a();
		}, (e) => {
			n.pending(!1), r(e);
		});
	}
}
function I(e, t) {
	let n = () => {
		let t = e.options().pendingAnnouncement ?? A;
		import("./announce-Zqa_XIYq.js").then((e) => e.n).then(({ announce: e }) => i && e(t), () => {});
	}, r, i = !1, a = e.store.subscribe(() => {
		let e = t();
		e !== i && (i = e, clearTimeout(r), e && (r = setTimeout(n, j)));
	});
	e.onDestroy(() => {
		i = !1, clearTimeout(r), a();
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/platform.js
function L() {
	return k && typeof HTMLElement.prototype.showPopover == "function";
}
function R(e) {
	return e || (k && !L() ? document.body : null);
}
function z(e = document) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
}
function B(e) {
	let t = [e], n = e;
	for (; n;) {
		let e = n.assignedSlot ?? n.parentNode ?? n.host;
		e && e !== n.parentNode && t.push(e), n = e;
	}
	return t;
}
function V(e, t) {
	return B(t).some((t) => e.contains(t));
}
function re(e, t) {
	for (let n of B(e)) {
		let e = n.closest?.(t);
		if (e) return e;
	}
	return null;
}
var ie;
function H() {
	return ie ??= k && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
}
function ae() {
	return !1;
}
var oe = {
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
function U(e, t = H()) {
	return e.split("+").map((e) => {
		let n = e.toLowerCase();
		return n === "mod" ? t ? "Meta" : "Control" : oe[n] ? oe[n] : e.length === 1 ? e.toUpperCase() : e[0].toUpperCase() + e.slice(1);
	}).join("+");
}
var se = {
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
}, ce = {
	Control: "Ctrl",
	Delete: "Del",
	Escape: "Esc",
	ArrowUp: "Up",
	ArrowDown: "Down",
	ArrowLeft: "Left",
	ArrowRight: "Right"
};
function W(e, t = H()) {
	let n = U(e, t).split("+");
	return `\u2066${t ? n.map((e) => se[e] ?? e).join("") : n.map((e) => ce[e] ?? e).join("+")}\u2069`;
}
function le(e, t) {
	let n = e.key.length === 1 ? e.key.toLowerCase() : e.key;
	return t === "Space" ? n === " " : /^[A-Z0-9]$/.test(t) ? n === t.toLowerCase() || !/^[a-z0-9]$/.test(n) && e.code === (/\d/.test(t) ? `Digit${t}` : `Key${t}`) : n.toLowerCase() === t.toLowerCase();
}
var ue = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
function de(e, t, n = H()) {
	let r = ue[+n], i = r.get(t);
	return i || r.set(t, i = U(t, n).split("+")), le(e, i.at(-1)) && e.metaKey === i.includes("Meta") && e.ctrlKey === i.includes("Control") && e.altKey === i.includes("Alt") && e.shiftKey === i.includes("Shift");
}
function fe(e) {
	return /(^|\+)(Meta|Control|Alt)(\+|$)/.test(U(e, !0));
}
// node_modules/@ui-sdk/core/dist/foundation/platform/scrollbar.js
function pe(e, t) {
	let { x: n, y: r } = e, { borders: i } = t, a = n >= i.left && n < t.width - i.right && r >= i.top && r < t.height - i.bottom, o = n >= t.clientLeft && n < t.clientLeft + t.clientWidth && r >= t.clientTop && r < t.clientTop + t.clientHeight;
	return a && !o;
}
function me(e, t) {
	if (!(t instanceof Element)) return !1;
	if (t === t.ownerDocument.documentElement) return e.clientX >= t.clientWidth || e.clientY >= t.clientHeight;
	if (t.clientWidth === 0 && t.clientHeight === 0) return !1;
	let n = t.getBoundingClientRect(), r = getComputedStyle(t);
	return pe({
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
var G = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.layers@2")] ??= {
	stack: [],
	listening: /* @__PURE__ */ new Map()
};
function K() {
	return G.persistent ??= /* @__PURE__ */ new Set();
}
function he(e) {
	K().add(e);
	let t = q().flatMap((t) => t.keep && e instanceof HTMLElement ? [t.keep(e)] : []), n = ve(e.ownerDocument);
	return () => {
		K().delete(e), t.forEach((e) => e()), n();
	};
}
function ge(e) {
	for (let t of K()) if (V(t, e)) return !0;
	return !1;
}
var _e = /* @__PURE__ */ new WeakMap();
function ve(e) {
	let t = _e.get(e);
	if (!t) {
		let n = (e) => {
			let t = e.target;
			if (e.newState === "open" && t instanceof Element && !ge(t)) for (let e of be()) e instanceof HTMLElement && ye(e);
		};
		e.addEventListener("toggle", n, !0), t = {
			count: 0,
			off: () => e.removeEventListener("toggle", n, !0)
		}, _e.set(e, t);
	}
	let n = t;
	n.count++;
	let r = !1;
	return () => {
		r || (r = !0, --n.count > 0 || (n.off(), _e.delete(e)));
	};
}
function ye(e) {
	if (!e.isConnected || !e.matches(":popover-open")) return;
	let t = e.ownerDocument.activeElement;
	try {
		e.hidePopover(), e.showPopover();
	} catch {}
	t && t !== e.ownerDocument.activeElement && t.focus({ preventScroll: !0 });
}
function be() {
	return [...K()].filter((e) => e.isConnected);
}
function xe() {
	return G.pushed ?? 0;
}
function Se(e) {
	return q().some((t) => (t.order ?? 0) > e);
}
function q() {
	return G.stack.filter((e) => e.active());
}
function Ce() {
	return q();
}
function we() {
	return G.escapeAt ?? -1e400;
}
function Te(e, t, n) {
	return Ee(e, B(t), n);
}
function Ee(e, t, n) {
	return t.some((t) => e.contains(t, n)) ? !0 : q().some((r) => r.parent === e && Ee(r, t, n));
}
function De(e, t) {
	let n = !1, r, i;
	function a(e, t, n) {
		let r = [], i = !1;
		if (ge(t)) return {
			dismissed: r,
			consume: i
		};
		for (let a of [...G.stack].reverse()) if (a.active()) {
			if (Te(a, t, e) || (a.modal !== !1 && (i = !0), r.push(a), a.shield)) break;
		} else if (a.exiting?.()) {
			if (Te(a, t, e)) break;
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
	let s = y(t, "pointerdown", (e) => {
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
		if (r = void 0, i = void 0, me(e, t)) return;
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
	}, { capture: !0 }), c = y(t, "pointerup", (e) => {
		let t = i;
		i = void 0, t && t.layer.active() && (Te(t.layer, e.composedPath()[0], e) || o(e, t.target, t.point));
	}, { capture: !0 }), l = y(t, "click", (e) => {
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
	}, { capture: !0 }), u = y(e, "keydown", (t) => Ne(e, t)), d = y(t, "blur", (e) => {
		for (let t of q().reverse()) t.onBlur?.(e);
	});
	return () => {
		if (s(), c(), u(), d(), !n) return l();
		let e = () => (l(), r(), i()), r = y(t, "pointerdown", e, { capture: !0 }), i = y(t, "click", e, { capture: !0 });
	};
}
function Oe(e, t) {
	return Te(e, t);
}
function J(e) {
	let t = B(e);
	return q().reverse().find((e) => t.some((t) => e.contains(t)));
}
function ke(e) {
	G.closed = e, setTimeout(() => {
		G.closed === e && (G.closed = void 0);
	});
}
function Ae() {
	return G.closed;
}
function je(e) {
	let t = e.defaultView;
	if (!t) return () => {};
	let n = G.listening.get(e);
	n || G.listening.set(e, n = {
		layers: 0,
		stop: De(e, t)
	});
	let r = n;
	return r.layers++, () => {
		--r.layers > 0 || (G.listening.delete(e), r.stop());
	};
}
function Me(e) {
	return e.el?.ownerDocument ?? document;
}
function Ne(e, t, n) {
	if (t.key !== "Escape" || t.defaultPrevented || x(t)) return;
	let r = q().filter((t) => Me(t) === e).at(-1);
	!r?.onEscape || n && r !== n || (G.escapeAt = performance.now(), r.onEscape(t));
}
function Pe(e, t) {
	Ne(Me(e), t, e);
}
function Fe(e) {
	G.pushed = (G.pushed ?? 0) + 1, e.order = G.pushed, G.stack.push(e);
	let t = je(Me(e)), n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = G.stack.indexOf(e);
		r !== -1 && G.stack.splice(r, 1), t();
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/modal.js
var Y = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.modal@2")] ??= {
	holders: /* @__PURE__ */ new WeakMap(),
	thaw: /* @__PURE__ */ new WeakMap(),
	inert: /* @__PURE__ */ new WeakMap()
};
function Ie(e = document, t) {
	let n = {}, r = Y.holders.get(e);
	r || Y.holders.set(e, r = /* @__PURE__ */ new Set()), r.size || Y.thaw.set(e, Re(e)), r.add(n);
	let i = t && O() ? qe(t) : void 0;
	return () => {
		r.delete(n) && (i?.(), r.size || (Y.thaw.get(e)?.(), Y.thaw.delete(e)));
	};
}
function Le({ scrollbar: e, gutter: t, padding: n }) {
	let r = {
		overflow: "hidden",
		"scroll-behavior": "auto"
	};
	return e > 0 && (t ? r["scrollbar-gutter"] = "stable" : r["padding-right"] = `${n + e}px`), r;
}
function Re(e) {
	let { scroller: t, gutter: n, padding: r } = ze.get(e) ?? Be(e), i = Le({
		scrollbar: n,
		gutter: typeof CSS < "u" && CSS.supports("scrollbar-gutter", "stable"),
		padding: r
	}), a = Object.entries(i).map(([e, n]) => g(t, e, n));
	return n > 0 && a.push(g(e.documentElement, "--scrollbar-width", `${n}px`)), () => a.forEach((e) => e());
}
var ze = /* @__PURE__ */ new WeakMap();
function Be(e) {
	let t = e.defaultView ?? window, n = Ve(e, t), r = t.getComputedStyle(n);
	return {
		scroller: n,
		gutter: He(n, e, t, r),
		padding: parseFloat(r.paddingRight) || 0
	};
}
function Ve(e, t) {
	let { body: n, documentElement: r } = e;
	return !n || t.getComputedStyle(r).overflowY === "visible" ? r : /auto|scroll/.test(t.getComputedStyle(n).overflowY) ? n : r;
}
function He(e, t, n, r) {
	if (e === t.documentElement) return n.innerWidth - e.clientWidth;
	let i = (parseFloat(r.borderLeftWidth) || 0) + (parseFloat(r.borderRightWidth) || 0);
	return e.offsetWidth - e.clientWidth - i;
}
function Ue(e, t) {
	let n = t.getComputedStyle(e), r = /auto|scroll/.test(n.overflowY) && e.scrollHeight > e.clientHeight, i = /auto|scroll/.test(n.overflowX) && e.scrollWidth > e.clientWidth;
	return r || i;
}
function We(e, t) {
	let { body: n, documentElement: r } = e.ownerDocument;
	for (let i = e; i && i !== n && i !== r; i = i.parentElement) if (Ue(i, t)) return !0;
	return !1;
}
function Ge(e) {
	return e.fingers > 1 || e.zoomed ? "browser" : e.scroller || e.slider || e.selecting ? "element" : "page";
}
var Ke = "@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }";
function qe(e) {
	let t = e.ownerDocument, n = t.defaultView ?? window;
	v(t, "ui-sdk-scroll-guard", Ke);
	let r = !e.hasAttribute("data-scroll-guard");
	r && e.setAttribute("data-scroll-guard", "");
	let i = "browser", a = y(t, "touchstart", (e) => {
		let r = e.target instanceof Element ? e.target : null;
		i = Ge({
			fingers: e.touches.length,
			zoomed: (n.visualViewport?.scale ?? 1) !== 1,
			scroller: !!r && We(r, n),
			slider: !!r?.closest("input[type=\"range\"]"),
			selecting: t.getSelection()?.type === "Range"
		});
	}, {
		capture: !0,
		passive: !0
	}), o = y(t, "touchmove", (e) => {
		i === "page" && e.cancelable && e.preventDefault();
	}, { passive: !1 });
	return () => {
		a(), o(), r && e.removeAttribute("data-scroll-guard");
	};
}
var Je = "[aria-live]:not([aria-live=\"off\"]):not([data-slot=\"carousel-content\"]),[role=\"status\"],[role=\"alert\"],[role=\"log\"],output";
function Ye(e) {
	let t = e.parentNode;
	return t instanceof ShadowRoot ? t.host : t;
}
function Xe(e) {
	let t = e[0]?.ownerDocument ?? document, n = [
		...e,
		...Array.from(t.querySelectorAll(Je)),
		...be()
	], r = n.filter((e) => !n.some((t) => t !== e && t.contains(e))), i = /* @__PURE__ */ new Set();
	for (let e of r) for (let t = e; t; t = Ye(t)) i.add(t);
	let a = [];
	for (let e of r) for (let n = e; n && n !== t.body; n = Ye(n)) for (let e of Array.from(n.parentNode?.children ?? [])) {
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
function Ze(e) {
	let t = e, n = Xe(t), r = !1, i = (e) => {
		let r = n;
		t = e, n = Xe(e), r();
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
}, Qe = (e) => e.trapFocus ? "trap" : "flow", $e = {
	menu: X,
	select: X,
	combobox: {
		...X,
		tab: "native"
	},
	popover: {
		...X,
		tab: Qe,
		blur: "iframe"
	},
	dialog: {
		...X,
		tab: Qe,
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
function et(e, t) {
	let n = { ...$e[e] };
	for (let e of Object.keys(X)) {
		let r = t[e];
		r !== void 0 && Object.assign(n, { [e]: r });
	}
	return n;
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-elements.js
var tt = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popup-elements@1")] ??= /* @__PURE__ */ new WeakMap();
function nt(e) {
	let t = tt();
	t.set(e, (t.get(e) ?? 0) + 1);
	let n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = (t.get(e) ?? 1) - 1;
		r > 0 ? t.set(e, r) : t.delete(e);
	};
}
function rt(e) {
	let t = tt();
	for (let n = e; n; n = n.parentNode ?? n.host ?? null) if (t.has(n)) return !0;
	return !1;
}
function it(e, t, n = `[data-slot="${e.getAttribute("data-slot")}"]`) {
	return t.target.closest(n) === e;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/tabbable.js
var at = "a[href],area[href],button,input:not([type='hidden']),select,textarea,iframe,summary,audio[controls],video[controls],[contenteditable]:not([contenteditable='false']),[tabindex]";
function ot(e) {
	return !(e instanceof HTMLElement) || e.tabIndex < 0 || e.matches(":disabled") || e.closest("[inert]") || (e.checked ? [] : st(e)).some((e) => e.checked && ot(e)) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility({ visibilityProperty: !0 }) : e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
}
function st(e) {
	return !(e instanceof HTMLInputElement) || e.type !== "radio" || !e.name ? [] : (e.form ? Array.from(e.form.elements) : Array.from(e.getRootNode().querySelectorAll(`input[name="${CSS.escape(e.name)}"]`))).filter((t) => t instanceof HTMLInputElement && t.type === "radio" && t.name === e.name && t.form === e.form);
}
function Z(e) {
	return Array.from(e.querySelectorAll(at)).filter(ot);
}
function ct(e) {
	let t = (e) => [...e.filter((e) => e.index > 0).sort((e, t) => e.index - t.index), ...e.filter((e) => e.index <= 0)].flatMap((e) => e.stops), n = (e, r) => {
		for (let i of e) {
			let e = i.hasAttribute("tabindex") ? i.tabIndex : 0;
			if (i.hasAttribute("inert") || i.shadowRoot && e < 0) continue;
			let a = i.matches(at) && !i.shadowRoot?.delegatesFocus && ot(i) ? [i] : [], o = i instanceof HTMLSlotElement ? i.assignedElements() : [];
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
function lt(e, t) {
	let n = (e) => {
		for (let n = e; n && n !== t; n = n.parentElement) if (n.assignedSlot) return !0;
		return !1;
	};
	return e.filter((e) => e.tabIndex > 0 && !n(e)).sort((e, t) => e.tabIndex - t.tabIndex);
}
function ut(e, t) {
	return Z((e.ownerDocument ?? document).body).find((n) => !n.contains(e) && !t?.contains(n) && o(e, n));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/frame-guards.js
var dt = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";
function ft(e, t) {
	let n = e.ownerDocument, r, i = [], a = () => {
		i.forEach((e) => e.remove()), i = [], r = void 0;
	}, o = () => {
		let e = n.createElement("span");
		return e.tabIndex = 0, e.setAttribute("aria-hidden", "true"), e.style.cssText = dt, e;
	}, s = () => {
		let a = n.activeElement;
		!i.length && t() && a instanceof HTMLIFrameElement && e.contains(a) && (r = a, i = [o(), o()], a.before(i[0]), a.after(i[1]));
	}, c = () => {
		s(), setTimeout(s);
	}, l = y(n.defaultView ?? window, "blur", c), u = y(n, "focusout", c), d = y(n, "focusin", (t) => {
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
function pt(e) {
	return {
		consumeOutsidePress: e === !0 || e === "pointer",
		trapFocus: e === !0 || e === "trap-focus",
		inertAndLock: e === !0
	};
}
var mt = {
	mouse: "pointer",
	pen: "pointer",
	touch: "touch",
	keyboard: "keyboard",
	virtual: "keyboard",
	programmatic: "imperative",
	agent: "imperative"
}, ht = (e) => e ? mt[E(e)] : "imperative";
function gt(e) {
	return e === "initial" || e === "hover" ? "none" : e === "touch" ? "popup" : "auto";
}
function _t(e) {
	return e.focusable && !e.consumed ? !1 : e.type !== "pointerdown" || "later";
}
var vt = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password"
]);
function yt(e) {
	e.localName === "input" && vt.has(e.type) && e.value && e.getAttribute("aria-expanded") !== "true" && e.select();
}
function bt(e, t) {
	for (let n of e) {
		let e = n();
		if (e && t(e)) return e;
	}
}
function xt(e, t, n) {
	c(e, t, (e, t) => "open" in e && e.open !== t.open ? n(!!e.open, t) : void 0);
}
function St(e, t, n, r = "") {
	let i = e.trigger == null || e.trigger === r, a = e.open && i;
	return {
		id: i ? `${t}-trigger` : void 0,
		"aria-haspopup": n,
		"aria-expanded": String(a),
		"aria-controls": i && e.mounted ? `${t}-content` : void 0,
		...T(a)
	};
}
function Ct(e) {
	let t = e.disabled && e.focusableWhenDisabled;
	return {
		disabled: e.disabled && !t ? "" : void 0,
		"aria-disabled": t ? "true" : void 0,
		"data-disabled": e.disabled ? "" : void 0
	};
}
function wt(e, t) {
	return {
		id: `${t}-content`,
		tabindex: "-1",
		hidden: e.mounted ? void 0 : "",
		...T(e.open)
	};
}
var Tt = "a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";
function Et(e, t) {
	return typeof e == "function" ? e() ?? void 0 : typeof e == "string" ? t.querySelector(e) ?? void 0 : e;
}
function Dt(e) {
	return e.isConnected && !e.closest("[inert]");
}
function Ot(e) {
	let t = e.getRangeAt(0).cloneRange();
	return {
		range: t,
		backward: !t.collapsed && e.anchorNode === t.endContainer && e.anchorOffset === t.endOffset
	};
}
function kt() {
	let e = z();
	return !e || e === e.ownerDocument.body || !Dt(e) || e.checkVisibility?.() === !1;
}
function At(e, t) {
	return e.x < t.left || e.x > t.right || e.y < t.top || e.y > t.bottom;
}
function jt(e) {
	return e.getRootNode().activeElement;
}
var Mt = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popover-reset@2")] ??= /* @__PURE__ */ new WeakMap();
function Nt(e, t) {
	let n = Mt().get(e);
	n || Mt().set(e, n = {
		selectors: /* @__PURE__ */ new Set(),
		css: ""
	});
	let r = n.selectors;
	t.every((e) => r.has(e)) || (t.forEach((e) => r.add(e)), n.css = `@layer ui-sdk { :where(${[...r].map((e) => `${e}[popover]`).join(", ")}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none } }`), n.css && v(e, "ui-sdk-popover-reset", n.css);
}
var Pt = /* @__PURE__ */ new WeakSet();
function Ft(e) {
	k && !Pt.has(e) && (Pt.add(e), h(() => {
		Nt(document, e), b(document);
	}));
}
function It(e) {
	let t = globalThis.CloseWatcher;
	if (!t || !/Android/.test(navigator.userAgent)) return;
	let n;
	try {
		n = new t();
	} catch {
		return;
	}
	return n.addEventListener("close", (t) => {
		performance.now() - we() < 100 || e(t);
	}), () => n?.destroy();
}
var Lt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakSet(), zt = /* @__PURE__ */ new WeakMap();
function Bt(e, t) {
	for (let n = e; n; n = n.parent) if (n === t || Rt.has(n) && (n.order ?? 0) > (t.order ?? 0)) return !0;
	return !1;
}
function Vt(e) {
	let t = et(e.preset, e), n = () => typeof t.tab == "function" ? t.tab(e.modal()) : t.tab, { store: r } = e, i, a, s, c, l, u, d = r.get().open ? "initial" : "imperative", f = t.focusOnMount && r.get().open, p = !1, m = !1, h = !1, g = !0, v, b, x = r.get().open, T = () => void 0, E = [], O = e.returnTrigger ?? e.trigger, A, j, M, N, P = (t, n) => e.onOpenChangeComplete?.(t, n), F = (e) => e || !!a?.el && k;
	xt({ store: r }, ["mounted"], (e) => F(e) === e ? { mounted: e } : void 0);
	function ne(e) {
		v = e;
		let t = e?.isContentEditable ? e.ownerDocument.getSelection() : null;
		b = t?.rangeCount && e.contains(t.anchorNode) ? Ot(t) : void 0;
		let n = v && J(v), r = n ? void 0 : Ae();
		T = n?.returnTarget ?? (() => r);
	}
	let I = r.get().open;
	r.subscribe(() => {
		let { open: n } = r.get();
		if (n === I) return;
		if (I = n, n) {
			if (N?.(!0), e.onOpenChange?.(!0), c?.(), c = void 0, a) for (let e of [a.el, a.backdrop]) e && D(e, !0);
			f = !0, p = !0, g = !0;
			let t = k ? z() : null;
			ne(t && t !== t.ownerDocument.body ? t : void 0);
			let n = O();
			x = d === "imperative" || h && !!v && !J(v) && !Ae() && !(n && V(n, v));
			let o = !!a;
			r.set({ mounted: !0 }), i ? (o && W(), U()) : k || (p = !1, P(!0));
			return;
		}
		let o = t.movesFocus && g;
		g = !0, f = !1, p = !1, d = "imperative", h = !1;
		let m = N?.(!1), _ = a?.el;
		s && ke(re());
		let S = T, C = b;
		if (b = void 0, !_ || !k) {
			e.onOpenChange?.(!1, m), r.set({ mounted: !1 }), P(!1, m);
			return;
		}
		let w = z(), E = e.trigger(), te = !w || w === _.ownerDocument.body || V(_, w) || !!s && Oe(s, w) && !(E && V(E, w));
		e.onOpenChange?.(!1, m), i?.config.onClose?.();
		let A = xe(), j = [_, ...a?.backdrop ? [a.backdrop] : []], M = j.length, F = j.map((e) => (D(e, !1), ee(e, () => {
			--M > 0 || (c = void 0, r.set({ mounted: !1 }), W(), P(!1, m));
		})));
		if (M > 0 && (c = () => F.forEach((e) => e())), l?.(), l = void 0, u?.(), u = void 0, !o || !te) return;
		if (o === !0) {
			H(_, S, !1, C);
			let e = z();
			setTimeout(() => {
				e && !e.isConnected && kt() && !Se(A) && H(_, S);
			});
			return;
		}
		if (o === "unless-moved") {
			queueMicrotask(() => {
				let e = z();
				e && e !== _.ownerDocument.body && !V(_, e) || Se(A) || H(_, S, !1, C);
			});
			return;
		}
		let L = () => {
			R(), clearTimeout(B), setTimeout(() => {
				let e = z();
				e && e !== _.ownerDocument.body || H(_, S, !1, C);
			});
		}, R = y(window, "pointerup", L, { capture: !0 }), B = setTimeout(L, 1e3);
	});
	function R(t, n, r = T, i = !1) {
		let a = () => r(n, i), o = () => ie(t, i);
		return x ? [
			() => v,
			a,
			O,
			o,
			e.trigger
		] : [
			O,
			() => v,
			a,
			o,
			e.trigger
		];
	}
	let B = !1;
	function re(e = Dt, t = !1) {
		if (!B) {
			B = !0;
			try {
				return bt(R(a?.el, e, T, t), e);
			} finally {
				B = !1;
			}
		}
	}
	function ie(e, t = !1) {
		let n = E[0]?.node;
		if (n?.isConnected && !e?.contains(n)) {
			for (let t of [...E.slice(1).map((e) => e.node), n.ownerDocument.body]) {
				let r = Z(t).filter((t) => !e?.contains(t)), i = r.find((e) => o(n, e) && !n.contains(e)) ?? r.filter((e) => o(e, n)).pop();
				if (i) return i;
			}
			return;
		}
		let r = E.findIndex((e, t) => !e.node.isConnected && E[t + 1]?.node.isConnected);
		if (r === -1) return;
		let { next: i, previous: a } = E[r], s = E[r + 1].node, c = (e) => !!e?.isConnected && e.parentNode === s, l = c(i) ? i.previousElementSibling === a : !i && (a ? c(a) && !a.nextElementSibling : !s.firstElementChild);
		if (t && !l) return;
		let u = (e, t) => e.contains(t) || o(e, t), d = c(i) ? (e) => u(i, e) : c(a) ? (e) => o(a, e) && !a.contains(e) : (e) => u(s, e);
		for (let { node: t } of E.slice(r + 1)) {
			let n = Z(t).filter((t) => !e?.contains(t)), r = c(a) ? n.filter((e) => !u(a, e) || a.contains(e)).pop() : void 0, i = n.find(d) ?? r ?? n[0];
			if (i) return i;
		}
	}
	function H(t, n, r = !1, i, a = e.finalFocus?.() ?? "trigger") {
		if (a === "none") return;
		let o = (e) => {
			if (!Dt(e) || t.contains(e)) return !1;
			let n = e.ownerDocument.getSelection(), r = i && e === v ? n?.rangeCount && e.contains(n.anchorNode) ? Ot(n) : i : void 0;
			if (C(e), z() !== e) return !1;
			if (r && e.contains(r.range.startContainer)) {
				let { startContainer: e, startOffset: t, endContainer: i, endOffset: a } = r.range;
				r.backward ? n?.setBaseAndExtent(i, a, e, t) : n?.setBaseAndExtent(e, t, i, a);
			}
			return !0;
		}, s = R(t, o, n, r);
		a !== "trigger" && s.unshift(() => Et(a, t.ownerDocument)), bt(s, o);
	}
	function ae(e) {
		if (!f || !a || !r.get().open || !t.movesFocus) return;
		f = !1;
		let n = d === "initial" && t.focusOnMount ? "auto" : gt(d);
		if (n === "none") return;
		let i = () => {
			if (!a || !r.get().open) return;
			let t = n === "popup" ? a.el : e?.();
			t && (S(t), yt(t));
		};
		m ? requestAnimationFrame(() => {
			let e = z();
			a && e && V(a.el, e) || i();
		}) : i();
	}
	function oe(i, o) {
		let c = [], m = e.trigger(), h = o.host?.() ?? i;
		if (d === "initial" && !v) {
			let e = z();
			ne(e && e !== e.ownerDocument.body && !V(i, e) ? e : void 0);
		}
		i.removeAttribute("hidden"), h.removeAttribute("hidden");
		let g = a?.backdrop;
		if (g) {
			let e = se(g, o.inline);
			c.push(() => {
				e(), ce(g);
			});
		}
		if (!o.inline) {
			h.setAttribute("popover", "manual");
			try {
				h.showPopover();
			} catch {}
		}
		if (o.position && e.position) {
			let t = e.position(() => o.anchor?.() ?? e.trigger(), i, o.position);
			A = t.place, j = t.follow, c.push(t, () => A = j = void 0), o.rendered && c.push(o.rendered(t.follow));
		}
		o.inline || L() || h.style.zIndex || (h.style.zIndex = "2147483000"), c.push(te(i, p ? () => {
			p = !1, P(!0);
		} : void 0)), w();
		let b = e.modal(), x = t.blur, S = e.persistent?.() ?? [], C = (e, t) => e === i && !!t && "clientX" in t && At({
			x: t.clientX,
			y: t.clientY
		}, i.getBoundingClientRect()), ee = O() ?? (!m && v?.isConnected ? v : void 0);
		(ee || !m) && (E = []);
		for (let e = ee ?? null; e && e !== i.ownerDocument.body; e = e.parentElement) E.push({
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
			contains: (t, n) => i.contains(t) && !C(t, n) || S.some((e) => e.contains(t)) || (e.contains ? e.contains(t, n) : !!e.trigger()?.contains(t)),
			overBackdrop: (e, t) => !!a?.backdrop && !At({
				x: e,
				y: t
			}, a.backdrop.getBoundingClientRect()) && At({
				x: e,
				y: t
			}, i.getBoundingClientRect()),
			returnTarget: re,
			onOutsidePress: (t) => {
				let n = t.composedPath()[0];
				e.close("outside-press", {
					event: t,
					focus: _t({
						type: t.type,
						focusable: !!n?.closest?.(Tt),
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
				let n = jt(i) ?? i.ownerDocument.activeElement;
				n?.tagName === "IFRAME" && !i.contains(n) && e.close("focus-out", {
					event: t,
					focus: !1
				});
			}))
		};
		s = T, Lt.set(T, [i, ...g ? [g] : []]), c.push(Fe(T)), zt.set(T, {
			inside: (e) => e.contains(i) || !!m && e.contains(m),
			again: () => {
				let e = z();
				W();
				for (let e of [h, g]) try {
					e?.hidePopover();
				} catch {}
				U(), e && e !== z() && e.focus({ preventScroll: !0 });
			}
		}), b.inertAndLock && Rt.add(T);
		for (let t of [e.onShow, o.onShow]) {
			let e = t?.(T);
			e && c.push(e);
		}
		let D, k, N, F = () => {
			let e = [
				i,
				...a?.backdrop ? [a.backdrop] : [],
				...S
			];
			m && t.keepTrigger && e.push(m);
			for (let t of Ce()) t !== T && Bt(t, T) && e.push(...Lt.get(t) ?? []);
			D = Ie(i.ownerDocument, i);
			let n = Ze(e);
			T.keep = n.keep, l = k = n;
		}, I = () => {
			N?.(), k?.(), D?.(), l === k && (l = void 0), k = D = T.keep = void 0;
		};
		b.inertAndLock && (N = _(() => {
			if (N = void 0, !r.get().open) return;
			let e = z();
			F(), n() === "trap" && e && !Dt(e) && (f = !0, ae(o.initialFocus));
		})), M = () => {
			let n = e.modal();
			T.modal = n.consumeOutsidePress, T.blocking = typeof t.blocking == "function" ? t.blocking(n) : t.blocking, n.inertAndLock ? Rt.add(T) : Rt.delete(T), n.inertAndLock && !b.inertAndLock && r.get().open ? F() : !n.inertAndLock && b.inertAndLock && I(), b = n;
		}, c.push(I, () => M = void 0);
		let R = new Set(Ce());
		for (let e = T.parent; e; e = e.parent) R.add(e);
		R.delete(T);
		for (let e of R) if (e.keep && Bt(T, e)) for (let t of [i, ...g ? [g] : []]) c.push(e.keep(t));
		if (n() === "flow" && t.dismissOnFocusLoss) {
			let t;
			c.push(y(i.ownerDocument, "mousedown", (e) => {
				t = e, setTimeout(() => {
					t === e && (t = void 0);
				});
			}, { capture: !0 }), y(i.ownerDocument, "focusin", (n) => {
				let a = jt(i) ?? n.target;
				r.get().open && !Oe(T, a) && (t && T.contains(a, t) || e.close("focus-out", {
					event: n,
					focus: !1
				}));
			}));
		}
		if (c.push(ft(i, () => n() === "trap")), t.closeWatcher) {
			let t = It((t) => e.close("back", {
				event: t,
				focus: !0
			}));
			t && (u = t, c.push(() => {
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
		i.addEventListener("submit", B), c.push(() => i.removeEventListener("submit", B)), r.get().open && !f && n() === "trap" && kt() && (f = !0);
		for (let e of Ce()) {
			let t = zt.get(e);
			e !== T && t?.inside(i) && t.again();
		}
		return queueMicrotask(() => ae(o.initialFocus)), () => {
			if (c.forEach((e) => e()), s === T && (s = void 0), !r.get().mounted && !o.inline) try {
				h.hidePopover();
			} catch {}
		};
	}
	function U() {
		if (!i || a) return;
		let { el: e, config: t } = i;
		a = {
			el: e,
			cleanup: () => {},
			backdrop: t.backdrop?.()
		}, a.cleanup = oe(e, t);
	}
	function se(e, t = !1) {
		if (e.removeAttribute("hidden"), t) return te(e);
		e.setAttribute("popover", "manual");
		try {
			e.showPopover();
		} catch {}
		return !L() && !e.style.zIndex && (e.style.zIndex = "2147483000"), te(e);
	}
	function ce(e) {
		if (!r.get().mounted) try {
			e.hidePopover();
		} catch {}
	}
	function W() {
		if (!a) return;
		let { cleanup: e } = a;
		a = void 0, e();
	}
	function le(t) {
		if (t.key === "Escape" && s) return Pe(s, t);
		let r = a?.el;
		if (t.key !== "Tab" || !r) return;
		let i = n();
		if (i === "native") return;
		if (i === "close") return e.close("focus-out", {
			event: t,
			focus: !1
		});
		let o = Z(r), c = ct(r), l = c[0], u = c.at(-1), d = z(), f = !l || d === l || d === r, p = !u || d === u, m = i === "trap" ? lt(o, r) : [];
		if (m.length) {
			let e = [...m, ...o.filter((e) => !m.includes(e))], n = e.indexOf(d), i = d === r ? e.at(t.shiftKey ? -1 : 0) : e.at((n + (t.shiftKey ? -1 : 1)) % e.length), a = m.includes(d) || !!i && m.includes(i), s = d?.shadowRoot, c = !t.shiftKey && !!s && Z(s).length > 0;
			if (d !== r && (n < 0 || !a || c)) return;
			t.preventDefault(), i?.focus({ preventScroll: !0 });
			return;
		}
		if (i === "trap") {
			if (t.shiftKey ? f : p) {
				t.preventDefault(), ((t.shiftKey ? u : l) ?? r).focus({ preventScroll: !0 });
				return;
			}
			let e = o.indexOf(d), n = e < 0 ? void 0 : o[e + (t.shiftKey ? -1 : 1)], i = n && !n.checked ? st(n) : [];
			i.some((e) => e.checked) && !i.includes(d) && (t.preventDefault(), n?.focus({ preventScroll: !0 }));
			return;
		}
		let h = e.trigger();
		if (h) {
			if (t.shiftKey && f) t.preventDefault(), h.focus({ preventScroll: !0 });
			else if (!t.shiftKey && p) {
				let e = ut(h, r);
				if (!e) return;
				t.preventDefault(), e.focus();
			}
		}
	}
	return {
		bind(n, o = {}) {
			let s = !1, c = nt(n), l = () => {
				i = {
					el: n,
					config: o
				}, r.get().mounted && (a && a.el !== n && W(), U());
			};
			return n.isConnected ? l() : queueMicrotask(() => {
				!s && n.isConnected && l();
			}), () => {
				s = !0;
				let o = e.finalFocus?.() ?? "trigger";
				if (c(), i?.el === n && (i = void 0, a?.el === n)) {
					let e = z(), a = r.get().open && t.movesFocus && (!e || e === n.ownerDocument.body || V(n, e)), s = T;
					if (W(), a) {
						let e = b;
						b = void 0, queueMicrotask(() => {
							!i && !n.isConnected && kt() && H(n, s, !0, e, o);
						});
					}
				}
			};
		},
		keydown: le,
		triggerKeydown(e) {
			let t = a?.el;
			e.key === "Tab" && !e.shiftKey && t && r.get().open && n() === "flow" && (e.preventDefault(), (ct(t)[0] ?? t).focus({ preventScroll: !0 }));
		},
		opening(e, t) {
			d = e, m = t?.type === "pointerdown", h = t?.type === "keydown";
		},
		opener: () => d,
		observe(e) {
			N = e;
		},
		requestClose: (t, n) => e.close(t, {
			event: n,
			focus: !0
		}),
		returnFocus(e) {
			g = e;
		},
		initialFocus: ae,
		place: () => A?.(),
		checkPlacement: () => j?.(),
		updateModal: () => M?.(),
		layer: () => s,
		element: () => a?.el,
		mountedAs: F,
		backdrop(e) {
			if (!a || a.backdrop === e) return () => {};
			let { el: t } = a, n = i?.config.host?.() ?? t, r = !!i?.config.inline;
			a.backdrop = e;
			let o = se(e, r), c = z();
			if (!r) try {
				n.hidePopover(), n.showPopover();
			} catch {}
			c && c !== z() && c.focus({ preventScroll: !0 });
			let l = s?.keep?.(e);
			return () => {
				l?.(), o(), a?.backdrop === e && (a.backdrop = void 0), ce(e);
			};
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/elements.js
function Ht(e, t) {
	let n = [...e.parts()].filter((e) => e.slot === t && !!e.el?.isConnected);
	return a(n).map(({ el: e, key: t, props: n }) => ({
		el: e,
		key: t,
		props: n
	}));
}
// node_modules/@ui-sdk/react/dist/controller-target.js
var Ut = r(), Q = /* @__PURE__ */ e(t(), 1), Wt = /* @__PURE__ */ new WeakMap();
function Gt(e) {
	let t = Wt.get(e);
	return t || Wt.set(e, t = {
		value: void 0,
		listeners: /* @__PURE__ */ new Set()
	}), t;
}
var Kt = () => () => {};
function qt(e, t) {
	let n = Q.useCallback((t) => {
		if (!e) return () => {};
		let { listeners: n } = Gt(e);
		return n.add(t), () => {
			n.delete(t);
		};
	}, [e]);
	return Q.useSyncExternalStore(e ? n : Kt, () => e ? Wt.get(e)?.value : void 0, () => void 0) ?? t;
}
function Jt(e, t) {
	Q.useLayoutEffect(() => {
		if (!e) return;
		let n = Gt(e);
		return n.value = t, n.listeners.forEach((e) => e()), () => {
			n.value === t && (n.value = void 0, n.listeners.forEach((e) => e()));
		};
	}, [e, t]);
}
// node_modules/@ui-sdk/react/dist/popup.js
var $ = n(), Yt = Q.createContext(void 0);
function Xt(e) {
	let t = Q.useContext(Yt);
	return e ?? t;
}
function Zt(e, t) {
	let n = Q.useContext(t);
	return e ?? n;
}
function Qt(e, t) {
	return /* @__PURE__ */ (0, $.jsx)($t, {
		element: e,
		container: t
	});
}
function $t({ element: e, container: t }) {
	let n = R(t), [r] = Q.useState(en);
	Q.useInsertionEffect(() => {
		n && r.placed(n);
	}, [r, n]);
	let i = e, a = Q.cloneElement(i, { ref: u(i.props.ref ?? null, r.track) }), o = t ? /* @__PURE__ */ (0, $.jsx)(Yt.Provider, {
		value: t,
		children: a
	}) : a;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(tn, {
		tree: r,
		target: n
	}), n ? (0, Ut.createPortal)(o, n) : o] });
}
function en() {
	let e = [], t = !1, n, r = null, i = () => queueMicrotask(() => {
		if (e = e.filter((e) => e.isConnected), t || n) return;
		let r = e.map(nn);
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
function tn({ tree: e, target: t }) {
	return Q.useInsertionEffect(() => {
		t && e.placing(t);
	}, [e, t]), Q.useLayoutEffect(() => (e.shown(), e.hidden), [e]), null;
}
function nn(e) {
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
function rn(e, t) {
	return (n, r) => {
		let i = l("div", n, t, r);
		return d(e, "viewport") ? /* @__PURE__ */ (0, $.jsx)("div", {
			...f(e, "viewport", {}),
			children: i
		}) : i;
	};
}
function an({ primitive: e, controller: t, fallback: n, children: r }) {
	let i = qt(t, m(e));
	return i ? t ? /* @__PURE__ */ (0, $.jsx)(p, {
		handle: i,
		children: r
	}) : r : n();
}
export { W as A, he as C, U as D, z as E, L as F, I, P as L, ae as M, H as N, re as O, de as P, N as R, Ce as S, ge as T, ct as _, Xt as a, it as b, Vt as c, pt as d, ht as f, Nt as g, Ft as h, Zt as i, fe as j, V as k, xt as l, St as m, Qt as n, Jt as o, wt as p, rn as r, Ht as s, an as t, Ct as u, Z as v, J as w, nt as x, rt as y, ne as z };
