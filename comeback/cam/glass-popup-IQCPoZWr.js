import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { n as r, t as i } from "./dom-snapshot-l-MGEeLN.js";
import { C as a, S as o, _ as s, a as c, b as l, c as u, f as d, h as f, i as p, l as m, m as h, n as g, p as _, r as v, s as y, u as b, v as x, w as ee, x as S, y as te } from "./engine-CDeSXBpO.js";
import { i as C, s as w } from "./glass-layer-D60hmvUW.js";
import { A as T, D as E, E as D, k as O } from "./use-primitive-pI7agA-m.js";
// node_modules/@ui-sdk/core/dist/foundation/kernel/selects.js
var k = (e) => typeof e == "object" && !!e && !Array.isArray(e), ne = /* @__PURE__ */ new WeakMap();
function A(e) {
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
function j(e) {
	let t = Object.entries(e).filter(([, e]) => k(e) || typeof e == "function" || e.length > 0), n = (e, t) => k(e) ? e.values(t) : typeof e == "function" ? e(t) : e, r = (e, r) => {
		let i = D(e, r);
		return t.map(([e, t]) => [e, n(t, i)]);
	};
	return {
		reading(t, r) {
			let i = D(t, r);
			return new Map(Object.entries(e).flatMap(([e, t]) => k(t) ? [] : [[e, n(t, i)]]));
		},
		selection(e, t) {
			let n = r(e, t);
			return n.length ? JSON.stringify(n) : "";
		},
		subscribe(t, n, i) {
			let a = [O(t.store, e, n)];
			for (let [o, s] of r(t, i)) {
				let r = e[o], i = k(r) ? r.moved : P;
				a.push(...s.map((e) => M(t.store, o, e, n, i))), i !== P && a.push(N(t.store, o, i, n));
			}
			return () => a.forEach((e) => e());
		}
	};
}
function M(e, t, n, r, i = P) {
	let a = N(e, t, i, () => {}), o = E(A(e).selectors, `${String(t)}:${n}`, r);
	return () => {
		o(), a();
	};
}
function N(e, t, n, r) {
	let { selecting: i } = A(e), a = i.get(t);
	a || i.set(t, a = /* @__PURE__ */ new Map());
	let o = E(a, n, r);
	return () => {
		o(), !a.size && i.get(t) === a && i.delete(t);
	};
}
function P(e, t, n) {
	if (e == null ? e = L(t, e) : t ??= L(e, t), F(e) && F(t)) {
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
var F = (e) => !!e && Object.getPrototypeOf(e) === Object.prototype, I = [], re = {}, L = (e, t) => Array.isArray(e) ? I : F(e) ? re : t, ie = /* @__PURE__ */ new WeakMap();
function R(e, t) {
	let n = ie.get(e);
	if (n) {
		n.push(t);
		return;
	}
	let r = [t];
	ie.set(e, r), T(() => {
		ie.delete(e);
		let t = {};
		for (let e of r) e(t);
		e.set(t);
	});
}
function ae(e, t, n) {
	let r = (n) => R(e, (r) => {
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
function oe(e, t, { now: n = !1 } = {}) {
	let r = (r) => n ? e.set({ [t]: r }) : R(e, (e) => e[t] = r);
	return r(!0), () => r(!1);
}
function se(e, t) {
	R(e, (n) => {
		n[t] === void 0 && e.get()[t] === null && (n[t] = !1);
	});
}
// src/components/liquid-glass/glass-popup.tsx
var z = /* @__PURE__ */ e(t(), 1), B = n(), ce = 120, le = .6, V = {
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
}, ue = .92, H = {
	alpha: .08,
	darkAlpha: .79,
	width: .3
};
V.tint, V.blur, H.alpha, H.width, V.frostMix, V.frostEdge, V.saturation, V.bendDepth, V.bendCurve, H.darkAlpha;
var de = 16, fe = 1, pe = 28, me = 56, U = p, he = ":is([role=option],[role=menuitem],[data-glass-item])", ge = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", _e = ":is([role=listbox],[role=menu],[data-glass-list])", ve = .07, ye = [
	"--glass-ride-x",
	"--glass-ride-y",
	"--glass-zoom",
	"--glass-clip",
	"--glass-soft"
], be = {
	omega: 28,
	zeta: 1
}, xe = {
	omega: 16,
	zeta: 1
}, Se = .3, Ce = 1.08, we = 1.04, Te = .08, Ee = .16, De = .7, Oe = {
	lift: .55,
	bloom: 7,
	alpha: .65
}, ke = {
	duration: .4,
	gap: .01,
	blur: 10
}, Ae = 1.06, je = 2, Me = (e, t) => e * (window.devicePixelRatio || 1) >= je ? `blur(${e.toFixed(t)}px)` : "";
function Ne(e, t, n, r, i) {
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
var Pe = `
${h}
${[...ye, "--glass-list-lit"].map((e) => `@property ${e}{syntax:'*';inherits:false}`).join("\n")}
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
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${ke.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${ke.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${ke.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`, Fe = () => ({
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
function Ie(e, t, n) {
	let p, h = () => ee(p) === "quick", C = t === "morph", T = t === "grow", E = n === "bottom" ? -1 : 1, D = null, O = null, k = null, ne = null, A = null, j = null, M = {
		x: 0,
		v: 0
	}, N = {
		x: 0,
		v: 0
	}, P = {
		x: 0,
		v: 0
	}, F = {
		x: 0,
		v: 0
	}, I = {
		x: 0,
		v: 0
	}, re = 0, L = {
		x: 0,
		v: 0
	}, ie = 0, R = !1, ae = {
		x: 0,
		v: 0
	}, oe = {
		x: 0,
		v: 0
	}, se = {
		x: 0,
		v: 0
	}, z = {
		x: 1,
		v: 0
	}, B = {
		x: 0,
		v: 0
	}, ke = {
		x: 0,
		v: 0
	}, je = {
		x: 0,
		y: 0
	}, Pe = 0, Ie = !1, Le = !1, Re = "", ze = (e) => {
		Re !== e && (Re = e, O && (e ? O.dataset.glassLabel = e : delete O.dataset.glassLabel));
	}, Be = 0, Ve = (e, t) => 1 - S(2, 2.4, e / Math.max(t, 1)), He = () => {
		let e = C ? m : g, t = C ? b : v;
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
	], it = le, at = V.tint, ot = [
		1,
		1,
		1
	], st = !0, ct = 24, Y = () => !!k && k.hasAttribute("data-open") && !k.hasAttribute("data-ending-style"), lt = () => ne?.getAnimations().forEach((e) => e.finish()), X = 0, Z = 0, ut = -1, dt = -1, ft = (e, t, n, r) => {
		if (!k) return !1;
		if (T) {
			let r = n ? e : S(y.contentFrom, Math.max(y.contentTo, y.contentFrom + .01), f(M.x));
			Z = !n && !e ? Math.min(r, Math.max(0, Z - t / Math.max(y.closeFade, .01))) : r, X = Z > 0 ? 99 : 0;
		} else if (C) {
			let r = n ? e : S(0, Math.max(u.contentFade, .01), f(I.x));
			Z = !n && !e && u.closeSoft > .5 ? Math.min(r, Math.max(0, Z - t / Math.max(u.closeFade, .01))) : r, X = Z > 0 ? 99 : 0;
		} else r === void 0 ? n ? (X = e ? 99 : 0, Z = e) : e ? (Z = 1, M.x > U.itemsAt && (X = Math.min(X + t, 99))) : (Z = Math.max(0, Z - t / ve), Z || (X = 0)) : (X = r, Z = Math.max(0, Z - t / ve));
		let i = k.style, a = (e, t) => {
			i.getPropertyValue(e) !== t && i.setProperty(e, t);
		}, o = k.querySelectorAll(he), s = o.length;
		if (X === 0) ut = -1;
		else if (ut < 0 || s !== dt) {
			ut = 0, dt = s;
			for (let e of o) ut = Math.max(ut, parseFloat(e.style.getPropertyValue("--glass-i") || getComputedStyle(e).getPropertyValue("--glass-i")) || 0);
		}
		let c = Math.max(U.itemsFade, .01);
		a("--glass-items", (ut < 0 ? X : Math.min(X, Math.max(ut, s) * U.itemsGap + c)).toFixed(3)), a("--glass-out", Z.toFixed(3)), a("--glass-gap", String(U.itemsGap)), a("--glass-fade", String(c));
		let l = !C && !T && (!!e || r !== void 0) && X < s * U.itemsGap + U.itemsFade;
		return l !== "glassArriving" in k.dataset && (l ? k.dataset.glassArriving = "" : delete k.dataset.glassArriving), C || T ? !1 : e ? l : Z > 0;
	}, pt = /* @__PURE__ */ new WeakMap(), mt = (e, t, n) => {
		let r = pt.get(e);
		r || pt.set(e, r = {}), r[t] !== n && (r[t] = n, e.style.setProperty(t, n));
	}, ht = null, gt = () => ht?.isConnected && k?.contains(ht) ? ht : ht = k?.querySelector(_e) ?? null, _t = () => {
		let e = k?.getBoundingClientRect();
		return e && e.width > 2 && e.height > 2 ? e : null;
	}, Q = !1, vt = () => {
		if (!C || !O || u.closeSoft > .5) return;
		let e = _t(), t = O.getBoundingClientRect(), n = e ? e.top + e.height / 2 - (t.top + t.height / 2) : 0;
		P.x = 0, P.v = (n < -4 ? 1 : -1) * u.kick * u.closeKick / Math.max(u.weight, .1), Q = P.v !== 0;
	}, $ = () => {
		A && (A.dirty = !0), j && (j.dirty = !0), D?.wake();
	}, yt = (e, t, n = 1, r = !1, i = !r && !Y()) => {
		if (!O || T && r) return;
		T && (i = !1);
		let a = O.getBoundingClientRect();
		B.x < .08 && (ke.x = ke.v = 0);
		let o = r ? 1e400 : .5;
		je.x = e === void 0 ? 0 : f(e - (a.left + a.width / 2), -a.width * o, a.width * o), je.y = t === void 0 ? 0 : f(t - (a.top + a.height / 2), -a.height * o, a.height * o), Be = Ve(O.offsetWidth, O.offsetHeight);
		let s = He();
		Ue = Math.min(Math.max(B.x, 0) + n * (r ? s.select : 1), s.stack), Ie = i, Le = r, Pe = s.hold;
	}, bt = (e) => {
		let t = Ie && Y(), n = He(), r = t ? M.x < n.coverUntil : Ge || A?.held === !0 || Pe > 0;
		Pe = Math.max(0, Pe - e);
		let i = o(B, r ? Ue : 0, {
			omega: r ? n.riseSpeed : t ? n.coverFadeSpeed : n.fadeSpeed,
			zeta: 1
		}, e), a = o(ke, r || B.x > .004 ? 1 : 0, {
			omega: n.spreadSpeed,
			zeta: 1
		}, e);
		return Pe > 0 || i || a && B.x > .004;
	}, xt = () => 1 + 12 / Math.max(O?.offsetWidth ?? 1, 1), St = (e, t) => {
		if (!O) return !1;
		let n = !Y() && M.x < .004;
		if (t) return ae.x = oe.x = se.x = ae.v = oe.v = se.v = z.v = 0, z.x = 1, B.x = B.v = ke.x = ke.v = Pe = 0, A && (A.grow = 1), Je = 0, Ye = n, ze(""), !1;
		n && !Ye && (C && u.closeSoft > .5 || (Je = Ee), C && u.closeSoft <= .5 && B.x < De && yt(void 0, void 0, De - Math.max(B.x, 0), !1, !1), C && ze("in")), n || ze(""), Ye = n;
		let r = Je > 0;
		Je = Math.max(0, Je - e);
		let i = (We || r) && n ? 1 : 0;
		A && (A.pull = n);
		let a = (Ge || A?.held === !0) && n, s = a ? Math.min(Ce, xt()) : i ? Math.min(we, xt()) : 1, c = o(ae, +!!a, _.press, e), l = o(oe, i, _.hoverX, e), d = o(se, i, _.hoverY, e), f = o(z, s, _.press, e);
		A && (A.grow = z.x);
		let p = bt(e);
		return c || l || d || f || p || r;
	}, Ct = () => ({
		frost: at,
		blur: V.blur,
		bendCurve: V.bendCurve,
		bendDepth: V.bendDepth,
		borderAlpha: st ? H.alpha : H.darkAlpha,
		borderWidth: H.width,
		color: ot,
		saturation: V.saturation,
		borderShade: +!st
	}), wt = () => {
		if (!O) return null;
		let e = O.getBoundingClientRect(), t = Math.max(.5, Number(z.x.toFixed(4))), n = {
			x: A?.pulled?.sx ?? 1,
			y: A?.pulled?.sy ?? 1
		}, r = t === 1 && n.x === 1 && n.y === 1 ? e : new DOMRect(e.left + (e.width - O.offsetWidth) / 2, e.top + (e.height - O.offsetHeight) / 2, O.offsetWidth, O.offsetHeight);
		if (r.width < 2 || r.height < 2) return null;
		Be = Ve(r.width, r.height);
		let i = x(1, Math.min(Ce, xt()), f(ae.x, -.12, 1.15)), a = r.height * Te, o = _t(), s = f(N.x, 0, 1.1), c = Math.round(P.x * 128) / 128, l = C ? 0 : c;
		o && (J = o.top < r.top ? -1 : 1);
		let d = o ? s * S(0, .6, f(M.x)) : 0, p = {
			cx: r.left + r.width / 2,
			cy: r.top + r.height / 2 + J * (U.triggerSag * d - U.triggerJolt * l) + (C ? E * u.throw * c : 0),
			hx: (r.width / 2 * i + a * oe.x) * n.x - 1.5 * d + 3.2 * l,
			hy: (r.height / 2 * i + a * se.x) * n.y + d - 2 * l
		}, m, h = 0;
		if (Xe = !1, o && !C && !T) {
			let e = f(M.x, -.04, 1.08), t = f(e), n = J < 0 ? r.top : r.bottom, i = J < 0 ? o.bottom : o.top, a = J < 0 ? o.top : o.bottom, c = J * U.panelJolt * l * S(0, .35, t), u = x(n - J * 6, i - J * U.neckPull * s, S(0, Se, t)) + c, d = x(n - J, a, e) + c * .5, g = x(r.width * .3, o.width / 2, e) * (1 - .012 * l), _ = Math.max(Math.abs(d - u) / 2, .5);
			h = S(0, 48, J * (d - n));
			let v = 1 - S(2, 2.4, r.width / r.height), y = Math.max(x(U.neckSoftness, U.smallNeckSoftness, v) * s * S(0, 90, J * (d - n)), .05);
			Xe = y > 2 * Math.max(J * (u - (p.cy + J * p.hy)), 0), m = {
				x: x(p.cx, o.left + o.width / 2, t) - p.cx,
				y: (u + d) / 2 - p.cy,
				hx: g,
				hy: _,
				r: Math.min(x(ct, ct * 1.8, s), g, _),
				k: y,
				neck: {
					x: 0,
					w: Math.max(r.width * x(.2, .6, f(s)), v * r.height * x(U.smallNeck, U.smallNeckWide, f(s)))
				},
				fade: {
					amount: f(U.smallEdgeFade) * v,
					reach: U.smallEdgeReach
				},
				material: Ct()
			};
		}
		let g;
		if (o && C && k) {
			let e = Math.abs(o.height - r.height) >= Math.abs(o.width - r.width), t = M.x, n = F.x, i = f(1 - u.pinch * (t - n), .5, 1.3), a = Math.max(x(x(Math.min(p.hx, p.hy), p.hx, f(u.seed)), o.width / 2, e ? n : t) * (e ? i : 1), 1), s = Math.max(x(p.hy, o.height / 2, e ? t : n) * (e ? 1 : i), 1), c = x(p.cx, o.left + o.width / 2, e ? n : t), l = x(p.cy, o.top + o.height / 2, e ? t : n) - E * u.drop * (f(t) - Math.min(L.x, f(t))), d = Math.min(x(Math.min(a, s), ct, S(Math.min(u.cornersFrom, .99), 1, f(I.x))), a, s), _ = gt();
			h = S(0, 48, 2 * Math.max(a - p.hx, s - p.hy)), m = {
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
				zoomX: x(1, f(b * f(v / b, 1 / Ae, Ae), .1, 1.5), f(u.zoom)),
				zoomY: x(1, f(b * f(y / b, 1 / Ae, Ae), .1, 1.5), f(u.zoom)),
				list: _ && {
					L: o.left + k.clientLeft + _.offsetLeft,
					T: o.top + k.clientTop + _.offsetTop,
					W: _.offsetWidth,
					H: _.offsetHeight
				}
			};
		}
		let _;
		if (o && T && k) {
			let e = M.x, t = o.top >= r.bottom - .5 || o.bottom <= r.top + .5, n = o.left >= r.right - .5 || o.right <= r.left + .5, i = Math.abs(o.left + o.width / 2 - p.cx) / Math.max(o.width, 1), a = Math.abs(o.top + o.height / 2 - p.cy) / Math.max(o.height, 1), s = t === n ? a >= i : t, c = (t) => e >= 1 ? e : t ? 1 - (1 - Math.max(e, 0)) ** y.lead : Math.max(e, 0) ** y.follow, l = c(!s), u = c(s), d = Math.max(x(p.hx, o.width / 2, l), .5), g = Math.max(x(p.hy, o.height / 2, u), .5), v = x(p.cx, o.left + o.width / 2, l), b = x(p.cy, o.top + o.height / 2, u), ee = Math.min(d, g), te = f(e), C = x(Math.min(p.hx, p.hy), Math.min(ct, ee), te), w = Math.min(ee, Math.max(C, 2 * y.round * ee)), T = Math.min(ee, x(C, w, 1 - S(y.roundFrom, Math.max(y.roundUntil, y.roundFrom + .01), te))), E = gt();
			h = S(0, 48, 2 * Math.max(d - p.hx, g - p.hy)), m = {
				x: v - p.cx,
				y: b - p.cy,
				hx: d,
				hy: g,
				r: T,
				k: .05,
				material: Ct()
			}, _ = {
				cx: v,
				cy: b,
				hx: d,
				hy: g,
				r: T,
				list: E && {
					L: o.left + k.clientLeft + E.offsetLeft,
					T: o.top + k.clientTop + E.offsetTop,
					W: E.offsetWidth,
					H: E.offsetHeight
				}
			};
		}
		let v = f(M.x), b = o ? T ? S(y.frostFrom, Math.max(y.frostTo, y.frostFrom + .01), v) : C ? S(u.frostFrom, Math.max(u.frostTo, u.frostFrom + .01), f(I.x)) : (1 - S(0, .35, f(s))) * S(.35, .8, v) : 0, ee = {
			y: p.cy - (r.top + r.height / 2),
			sx: 1 + (3.2 * l - 1.5 * d) / (r.width / 2),
			sy: 1 + (d - 2 * l) / (r.height / 2)
		}, te = o ? .75 * J * U.panelJolt * l * S(0, .35, f(M.x)) : 0, w = He(), D = Ie && m && w.cover > 0 ? S(0, 1, v) : 0, ne = f(ke.x), j = C && Le && u.closeSoft > .5 && !Y(), re = j ? 1 - S(0, 1, v) : 0, ie = r.height * t * (Le ? w.selectReach + w.selectSpread * ne : w.reach + w.spread * ne), R = B.x > .004 ? {
			x: x(x(je.x, 0, re), m?.x ?? 0, D),
			y: x(x(je.y - ee.y, 0, re), m?.y ?? 0, D),
			r: x(x(ie, Math.min(ie, r.height * t * u.closeGlowReach), re), Math.max(ie, 2 * w.cover * Math.hypot(m?.hx ?? 0, m?.hy ?? 0)), D),
			amount: Math.max(0, B.x) * w.amount * (Le && !j ? S(Math.min(w.selectLeave, .99), 1, v) : 1),
			blob: Ie || Le ? 1 : 0,
			spill: w.halo
		} : void 0, ce = {
			hostLeft: O.clientLeft,
			hostTop: O.clientTop,
			left: k?.clientLeft ?? 0,
			top: k?.clientTop ?? 0
		}, le = !!g && et && (v >= .004 || Y()), V = window.devicePixelRatio || 1, ue = (e) => Math.round(e * V) / V, H = {
			left: ue(r.left),
			top: ue(r.top),
			right: ue(r.right),
			bottom: ue(r.bottom)
		}, de = !!_ && b >= .999 && v >= y.labelTo;
		return {
			a: r,
			c: o,
			sc: t,
			stretch: n,
			seam: H,
			body: p,
			blob: m,
			t: v,
			card: b,
			out: h,
			sway: ee,
			ride: te,
			lit: R,
			edge: ce,
			morph: g,
			grow: _,
			onPanel: le,
			parted: T ? de : C ? !!m && b >= .999 : b > 0 && !Xe
		};
	}, Tt = null, Et = !1, Dt = () => (Et || (Et = !0, Tt = wt(), queueMicrotask(() => Et = !1)), Tt), Ot = (e) => {
		let t = (e, t, n, r) => {
			e && (n === r ? e.style.removeProperty(t) : e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n));
		}, n = gt();
		if (t(O, "--glass-sway-y", `${e.sway.y.toFixed(2)}px`, "0.00px"), t(O, "--glass-sway-sx", e.sway.sx.toFixed(4), "1.0000"), t(O, "--glass-sway-sy", e.sway.sy.toFixed(4), "1.0000"), T) {
			let r = e.grow ? S(y.labelFrom, Math.max(y.labelTo, y.labelFrom + .01), e.t) : 0;
			O && r > 0 != "glassMorphing" in O.dataset && (r > 0 ? O.dataset.glassMorphing = "" : delete O.dataset.glassMorphing), t(O, "--glass-label", (1 - r).toFixed(3), "1.000"), t(O, "--glass-label-blur", `${(y.labelBlur * r).toFixed(2)}px`, "0.00px");
			let i = e.grow, a = i?.list, o = i && a ? [
				i.cy - i.hy - a.T,
				a.L + a.W - (i.cx + i.hx),
				a.T + a.H - (i.cy + i.hy),
				i.cx - i.hx - a.L
			] : null;
			t(n, "--glass-clip", i && o && Z > 0 && o.some((e) => e > .5) ? `inset(${o.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${i.r.toFixed(1)}px)` : "", ""), t(n, "--glass-soft", Me(Z > 0 && Z < 1 ? y.contentBlur * (1 - Z) : 0, 1), "");
			return;
		}
		if (!C) return t(n, "--glass-ride-y", `${e.ride.toFixed(2)}px`, "0.00px");
		let r = S(0, u.labelOut, e.t);
		O && r > 0 != "glassMorphing" in O.dataset && (r > 0 ? O.dataset.glassMorphing = "" : delete O.dataset.glassMorphing), t(O, "--glass-label", (1 - r).toFixed(3), "1.000"), t(O, "--glass-label-blur", `${(u.labelBlur * r).toFixed(2)}px`, "0.00px");
		let i = e.morph, a = i?.list, o = (t, n) => {
			if (!e.lit) return "";
			let r = Math.hypot(t - e.lit.x, n - e.lit.y) / Math.max(e.lit.r, 1), i = e.lit.amount * Math.exp(-r * r);
			return i < .02 ? "" : `brightness(${(1 + i * Oe.lift).toFixed(3)}) drop-shadow(0 0 ${(Oe.bloom * Math.min(i, 1)).toFixed(1)}px rgb(255 255 255 / ${(Oe.alpha * Math.min(i / 2, 1)).toFixed(3)}))`;
		};
		if (t(O, "--glass-lit", o(0, 0), ""), t(n, "--glass-list-lit", i && e.lit?.blob ? o(i.cx - e.body.cx, i.cy - e.body.cy) : "", ""), !i || !a || !e.c || Math.abs(M.x - 1) < .001 && Math.abs(F.x - 1) < .001 && I.x > .999 && L.x > .9995) {
			for (let e of ye) t(n, e, "", "");
			return;
		}
		let s = Ne(i, (a.L + a.W / 2 - (e.c.left + e.c.width / 2)) * i.zoomX, (a.T + a.H / 2 - (e.c.top + e.c.height / 2)) * i.zoomY, a.W / 2 * i.zoomX, a.H / 2 * i.zoomY), c = i.zoomX * s, l = i.zoomY * s, d = a.L + a.W / 2, p = a.T + a.H / 2, m = i.cx + (d - (e.c.left + e.c.width / 2)) * c, h = i.cy + (p - (e.c.top + e.c.height / 2)) * l, g = [
			a.H / 2 + (i.cy - i.hy - h) / l,
			a.W / 2 - (i.cx + i.hx - m) / c,
			a.H / 2 - (i.cy + i.hy - h) / l,
			a.W / 2 + (i.cx - i.hx - m) / c
		], _ = u.contentBlur * (1 - S(0, 1, f(I.x)));
		t(n, "--glass-ride-x", `${(m - d).toFixed(2)}px`, ""), t(n, "--glass-ride-y", `${(h - p).toFixed(2)}px`, ""), t(n, "--glass-zoom", `${c.toFixed(4)} ${l.toFixed(4)}`, ""), t(n, "--glass-clip", `inset(${g.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / c).toFixed(1)}px / ${(i.r / l).toFixed(1)}px)`, ""), t(n, "--glass-soft", Me(_, 2), "");
	}, kt = (e, t, n, i, a = 0) => {
		let o = t.a.height * t.sc / ce;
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
			bevel: ce * .42,
			shadow: .12 * x(.55, 1, t.t),
			shadowSoftness: 34 * x(.6, 1, t.t),
			shadowOffset: 22 * x(.5, 1, t.t),
			strength: 1 - a,
			tune: {
				bendCurve: x(1.6, V.bendCurve, a),
				bendDepth: x(1, V.bendDepth, a),
				saturation: x(1, V.saturation, a),
				frostEdge: V.frostEdge,
				fresnel: 1 - a
			},
			color: a > 0 ? te(rt, ot, a) : rt,
			border: a > 0 ? st ? [
				0,
				0,
				0
			] : [
				1,
				1,
				1
			] : void 0,
			borderAlpha: a > 0 ? a * (st ? H.alpha : H.darkAlpha) : void 0,
			borderWidth: a > 0 ? H.width : void 0,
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
					if (clearTimeout(n.timer), n.timer = 0, m && p && !h && !W && w((e) => n.timer = e, () => {
						n.stale = !0, A && (A.repaint = !0), j && (j.repaint = !0), D?.wake();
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
							skip: (e) => e === O || e === k || e.hasAttribute("data-glass-skip"),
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
				blur: V.blur * a,
				blurMix: V.frostMix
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
				skip: (e) => e === O || e === k || e.hasAttribute("data-glass-skip"),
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
		if (!O || !D) return;
		let t = D.resolveColor(a(O.parentElement));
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
		], it = le, at = n ? V.tint : V.darkTint, ot = n ? [
			1,
			1,
			1
		] : V.dark, "glassFill" in O.dataset) {
			let e = "glassReady" in O.dataset;
			e && delete O.dataset.glassReady;
			let t = D.resolveColor(getComputedStyle(O).backgroundColor);
			e && (O.dataset.glassReady = ""), t[3] > .02 && (rt = [
				t[0],
				t[1],
				t[2]
			], it = 1, at = ue, ot = rt, n = .2126 * rt[0] + .7152 * rt[1] + .0722 * rt[2] > .5);
		}
		st = n;
		let r = n ? "light" : "dark";
		if (O.dataset.glassTone !== r && (O.dataset.glassTone = r), k) {
			k.dataset.glassTone !== r && (k.dataset.glassTone = r), ct = parseFloat(getComputedStyle(k).borderTopLeftRadius) || 24;
			let t = `${O.offsetWidth}px`;
			e && k.style.width !== t && (k.style.width = t);
		}
	}, Nt = (e) => {
		let t = e?.parentElement, n = e?.getContext("2d");
		if (D = s(), !e || !t || !n || !D) return () => {};
		let r = D;
		O = t, t.dataset.glassAnchor = "", p && (t.dataset.glassTempo = p);
		let i = Fe(), a = [i], l = (e, t) => {
			let n = +!!Y(), r = !!_t();
			if (t) return M.x = F.x = I.x = L.x = n, M.v = F.v = I.v = L.v = N.x = N.v = P.x = P.v = 0, Q = !1, ft(n, e, !0), K = [], q = null, n || lt(), W = !1;
			if (n && M.x === 0 && !G) {
				!Ge && !Pe && B.x < .08 && yt(void 0, void 0, 1, !1, !0);
				for (let e of [...a, Pt]) e && (e.stale = !0);
				K = [], $e = 0;
			}
			if (T) {
				if (G = !!n, n && !r) return W = !0;
				let t = n ? {
					omega: 2 * Math.PI / Math.max(h() ? d.menu.open : y.open, .05),
					zeta: 1 - f(y.openBounce, 0, .95)
				} : {
					omega: 2 * Math.PI / Math.max(h() ? d.menu.close : y.close, .05),
					zeta: 1 - f(y.closeBounce, 0, .95)
				};
				return W = o(M, n, t, e), ft(n, e, !1), !n && M.x <= .012 && Math.abs(M.v) <= .15 ? (M.x = M.v = 0, R || (R = !0, ft(0, e, !0), lt(), $()), W = !1) : R = !1, W;
			}
			if (h()) {
				let t = C ? d.morph : d.stretch;
				e *= n ? t.open : t.close;
			}
			if (n) ie = 0, Q = !1;
			else if (C && q === null && M.x > .004 && ie < u.closeDelay) return ie += e, W = !0;
			let i = C && u.closeSoft > .5;
			if (!n && q === null && K.length > 1 && M.x > .004 && !i) {
				let e = (k?.querySelectorAll(he).length ?? 0) * U.itemsGap + U.itemsFade, t = K.length - 1, n = (t) => C ? Math.abs(t.open - 1) < .012 && Math.abs(t.cross - 1) < .012 && t.calm > .95 && Math.abs(t.rc) < .01 && t.drop > .995 : t.open >= .995 && t.bridge <= .02 && t.reveal >= e;
				for (; t > 0 && n(K[t]);) t--;
				q = K[Math.min(t + 1, K.length - 1)].t;
			}
			if (n && q !== null) {
				let e = q;
				K = K.filter((t) => t.t <= e), $e = e, q = null, M.v = F.v = I.v = N.v = P.v = 0, G = M.x > .02;
			}
			if (q !== null) {
				if (q -= e * (C ? u.closePace : U.closeSpeed / Math.max(U.openSpeed, .1)), q <= 0) return q = null, K = [], M.x = M.v = F.x = F.v = I.x = I.v = L.x = L.v = N.x = N.v = P.x = P.v = 0, G = Qe = Ze = !1, ft(0, e, !0), vt(), lt(), $(), W = Q;
				let t = K.length - 2;
				for (; t > 0 && K[t].t > q;) t--;
				let n = K[t], r = K[t + 1], i = f((q - n.t) / Math.max(r.t - n.t, 1e-4));
				return M.x = x(n.open, r.open, i), N.x = x(n.bridge, r.bridge, i), P.x = x(n.rc, r.rc, i), F.x = x(n.cross, r.cross, i), I.x = x(n.calm, r.calm, i), L.x = x(n.drop, r.drop, i), L.v = 0, M.v = F.v = I.v = N.v = P.v = 0, Qe = n.snapped, Ze = Xe, ft(0, e, !1, x(n.reveal, r.reveal, i)), W = !0;
			}
			if (C) {
				let t = {
					omega: i ? u.closeSpeed : u.openSpeed * 1.5,
					zeta: 1
				}, r = Math.max(u.weight, .1);
				n && !G && (G = !0, M.x > .02 ? re = Math.max(u.openDelay, u.dropDelay) : (re = 0, P.v += u.kick / r)), n || (G = !1);
				let a = n === 1 && re < u.openDelay;
				n && (re += e);
				let s = a || o(M, n, n ? {
					omega: u.openSpeed,
					zeta: u.openDamping
				} : t, e), c = a || o(F, n, n ? {
					omega: u.crossSpeed,
					zeta: u.crossDamping
				} : t, e), l = a || o(I, n, n ? {
					omega: u.calmSpeed,
					zeta: 1
				} : t, e), d = n === 1 && re >= u.dropDelay, f = n === 1 && !d || o(L, d ? 1 : n, n ? {
					omega: u.dropSpeed,
					zeta: Math.min(u.dropDamping, 1)
				} : t, e), p = o(P, 0, n || Q ? {
					omega: u.swingSpeed / Math.sqrt(r),
					zeta: Math.min(u.swingDamping, .999)
				} : t, e);
				return p && Math.abs(P.x) < .006 && Math.abs(P.v) < .02 && (P.x = P.v = 0, p = !1), ft(n, e, !1), !n && Math.max(M.x, F.x, I.x) < .004 ? ((M.x || F.x || I.x) && (vt(), p = Q), M.x = M.v = F.x = F.v = I.x = I.v = L.x = L.v = 0, p || (P.x = P.v = 0, Q = !1), (Q || !R) && (lt(), $()), R = !Q, W = Q) : (R = !1, W = s || c || l || p || f, n && W && K.length < 1500 && ($e += e, K.push({
					t: $e,
					open: M.x,
					bridge: 0,
					rc: P.x,
					reveal: X,
					snapped: !1,
					cross: F.x,
					calm: I.x,
					drop: L.x
				})), W);
			}
			let s = Math.max(U.weight, .1), c = U.kick / s, l = o(M, n, n ? {
				omega: U.openSpeed,
				zeta: U.openDamping
			} : {
				omega: U.closeSpeed,
				zeta: .7
			}, e), p = r && (!n || M.x < U.detachAt), m = o(N, +!!p, p || !n ? be : Qe ? xe : {
				omega: U.snapSpeed,
				zeta: 1
			}, e);
			n && !G && M.x > .02 && (G = !0, P.v += c * .5), n || (G = Qe = !1), Ze && !Xe && n && !Qe && (Qe = !0, P.v += c), !Ze && Xe && !n && (P.v += c * .5), Ze = Xe;
			let g = o(P, 0, {
				omega: U.recoilSpeed / Math.sqrt(s),
				zeta: Math.min(U.recoilDamping, .999)
			}, e);
			g && Math.abs(P.x) < .006 && Math.abs(P.v) < .02 && (P.x = P.v = 0, g = !1);
			let _ = ft(n, e, !1);
			return !n && M.x < .004 && lt(), W = l || m || g || _, n && W && K.length < 1500 && ($e += e, K.push({
				t: $e,
				open: M.x,
				bridge: N.x,
				rc: P.x,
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
			choices: T,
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
				let { a: r } = n, a = C ? Math.ceil(Math.abs(u.throw) * u.kick / (Math.sqrt(Math.max(u.weight, .1)) * Math.max(u.swingSpeed, 1))) : 0, o = Math.ceil(Math.max(0, n.stretch.x - 1) * r.width * .5), s = Math.ceil(Math.max(0, n.stretch.y - 1) * r.height * .5), c = {
					L: Math.floor(r.left - de - o),
					T: Math.floor(r.top - de - a - s),
					W: Math.ceil(r.width + 2 * (de + o)) + 1,
					H: Math.ceil(r.height * 1.8 + 2 * (de + s) + a) + 1
				}, l = n.sc * n.stretch.x, d = n.sc * n.stretch.y;
				mt(e, "transform-origin", `${r.left + r.width / 2 - c.L}px ${r.top + r.height / 2 - c.T}px`), mt(e, "scale", l === 1 && d === 1 ? "" : l === d ? (1 / l).toFixed(6) : `${(1 / l).toFixed(6)} ${(1 / d).toFixed(6)}`);
				let f = fe;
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
				tt = !1, delete t.dataset.glassReady, m.grow = 1, delete t.dataset.glassMorphing, k && (k.dataset.glassOff = ""), lt();
			}
		};
		A = m;
		let g = () => t.matches(":disabled, [aria-disabled='true']"), _ = (e) => {
			g() || e.button > 0 || c.has(e) || (Ge = !0, yt(e.clientX, e.clientY), $());
		}, v = () => {
			Ge = !1, $();
		}, b = null, ee = (e) => {
			if (c.has(e) || e.button !== 0 || e.pointerType === "touch" || !(e.target instanceof Element)) return;
			let n = e.target.closest("[aria-haspopup]");
			n && t.contains(n) && !n.matches(":disabled, [data-disabled], [aria-disabled='true']") && (n.getAttribute("aria-expanded") === "true" || Y() || (e.stopPropagation(), b = {
				id: e.pointerId,
				control: n
			}, _(e)));
		}, S = (e) => {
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
		}, te = (e) => {
			e.pointerType !== "mouse" || g() || (We = !0, $());
		}, w = () => {
			Ge = We = !1, $();
		}, E = () => {
			Ke = !0;
		}, ne = () => {
			Ke = !1;
		};
		addEventListener("keydown", E, { capture: !0 }), addEventListener("pointerdown", ne, { capture: !0 }), t.addEventListener("pointerdown", ee, { capture: !0 }), addEventListener("pointerup", S, { capture: !0 }), addEventListener("pointercancel", S, { capture: !0 }), t.addEventListener("pointerdown", _), t.addEventListener("pointerup", v), t.addEventListener("pointercancel", v), t.addEventListener("pointerenter", te), t.addEventListener("pointerleave", w);
		let ae = new IntersectionObserver(([e]) => {
			m.visible = e.isIntersecting, $();
		});
		ae.observe(t);
		let oe = new ResizeObserver($);
		oe.observe(t);
		let se = (e) => {
			if (!(e.target instanceof Element)) for (let e of [...a, Pt]) e && (e.scrolled = !0);
			A && (A.repaint = !0), j && (j.repaint = !0), r.wake();
		};
		return addEventListener("scroll", se, {
			passive: !0,
			capture: !0
		}), r.add(m), () => {
			removeEventListener("keydown", E, { capture: !0 }), removeEventListener("pointerdown", ne, { capture: !0 }), t.removeEventListener("pointerdown", ee, { capture: !0 }), removeEventListener("pointerup", S, { capture: !0 }), removeEventListener("pointercancel", S, { capture: !0 }), t.removeEventListener("pointerdown", _), t.removeEventListener("pointerup", v), t.removeEventListener("pointercancel", v), t.removeEventListener("pointerenter", te), t.removeEventListener("pointerleave", w);
			for (let e of [
				"--glass-sway-y",
				"--glass-sway-sx",
				"--glass-sway-sy",
				"--glass-label",
				"--glass-label-blur",
				"--glass-lit"
			]) t.style.removeProperty(e);
			delete t.dataset.glassAnchor, delete t.dataset.glassMorphing, ze(""), Ge = We = !1, r.remove(m), n.clearRect(0, 0, e.width, e.height), ae.disconnect(), oe.disconnect(), removeEventListener("scroll", se, { capture: !0 });
			for (let e of a) clearTimeout(e.timer);
			delete t.dataset.glassReady, delete t.dataset.glassTone, A = null, O = null;
		};
	}, Pt = null;
	return {
		setTrigger: Nt,
		setPanel: (e, t, n) => {
			let r = e?.parentElement, i = e?.getContext("2d");
			if (!e || !r || !i) return () => {};
			let a = s();
			if (!a) return r.dataset.glassOff = "", () => {};
			D = a, k = r, ne = t;
			let o = Pt = Fe(), c = {
				canvas: e,
				ctx: i,
				dirty: !0,
				visible: r.hasAttribute("data-open"),
				choices: T,
				step: () => W,
				lens: (t) => {
					t && Mt();
					let r = Dt();
					if (!r?.c || r.t < .004 && !Y()) return et = !1, null;
					let { a: i, c: a } = r, s = Math.floor(Math.min(i.left, a.left) - pe), c = C ? E * u.drop : 0, l = Math.floor(Math.min(i.top, a.top) - pe - Math.max(c, 0)), d = {
						L: s,
						T: l,
						W: Math.ceil(Math.max(i.right, a.right) + pe - s),
						H: Math.ceil(Math.max(i.bottom, a.bottom) + me + Math.max(-c, 0) - l)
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
					} : {}, h = !r.parted && !r.morph && A ? A : void 0;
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
					et || (et = !0, A && (A.dirty = !0));
				},
				lost: () => {
					r.dataset.glassOff = "";
				}
			};
			j = c;
			let l = (e) => !!e && !e.matches("[data-disabled], [aria-disabled='true']"), d = (e) => {
				e.button > 0 || !(e.target instanceof Element) || !l(e.target.closest(ge)) || (yt(e.clientX, e.clientY, 1, !0), $());
			}, f = (e) => {
				if (e.key !== "Enter" && e.key !== " ") return;
				let t = document.activeElement?.closest(ge) ?? r.querySelector(`${he}[data-highlighted]`);
				if (!l(t) || !r.contains(t)) return;
				let n = t.getBoundingClientRect();
				yt(n.left + n.width / 2, n.top + n.height / 2, 1, !0), $();
			};
			r.addEventListener("pointerdown", d), r.addEventListener("keydown", f);
			let p = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g, m = new MutationObserver((e) => {
				let t = (r.getAttribute("style") ?? "").replace(p, "");
				e.every((e) => e.attributeName === "style") ? e.some((e) => (e.oldValue ?? "").replace(p, "") !== t) && (A && (A.repaint = !0), c.repaint = !0, a.wake()) : (Y() && (c.visible = !0), $());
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
				a.remove(c), r.removeEventListener("pointerdown", d), r.removeEventListener("keydown", f), i.clearRect(0, 0, e.width, e.height), m.disconnect(), h.disconnect(), g.disconnect(), delete r.dataset.glassTone, j = null, clearTimeout(o.timer), Pt = null, et = !1, k = null, ne = null, $();
			};
		},
		setTempo: (e) => {
			p = e, O && (e ? O.dataset.glassTempo = e : delete O.dataset.glassTempo);
		}
	};
}
var Le = "[position-try-fallbacks:none]! data-[side=bottom]:-translate-y-1/2 data-[side=top]:translate-y-1/2 data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-0.5))] data-[side=top]:[transform:translateY(calc(var(--anchor-height)*0.5))]", Re = "data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-1))] data-[side=top]:[transform:translateY(var(--anchor-height))]", ze = (0, z.createContext)(null), Be = {
	position: "absolute",
	zIndex: -1,
	maxWidth: "none",
	pointerEvents: "none",
	width: 0,
	height: 0
};
function Ve({ popup: e }) {
	let t = (0, z.useRef)(null), n = (0, z.useRef)(null), r = (0, z.useRef)(null);
	return (0, z.useEffect)(() => e.setPanel(t.current, n.current, r.current), [e]), /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
		/* @__PURE__ */ (0, B.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: Be
		}),
		/* @__PURE__ */ (0, B.jsx)("span", {
			ref: n,
			"aria-hidden": !0,
			"data-glass-hold": ""
		}),
		/* @__PURE__ */ (0, B.jsx)("span", {
			ref: r,
			"aria-hidden": !0,
			"data-glass-card-shadow": ""
		})
	] });
}
function He({ popup: e }) {
	let t = (0, z.useRef)(null);
	return (0, z.useEffect)(() => e.setTrigger(t.current), [e]), /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
		/* @__PURE__ */ (0, B.jsx)(C, {}),
		/* @__PURE__ */ (0, B.jsx)("style", {
			href: "liquid-glass-popup",
			precedence: "default",
			children: Pe
		}),
		/* @__PURE__ */ (0, B.jsx)("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: Be
		})
	] });
}
function Ue({ children: e, delay: t = 0, className: n }) {
	return /* @__PURE__ */ (0, B.jsxs)("span", {
		className: n,
		children: [/* @__PURE__ */ (0, B.jsx)("span", {
			className: "sr-only",
			children: e
		}), /* @__PURE__ */ (0, B.jsx)("span", {
			"aria-hidden": !0,
			style: { "--glass-at": `${t}s` },
			children: Array.from(e, (e, t) => /* @__PURE__ */ (0, B.jsx)("span", {
				"data-glass-char": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		})]
	});
}
var We = (e) => z.Children.map(e, (e) => typeof e == "string" && e.trim() ? /* @__PURE__ */ (0, B.jsx)(Ue, { children: e }) : e);
function Ge({ matchWidth: e = !1, opening: t = "stretch", from: n = "top", tempo: r } = {}) {
	let i = (0, z.useMemo)(() => Ie(e, t, n), [
		e,
		t,
		n
	]);
	return i.setTempo(r), i;
}
export { Re as a, oe as c, M as d, j as f, Le as i, ae as l, ze as n, We as o, Ve as r, Ge as s, He as t, se as u };
