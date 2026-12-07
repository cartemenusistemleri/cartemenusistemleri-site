import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { n as r, t as i } from "./dom-snapshot-l-MGEeLN.js";
import { C as a, S as o, _ as s, b as c, d as l, g as u, h as d, m as f, p, t as m, v as h, x as g, y as _ } from "./engine-CDeSXBpO.js";
// src/components/liquid-glass/glass-layer.tsx
var v = /* @__PURE__ */ e(t(), 1), y = n(), b = 1.08, x = 1.04, ee = .08, S = /* @__PURE__ */ new WeakMap(), te = .16, C = .15, w = {
	x: 24,
	y: 20
}, T = {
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
var oe = 24, se = 128, E = `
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
function D(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => D(e, t[n]));
	if (!(0, v.isValidElement)(e) || !(0, v.isValidElement)(t) || e.type !== t.type || e.key !== t.key) return !1;
	let n = e.props, r = t.props;
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) {
		let t = n[e], i = r[e];
		if (e === "children") {
			if (!D(t, i)) return !1;
		} else if ((e === "icon" || (typeof t != "object" || !t) && typeof t != "function" || (typeof i != "object" || !i) && typeof i != "function") && !Object.is(t, i) && (typeof t != "function" || typeof i != "function")) return !1;
	}
	return !0;
}
function ce({ children: e }) {
	let [t, n] = (0, v.useState)({
		look: e,
		turn: 0
	}), r = Array.isArray(e);
	if (!r && !D(t.look, e) && n({
		look: e,
		turn: t.turn + 1
	}), r) return /* @__PURE__ */ (0, y.jsx)(y.Fragment, { children: e.map((e, t) => /* @__PURE__ */ (0, y.jsx)(ce, { children: e }, t)) });
	if (t.turn === 0 || e == null || typeof e == "boolean") return /* @__PURE__ */ (0, y.jsx)(y.Fragment, { children: e });
	if (typeof e == "string" || typeof e == "number") {
		let n = String(e);
		return /* @__PURE__ */ (0, y.jsxs)(y.Fragment, { children: [/* @__PURE__ */ (0, y.jsx)("span", {
			"aria-hidden": !0,
			children: Array.from(n, (e, t) => /* @__PURE__ */ (0, y.jsx)("span", {
				"data-glass-letter": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		}, t.turn), /* @__PURE__ */ (0, y.jsx)("span", {
			className: "sr-only",
			children: n
		})] });
	}
	return /* @__PURE__ */ (0, y.jsx)("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children: e
	}, t.turn);
}
var O = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none";
function le({ word: e, shown: t, keep: n = !1, children: r }) {
	let i = (0, v.useRef)(null), a = (0, v.useRef)(null), [o, s] = (0, v.useState)();
	if ((0, v.useLayoutEffect)(() => {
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
		return /* @__PURE__ */ (0, y.jsxs)("span", {
			className: "inline-flex items-center",
			children: [r, /* @__PURE__ */ (0, y.jsx)("span", {
				"aria-hidden": !t,
				className: `block overflow-hidden transition-[width,opacity] ${O}`,
				style: o ? {
					width: `calc(${o.word}px * ${n})`,
					opacity: n
				} : {
					maxWidth: `calc(999px * ${n})`,
					opacity: n
				},
				children: /* @__PURE__ */ (0, y.jsx)("span", {
					ref: i,
					className: "block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap",
					children: e
				})
			})]
		});
	}
	let c = o || t ? "" : "w-0", l = `col-start-1 row-start-1 transition-opacity ${O}`;
	return /* @__PURE__ */ (0, y.jsxs)("span", {
		className: `relative grid items-center overflow-hidden transition-[width] ${O}`,
		style: { width: o && (t ? o.word : o.icon) },
		children: [/* @__PURE__ */ (0, y.jsx)("span", {
			"aria-hidden": !t,
			className: `block ${l} ${c}`,
			style: { opacity: +!!t },
			children: /* @__PURE__ */ (0, y.jsx)("span", {
				ref: i,
				className: "block w-max whitespace-nowrap",
				children: e
			})
		}), /* @__PURE__ */ (0, y.jsx)("span", {
			ref: a,
			"aria-hidden": t,
			className: `flex w-max items-center justify-self-start ${l}`,
			style: { opacity: +!t },
			children: r
		})]
	});
}
var k = /* @__PURE__ */ new WeakSet();
function A(e) {
	let t = s();
	if (!t || k.has(e)) return;
	k.add(e);
	let n = /* @__PURE__ */ new Map(), r = 0;
	t.drive((t) => {
		let i = !1, a = e.querySelectorAll("[data-glass-host]");
		for (let t of e.matches("[data-glass-host]") ? [e, ...a] : a) {
			let e = t.getBoundingClientRect(), r = `${e.left.toFixed(2)}|${e.top.toFixed(2)}|${e.width.toFixed(2)}|${e.height.toFixed(2)}`;
			r !== n.get(t) && (n.set(t, r), t.dispatchEvent(new Event("glass-measure")), i = !0);
		}
		return r = i ? 0 : r + t, r < .25 && e.isConnected ? !0 : (k.delete(e), !1);
	});
}
function j() {
	return /* @__PURE__ */ (0, y.jsx)("style", {
		href: "liquid-glass",
		precedence: "default",
		children: E
	});
}
function M({ material: e = "clear", droplet: t = "none", tint: n = .6, blur: f = 0, backdrop: re, live: E = !1, slack: D = 0, except: ce, trigger: O, disabled: le = !1, swell: k = !0, pulse: A, pulseHold: M, pull: N = !0, restHeight: ue, optics: P }) {
	let F = (0, v.useRef)(null), de = (0, v.useRef)(t);
	de.current = t;
	let fe = Math.max(0, typeof D == "number" ? D : D.x ?? 0), pe = Math.max(0, typeof D == "number" ? D : D.y ?? 0), me = typeof D == "object" && !!D.fixedWidth, he = (0, v.useRef)({
		tint: n,
		blur: f,
		optics: P,
		restHeight: ue
	});
	he.current = {
		tint: n,
		blur: f,
		optics: P,
		restHeight: ue
	};
	let ge = (0, v.useRef)(null);
	(0, v.useEffect)(() => ge.current?.(), [
		t,
		n,
		f,
		P,
		ue
	]);
	let _e = (0, v.useRef)(null), I = (0, v.useRef)(M);
	I.current = M;
	let ve = (0, v.useRef)(null), L = (0, v.useRef)(t);
	(0, v.useEffect)(() => {
		let e = L.current;
		L.current = t, e !== t && e !== "none" && t !== "none" && ve.current?.();
	}, [t]);
	let R = (0, v.useRef)(A);
	return (0, v.useEffect)(() => {
		Object.is(R.current, A) || (R.current = A, _e.current?.());
	}, [A]), (0, v.useEffect)(() => {
		let t = F.current, n = t?.parentElement, f = t?.getContext("2d"), v = le ? null : s();
		if (!t || !n || !f || !v) return;
		let y = e === "clear", D = 0, A = 0, j = !1, M = null, ue = null, P = [
			1,
			1,
			1
		], L = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]], R = null, ye = 1, be = null, xe = !1, z = 1, Se = !1, Ce = !1, we = !1, Te = !1, Ee = !1, B = {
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
		}, De = {
			x: 0,
			v: 0
		}, V = {
			x: 0,
			v: 0
		}, H = {
			x: 0,
			v: 0
		}, Oe = {
			x: 1,
			v: 0
		}, ke = {
			x: 0,
			v: 0
		}, U = [], Ae = [], je = (e, t, n, r) => {
			let i = `${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;
			if (Ae[e] === i) return;
			Ae[e] = i;
			let a = U[e].el.style;
			a.setProperty("--glass-drop-x", `${t.toFixed(1)}px`), a.setProperty("--glass-drop-size", n.toFixed(3)), a.setProperty("--glass-drop-out", r.toFixed(3));
		}, Me = 0, Ne = 0, Pe = [], Fe = 0, Ie = 0, W = 0, Le = !1, G = () => {
			Le = !1, Te ? (V.v += w.x, H.v += w.y) : W = te;
		}, K = 0, q = 0, J = "", Re = "", ze = "", Be = (e) => {
			J !== e && (J = e, e ? n.style.setProperty("--glass-bend", e) : n.style.removeProperty("--glass-bend"));
		}, Ve = () => 1 + 12 / Math.max(D, 1), Y = {
			canvas: t,
			ctx: f,
			dirty: !0,
			visible: !1,
			button: k,
			pull: N && k,
			grow: 1,
			step: (e, t) => {
				if (t) {
					De.x = V.x = H.x = De.v = V.v = H.v = 0, ke.x = j && de.current === "apart" ? 1 : 0, ke.v = 0;
					for (let e of Pe) e.x = ke.x, e.v = 0;
					return Fe = +!ke.x, q = +!!Te, Ie = W = K = 0, Le = !1, Be(""), Oe.x = 1, Y.grow = 1, z !== 1 && (Y.dirty = !0), z = 1, !1;
				}
				let n = Ie > 0;
				Ie = Math.max(0, Ie - e);
				let r = W > 0;
				W = Math.max(0, W - e);
				let i = Te || n || r ? 1 : 0, a = we || k && Y.held === !0 || n, s = a ? Math.min(b, Ve()) : i ? Math.min(x, Ve()) : 1, c = o(De, +!!a, p.press, e), l = o(V, i, p.hoverX, e), u = o(H, i, p.hoverY, e), f = o(Oe, s, p.press, e), h = de.current === "apart" && Y.visible && !we, g = U.length > 0, _ = j ? o(ke, +!!h, g ? h ? p.budBody : p.budIn : h ? p.dropletOut : p.dropletIn, e) : !1;
				Ne = g && h ? Ne + e : 0;
				for (let t = 0; t < U.length; t++) {
					let n = h && Ne >= m.wait + (t ? m.lead + (t - 1) * m.stagger : 0);
					(o(Pe[t] ??= {
						x: 0,
						v: 0
					}, +!!n, n ? p.budOut : p.budIn, e) || h && !n) && (_ = !0);
				}
				Fe = d(Fe + (h ? -1 : 1) * e * 12), Le && (h || ke.x < C) && G(), K = d(K + (+!!n - K) * Math.min(1, e * (n ? T.in : T.out))), !n && K < .004 && (K = 0), q = d(q + (i - q) * Math.min(1, e * (i > q ? T.even : T.back)));
				let v = K * T.amount * 2 * ee;
				Be(K ? `${(1 + v * (V.x - q) * A / Math.max(D, 1)).toFixed(4)} ${(1 + v * (H.x - q)).toFixed(4)}` : ""), Y.grow = Oe.x;
				let S = 1 - z > .004;
				return z = S ? z + (1 - z) * Math.min(1, e * 14) : 1, c || l || u || f || _ || n || r || Le || K > 0 || S || y && E && Y.visible;
			},
			lens: (e) => {
				if (e) {
					D = n.offsetWidth, A = n.offsetHeight;
					let e = getComputedStyle(n), t = (e) => e.endsWith("%") ? Math.min(D, A) * parseFloat(e) / 100 : parseFloat(e) || 0, r = t(e.borderTopLeftRadius);
					M = r >= Math.min(D, A) / 2 - .5 ? null : r;
					let i = [
						r,
						t(e.borderTopRightRadius),
						t(e.borderBottomRightRadius),
						t(e.borderBottomLeftRadius)
					];
					ue = M !== null && i.some((e) => Math.abs(e - r) > .01) ? i : null;
					let o = j, s = de.current === "none" ? [] : [...n.children].filter((e) => e.hasAttribute("data-glass-drop"));
					j = s.length > 0, U = s.length > 1 ? s.map((e) => ({
						x: e.offsetLeft + n.clientLeft + e.offsetWidth / 2 - D / 2,
						y: e.offsetTop + n.clientTop + e.offsetHeight / 2 - A / 2,
						r: e.offsetWidth / 2,
						el: e
					})).sort((e, t) => e.x - t.x).slice(0, 4) : [], Ae.length = 0, Me = U.length ? Math.max(0, D / 2 - (U[0].x - U[0].r - Math.max(0, U[1].x - U[1].r - U[0].x - U[0].r))) : 0, j !== o && v.wake();
					let c = v.resolveColor(a(n.parentElement));
					if (P = [
						c[0],
						c[1],
						c[2]
					], y) {
						let e = he.current.optics, t = .2126 * P[0] + .7152 * P[1] + .0722 * P[2], r = e?.tintColor || getComputedStyle(n).getPropertyValue("--glass-tint").trim() || (t > .5 ? "" : e?.dark?.tintColor ?? ""), i = r ? v.resolveColor(r) : null, a = i ? [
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
						n.dataset.glassTone !== o && (n.dataset.glassTone = o), xe = o === "dark", L = [a, a];
						let s = xe ? {
							...e,
							...e?.dark
						} : e, c = s?.borderColor && (s.borderAlpha ?? 0) > 0 ? v.resolveColor(s.borderColor) : null;
						R = c ? [[
							c[0],
							c[1],
							c[2]
						], [
							c[0],
							c[1],
							c[2]
						]] : null, ye = c ? d((s?.borderAlpha ?? 0) * c[3]) : 1;
						let l = (s?.outlineAlpha ?? 0) > 0 ? v.resolveColor(s?.outlineColor || "#000000") : null;
						be = l ? {
							color: [
								l[0],
								l[1],
								l[2]
							],
							alpha: d((s?.outlineAlpha ?? 0) * l[3])
						} : null, z = 1, Ce = !0;
					} else {
						let e = "glassReady" in n.dataset, t = n.style.transition;
						n.style.transition = "none", e && delete n.dataset.glassReady;
						let r = getComputedStyle(n), i = v.resolveColor(r.backgroundColor), a = r.borderTopStyle === "solid" && parseFloat(r.borderTopWidth) || 0, o = v.resolveColor(r.borderTopColor), s = r.backgroundImage !== "none" || r.borderTopStyle !== "solid" && r.borderTopStyle !== "none";
						e && (n.dataset.glassReady = "", getComputedStyle(n).backgroundColor), n.style.transition = t;
						let c = _(P, [
							i[0],
							i[1],
							i[2]
						], i[3]), l = a > 0 && o[3] > .02 ? _(c, [
							o[0],
							o[1],
							o[2]
						], o[3]) : null;
						Se = s || i[3] < .02 && !l;
						let u = Ce ? _(L[0], L[1], z) : c, d = Ce && R ? _(R[0], R[1], z) : l ?? c, f = Ce && (u.some((e, t) => Math.abs(e - c[t]) > .004) || !!R != !!l);
						L = [u, c], R = l ? [d, l] : null, z = +!f, Ce = !0, f && v.wake();
					}
				}
				if (D < 2 || A < 2) return null;
				if (Se) return Ee && (Ee = !1, delete n.dataset.glassReady), null;
				let o = d(De.x, -.12, 1.15), s = Math.max(.5, Oe.x), f = h(1, Math.min(b, Ve()), o) / s, p = A * ee / s, x = U.length > 0, S = j ? d(ke.x, 0, x ? 1.2 : 1.06) : 0, te = x ? Me * S : A * 1.25 * S, C = Math.max(1, he.current.restHeight ?? A), w = A / 2 * f + p * H.x, T = (D / 2 - A / 2) * f + p * h(V.x - H.x, V.x * .5, g(0, .15, S)), O = x ? Math.ceil((U[U.length - 1].x - (D / 2 - Me)) * m.overshoot) + 2 : 0, le = Math.max(D / 2 * f + p * V.x, !x && S > .001 ? T + w : 0), N = Y.pulled?.sx ?? 1, F = Y.pulled?.sy ?? 1, ge = N === 1 && F === 1 ? 0 : Math.max(D, A) <= l.smallUntil ? l.smallStretchMax : l.stretchMax, _e = k ? Math.ceil(u(A) / 4) + 3 : 0, I = he.current.optics, ve = (I?.shadow ?? 1) > 0, we = (k ? 34 : 20.4) * Math.max(.05, I?.shadowSoftness ?? 1) * 1.5, Te = ((k ? 22 : 11) * Math.max(0, I?.shadowOffset ?? 1) * 1.6 + we) / 120, Ne = ve && (I?.shadowSoftness ?? 1) > 1 ? Math.ceil(C * we / 120) + 8 : 0, Ie = I?.bendMode === "bezel" ? I.bendDepth === void 0 ? Math.min(.3 * Math.min(D, A), 36) : d(I.bendDepth) * Math.min(D, A) / 2 : 0, W = Ie > 0 ? {
					depth: Ie,
					bend: (I?.refraction ?? 2) * .5 * Ie,
					zoom: I?.zoom,
					split: .2 * Math.max(0, I?.dispersion ?? .6),
					shine: I?.rimShine
				} : void 0, Le = W && W.bend < 0 ? Math.ceil(-W.bend) + 2 : 0, G = Math.max(8, Math.ceil(le * (1 + ge) - D / 2 + 2), _e, O, Ne, Le), K = Math.max(10, Math.ceil(w * (1 + ge) - A / 2 + 2), _e, Math.ceil(Ne / 3), Le), q = Math.max(ve ? Math.round(C * Math.max(.8, Te + .08) + 4) + (Ne ? 8 : 0) : K, Le), J = K + (fe > 0 || pe > 0 ? (oe - (Math.ceil(A) + K + q) % oe) % oe : 0), Be = fe > 0 && !me ? (se - (Math.ceil(D) + 2 * G) % se) % se : 0, He = `${G + D / 2}px ${J + A / 2}px`, Ue = N === 1 && F === 1 ? "" : `${(1 / N).toFixed(6)} ${(1 / F).toFixed(6)}`;
				(Ue !== Re || Ue && He !== ze) && (t.style.transformOrigin = ze = He, t.style.scale = Re = Ue);
				let We = n.getBoundingClientRect(), Z = d(De.x), Ge = C / 120, Ke = h(50.4, 62, Z), Q = M === null ? 999 : M * (w / (A / 2)), qe = ue ? ue.map((e) => e * (w / (A / 2))) : void 0, { tint: Je, blur: Ye, optics: $ } = he.current, Xe = Math.max(d($?.light ?? 1, 0, 3), 1e-4), Ze = A * .34 * F * g(0, .15, S) * (1 - g(.8, 1, S)), Qe = Math.hypot(w * F, te * f * N / 2) - w * F, $e = x ? U.flatMap((e, t) => {
					let n = Math.min(Pe[t]?.x ?? 0, 1 + m.overshoot), r = h(m.seed, 1, g(0, Math.min(1, m.grown + t * m.grownStep), n)), i = h(h(U[0].x, e.x, d(m.from)), e.x, n);
					if (je(t, i - e.x, r, d(n)), n <= .001) return [];
					let a = C * m.softness * g(0, .15, n) * (1 - g(.8, 1, n));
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
					width: D + 2 * G + Be,
					height: A + J + q,
					unit: Ge,
					cx: G + D / 2,
					cy: J + A / 2,
					hx: ((D / 2 - te / 2) * f + p * V.x) * N,
					hy: w * F,
					radius: Q,
					corners: qe,
					bodyX: -te / 2 * f * N,
					droplets: $e,
					droplet: !x && S > .001 ? {
						x: T * N,
						r: w * F,
						k: h(Ze, Math.min(Ze, 4 * Qe), Fe)
					} : void 0,
					bevel: (M === null ? Ke : Math.min(Ke, Q / Ge * 1.2)) * Math.max(.05, $?.bevel ?? 1),
					band: M === null || j ? void 0 : Ke * .35 * Math.max(.05, $?.bendDepth ?? 1),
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
					color: _(L[0], L[1], z),
					border: R ? _(R[0], R[1], z) : void 0,
					borderAlpha: y ? ye : void 0,
					borderWidth: y ? $?.borderWidth : void 0,
					outline: y && be ? {
						...be,
						width: Math.max(0, $?.outlineWidth ?? 1)
					} : void 0,
					surface: P,
					edgeClear: .2,
					cursorLight: $?.cursorLight ?? !0,
					pointerLight: !0,
					reflection: y ? {
						height: C,
						live: E,
						paint: (e, t) => {
							let r = n.getBoundingClientRect(), a = {
								left: r.left + (r.width - D) / 2 - G,
								top: r.top + (r.height - A) / 2 - J,
								width: D + 2 * G + Be,
								height: A + J + q
							};
							i(e, (re ? n.closest(re) : null) ?? document.body, a, t, {
								skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!ce && e.matches(ce),
								onStale: X
							});
						}
					} : void 0,
					refraction: y ? {
						paint: (e) => {
							e.translate(G, J);
							let t = c(P), i = t !== B.fill;
							B.fill = t, e.fillStyle = t, e.fillRect(-G, -J, D + 2 * G + Be, A + J + q);
							let a = (re ? n.closest(re) : null) ?? document.body, o = n.getBoundingClientRect(), s = o.left + (o.width - D) / 2, l = o.top + (o.height - A) / 2, u = e.canvas, d = `${u.width}:${u.height}:${Math.round(s * 2)}:${Math.round(l * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, f = performance.now();
							B.ctx ||= B.canvas.getContext("2d");
							let p = {
								left: s - G,
								top: l - J,
								right: s + D + G,
								bottom: l + A + q
							}, m = s - B.lx + scrollX - B.sx, h = l - B.ly + scrollY - B.sy, g = B.pinned.filter((e) => {
								let t = e.getBoundingClientRect();
								return t.width > 0 && t.height > 0 && t.right > p.left && t.left < p.right && t.bottom > p.top && t.top < p.bottom;
							}), _ = scrollX === B.sx && scrollY === B.sy ? g.every((e) => B.painted.includes(e)) : B.rigid && !g.length && !B.pins.some((e) => e.right > m - G && e.left < m + D + G && e.bottom > h - J && e.top < h + A + q), y = !E && _ && B.size === `${u.width}:${u.height}` && Math.abs(m) < .05 && Math.abs(h) < .05, b = e.getTransform(), x = d !== B.key, ee = !E && B.ex + B.ey > 0 && _ && b.a === B.a && b.d === B.d && m - G > B.box.left - .05 && h - J > B.box.top - .05 && m + D + G < B.box.right + .05 && h + A + q < B.box.bottom + .05, S = B.scrolled;
							B.scrolled = !1, B.near !== Y.near && (B.near = Y.near, B.stale = !0);
							let te = f - B.at > (E ? 12 : 120), C = y && S, w = !!B.ctx && (B.stale || (ee ? i : x && !y || te && !C));
							if (clearTimeout(B.timer), B.timer = 0, B.ctx && w) {
								B.stale = !1, B.key = d, B.at = f, B.size = `${u.width}:${u.height}`, B.lx = s, B.ly = l, B.sx = scrollX, B.sy = scrollY;
								let e = E ? 0 : fe, t = E ? 0 : pe, i = Math.round(e * b.a), o = Math.round(t * b.d);
								B.ex = i, B.ey = o, B.a = b.a, B.d = b.d, B.e = b.e, B.f = b.f, B.box = {
									left: -G - e,
									top: -J - t,
									right: D + G + e,
									bottom: A + q + t
								};
								let c = {
									left: p.left - e,
									top: p.top - t,
									right: p.right + e,
									bottom: p.bottom + t
								};
								(B.canvas.width !== u.width + 2 * i || B.canvas.height !== u.height + 2 * o) && (B.canvas.width = u.width + 2 * i, B.canvas.height = u.height + 2 * o);
								let m = B.ctx;
								m.setTransform(1, 0, 0, 1, 0, 0), m.clearRect(0, 0, B.canvas.width, B.canvas.height), m.setTransform(b.a, b.b, b.c, b.d, b.e + i, b.f + o);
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
									skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!Y.near?.includes(e) || !!ce && e.matches(ce),
									onStale: () => {
										B.stale = !0, Y.dirty = !0, v.wake();
									},
									found: h
								}), B.pinned = h.pinned, B.rigid = !h.loose, B.painted = [], B.pins = [];
								for (let e of h.touched ? h.pinned : []) {
									let t = e.getBoundingClientRect();
									t.width > 0 && t.height > 0 && t.right > p.left && t.left < p.right && t.bottom > p.top && t.top < p.bottom && (B.painted.push(e), B.pins.push({
										left: t.left - s,
										top: t.top - l,
										right: t.right - s,
										bottom: t.bottom - l
									}));
								}
							}
							e.save(), e.setTransform(1, 0, 0, 1, 0, 0);
							let T = ee && !w, oe = T ? -Math.round(B.ex + B.a * m + B.e - b.e) : -B.ex, se = T ? -Math.round(B.ey + B.d * h + B.f - b.f) : -B.ey;
							e.drawImage(B.canvas, oe, se), e.restore(), (T ? !y || !S && f - B.at > ne.after : C && te && !w) && ae((e) => B.timer = e, () => {
								B.stale = !0, Y.repaint = !0, v.wake();
							});
							let O = `${u.width}:${u.height}:${oe}:${se}`, le = O !== B.read;
							return B.read = O, T && le && (ie = f), w || i || le;
						},
						refract: h(44, 37, Z) * Math.max(0, $?.refraction ?? 1),
						magnify: Math.max(0, $?.magnify ?? 0),
						dispersion: Math.max(0, $?.dispersion ?? .12),
						blurCenter: Math.max(0, $?.clearBlur ?? .35),
						blurEdge: Math.max(0, $?.clearBlurEdge ?? 2.2),
						frost: d(xe ? $?.dark?.tint ?? Je : Je),
						blur: Ye,
						blurMix: $?.frostMix,
						radial: $?.bendMode === "radial" ? .065 * Math.max(0, $?.refraction ?? 1) : void 0,
						bezel: W
					} : void 0,
					screenX: We.left + We.width / 2,
					screenY: We.top + We.height / 2,
					scale: We.width / Math.max(D * N, .001)
				};
			},
			drawn: () => {
				Ee || (Ee = !0, n.dataset.glassReady = "");
			},
			lost: () => {
				delete n.dataset.glassReady, Y.grow = 1;
			}
		}, He = () => n.matches(":disabled, [aria-disabled='true']"), X = () => {
			Y.dirty = !0, v.wake();
		};
		ge.current = X, ve.current = () => {
			k && !n.matches(":disabled") && (j && de.current === "merged" && ke.x >= C ? Le = !0 : G(), X());
		}, _e.current = () => {
			k && !n.matches(":disabled") && (Te && (V.v += w.x, H.v += w.y), Ie = Math.max(0, I.current ?? te), v.light(Y), X());
		}, S.set(n, () => {
			v.light(Y), X();
		});
		let Ue = () => S.delete(n), We = () => {
			k && !He() && (we = !0, v.wake());
		}, Z = () => {
			we = !1, v.wake();
		}, Ge = (e) => {
			k && e.pointerType === "mouse" && !He() && (Te = !0, X());
		}, Ke = () => {
			we = !1, Te = !1, X();
		}, Q = (O ? n.closest(O) : null) ?? n;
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
			if (!r) B.scrolled = !0;
			else if (r.contains(n)) B.stale = !0;
			else {
				let e = r.getBoundingClientRect(), n = t.getBoundingClientRect();
				if (!(e.right > n.left && e.left < n.right && e.bottom > n.top && e.top < n.bottom)) return;
			}
			Y.repaint = !0, v.wake();
		};
		return y && addEventListener("scroll", $, {
			passive: !0,
			capture: !0
		}), v.add(Y), () => {
			v.remove(Y), clearTimeout(B.timer), f.clearRect(0, 0, t.width, t.height), qe.disconnect(), Je.disconnect(), n.removeEventListener("glass-measure", X), Ye.disconnect(), removeEventListener("scroll", $, { capture: !0 }), Q.removeEventListener("pointerdown", We), Q.removeEventListener("pointerup", Z), Q.removeEventListener("pointercancel", Z), Q.removeEventListener("pointerenter", Ge), Q.removeEventListener("pointerleave", Ke), delete n.dataset.glassReady, delete n.dataset.glassTone, n.style.removeProperty("--glass-bend");
			for (let e of U) for (let t of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) e.el.style.removeProperty(t);
			t.style.scale = "", ge.current = null, _e.current = null, ve.current = null, Ue();
		};
	}, [
		e,
		re,
		E,
		fe,
		pe,
		me,
		ce,
		O,
		le,
		k,
		N
	]), /* @__PURE__ */ (0, y.jsxs)(y.Fragment, { children: [/* @__PURE__ */ (0, y.jsx)(j, {}), /* @__PURE__ */ (0, y.jsx)("canvas", {
		ref: F,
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
export { ce as a, j as i, M as n, A as o, le as r, ae as s, O as t };
