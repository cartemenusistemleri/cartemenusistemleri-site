import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { n as r, t as i } from "./dom-snapshot-l-MGEeLN.js";
import { C as a, S as o, _ as s, a as c, b as l, c as u, f as d, h as f, i as p, l as m, m as h, n as g, p as _, r as v, s as y, u as b, v as x, w as S, x as C, y as ee } from "./engine-BdFdZUdL.js";
import { i as w, s as T } from "./glass-layer-KeBB3ALq.js";
import { A as E } from "./use-primitive-pI7agA-m.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/bound-keys.js
var D = /* @__PURE__ */ new WeakMap();
function O(e, t) {
	let n = D.get(e);
	if (n) {
		n.push(t);
		return;
	}
	let r = [t];
	D.set(e, r), E(() => {
		D.delete(e);
		let t = {};
		for (let e of r) e(t);
		e.set(t);
	});
}
function k(e, t, n) {
	let r = (n) => O(e, (r) => {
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
function A(e, t, { now: n = !1 } = {}) {
	let r = (r) => n ? e.set({ [t]: r }) : O(e, (e) => e[t] = r);
	return r(!0), () => r(!1);
}
function te(e, t) {
	O(e, (n) => {
		n[t] === void 0 && e.get()[t] === null && (n[t] = !1);
	});
}
// src/components/liquid-glass/glass-popup.tsx
var j = /* @__PURE__ */ e(t(), 1), M = n(), ne = 120, re = .6, N = {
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
}, ie = .92, P = {
	alpha: .08,
	darkAlpha: .79,
	width: .3
}, F = {
	tint: N.tint,
	blur: N.blur,
	optics: {
		borderColor: "#000000",
		borderAlpha: P.alpha,
		borderWidth: P.width,
		frostMix: N.frostMix,
		frostEdge: N.frostEdge,
		saturation: N.saturation,
		bendDepth: N.bendDepth,
		bendCurve: N.bendCurve,
		dark: {
			tintColor: "#000000",
			borderColor: "#ffffff",
			borderAlpha: P.darkAlpha
		}
	}
}, ae = 16, oe = 1, se = 28, ce = 56, I = p, le = ":is([role=option],[role=menuitem],[data-glass-item])", ue = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", de = ":is([role=listbox],[role=menu],[data-glass-list])", fe = .07, pe = [
	"--glass-ride-x",
	"--glass-ride-y",
	"--glass-zoom",
	"--glass-clip",
	"--glass-soft"
], me = {
	omega: 28,
	zeta: 1
}, he = {
	omega: 16,
	zeta: 1
}, ge = .3, _e = 1.08, ve = 1.04, ye = .08, be = .16, xe = .7, Se = {
	lift: .55,
	bloom: 7,
	alpha: .65
}, L = {
	duration: .4,
	gap: .01,
	blur: 10
}, Ce = 1.06, R = 2, we = (e, t) => e * (window.devicePixelRatio || 1) >= R ? `blur(${e.toFixed(t)}px)` : "";
function Te(e, t, n, r, i) {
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
var z = `
${h}
${[...pe, "--glass-list-lit"].map((e) => `@property ${e}{syntax:'*';inherits:false}`).join("\n")}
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
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${L.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${L.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${L.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`, Ee = () => ({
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
function B(e, t, n) {
	let p, h = () => S(p) === "quick", w = t === "morph", E = t === "grow", D = n === "bottom" ? -1 : 1, O = null, k = null, A = null, te = null, j = null, M = null, F = {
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
	}, B = {
		x: 0,
		v: 0
	}, De = 0, V = {
		x: 0,
		v: 0
	}, Oe = 0, H = !1, ke = {
		x: 0,
		v: 0
	}, Ae = {
		x: 0,
		v: 0
	}, je = {
		x: 0,
		v: 0
	}, Me = {
		x: 1,
		v: 0
	}, U = {
		x: 0,
		v: 0
	}, Ne = {
		x: 0,
		v: 0
	}, Pe = {
		x: 0,
		y: 0
	}, Fe = 0, Ie = !1, Le = !1, Re = "", ze = (e) => {
		Re !== e && (Re = e, k && (e ? k.dataset.glassLabel = e : delete k.dataset.glassLabel));
	}, Be = 0, Ve = (e, t) => 1 - C(2, 2.4, e / Math.max(t, 1)), He = () => {
		let e = w ? m : g, t = w ? b : v;
		if (Be <= 0) return e;
		if (Be >= 1) return t;
		let n = { ...e };
		for (let r of Object.keys(n)) n[r] = x(e[r], t[r], Be);
		return n;
	}, Ue = 0, We = !1, Ge = !1, Ke = !1, qe = !1, Je = 0, Ye = !0, W = !1, Xe = !1, Ze = !1, G = !1, Qe = !1, K = [], $e = 0, q = null, et = !1, tt = !1, J = 1, nt = [
		1,
		1,
		1
	], rt = [
		1,
		1,
		1
	], it = re, at = N.tint, ot = [
		1,
		1,
		1
	], st = !0, ct = 24, Y = () => !!A && A.hasAttribute("data-open") && !A.hasAttribute("data-ending-style"), lt = () => te?.getAnimations().forEach((e) => e.finish()), X = 0, Z = 0, ut = -1, dt = -1, ft = (e, t, n, r) => {
		if (!A) return !1;
		if (E) {
			let r = n ? e : C(y.contentFrom, Math.max(y.contentTo, y.contentFrom + .01), f(F.x));
			Z = !n && !e ? Math.min(r, Math.max(0, Z - t / Math.max(y.closeFade, .01))) : r, X = Z > 0 ? 99 : 0;
		} else if (w) {
			let r = n ? e : C(0, Math.max(u.contentFade, .01), f(B.x));
			Z = !n && !e && u.closeSoft > .5 ? Math.min(r, Math.max(0, Z - t / Math.max(u.closeFade, .01))) : r, X = Z > 0 ? 99 : 0;
		} else r === void 0 ? n ? (X = e ? 99 : 0, Z = e) : e ? (Z = 1, F.x > I.itemsAt && (X = Math.min(X + t, 99))) : (Z = Math.max(0, Z - t / fe), Z || (X = 0)) : (X = r, Z = Math.max(0, Z - t / fe));
		let i = A.style, a = (e, t) => {
			i.getPropertyValue(e) !== t && i.setProperty(e, t);
		}, o = A.querySelectorAll(le), s = o.length;
		if (X === 0) ut = -1;
		else if (ut < 0 || s !== dt) {
			ut = 0, dt = s;
			for (let e of o) ut = Math.max(ut, parseFloat(e.style.getPropertyValue("--glass-i") || getComputedStyle(e).getPropertyValue("--glass-i")) || 0);
		}
		let c = Math.max(I.itemsFade, .01);
		a("--glass-items", (ut < 0 ? X : Math.min(X, Math.max(ut, s) * I.itemsGap + c)).toFixed(3)), a("--glass-out", Z.toFixed(3)), a("--glass-gap", String(I.itemsGap)), a("--glass-fade", String(c));
		let l = !w && !E && (!!e || r !== void 0) && X < s * I.itemsGap + I.itemsFade;
		return l !== "glassArriving" in A.dataset && (l ? A.dataset.glassArriving = "" : delete A.dataset.glassArriving), w || E ? !1 : e ? l : Z > 0;
	}, pt = /* @__PURE__ */ new WeakMap(), mt = (e, t, n) => {
		let r = pt.get(e);
		r || pt.set(e, r = {}), r[t] !== n && (r[t] = n, e.style.setProperty(t, n));
	}, ht = null, gt = () => ht?.isConnected && A?.contains(ht) ? ht : ht = A?.querySelector(de) ?? null, _t = () => {
		let e = A?.getBoundingClientRect();
		return e && e.width > 2 && e.height > 2 ? e : null;
	}, Q = !1, vt = () => {
		if (!w || !k || u.closeSoft > .5) return;
		let e = _t(), t = k.getBoundingClientRect(), n = e ? e.top + e.height / 2 - (t.top + t.height / 2) : 0;
		R.x = 0, R.v = (n < -4 ? 1 : -1) * u.kick * u.closeKick / Math.max(u.weight, .1), Q = R.v !== 0;
	}, $ = () => {
		j && (j.dirty = !0), M && (M.dirty = !0), O?.wake();
	}, yt = (e, t, n = 1, r = !1, i = !r && !Y()) => {
		if (!k || E && r) return;
		E && (i = !1);
		let a = k.getBoundingClientRect();
		U.x < .08 && (Ne.x = Ne.v = 0);
		let o = r ? 1e400 : .5;
		Pe.x = e === void 0 ? 0 : f(e - (a.left + a.width / 2), -a.width * o, a.width * o), Pe.y = t === void 0 ? 0 : f(t - (a.top + a.height / 2), -a.height * o, a.height * o), Be = Ve(k.offsetWidth, k.offsetHeight);
		let s = He();
		Ue = Math.min(Math.max(U.x, 0) + n * (r ? s.select : 1), s.stack), Ie = i, Le = r, Fe = s.hold;
	}, bt = (e) => {
		let t = Ie && Y(), n = He(), r = t ? F.x < n.coverUntil : Ge || j?.held === !0 || Fe > 0;
		Fe = Math.max(0, Fe - e);
		let i = o(U, r ? Ue : 0, {
			omega: r ? n.riseSpeed : t ? n.coverFadeSpeed : n.fadeSpeed,
			zeta: 1
		}, e), a = o(Ne, r || U.x > .004 ? 1 : 0, {
			omega: n.spreadSpeed,
			zeta: 1
		}, e);
		return Fe > 0 || i || a && U.x > .004;
	}, xt = () => 1 + 12 / Math.max(k?.offsetWidth ?? 1, 1), St = (e, t) => {
		if (!k) return !1;
		let n = !Y() && F.x < .004;
		if (t) return ke.x = Ae.x = je.x = ke.v = Ae.v = je.v = Me.v = 0, Me.x = 1, U.x = U.v = Ne.x = Ne.v = Fe = 0, j && (j.grow = 1), Je = 0, Ye = n, ze(""), !1;
		n && !Ye && (w && u.closeSoft > .5 || (Je = be), w && u.closeSoft <= .5 && U.x < xe && yt(void 0, void 0, xe - Math.max(U.x, 0), !1, !1), w && ze("in")), n || ze(""), Ye = n;
		let r = Je > 0;
		Je = Math.max(0, Je - e);
		let i = (We || r) && n ? 1 : 0;
		j && (j.pull = n);
		let a = (Ge || j?.held === !0) && n, s = a ? Math.min(_e, xt()) : i ? Math.min(ve, xt()) : 1, c = o(ke, +!!a, _.press, e), l = o(Ae, i, _.hoverX, e), d = o(je, i, _.hoverY, e), f = o(Me, s, _.press, e);
		j && (j.grow = Me.x);
		let p = bt(e);
		return c || l || d || f || p || r;
	}, Ct = () => ({
		frost: at,
		blur: N.blur,
		bendCurve: N.bendCurve,
		bendDepth: N.bendDepth,
		borderAlpha: st ? P.alpha : P.darkAlpha,
		borderWidth: P.width,
		color: ot,
		saturation: N.saturation,
		borderShade: +!st
	}), wt = () => {
		if (!k) return null;
		let e = k.getBoundingClientRect(), t = Math.max(.5, Number(Me.x.toFixed(4))), n = {
			x: j?.pulled?.sx ?? 1,
			y: j?.pulled?.sy ?? 1
		}, r = t === 1 && n.x === 1 && n.y === 1 ? e : new DOMRect(e.left + (e.width - k.offsetWidth) / 2, e.top + (e.height - k.offsetHeight) / 2, k.offsetWidth, k.offsetHeight);
		if (r.width < 2 || r.height < 2) return null;
		Be = Ve(r.width, r.height);
		let i = x(1, Math.min(_e, xt()), f(ke.x, -.12, 1.15)), a = r.height * ye, o = _t(), s = f(L.x, 0, 1.1), c = Math.round(R.x * 128) / 128, l = w ? 0 : c;
		o && (J = o.top < r.top ? -1 : 1);
		let d = o ? s * C(0, .6, f(F.x)) : 0, p = {
			cx: r.left + r.width / 2,
			cy: r.top + r.height / 2 + J * (I.triggerSag * d - I.triggerJolt * l) + (w ? D * u.throw * c : 0),
			hx: (r.width / 2 * i + a * Ae.x) * n.x - 1.5 * d + 3.2 * l,
			hy: (r.height / 2 * i + a * je.x) * n.y + d - 2 * l
		}, m, h = 0;
		if (Xe = !1, o && !w && !E) {
			let e = f(F.x, -.04, 1.08), t = f(e), n = J < 0 ? r.top : r.bottom, i = J < 0 ? o.bottom : o.top, a = J < 0 ? o.top : o.bottom, c = J * I.panelJolt * l * C(0, .35, t), u = x(n - J * 6, i - J * I.neckPull * s, C(0, ge, t)) + c, d = x(n - J, a, e) + c * .5, g = x(r.width * .3, o.width / 2, e) * (1 - .012 * l), _ = Math.max(Math.abs(d - u) / 2, .5);
			h = C(0, 48, J * (d - n));
			let v = 1 - C(2, 2.4, r.width / r.height), y = Math.max(x(I.neckSoftness, I.smallNeckSoftness, v) * s * C(0, 90, J * (d - n)), .05);
			Xe = y > 2 * Math.max(J * (u - (p.cy + J * p.hy)), 0), m = {
				x: x(p.cx, o.left + o.width / 2, t) - p.cx,
				y: (u + d) / 2 - p.cy,
				hx: g,
				hy: _,
				r: Math.min(x(ct, ct * 1.8, s), g, _),
				k: y,
				neck: {
					x: 0,
					w: Math.max(r.width * x(.2, .6, f(s)), v * r.height * x(I.smallNeck, I.smallNeckWide, f(s)))
				},
				fade: {
					amount: f(I.smallEdgeFade) * v,
					reach: I.smallEdgeReach
				},
				material: Ct()
			};
		}
		let g;
		if (o && w && A) {
			let e = Math.abs(o.height - r.height) >= Math.abs(o.width - r.width), t = F.x, n = z.x, i = f(1 - u.pinch * (t - n), .5, 1.3), a = Math.max(x(x(Math.min(p.hx, p.hy), p.hx, f(u.seed)), o.width / 2, e ? n : t) * (e ? i : 1), 1), s = Math.max(x(p.hy, o.height / 2, e ? t : n) * (e ? 1 : i), 1), c = x(p.cx, o.left + o.width / 2, e ? n : t), l = x(p.cy, o.top + o.height / 2, e ? t : n) - D * u.drop * (f(t) - Math.min(V.x, f(t))), d = Math.min(x(Math.min(a, s), ct, C(Math.min(u.cornersFrom, .99), 1, f(B.x))), a, s), _ = gt();
			h = C(0, 48, 2 * Math.max(a - p.hx, s - p.hy)), m = {
				x: c - p.cx,
				y: l - p.cy,
				hx: a,
				hy: s,
				r: d,
				k: u.gooey > .5 ? Math.max(u.softness, .05) : .05,
				material: Ct()
			};
			let v = a / (o.width / 2), y = s / (o.height / 2), b = Math.sqrt(v * y);
			g = {
				cx: c,
				cy: l,
				hx: a,
				hy: s,
				r: d,
				zoomX: x(1, f(b * f(v / b, 1 / Ce, Ce), .1, 1.5), f(u.zoom)),
				zoomY: x(1, f(b * f(y / b, 1 / Ce, Ce), .1, 1.5), f(u.zoom)),
				list: _ && {
					L: o.left + A.clientLeft + _.offsetLeft,
					T: o.top + A.clientTop + _.offsetTop,
					W: _.offsetWidth,
					H: _.offsetHeight
				}
			};
		}
		let _;
		if (o && E && A) {
			let e = F.x, t = o.top >= r.bottom - .5 || o.bottom <= r.top + .5, n = o.left >= r.right - .5 || o.right <= r.left + .5, i = Math.abs(o.left + o.width / 2 - p.cx) / Math.max(o.width, 1), a = Math.abs(o.top + o.height / 2 - p.cy) / Math.max(o.height, 1), s = t === n ? a >= i : t, c = (t) => e >= 1 ? e : t ? 1 - (1 - Math.max(e, 0)) ** y.lead : Math.max(e, 0) ** y.follow, l = c(!s), u = c(s), d = Math.max(x(p.hx, o.width / 2, l), .5), g = Math.max(x(p.hy, o.height / 2, u), .5), v = x(p.cx, o.left + o.width / 2, l), b = x(p.cy, o.top + o.height / 2, u), S = Math.min(d, g), ee = f(e), w = x(Math.min(p.hx, p.hy), Math.min(ct, S), ee), T = Math.min(S, Math.max(w, 2 * y.round * S)), E = Math.min(S, x(w, T, 1 - C(y.roundFrom, Math.max(y.roundUntil, y.roundFrom + .01), ee))), D = gt();
			h = C(0, 48, 2 * Math.max(d - p.hx, g - p.hy)), m = {
				x: v - p.cx,
				y: b - p.cy,
				hx: d,
				hy: g,
				r: E,
				k: .05,
				material: Ct()
			}, _ = {
				cx: v,
				cy: b,
				hx: d,
				hy: g,
				r: E,
				list: D && {
					L: o.left + A.clientLeft + D.offsetLeft,
					T: o.top + A.clientTop + D.offsetTop,
					W: D.offsetWidth,
					H: D.offsetHeight
				}
			};
		}
		let v = f(F.x), b = o ? E ? C(y.frostFrom, Math.max(y.frostTo, y.frostFrom + .01), v) : w ? C(u.frostFrom, Math.max(u.frostTo, u.frostFrom + .01), f(B.x)) : (1 - C(0, .35, f(s))) * C(.35, .8, v) : 0, S = {
			y: p.cy - (r.top + r.height / 2),
			sx: 1 + (3.2 * l - 1.5 * d) / (r.width / 2),
			sy: 1 + (d - 2 * l) / (r.height / 2)
		}, ee = o ? .75 * J * I.panelJolt * l * C(0, .35, f(F.x)) : 0, T = He(), O = Ie && m && T.cover > 0 ? C(0, 1, v) : 0, te = f(Ne.x), M = w && Le && u.closeSoft > .5 && !Y(), ne = M ? 1 - C(0, 1, v) : 0, re = r.height * t * (Le ? T.selectReach + T.selectSpread * te : T.reach + T.spread * te), N = U.x > .004 ? {
			x: x(x(Pe.x, 0, ne), m?.x ?? 0, O),
			y: x(x(Pe.y - S.y, 0, ne), m?.y ?? 0, O),
			r: x(x(re, Math.min(re, r.height * t * u.closeGlowReach), ne), Math.max(re, 2 * T.cover * Math.hypot(m?.hx ?? 0, m?.hy ?? 0)), O),
			amount: Math.max(0, U.x) * T.amount * (Le && !M ? C(Math.min(T.selectLeave, .99), 1, v) : 1),
			blob: Ie || Le ? 1 : 0,
			spill: T.halo
		} : void 0, ie = {
			hostLeft: k.clientLeft,
			hostTop: k.clientTop,
			left: A?.clientLeft ?? 0,
			top: A?.clientTop ?? 0
		}, P = !!g && et && (v >= .004 || Y()), ae = window.devicePixelRatio || 1, oe = (e) => Math.round(e * ae) / ae, se = {
			left: oe(r.left),
			top: oe(r.top),
			right: oe(r.right),
			bottom: oe(r.bottom)
		}, ce = !!_ && b >= .999 && v >= y.labelTo;
		return {
			a: r,
			c: o,
			sc: t,
			stretch: n,
			seam: se,
			body: p,
			blob: m,
			t: v,
			card: b,
			out: h,
			sway: S,
			ride: ee,
			lit: N,
			edge: ie,
			morph: g,
			grow: _,
			onPanel: P,
			parted: E ? ce : w ? !!m && b >= .999 : b > 0 && !Xe
		};
	}, Tt = null, Et = !1, Dt = () => (Et || (Et = !0, Tt = wt(), queueMicrotask(() => Et = !1)), Tt), Ot = (e) => {
		let t = (e, t, n, r) => {
			e && (n === r ? e.style.removeProperty(t) : e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n));
		}, n = gt();
		if (t(k, "--glass-sway-y", `${e.sway.y.toFixed(2)}px`, "0.00px"), t(k, "--glass-sway-sx", e.sway.sx.toFixed(4), "1.0000"), t(k, "--glass-sway-sy", e.sway.sy.toFixed(4), "1.0000"), E) {
			let r = e.grow ? C(y.labelFrom, Math.max(y.labelTo, y.labelFrom + .01), e.t) : 0;
			k && r > 0 != "glassMorphing" in k.dataset && (r > 0 ? k.dataset.glassMorphing = "" : delete k.dataset.glassMorphing), t(k, "--glass-label", (1 - r).toFixed(3), "1.000"), t(k, "--glass-label-blur", `${(y.labelBlur * r).toFixed(2)}px`, "0.00px");
			let i = e.grow, a = i?.list, o = i && a ? [
				i.cy - i.hy - a.T,
				a.L + a.W - (i.cx + i.hx),
				a.T + a.H - (i.cy + i.hy),
				i.cx - i.hx - a.L
			] : null;
			t(n, "--glass-clip", i && o && Z > 0 && o.some((e) => e > .5) ? `inset(${o.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${i.r.toFixed(1)}px)` : "", ""), t(n, "--glass-soft", we(Z > 0 && Z < 1 ? y.contentBlur * (1 - Z) : 0, 1), "");
			return;
		}
		if (!w) return t(n, "--glass-ride-y", `${e.ride.toFixed(2)}px`, "0.00px");
		let r = C(0, u.labelOut, e.t);
		k && r > 0 != "glassMorphing" in k.dataset && (r > 0 ? k.dataset.glassMorphing = "" : delete k.dataset.glassMorphing), t(k, "--glass-label", (1 - r).toFixed(3), "1.000"), t(k, "--glass-label-blur", `${(u.labelBlur * r).toFixed(2)}px`, "0.00px");
		let i = e.morph, a = i?.list, o = (t, n) => {
			if (!e.lit) return "";
			let r = Math.hypot(t - e.lit.x, n - e.lit.y) / Math.max(e.lit.r, 1), i = e.lit.amount * Math.exp(-r * r);
			return i < .02 ? "" : `brightness(${(1 + i * Se.lift).toFixed(3)}) drop-shadow(0 0 ${(Se.bloom * Math.min(i, 1)).toFixed(1)}px rgb(255 255 255 / ${(Se.alpha * Math.min(i / 2, 1)).toFixed(3)}))`;
		};
		if (t(k, "--glass-lit", o(0, 0), ""), t(n, "--glass-list-lit", i && e.lit?.blob ? o(i.cx - e.body.cx, i.cy - e.body.cy) : "", ""), !i || !a || !e.c || Math.abs(F.x - 1) < .001 && Math.abs(z.x - 1) < .001 && B.x > .999 && V.x > .9995) {
			for (let e of pe) t(n, e, "", "");
			return;
		}
		let s = Te(i, (a.L + a.W / 2 - (e.c.left + e.c.width / 2)) * i.zoomX, (a.T + a.H / 2 - (e.c.top + e.c.height / 2)) * i.zoomY, a.W / 2 * i.zoomX, a.H / 2 * i.zoomY), c = i.zoomX * s, l = i.zoomY * s, d = a.L + a.W / 2, p = a.T + a.H / 2, m = i.cx + (d - (e.c.left + e.c.width / 2)) * c, h = i.cy + (p - (e.c.top + e.c.height / 2)) * l, g = [
			a.H / 2 + (i.cy - i.hy - h) / l,
			a.W / 2 - (i.cx + i.hx - m) / c,
			a.H / 2 - (i.cy + i.hy - h) / l,
			a.W / 2 + (i.cx - i.hx - m) / c
		], _ = u.contentBlur * (1 - C(0, 1, f(B.x)));
		t(n, "--glass-ride-x", `${(m - d).toFixed(2)}px`, ""), t(n, "--glass-ride-y", `${(h - p).toFixed(2)}px`, ""), t(n, "--glass-zoom", `${c.toFixed(4)} ${l.toFixed(4)}`, ""), t(n, "--glass-clip", `inset(${g.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / c).toFixed(1)}px / ${(i.r / l).toFixed(1)}px)`, ""), t(n, "--glass-soft", we(_, 2), "");
	}, kt = (e, t, n, i, a = 0) => {
		let o = t.a.height * t.sc / ne;
		return {
			width: e.W,
			height: e.H,
			unit: o,
			cx: t.body.cx - e.L,
			cy: t.body.cy - e.T,
			hx: t.body.hx,
			hy: t.body.hy,
			radius: 999,
			bodyX: 0,
			blob: t.blob,
			bevel: ne * .42,
			shadow: .12 * x(.55, 1, t.t),
			shadowSoftness: 34 * x(.6, 1, t.t),
			shadowOffset: 22 * x(.5, 1, t.t),
			strength: 1 - a,
			tune: {
				bendCurve: x(1.6, N.bendCurve, a),
				bendDepth: x(1, N.bendDepth, a),
				saturation: x(1, N.saturation, a),
				frostEdge: N.frostEdge,
				fresnel: 1 - a
			},
			color: a > 0 ? ee(rt, ot, a) : rt,
			border: a > 0 ? st ? [
				0,
				0,
				0
			] : [
				1,
				1,
				1
			] : void 0,
			borderAlpha: a > 0 ? a * (st ? P.alpha : P.darkAlpha) : void 0,
			borderWidth: a > 0 ? P.width : void 0,
			surface: nt,
			edgeClear: .2,
			cursorLight: a < .5,
			glow: t.lit && (t.blob && !t.parted && t.lit.blob ? {
				...t.lit,
				halo: {
					around: "blob",
					amount: t.out * t.lit.spill
				}
			} : t.lit),
			refraction: {
				paint: (t) => {
					let a = l(nt), o = a !== n.fill;
					n.fill = a, t.fillStyle = a, t.fillRect(0, 0, e.W, e.H);
					let s = t.canvas, c = `${s.width}:${s.height}:${e.L}:${e.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`, u = performance.now();
					n.ctx ||= n.canvas.getContext("2d");
					let d = {
						left: e.L,
						top: e.T,
						right: e.L + e.W,
						bottom: e.T + e.H
					}, f = n.rigid && n.size === `${s.width}:${s.height}` && Math.abs(e.L - n.left + scrollX - n.sx) < .05 && Math.abs(e.T - n.top + scrollY - n.sy) < .05 && !n.pinned.some((e) => {
						let t = e.getBoundingClientRect();
						return t.width > 0 && t.height > 0 && t.right > d.left && t.left < d.right && t.bottom > d.top && t.top < d.bottom;
					}), p = u - n.at > 120, m = f && n.scrolled;
					n.scrolled = !1;
					let h = !!n.ctx && (n.stale || c !== n.key && !f || !W && p && !m);
					if (clearTimeout(n.timer), n.timer = 0, m && p && !h && !W && T((e) => n.timer = e, () => {
						n.stale = !0, j && (j.repaint = !0), M && (M.repaint = !0), O?.wake();
					}), n.ctx && h) {
						n.stale = !1, n.key = c, n.at = u, n.size = `${s.width}:${s.height}`, n.left = e.L, n.top = e.T, n.sx = scrollX, n.sy = scrollY, (n.canvas.width !== s.width || n.canvas.height !== s.height) && (n.canvas.width = s.width, n.canvas.height = s.height), n.ctx.setTransform(1, 0, 0, 1, 0, 0), n.ctx.clearRect(0, 0, s.width, s.height), n.ctx.setTransform(t.getTransform());
						let a = {
							pinned: [],
							touched: !1,
							loose: !1
						};
						r(n.ctx, document.body, {
							origin: {
								left: e.L,
								top: e.T
							},
							region: d,
							skip: (e) => e === k || e === A || e.hasAttribute("data-glass-skip"),
							onStale: () => {
								n.stale = !0, i();
							},
							found: a
						}), n.pinned = a.pinned, n.rigid = !a.loose && !a.touched;
					}
					return t.save(), t.setTransform(1, 0, 0, 1, 0, 0), t.drawImage(n.canvas, 0, 0), t.restore(), h || o;
				},
				refract: 44,
				magnify: 0,
				dispersion: x(.12, 0, a),
				blurCenter: .35,
				blurEdge: 2.2,
				frost: x(it, at, a),
				blur: N.blur * a,
				blurMix: N.frostMix
			},
			screenX: t.body.cx,
			screenY: t.body.cy
		};
	}, At = (e, t) => ({
		height: t,
		paint: (t, n) => {
			i(t, document.body, {
				left: e.L,
				top: e.T,
				width: e.W,
				height: e.H
			}, n, {
				skip: (e) => e === k || e === A || e.hasAttribute("data-glass-skip"),
				onStale: $
			});
		}
	}), jt = (e, t) => e.grow && e.blob ? {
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
	} : null, Mt = () => {
		if (!k || !O) return;
		let t = O.resolveColor(a(k.parentElement));
		nt = [
			t[0],
			t[1],
			t[2]
		];
		let n = .2126 * t[0] + .7152 * t[1] + .0722 * t[2] > .5;
		if (rt = n ? [
			1,
			1,
			1
		] : [
			0,
			0,
			0
		], it = re, at = n ? N.tint : N.darkTint, ot = n ? [
			1,
			1,
			1
		] : N.dark, "glassFill" in k.dataset) {
			let e = "glassReady" in k.dataset;
			e && delete k.dataset.glassReady;
			let t = O.resolveColor(getComputedStyle(k).backgroundColor);
			e && (k.dataset.glassReady = ""), t[3] > .02 && (rt = [
				t[0],
				t[1],
				t[2]
			], it = 1, at = ie, ot = rt, n = .2126 * rt[0] + .7152 * rt[1] + .0722 * rt[2] > .5);
		}
		st = n;
		let r = n ? "light" : "dark";
		if (k.dataset.glassTone !== r && (k.dataset.glassTone = r), A) {
			A.dataset.glassTone !== r && (A.dataset.glassTone = r), ct = parseFloat(getComputedStyle(A).borderTopLeftRadius) || 24;
			let t = `${k.offsetWidth}px`;
			e && A.style.width !== t && (A.style.width = t);
		}
	}, Nt = (e) => {
		let t = e?.parentElement, n = e?.getContext("2d");
		if (O = s(), !e || !t || !n || !O) return () => {};
		let r = O;
		k = t, t.dataset.glassAnchor = "", p && (t.dataset.glassTempo = p);
		let i = Ee(), a = [i], l = (e, t) => {
			let n = +!!Y(), r = !!_t();
			if (t) return F.x = z.x = B.x = V.x = n, F.v = z.v = B.v = V.v = L.x = L.v = R.x = R.v = 0, Q = !1, ft(n, e, !0), K = [], q = null, n || lt(), W = !1;
			if (n && F.x === 0 && !G) {
				!Ge && !Fe && U.x < .08 && yt(void 0, void 0, 1, !1, !0);
				for (let e of [...a, Pt]) e && (e.stale = !0);
				K = [], $e = 0;
			}
			if (E) {
				if (G = !!n, n && !r) return W = !0;
				let t = n ? {
					omega: 2 * Math.PI / Math.max(h() ? d.menu.open : y.open, .05),
					zeta: 1 - f(y.openBounce, 0, .95)
				} : {
					omega: 2 * Math.PI / Math.max(h() ? d.menu.close : y.close, .05),
					zeta: 1 - f(y.closeBounce, 0, .95)
				};
				return W = o(F, n, t, e), ft(n, e, !1), !n && F.x <= .012 && Math.abs(F.v) <= .15 ? (F.x = F.v = 0, H || (H = !0, ft(0, e, !0), lt(), $()), W = !1) : H = !1, W;
			}
			if (h()) {
				let t = w ? d.morph : d.stretch;
				e *= n ? t.open : t.close;
			}
			if (n) Oe = 0, Q = !1;
			else if (w && q === null && F.x > .004 && Oe < u.closeDelay) return Oe += e, W = !0;
			let i = w && u.closeSoft > .5;
			if (!n && q === null && K.length > 1 && F.x > .004 && !i) {
				let e = (A?.querySelectorAll(le).length ?? 0) * I.itemsGap + I.itemsFade, t = K.length - 1, n = (t) => w ? Math.abs(t.open - 1) < .012 && Math.abs(t.cross - 1) < .012 && t.calm > .95 && Math.abs(t.rc) < .01 && t.drop > .995 : t.open >= .995 && t.bridge <= .02 && t.reveal >= e;
				for (; t > 0 && n(K[t]);) t--;
				q = K[Math.min(t + 1, K.length - 1)].t;
			}
			if (n && q !== null) {
				let e = q;
				K = K.filter((t) => t.t <= e), $e = e, q = null, F.v = z.v = B.v = L.v = R.v = 0, G = F.x > .02;
			}
			if (q !== null) {
				if (q -= e * (w ? u.closePace : I.closeSpeed / Math.max(I.openSpeed, .1)), q <= 0) return q = null, K = [], F.x = F.v = z.x = z.v = B.x = B.v = V.x = V.v = L.x = L.v = R.x = R.v = 0, G = Qe = Ze = !1, ft(0, e, !0), vt(), lt(), $(), W = Q;
				let t = K.length - 2;
				for (; t > 0 && K[t].t > q;) t--;
				let n = K[t], r = K[t + 1], i = f((q - n.t) / Math.max(r.t - n.t, 1e-4));
				return F.x = x(n.open, r.open, i), L.x = x(n.bridge, r.bridge, i), R.x = x(n.rc, r.rc, i), z.x = x(n.cross, r.cross, i), B.x = x(n.calm, r.calm, i), V.x = x(n.drop, r.drop, i), V.v = 0, F.v = z.v = B.v = L.v = R.v = 0, Qe = n.snapped, Ze = Xe, ft(0, e, !1, x(n.reveal, r.reveal, i)), W = !0;
			}
			if (w) {
				let t = {
					omega: i ? u.closeSpeed : u.openSpeed * 1.5,
					zeta: 1
				}, r = Math.max(u.weight, .1);
				n && !G && (G = !0, F.x > .02 ? De = Math.max(u.openDelay, u.dropDelay) : (De = 0, R.v += u.kick / r)), n || (G = !1);
				let a = n === 1 && De < u.openDelay;
				n && (De += e);
				let s = a || o(F, n, n ? {
					omega: u.openSpeed,
					zeta: u.openDamping
				} : t, e), c = a || o(z, n, n ? {
					omega: u.crossSpeed,
					zeta: u.crossDamping
				} : t, e), l = a || o(B, n, n ? {
					omega: u.calmSpeed,
					zeta: 1
				} : t, e), d = n === 1 && De >= u.dropDelay, f = n === 1 && !d || o(V, d ? 1 : n, n ? {
					omega: u.dropSpeed,
					zeta: Math.min(u.dropDamping, 1)
				} : t, e), p = o(R, 0, n || Q ? {
					omega: u.swingSpeed / Math.sqrt(r),
					zeta: Math.min(u.swingDamping, .999)
				} : t, e);
				return p && Math.abs(R.x) < .006 && Math.abs(R.v) < .02 && (R.x = R.v = 0, p = !1), ft(n, e, !1), !n && Math.max(F.x, z.x, B.x) < .004 ? ((F.x || z.x || B.x) && (vt(), p = Q), F.x = F.v = z.x = z.v = B.x = B.v = V.x = V.v = 0, p || (R.x = R.v = 0, Q = !1), (Q || !H) && (lt(), $()), H = !Q, W = Q) : (H = !1, W = s || c || l || p || f, n && W && K.length < 1500 && ($e += e, K.push({
					t: $e,
					open: F.x,
					bridge: 0,
					rc: R.x,
					reveal: X,
					snapped: !1,
					cross: z.x,
					calm: B.x,
					drop: V.x
				})), W);
			}
			let s = Math.max(I.weight, .1), c = I.kick / s, l = o(F, n, n ? {
				omega: I.openSpeed,
				zeta: I.openDamping
			} : {
				omega: I.closeSpeed,
				zeta: .7
			}, e), p = r && (!n || F.x < I.detachAt), m = o(L, +!!p, p || !n ? me : Qe ? he : {
				omega: I.snapSpeed,
				zeta: 1
			}, e);
			n && !G && F.x > .02 && (G = !0, R.v += c * .5), n || (G = Qe = !1), Ze && !Xe && n && !Qe && (Qe = !0, R.v += c), !Ze && Xe && !n && (R.v += c * .5), Ze = Xe;
			let g = o(R, 0, {
				omega: I.recoilSpeed / Math.sqrt(s),
				zeta: Math.min(I.recoilDamping, .999)
			}, e);
			g && Math.abs(R.x) < .006 && Math.abs(R.v) < .02 && (R.x = R.v = 0, g = !1);
			let _ = ft(n, e, !1);
			return !n && F.x < .004 && lt(), W = l || m || g || _, n && W && K.length < 1500 && ($e += e, K.push({
				t: $e,
				open: F.x,
				bridge: L.x,
				rc: R.x,
				reveal: X,
				snapped: Qe,
				cross: 0,
				calm: 0,
				drop: 0
			})), W;
		}, m = {
			canvas: e,
			ctx: n,
			dirty: !0,
			visible: !1,
			choices: E,
			pull: !0,
			grow: 1,
			step: (e, t) => {
				let n = Y(), r = t || n !== qe && Ke;
				qe = n;
				let i = l(e, r);
				return St(e, r) || i;
			},
			lens: (t) => {
				t && Mt();
				let n = Dt();
				if (!n || (Ot(n), n.onPanel || n.grow && n.parted && et)) return null;
				let { a: r } = n, a = w ? Math.ceil(Math.abs(u.throw) * u.kick / (Math.sqrt(Math.max(u.weight, .1)) * Math.max(u.swingSpeed, 1))) : 0, o = Math.ceil(Math.max(0, n.stretch.x - 1) * r.width * .5), s = Math.ceil(Math.max(0, n.stretch.y - 1) * r.height * .5), c = {
					L: Math.floor(r.left - ae - o),
					T: Math.floor(r.top - ae - a - s),
					W: Math.ceil(r.width + 2 * (ae + o)) + 1,
					H: Math.ceil(r.height * 1.8 + 2 * (ae + s) + a) + 1
				}, l = n.sc * n.stretch.x, d = n.sc * n.stretch.y;
				mt(e, "transform-origin", `${r.left + r.width / 2 - c.L}px ${r.top + r.height / 2 - c.T}px`), mt(e, "scale", l === 1 && d === 1 ? "" : l === d ? (1 / l).toFixed(6) : `${(1 / l).toFixed(6)} ${(1 / d).toFixed(6)}`);
				let f = oe;
				return mt(e, "clip-path", n.c && et && !n.parted ? `inset(${n.seam.top - c.T - f}px ${c.L + c.W - n.seam.right - f}px ${c.T + c.H - n.seam.bottom - f}px ${n.seam.left - c.L - f}px)` : ""), {
					...kt(c, n, i, $, n.grow ? n.card : 0),
					reflection: At(c, r.height),
					blob: n.parted ? void 0 : n.blob,
					...jt(n, c),
					left: c.L - r.left - n.edge.hostLeft,
					top: c.T - r.top - n.edge.hostTop
				};
			},
			drawn: () => {
				tt || (tt = !0, t.dataset.glassReady = "");
			},
			lost: () => {
				tt = !1, delete t.dataset.glassReady, m.grow = 1, delete t.dataset.glassMorphing, A && (A.dataset.glassOff = ""), lt();
			}
		};
		j = m;
		let g = () => t.matches(":disabled, [aria-disabled='true']"), _ = (e) => {
			g() || e.button > 0 || c.has(e) || (Ge = !0, yt(e.clientX, e.clientY), $());
		}, v = () => {
			Ge = !1, $();
		}, b = null, S = (e) => {
			if (c.has(e) || e.button !== 0 || e.pointerType === "touch" || !(e.target instanceof Element)) return;
			let n = e.target.closest("[aria-haspopup]");
			n && t.contains(n) && !n.matches(":disabled, [data-disabled], [aria-disabled='true']") && (n.getAttribute("aria-expanded") === "true" || Y() || (e.stopPropagation(), b = {
				id: e.pointerId,
				control: n
			}, _(e)));
		}, C = (e) => {
			let t = b;
			if (!t || e.pointerId !== t.id || (b = null, Ge = !1, $(), e.type !== "pointerup" || !(e.target instanceof Node) || !t.control.contains(e.target))) return;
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
			c.add(n), t.control.dispatchEvent(n), $();
		}, ee = (e) => {
			e.pointerType !== "mouse" || g() || (We = !0, $());
		}, T = () => {
			Ge = We = !1, $();
		}, D = () => {
			Ke = !0;
		}, te = () => {
			Ke = !1;
		};
		addEventListener("keydown", D, { capture: !0 }), addEventListener("pointerdown", te, { capture: !0 }), t.addEventListener("pointerdown", S, { capture: !0 }), addEventListener("pointerup", C, { capture: !0 }), addEventListener("pointercancel", C, { capture: !0 }), t.addEventListener("pointerdown", _), t.addEventListener("pointerup", v), t.addEventListener("pointercancel", v), t.addEventListener("pointerenter", ee), t.addEventListener("pointerleave", T);
		let ne = new IntersectionObserver(([e]) => {
			m.visible = e.isIntersecting, $();
		});
		ne.observe(t);
		let re = new ResizeObserver($);
		re.observe(t);
		let N = (e) => {
			if (!(e.target instanceof Element)) for (let e of [...a, Pt]) e && (e.scrolled = !0);
			j && (j.repaint = !0), M && (M.repaint = !0), r.wake();
		};
		return addEventListener("scroll", N, {
			passive: !0,
			capture: !0
		}), r.add(m), () => {
			removeEventListener("keydown", D, { capture: !0 }), removeEventListener("pointerdown", te, { capture: !0 }), t.removeEventListener("pointerdown", S, { capture: !0 }), removeEventListener("pointerup", C, { capture: !0 }), removeEventListener("pointercancel", C, { capture: !0 }), t.removeEventListener("pointerdown", _), t.removeEventListener("pointerup", v), t.removeEventListener("pointercancel", v), t.removeEventListener("pointerenter", ee), t.removeEventListener("pointerleave", T);
			for (let e of [
				"--glass-sway-y",
				"--glass-sway-sx",
				"--glass-sway-sy",
				"--glass-label",
				"--glass-label-blur",
				"--glass-lit"
			]) t.style.removeProperty(e);
			delete t.dataset.glassAnchor, delete t.dataset.glassMorphing, ze(""), Ge = We = !1, r.remove(m), n.clearRect(0, 0, e.width, e.height), ne.disconnect(), re.disconnect(), removeEventListener("scroll", N, { capture: !0 });
			for (let e of a) clearTimeout(e.timer);
			delete t.dataset.glassReady, delete t.dataset.glassTone, j = null, k = null;
		};
	}, Pt = null;
	return {
		setTrigger: Nt,
		setPanel: (e, t, n) => {
			let r = e?.parentElement, i = e?.getContext("2d");
			if (!e || !r || !i) return () => {};
			let a = s();
			if (!a) return r.dataset.glassOff = "", () => {};
			O = a, A = r, te = t;
			let o = Pt = Ee(), c = {
				canvas: e,
				ctx: i,
				dirty: !0,
				visible: r.hasAttribute("data-open"),
				choices: E,
				step: () => W,
				lens: (t) => {
					t && Mt();
					let r = Dt();
					if (!r?.c || r.t < .004 && !Y()) return et = !1, null;
					let { a: i, c: a } = r, s = Math.floor(Math.min(i.left, a.left) - se), c = w ? D * u.drop : 0, l = Math.floor(Math.min(i.top, a.top) - se - Math.max(c, 0)), d = {
						L: s,
						T: l,
						W: Math.ceil(Math.max(i.right, a.right) + se - s),
						H: Math.ceil(Math.max(i.bottom, a.bottom) + ce + Math.max(-c, 0) - l)
					}, f = r.seam.left - s, p = r.seam.top - l;
					if (mt(e, "clip-path", r.parted || r.morph ? "" : `path(evenodd,"M0 0H${d.W}V${d.H}H0Z M${f} ${p}H${r.seam.right - s}V${r.seam.bottom - l}H${f}Z")`), n && r.blob) {
						let e = r.body.cx + r.blob.x, t = r.body.cy + r.blob.y;
						mt(n, "inset", `${(t - r.blob.hy - a.top - r.edge.top).toFixed(1)}px ${(a.right - e - r.blob.hx - r.edge.left).toFixed(1)}px ${(a.bottom - t - r.blob.hy - r.edge.top).toFixed(1)}px ${(e - r.blob.hx - a.left - r.edge.left).toFixed(1)}px`), mt(n, "border-radius", `${r.blob.r.toFixed(1)}px`), mt(n, "opacity", r.out.toFixed(3));
					}
					let m = r.parted && r.blob && !r.grow ? {
						cx: r.body.cx + r.blob.x - d.L,
						cy: r.body.cy + r.blob.y - d.T,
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
					} : {}, h = !r.parted && !r.morph && j ? j : void 0;
					return r.grow ? {
						...kt(d, r, o, $, r.card),
						...jt(r, d),
						reflection: r.parted ? void 0 : At(d, i.height),
						lightOf: h,
						left: s - a.left - r.edge.left,
						top: l - a.top - r.edge.top
					} : {
						...kt(d, r, o, $, r.parted ? 1 : r.morph ? r.card : 0),
						...m,
						lightOf: h,
						left: s - a.left - r.edge.left,
						top: l - a.top - r.edge.top
					};
				},
				drawn: () => {
					et || (et = !0, j && (j.dirty = !0));
				},
				lost: () => {
					r.dataset.glassOff = "";
				}
			};
			M = c;
			let l = (e) => !!e && !e.matches("[data-disabled], [aria-disabled='true']"), d = (e) => {
				e.button > 0 || !(e.target instanceof Element) || !l(e.target.closest(ue)) || (yt(e.clientX, e.clientY, 1, !0), $());
			}, f = (e) => {
				if (e.key !== "Enter" && e.key !== " ") return;
				let t = document.activeElement?.closest(ue) ?? r.querySelector(`${le}[data-highlighted]`);
				if (!l(t) || !r.contains(t)) return;
				let n = t.getBoundingClientRect();
				yt(n.left + n.width / 2, n.top + n.height / 2, 1, !0), $();
			};
			r.addEventListener("pointerdown", d), r.addEventListener("keydown", f);
			let p = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g, m = new MutationObserver((e) => {
				let t = (r.getAttribute("style") ?? "").replace(p, "");
				e.every((e) => e.attributeName === "style") ? e.some((e) => (e.oldValue ?? "").replace(p, "") !== t) && (j && (j.repaint = !0), c.repaint = !0, a.wake()) : (Y() && (c.visible = !0), $());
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
			let h = new ResizeObserver($);
			h.observe(r);
			let g = new IntersectionObserver(([e]) => {
				c.visible = e.isIntersecting, $();
			});
			return g.observe(r), a.add(c), $(), () => {
				a.remove(c), r.removeEventListener("pointerdown", d), r.removeEventListener("keydown", f), i.clearRect(0, 0, e.width, e.height), m.disconnect(), h.disconnect(), g.disconnect(), delete r.dataset.glassTone, M = null, clearTimeout(o.timer), Pt = null, et = !1, A = null, te = null, $();
			};
		},
		setTempo: (e) => {
			p = e, k && (e ? k.dataset.glassTempo = e : delete k.dataset.glassTempo);
		}
	};
}
var De = "[position-try-fallbacks:none]! data-[side=bottom]:-translate-y-1/2 data-[side=top]:translate-y-1/2 data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-0.5))] data-[side=top]:[transform:translateY(calc(var(--anchor-height)*0.5))]", V = "data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-1))] data-[side=top]:[transform:translateY(var(--anchor-height))]", Oe = (0, j.createContext)(null), H = {
	position: "absolute",
	zIndex: -1,
	maxWidth: "none",
	pointerEvents: "none",
	width: 0,
	height: 0
};
function ke({ popup: e }) {
	let t = (0, j.useRef)(null), n = (0, j.useRef)(null), r = (0, j.useRef)(null);
	return (0, j.useEffect)(() => e.setPanel(t.current, n.current, r.current), [e]), /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [
		/* @__PURE__ */ (0, M.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: H
		}),
		/* @__PURE__ */ (0, M.jsx)("span", {
			ref: n,
			"aria-hidden": !0,
			"data-glass-hold": ""
		}),
		/* @__PURE__ */ (0, M.jsx)("span", {
			ref: r,
			"aria-hidden": !0,
			"data-glass-card-shadow": ""
		})
	] });
}
function Ae({ popup: e }) {
	let t = (0, j.useRef)(null);
	return (0, j.useEffect)(() => e.setTrigger(t.current), [e]), /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [
		/* @__PURE__ */ (0, M.jsx)(w, {}),
		/* @__PURE__ */ (0, M.jsx)("style", {
			href: "liquid-glass-popup",
			precedence: "default",
			children: z
		}),
		/* @__PURE__ */ (0, M.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: H
		})
	] });
}
function je({ children: e, delay: t = 0, className: n }) {
	return /* @__PURE__ */ (0, M.jsxs)("span", {
		className: n,
		children: [/* @__PURE__ */ (0, M.jsx)("span", {
			className: "sr-only",
			children: e
		}), /* @__PURE__ */ (0, M.jsx)("span", {
			"aria-hidden": !0,
			style: { "--glass-at": `${t}s` },
			children: Array.from(e, (e, t) => /* @__PURE__ */ (0, M.jsx)("span", {
				"data-glass-char": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		})]
	});
}
var Me = (e) => j.Children.map(e, (e) => typeof e == "string" && e.trim() ? /* @__PURE__ */ (0, M.jsx)(je, { children: e }) : e);
function U({ matchWidth: e = !1, opening: t = "stretch", from: n = "top", tempo: r } = {}) {
	let i = (0, j.useMemo)(() => B(e, t, n), [
		e,
		t,
		n
	]);
	return i.setTempo(r), i;
}
export { V as a, U as c, te as d, De as i, A as l, Oe as n, F as o, ke as r, Me as s, Ae as t, k as u };
