import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { s as r } from "./glass-layer-Cm8-kkmL.js";
import { A as i, C as a, J as o, K as s, O as c, V as l, a as u, b as d, c as f, dt as p, j as m, k as h, m as g, p as _, r as v, u as y, ut as b, v as x, y as ee } from "./field-context-BV7r7itN.js";
import { c as S, n as C, r as te, s as w, t as T } from "./events-BW74lAXq.js";
import { n as E, t as D } from "./env-DFdBg4kd.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/action.js
var O = "Loading", k = 1e3, A = /* @__PURE__ */ new WeakSet(), j = (e) => (A.add(e), e), M = (e) => !!e && typeof e.then == "function" && !A.has(e), N = /* @__PURE__ */ Symbol("canceled action");
function P(e, t, n) {
	let r = (e) => {
		o("an action failed. The error is in its part's `error` state.", void 0, e), n.failed(e);
	}, i = () => s(t, n.done), a;
	try {
		a = e({ source: t });
	} catch (e) {
		return r(e);
	}
	if (a !== N) {
		if (!M(a)) return i();
		n.pending(!0), a.then(() => {
			n.pending(!1), i();
		}, (e) => {
			n.pending(!1), r(e);
		});
	}
}
function F(e, t) {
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
function I() {
	return D && typeof HTMLElement.prototype.showPopover == "function";
}
function ne(e) {
	return e || (D && !I() ? document.body : null);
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
var V;
function H() {
	return V ??= D && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
}
var re = {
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
		return n === "mod" ? t ? "Meta" : "Control" : re[n] ? re[n] : e.length === 1 ? e.toUpperCase() : e[0].toUpperCase() + e.slice(1);
	}).join("+");
}
var W = {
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
}, ie = {
	Control: "Ctrl",
	Delete: "Del",
	Escape: "Esc",
	ArrowUp: "Up",
	ArrowDown: "Down",
	ArrowLeft: "Left",
	ArrowRight: "Right"
};
function ae(e, t = H()) {
	let n = U(e, t).split("+");
	return `\u2066${t ? n.map((e) => W[e] ?? e).join("") : n.map((e) => ie[e] ?? e).join("+")}\u2069`;
}
function oe(e, t) {
	let n = e.key.length === 1 ? e.key.toLowerCase() : e.key;
	return t === "Space" ? n === " " : /^[A-Z0-9]$/.test(t) ? n === t.toLowerCase() || !/^[a-z0-9]$/.test(n) && e.code === (/\d/.test(t) ? `Digit${t}` : `Key${t}`) : n.toLowerCase() === t.toLowerCase();
}
var se = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
function G(e, t, n = H()) {
	let r = se[+n], i = r.get(t);
	return i || r.set(t, i = U(t, n).split("+")), oe(e, i.at(-1)) && e.metaKey === i.includes("Meta") && e.ctrlKey === i.includes("Control") && e.altKey === i.includes("Alt") && e.shiftKey === i.includes("Shift");
}
function ce(e) {
	return /(^|\+)(Meta|Control|Alt)(\+|$)/.test(U(e, !0));
}
// node_modules/@ui-sdk/core/dist/foundation/text/locale.js
function le(e) {
	try {
		return Intl.getCanonicalLocales(e ? e.split(/[.@]/)[0].replaceAll("_", "-") : [])[0];
	} catch {}
}
function ue() {
	if (typeof navigator < "u") return le(navigator.languages?.[0] ?? navigator.language);
}
function de(e) {
	if (typeof document < "u") return le((e ?? document.documentElement).closest("[lang]")?.getAttribute("lang")) ?? ue();
}
function fe(e, t) {
	let n = () => t(de(e) ?? null);
	e.isConnected ? n() : queueMicrotask(n);
}
var pe = (e) => e.locale ?? e.pageLocale ?? "en-US", me = "abcdefghijklmnopqrstuvwxyz", he = /\p{Diacritic}/gu, ge = /\p{Script=Latin}/u, _e = /^[\u0000-\u007f]*$/, ve = /^(tr|az|lt)\b/i;
function ye(e) {
	let t = new Intl.Collator(e, {
		sensitivity: "base",
		usage: "search"
	}), n = ve.test(e ?? "") ? (t) => t.toLocaleLowerCase(e) : (e) => e.toLowerCase(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	function a(e) {
		let i = r.get(e);
		if (i !== void 0) return i;
		let a = n(e);
		if (e < "") return r.set(e, a), a;
		let o = n(e.normalize("NFD").replace(he, ""));
		return o.length === e.length && o !== a && t.compare(e, o) === 0 ? i = o : ge.test(e) && (i = [...me].find((n) => t.compare(e, n) === 0)), i ??= a.length === e.length ? a : e, r.set(e, i), i;
	}
	function o(e) {
		let t = i.get(e);
		if (t !== void 0) return t;
		if (_e.test(e)) t = n(e);
		else {
			t = "";
			for (let n of e) t += a(n);
		}
		return i.size > 5e4 && i.clear(), i.set(e, t), t;
	}
	return {
		locale: e,
		fold: o
	};
}
var be, xe = !1;
function Se() {
	return be ||= (!xe && typeof window < "u" && (xe = !0, window.addEventListener("languagechange", () => be = void 0)), ye(ue()));
}
var Ce = (e) => Se().fold(e);
function we(e) {
	let t = 0;
	for (; t < e.length && e.charCodeAt(t) <= 32;) t++;
	return t;
}
var Te = /* @__PURE__ */ new Set([
	" ",
	"-",
	"_",
	"/",
	".",
	":",
	",",
	"(",
	")",
	"[",
	"]",
	"@",
	"#"
]), Ee = (e, t) => t === 0 || Te.has(e[t - 1]);
function De(e, t, n) {
	let r = Ce(t.trim());
	if (!r) return [];
	let i = Ce(e), a = i.indexOf(r);
	if (n === "startsWith") {
		let e = we(i);
		return i.startsWith(r, e) ? [{
			start: e,
			end: e + r.length
		}] : [];
	}
	if (a !== -1) {
		let e = n === "fuzzy" ? Oe(i, r, a) : a;
		return [{
			start: e,
			end: e + r.length
		}];
	}
	return n === "fuzzy" ? ke(i, r) : [];
}
function Oe(e, t, n) {
	for (let r = n; r !== -1; r = e.indexOf(t, r + 1)) if (Ee(e, r)) return r;
	return n;
}
function ke(e, t) {
	let n = [], r = 0;
	for (let i of t) {
		if (i === " ") continue;
		let t = e.indexOf(i, r);
		if (t === -1) return [];
		let a = n.at(-1);
		a && a.end === t ? a.end = t + 1 : n.push({
			start: t,
			end: t + 1
		}), r = t + 1;
	}
	return n;
}
function Ae(e, t) {
	if (!t.length) return [{
		text: e,
		match: !1
	}];
	let n = [], r = 0;
	for (let { start: i, end: a } of t) i > r && n.push({
		text: e.slice(r, i),
		match: !1
	}), n.push({
		text: e.slice(i, a),
		match: !0
	}), r = a;
	return r < e.length && n.push({
		text: e.slice(r),
		match: !1
	}), n;
}
// node_modules/@ui-sdk/core/dist/foundation/text/typeahead.js
var je = (e) => Ce(e).trim();
function Me(e) {
	return e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
}
function Ne(e) {
	let t = "", n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
	for (; n.nextNode();) {
		let r = n.currentNode, i = r.parentElement?.closest("[aria-hidden=\"true\"], [hidden]");
		(!i || !e.contains(i) || i === e && i.getAttribute("aria-hidden") !== "true") && (t += r.textContent);
	}
	return t;
}
function Pe(e) {
	return Ne(e).replace(/\s+/g, " ").trim() || (e.getAttribute("aria-label") ?? "");
}
function Fe(e, t) {
	return t.length === 1 ? e + 1 : Math.max(e, 0);
}
function Ie(e = 500) {
	let t = "", n = "", r = !1, i;
	function a() {
		t = "", n = "", r = !1, clearTimeout(i);
	}
	function o(e, t, n) {
		let r = e.length;
		for (let i = 0; i < r; i++) {
			let a = ((n + i) % r + r) % r;
			if (je(e[a]).startsWith(t)) return a;
		}
		return -1;
	}
	function s(s, c, l) {
		if (s.length !== 1 || s === " " && !t) return -1;
		clearTimeout(i), i = setTimeout(a, e);
		let u = je(s) || s;
		if (r = u === n && (r || t.length === 1), n = u, t += u, r) {
			let e = o(c, t, Math.max(l, 0));
			return e === -1 ? o(c, u, Fe(l, u)) : e;
		}
		return o(c, t, Fe(l, t));
	}
	return Object.assign(s, {
		reset: a,
		active: () => t.length > 0
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/scrollbar.js
function Le(e, t) {
	let { x: n, y: r } = e, { borders: i } = t, a = n >= i.left && n < t.width - i.right && r >= i.top && r < t.height - i.bottom, o = n >= t.clientLeft && n < t.clientLeft + t.clientWidth && r >= t.clientTop && r < t.clientTop + t.clientHeight;
	return a && !o;
}
function Re(e, t) {
	if (!(t instanceof Element)) return !1;
	if (t === t.ownerDocument.documentElement) return e.clientX >= t.clientWidth || e.clientY >= t.clientHeight;
	if (t.clientWidth === 0 && t.clientHeight === 0) return !1;
	let n = t.getBoundingClientRect(), r = getComputedStyle(t);
	return Le({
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
function ze() {
	return K.persistent ??= /* @__PURE__ */ new Set();
}
function Be(e) {
	ze().add(e);
	let t = q().flatMap((t) => t.keep && e instanceof HTMLElement ? [t.keep(e)] : []), n = Ue(e.ownerDocument);
	return () => {
		ze().delete(e), t.forEach((e) => e()), n();
	};
}
function Ve(e) {
	for (let t of ze()) if (z(t, e)) return !0;
	return !1;
}
var He = /* @__PURE__ */ new WeakMap();
function Ue(e) {
	let t = He.get(e);
	if (!t) {
		let n = (e) => {
			let t = e.target;
			if (e.newState === "open" && t instanceof Element && !Ve(t)) for (let e of Ge()) e instanceof HTMLElement && We(e);
		};
		e.addEventListener("toggle", n, !0), t = {
			count: 0,
			off: () => e.removeEventListener("toggle", n, !0)
		}, He.set(e, t);
	}
	let n = t;
	n.count++;
	let r = !1;
	return () => {
		r || (r = !0, --n.count > 0 || (n.off(), He.delete(e)));
	};
}
function We(e) {
	if (!e.isConnected || !e.matches(":popover-open")) return;
	let t = e.ownerDocument.activeElement;
	try {
		e.hidePopover(), e.showPopover();
	} catch {}
	t && t !== e.ownerDocument.activeElement && t.focus({ preventScroll: !0 });
}
function Ge() {
	return [...ze()].filter((e) => e.isConnected);
}
function Ke() {
	return K.pushed ?? 0;
}
function qe(e) {
	return q().some((t) => (t.order ?? 0) > e);
}
function q() {
	return K.stack.filter((e) => e.active());
}
function Je() {
	return q();
}
function Ye() {
	return K.escapeAt ?? -1e400;
}
function Xe(e, t, n) {
	return Ze(e, R(t), n);
}
function Ze(e, t, n) {
	return t.some((t) => e.contains(t, n)) ? !0 : q().some((r) => r.parent === e && Ze(r, t, n));
}
function Qe(e, t) {
	let n = !1, r, i;
	function a(e, t, n) {
		let r = [], i = !1;
		if (Ve(t)) return {
			dismissed: r,
			consume: i
		};
		for (let a of [...K.stack].reverse()) if (a.active()) {
			if (Xe(a, t, e) || (a.modal !== !1 && (i = !0), r.push(a), a.shield)) break;
		} else if (a.exiting?.()) {
			if (Xe(a, t, e)) break;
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
	let s = C(t, "pointerdown", (e) => {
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
		if (r = void 0, i = void 0, Re(e, t)) return;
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
	}, { capture: !0 }), c = C(t, "pointerup", (e) => {
		let t = i;
		i = void 0, t && t.layer.active() && (Xe(t.layer, e.composedPath()[0], e) || o(e, t.target, t.point));
	}, { capture: !0 }), l = C(t, "click", (e) => {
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
	}, { capture: !0 }), u = C(e, "keydown", (t) => it(e, t)), d = C(t, "blur", (e) => {
		for (let t of q().reverse()) t.onBlur?.(e);
	});
	return () => {
		if (s(), c(), u(), d(), !n) return l();
		let e = () => (l(), r(), i()), r = C(t, "pointerdown", e, { capture: !0 }), i = C(t, "click", e, { capture: !0 });
	};
}
function $e(e, t) {
	return Xe(e, t);
}
function J(e) {
	let t = R(e);
	return q().reverse().find((e) => t.some((t) => e.contains(t)));
}
function et(e) {
	K.closed = e, setTimeout(() => {
		K.closed === e && (K.closed = void 0);
	});
}
function tt() {
	return K.closed;
}
function nt(e) {
	let t = e.defaultView;
	if (!t) return () => {};
	let n = K.listening.get(e);
	n || K.listening.set(e, n = {
		layers: 0,
		stop: Qe(e, t)
	});
	let r = n;
	return r.layers++, () => {
		--r.layers > 0 || (K.listening.delete(e), r.stop());
	};
}
function rt(e) {
	return e.el?.ownerDocument ?? document;
}
function it(e, t, n) {
	if (t.key !== "Escape" || t.defaultPrevented || T(t)) return;
	let r = q().filter((t) => rt(t) === e).at(-1);
	!r?.onEscape || n && r !== n || (K.escapeAt = performance.now(), r.onEscape(t));
}
function at(e, t) {
	it(rt(e), t, e);
}
function ot(e) {
	K.pushed = (K.pushed ?? 0) + 1, e.order = K.pushed, K.stack.push(e);
	let t = nt(rt(e)), n = !1;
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
function st(e = document, t) {
	let n = {}, r = Y.holders.get(e);
	r || Y.holders.set(e, r = /* @__PURE__ */ new Set()), r.size || Y.thaw.set(e, lt(e)), r.add(n);
	let i = t && E() ? vt(t) : void 0;
	return () => {
		r.delete(n) && (i?.(), r.size || (Y.thaw.get(e)?.(), Y.thaw.delete(e)));
	};
}
function ct({ scrollbar: e, gutter: t, padding: n }) {
	let r = {
		overflow: "hidden",
		"scroll-behavior": "auto"
	};
	return e > 0 && (t ? r["scrollbar-gutter"] = "stable" : r["padding-right"] = `${n + e}px`), r;
}
function lt(e) {
	let { scroller: t, gutter: n, padding: r } = ut.get(e) ?? dt(e), i = ct({
		scrollbar: n,
		gutter: typeof CSS < "u" && CSS.supports("scrollbar-gutter", "stable"),
		padding: r
	}), a = Object.entries(i).map(([e, n]) => w(t, e, n));
	return n > 0 && a.push(w(e.documentElement, "--scrollbar-width", `${n}px`)), () => a.forEach((e) => e());
}
var ut = /* @__PURE__ */ new WeakMap();
function dt(e) {
	let t = e.defaultView ?? window, n = ft(e, t), r = t.getComputedStyle(n);
	return {
		scroller: n,
		gutter: pt(n, e, t, r),
		padding: parseFloat(r.paddingRight) || 0
	};
}
function ft(e, t) {
	let { body: n, documentElement: r } = e;
	return !n || t.getComputedStyle(r).overflowY === "visible" ? r : /auto|scroll/.test(t.getComputedStyle(n).overflowY) ? n : r;
}
function pt(e, t, n, r) {
	if (e === t.documentElement) return n.innerWidth - e.clientWidth;
	let i = (parseFloat(r.borderLeftWidth) || 0) + (parseFloat(r.borderRightWidth) || 0);
	return e.offsetWidth - e.clientWidth - i;
}
function mt(e, t) {
	let n = t.getComputedStyle(e), r = /auto|scroll/.test(n.overflowY) && e.scrollHeight > e.clientHeight, i = /auto|scroll/.test(n.overflowX) && e.scrollWidth > e.clientWidth;
	return r || i;
}
function ht(e, t) {
	let { body: n, documentElement: r } = e.ownerDocument;
	for (let i = e; i && i !== n && i !== r; i = i.parentElement) if (mt(i, t)) return !0;
	return !1;
}
function gt(e) {
	return e.fingers > 1 || e.zoomed ? "browser" : e.scroller || e.slider || e.selecting ? "element" : "page";
}
var _t = "@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }";
function vt(e) {
	let t = e.ownerDocument, n = t.defaultView ?? window;
	S(t, "ui-sdk-scroll-guard", _t);
	let r = !e.hasAttribute("data-scroll-guard");
	r && e.setAttribute("data-scroll-guard", "");
	let i = "browser", a = C(t, "touchstart", (e) => {
		let r = e.target instanceof Element ? e.target : null;
		i = gt({
			fingers: e.touches.length,
			zoomed: (n.visualViewport?.scale ?? 1) !== 1,
			scroller: !!r && ht(r, n),
			slider: !!r?.closest("input[type=\"range\"]"),
			selecting: t.getSelection()?.type === "Range"
		});
	}, {
		capture: !0,
		passive: !0
	}), o = C(t, "touchmove", (e) => {
		i === "page" && e.cancelable && e.preventDefault();
	}, { passive: !1 });
	return () => {
		a(), o(), r && e.removeAttribute("data-scroll-guard");
	};
}
var yt = "[aria-live]:not([aria-live=\"off\"]):not([data-slot=\"carousel-content\"]),[role=\"status\"],[role=\"alert\"],[role=\"log\"],output";
function bt(e) {
	let t = e.parentNode;
	return t instanceof ShadowRoot ? t.host : t;
}
function xt(e) {
	let t = e[0]?.ownerDocument ?? document, n = [
		...e,
		...Array.from(t.querySelectorAll(yt)),
		...Ge()
	], r = n.filter((e) => !n.some((t) => t !== e && t.contains(e))), i = /* @__PURE__ */ new Set();
	for (let e of r) for (let t = e; t; t = bt(t)) i.add(t);
	let a = [];
	for (let e of r) for (let n = e; n && n !== t.body; n = bt(n)) for (let e of Array.from(n.parentNode?.children ?? [])) {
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
function St(e) {
	let t = e, n = xt(t), r = !1, i = (e) => {
		let r = n;
		t = e, n = xt(e), r();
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
}, Ct = (e) => e.trapFocus ? "trap" : "flow", wt = {
	menu: X,
	select: X,
	combobox: {
		...X,
		tab: "native"
	},
	popover: {
		...X,
		tab: Ct,
		blur: "iframe"
	},
	dialog: {
		...X,
		tab: Ct,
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
function Tt(e, t) {
	let n = { ...wt[e] };
	for (let e of Object.keys(X)) {
		let r = t[e];
		r !== void 0 && Object.assign(n, { [e]: r });
	}
	return n;
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-elements.js
var Et = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popup-elements@1")] ??= /* @__PURE__ */ new WeakMap();
function Dt(e) {
	let t = Et();
	t.set(e, (t.get(e) ?? 0) + 1);
	let n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = (t.get(e) ?? 1) - 1;
		r > 0 ? t.set(e, r) : t.delete(e);
	};
}
function Ot(e) {
	let t = Et();
	for (let n = e; n; n = n.parentNode ?? n.host ?? null) if (t.has(n)) return !0;
	return !1;
}
function kt(e, t, n = `[data-slot="${e.getAttribute("data-slot")}"]`) {
	return t.target.closest(n) === e;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/tabbable.js
var At = "a[href],area[href],button,input:not([type='hidden']),select,textarea,iframe,summary,audio[controls],video[controls],[contenteditable]:not([contenteditable='false']),[tabindex]";
function jt(e) {
	return !(e instanceof HTMLElement) || e.tabIndex < 0 || e.matches(":disabled") || e.closest("[inert]") || (e.checked ? [] : Mt(e)).some((e) => e.checked && jt(e)) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility({ visibilityProperty: !0 }) : e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
}
function Mt(e) {
	return !(e instanceof HTMLInputElement) || e.type !== "radio" || !e.name ? [] : (e.form ? Array.from(e.form.elements) : Array.from(e.getRootNode().querySelectorAll(`input[name="${CSS.escape(e.name)}"]`))).filter((t) => t instanceof HTMLInputElement && t.type === "radio" && t.name === e.name && t.form === e.form);
}
function Z(e) {
	return Array.from(e.querySelectorAll(At)).filter(jt);
}
function Nt(e) {
	let t = (e) => [...e.filter((e) => e.index > 0).sort((e, t) => e.index - t.index), ...e.filter((e) => e.index <= 0)].flatMap((e) => e.stops), n = (e, r) => {
		for (let i of e) {
			let e = i.hasAttribute("tabindex") ? i.tabIndex : 0;
			if (i.hasAttribute("inert") || i.shadowRoot && e < 0) continue;
			let a = i.matches(At) && !i.shadowRoot?.delegatesFocus && jt(i) ? [i] : [], o = i instanceof HTMLSlotElement ? i.assignedElements() : [];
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
function Pt(e, t) {
	let n = (e) => {
		for (let n = e; n && n !== t; n = n.parentElement) if (n.assignedSlot) return !0;
		return !1;
	};
	return e.filter((e) => e.tabIndex > 0 && !n(e)).sort((e, t) => e.tabIndex - t.tabIndex);
}
function Ft(e, t) {
	return Z((e.ownerDocument ?? document).body).find((n) => !n.contains(e) && !t?.contains(n) && p(e, n));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/frame-guards.js
var It = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";
function Lt(e, t) {
	let n = e.ownerDocument, r, i = [], a = () => {
		i.forEach((e) => e.remove()), i = [], r = void 0;
	}, o = () => {
		let e = n.createElement("span");
		return e.tabIndex = 0, e.setAttribute("aria-hidden", "true"), e.style.cssText = It, e;
	}, s = () => {
		let a = n.activeElement;
		!i.length && t() && a instanceof HTMLIFrameElement && e.contains(a) && (r = a, i = [o(), o()], a.before(i[0]), a.after(i[1]));
	}, c = () => {
		s(), setTimeout(s);
	}, l = C(n.defaultView ?? window, "blur", c), u = C(n, "focusout", c), d = C(n, "focusin", (t) => {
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
function Rt(e) {
	return {
		consumeOutsidePress: e === !0 || e === "pointer",
		trapFocus: e === !0 || e === "trap-focus",
		inertAndLock: e === !0
	};
}
var zt = {
	mouse: "pointer",
	pen: "pointer",
	touch: "touch",
	keyboard: "keyboard",
	virtual: "keyboard",
	programmatic: "imperative",
	agent: "imperative"
}, Bt = (e) => e ? zt[i(e)] : "imperative";
function Vt(e) {
	return e === "initial" || e === "hover" ? "none" : e === "touch" ? "popup" : "auto";
}
function Ht(e) {
	return e.focusable && !e.consumed ? !1 : e.type !== "pointerdown" || "later";
}
var Ut = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password"
]);
function Wt(e) {
	e.localName === "input" && Ut.has(e.type) && e.value && e.getAttribute("aria-expanded") !== "true" && e.select();
}
function Gt(e, t) {
	for (let n of e) {
		let e = n();
		if (e && t(e)) return e;
	}
}
function Kt(e, t, n) {
	l(e, t, (e, t) => "open" in e && e.open !== t.open ? n(!!e.open, t) : void 0);
}
function qt(e, t) {
	return {
		id: `${t}-content`,
		tabindex: "-1",
		hidden: e.mounted ? void 0 : "",
		...a(e.open)
	};
}
var Jt = "a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";
function Yt(e, t) {
	return typeof e == "function" ? e() ?? void 0 : typeof e == "string" ? t.querySelector(e) ?? void 0 : e;
}
function Xt(e) {
	return e.isConnected && !e.closest("[inert]");
}
function Zt(e) {
	let t = e.getRangeAt(0).cloneRange();
	return {
		range: t,
		backward: !t.collapsed && e.anchorNode === t.endContainer && e.anchorOffset === t.endOffset
	};
}
function Qt() {
	let e = L();
	return !e || e === e.ownerDocument.body || !Xt(e) || e.checkVisibility?.() === !1;
}
function $t(e, t) {
	return e.x < t.left || e.x > t.right || e.y < t.top || e.y > t.bottom;
}
function en(e) {
	return e.getRootNode().activeElement;
}
var tn = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popover-reset@2")] ??= /* @__PURE__ */ new WeakMap();
function nn(e, t) {
	let n = tn().get(e);
	n || tn().set(e, n = {
		selectors: /* @__PURE__ */ new Set(),
		css: ""
	});
	let r = n.selectors;
	t.every((e) => r.has(e)) || (t.forEach((e) => r.add(e)), n.css = `@layer ui-sdk { :where(${[...r].map((e) => `${e}[popover]`).join(", ")}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none } }`), n.css && S(e, "ui-sdk-popover-reset", n.css);
}
function rn(e) {
	let t = globalThis.CloseWatcher;
	if (!t || !/Android/.test(navigator.userAgent)) return;
	let n;
	try {
		n = new t();
	} catch {
		return;
	}
	return n.addEventListener("close", (t) => {
		performance.now() - Ye() < 100 || e(t);
	}), () => n?.destroy();
}
var an = /* @__PURE__ */ new WeakMap(), on = /* @__PURE__ */ new WeakSet(), sn = /* @__PURE__ */ new WeakMap();
function cn(e, t) {
	for (let n = e; n; n = n.parent) if (n === t || on.has(n) && (n.order ?? 0) > (t.order ?? 0)) return !0;
	return !1;
}
function ln(e) {
	let t = Tt(e.preset, e), n = () => typeof t.tab == "function" ? t.tab(e.modal()) : t.tab, { store: r } = e, i, a, o, s, l, u, f = r.get().open ? "initial" : "imperative", g = t.focusOnMount && r.get().open, _ = !1, v = !1, y = !1, b = !0, S, w, T = r.get().open, E = () => void 0, O = [], k = e.returnTrigger ?? e.trigger, A, j, M, N, P = (t, n) => e.onOpenChangeComplete?.(t, n), F = (e) => e || !!a?.el && D;
	Kt({ store: r }, ["mounted"], (e) => F(e) === e ? { mounted: e } : void 0);
	function ne(e) {
		S = e;
		let t = e?.isContentEditable ? e.ownerDocument.getSelection() : null;
		w = t?.rangeCount && e.contains(t.anchorNode) ? Zt(t) : void 0;
		let n = S && J(S), r = n ? void 0 : tt();
		E = n?.returnTarget ?? (() => r);
	}
	let R = r.get().open;
	r.subscribe(() => {
		let { open: n } = r.get();
		if (n === R) return;
		if (R = n, n) {
			if (N?.(!0), e.onOpenChange?.(!0), s?.(), s = void 0, a) for (let e of [a.el, a.backdrop]) e && d(e, !0);
			g = !0, _ = !0, b = !0;
			let t = D ? L() : null;
			ne(t && t !== t.ownerDocument.body ? t : void 0);
			let n = k();
			T = f === "imperative" || y && !!S && !J(S) && !tt() && !(n && z(n, S));
			let o = !!a;
			r.set({ mounted: !0 }), i ? (o && G(), ae()) : D || (_ = !1, P(!0));
			return;
		}
		let c = t.movesFocus && b;
		b = !0, g = !1, _ = !1, f = "imperative", y = !1;
		let p = N?.(!1), m = a?.el;
		o && et(H());
		let h = E, v = w;
		if (w = void 0, !m || !D) {
			e.onOpenChange?.(!1, p), r.set({ mounted: !1 }), P(!1, p);
			return;
		}
		let x = L(), te = e.trigger(), O = !x || x === m.ownerDocument.body || z(m, x) || !!o && $e(o, x) && !(te && z(te, x));
		e.onOpenChange?.(!1, p), i?.config.onClose?.();
		let A = Ke(), j = [m, ...a?.backdrop ? [a.backdrop] : []], M = j.length, F = j.map((e) => (d(e, !1), ee(e, () => {
			--M > 0 || (s = void 0, r.set({ mounted: !1 }), G(), P(!1, p));
		})));
		if (M > 0 && (s = () => F.forEach((e) => e())), l?.(), l = void 0, u?.(), u = void 0, !c || !O) return;
		if (c === !0) {
			U(m, h, !1, v);
			let e = L();
			setTimeout(() => {
				e && !e.isConnected && Qt() && !qe(A) && U(m, h);
			});
			return;
		}
		if (c === "unless-moved") {
			queueMicrotask(() => {
				let e = L();
				e && e !== m.ownerDocument.body && !z(m, e) || qe(A) || U(m, h, !1, v);
			});
			return;
		}
		let I = () => {
			B(), clearTimeout(V), setTimeout(() => {
				let e = L();
				e && e !== m.ownerDocument.body || U(m, h, !1, v);
			});
		}, B = C(window, "pointerup", I, { capture: !0 }), V = setTimeout(I, 1e3);
	});
	function B(t, n, r = E, i = !1) {
		let a = () => r(n, i), o = () => re(t, i);
		return T ? [
			() => S,
			a,
			k,
			o,
			e.trigger
		] : [
			k,
			() => S,
			a,
			o,
			e.trigger
		];
	}
	let V = !1;
	function H(e = Xt, t = !1) {
		if (!V) {
			V = !0;
			try {
				return Gt(B(a?.el, e, E, t), e);
			} finally {
				V = !1;
			}
		}
	}
	function re(e, t = !1) {
		let n = O[0]?.node;
		if (n?.isConnected && !e?.contains(n)) {
			for (let t of [...O.slice(1).map((e) => e.node), n.ownerDocument.body]) {
				let r = Z(t).filter((t) => !e?.contains(t)), i = r.find((e) => p(n, e) && !n.contains(e)) ?? r.filter((e) => p(e, n)).pop();
				if (i) return i;
			}
			return;
		}
		let r = O.findIndex((e, t) => !e.node.isConnected && O[t + 1]?.node.isConnected);
		if (r === -1) return;
		let { next: i, previous: a } = O[r], o = O[r + 1].node, s = (e) => !!e?.isConnected && e.parentNode === o, c = s(i) ? i.previousElementSibling === a : !i && (a ? s(a) && !a.nextElementSibling : !o.firstElementChild);
		if (t && !c) return;
		let l = (e, t) => e.contains(t) || p(e, t), u = s(i) ? (e) => l(i, e) : s(a) ? (e) => p(a, e) && !a.contains(e) : (e) => l(o, e);
		for (let { node: t } of O.slice(r + 1)) {
			let n = Z(t).filter((t) => !e?.contains(t)), r = s(a) ? n.filter((e) => !l(a, e) || a.contains(e)).pop() : void 0, i = n.find(u) ?? r ?? n[0];
			if (i) return i;
		}
	}
	function U(t, n, r = !1, i, a = e.finalFocus?.() ?? "trigger") {
		if (a === "none") return;
		let o = (e) => {
			if (!Xt(e) || t.contains(e)) return !1;
			let n = e.ownerDocument.getSelection(), r = i && e === S ? n?.rangeCount && e.contains(n.anchorNode) ? Zt(n) : i : void 0;
			if (h(e), L() !== e) return !1;
			if (r && e.contains(r.range.startContainer)) {
				let { startContainer: e, startOffset: t, endContainer: i, endOffset: a } = r.range;
				r.backward ? n?.setBaseAndExtent(i, a, e, t) : n?.setBaseAndExtent(e, t, i, a);
			}
			return !0;
		}, s = B(t, o, n, r);
		a !== "trigger" && s.unshift(() => Yt(a, t.ownerDocument)), Gt(s, o);
	}
	function W(e) {
		if (!g || !a || !r.get().open || !t.movesFocus) return;
		g = !1;
		let n = f === "initial" && t.focusOnMount ? "auto" : Vt(f);
		if (n === "none") return;
		let i = () => {
			if (!a || !r.get().open) return;
			let t = n === "popup" ? a.el : e?.();
			t && (c(t), Wt(t));
		};
		v ? requestAnimationFrame(() => {
			let e = L();
			a && e && z(a.el, e) || i();
		}) : i();
	}
	function ie(i, s) {
		let c = [], d = e.trigger(), p = s.host?.() ?? i;
		if (f === "initial" && !S) {
			let e = L();
			ne(e && e !== e.ownerDocument.body && !z(i, e) ? e : void 0);
		}
		i.removeAttribute("hidden"), p.removeAttribute("hidden");
		let h = a?.backdrop;
		if (h) {
			let e = oe(h, s.inline);
			c.push(() => {
				e(), se(h);
			});
		}
		if (!s.inline) {
			p.setAttribute("popover", "manual");
			try {
				p.showPopover();
			} catch {}
		}
		if (s.position && e.position) {
			let t = e.position(() => s.anchor?.() ?? e.trigger(), i, s.position);
			A = t.place, j = t.follow, c.push(t, () => A = j = void 0), s.rendered && c.push(s.rendered(t.follow));
		}
		s.inline || I() || p.style.zIndex || (p.style.zIndex = "2147483000"), c.push(x(i, _ ? () => {
			_ = !1, P(!0);
		} : void 0)), m();
		let v = e.modal(), y = t.blur, b = e.persistent?.() ?? [], ee = (e, t) => e === i && !!t && "clientX" in t && $t({
			x: t.clientX,
			y: t.clientY
		}, i.getBoundingClientRect()), w = k() ?? (!d && S?.isConnected ? S : void 0);
		(w || !d) && (O = []);
		for (let e = w ?? null; e && e !== i.ownerDocument.body; e = e.parentElement) O.push({
			node: e,
			next: e.nextElementSibling,
			previous: e.previousElementSibling
		});
		let T = {
			parent: e.parent?.() ?? (d && J(d)),
			active: () => r.get().open,
			exiting: () => !r.get().open && r.get().mounted,
			modal: v.consumeOutsidePress,
			blocking: typeof t.blocking == "function" ? t.blocking(v) : t.blocking,
			outsidePress: t.outsidePress,
			shield: t.shield,
			component: e.owner?.component,
			id: e.owner?.id,
			el: i,
			contains: (t, n) => i.contains(t) && !ee(t, n) || b.some((e) => e.contains(t)) || (e.contains ? e.contains(t, n) : !!e.trigger()?.contains(t)),
			overBackdrop: (e, t) => !!a?.backdrop && !$t({
				x: e,
				y: t
			}, a.backdrop.getBoundingClientRect()) && $t({
				x: e,
				y: t
			}, i.getBoundingClientRect()),
			returnTarget: H,
			onOutsidePress: (t) => {
				let n = t.composedPath()[0];
				e.close("outside-press", {
					event: t,
					focus: Ht({
						type: t.type,
						focusable: !!n?.closest?.(Jt),
						consumed: v.consumeOutsidePress
					})
				});
			},
			onEscape: (t) => {
				t.preventDefault(), e.onEscape ? e.onEscape(t) : e.close("escape-key", {
					event: t,
					focus: !0
				});
			},
			onBlur: y === "never" ? void 0 : y === "always" ? (t) => e.close("window-blur", {
				event: t,
				focus: !1
			}) : ((t) => setTimeout(() => {
				let n = en(i) ?? i.ownerDocument.activeElement;
				n?.tagName === "IFRAME" && !i.contains(n) && e.close("focus-out", {
					event: t,
					focus: !1
				});
			}))
		};
		o = T, an.set(T, [i, ...h ? [h] : []]), c.push(ot(T)), sn.set(T, {
			inside: (e) => e.contains(i) || !!d && e.contains(d),
			again: () => {
				let e = L();
				G();
				for (let e of [p, h]) try {
					e?.hidePopover();
				} catch {}
				ae(), e && e !== L() && e.focus({ preventScroll: !0 });
			}
		}), v.inertAndLock && on.add(T);
		for (let t of [e.onShow, s.onShow]) {
			let e = t?.(T);
			e && c.push(e);
		}
		let E, D, N, F = () => {
			let e = [
				i,
				...a?.backdrop ? [a.backdrop] : [],
				...b
			];
			d && t.keepTrigger && e.push(d);
			for (let t of Je()) t !== T && cn(t, T) && e.push(...an.get(t) ?? []);
			E = st(i.ownerDocument, i);
			let n = St(e);
			T.keep = n.keep, l = D = n;
		}, R = () => {
			N?.(), D?.(), E?.(), l === D && (l = void 0), D = E = T.keep = void 0;
		};
		v.inertAndLock && (N = te(() => {
			if (N = void 0, !r.get().open) return;
			let e = L();
			F(), n() === "trap" && e && !Xt(e) && (g = !0, W(s.initialFocus));
		})), M = () => {
			let n = e.modal();
			T.modal = n.consumeOutsidePress, T.blocking = typeof t.blocking == "function" ? t.blocking(n) : t.blocking, n.inertAndLock ? on.add(T) : on.delete(T), n.inertAndLock && !v.inertAndLock && r.get().open ? F() : !n.inertAndLock && v.inertAndLock && R(), v = n;
		}, c.push(R, () => M = void 0);
		let B = new Set(Je());
		for (let e = T.parent; e; e = e.parent) B.add(e);
		B.delete(T);
		for (let e of B) if (e.keep && cn(T, e)) for (let t of [i, ...h ? [h] : []]) c.push(e.keep(t));
		if (n() === "flow" && t.dismissOnFocusLoss) {
			let t;
			c.push(C(i.ownerDocument, "mousedown", (e) => {
				t = e, setTimeout(() => {
					t === e && (t = void 0);
				});
			}, { capture: !0 }), C(i.ownerDocument, "focusin", (n) => {
				let a = en(i) ?? n.target;
				r.get().open && !$e(T, a) && (t && T.contains(a, t) || e.close("focus-out", {
					event: n,
					focus: !1
				}));
			}));
		}
		if (c.push(Lt(i, () => n() === "trap")), t.closeWatcher) {
			let t = rn((t) => e.close("back", {
				event: t,
				focus: !0
			}));
			t && (u = t, c.push(() => {
				t(), u === t && (u = void 0);
			}));
		}
		let V = (t) => {
			let n = t.target, r = t.submitter;
			(r?.getAttribute("formmethod") ?? n.getAttribute("method"))?.toLowerCase() === "dialog" && J(n) === T && (t.preventDefault(), e.close("close-press", {
				event: t,
				focus: !0,
				returnValue: r?.value || void 0
			}));
		};
		i.addEventListener("submit", V), c.push(() => i.removeEventListener("submit", V)), r.get().open && !g && n() === "trap" && Qt() && (g = !0);
		for (let e of Je()) {
			let t = sn.get(e);
			e !== T && t?.inside(i) && t.again();
		}
		return queueMicrotask(() => W(s.initialFocus)), () => {
			if (c.forEach((e) => e()), o === T && (o = void 0), !r.get().mounted && !s.inline) try {
				p.hidePopover();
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
		}, a.cleanup = ie(e, t);
	}
	function oe(e, t = !1) {
		if (e.removeAttribute("hidden"), t) return x(e);
		e.setAttribute("popover", "manual");
		try {
			e.showPopover();
		} catch {}
		return !I() && !e.style.zIndex && (e.style.zIndex = "2147483000"), x(e);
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
		if (t.key === "Escape" && o) return at(o, t);
		let r = a?.el;
		if (t.key !== "Tab" || !r) return;
		let i = n();
		if (i === "native") return;
		if (i === "close") return e.close("focus-out", {
			event: t,
			focus: !1
		});
		let s = Z(r), c = Nt(r), l = c[0], u = c.at(-1), d = L(), f = !l || d === l || d === r, p = !u || d === u, m = i === "trap" ? Pt(s, r) : [];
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
			let e = s.indexOf(d), n = e < 0 ? void 0 : s[e + (t.shiftKey ? -1 : 1)], i = n && !n.checked ? Mt(n) : [];
			i.some((e) => e.checked) && !i.includes(d) && (t.preventDefault(), n?.focus({ preventScroll: !0 }));
			return;
		}
		let h = e.trigger();
		if (h) {
			if (t.shiftKey && f) t.preventDefault(), h.focus({ preventScroll: !0 });
			else if (!t.shiftKey && p) {
				let e = Ft(h, r);
				if (!e) return;
				t.preventDefault(), e.focus();
			}
		}
	}
	return {
		bind(n, o = {}) {
			let s = !1, c = Dt(n), l = () => {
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
					let e = L(), a = r.get().open && t.movesFocus && (!e || e === n.ownerDocument.body || z(n, e)), s = E;
					if (G(), a) {
						let e = w;
						w = void 0, queueMicrotask(() => {
							!i && !n.isConnected && Qt() && U(n, s, !0, e, o);
						});
					}
				}
			};
		},
		keydown: ce,
		triggerKeydown(e) {
			let t = a?.el;
			e.key === "Tab" && !e.shiftKey && t && r.get().open && n() === "flow" && (e.preventDefault(), (Nt(t)[0] ?? t).focus({ preventScroll: !0 }));
		},
		opening(e, t) {
			f = e, v = t?.type === "pointerdown", y = t?.type === "keydown";
		},
		opener: () => f,
		observe(e) {
			N = e;
		},
		requestClose: (t, n) => e.close(t, {
			event: n,
			focus: !0
		}),
		returnFocus(e) {
			b = e;
		},
		initialFocus: W,
		place: () => A?.(),
		checkPlacement: () => j?.(),
		updateModal: () => M?.(),
		layer: () => o,
		element: () => a?.el,
		mountedAs: F,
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
// node_modules/@ui-sdk/core/dist/foundation/kernel/elements.js
function un(e, t) {
	let n = [...e.parts()].filter((e) => e.slot === t && !!e.el?.isConnected);
	return b(n).map(({ el: e, key: t, props: n }) => ({
		el: e,
		key: t,
		props: n
	}));
}
// node_modules/@ui-sdk/react/dist/controller-target.js
var dn = r(), Q = /* @__PURE__ */ e(t(), 1), fn = /* @__PURE__ */ new WeakMap();
function pn(e) {
	let t = fn.get(e);
	return t || fn.set(e, t = {
		value: void 0,
		listeners: /* @__PURE__ */ new Set()
	}), t;
}
var mn = () => () => {};
function hn(e, t) {
	let n = Q.useCallback((t) => {
		if (!e) return () => {};
		let { listeners: n } = pn(e);
		return n.add(t), () => {
			n.delete(t);
		};
	}, [e]);
	return Q.useSyncExternalStore(e ? n : mn, () => e ? fn.get(e)?.value : void 0, () => void 0) ?? t;
}
function gn(e, t) {
	Q.useLayoutEffect(() => {
		if (!e) return;
		let n = pn(e);
		return n.value = t, n.listeners.forEach((e) => e()), () => {
			n.value === t && (n.value = void 0, n.listeners.forEach((e) => e()));
		};
	}, [e, t]);
}
// node_modules/@ui-sdk/react/dist/popup.js
var $ = n(), _n = Q.createContext(void 0);
function vn(e) {
	let t = Q.useContext(_n);
	return e ?? t;
}
function yn(e, t) {
	let n = Q.useContext(t);
	return e ?? n;
}
function bn(e, t) {
	return /* @__PURE__ */ (0, $.jsx)(xn, {
		element: e,
		container: t
	});
}
function xn({ element: e, container: t }) {
	let n = ne(t), [r] = Q.useState(Sn);
	Q.useInsertionEffect(() => {
		n && r.placed(n);
	}, [r, n]);
	let i = e, a = Q.cloneElement(i, { ref: _(i.props.ref ?? null, r.track) }), o = t ? /* @__PURE__ */ (0, $.jsx)(_n.Provider, {
		value: t,
		children: a
	}) : a;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Cn, {
		tree: r,
		target: n
	}), n ? (0, dn.createPortal)(o, n) : o] });
}
function Sn() {
	let e = [], t = !1, n, r = null, i = () => queueMicrotask(() => {
		if (e = e.filter((e) => e.isConnected), t || n) return;
		let r = e.map(wn);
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
function Cn({ tree: e, target: t }) {
	return Q.useInsertionEffect(() => {
		t && e.placing(t);
	}, [e, t]), Q.useLayoutEffect(() => (e.shown(), e.hidden), [e]), null;
}
function wn(e) {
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
function Tn(e, t) {
	return (n, r) => {
		let i = g("div", n, t, r);
		return u(e, "viewport") ? /* @__PURE__ */ (0, $.jsx)("div", {
			...f(e, "viewport", {}),
			children: i
		}) : i;
	};
}
function En({ primitive: e, controller: t, fallback: n, children: r }) {
	let i = hn(t, y(e));
	return i ? t ? /* @__PURE__ */ (0, $.jsx)(v, {
		handle: i,
		children: r
	}) : r : n();
}
export { fe as A, I as B, Me as C, we as D, Ce as E, z as F, j as H, ae as I, ce as L, L as M, U as N, De as O, B as P, H as R, Ie as S, Ne as T, P as U, F as V, Dt as _, vn as a, J as b, ln as c, Bt as d, qt as f, kt as g, Ot as h, yn as i, pe as j, Ae as k, Kt as l, Z as m, bn as n, gn as o, nn as p, Tn as r, un as s, En as t, Rt as u, Je as v, Pe as w, Ve as x, Be as y, G as z };
