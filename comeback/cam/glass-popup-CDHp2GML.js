import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { n as r, t as i } from "./dom-snapshot-l-MGEeLN.js";
import { C as a, S as o, T as s, _ as c, a as l, b as u, c as d, f, h as p, i as m, l as h, m as g, n as _, p as v, r as y, s as b, u as x, v as S, w as C, y as ee } from "./engine-BLAaR7Nh.js";
import { i as w, s as T } from "./glass-layer-11XzvXbJ.js";
import { A as E } from "./use-primitive-DBU3jVmm.js";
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
function j(e, t) {
	O(e, (n) => {
		n[t] === void 0 && e.get()[t] === null && (n[t] = !1);
	});
}
// src/components/liquid-glass/glass-popup.tsx
var M = /* @__PURE__ */ e(t(), 1), N = n(), te = 120, ne = .6, P = {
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
}, re = .92, F = {
	alpha: .08,
	darkAlpha: .79,
	width: .3
}, I = {
	tint: P.tint,
	blur: P.blur,
	optics: {
		borderColor: "#000000",
		borderAlpha: F.alpha,
		borderWidth: F.width,
		frostMix: P.frostMix,
		frostEdge: P.frostEdge,
		saturation: P.saturation,
		bendDepth: P.bendDepth,
		bendCurve: P.bendCurve,
		dark: {
			tintColor: "#000000",
			borderColor: "#ffffff",
			borderAlpha: F.darkAlpha
		}
	}
}, ie = 16, ae = 1, oe = 28, se = 56, L = m, ce = ":is([role=option],[role=menuitem],[data-glass-item])", le = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", ue = ":is([role=listbox],[role=menu],[data-glass-list])", de = .07, fe = [
	"--glass-ride-x",
	"--glass-ride-y",
	"--glass-zoom",
	"--glass-clip",
	"--glass-soft"
], pe = {
	omega: 28,
	zeta: 1
}, me = {
	omega: 16,
	zeta: 1
}, he = .3, ge = 1.08, _e = 1.04, ve = .08, ye = .16, be = .7, xe = {
	lift: .55,
	bloom: 7,
	alpha: .65
}, R = {
	duration: .4,
	gap: .01,
	blur: 10
}, Se = 1.06, z = 2, Ce = (e, t) => e * (window.devicePixelRatio || 1) >= z ? `blur(${e.toFixed(t)}px)` : "";
function we(e, t, n, r, i) {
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
var B = `
${g}
${[...fe, "--glass-list-lit"].map((e) => `@property ${e}{syntax:'*';inherits:false}`).join("\n")}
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
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${R.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${R.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${R.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`, Te = () => ({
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
function V(e, t, n) {
	let m, g = () => s(m) === "quick", w = t === "morph", E = t === "grow", D = n === "bottom" ? -1 : 1, O = null, k = null, A = null, j = null, M = null, N = null, I = {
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
	}, V = {
		x: 0,
		v: 0
	}, Ee = 0, H = {
		x: 0,
		v: 0
	}, De = 0, Oe = !1, ke = {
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
	}, Be = 0, Ve = (e, t) => 1 - o(2, 2.4, e / Math.max(t, 1)), He = () => {
		let e = w ? h : _, t = w ? x : y;
		if (Be <= 0) return e;
		if (Be >= 1) return t;
		let n = { ...e };
		for (let r of Object.keys(n)) n[r] = S(e[r], t[r], Be);
		return n;
	}, Ue = 0, We = !1, Ge = !1, Ke = !1, qe = !1, Je = 0, Ye = !0, W = !1, Xe = !1, Ze = !1, G = !1, Qe = !1, K = [], $e = 0, q = null, et = !1, tt = !1, J = 1, nt = [
		1,
		1,
		1
	], rt = [
		1,
		1,
		1
	], it = ne, at = P.tint, ot = [
		1,
		1,
		1
	], st = !0, ct = 24, Y = () => !!A && A.hasAttribute("data-open") && !A.hasAttribute("data-ending-style"), lt = () => j?.getAnimations().forEach((e) => e.finish()), X = 0, Z = 0, ut = -1, dt = -1, ft = (e, t, n, r) => {
		if (!A) return !1;
		if (E) {
			let r = n ? e : o(b.contentFrom, Math.max(b.contentTo, b.contentFrom + .01), p(I.x));
			Z = !n && !e ? Math.min(r, Math.max(0, Z - t / Math.max(b.closeFade, .01))) : r, X = Z > 0 ? 99 : 0;
		} else if (w) {
			let r = n ? e : o(0, Math.max(d.contentFade, .01), p(V.x));
			Z = !n && !e && d.closeSoft > .5 ? Math.min(r, Math.max(0, Z - t / Math.max(d.closeFade, .01))) : r, X = Z > 0 ? 99 : 0;
		} else r === void 0 ? n ? (X = e ? 99 : 0, Z = e) : e ? (Z = 1, I.x > L.itemsAt && (X = Math.min(X + t, 99))) : (Z = Math.max(0, Z - t / de), Z || (X = 0)) : (X = r, Z = Math.max(0, Z - t / de));
		let i = A.style, a = (e, t) => {
			i.getPropertyValue(e) !== t && i.setProperty(e, t);
		}, s = A.querySelectorAll(ce), c = s.length;
		if (X === 0) ut = -1;
		else if (ut < 0 || c !== dt) {
			ut = 0, dt = c;
			for (let e of s) ut = Math.max(ut, parseFloat(e.style.getPropertyValue("--glass-i") || getComputedStyle(e).getPropertyValue("--glass-i")) || 0);
		}
		let l = Math.max(L.itemsFade, .01);
		a("--glass-items", (ut < 0 ? X : Math.min(X, Math.max(ut, c) * L.itemsGap + l)).toFixed(3)), a("--glass-out", Z.toFixed(3)), a("--glass-gap", String(L.itemsGap)), a("--glass-fade", String(l));
		let u = !w && !E && (!!e || r !== void 0) && X < c * L.itemsGap + L.itemsFade;
		return u !== "glassArriving" in A.dataset && (u ? A.dataset.glassArriving = "" : delete A.dataset.glassArriving), w || E ? !1 : e ? u : Z > 0;
	}, pt = /* @__PURE__ */ new WeakMap(), mt = (e, t, n) => {
		let r = pt.get(e);
		r || pt.set(e, r = {}), r[t] !== n && (r[t] = n, e.style.setProperty(t, n));
	}, ht = null, gt = () => ht?.isConnected && A?.contains(ht) ? ht : ht = A?.querySelector(ue) ?? null, _t = () => {
		let e = A?.getBoundingClientRect();
		return e && e.width > 2 && e.height > 2 ? e : null;
	}, Q = !1, vt = () => {
		if (!w || !k || d.closeSoft > .5) return;
		let e = _t(), t = k.getBoundingClientRect(), n = e ? e.top + e.height / 2 - (t.top + t.height / 2) : 0;
		z.x = 0, z.v = (n < -4 ? 1 : -1) * d.kick * d.closeKick / Math.max(d.weight, .1), Q = z.v !== 0;
	}, $ = () => {
		M && (M.dirty = !0), N && (N.dirty = !0), O?.wake();
	}, yt = (e, t, n = 1, r = !1, i = !r && !Y()) => {
		if (!k || E && r) return;
		E && (i = !1);
		let a = k.getBoundingClientRect();
		U.x < .08 && (Ne.x = Ne.v = 0);
		let o = r ? 1e400 : .5;
		Pe.x = e === void 0 ? 0 : p(e - (a.left + a.width / 2), -a.width * o, a.width * o), Pe.y = t === void 0 ? 0 : p(t - (a.top + a.height / 2), -a.height * o, a.height * o), Be = Ve(k.offsetWidth, k.offsetHeight);
		let s = He();
		Ue = Math.min(Math.max(U.x, 0) + n * (r ? s.select : 1), s.stack), Ie = i, Le = r, Fe = s.hold;
	}, bt = (e) => {
		let t = Ie && Y(), n = He(), r = t ? I.x < n.coverUntil : Ge || M?.held === !0 || Fe > 0;
		Fe = Math.max(0, Fe - e);
		let i = a(U, r ? Ue : 0, {
			omega: r ? n.riseSpeed : t ? n.coverFadeSpeed : n.fadeSpeed,
			zeta: 1
		}, e), o = a(Ne, r || U.x > .004 ? 1 : 0, {
			omega: n.spreadSpeed,
			zeta: 1
		}, e);
		return Fe > 0 || i || o && U.x > .004;
	}, xt = () => 1 + 12 / Math.max(k?.offsetWidth ?? 1, 1), St = (e, t) => {
		if (!k) return !1;
		let n = !Y() && I.x < .004;
		if (t) return ke.x = Ae.x = je.x = ke.v = Ae.v = je.v = Me.v = 0, Me.x = 1, U.x = U.v = Ne.x = Ne.v = Fe = 0, M && (M.grow = 1), Je = 0, Ye = n, ze(""), !1;
		n && !Ye && (w && d.closeSoft > .5 || (Je = ye), w && d.closeSoft <= .5 && U.x < be && yt(void 0, void 0, be - Math.max(U.x, 0), !1, !1), w && ze("in")), n || ze(""), Ye = n;
		let r = Je > 0;
		Je = Math.max(0, Je - e);
		let i = (We || r) && n ? 1 : 0;
		M && (M.pull = n);
		let o = (Ge || M?.held === !0) && n, s = o ? Math.min(ge, xt()) : i ? Math.min(_e, xt()) : 1, c = a(ke, +!!o, v.press, e), l = a(Ae, i, v.hoverX, e), u = a(je, i, v.hoverY, e), f = a(Me, s, v.press, e);
		M && (M.grow = Me.x);
		let p = bt(e);
		return c || l || u || f || p || r;
	}, Ct = () => ({
		frost: at,
		blur: P.blur,
		bendCurve: P.bendCurve,
		bendDepth: P.bendDepth,
		borderAlpha: st ? F.alpha : F.darkAlpha,
		borderWidth: F.width,
		color: ot,
		saturation: P.saturation,
		borderShade: +!st
	}), wt = () => {
		if (!k) return null;
		let e = k.getBoundingClientRect(), t = Math.max(.5, Number(Me.x.toFixed(4))), n = {
			x: M?.pulled?.sx ?? 1,
			y: M?.pulled?.sy ?? 1
		}, r = t === 1 && n.x === 1 && n.y === 1 ? e : new DOMRect(e.left + (e.width - k.offsetWidth) / 2, e.top + (e.height - k.offsetHeight) / 2, k.offsetWidth, k.offsetHeight);
		if (r.width < 2 || r.height < 2) return null;
		Be = Ve(r.width, r.height);
		let i = S(1, Math.min(ge, xt()), p(ke.x, -.12, 1.15)), a = r.height * ve, s = _t(), c = p(R.x, 0, 1.1), l = Math.round(z.x * 128) / 128, u = w ? 0 : l;
		s && (J = s.top < r.top ? -1 : 1);
		let f = s ? c * o(0, .6, p(I.x)) : 0, m = {
			cx: r.left + r.width / 2,
			cy: r.top + r.height / 2 + J * (L.triggerSag * f - L.triggerJolt * u) + (w ? D * d.throw * l : 0),
			hx: (r.width / 2 * i + a * Ae.x) * n.x - 1.5 * f + 3.2 * u,
			hy: (r.height / 2 * i + a * je.x) * n.y + f - 2 * u
		}, h, g = 0;
		if (Xe = !1, s && !w && !E) {
			let e = p(I.x, -.04, 1.08), t = p(e), n = J < 0 ? r.top : r.bottom, i = J < 0 ? s.bottom : s.top, a = J < 0 ? s.top : s.bottom, l = J * L.panelJolt * u * o(0, .35, t), d = S(n - J * 6, i - J * L.neckPull * c, o(0, he, t)) + l, f = S(n - J, a, e) + l * .5, _ = S(r.width * .3, s.width / 2, e) * (1 - .012 * u), v = Math.max(Math.abs(f - d) / 2, .5);
			g = o(0, 48, J * (f - n));
			let y = 1 - o(2, 2.4, r.width / r.height), b = Math.max(S(L.neckSoftness, L.smallNeckSoftness, y) * c * o(0, 90, J * (f - n)), .05);
			Xe = b > 2 * Math.max(J * (d - (m.cy + J * m.hy)), 0), h = {
				x: S(m.cx, s.left + s.width / 2, t) - m.cx,
				y: (d + f) / 2 - m.cy,
				hx: _,
				hy: v,
				r: Math.min(S(ct, ct * 1.8, c), _, v),
				k: b,
				neck: {
					x: 0,
					w: Math.max(r.width * S(.2, .6, p(c)), y * r.height * S(L.smallNeck, L.smallNeckWide, p(c)))
				},
				fade: {
					amount: p(L.smallEdgeFade) * y,
					reach: L.smallEdgeReach
				},
				material: Ct()
			};
		}
		let _;
		if (s && w && A) {
			let e = Math.abs(s.height - r.height) >= Math.abs(s.width - r.width), t = I.x, n = B.x, i = p(1 - d.pinch * (t - n), .5, 1.3), a = Math.max(S(S(Math.min(m.hx, m.hy), m.hx, p(d.seed)), s.width / 2, e ? n : t) * (e ? i : 1), 1), c = Math.max(S(m.hy, s.height / 2, e ? t : n) * (e ? 1 : i), 1), l = S(m.cx, s.left + s.width / 2, e ? n : t), u = S(m.cy, s.top + s.height / 2, e ? t : n) - D * d.drop * (p(t) - Math.min(H.x, p(t))), f = Math.min(S(Math.min(a, c), ct, o(Math.min(d.cornersFrom, .99), 1, p(V.x))), a, c), v = gt();
			g = o(0, 48, 2 * Math.max(a - m.hx, c - m.hy)), h = {
				x: l - m.cx,
				y: u - m.cy,
				hx: a,
				hy: c,
				r: f,
				k: d.gooey > .5 ? Math.max(d.softness, .05) : .05,
				material: Ct()
			};
			let y = a / (s.width / 2), b = c / (s.height / 2), x = Math.sqrt(y * b);
			_ = {
				cx: l,
				cy: u,
				hx: a,
				hy: c,
				r: f,
				zoomX: S(1, p(x * p(y / x, 1 / Se, Se), .1, 1.5), p(d.zoom)),
				zoomY: S(1, p(x * p(b / x, 1 / Se, Se), .1, 1.5), p(d.zoom)),
				list: v && {
					L: s.left + A.clientLeft + v.offsetLeft,
					T: s.top + A.clientTop + v.offsetTop,
					W: v.offsetWidth,
					H: v.offsetHeight
				}
			};
		}
		let v;
		if (s && E && A) {
			let e = I.x, t = s.top >= r.bottom - .5 || s.bottom <= r.top + .5, n = s.left >= r.right - .5 || s.right <= r.left + .5, i = Math.abs(s.left + s.width / 2 - m.cx) / Math.max(s.width, 1), a = Math.abs(s.top + s.height / 2 - m.cy) / Math.max(s.height, 1), c = t === n ? a >= i : t, l = (t) => e >= 1 ? e : t ? 1 - (1 - Math.max(e, 0)) ** b.lead : Math.max(e, 0) ** b.follow, u = l(!c), d = l(c), f = Math.max(S(m.hx, s.width / 2, u), .5), _ = Math.max(S(m.hy, s.height / 2, d), .5), y = S(m.cx, s.left + s.width / 2, u), x = S(m.cy, s.top + s.height / 2, d), C = Math.min(f, _), ee = p(e), w = S(Math.min(m.hx, m.hy), Math.min(ct, C), ee), T = Math.min(C, Math.max(w, 2 * b.round * C)), E = Math.min(C, S(w, T, 1 - o(b.roundFrom, Math.max(b.roundUntil, b.roundFrom + .01), ee))), D = gt();
			g = o(0, 48, 2 * Math.max(f - m.hx, _ - m.hy)), h = {
				x: y - m.cx,
				y: x - m.cy,
				hx: f,
				hy: _,
				r: E,
				k: .05,
				material: Ct()
			}, v = {
				cx: y,
				cy: x,
				hx: f,
				hy: _,
				r: E,
				list: D && {
					L: s.left + A.clientLeft + D.offsetLeft,
					T: s.top + A.clientTop + D.offsetTop,
					W: D.offsetWidth,
					H: D.offsetHeight
				}
			};
		}
		let y = p(I.x), x = s ? E ? o(b.frostFrom, Math.max(b.frostTo, b.frostFrom + .01), y) : w ? o(d.frostFrom, Math.max(d.frostTo, d.frostFrom + .01), p(V.x)) : (1 - o(0, .35, p(c))) * o(.35, .8, y) : 0, C = {
			y: m.cy - (r.top + r.height / 2),
			sx: 1 + (3.2 * u - 1.5 * f) / (r.width / 2),
			sy: 1 + (f - 2 * u) / (r.height / 2)
		}, ee = s ? .75 * J * L.panelJolt * u * o(0, .35, p(I.x)) : 0, T = He(), O = Ie && h && T.cover > 0 ? o(0, 1, y) : 0, j = p(Ne.x), N = w && Le && d.closeSoft > .5 && !Y(), te = N ? 1 - o(0, 1, y) : 0, ne = r.height * t * (Le ? T.selectReach + T.selectSpread * j : T.reach + T.spread * j), P = U.x > .004 ? {
			x: S(S(Pe.x, 0, te), h?.x ?? 0, O),
			y: S(S(Pe.y - C.y, 0, te), h?.y ?? 0, O),
			r: S(S(ne, Math.min(ne, r.height * t * d.closeGlowReach), te), Math.max(ne, 2 * T.cover * Math.hypot(h?.hx ?? 0, h?.hy ?? 0)), O),
			amount: Math.max(0, U.x) * T.amount * (Le && !N ? o(Math.min(T.selectLeave, .99), 1, y) : 1),
			blob: Ie || Le ? 1 : 0,
			spill: T.halo
		} : void 0, re = {
			hostLeft: k.clientLeft,
			hostTop: k.clientTop,
			left: A?.clientLeft ?? 0,
			top: A?.clientTop ?? 0
		}, F = !!_ && et && (y >= .004 || Y()), ie = window.devicePixelRatio || 1, ae = (e) => Math.round(e * ie) / ie, oe = {
			left: ae(r.left),
			top: ae(r.top),
			right: ae(r.right),
			bottom: ae(r.bottom)
		}, se = !!v && x >= .999 && y >= b.labelTo;
		return {
			a: r,
			c: s,
			sc: t,
			stretch: n,
			seam: oe,
			body: m,
			blob: h,
			t: y,
			card: x,
			out: g,
			sway: C,
			ride: ee,
			lit: P,
			edge: re,
			morph: _,
			grow: v,
			onPanel: F,
			parted: E ? se : w ? !!h && x >= .999 : x > 0 && !Xe
		};
	}, Tt = null, Et = !1, Dt = () => (Et || (Et = !0, Tt = wt(), queueMicrotask(() => Et = !1)), Tt), Ot = (e) => {
		let t = (e, t, n, r) => {
			e && (n === r ? e.style.removeProperty(t) : e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n));
		}, n = gt();
		if (t(k, "--glass-sway-y", `${e.sway.y.toFixed(2)}px`, "0.00px"), t(k, "--glass-sway-sx", e.sway.sx.toFixed(4), "1.0000"), t(k, "--glass-sway-sy", e.sway.sy.toFixed(4), "1.0000"), E) {
			let r = e.grow ? o(b.labelFrom, Math.max(b.labelTo, b.labelFrom + .01), e.t) : 0;
			k && r > 0 != "glassMorphing" in k.dataset && (r > 0 ? k.dataset.glassMorphing = "" : delete k.dataset.glassMorphing), t(k, "--glass-label", (1 - r).toFixed(3), "1.000"), t(k, "--glass-label-blur", `${(b.labelBlur * r).toFixed(2)}px`, "0.00px");
			let i = e.grow, a = i?.list, s = i && a ? [
				i.cy - i.hy - a.T,
				a.L + a.W - (i.cx + i.hx),
				a.T + a.H - (i.cy + i.hy),
				i.cx - i.hx - a.L
			] : null;
			t(n, "--glass-clip", i && s && Z > 0 && s.some((e) => e > .5) ? `inset(${s.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${i.r.toFixed(1)}px)` : "", ""), t(n, "--glass-soft", Ce(Z > 0 && Z < 1 ? b.contentBlur * (1 - Z) : 0, 1), "");
			return;
		}
		if (!w) return t(n, "--glass-ride-y", `${e.ride.toFixed(2)}px`, "0.00px");
		let r = o(0, d.labelOut, e.t);
		k && r > 0 != "glassMorphing" in k.dataset && (r > 0 ? k.dataset.glassMorphing = "" : delete k.dataset.glassMorphing), t(k, "--glass-label", (1 - r).toFixed(3), "1.000"), t(k, "--glass-label-blur", `${(d.labelBlur * r).toFixed(2)}px`, "0.00px");
		let i = e.morph, a = i?.list, s = (t, n) => {
			if (!e.lit) return "";
			let r = Math.hypot(t - e.lit.x, n - e.lit.y) / Math.max(e.lit.r, 1), i = e.lit.amount * Math.exp(-r * r);
			return i < .02 ? "" : `brightness(${(1 + i * xe.lift).toFixed(3)}) drop-shadow(0 0 ${(xe.bloom * Math.min(i, 1)).toFixed(1)}px rgb(255 255 255 / ${(xe.alpha * Math.min(i / 2, 1)).toFixed(3)}))`;
		};
		if (t(k, "--glass-lit", s(0, 0), ""), t(n, "--glass-list-lit", i && e.lit?.blob ? s(i.cx - e.body.cx, i.cy - e.body.cy) : "", ""), !i || !a || !e.c || Math.abs(I.x - 1) < .001 && Math.abs(B.x - 1) < .001 && V.x > .999 && H.x > .9995) {
			for (let e of fe) t(n, e, "", "");
			return;
		}
		let c = we(i, (a.L + a.W / 2 - (e.c.left + e.c.width / 2)) * i.zoomX, (a.T + a.H / 2 - (e.c.top + e.c.height / 2)) * i.zoomY, a.W / 2 * i.zoomX, a.H / 2 * i.zoomY), l = i.zoomX * c, u = i.zoomY * c, f = a.L + a.W / 2, m = a.T + a.H / 2, h = i.cx + (f - (e.c.left + e.c.width / 2)) * l, g = i.cy + (m - (e.c.top + e.c.height / 2)) * u, _ = [
			a.H / 2 + (i.cy - i.hy - g) / u,
			a.W / 2 - (i.cx + i.hx - h) / l,
			a.H / 2 - (i.cy + i.hy - g) / u,
			a.W / 2 + (i.cx - i.hx - h) / l
		], v = d.contentBlur * (1 - o(0, 1, p(V.x)));
		t(n, "--glass-ride-x", `${(h - f).toFixed(2)}px`, ""), t(n, "--glass-ride-y", `${(g - m).toFixed(2)}px`, ""), t(n, "--glass-zoom", `${l.toFixed(4)} ${u.toFixed(4)}`, ""), t(n, "--glass-clip", `inset(${_.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / l).toFixed(1)}px / ${(i.r / u).toFixed(1)}px)`, ""), t(n, "--glass-soft", Ce(v, 2), "");
	}, kt = (e, t, n, i, a = 0) => {
		let o = t.a.height * t.sc / te;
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
			bevel: te * .42,
			shadow: .12 * S(.55, 1, t.t),
			shadowSoftness: 34 * S(.6, 1, t.t),
			shadowOffset: 22 * S(.5, 1, t.t),
			strength: 1 - a,
			tune: {
				bendCurve: S(1.6, P.bendCurve, a),
				bendDepth: S(1, P.bendDepth, a),
				saturation: S(1, P.saturation, a),
				frostEdge: P.frostEdge,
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
			borderAlpha: a > 0 ? a * (st ? F.alpha : F.darkAlpha) : void 0,
			borderWidth: a > 0 ? F.width : void 0,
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
					let a = u(nt), o = a !== n.fill;
					n.fill = a, t.fillStyle = a, t.fillRect(0, 0, e.W, e.H);
					let s = t.canvas, c = `${s.width}:${s.height}:${e.L}:${e.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`, l = performance.now();
					n.ctx ||= n.canvas.getContext("2d");
					let d = {
						left: e.L,
						top: e.T,
						right: e.L + e.W,
						bottom: e.T + e.H
					}, f = n.rigid && n.size === `${s.width}:${s.height}` && Math.abs(e.L - n.left + scrollX - n.sx) < .05 && Math.abs(e.T - n.top + scrollY - n.sy) < .05 && !n.pinned.some((e) => {
						let t = e.getBoundingClientRect();
						return t.width > 0 && t.height > 0 && t.right > d.left && t.left < d.right && t.bottom > d.top && t.top < d.bottom;
					}), p = l - n.at > 120, m = f && n.scrolled;
					n.scrolled = !1;
					let h = !!n.ctx && (n.stale || c !== n.key && !f || !W && p && !m);
					if (clearTimeout(n.timer), n.timer = 0, m && p && !h && !W && T((e) => n.timer = e, () => {
						n.stale = !0, M && (M.repaint = !0), N && (N.repaint = !0), O?.wake();
					}), n.ctx && h) {
						n.stale = !1, n.key = c, n.at = l, n.size = `${s.width}:${s.height}`, n.left = e.L, n.top = e.T, n.sx = scrollX, n.sy = scrollY, (n.canvas.width !== s.width || n.canvas.height !== s.height) && (n.canvas.width = s.width, n.canvas.height = s.height), n.ctx.setTransform(1, 0, 0, 1, 0, 0), n.ctx.clearRect(0, 0, s.width, s.height), n.ctx.setTransform(t.getTransform());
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
				dispersion: S(.12, 0, a),
				blurCenter: .35,
				blurEdge: 2.2,
				frost: S(it, at, a),
				blur: P.blur * a,
				blurMix: P.frostMix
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
		let t = O.resolveColor(C(k.parentElement));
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
		], it = ne, at = n ? P.tint : P.darkTint, ot = n ? [
			1,
			1,
			1
		] : P.dark, "glassFill" in k.dataset) {
			let e = "glassReady" in k.dataset;
			e && delete k.dataset.glassReady;
			let t = O.resolveColor(getComputedStyle(k).backgroundColor);
			e && (k.dataset.glassReady = ""), t[3] > .02 && (rt = [
				t[0],
				t[1],
				t[2]
			], it = 1, at = re, ot = rt, n = .2126 * rt[0] + .7152 * rt[1] + .0722 * rt[2] > .5);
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
		if (O = c(), !e || !t || !n || !O) return () => {};
		let r = O;
		k = t, t.dataset.glassAnchor = "", m && (t.dataset.glassTempo = m);
		let i = Te(), o = [i], s = (e, t) => {
			let n = +!!Y(), r = !!_t();
			if (t) return I.x = B.x = V.x = H.x = n, I.v = B.v = V.v = H.v = R.x = R.v = z.x = z.v = 0, Q = !1, ft(n, e, !0), K = [], q = null, n || lt(), W = !1;
			if (n && I.x === 0 && !G) {
				!Ge && !Fe && U.x < .08 && yt(void 0, void 0, 1, !1, !0);
				for (let e of [...o, Pt]) e && (e.stale = !0);
				K = [], $e = 0;
			}
			if (E) {
				if (G = !!n, n && !r) return W = !0;
				let t = n ? {
					omega: 2 * Math.PI / Math.max(g() ? f.menu.open : b.open, .05),
					zeta: 1 - p(b.openBounce, 0, .95)
				} : {
					omega: 2 * Math.PI / Math.max(g() ? f.menu.close : b.close, .05),
					zeta: 1 - p(b.closeBounce, 0, .95)
				};
				return W = a(I, n, t, e), ft(n, e, !1), !n && I.x <= .012 && Math.abs(I.v) <= .15 ? (I.x = I.v = 0, Oe || (Oe = !0, ft(0, e, !0), lt(), $()), W = !1) : Oe = !1, W;
			}
			if (g()) {
				let t = w ? f.morph : f.stretch;
				e *= n ? t.open : t.close;
			}
			if (n) De = 0, Q = !1;
			else if (w && q === null && I.x > .004 && De < d.closeDelay) return De += e, W = !0;
			let i = w && d.closeSoft > .5;
			if (!n && q === null && K.length > 1 && I.x > .004 && !i) {
				let e = (A?.querySelectorAll(ce).length ?? 0) * L.itemsGap + L.itemsFade, t = K.length - 1, n = (t) => w ? Math.abs(t.open - 1) < .012 && Math.abs(t.cross - 1) < .012 && t.calm > .95 && Math.abs(t.rc) < .01 && t.drop > .995 : t.open >= .995 && t.bridge <= .02 && t.reveal >= e;
				for (; t > 0 && n(K[t]);) t--;
				q = K[Math.min(t + 1, K.length - 1)].t;
			}
			if (n && q !== null) {
				let e = q;
				K = K.filter((t) => t.t <= e), $e = e, q = null, I.v = B.v = V.v = R.v = z.v = 0, G = I.x > .02;
			}
			if (q !== null) {
				if (q -= e * (w ? d.closePace : L.closeSpeed / Math.max(L.openSpeed, .1)), q <= 0) return q = null, K = [], I.x = I.v = B.x = B.v = V.x = V.v = H.x = H.v = R.x = R.v = z.x = z.v = 0, G = Qe = Ze = !1, ft(0, e, !0), vt(), lt(), $(), W = Q;
				let t = K.length - 2;
				for (; t > 0 && K[t].t > q;) t--;
				let n = K[t], r = K[t + 1], i = p((q - n.t) / Math.max(r.t - n.t, 1e-4));
				return I.x = S(n.open, r.open, i), R.x = S(n.bridge, r.bridge, i), z.x = S(n.rc, r.rc, i), B.x = S(n.cross, r.cross, i), V.x = S(n.calm, r.calm, i), H.x = S(n.drop, r.drop, i), H.v = 0, I.v = B.v = V.v = R.v = z.v = 0, Qe = n.snapped, Ze = Xe, ft(0, e, !1, S(n.reveal, r.reveal, i)), W = !0;
			}
			if (w) {
				let t = {
					omega: i ? d.closeSpeed : d.openSpeed * 1.5,
					zeta: 1
				}, r = Math.max(d.weight, .1);
				n && !G && (G = !0, I.x > .02 ? Ee = Math.max(d.openDelay, d.dropDelay) : (Ee = 0, z.v += d.kick / r)), n || (G = !1);
				let o = n === 1 && Ee < d.openDelay;
				n && (Ee += e);
				let s = o || a(I, n, n ? {
					omega: d.openSpeed,
					zeta: d.openDamping
				} : t, e), c = o || a(B, n, n ? {
					omega: d.crossSpeed,
					zeta: d.crossDamping
				} : t, e), l = o || a(V, n, n ? {
					omega: d.calmSpeed,
					zeta: 1
				} : t, e), u = n === 1 && Ee >= d.dropDelay, f = n === 1 && !u || a(H, u ? 1 : n, n ? {
					omega: d.dropSpeed,
					zeta: Math.min(d.dropDamping, 1)
				} : t, e), p = a(z, 0, n || Q ? {
					omega: d.swingSpeed / Math.sqrt(r),
					zeta: Math.min(d.swingDamping, .999)
				} : t, e);
				return p && Math.abs(z.x) < .006 && Math.abs(z.v) < .02 && (z.x = z.v = 0, p = !1), ft(n, e, !1), !n && Math.max(I.x, B.x, V.x) < .004 ? ((I.x || B.x || V.x) && (vt(), p = Q), I.x = I.v = B.x = B.v = V.x = V.v = H.x = H.v = 0, p || (z.x = z.v = 0, Q = !1), (Q || !Oe) && (lt(), $()), Oe = !Q, W = Q) : (Oe = !1, W = s || c || l || p || f, n && W && K.length < 1500 && ($e += e, K.push({
					t: $e,
					open: I.x,
					bridge: 0,
					rc: z.x,
					reveal: X,
					snapped: !1,
					cross: B.x,
					calm: V.x,
					drop: H.x
				})), W);
			}
			let s = Math.max(L.weight, .1), c = L.kick / s, l = a(I, n, n ? {
				omega: L.openSpeed,
				zeta: L.openDamping
			} : {
				omega: L.closeSpeed,
				zeta: .7
			}, e), u = r && (!n || I.x < L.detachAt), m = a(R, +!!u, u || !n ? pe : Qe ? me : {
				omega: L.snapSpeed,
				zeta: 1
			}, e);
			n && !G && I.x > .02 && (G = !0, z.v += c * .5), n || (G = Qe = !1), Ze && !Xe && n && !Qe && (Qe = !0, z.v += c), !Ze && Xe && !n && (z.v += c * .5), Ze = Xe;
			let h = a(z, 0, {
				omega: L.recoilSpeed / Math.sqrt(s),
				zeta: Math.min(L.recoilDamping, .999)
			}, e);
			h && Math.abs(z.x) < .006 && Math.abs(z.v) < .02 && (z.x = z.v = 0, h = !1);
			let _ = ft(n, e, !1);
			return !n && I.x < .004 && lt(), W = l || m || h || _, n && W && K.length < 1500 && ($e += e, K.push({
				t: $e,
				open: I.x,
				bridge: R.x,
				rc: z.x,
				reveal: X,
				snapped: Qe,
				cross: 0,
				calm: 0,
				drop: 0
			})), W;
		}, u = {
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
				let i = s(e, r);
				return St(e, r) || i;
			},
			lens: (t) => {
				t && Mt();
				let n = Dt();
				if (!n || (Ot(n), n.onPanel || n.grow && n.parted && et)) return null;
				let { a: r } = n, a = w ? Math.ceil(Math.abs(d.throw) * d.kick / (Math.sqrt(Math.max(d.weight, .1)) * Math.max(d.swingSpeed, 1))) : 0, o = Math.ceil(Math.max(0, n.stretch.x - 1) * r.width * .5), s = Math.ceil(Math.max(0, n.stretch.y - 1) * r.height * .5), c = {
					L: Math.floor(r.left - ie - o),
					T: Math.floor(r.top - ie - a - s),
					W: Math.ceil(r.width + 2 * (ie + o)) + 1,
					H: Math.ceil(r.height * 1.8 + 2 * (ie + s) + a) + 1
				}, l = n.sc * n.stretch.x, u = n.sc * n.stretch.y;
				mt(e, "transform-origin", `${r.left + r.width / 2 - c.L}px ${r.top + r.height / 2 - c.T}px`), mt(e, "scale", l === 1 && u === 1 ? "" : l === u ? (1 / l).toFixed(6) : `${(1 / l).toFixed(6)} ${(1 / u).toFixed(6)}`);
				let f = ae;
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
				tt = !1, delete t.dataset.glassReady, u.grow = 1, delete t.dataset.glassMorphing, A && (A.dataset.glassOff = ""), lt();
			}
		};
		M = u;
		let h = () => t.matches(":disabled, [aria-disabled='true']"), _ = (e) => {
			h() || e.button > 0 || l.has(e) || (Ge = !0, yt(e.clientX, e.clientY), $());
		}, v = () => {
			Ge = !1, $();
		}, y = null, x = (e) => {
			if (l.has(e) || e.button !== 0 || e.pointerType === "touch" || !(e.target instanceof Element)) return;
			let n = e.target.closest("[aria-haspopup]");
			n && t.contains(n) && !n.matches(":disabled, [data-disabled], [aria-disabled='true']") && (n.getAttribute("aria-expanded") === "true" || Y() || (e.stopPropagation(), y = {
				id: e.pointerId,
				control: n
			}, _(e)));
		}, C = (e) => {
			let t = y;
			if (!t || e.pointerId !== t.id || (y = null, Ge = !1, $(), e.type !== "pointerup" || !(e.target instanceof Node) || !t.control.contains(e.target))) return;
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
			l.add(n), t.control.dispatchEvent(n), $();
		}, ee = (e) => {
			e.pointerType !== "mouse" || h() || (We = !0, $());
		}, T = () => {
			Ge = We = !1, $();
		}, D = () => {
			Ke = !0;
		}, j = () => {
			Ke = !1;
		};
		addEventListener("keydown", D, { capture: !0 }), addEventListener("pointerdown", j, { capture: !0 }), t.addEventListener("pointerdown", x, { capture: !0 }), addEventListener("pointerup", C, { capture: !0 }), addEventListener("pointercancel", C, { capture: !0 }), t.addEventListener("pointerdown", _), t.addEventListener("pointerup", v), t.addEventListener("pointercancel", v), t.addEventListener("pointerenter", ee), t.addEventListener("pointerleave", T);
		let te = new IntersectionObserver(([e]) => {
			u.visible = e.isIntersecting, $();
		});
		te.observe(t);
		let ne = new ResizeObserver($);
		ne.observe(t);
		let P = (e) => {
			if (!(e.target instanceof Element)) for (let e of [...o, Pt]) e && (e.scrolled = !0);
			M && (M.repaint = !0), N && (N.repaint = !0), r.wake();
		};
		return addEventListener("scroll", P, {
			passive: !0,
			capture: !0
		}), r.add(u), () => {
			removeEventListener("keydown", D, { capture: !0 }), removeEventListener("pointerdown", j, { capture: !0 }), t.removeEventListener("pointerdown", x, { capture: !0 }), removeEventListener("pointerup", C, { capture: !0 }), removeEventListener("pointercancel", C, { capture: !0 }), t.removeEventListener("pointerdown", _), t.removeEventListener("pointerup", v), t.removeEventListener("pointercancel", v), t.removeEventListener("pointerenter", ee), t.removeEventListener("pointerleave", T);
			for (let e of [
				"--glass-sway-y",
				"--glass-sway-sx",
				"--glass-sway-sy",
				"--glass-label",
				"--glass-label-blur",
				"--glass-lit"
			]) t.style.removeProperty(e);
			delete t.dataset.glassAnchor, delete t.dataset.glassMorphing, ze(""), Ge = We = !1, r.remove(u), n.clearRect(0, 0, e.width, e.height), te.disconnect(), ne.disconnect(), removeEventListener("scroll", P, { capture: !0 });
			for (let e of o) clearTimeout(e.timer);
			delete t.dataset.glassReady, delete t.dataset.glassTone, M = null, k = null;
		};
	}, Pt = null;
	return {
		setTrigger: Nt,
		setPanel: (e, t, n) => {
			let r = e?.parentElement, i = e?.getContext("2d");
			if (!e || !r || !i) return () => {};
			let a = c();
			if (!a) return r.dataset.glassOff = "", () => {};
			O = a, A = r, j = t;
			let o = Pt = Te(), s = {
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
					let { a: i, c: a } = r, s = Math.floor(Math.min(i.left, a.left) - oe), c = w ? D * d.drop : 0, l = Math.floor(Math.min(i.top, a.top) - oe - Math.max(c, 0)), u = {
						L: s,
						T: l,
						W: Math.ceil(Math.max(i.right, a.right) + oe - s),
						H: Math.ceil(Math.max(i.bottom, a.bottom) + se + Math.max(-c, 0) - l)
					}, f = r.seam.left - s, p = r.seam.top - l;
					if (mt(e, "clip-path", r.parted || r.morph ? "" : `path(evenodd,"M0 0H${u.W}V${u.H}H0Z M${f} ${p}H${r.seam.right - s}V${r.seam.bottom - l}H${f}Z")`), n && r.blob) {
						let e = r.body.cx + r.blob.x, t = r.body.cy + r.blob.y;
						mt(n, "inset", `${(t - r.blob.hy - a.top - r.edge.top).toFixed(1)}px ${(a.right - e - r.blob.hx - r.edge.left).toFixed(1)}px ${(a.bottom - t - r.blob.hy - r.edge.top).toFixed(1)}px ${(e - r.blob.hx - a.left - r.edge.left).toFixed(1)}px`), mt(n, "border-radius", `${r.blob.r.toFixed(1)}px`), mt(n, "opacity", r.out.toFixed(3));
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
					} : {}, h = !r.parted && !r.morph && M ? M : void 0;
					return r.grow ? {
						...kt(u, r, o, $, r.card),
						...jt(r, u),
						reflection: r.parted ? void 0 : At(u, i.height),
						lightOf: h,
						left: s - a.left - r.edge.left,
						top: l - a.top - r.edge.top
					} : {
						...kt(u, r, o, $, r.parted ? 1 : r.morph ? r.card : 0),
						...m,
						lightOf: h,
						left: s - a.left - r.edge.left,
						top: l - a.top - r.edge.top
					};
				},
				drawn: () => {
					et || (et = !0, M && (M.dirty = !0));
				},
				lost: () => {
					r.dataset.glassOff = "";
				}
			};
			N = s;
			let l = (e) => !!e && !e.matches("[data-disabled], [aria-disabled='true']"), u = (e) => {
				e.button > 0 || !(e.target instanceof Element) || !l(e.target.closest(le)) || (yt(e.clientX, e.clientY, 1, !0), $());
			}, f = (e) => {
				if (e.key !== "Enter" && e.key !== " ") return;
				let t = document.activeElement?.closest(le) ?? r.querySelector(`${ce}[data-highlighted]`);
				if (!l(t) || !r.contains(t)) return;
				let n = t.getBoundingClientRect();
				yt(n.left + n.width / 2, n.top + n.height / 2, 1, !0), $();
			};
			r.addEventListener("pointerdown", u), r.addEventListener("keydown", f);
			let p = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g, m = new MutationObserver((e) => {
				let t = (r.getAttribute("style") ?? "").replace(p, "");
				e.every((e) => e.attributeName === "style") ? e.some((e) => (e.oldValue ?? "").replace(p, "") !== t) && (M && (M.repaint = !0), s.repaint = !0, a.wake()) : (Y() && (s.visible = !0), $());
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
				s.visible = e.isIntersecting, $();
			});
			return g.observe(r), a.add(s), $(), () => {
				a.remove(s), r.removeEventListener("pointerdown", u), r.removeEventListener("keydown", f), i.clearRect(0, 0, e.width, e.height), m.disconnect(), h.disconnect(), g.disconnect(), delete r.dataset.glassTone, N = null, clearTimeout(o.timer), Pt = null, et = !1, A = null, j = null, $();
			};
		},
		setTempo: (e) => {
			m = e, k && (e ? k.dataset.glassTempo = e : delete k.dataset.glassTempo);
		}
	};
}
var Ee = "[position-try-fallbacks:none]! data-[side=bottom]:-translate-y-1/2 data-[side=top]:translate-y-1/2 data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-0.5))] data-[side=top]:[transform:translateY(calc(var(--anchor-height)*0.5))]", H = "data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-1))] data-[side=top]:[transform:translateY(var(--anchor-height))]", De = (0, M.createContext)(null), Oe = {
	position: "absolute",
	zIndex: -1,
	maxWidth: "none",
	pointerEvents: "none",
	width: 0,
	height: 0
};
function ke({ popup: e }) {
	let t = (0, M.useRef)(null), n = (0, M.useRef)(null), r = (0, M.useRef)(null);
	return (0, M.useEffect)(() => e.setPanel(t.current, n.current, r.current), [e]), /* @__PURE__ */ (0, N.jsxs)(N.Fragment, { children: [
		/* @__PURE__ */ (0, N.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: Oe
		}),
		/* @__PURE__ */ (0, N.jsx)("span", {
			ref: n,
			"aria-hidden": !0,
			"data-glass-hold": ""
		}),
		/* @__PURE__ */ (0, N.jsx)("span", {
			ref: r,
			"aria-hidden": !0,
			"data-glass-card-shadow": ""
		})
	] });
}
function Ae({ popup: e }) {
	let t = (0, M.useRef)(null);
	return (0, M.useEffect)(() => e.setTrigger(t.current), [e]), /* @__PURE__ */ (0, N.jsxs)(N.Fragment, { children: [
		/* @__PURE__ */ (0, N.jsx)(w, {}),
		/* @__PURE__ */ (0, N.jsx)("style", {
			href: "liquid-glass-popup",
			precedence: "default",
			children: B
		}),
		/* @__PURE__ */ (0, N.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: Oe
		})
	] });
}
function je({ children: e, delay: t = 0, className: n }) {
	return /* @__PURE__ */ (0, N.jsxs)("span", {
		className: n,
		children: [/* @__PURE__ */ (0, N.jsx)("span", {
			className: "sr-only",
			children: e
		}), /* @__PURE__ */ (0, N.jsx)("span", {
			"aria-hidden": !0,
			style: { "--glass-at": `${t}s` },
			children: Array.from(e, (e, t) => /* @__PURE__ */ (0, N.jsx)("span", {
				"data-glass-char": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		})]
	});
}
var Me = (e) => M.Children.map(e, (e) => typeof e == "string" && e.trim() ? /* @__PURE__ */ (0, N.jsx)(je, { children: e }) : e);
function U({ matchWidth: e = !1, opening: t = "stretch", from: n = "top", tempo: r } = {}) {
	let i = (0, M.useMemo)(() => V(e, t, n), [
		e,
		t,
		n
	]);
	return i.setTempo(r), i;
}
export { H as a, U as c, j as d, Ee as i, A as l, De as n, I as o, ke as r, Me as s, Ae as t, k as u };
