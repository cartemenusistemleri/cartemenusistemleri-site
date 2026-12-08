import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { n as r, t as i } from "./dom-snapshot-l-MGEeLN.js";
import { C as a, S as o, _ as s, b as c, d as l, g as u, h as d, m as f, p, t as m, v as h, w as ee, y as g } from "./engine-BLAaR7Nh.js";
// src/components/liquid-glass/glass-layer.tsx
var _ = /* @__PURE__ */ e(t(), 1), v = n(), y = 1.08, te = 1.04, ne = .08, b = /* @__PURE__ */ new WeakMap(), re = .16, x = .15, S = {
	x: 24,
	y: 20
}, C = {
	amount: .5,
	in: 30,
	out: 5,
	even: 4,
	back: 12
}, ie = {
	after: 120,
	apart: 50
}, ae = 0, oe = 0;
function se(e, t) {
	let n = () => {
		let r = Math.max(ae, oe + ie.after) - performance.now();
		if (r > 0) return e(window.setTimeout(n, r));
		ae = performance.now() + ie.apart, e(0), t();
	};
	e(window.setTimeout(n, ie.after));
}
var ce = 24, le = 128, w = `
${f}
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
function T(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => T(e, t[n]));
	if (!(0, _.isValidElement)(e) || !(0, _.isValidElement)(t) || e.type !== t.type || e.key !== t.key) return !1;
	let n = e.props, r = t.props;
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) {
		let t = n[e], i = r[e];
		if (e === "children") {
			if (!T(t, i)) return !1;
		} else if ((e === "icon" || (typeof t != "object" || !t) && typeof t != "function" || (typeof i != "object" || !i) && typeof i != "function") && !Object.is(t, i) && (typeof t != "function" || typeof i != "function")) return !1;
	}
	return !0;
}
function ue({ children: e }) {
	let [t, n] = (0, _.useState)({
		look: e,
		turn: 0
	}), r = Array.isArray(e);
	if (!r && !T(t.look, e) && n({
		look: e,
		turn: t.turn + 1
	}), r) return /* @__PURE__ */ (0, v.jsx)(v.Fragment, { children: e.map((e, t) => /* @__PURE__ */ (0, v.jsx)(ue, { children: e }, t)) });
	if (t.turn === 0 || e == null || typeof e == "boolean") return /* @__PURE__ */ (0, v.jsx)(v.Fragment, { children: e });
	if (typeof e == "string" || typeof e == "number") {
		let n = String(e);
		return /* @__PURE__ */ (0, v.jsxs)(v.Fragment, { children: [/* @__PURE__ */ (0, v.jsx)("span", {
			"aria-hidden": !0,
			children: Array.from(n, (e, t) => /* @__PURE__ */ (0, v.jsx)("span", {
				"data-glass-letter": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		}, t.turn), /* @__PURE__ */ (0, v.jsx)("span", {
			className: "sr-only",
			children: n
		})] });
	}
	return /* @__PURE__ */ (0, v.jsx)("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children: e
	}, t.turn);
}
var E = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none";
function de({ word: e, shown: t, keep: n = !1, children: r }) {
	let i = (0, _.useRef)(null), a = (0, _.useRef)(null), [o, s] = (0, _.useState)();
	if ((0, _.useLayoutEffect)(() => {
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
		return /* @__PURE__ */ (0, v.jsxs)("span", {
			className: "inline-flex items-center",
			children: [r, /* @__PURE__ */ (0, v.jsx)("span", {
				"aria-hidden": !t,
				className: `block overflow-hidden transition-[width,opacity] ${E}`,
				style: o ? {
					width: `calc(${o.word}px * ${n})`,
					opacity: n
				} : {
					maxWidth: `calc(999px * ${n})`,
					opacity: n
				},
				children: /* @__PURE__ */ (0, v.jsx)("span", {
					ref: i,
					className: "block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap",
					children: e
				})
			})]
		});
	}
	let c = o || t ? "" : "w-0", l = `col-start-1 row-start-1 transition-opacity ${E}`;
	return /* @__PURE__ */ (0, v.jsxs)("span", {
		className: `relative grid items-center overflow-hidden transition-[width] ${E}`,
		style: { width: o && (t ? o.word : o.icon) },
		children: [/* @__PURE__ */ (0, v.jsx)("span", {
			"aria-hidden": !t,
			className: `block ${l} ${c}`,
			style: { opacity: +!!t },
			children: /* @__PURE__ */ (0, v.jsx)("span", {
				ref: i,
				className: "block w-max whitespace-nowrap",
				children: e
			})
		}), /* @__PURE__ */ (0, v.jsx)("span", {
			ref: a,
			"aria-hidden": t,
			className: `flex w-max items-center justify-self-start ${l}`,
			style: { opacity: +!t },
			children: r
		})]
	});
}
var D = /* @__PURE__ */ new WeakSet();
function O(e) {
	let t = s();
	if (!t || D.has(e)) return;
	D.add(e);
	let n = /* @__PURE__ */ new Map(), r = 0;
	t.drive((t) => {
		let i = !1, a = e.querySelectorAll("[data-glass-host]");
		for (let t of e.matches("[data-glass-host]") ? [e, ...a] : a) {
			let e = t.getBoundingClientRect(), r = `${e.left.toFixed(2)}|${e.top.toFixed(2)}|${e.width.toFixed(2)}|${e.height.toFixed(2)}`;
			r !== n.get(t) && (n.set(t, r), t.dispatchEvent(new Event("glass-measure")), i = !0);
		}
		return r = i ? 0 : r + t, r < .25 && e.isConnected ? !0 : (D.delete(e), !1);
	});
}
function k() {
	return /* @__PURE__ */ (0, v.jsx)("style", {
		href: "liquid-glass",
		precedence: "default",
		children: w
	});
}
function A({ material: e = "clear", droplet: t = "none", tint: n = .6, blur: f = 0, backdrop: ae, live: w = !1, slack: T = 0, except: ue, trigger: E, disabled: de = !1, swell: D = !0, pulse: O, pulseHold: A, pull: j = !0, restHeight: fe, optics: M }) {
	let N = (0, _.useRef)(null), pe = (0, _.useRef)(t);
	pe.current = t;
	let me = Math.max(0, typeof T == "number" ? T : T.x ?? 0), he = Math.max(0, typeof T == "number" ? T : T.y ?? 0), ge = typeof T == "object" && !!T.fixedWidth, _e = (0, _.useRef)({
		tint: n,
		blur: f,
		optics: M,
		restHeight: fe
	});
	_e.current = {
		tint: n,
		blur: f,
		optics: M,
		restHeight: fe
	};
	let ve = (0, _.useRef)(null);
	(0, _.useEffect)(() => ve.current?.(), [
		t,
		n,
		f,
		M,
		fe
	]);
	let ye = (0, _.useRef)(null), P = (0, _.useRef)(A);
	P.current = A;
	let be = (0, _.useRef)(null), xe = (0, _.useRef)(t);
	(0, _.useEffect)(() => {
		let e = xe.current;
		xe.current = t, e !== t && e !== "none" && t !== "none" && be.current?.();
	}, [t]);
	let F = (0, _.useRef)(O);
	return (0, _.useEffect)(() => {
		Object.is(F.current, O) || (F.current = O, ye.current?.());
	}, [O]), (0, _.useEffect)(() => {
		let t = N.current, n = t?.parentElement, f = t?.getContext("2d"), _ = de ? null : s();
		if (!t || !n || !f || !_) return;
		let v = e === "clear", T = 0, O = 0, k = !1, A = null, fe = null, M = [
			1,
			1,
			1
		], xe = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]], F = null, Se = 1, Ce = null, we = !1, I = 1, Te = !1, Ee = !1, De = !1, Oe = !1, ke = !1, L = {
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
		}, Ae = {
			x: 0,
			v: 0
		}, R = {
			x: 0,
			v: 0
		}, z = {
			x: 0,
			v: 0
		}, je = {
			x: 1,
			v: 0
		}, B = {
			x: 0,
			v: 0
		}, V = [], Me = [], Ne = (e, t, n, r) => {
			let i = `${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;
			if (Me[e] === i) return;
			Me[e] = i;
			let a = V[e].el.style;
			a.setProperty("--glass-drop-x", `${t.toFixed(1)}px`), a.setProperty("--glass-drop-size", n.toFixed(3)), a.setProperty("--glass-drop-out", r.toFixed(3));
		}, Pe = 0, Fe = 0, Ie = [], Le = 0, H = 0, U = 0, W = !1, G = () => {
			W = !1, Oe ? (R.v += S.x, z.v += S.y) : U = re;
		}, K = 0, q = 0, J = "", Re = "", ze = "", Be = (e) => {
			J !== e && (J = e, e ? n.style.setProperty("--glass-bend", e) : n.style.removeProperty("--glass-bend"));
		}, Ve = () => 1 + 12 / Math.max(T, 1), Y = {
			canvas: t,
			ctx: f,
			dirty: !0,
			visible: !1,
			button: D,
			pull: j && D,
			grow: 1,
			step: (e, t) => {
				if (t) {
					Ae.x = R.x = z.x = Ae.v = R.v = z.v = 0, B.x = k && pe.current === "apart" ? 1 : 0, B.v = 0;
					for (let e of Ie) e.x = B.x, e.v = 0;
					return Le = +!B.x, q = +!!Oe, H = U = K = 0, W = !1, Be(""), je.x = 1, Y.grow = 1, I !== 1 && (Y.dirty = !0), I = 1, !1;
				}
				let n = H > 0;
				H = Math.max(0, H - e);
				let r = U > 0;
				U = Math.max(0, U - e);
				let i = Oe || n || r ? 1 : 0, o = De || D && Y.held === !0 || n, s = o ? Math.min(y, Ve()) : i ? Math.min(te, Ve()) : 1, c = a(Ae, +!!o, p.press, e), l = a(R, i, p.hoverX, e), u = a(z, i, p.hoverY, e), f = a(je, s, p.press, e), h = pe.current === "apart" && Y.visible && !De, ee = V.length > 0, g = k ? a(B, +!!h, ee ? h ? p.budBody : p.budIn : h ? p.dropletOut : p.dropletIn, e) : !1;
				Fe = ee && h ? Fe + e : 0;
				for (let t = 0; t < V.length; t++) {
					let n = h && Fe >= m.wait + (t ? m.lead + (t - 1) * m.stagger : 0);
					(a(Ie[t] ??= {
						x: 0,
						v: 0
					}, +!!n, n ? p.budOut : p.budIn, e) || h && !n) && (g = !0);
				}
				Le = d(Le + (h ? -1 : 1) * e * 12), W && (h || B.x < x) && G(), K = d(K + (+!!n - K) * Math.min(1, e * (n ? C.in : C.out))), !n && K < .004 && (K = 0), q = d(q + (i - q) * Math.min(1, e * (i > q ? C.even : C.back)));
				let _ = K * C.amount * 2 * ne;
				Be(K ? `${(1 + _ * (R.x - q) * O / Math.max(T, 1)).toFixed(4)} ${(1 + _ * (z.x - q)).toFixed(4)}` : ""), Y.grow = je.x;
				let b = 1 - I > .004;
				return I = b ? I + (1 - I) * Math.min(1, e * 14) : 1, c || l || u || f || g || n || r || W || K > 0 || b || v && w && Y.visible;
			},
			lens: (e) => {
				if (e) {
					T = n.offsetWidth, O = n.offsetHeight;
					let e = getComputedStyle(n), t = (e) => e.endsWith("%") ? Math.min(T, O) * parseFloat(e) / 100 : parseFloat(e) || 0, r = t(e.borderTopLeftRadius);
					A = r >= Math.min(T, O) / 2 - .5 ? null : r;
					let i = [
						r,
						t(e.borderTopRightRadius),
						t(e.borderBottomRightRadius),
						t(e.borderBottomLeftRadius)
					];
					fe = A !== null && i.some((e) => Math.abs(e - r) > .01) ? i : null;
					let a = k, o = pe.current === "none" ? [] : [...n.children].filter((e) => e.hasAttribute("data-glass-drop"));
					k = o.length > 0, V = o.length > 1 ? o.map((e) => ({
						x: e.offsetLeft + n.clientLeft + e.offsetWidth / 2 - T / 2,
						y: e.offsetTop + n.clientTop + e.offsetHeight / 2 - O / 2,
						r: e.offsetWidth / 2,
						el: e
					})).sort((e, t) => e.x - t.x).slice(0, 4) : [], Me.length = 0, Pe = V.length ? Math.max(0, T / 2 - (V[0].x - V[0].r - Math.max(0, V[1].x - V[1].r - V[0].x - V[0].r))) : 0, k !== a && _.wake();
					let s = _.resolveColor(ee(n.parentElement));
					if (M = [
						s[0],
						s[1],
						s[2]
					], v) {
						let e = _e.current.optics, t = .2126 * M[0] + .7152 * M[1] + .0722 * M[2], r = e?.tintColor || getComputedStyle(n).getPropertyValue("--glass-tint").trim() || (t > .5 ? "" : e?.dark?.tintColor ?? ""), i = r ? _.resolveColor(r) : null, a = i ? [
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
						n.dataset.glassTone !== o && (n.dataset.glassTone = o), we = o === "dark", xe = [a, a];
						let s = we ? {
							...e,
							...e?.dark
						} : e, c = s?.borderColor && (s.borderAlpha ?? 0) > 0 ? _.resolveColor(s.borderColor) : null;
						F = c ? [[
							c[0],
							c[1],
							c[2]
						], [
							c[0],
							c[1],
							c[2]
						]] : null, Se = c ? d((s?.borderAlpha ?? 0) * c[3]) : 1;
						let l = (s?.outlineAlpha ?? 0) > 0 ? _.resolveColor(s?.outlineColor || "#000000") : null;
						Ce = l ? {
							color: [
								l[0],
								l[1],
								l[2]
							],
							alpha: d((s?.outlineAlpha ?? 0) * l[3])
						} : null, I = 1, Ee = !0;
					} else {
						let e = "glassReady" in n.dataset, t = n.style.transition;
						n.style.transition = "none", e && delete n.dataset.glassReady;
						let r = getComputedStyle(n), i = _.resolveColor(r.backgroundColor), a = r.borderTopStyle === "solid" && parseFloat(r.borderTopWidth) || 0, o = _.resolveColor(r.borderTopColor), s = r.backgroundImage !== "none" || r.borderTopStyle !== "solid" && r.borderTopStyle !== "none";
						e && (n.dataset.glassReady = "", getComputedStyle(n).backgroundColor), n.style.transition = t;
						let c = g(M, [
							i[0],
							i[1],
							i[2]
						], i[3]), l = a > 0 && o[3] > .02 ? g(c, [
							o[0],
							o[1],
							o[2]
						], o[3]) : null;
						Te = s || i[3] < .02 && !l;
						let u = Ee ? g(xe[0], xe[1], I) : c, d = Ee && F ? g(F[0], F[1], I) : l ?? c, f = Ee && (u.some((e, t) => Math.abs(e - c[t]) > .004) || !!F != !!l);
						xe = [u, c], F = l ? [d, l] : null, I = +!f, Ee = !0, f && _.wake();
					}
				}
				if (T < 2 || O < 2) return null;
				if (Te) return ke && (ke = !1, delete n.dataset.glassReady), null;
				let a = d(Ae.x, -.12, 1.15), s = Math.max(.5, je.x), f = h(1, Math.min(y, Ve()), a) / s, p = O * ne / s, te = V.length > 0, b = k ? d(B.x, 0, te ? 1.2 : 1.06) : 0, re = te ? Pe * b : O * 1.25 * b, x = Math.max(1, _e.current.restHeight ?? O), S = O / 2 * f + p * z.x, C = (T / 2 - O / 2) * f + p * h(R.x - z.x, R.x * .5, o(0, .15, b)), E = te ? Math.ceil((V[V.length - 1].x - (T / 2 - Pe)) * m.overshoot) + 2 : 0, de = Math.max(T / 2 * f + p * R.x, !te && b > .001 ? C + S : 0), j = Y.pulled?.sx ?? 1, N = Y.pulled?.sy ?? 1, ve = j === 1 && N === 1 ? 0 : Math.max(T, O) <= l.smallUntil ? l.smallStretchMax : l.stretchMax, ye = D ? Math.ceil(u(O) / 4) + 3 : 0, P = _e.current.optics, be = (P?.shadow ?? 1) > 0, De = (D ? 34 : 20.4) * Math.max(.05, P?.shadowSoftness ?? 1) * 1.5, Oe = ((D ? 22 : 11) * Math.max(0, P?.shadowOffset ?? 1) * 1.6 + De) / 120, Fe = be && (P?.shadowSoftness ?? 1) > 1 ? Math.ceil(x * De / 120) + 8 : 0, H = P?.bendMode === "bezel" ? P.bendDepth === void 0 ? Math.min(.3 * Math.min(T, O), 36) : d(P.bendDepth) * Math.min(T, O) / 2 : 0, U = H > 0 ? {
					depth: H,
					bend: (P?.refraction ?? 2) * .5 * H,
					zoom: P?.zoom,
					split: .2 * Math.max(0, P?.dispersion ?? .6),
					shine: P?.rimShine
				} : void 0, W = U && U.bend < 0 ? Math.ceil(-U.bend) + 2 : 0, G = Math.max(8, Math.ceil(de * (1 + ve) - T / 2 + 2), ye, E, Fe, W), K = Math.max(10, Math.ceil(S * (1 + ve) - O / 2 + 2), ye, Math.ceil(Fe / 3), W), q = Math.max(be ? Math.round(x * Math.max(.8, Oe + .08) + 4) + (Fe ? 8 : 0) : K, W), J = K + (me > 0 || he > 0 ? (ce - (Math.ceil(O) + K + q) % ce) % ce : 0), Be = me > 0 && !ge ? (le - (Math.ceil(T) + 2 * G) % le) % le : 0, He = `${G + T / 2}px ${J + O / 2}px`, Ue = j === 1 && N === 1 ? "" : `${(1 / j).toFixed(6)} ${(1 / N).toFixed(6)}`;
				(Ue !== Re || Ue && He !== ze) && (t.style.transformOrigin = ze = He, t.style.scale = Re = Ue);
				let We = n.getBoundingClientRect(), Z = d(Ae.x), Ge = x / 120, Ke = h(50.4, 62, Z), Q = A === null ? 999 : A * (S / (O / 2)), qe = fe ? fe.map((e) => e * (S / (O / 2))) : void 0, { tint: Je, blur: Ye, optics: $ } = _e.current, Xe = Math.max(d($?.light ?? 1, 0, 3), 1e-4), Ze = O * .34 * N * o(0, .15, b) * (1 - o(.8, 1, b)), Qe = Math.hypot(S * N, re * f * j / 2) - S * N, $e = te ? V.flatMap((e, t) => {
					let n = Math.min(Ie[t]?.x ?? 0, 1 + m.overshoot), r = h(m.seed, 1, o(0, Math.min(1, m.grown + t * m.grownStep), n)), i = h(h(V[0].x, e.x, d(m.from)), e.x, n);
					if (Ne(t, i - e.x, r, d(n)), n <= .001) return [];
					let a = x * m.softness * o(0, .15, n) * (1 - o(.8, 1, n));
					return [{
						x: i,
						y: e.y,
						r: e.r * r,
						k: a * (1 - .6 * Le)
					}];
				}) : void 0;
				return {
					left: -G - n.clientLeft,
					top: -J - n.clientTop,
					width: T + 2 * G + Be,
					height: O + J + q,
					unit: Ge,
					cx: G + T / 2,
					cy: J + O / 2,
					hx: ((T / 2 - re / 2) * f + p * R.x) * j,
					hy: S * N,
					radius: Q,
					corners: qe,
					bodyX: -re / 2 * f * j,
					droplets: $e,
					droplet: !te && b > .001 ? {
						x: C * j,
						r: S * N,
						k: h(Ze, Math.min(Ze, 4 * Qe), Le)
					} : void 0,
					bevel: (A === null ? Ke : Math.min(Ke, Q / Ge * 1.2)) * Math.max(.05, $?.bevel ?? 1),
					band: A === null || k ? void 0 : Ke * .35 * Math.max(.05, $?.bendDepth ?? 1),
					shadow: .12 * h(.55, 1, Z) * Math.max(0, $?.shadow ?? 1) / Xe,
					shadowSoftness: 34 * h(.6, 1, Z) * Math.max(.05, $?.shadowSoftness ?? 1),
					shadowOffset: 22 * h(.5, 1, Z) * Math.max(0, $?.shadowOffset ?? 1),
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
					color: g(xe[0], xe[1], I),
					border: F ? g(F[0], F[1], I) : void 0,
					borderAlpha: v ? Se : void 0,
					borderWidth: v ? $?.borderWidth : void 0,
					outline: v && Ce ? {
						...Ce,
						width: Math.max(0, $?.outlineWidth ?? 1)
					} : void 0,
					surface: M,
					edgeClear: .2,
					cursorLight: $?.cursorLight ?? !0,
					pointerLight: !0,
					reflection: v ? {
						height: x,
						live: w,
						paint: (e, t) => {
							let r = n.getBoundingClientRect(), a = {
								left: r.left + (r.width - T) / 2 - G,
								top: r.top + (r.height - O) / 2 - J,
								width: T + 2 * G + Be,
								height: O + J + q
							};
							i(e, (ae ? n.closest(ae) : null) ?? document.body, a, t, {
								skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!ue && e.matches(ue),
								onStale: X
							});
						}
					} : void 0,
					refraction: v ? {
						paint: (e) => {
							e.translate(G, J);
							let t = c(M), i = t !== L.fill;
							L.fill = t, e.fillStyle = t, e.fillRect(-G, -J, T + 2 * G + Be, O + J + q);
							let a = (ae ? n.closest(ae) : null) ?? document.body, o = n.getBoundingClientRect(), s = o.left + (o.width - T) / 2, l = o.top + (o.height - O) / 2, u = e.canvas, d = `${u.width}:${u.height}:${Math.round(s * 2)}:${Math.round(l * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, f = performance.now();
							L.ctx ||= L.canvas.getContext("2d");
							let p = {
								left: s - G,
								top: l - J,
								right: s + T + G,
								bottom: l + O + q
							}, m = s - L.lx + scrollX - L.sx, h = l - L.ly + scrollY - L.sy, ee = L.pinned.filter((e) => {
								let t = e.getBoundingClientRect();
								return t.width > 0 && t.height > 0 && t.right > p.left && t.left < p.right && t.bottom > p.top && t.top < p.bottom;
							}), g = scrollX === L.sx && scrollY === L.sy ? ee.every((e) => L.painted.includes(e)) : L.rigid && !ee.length && !L.pins.some((e) => e.right > m - G && e.left < m + T + G && e.bottom > h - J && e.top < h + O + q), v = !w && g && L.size === `${u.width}:${u.height}` && Math.abs(m) < .05 && Math.abs(h) < .05, y = e.getTransform(), te = d !== L.key, ne = !w && L.ex + L.ey > 0 && g && y.a === L.a && y.d === L.d && m - G > L.box.left - .05 && h - J > L.box.top - .05 && m + T + G < L.box.right + .05 && h + O + q < L.box.bottom + .05, b = L.scrolled;
							L.scrolled = !1, L.near !== Y.near && (L.near = Y.near, L.stale = !0);
							let re = f - L.at > (w ? 12 : 120), x = v && b, S = !!L.ctx && (L.stale || (ne ? i : te && !v || re && !x));
							if (clearTimeout(L.timer), L.timer = 0, L.ctx && S) {
								L.stale = !1, L.key = d, L.at = f, L.size = `${u.width}:${u.height}`, L.lx = s, L.ly = l, L.sx = scrollX, L.sy = scrollY;
								let e = w ? 0 : me, t = w ? 0 : he, i = Math.round(e * y.a), o = Math.round(t * y.d);
								L.ex = i, L.ey = o, L.a = y.a, L.d = y.d, L.e = y.e, L.f = y.f, L.box = {
									left: -G - e,
									top: -J - t,
									right: T + G + e,
									bottom: O + q + t
								};
								let c = {
									left: p.left - e,
									top: p.top - t,
									right: p.right + e,
									bottom: p.bottom + t
								};
								(L.canvas.width !== u.width + 2 * i || L.canvas.height !== u.height + 2 * o) && (L.canvas.width = u.width + 2 * i, L.canvas.height = u.height + 2 * o);
								let m = L.ctx;
								m.setTransform(1, 0, 0, 1, 0, 0), m.clearRect(0, 0, L.canvas.width, L.canvas.height), m.setTransform(y.a, y.b, y.c, y.d, y.e + i, y.f + o);
								let h = {
									pinned: [],
									touched: !1,
									loose: !1
								};
								r(m, a, {
									origin: {
										left: s,
										top: l
									},
									region: c,
									pinnedIn: p,
									skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!Y.near?.includes(e) || !!ue && e.matches(ue),
									onStale: () => {
										L.stale = !0, Y.dirty = !0, _.wake();
									},
									found: h
								}), L.pinned = h.pinned, L.rigid = !h.loose, L.painted = [], L.pins = [];
								for (let e of h.touched ? h.pinned : []) {
									let t = e.getBoundingClientRect();
									t.width > 0 && t.height > 0 && t.right > p.left && t.left < p.right && t.bottom > p.top && t.top < p.bottom && (L.painted.push(e), L.pins.push({
										left: t.left - s,
										top: t.top - l,
										right: t.right - s,
										bottom: t.bottom - l
									}));
								}
							}
							e.save(), e.setTransform(1, 0, 0, 1, 0, 0);
							let C = ne && !S, ce = C ? -Math.round(L.ex + L.a * m + L.e - y.e) : -L.ex, le = C ? -Math.round(L.ey + L.d * h + L.f - y.f) : -L.ey;
							e.drawImage(L.canvas, ce, le), e.restore(), (C ? !v || !b && f - L.at > ie.after : x && re && !S) && se((e) => L.timer = e, () => {
								L.stale = !0, Y.repaint = !0, _.wake();
							});
							let E = `${u.width}:${u.height}:${ce}:${le}`, de = E !== L.read;
							return L.read = E, C && de && (oe = f), S || i || de;
						},
						refract: h(44, 37, Z) * Math.max(0, $?.refraction ?? 1),
						magnify: Math.max(0, $?.magnify ?? 0),
						dispersion: Math.max(0, $?.dispersion ?? .12),
						blurCenter: Math.max(0, $?.clearBlur ?? .35),
						blurEdge: Math.max(0, $?.clearBlurEdge ?? 2.2),
						frost: d(we ? $?.dark?.tint ?? Je : Je),
						blur: Ye,
						blurMix: $?.frostMix,
						radial: $?.bendMode === "radial" ? .065 * Math.max(0, $?.refraction ?? 1) : void 0,
						bezel: U
					} : void 0,
					screenX: We.left + We.width / 2,
					screenY: We.top + We.height / 2,
					scale: We.width / Math.max(T * j, .001)
				};
			},
			drawn: () => {
				ke || (ke = !0, n.dataset.glassReady = "");
			},
			lost: () => {
				delete n.dataset.glassReady, Y.grow = 1;
			}
		}, He = () => n.matches(":disabled, [aria-disabled='true']"), X = () => {
			Y.dirty = !0, _.wake();
		};
		ve.current = X, be.current = () => {
			D && !n.matches(":disabled") && (k && pe.current === "merged" && B.x >= x ? W = !0 : G(), X());
		}, ye.current = () => {
			D && !n.matches(":disabled") && (Oe && (R.v += S.x, z.v += S.y), H = Math.max(0, P.current ?? re), _.light(Y), X());
		}, b.set(n, () => {
			_.light(Y), X();
		});
		let Ue = () => b.delete(n), We = () => {
			D && !He() && (De = !0, _.wake());
		}, Z = () => {
			De = !1, _.wake();
		}, Ge = (e) => {
			D && e.pointerType === "mouse" && !He() && (Oe = !0, X());
		}, Ke = () => {
			De = !1, Oe = !1, X();
		}, Q = (E ? n.closest(E) : null) ?? n;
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
			if (!r) L.scrolled = !0;
			else if (r.contains(n)) L.stale = !0;
			else {
				let e = r.getBoundingClientRect(), n = t.getBoundingClientRect();
				if (!(e.right > n.left && e.left < n.right && e.bottom > n.top && e.top < n.bottom)) return;
			}
			Y.repaint = !0, _.wake();
		};
		return v && addEventListener("scroll", $, {
			passive: !0,
			capture: !0
		}), _.add(Y), () => {
			_.remove(Y), clearTimeout(L.timer), f.clearRect(0, 0, t.width, t.height), qe.disconnect(), Je.disconnect(), n.removeEventListener("glass-measure", X), Ye.disconnect(), removeEventListener("scroll", $, { capture: !0 }), Q.removeEventListener("pointerdown", We), Q.removeEventListener("pointerup", Z), Q.removeEventListener("pointercancel", Z), Q.removeEventListener("pointerenter", Ge), Q.removeEventListener("pointerleave", Ke), delete n.dataset.glassReady, delete n.dataset.glassTone, n.style.removeProperty("--glass-bend");
			for (let e of V) for (let t of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) e.el.style.removeProperty(t);
			t.style.scale = "", ve.current = null, ye.current = null, be.current = null, Ue();
		};
	}, [
		e,
		ae,
		w,
		me,
		he,
		ge,
		ue,
		E,
		de,
		D,
		j
	]), /* @__PURE__ */ (0, v.jsxs)(v.Fragment, { children: [/* @__PURE__ */ (0, v.jsx)(k, {}), /* @__PURE__ */ (0, v.jsx)("canvas", {
		ref: N,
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
export { ue as a, k as i, A as n, O as o, de as r, se as s, E as t };
