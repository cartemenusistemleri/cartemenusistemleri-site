import { r as e, t } from "./rolldown-runtime-DKYsOz5J.js";
import { n, t as r } from "./jsx-runtime-CeLZwjoV.js";
import { n as i, t as a } from "./dom-snapshot-l-MGEeLN.js";
import { C as o, S as s, _ as c, b as l, d as u, g as d, h as f, m as p, p as m, t as h, v as g, x as _, y as v } from "./engine-CDeSXBpO.js";
// node_modules/react-dom/cjs/react-dom.production.js
var y = /* @__PURE__ */ t(((e) => {
	var t = n();
	function r(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function i() {}
	var a = {
		d: {
			f: i,
			r: function() {
				throw Error(r(522));
			},
			D: i,
			C: i,
			L: i,
			m: i,
			X: i,
			S: i,
			M: i
		},
		p: 0,
		findDOMNode: null
	}, o = Symbol.for("react.portal"), s = Symbol.for("react.recoverable"), c = Symbol.for("react.optimistic_key");
	function l(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: o,
			key: r == null ? null : r === c ? c : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var u = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function d(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.browser = function(e) {
		return {
			$$typeof: s,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(r(299));
		return l(e, t, null, n);
	}, e.flushSync = function(e) {
		var t = u.T, n = a.p;
		try {
			if (u.T = null, a.p = 2, e) return e();
		} finally {
			u.T = t, a.p = n, a.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, a.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && a.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin), i = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? a.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o
			}) : n === "script" && a.d.X(e, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = d(t.as, t.crossOrigin);
					a.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? a.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin);
			a.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = d(t.as, t.crossOrigin);
				a.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else a.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		a.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return u.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return u.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), b = /* @__PURE__ */ t(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = y();
})), x = /* @__PURE__ */ e(n(), 1), S = r(), C = 1.08, w = 1.04, ee = .08, T = /* @__PURE__ */ new WeakMap(), te = .16, E = .15, D = {
	x: 24,
	y: 20
}, O = {
	amount: .5,
	in: 30,
	out: 5,
	even: 4,
	back: 12
}, ne = {
	after: 120,
	apart: 50
}, re = 0, ie = 0;
function ae(e, t) {
	let n = () => {
		let r = Math.max(re, ie + ne.after) - performance.now();
		if (r > 0) return e(window.setTimeout(n, r));
		re = performance.now() + ne.apart, e(0), t();
	};
	e(window.setTimeout(n, ne.after));
}
var oe = 24, se = 128, ce = `
${p}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;
function le(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => le(e, t[n]));
	if (!(0, x.isValidElement)(e) || !(0, x.isValidElement)(t) || e.type !== t.type || e.key !== t.key) return !1;
	let n = e.props, r = t.props;
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) {
		let t = n[e], i = r[e];
		if (e === "children") {
			if (!le(t, i)) return !1;
		} else if ((e === "icon" || (typeof t != "object" || !t) && typeof t != "function" || (typeof i != "object" || !i) && typeof i != "function") && !Object.is(t, i) && (typeof t != "function" || typeof i != "function")) return !1;
	}
	return !0;
}
function k({ children: e }) {
	let [t, n] = (0, x.useState)({
		look: e,
		turn: 0
	}), r = Array.isArray(e);
	if (!r && !le(t.look, e) && n({
		look: e,
		turn: t.turn + 1
	}), r) return /* @__PURE__ */ (0, S.jsx)(S.Fragment, { children: e.map((e, t) => /* @__PURE__ */ (0, S.jsx)(k, { children: e }, t)) });
	if (t.turn === 0 || e == null || typeof e == "boolean") return /* @__PURE__ */ (0, S.jsx)(S.Fragment, { children: e });
	if (typeof e == "string" || typeof e == "number") {
		let n = String(e);
		return /* @__PURE__ */ (0, S.jsxs)(S.Fragment, { children: [/* @__PURE__ */ (0, S.jsx)("span", {
			"aria-hidden": !0,
			children: Array.from(n, (e, t) => /* @__PURE__ */ (0, S.jsx)("span", {
				"data-glass-letter": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		}, t.turn), /* @__PURE__ */ (0, S.jsx)("span", {
			className: "sr-only",
			children: n
		})] });
	}
	return /* @__PURE__ */ (0, S.jsx)("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children: e
	}, t.turn);
}
var A = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none";
function j({ word: e, shown: t, keep: n = !1, children: r }) {
	let i = (0, x.useRef)(null), a = (0, x.useRef)(null), [o, s] = (0, x.useState)();
	if ((0, x.useLayoutEffect)(() => {
		let e = i.current, t = a.current;
		if (!e) return;
		let n = () => {
			let n = parseFloat(getComputedStyle(e).width), r = t ? parseFloat(getComputedStyle(t).width) : 0;
			n > 0 && (r > 0 || !t) && s((e) => e && e.word === n && e.icon === r ? e : {
				word: n,
				icon: r
			});
		};
		n();
		let r = new ResizeObserver(n);
		return r.observe(e), t && r.observe(t), () => r.disconnect();
	}, [n]), n) {
		let n = `max(var(--glass-open, 0), ${+!!t})`;
		return /* @__PURE__ */ (0, S.jsxs)("span", {
			className: "inline-flex items-center",
			children: [r, /* @__PURE__ */ (0, S.jsx)("span", {
				"aria-hidden": !t,
				className: `block overflow-hidden transition-[width,opacity] ${A}`,
				style: o ? {
					width: `calc(${o.word}px * ${n})`,
					opacity: n
				} : {
					maxWidth: `calc(999px * ${n})`,
					opacity: n
				},
				children: /* @__PURE__ */ (0, S.jsx)("span", {
					ref: i,
					className: "block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap",
					children: e
				})
			})]
		});
	}
	let c = o || t ? "" : "w-0", l = `col-start-1 row-start-1 transition-opacity ${A}`;
	return /* @__PURE__ */ (0, S.jsxs)("span", {
		className: `relative grid items-center overflow-hidden transition-[width] ${A}`,
		style: { width: o && (t ? o.word : o.icon) },
		children: [/* @__PURE__ */ (0, S.jsx)("span", {
			"aria-hidden": !t,
			className: `block ${l} ${c}`,
			style: { opacity: +!!t },
			children: /* @__PURE__ */ (0, S.jsx)("span", {
				ref: i,
				className: "block w-max whitespace-nowrap",
				children: e
			})
		}), /* @__PURE__ */ (0, S.jsx)("span", {
			ref: a,
			"aria-hidden": t,
			className: `flex w-max items-center justify-self-start ${l}`,
			style: { opacity: +!t },
			children: r
		})]
	});
}
function ue() {
	return /* @__PURE__ */ (0, S.jsx)("style", {
		href: "liquid-glass",
		precedence: "default",
		children: ce
	});
}
function M({ material: e = "clear", droplet: t = "none", tint: n = .6, blur: r = 0, backdrop: p, live: y = !1, slack: b = 0, except: re, trigger: ce, disabled: le = !1, swell: k = !0, pulse: A, pulseHold: j, pull: M = !0, restHeight: de, optics: N }) {
	let P = (0, x.useRef)(null), fe = (0, x.useRef)(t);
	fe.current = t;
	let pe = Math.max(0, typeof b == "number" ? b : b.x ?? 0), me = Math.max(0, typeof b == "number" ? b : b.y ?? 0), he = typeof b == "object" && !!b.fixedWidth, ge = (0, x.useRef)({
		tint: n,
		blur: r,
		optics: N,
		restHeight: de
	});
	ge.current = {
		tint: n,
		blur: r,
		optics: N,
		restHeight: de
	};
	let _e = (0, x.useRef)(null);
	(0, x.useEffect)(() => _e.current?.(), [
		t,
		n,
		r,
		N,
		de
	]);
	let ve = (0, x.useRef)(null), F = (0, x.useRef)(j);
	F.current = j;
	let ye = (0, x.useRef)(null), I = (0, x.useRef)(t);
	(0, x.useEffect)(() => {
		let e = I.current;
		I.current = t, e !== t && e !== "none" && t !== "none" && ye.current?.();
	}, [t]);
	let L = (0, x.useRef)(A);
	return (0, x.useEffect)(() => {
		Object.is(L.current, A) || (L.current = A, ve.current?.());
	}, [A]), (0, x.useEffect)(() => {
		let t = P.current, n = t?.parentElement, r = t?.getContext("2d"), b = le ? null : c();
		if (!t || !n || !r || !b) return;
		let x = e === "clear", S = 0, A = 0, j = !1, ue = null, de = null, N = [
			1,
			1,
			1
		], I = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]], L = null, be = 1, xe = null, Se = !1, R = 1, Ce = !1, we = !1, Te = !1, Ee = !1, De = !1, z = {
			canvas: document.createElement("canvas"),
			ctx: null,
			key: "",
			at: 0,
			stale: !0,
			fill: "",
			size: "",
			lx: 0,
			ly: 0,
			sx: 0,
			sy: 0,
			pinned: [],
			painted: [],
			pins: [],
			rigid: !1,
			ex: 0,
			ey: 0,
			a: 1,
			d: 1,
			e: 0,
			f: 0,
			box: {
				left: 0,
				top: 0,
				right: 0,
				bottom: 0
			},
			read: "",
			scrolled: !1,
			timer: 0,
			near: void 0
		}, Oe = {
			x: 0,
			v: 0
		}, B = {
			x: 0,
			v: 0
		}, V = {
			x: 0,
			v: 0
		}, ke = {
			x: 1,
			v: 0
		}, H = {
			x: 0,
			v: 0
		}, U = [], Ae = [], je = (e, t, n, r) => {
			let i = `${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;
			if (Ae[e] === i) return;
			Ae[e] = i;
			let a = U[e].el.style;
			a.setProperty("--glass-drop-x", `${t.toFixed(1)}px`), a.setProperty("--glass-drop-size", n.toFixed(3)), a.setProperty("--glass-drop-out", r.toFixed(3));
		}, Me = 0, Ne = 0, Pe = [], Fe = 0, Ie = 0, W = 0, Le = !1, G = () => {
			Le = !1, Ee ? (B.v += D.x, V.v += D.y) : W = te;
		}, K = 0, q = 0, J = "", Re = "", ze = "", Be = (e) => {
			J !== e && (J = e, e ? n.style.setProperty("--glass-bend", e) : n.style.removeProperty("--glass-bend"));
		}, Ve = () => 1 + 12 / Math.max(S, 1), Y = {
			canvas: t,
			ctx: r,
			dirty: !0,
			visible: !1,
			button: k,
			pull: M && k,
			grow: 1,
			step: (e, t) => {
				if (t) {
					Oe.x = B.x = V.x = Oe.v = B.v = V.v = 0, H.x = j && fe.current === "apart" ? 1 : 0, H.v = 0;
					for (let e of Pe) e.x = H.x, e.v = 0;
					return Fe = +!H.x, q = +!!Ee, Ie = W = K = 0, Le = !1, Be(""), ke.x = 1, Y.grow = 1, R !== 1 && (Y.dirty = !0), R = 1, !1;
				}
				let n = Ie > 0;
				Ie = Math.max(0, Ie - e);
				let r = W > 0;
				W = Math.max(0, W - e);
				let i = Ee || n || r ? 1 : 0, a = Te || k && Y.held === !0 || n, o = a ? Math.min(C, Ve()) : i ? Math.min(w, Ve()) : 1, c = s(Oe, +!!a, m.press, e), l = s(B, i, m.hoverX, e), u = s(V, i, m.hoverY, e), d = s(ke, o, m.press, e), p = fe.current === "apart" && Y.visible && !Te, g = U.length > 0, _ = j ? s(H, +!!p, g ? p ? m.budBody : m.budIn : p ? m.dropletOut : m.dropletIn, e) : !1;
				Ne = g && p ? Ne + e : 0;
				for (let t = 0; t < U.length; t++) {
					let n = p && Ne >= h.wait + (t ? h.lead + (t - 1) * h.stagger : 0);
					(s(Pe[t] ??= {
						x: 0,
						v: 0
					}, +!!n, n ? m.budOut : m.budIn, e) || p && !n) && (_ = !0);
				}
				Fe = f(Fe + (p ? -1 : 1) * e * 12), Le && (p || H.x < E) && G(), K = f(K + (+!!n - K) * Math.min(1, e * (n ? O.in : O.out))), !n && K < .004 && (K = 0), q = f(q + (i - q) * Math.min(1, e * (i > q ? O.even : O.back)));
				let v = K * O.amount * 2 * ee;
				Be(K ? `${(1 + v * (B.x - q) * A / Math.max(S, 1)).toFixed(4)} ${(1 + v * (V.x - q)).toFixed(4)}` : ""), Y.grow = ke.x;
				let b = 1 - R > .004;
				return R = b ? R + (1 - R) * Math.min(1, e * 14) : 1, c || l || u || d || _ || n || r || Le || K > 0 || b || x && y && Y.visible;
			},
			lens: (e) => {
				if (e) {
					S = n.offsetWidth, A = n.offsetHeight;
					let e = getComputedStyle(n), t = (e) => e.endsWith("%") ? Math.min(S, A) * parseFloat(e) / 100 : parseFloat(e) || 0, r = t(e.borderTopLeftRadius);
					ue = r >= Math.min(S, A) / 2 - .5 ? null : r;
					let i = [
						r,
						t(e.borderTopRightRadius),
						t(e.borderBottomRightRadius),
						t(e.borderBottomLeftRadius)
					];
					de = ue !== null && i.some((e) => Math.abs(e - r) > .01) ? i : null;
					let a = j, s = fe.current === "none" ? [] : [...n.children].filter((e) => e.hasAttribute("data-glass-drop"));
					j = s.length > 0, U = s.length > 1 ? s.map((e) => ({
						x: e.offsetLeft + n.clientLeft + e.offsetWidth / 2 - S / 2,
						y: e.offsetTop + n.clientTop + e.offsetHeight / 2 - A / 2,
						r: e.offsetWidth / 2,
						el: e
					})).sort((e, t) => e.x - t.x).slice(0, 4) : [], Ae.length = 0, Me = U.length ? Math.max(0, S / 2 - (U[0].x - U[0].r - Math.max(0, U[1].x - U[1].r - U[0].x - U[0].r))) : 0, j !== a && b.wake();
					let c = b.resolveColor(o(n.parentElement));
					if (N = [
						c[0],
						c[1],
						c[2]
					], x) {
						let e = ge.current.optics, t = .2126 * N[0] + .7152 * N[1] + .0722 * N[2], r = e?.tintColor || getComputedStyle(n).getPropertyValue("--glass-tint").trim() || (t > .5 ? "" : e?.dark?.tintColor ?? ""), i = r ? b.resolveColor(r) : null, a = i ? [
							i[0],
							i[1],
							i[2]
						] : t > .5 ? [
							1,
							1,
							1
						] : [
							0,
							0,
							0
						], o = .2126 * a[0] + .7152 * a[1] + .0722 * a[2] > .5 ? "light" : "dark";
						n.dataset.glassTone !== o && (n.dataset.glassTone = o), Se = o === "dark", I = [a, a];
						let s = Se ? {
							...e,
							...e?.dark
						} : e, c = s?.borderColor && (s.borderAlpha ?? 0) > 0 ? b.resolveColor(s.borderColor) : null;
						L = c ? [[
							c[0],
							c[1],
							c[2]
						], [
							c[0],
							c[1],
							c[2]
						]] : null, be = c ? f((s?.borderAlpha ?? 0) * c[3]) : 1;
						let l = (s?.outlineAlpha ?? 0) > 0 ? b.resolveColor(s?.outlineColor || "#000000") : null;
						xe = l ? {
							color: [
								l[0],
								l[1],
								l[2]
							],
							alpha: f((s?.outlineAlpha ?? 0) * l[3])
						} : null, R = 1, we = !0;
					} else {
						let e = "glassReady" in n.dataset, t = n.style.transition;
						n.style.transition = "none", e && delete n.dataset.glassReady;
						let r = getComputedStyle(n), i = b.resolveColor(r.backgroundColor), a = r.borderTopStyle === "solid" && parseFloat(r.borderTopWidth) || 0, o = b.resolveColor(r.borderTopColor), s = r.backgroundImage !== "none" || r.borderTopStyle !== "solid" && r.borderTopStyle !== "none";
						e && (n.dataset.glassReady = "", getComputedStyle(n).backgroundColor), n.style.transition = t;
						let c = v(N, [
							i[0],
							i[1],
							i[2]
						], i[3]), l = a > 0 && o[3] > .02 ? v(c, [
							o[0],
							o[1],
							o[2]
						], o[3]) : null;
						Ce = s || i[3] < .02 && !l;
						let u = we ? v(I[0], I[1], R) : c, d = we && L ? v(L[0], L[1], R) : l ?? c, f = we && (u.some((e, t) => Math.abs(e - c[t]) > .004) || !!L != !!l);
						I = [u, c], L = l ? [d, l] : null, R = +!f, we = !0, f && b.wake();
					}
				}
				if (S < 2 || A < 2) return null;
				if (Ce) return De && (De = !1, delete n.dataset.glassReady), null;
				let r = f(Oe.x, -.12, 1.15), s = Math.max(.5, ke.x), c = g(1, Math.min(C, Ve()), r) / s, m = A * ee / s, w = U.length > 0, T = j ? f(H.x, 0, w ? 1.2 : 1.06) : 0, te = w ? Me * T : A * 1.25 * T, E = Math.max(1, ge.current.restHeight ?? A), D = A / 2 * c + m * V.x, O = (S / 2 - A / 2) * c + m * g(B.x - V.x, B.x * .5, _(0, .15, T)), ce = w ? Math.ceil((U[U.length - 1].x - (S / 2 - Me)) * h.overshoot) + 2 : 0, le = Math.max(S / 2 * c + m * B.x, !w && T > .001 ? O + D : 0), M = Y.pulled?.sx ?? 1, P = Y.pulled?.sy ?? 1, _e = M === 1 && P === 1 ? 0 : Math.max(S, A) <= u.smallUntil ? u.smallStretchMax : u.stretchMax, ve = k ? Math.ceil(d(A) / 4) + 3 : 0, F = ge.current.optics, ye = (F?.shadow ?? 1) > 0, Te = (k ? 34 : 20.4) * Math.max(.05, F?.shadowSoftness ?? 1) * 1.5, Ee = ((k ? 22 : 11) * Math.max(0, F?.shadowOffset ?? 1) * 1.6 + Te) / 120, Ne = ye && (F?.shadowSoftness ?? 1) > 1 ? Math.ceil(E * Te / 120) + 8 : 0, Ie = F?.bendMode === "bezel" ? F.bendDepth === void 0 ? Math.min(.3 * Math.min(S, A), 36) : f(F.bendDepth) * Math.min(S, A) / 2 : 0, W = Ie > 0 ? {
					depth: Ie,
					bend: (F?.refraction ?? 2) * .5 * Ie,
					zoom: F?.zoom,
					split: .2 * Math.max(0, F?.dispersion ?? .6),
					shine: F?.rimShine
				} : void 0, Le = W && W.bend < 0 ? Math.ceil(-W.bend) + 2 : 0, G = Math.max(8, Math.ceil(le * (1 + _e) - S / 2 + 2), ve, ce, Ne, Le), K = Math.max(10, Math.ceil(D * (1 + _e) - A / 2 + 2), ve, Math.ceil(Ne / 3), Le), q = Math.max(ye ? Math.round(E * Math.max(.8, Ee + .08) + 4) + (Ne ? 8 : 0) : K, Le), J = K + (pe > 0 || me > 0 ? (oe - (Math.ceil(A) + K + q) % oe) % oe : 0), Be = pe > 0 && !he ? (se - (Math.ceil(S) + 2 * G) % se) % se : 0, He = `${G + S / 2}px ${J + A / 2}px`, Ue = M === 1 && P === 1 ? "" : `${(1 / M).toFixed(6)} ${(1 / P).toFixed(6)}`;
				(Ue !== Re || Ue && He !== ze) && (t.style.transformOrigin = ze = He, t.style.scale = Re = Ue);
				let We = n.getBoundingClientRect(), Z = f(Oe.x), Ge = E / 120, Ke = g(50.4, 62, Z), Q = ue === null ? 999 : ue * (D / (A / 2)), qe = de ? de.map((e) => e * (D / (A / 2))) : void 0, { tint: Je, blur: Ye, optics: $ } = ge.current, Xe = Math.max(f($?.light ?? 1, 0, 3), 1e-4), Ze = A * .34 * P * _(0, .15, T) * (1 - _(.8, 1, T)), Qe = Math.hypot(D * P, te * c * M / 2) - D * P, $e = w ? U.flatMap((e, t) => {
					let n = Math.min(Pe[t]?.x ?? 0, 1 + h.overshoot), r = g(h.seed, 1, _(0, Math.min(1, h.grown + t * h.grownStep), n)), i = g(g(U[0].x, e.x, f(h.from)), e.x, n);
					if (je(t, i - e.x, r, f(n)), n <= .001) return [];
					let a = E * h.softness * _(0, .15, n) * (1 - _(.8, 1, n));
					return [{
						x: i,
						y: e.y,
						r: e.r * r,
						k: a * (1 - .6 * Fe)
					}];
				}) : void 0;
				return {
					left: -G - n.clientLeft,
					top: -J - n.clientTop,
					width: S + 2 * G + Be,
					height: A + J + q,
					unit: Ge,
					cx: G + S / 2,
					cy: J + A / 2,
					hx: ((S / 2 - te / 2) * c + m * B.x) * M,
					hy: D * P,
					radius: Q,
					corners: qe,
					bodyX: -te / 2 * c * M,
					droplets: $e,
					droplet: !w && T > .001 ? {
						x: O * M,
						r: D * P,
						k: g(Ze, Math.min(Ze, 4 * Qe), Fe)
					} : void 0,
					bevel: (ue === null ? Ke : Math.min(Ke, Q / Ge * 1.2)) * Math.max(.05, $?.bevel ?? 1),
					band: ue === null || j ? void 0 : Ke * .35 * Math.max(.05, $?.bendDepth ?? 1),
					shadow: .12 * g(.55, 1, Z) * Math.max(0, $?.shadow ?? 1) / Xe,
					shadowSoftness: 34 * g(.6, 1, Z) * Math.max(.05, $?.shadowSoftness ?? 1),
					shadowOffset: 22 * g(.5, 1, Z) * Math.max(0, $?.shadowOffset ?? 1),
					shadowFlush: $?.shadowFlush,
					strength: Xe,
					tune: $ && {
						rim: $.rim,
						rimWidth: $.rimWidth,
						fresnel: $.fresnel,
						inner: $.inner,
						reflection: $.reflection,
						caustic: $.caustic,
						mirror: $.mirror,
						bendCurve: $.bendCurve,
						bendDepth: $.bendDepth,
						saturation: $.saturation,
						frostEdge: $.frostEdge
					},
					color: v(I[0], I[1], R),
					border: L ? v(L[0], L[1], R) : void 0,
					borderAlpha: x ? be : void 0,
					borderWidth: x ? $?.borderWidth : void 0,
					outline: x && xe ? {
						...xe,
						width: Math.max(0, $?.outlineWidth ?? 1)
					} : void 0,
					surface: N,
					edgeClear: .2,
					cursorLight: $?.cursorLight ?? !0,
					pointerLight: !0,
					reflection: x ? {
						height: E,
						live: y,
						paint: (e, t) => {
							let r = n.getBoundingClientRect(), i = {
								left: r.left + (r.width - S) / 2 - G,
								top: r.top + (r.height - A) / 2 - J,
								width: S + 2 * G + Be,
								height: A + J + q
							};
							a(e, (p ? n.closest(p) : null) ?? document.body, i, t, {
								skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!re && e.matches(re),
								onStale: X
							});
						}
					} : void 0,
					refraction: x ? {
						paint: (e) => {
							e.translate(G, J);
							let t = l(N), r = t !== z.fill;
							z.fill = t, e.fillStyle = t, e.fillRect(-G, -J, S + 2 * G + Be, A + J + q);
							let a = (p ? n.closest(p) : null) ?? document.body, o = n.getBoundingClientRect(), s = o.left + (o.width - S) / 2, c = o.top + (o.height - A) / 2, u = e.canvas, d = `${u.width}:${u.height}:${Math.round(s * 2)}:${Math.round(c * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, f = performance.now();
							z.ctx ||= z.canvas.getContext("2d");
							let m = {
								left: s - G,
								top: c - J,
								right: s + S + G,
								bottom: c + A + q
							}, h = s - z.lx + scrollX - z.sx, g = c - z.ly + scrollY - z.sy, _ = z.pinned.filter((e) => {
								let t = e.getBoundingClientRect();
								return t.width > 0 && t.height > 0 && t.right > m.left && t.left < m.right && t.bottom > m.top && t.top < m.bottom;
							}), v = scrollX === z.sx && scrollY === z.sy ? _.every((e) => z.painted.includes(e)) : z.rigid && !_.length && !z.pins.some((e) => e.right > h - G && e.left < h + S + G && e.bottom > g - J && e.top < g + A + q), x = !y && v && z.size === `${u.width}:${u.height}` && Math.abs(h) < .05 && Math.abs(g) < .05, C = e.getTransform(), w = d !== z.key, ee = !y && z.ex + z.ey > 0 && v && C.a === z.a && C.d === z.d && h - G > z.box.left - .05 && g - J > z.box.top - .05 && h + S + G < z.box.right + .05 && g + A + q < z.box.bottom + .05, T = z.scrolled;
							z.scrolled = !1, z.near !== Y.near && (z.near = Y.near, z.stale = !0);
							let te = f - z.at > (y ? 12 : 120), E = x && T, D = !!z.ctx && (z.stale || (ee ? r : w && !x || te && !E));
							if (clearTimeout(z.timer), z.timer = 0, z.ctx && D) {
								z.stale = !1, z.key = d, z.at = f, z.size = `${u.width}:${u.height}`, z.lx = s, z.ly = c, z.sx = scrollX, z.sy = scrollY;
								let e = y ? 0 : pe, t = y ? 0 : me, r = Math.round(e * C.a), o = Math.round(t * C.d);
								z.ex = r, z.ey = o, z.a = C.a, z.d = C.d, z.e = C.e, z.f = C.f, z.box = {
									left: -G - e,
									top: -J - t,
									right: S + G + e,
									bottom: A + q + t
								};
								let l = {
									left: m.left - e,
									top: m.top - t,
									right: m.right + e,
									bottom: m.bottom + t
								};
								(z.canvas.width !== u.width + 2 * r || z.canvas.height !== u.height + 2 * o) && (z.canvas.width = u.width + 2 * r, z.canvas.height = u.height + 2 * o);
								let p = z.ctx;
								p.setTransform(1, 0, 0, 1, 0, 0), p.clearRect(0, 0, z.canvas.width, z.canvas.height), p.setTransform(C.a, C.b, C.c, C.d, C.e + r, C.f + o);
								let h = {
									pinned: [],
									touched: !1,
									loose: !1
								};
								i(p, a, {
									origin: {
										left: s,
										top: c
									},
									region: l,
									pinnedIn: m,
									skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!Y.near?.includes(e) || !!re && e.matches(re),
									onStale: () => {
										z.stale = !0, Y.dirty = !0, b.wake();
									},
									found: h
								}), z.pinned = h.pinned, z.rigid = !h.loose, z.painted = [], z.pins = [];
								for (let e of h.touched ? h.pinned : []) {
									let t = e.getBoundingClientRect();
									t.width > 0 && t.height > 0 && t.right > m.left && t.left < m.right && t.bottom > m.top && t.top < m.bottom && (z.painted.push(e), z.pins.push({
										left: t.left - s,
										top: t.top - c,
										right: t.right - s,
										bottom: t.bottom - c
									}));
								}
							}
							e.save(), e.setTransform(1, 0, 0, 1, 0, 0);
							let O = ee && !D, oe = O ? -Math.round(z.ex + z.a * h + z.e - C.e) : -z.ex, se = O ? -Math.round(z.ey + z.d * g + z.f - C.f) : -z.ey;
							e.drawImage(z.canvas, oe, se), e.restore(), (O ? !x || !T && f - z.at > ne.after : E && te && !D) && ae((e) => z.timer = e, () => {
								z.stale = !0, Y.repaint = !0, b.wake();
							});
							let ce = `${u.width}:${u.height}:${oe}:${se}`, le = ce !== z.read;
							return z.read = ce, O && le && (ie = f), D || r || le;
						},
						refract: g(44, 37, Z) * Math.max(0, $?.refraction ?? 1),
						magnify: Math.max(0, $?.magnify ?? 0),
						dispersion: Math.max(0, $?.dispersion ?? .12),
						blurCenter: Math.max(0, $?.clearBlur ?? .35),
						blurEdge: Math.max(0, $?.clearBlurEdge ?? 2.2),
						frost: f(Se ? $?.dark?.tint ?? Je : Je),
						blur: Ye,
						blurMix: $?.frostMix,
						radial: $?.bendMode === "radial" ? .065 * Math.max(0, $?.refraction ?? 1) : void 0,
						bezel: W
					} : void 0,
					screenX: We.left + We.width / 2,
					screenY: We.top + We.height / 2,
					scale: We.width / Math.max(S * M, .001)
				};
			},
			drawn: () => {
				De || (De = !0, n.dataset.glassReady = "");
			},
			lost: () => {
				delete n.dataset.glassReady, Y.grow = 1;
			}
		}, He = () => n.matches(":disabled, [aria-disabled='true']"), X = () => {
			Y.dirty = !0, b.wake();
		};
		_e.current = X, ye.current = () => {
			k && !n.matches(":disabled") && (j && fe.current === "merged" && H.x >= E ? Le = !0 : G(), X());
		}, ve.current = () => {
			k && !n.matches(":disabled") && (Ee && (B.v += D.x, V.v += D.y), Ie = Math.max(0, F.current ?? te), b.light(Y), X());
		}, T.set(n, () => {
			b.light(Y), X();
		});
		let Ue = () => T.delete(n), We = () => {
			k && !He() && (Te = !0, b.wake());
		}, Z = () => {
			Te = !1, b.wake();
		}, Ge = (e) => {
			k && e.pointerType === "mouse" && !He() && (Ee = !0, X());
		}, Ke = () => {
			Te = !1, Ee = !1, X();
		}, Q = (ce ? n.closest(ce) : null) ?? n;
		Q !== n && (Y.pressArea = Q), Q.addEventListener("pointerdown", We), Q.addEventListener("pointerup", Z), Q.addEventListener("pointercancel", Z), Q.addEventListener("pointerenter", Ge), Q.addEventListener("pointerleave", Ke);
		let qe = new IntersectionObserver(([e]) => {
			Y.visible = e.isIntersecting, X();
		});
		qe.observe(n);
		let Je = new ResizeObserver(X);
		Je.observe(n), n.addEventListener("glass-measure", X);
		let Ye = new MutationObserver(X);
		Ye.observe(n, {
			childList: !0,
			attributes: !0,
			attributeFilter: [
				"class",
				"disabled",
				"aria-pressed",
				"aria-checked",
				"aria-selected",
				"aria-expanded",
				"data-state"
			]
		});
		let $ = (e) => {
			let r = e.target instanceof Element ? e.target : null;
			if (!r) z.scrolled = !0;
			else if (r.contains(n)) z.stale = !0;
			else {
				let e = r.getBoundingClientRect(), n = t.getBoundingClientRect();
				if (!(e.right > n.left && e.left < n.right && e.bottom > n.top && e.top < n.bottom)) return;
			}
			Y.repaint = !0, b.wake();
		};
		return x && addEventListener("scroll", $, {
			passive: !0,
			capture: !0
		}), b.add(Y), () => {
			b.remove(Y), clearTimeout(z.timer), r.clearRect(0, 0, t.width, t.height), qe.disconnect(), Je.disconnect(), n.removeEventListener("glass-measure", X), Ye.disconnect(), removeEventListener("scroll", $, { capture: !0 }), Q.removeEventListener("pointerdown", We), Q.removeEventListener("pointerup", Z), Q.removeEventListener("pointercancel", Z), Q.removeEventListener("pointerenter", Ge), Q.removeEventListener("pointerleave", Ke), delete n.dataset.glassReady, delete n.dataset.glassTone, n.style.removeProperty("--glass-bend");
			for (let e of U) for (let t of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) e.el.style.removeProperty(t);
			t.style.scale = "", _e.current = null, ve.current = null, ye.current = null, Ue();
		};
	}, [
		e,
		p,
		y,
		pe,
		me,
		he,
		re,
		ce,
		le,
		k,
		M
	]), /* @__PURE__ */ (0, S.jsxs)(S.Fragment, { children: [/* @__PURE__ */ (0, S.jsx)(ue, {}), /* @__PURE__ */ (0, S.jsx)("canvas", {
		ref: P,
		"aria-hidden": !0,
		style: {
			position: "absolute",
			zIndex: -1,
			maxWidth: "none",
			pointerEvents: "none",
			width: 0,
			height: 0
		}
	})] });
}
export { k as a, ue as i, M as n, ae as o, j as r, b as s, A as t };
