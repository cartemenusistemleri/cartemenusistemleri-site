import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { t as r } from "./react-dom-DiS7T4DR.js";
import { B as i, G as a, K as o, L as s, j as c, m as l, p as u, r as d, s as f, t as p, u as m } from "./use-primitive-pI7agA-m.js";
import { c as h, i as g, l as _, n as v, t as y } from "./events-BMltcvYJ.js";
import { d as b, f as x, m as S, n as ee, o as C, p as w, r as T, t as te } from "./presence-j-JhlKVp.js";
import { n as E, t as D } from "./env-DFdBg4kd.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/action.js
var O = "Loading", k = 1e3, A = /* @__PURE__ */ new WeakSet(), j = (e) => (A.add(e), e), M = (e) => !!e && typeof e.then == "function" && !A.has(e), N = /* @__PURE__ */ Symbol("canceled action");
function P(e, t, n) {
	let r = (e) => {
		i("an action failed. The error is in its part's `error` state.", void 0, e), n.failed(e);
	}, a = () => s(t, n.done), o;
	try {
		o = e({ source: t });
	} catch (e) {
		return r(e);
	}
	if (o !== N) {
		if (!M(o)) return a();
		n.pending(!0), o.then(() => {
			n.pending(!1), a();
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
function re() {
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
function W(e, t = H()) {
	return e.split("+").map((e) => {
		let n = e.toLowerCase();
		return n === "mod" ? t ? "Meta" : "Control" : U[n] ? U[n] : e.length === 1 ? e.toUpperCase() : e[0].toUpperCase() + e.slice(1);
	}).join("+");
}
var ie = {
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
}, ae = {
	Control: "Ctrl",
	Delete: "Del",
	Escape: "Esc",
	ArrowUp: "Up",
	ArrowDown: "Down",
	ArrowLeft: "Left",
	ArrowRight: "Right"
};
function oe(e, t = H()) {
	let n = W(e, t).split("+");
	return `\u2066${t ? n.map((e) => ie[e] ?? e).join("") : n.map((e) => ae[e] ?? e).join("+")}\u2069`;
}
function se(e, t) {
	let n = e.key.length === 1 ? e.key.toLowerCase() : e.key;
	return t === "Space" ? n === " " : /^[A-Z0-9]$/.test(t) ? n === t.toLowerCase() || !/^[a-z0-9]$/.test(n) && e.code === (/\d/.test(t) ? `Digit${t}` : `Key${t}`) : n.toLowerCase() === t.toLowerCase();
}
var G = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
function ce(e, t, n = H()) {
	let r = G[+n], i = r.get(t);
	return i || r.set(t, i = W(t, n).split("+")), se(e, i.at(-1)) && e.metaKey === i.includes("Meta") && e.ctrlKey === i.includes("Control") && e.altKey === i.includes("Alt") && e.shiftKey === i.includes("Shift");
}
function le(e) {
	return /(^|\+)(Meta|Control|Alt)(\+|$)/.test(W(e, !0));
}
// node_modules/@ui-sdk/core/dist/foundation/text/locale.js
function ue(e) {
	try {
		return Intl.getCanonicalLocales(e ? e.split(/[.@]/)[0].replaceAll("_", "-") : [])[0];
	} catch {}
}
function de() {
	if (typeof navigator < "u") return ue(navigator.languages?.[0] ?? navigator.language);
}
function fe(e) {
	if (typeof document < "u") return ue((e ?? document.documentElement).closest("[lang]")?.getAttribute("lang")) ?? de();
}
function pe(e, t) {
	let n = () => t(fe(e) ?? null);
	e.isConnected ? n() : queueMicrotask(n);
}
var me = (e) => e.locale ?? e.pageLocale ?? "en-US", he = "abcdefghijklmnopqrstuvwxyz", ge = /\p{Diacritic}/gu, _e = /\p{Script=Latin}/u, ve = /^[\u0000-\u007f]*$/, ye = /^(tr|az|lt)\b/i;
function be(e) {
	let t = new Intl.Collator(e, {
		sensitivity: "base",
		usage: "search"
	}), n = ye.test(e ?? "") ? (t) => t.toLocaleLowerCase(e) : (e) => e.toLowerCase(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	function a(e) {
		let i = r.get(e);
		if (i !== void 0) return i;
		let a = n(e);
		if (e < "") return r.set(e, a), a;
		let o = n(e.normalize("NFD").replace(ge, ""));
		return o.length === e.length && o !== a && t.compare(e, o) === 0 ? i = o : _e.test(e) && (i = [...he].find((n) => t.compare(e, n) === 0)), i ??= a.length === e.length ? a : e, r.set(e, i), i;
	}
	function o(e) {
		let t = i.get(e);
		if (t !== void 0) return t;
		if (ve.test(e)) t = n(e);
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
var xe, Se = !1;
function Ce() {
	return xe ||= (!Se && typeof window < "u" && (Se = !0, window.addEventListener("languagechange", () => xe = void 0)), be(de()));
}
var we = (e) => Ce().fold(e);
function Te(e) {
	let t = 0;
	for (; t < e.length && e.charCodeAt(t) <= 32;) t++;
	return t;
}
var Ee = /* @__PURE__ */ new Set([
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
]), De = (e, t) => t === 0 || Ee.has(e[t - 1]);
function Oe(e, t, n) {
	let r = we(t.trim());
	if (!r) return [];
	let i = we(e), a = i.indexOf(r);
	if (n === "startsWith") {
		let e = Te(i);
		return i.startsWith(r, e) ? [{
			start: e,
			end: e + r.length
		}] : [];
	}
	if (a !== -1) {
		let e = n === "fuzzy" ? ke(i, r, a) : a;
		return [{
			start: e,
			end: e + r.length
		}];
	}
	return n === "fuzzy" ? Ae(i, r) : [];
}
function ke(e, t, n) {
	for (let r = n; r !== -1; r = e.indexOf(t, r + 1)) if (De(e, r)) return r;
	return n;
}
function Ae(e, t) {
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
function je(e, t) {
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
var Me = (e) => we(e).trim();
function Ne(e) {
	return e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
}
function Pe(e) {
	let t = "", n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
	for (; n.nextNode();) {
		let r = n.currentNode, i = r.parentElement?.closest("[aria-hidden=\"true\"], [hidden]");
		(!i || !e.contains(i) || i === e && i.getAttribute("aria-hidden") !== "true") && (t += r.textContent);
	}
	return t;
}
function Fe(e) {
	return Pe(e).replace(/\s+/g, " ").trim() || (e.getAttribute("aria-label") ?? "");
}
function Ie(e, t) {
	return t.length === 1 ? e + 1 : Math.max(e, 0);
}
function Le(e = 500) {
	let t = "", n = "", r = !1, i;
	function a() {
		t = "", n = "", r = !1, clearTimeout(i);
	}
	function o(e, t, n) {
		let r = e.length;
		for (let i = 0; i < r; i++) {
			let a = ((n + i) % r + r) % r;
			if (Me(e[a]).startsWith(t)) return a;
		}
		return -1;
	}
	function s(s, c, l) {
		if (s.length !== 1 || s === " " && !t) return -1;
		clearTimeout(i), i = setTimeout(a, e);
		let u = Me(s) || s;
		if (r = u === n && (r || t.length === 1), n = u, t += u, r) {
			let e = o(c, t, Math.max(l, 0));
			return e === -1 ? o(c, u, Ie(l, u)) : e;
		}
		return o(c, t, Ie(l, t));
	}
	return Object.assign(s, {
		reset: a,
		active: () => t.length > 0
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/scrollbar.js
function Re(e, t) {
	let { x: n, y: r } = e, { borders: i } = t, a = n >= i.left && n < t.width - i.right && r >= i.top && r < t.height - i.bottom, o = n >= t.clientLeft && n < t.clientLeft + t.clientWidth && r >= t.clientTop && r < t.clientTop + t.clientHeight;
	return a && !o;
}
function ze(e, t) {
	if (!(t instanceof Element)) return !1;
	if (t === t.ownerDocument.documentElement) return e.clientX >= t.clientWidth || e.clientY >= t.clientHeight;
	if (t.clientWidth === 0 && t.clientHeight === 0) return !1;
	let n = t.getBoundingClientRect(), r = getComputedStyle(t);
	return Re({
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
function Be() {
	return K.persistent ??= /* @__PURE__ */ new Set();
}
function Ve(e) {
	Be().add(e);
	let t = q().flatMap((t) => t.keep && e instanceof HTMLElement ? [t.keep(e)] : []), n = We(e.ownerDocument);
	return () => {
		Be().delete(e), t.forEach((e) => e()), n();
	};
}
function He(e) {
	for (let t of Be()) if (z(t, e)) return !0;
	return !1;
}
var Ue = /* @__PURE__ */ new WeakMap();
function We(e) {
	let t = Ue.get(e);
	if (!t) {
		let n = (e) => {
			let t = e.target;
			if (e.newState === "open" && t instanceof Element && !He(t)) for (let e of Ke()) e instanceof HTMLElement && Ge(e);
		};
		e.addEventListener("toggle", n, !0), t = {
			count: 0,
			off: () => e.removeEventListener("toggle", n, !0)
		}, Ue.set(e, t);
	}
	let n = t;
	n.count++;
	let r = !1;
	return () => {
		r || (r = !0, --n.count > 0 || (n.off(), Ue.delete(e)));
	};
}
function Ge(e) {
	if (!e.isConnected || !e.matches(":popover-open")) return;
	let t = e.ownerDocument.activeElement;
	try {
		e.hidePopover(), e.showPopover();
	} catch {}
	t && t !== e.ownerDocument.activeElement && t.focus({ preventScroll: !0 });
}
function Ke() {
	return [...Be()].filter((e) => e.isConnected);
}
function qe() {
	return K.pushed ?? 0;
}
function Je(e) {
	return q().some((t) => (t.order ?? 0) > e);
}
function q() {
	return K.stack.filter((e) => e.active());
}
function Ye() {
	return q();
}
function Xe() {
	return K.escapeAt ?? -1e400;
}
function Ze(e, t, n) {
	return Qe(e, R(t), n);
}
function Qe(e, t, n) {
	return t.some((t) => e.contains(t, n)) ? !0 : q().some((r) => r.parent === e && Qe(r, t, n));
}
function $e(e, t) {
	let n = !1, r, i;
	function a(e, t, n) {
		let r = [], i = !1;
		if (He(t)) return {
			dismissed: r,
			consume: i
		};
		for (let a of [...K.stack].reverse()) if (a.active()) {
			if (Ze(a, t, e) || (a.modal !== !1 && (i = !0), r.push(a), a.shield)) break;
		} else if (a.exiting?.()) {
			if (Ze(a, t, e)) break;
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
		if (r = void 0, i = void 0, ze(e, t)) return;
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
		i = void 0, t && t.layer.active() && (Ze(t.layer, e.composedPath()[0], e) || o(e, t.target, t.point));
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
	}, { capture: !0 }), u = v(e, "keydown", (t) => at(e, t)), d = v(t, "blur", (e) => {
		for (let t of q().reverse()) t.onBlur?.(e);
	});
	return () => {
		if (s(), c(), u(), d(), !n) return l();
		let e = () => (l(), r(), i()), r = v(t, "pointerdown", e, { capture: !0 }), i = v(t, "click", e, { capture: !0 });
	};
}
function et(e, t) {
	return Ze(e, t);
}
function J(e) {
	let t = R(e);
	return q().reverse().find((e) => t.some((t) => e.contains(t)));
}
function tt(e) {
	K.closed = e, setTimeout(() => {
		K.closed === e && (K.closed = void 0);
	});
}
function nt() {
	return K.closed;
}
function rt(e) {
	let t = e.defaultView;
	if (!t) return () => {};
	let n = K.listening.get(e);
	n || K.listening.set(e, n = {
		layers: 0,
		stop: $e(e, t)
	});
	let r = n;
	return r.layers++, () => {
		--r.layers > 0 || (K.listening.delete(e), r.stop());
	};
}
function it(e) {
	return e.el?.ownerDocument ?? document;
}
function at(e, t, n) {
	if (t.key !== "Escape" || t.defaultPrevented || y(t)) return;
	let r = q().filter((t) => it(t) === e).at(-1);
	!r?.onEscape || n && r !== n || (K.escapeAt = performance.now(), r.onEscape(t));
}
function ot(e, t) {
	at(it(e), t, e);
}
function st(e) {
	K.pushed = (K.pushed ?? 0) + 1, e.order = K.pushed, K.stack.push(e);
	let t = rt(it(e)), n = !1;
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
function ct(e = document, t) {
	let n = {}, r = Y.holders.get(e);
	r || Y.holders.set(e, r = /* @__PURE__ */ new Set()), r.size || Y.thaw.set(e, ut(e)), r.add(n);
	let i = t && E() ? yt(t) : void 0;
	return () => {
		r.delete(n) && (i?.(), r.size || (Y.thaw.get(e)?.(), Y.thaw.delete(e)));
	};
}
function lt({ scrollbar: e, gutter: t, padding: n }) {
	let r = {
		overflow: "hidden",
		"scroll-behavior": "auto"
	};
	return e > 0 && (t ? r["scrollbar-gutter"] = "stable" : r["padding-right"] = `${n + e}px`), r;
}
function ut(e) {
	let { scroller: t, gutter: n, padding: r } = dt.get(e) ?? ft(e), i = lt({
		scrollbar: n,
		gutter: typeof CSS < "u" && CSS.supports("scrollbar-gutter", "stable"),
		padding: r
	}), a = Object.entries(i).map(([e, n]) => h(t, e, n));
	return n > 0 && a.push(h(e.documentElement, "--scrollbar-width", `${n}px`)), () => a.forEach((e) => e());
}
var dt = /* @__PURE__ */ new WeakMap();
function ft(e) {
	let t = e.defaultView ?? window, n = pt(e, t), r = t.getComputedStyle(n);
	return {
		scroller: n,
		gutter: mt(n, e, t, r),
		padding: parseFloat(r.paddingRight) || 0
	};
}
function pt(e, t) {
	let { body: n, documentElement: r } = e;
	return !n || t.getComputedStyle(r).overflowY === "visible" ? r : /auto|scroll/.test(t.getComputedStyle(n).overflowY) ? n : r;
}
function mt(e, t, n, r) {
	if (e === t.documentElement) return n.innerWidth - e.clientWidth;
	let i = (parseFloat(r.borderLeftWidth) || 0) + (parseFloat(r.borderRightWidth) || 0);
	return e.offsetWidth - e.clientWidth - i;
}
function ht(e, t) {
	let n = t.getComputedStyle(e), r = /auto|scroll/.test(n.overflowY) && e.scrollHeight > e.clientHeight, i = /auto|scroll/.test(n.overflowX) && e.scrollWidth > e.clientWidth;
	return r || i;
}
function gt(e, t) {
	let { body: n, documentElement: r } = e.ownerDocument;
	for (let i = e; i && i !== n && i !== r; i = i.parentElement) if (ht(i, t)) return !0;
	return !1;
}
function _t(e) {
	return e.fingers > 1 || e.zoomed ? "browser" : e.scroller || e.slider || e.selecting ? "element" : "page";
}
var vt = "@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }";
function yt(e) {
	let t = e.ownerDocument, n = t.defaultView ?? window;
	_(t, "ui-sdk-scroll-guard", vt);
	let r = !e.hasAttribute("data-scroll-guard");
	r && e.setAttribute("data-scroll-guard", "");
	let i = "browser", a = v(t, "touchstart", (e) => {
		let r = e.target instanceof Element ? e.target : null;
		i = _t({
			fingers: e.touches.length,
			zoomed: (n.visualViewport?.scale ?? 1) !== 1,
			scroller: !!r && gt(r, n),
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
var bt = "[aria-live]:not([aria-live=\"off\"]):not([data-slot=\"carousel-content\"]),[role=\"status\"],[role=\"alert\"],[role=\"log\"],output";
function xt(e) {
	let t = e.parentNode;
	return t instanceof ShadowRoot ? t.host : t;
}
function St(e) {
	let t = e[0]?.ownerDocument ?? document, n = [
		...e,
		...Array.from(t.querySelectorAll(bt)),
		...Ke()
	], r = n.filter((e) => !n.some((t) => t !== e && t.contains(e))), i = /* @__PURE__ */ new Set();
	for (let e of r) for (let t = e; t; t = xt(t)) i.add(t);
	let a = [];
	for (let e of r) for (let n = e; n && n !== t.body; n = xt(n)) for (let e of Array.from(n.parentNode?.children ?? [])) {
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
function Ct(e) {
	let t = e, n = St(t), r = !1, i = (e) => {
		let r = n;
		t = e, n = St(e), r();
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
}, wt = (e) => e.trapFocus ? "trap" : "flow", Tt = {
	menu: X,
	select: X,
	combobox: {
		...X,
		tab: "native"
	},
	popover: {
		...X,
		tab: wt,
		blur: "iframe"
	},
	dialog: {
		...X,
		tab: wt,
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
function Et(e, t) {
	let n = { ...Tt[e] };
	for (let e of Object.keys(X)) {
		let r = t[e];
		r !== void 0 && Object.assign(n, { [e]: r });
	}
	return n;
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-elements.js
var Dt = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popup-elements@1")] ??= /* @__PURE__ */ new WeakMap();
function Ot(e) {
	let t = Dt();
	t.set(e, (t.get(e) ?? 0) + 1);
	let n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = (t.get(e) ?? 1) - 1;
		r > 0 ? t.set(e, r) : t.delete(e);
	};
}
function kt(e) {
	let t = Dt();
	for (let n = e; n; n = n.parentNode ?? n.host ?? null) if (t.has(n)) return !0;
	return !1;
}
function At(e, t, n = `[data-slot="${e.getAttribute("data-slot")}"]`) {
	return t.target.closest(n) === e;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/tabbable.js
var jt = "a[href],area[href],button,input:not([type='hidden']),select,textarea,iframe,summary,audio[controls],video[controls],[contenteditable]:not([contenteditable='false']),[tabindex]";
function Mt(e) {
	return !(e instanceof HTMLElement) || e.tabIndex < 0 || e.matches(":disabled") || e.closest("[inert]") || (e.checked ? [] : Nt(e)).some((e) => e.checked && Mt(e)) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility({ visibilityProperty: !0 }) : e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
}
function Nt(e) {
	return !(e instanceof HTMLInputElement) || e.type !== "radio" || !e.name ? [] : (e.form ? Array.from(e.form.elements) : Array.from(e.getRootNode().querySelectorAll(`input[name="${CSS.escape(e.name)}"]`))).filter((t) => t instanceof HTMLInputElement && t.type === "radio" && t.name === e.name && t.form === e.form);
}
function Z(e) {
	return Array.from(e.querySelectorAll(jt)).filter(Mt);
}
function Pt(e) {
	let t = (e) => [...e.filter((e) => e.index > 0).sort((e, t) => e.index - t.index), ...e.filter((e) => e.index <= 0)].flatMap((e) => e.stops), n = (e, r) => {
		for (let i of e) {
			let e = i.hasAttribute("tabindex") ? i.tabIndex : 0;
			if (i.hasAttribute("inert") || i.shadowRoot && e < 0) continue;
			let a = i.matches(jt) && !i.shadowRoot?.delegatesFocus && Mt(i) ? [i] : [], o = i instanceof HTMLSlotElement ? i.assignedElements() : [];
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
function Ft(e, t) {
	let n = (e) => {
		for (let n = e; n && n !== t; n = n.parentElement) if (n.assignedSlot) return !0;
		return !1;
	};
	return e.filter((e) => e.tabIndex > 0 && !n(e)).sort((e, t) => e.tabIndex - t.tabIndex);
}
function It(e, t) {
	return Z((e.ownerDocument ?? document).body).find((n) => !n.contains(e) && !t?.contains(n) && o(e, n));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/frame-guards.js
var Lt = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";
function Rt(e, t) {
	let n = e.ownerDocument, r, i = [], a = () => {
		i.forEach((e) => e.remove()), i = [], r = void 0;
	}, o = () => {
		let e = n.createElement("span");
		return e.tabIndex = 0, e.setAttribute("aria-hidden", "true"), e.style.cssText = Lt, e;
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
function zt(e) {
	return {
		consumeOutsidePress: e === !0 || e === "pointer",
		trapFocus: e === !0 || e === "trap-focus",
		inertAndLock: e === !0
	};
}
var Bt = {
	mouse: "pointer",
	pen: "pointer",
	touch: "touch",
	keyboard: "keyboard",
	virtual: "keyboard",
	programmatic: "imperative",
	agent: "imperative"
}, Vt = (e) => e ? Bt[w(e)] : "imperative";
function Ht(e) {
	return e === "initial" || e === "hover" ? "none" : e === "touch" ? "popup" : "auto";
}
function Ut(e) {
	return e.focusable && !e.consumed ? !1 : e.type !== "pointerdown" || "later";
}
var Wt = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password"
]);
function Gt(e) {
	e.localName === "input" && Wt.has(e.type) && e.value && e.getAttribute("aria-expanded") !== "true" && e.select();
}
function Kt(e, t) {
	for (let n of e) {
		let e = n();
		if (e && t(e)) return e;
	}
}
function qt(e, t, n) {
	c(e, t, (e, t) => "open" in e && e.open !== t.open ? n(!!e.open, t) : void 0);
}
function Jt(e, t, n, r = "") {
	let i = e.trigger == null || e.trigger === r, a = e.open && i;
	return {
		id: i ? `${t}-trigger` : void 0,
		"aria-haspopup": n,
		"aria-expanded": String(a),
		"aria-controls": i && e.mounted ? `${t}-content` : void 0,
		...C(a)
	};
}
function Yt(e, t) {
	return {
		id: `${t}-content`,
		tabindex: "-1",
		hidden: e.mounted ? void 0 : "",
		...C(e.open)
	};
}
var Xt = "a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";
function Zt(e, t) {
	return typeof e == "function" ? e() ?? void 0 : typeof e == "string" ? t.querySelector(e) ?? void 0 : e;
}
function Qt(e) {
	return e.isConnected && !e.closest("[inert]");
}
function $t(e) {
	let t = e.getRangeAt(0).cloneRange();
	return {
		range: t,
		backward: !t.collapsed && e.anchorNode === t.endContainer && e.anchorOffset === t.endOffset
	};
}
function en() {
	let e = L();
	return !e || e === e.ownerDocument.body || !Qt(e) || e.checkVisibility?.() === !1;
}
function tn(e, t) {
	return e.x < t.left || e.x > t.right || e.y < t.top || e.y > t.bottom;
}
function nn(e) {
	return e.getRootNode().activeElement;
}
var rn = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popover-reset@2")] ??= /* @__PURE__ */ new WeakMap();
function an(e, t) {
	let n = rn().get(e);
	n || rn().set(e, n = {
		selectors: /* @__PURE__ */ new Set(),
		css: ""
	});
	let r = n.selectors;
	t.every((e) => r.has(e)) || (t.forEach((e) => r.add(e)), n.css = `@layer ui-sdk { :where(${[...r].map((e) => `${e}[popover]`).join(", ")}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none } }`), n.css && _(e, "ui-sdk-popover-reset", n.css);
}
function on(e) {
	let t = globalThis.CloseWatcher;
	if (!t || !/Android/.test(navigator.userAgent)) return;
	let n;
	try {
		n = new t();
	} catch {
		return;
	}
	return n.addEventListener("close", (t) => {
		performance.now() - Xe() < 100 || e(t);
	}), () => n?.destroy();
}
var sn = /* @__PURE__ */ new WeakMap(), cn = /* @__PURE__ */ new WeakSet(), ln = /* @__PURE__ */ new WeakMap();
function un(e, t) {
	for (let n = e; n; n = n.parent) if (n === t || cn.has(n) && (n.order ?? 0) > (t.order ?? 0)) return !0;
	return !1;
}
function dn(e) {
	let t = Et(e.preset, e), n = () => typeof t.tab == "function" ? t.tab(e.modal()) : t.tab, { store: r } = e, i, a, s, c, l, u, d = r.get().open ? "initial" : "imperative", f = t.focusOnMount && r.get().open, p = !1, m = !1, h = !1, _ = !0, y, C, w = r.get().open, E = () => void 0, O = [], k = e.returnTrigger ?? e.trigger, A, j, M, N, P = (t, n) => e.onOpenChangeComplete?.(t, n), F = (e) => e || !!a?.el && D;
	qt({ store: r }, ["mounted"], (e) => F(e) === e ? { mounted: e } : void 0);
	function ne(e) {
		y = e;
		let t = e?.isContentEditable ? e.ownerDocument.getSelection() : null;
		C = t?.rangeCount && e.contains(t.anchorNode) ? $t(t) : void 0;
		let n = y && J(y), r = n ? void 0 : nt();
		E = n?.returnTarget ?? (() => r);
	}
	let R = r.get().open;
	r.subscribe(() => {
		let { open: n } = r.get();
		if (n === R) return;
		if (R = n, n) {
			if (N?.(!0), e.onOpenChange?.(!0), c?.(), c = void 0, a) for (let e of [a.el, a.backdrop]) e && T(e, !0);
			f = !0, p = !0, _ = !0;
			let t = D ? L() : null;
			ne(t && t !== t.ownerDocument.body ? t : void 0);
			let n = k();
			w = d === "imperative" || h && !!y && !J(y) && !nt() && !(n && z(n, y));
			let o = !!a;
			r.set({ mounted: !0 }), i ? (o && G(), ae()) : D || (p = !1, P(!0));
			return;
		}
		let o = t.movesFocus && _;
		_ = !0, f = !1, p = !1, d = "imperative", h = !1;
		let m = N?.(!1), g = a?.el;
		s && tt(H());
		let b = E, x = C;
		if (C = void 0, !g || !D) {
			e.onOpenChange?.(!1, m), r.set({ mounted: !1 }), P(!1, m);
			return;
		}
		let S = L(), te = e.trigger(), O = !S || S === g.ownerDocument.body || z(g, S) || !!s && et(s, S) && !(te && z(te, S));
		e.onOpenChange?.(!1, m), i?.config.onClose?.();
		let A = qe(), j = [g, ...a?.backdrop ? [a.backdrop] : []], M = j.length, F = j.map((e) => (T(e, !1), ee(e, () => {
			--M > 0 || (c = void 0, r.set({ mounted: !1 }), G(), P(!1, m));
		})));
		if (M > 0 && (c = () => F.forEach((e) => e())), l?.(), l = void 0, u?.(), u = void 0, !o || !O) return;
		if (o === !0) {
			U(g, b, !1, x);
			let e = L();
			setTimeout(() => {
				e && !e.isConnected && en() && !Je(A) && U(g, b);
			});
			return;
		}
		if (o === "unless-moved") {
			queueMicrotask(() => {
				let e = L();
				e && e !== g.ownerDocument.body && !z(g, e) || Je(A) || U(g, b, !1, x);
			});
			return;
		}
		let I = () => {
			B(), clearTimeout(V), setTimeout(() => {
				let e = L();
				e && e !== g.ownerDocument.body || U(g, b, !1, x);
			});
		}, B = v(window, "pointerup", I, { capture: !0 }), V = setTimeout(I, 1e3);
	});
	function B(t, n, r = E, i = !1) {
		let a = () => r(n, i), o = () => re(t, i);
		return w ? [
			() => y,
			a,
			k,
			o,
			e.trigger
		] : [
			k,
			() => y,
			a,
			o,
			e.trigger
		];
	}
	let V = !1;
	function H(e = Qt, t = !1) {
		if (!V) {
			V = !0;
			try {
				return Kt(B(a?.el, e, E, t), e);
			} finally {
				V = !1;
			}
		}
	}
	function re(e, t = !1) {
		let n = O[0]?.node;
		if (n?.isConnected && !e?.contains(n)) {
			for (let t of [...O.slice(1).map((e) => e.node), n.ownerDocument.body]) {
				let r = Z(t).filter((t) => !e?.contains(t)), i = r.find((e) => o(n, e) && !n.contains(e)) ?? r.filter((e) => o(e, n)).pop();
				if (i) return i;
			}
			return;
		}
		let r = O.findIndex((e, t) => !e.node.isConnected && O[t + 1]?.node.isConnected);
		if (r === -1) return;
		let { next: i, previous: a } = O[r], s = O[r + 1].node, c = (e) => !!e?.isConnected && e.parentNode === s, l = c(i) ? i.previousElementSibling === a : !i && (a ? c(a) && !a.nextElementSibling : !s.firstElementChild);
		if (t && !l) return;
		let u = (e, t) => e.contains(t) || o(e, t), d = c(i) ? (e) => u(i, e) : c(a) ? (e) => o(a, e) && !a.contains(e) : (e) => u(s, e);
		for (let { node: t } of O.slice(r + 1)) {
			let n = Z(t).filter((t) => !e?.contains(t)), r = c(a) ? n.filter((e) => !u(a, e) || a.contains(e)).pop() : void 0, i = n.find(d) ?? r ?? n[0];
			if (i) return i;
		}
	}
	function U(t, n, r = !1, i, a = e.finalFocus?.() ?? "trigger") {
		if (a === "none") return;
		let o = (e) => {
			if (!Qt(e) || t.contains(e)) return !1;
			let n = e.ownerDocument.getSelection(), r = i && e === y ? n?.rangeCount && e.contains(n.anchorNode) ? $t(n) : i : void 0;
			if (x(e), L() !== e) return !1;
			if (r && e.contains(r.range.startContainer)) {
				let { startContainer: e, startOffset: t, endContainer: i, endOffset: a } = r.range;
				r.backward ? n?.setBaseAndExtent(i, a, e, t) : n?.setBaseAndExtent(e, t, i, a);
			}
			return !0;
		}, s = B(t, o, n, r);
		a !== "trigger" && s.unshift(() => Zt(a, t.ownerDocument)), Kt(s, o);
	}
	function W(e) {
		if (!f || !a || !r.get().open || !t.movesFocus) return;
		f = !1;
		let n = d === "initial" && t.focusOnMount ? "auto" : Ht(d);
		if (n === "none") return;
		let i = () => {
			if (!a || !r.get().open) return;
			let t = n === "popup" ? a.el : e?.();
			t && (b(t), Gt(t));
		};
		m ? requestAnimationFrame(() => {
			let e = L();
			a && e && z(a.el, e) || i();
		}) : i();
	}
	function ie(i, o) {
		let c = [], m = e.trigger(), h = o.host?.() ?? i;
		if (d === "initial" && !y) {
			let e = L();
			ne(e && e !== e.ownerDocument.body && !z(i, e) ? e : void 0);
		}
		i.removeAttribute("hidden"), h.removeAttribute("hidden");
		let _ = a?.backdrop;
		if (_) {
			let e = oe(_, o.inline);
			c.push(() => {
				e(), se(_);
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
		o.inline || I() || h.style.zIndex || (h.style.zIndex = "2147483000"), c.push(te(i, p ? () => {
			p = !1, P(!0);
		} : void 0)), S();
		let b = e.modal(), x = t.blur, ee = e.persistent?.() ?? [], C = (e, t) => e === i && !!t && "clientX" in t && tn({
			x: t.clientX,
			y: t.clientY
		}, i.getBoundingClientRect()), w = k() ?? (!m && y?.isConnected ? y : void 0);
		(w || !m) && (O = []);
		for (let e = w ?? null; e && e !== i.ownerDocument.body; e = e.parentElement) O.push({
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
			contains: (t, n) => i.contains(t) && !C(t, n) || ee.some((e) => e.contains(t)) || (e.contains ? e.contains(t, n) : !!e.trigger()?.contains(t)),
			overBackdrop: (e, t) => !!a?.backdrop && !tn({
				x: e,
				y: t
			}, a.backdrop.getBoundingClientRect()) && tn({
				x: e,
				y: t
			}, i.getBoundingClientRect()),
			returnTarget: H,
			onOutsidePress: (t) => {
				let n = t.composedPath()[0];
				e.close("outside-press", {
					event: t,
					focus: Ut({
						type: t.type,
						focusable: !!n?.closest?.(Xt),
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
				let n = nn(i) ?? i.ownerDocument.activeElement;
				n?.tagName === "IFRAME" && !i.contains(n) && e.close("focus-out", {
					event: t,
					focus: !1
				});
			}))
		};
		s = T, sn.set(T, [i, ..._ ? [_] : []]), c.push(st(T)), ln.set(T, {
			inside: (e) => e.contains(i) || !!m && e.contains(m),
			again: () => {
				let e = L();
				G();
				for (let e of [h, _]) try {
					e?.hidePopover();
				} catch {}
				ae(), e && e !== L() && e.focus({ preventScroll: !0 });
			}
		}), b.inertAndLock && cn.add(T);
		for (let t of [e.onShow, o.onShow]) {
			let e = t?.(T);
			e && c.push(e);
		}
		let E, D, N, F = () => {
			let e = [
				i,
				...a?.backdrop ? [a.backdrop] : [],
				...ee
			];
			m && t.keepTrigger && e.push(m);
			for (let t of Ye()) t !== T && un(t, T) && e.push(...sn.get(t) ?? []);
			E = ct(i.ownerDocument, i);
			let n = Ct(e);
			T.keep = n.keep, l = D = n;
		}, R = () => {
			N?.(), D?.(), E?.(), l === D && (l = void 0), D = E = T.keep = void 0;
		};
		b.inertAndLock && (N = g(() => {
			if (N = void 0, !r.get().open) return;
			let e = L();
			F(), n() === "trap" && e && !Qt(e) && (f = !0, W(o.initialFocus));
		})), M = () => {
			let n = e.modal();
			T.modal = n.consumeOutsidePress, T.blocking = typeof t.blocking == "function" ? t.blocking(n) : t.blocking, n.inertAndLock ? cn.add(T) : cn.delete(T), n.inertAndLock && !b.inertAndLock && r.get().open ? F() : !n.inertAndLock && b.inertAndLock && R(), b = n;
		}, c.push(R, () => M = void 0);
		let B = new Set(Ye());
		for (let e = T.parent; e; e = e.parent) B.add(e);
		B.delete(T);
		for (let e of B) if (e.keep && un(T, e)) for (let t of [i, ..._ ? [_] : []]) c.push(e.keep(t));
		if (n() === "flow" && t.dismissOnFocusLoss) {
			let t;
			c.push(v(i.ownerDocument, "mousedown", (e) => {
				t = e, setTimeout(() => {
					t === e && (t = void 0);
				});
			}, { capture: !0 }), v(i.ownerDocument, "focusin", (n) => {
				let a = nn(i) ?? n.target;
				r.get().open && !et(T, a) && (t && T.contains(a, t) || e.close("focus-out", {
					event: n,
					focus: !1
				}));
			}));
		}
		if (c.push(Rt(i, () => n() === "trap")), t.closeWatcher) {
			let t = on((t) => e.close("back", {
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
		i.addEventListener("submit", V), c.push(() => i.removeEventListener("submit", V)), r.get().open && !f && n() === "trap" && en() && (f = !0);
		for (let e of Ye()) {
			let t = ln.get(e);
			e !== T && t?.inside(i) && t.again();
		}
		return queueMicrotask(() => W(o.initialFocus)), () => {
			if (c.forEach((e) => e()), s === T && (s = void 0), !r.get().mounted && !o.inline) try {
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
		}, a.cleanup = ie(e, t);
	}
	function oe(e, t = !1) {
		if (e.removeAttribute("hidden"), t) return te(e);
		e.setAttribute("popover", "manual");
		try {
			e.showPopover();
		} catch {}
		return !I() && !e.style.zIndex && (e.style.zIndex = "2147483000"), te(e);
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
		if (t.key === "Escape" && s) return ot(s, t);
		let r = a?.el;
		if (t.key !== "Tab" || !r) return;
		let i = n();
		if (i === "native") return;
		if (i === "close") return e.close("focus-out", {
			event: t,
			focus: !1
		});
		let o = Z(r), c = Pt(r), l = c[0], u = c.at(-1), d = L(), f = !l || d === l || d === r, p = !u || d === u, m = i === "trap" ? Ft(o, r) : [];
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
			let e = o.indexOf(d), n = e < 0 ? void 0 : o[e + (t.shiftKey ? -1 : 1)], i = n && !n.checked ? Nt(n) : [];
			i.some((e) => e.checked) && !i.includes(d) && (t.preventDefault(), n?.focus({ preventScroll: !0 }));
			return;
		}
		let h = e.trigger();
		if (h) {
			if (t.shiftKey && f) t.preventDefault(), h.focus({ preventScroll: !0 });
			else if (!t.shiftKey && p) {
				let e = It(h, r);
				if (!e) return;
				t.preventDefault(), e.focus();
			}
		}
	}
	return {
		bind(n, o = {}) {
			let s = !1, c = Ot(n), l = () => {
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
						let e = C;
						C = void 0, queueMicrotask(() => {
							!i && !n.isConnected && en() && U(n, s, !0, e, o);
						});
					}
				}
			};
		},
		keydown: ce,
		triggerKeydown(e) {
			let t = a?.el;
			e.key === "Tab" && !e.shiftKey && t && r.get().open && n() === "flow" && (e.preventDefault(), (Pt(t)[0] ?? t).focus({ preventScroll: !0 }));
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
			_ = e;
		},
		initialFocus: W,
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
			let o = oe(e, r), c = L();
			if (!r) try {
				n.hidePopover(), n.showPopover();
			} catch {}
			c && c !== L() && c.focus({ preventScroll: !0 });
			let l = s?.keep?.(e);
			return () => {
				l?.(), o(), a?.backdrop === e && (a.backdrop = void 0), se(e);
			};
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/elements.js
function fn(e, t) {
	let n = [...e.parts()].filter((e) => e.slot === t && !!e.el?.isConnected);
	return a(n).map(({ el: e, key: t, props: n }) => ({
		el: e,
		key: t,
		props: n
	}));
}
// node_modules/@ui-sdk/react/dist/controller-target.js
var pn = r(), Q = /* @__PURE__ */ e(t(), 1), mn = /* @__PURE__ */ new WeakMap();
function hn(e) {
	let t = mn.get(e);
	return t || mn.set(e, t = {
		value: void 0,
		listeners: /* @__PURE__ */ new Set()
	}), t;
}
var gn = () => () => {};
function _n(e, t) {
	let n = Q.useCallback((t) => {
		if (!e) return () => {};
		let { listeners: n } = hn(e);
		return n.add(t), () => {
			n.delete(t);
		};
	}, [e]);
	return Q.useSyncExternalStore(e ? n : gn, () => e ? mn.get(e)?.value : void 0, () => void 0) ?? t;
}
function vn(e, t) {
	Q.useLayoutEffect(() => {
		if (!e) return;
		let n = hn(e);
		return n.value = t, n.listeners.forEach((e) => e()), () => {
			n.value === t && (n.value = void 0, n.listeners.forEach((e) => e()));
		};
	}, [e, t]);
}
// node_modules/@ui-sdk/react/dist/popup.js
var $ = n(), yn = Q.createContext(void 0);
function bn(e) {
	let t = Q.useContext(yn);
	return e ?? t;
}
function xn(e, t) {
	let n = Q.useContext(t);
	return e ?? n;
}
function Sn(e, t) {
	return /* @__PURE__ */ (0, $.jsx)(Cn, {
		element: e,
		container: t
	});
}
function Cn({ element: e, container: t }) {
	let n = ne(t), [r] = Q.useState(wn);
	Q.useInsertionEffect(() => {
		n && r.placed(n);
	}, [r, n]);
	let i = e, a = Q.cloneElement(i, { ref: u(i.props.ref ?? null, r.track) }), o = t ? /* @__PURE__ */ (0, $.jsx)(yn.Provider, {
		value: t,
		children: a
	}) : a;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Tn, {
		tree: r,
		target: n
	}), n ? (0, pn.createPortal)(o, n) : o] });
}
function wn() {
	let e = [], t = !1, n, r = null, i = () => queueMicrotask(() => {
		if (e = e.filter((e) => e.isConnected), t || n) return;
		let r = e.map(En);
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
function Tn({ tree: e, target: t }) {
	return Q.useInsertionEffect(() => {
		t && e.placing(t);
	}, [e, t]), Q.useLayoutEffect(() => (e.shown(), e.hidden), [e]), null;
}
function En(e) {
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
function Dn(e, t) {
	return (n, r) => {
		let i = l("div", n, t, r);
		return d(e, "viewport") ? /* @__PURE__ */ (0, $.jsx)("div", {
			...f(e, "viewport", {}),
			children: i
		}) : i;
	};
}
function On({ primitive: e, controller: t, fallback: n, children: r }) {
	let i = _n(t, m(e));
	return i ? t ? /* @__PURE__ */ (0, $.jsx)(p, {
		handle: i,
		children: r
	}) : r : n();
}
export { je as A, H as B, Le as C, we as D, Pe as E, B as F, j as G, I as H, z as I, P as K, oe as L, me as M, L as N, Te as O, W as P, le as R, He as S, Fe as T, F as U, ce as V, M as W, At as _, bn as a, Ve as b, dn as c, Vt as d, Yt as f, kt as g, Z as h, xn as i, pe as j, Oe as k, qt as l, an as m, Sn as n, vn as o, Jt as p, Dn as r, fn as s, On as t, zt as u, Ot as v, Ne as w, J as x, Ye as y, re as z };
