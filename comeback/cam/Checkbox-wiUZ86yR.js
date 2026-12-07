import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { c as t, n, t as r } from "./presence-j-JhlKVp.js";
import { a as i, d as a, g as o, j as s, n as c } from "./use-primitive-pI7agA-m.js";
import { s as l } from "./form-BLe_4HxQ.js";
import { _ as u, a as d, c as f, d as p, f as m, g as h, h as g, i as _, m as v, n as y, o as b, p as x, r as S, s as C, t as w, u as T, v as E } from "./shared-REK4lzhD.js";
import { a as D, n as O, t as k } from "./field-context-Du-HJoN6.js";
import { n as A, t as j } from "./jsx-runtime-CeLZwjoV.js";
// node_modules/@ui-sdk/core/dist/components/checkbox/checkbox.js
function M(e) {
	let t = e.group?.();
	if (!t) return;
	let n = !!e.parent;
	return {
		checked: n ? t.parentChecked() : t.checked(e.value ?? "on"),
		name: n ? void 0 : e.name ?? t.name(),
		disabled: !!e.disabled || t.disabled(),
		readOnly: !!e.readOnly || t.readOnly(),
		form: e.form ?? t.form()
	};
}
function N(e) {
	let t = M(e);
	return t ? {
		...t,
		required: !!e.required,
		value: e.value ?? "on"
	} : v(e);
}
function P(e) {
	let { store: n, element: r, options: i } = e, a = t(e), o = () => i().group?.(), c = () => !!i().parent, u = g(e, a, {
		owner: o,
		write(e, t, r) {
			let { reason: i, event: o } = r, s = {
				reason: i === "press" ? "item-press" : i,
				event: o
			};
			return (c() ? e.setAll(t === !0 && !e.allEnabledChecked(), s) : e.setChild(n.get().value, t === !0, s)) ? (a("checked", c() ? e.parentChecked() : e.checked(n.get().value), r), !0) : !1;
		}
	}), d = !1, f = (e, t) => t === !1 && e !== !1 && !!r("indicator");
	s(e, ["exiting"], (e, t) => "checked" in e && e.checked !== t.checked ? { exiting: f(t.checked, e.checked) } : void 0);
	let p = n.get().checked;
	return n.subscribe(() => {
		let { checked: e } = n.get();
		if (e === p) return;
		let t = p;
		p = e, d = !0, n.set({ exiting: f(t, e) });
	}), {
		...u,
		isChanged: () => d,
		internal: {
			...u.internal,
			joinGroup(e) {
				let t = o();
				if (!t) return () => {};
				let r = () => {
					let { name: e, disabled: r, readOnly: a, form: o } = M(i());
					n.set({
						checked: c() ? t.parentChecked() : t.checked(n.get().value),
						controls: c() && t.childIds() || void 0,
						name: e,
						disabled: r,
						readOnly: a,
						form: o
					});
				}, a = t.subscribe(r);
				if (r(), c()) return a;
				let s = () => t.register(n.get().value, e, () => l(n.get())), u = s(), { value: d } = n.get(), f = l(n.get()), p = n.subscribe(() => {
					let e = n.get();
					e.value === d ? l(e) !== f && t.internal.refreshChildren() : (d = e.value, u(), u = s()), f = l(e);
				});
				return () => {
					a(), p(), u();
				};
			},
			finishExit() {
				n.set({ exiting: !1 });
			}
		}
	};
}
var F = P, I = (e) => ({
	...x(e),
	indeterminate: e.checked === "indeterminate"
}), L = /* @__PURE__ */ o({
	name: "checkbox",
	options: {
		checked: m,
		defaultChecked: m,
		onCheckedChange: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		value: "string",
		form: "string",
		controller: "value",
		parent: "boolean",
		group: "value"
	},
	state: (e) => {
		let t = M(e);
		return {
			...E(t ? {
				...e,
				...t
			} : e),
			exiting: !1,
			controls: void 0
		};
	},
	controlled: ["checked"],
	live: ["controls"],
	sync: N,
	api: F,
	slots: (e) => {
		let { root: t, input: i } = u("checkbox", e, I);
		return {
			root: e({
				...t,
				live: D((e) => ({ "aria-controls": e.controls })),
				bind: (e, n) => {
					let r = n.api.internal.joinGroup(e), i = t.bind?.(e, n);
					return () => {
						i?.(), r();
					};
				}
			}),
			input: i,
			indicator: e({
				props: { keepMounted: "boolean" },
				present: (e, { props: t }) => !!t.keepMounted || e.checked !== !1 || e.exiting,
				state: I,
				attrs: (e) => h(e),
				bind(e, { api: t, store: i, props: a }) {
					let o, s = i.get().checked !== !1;
					s && t.isChanged() && (o = r(e));
					let c = i.subscribe(() => {
						let { checked: c, exiting: l } = i.get();
						e.toggleAttribute("data-checked", c === !0), e.toggleAttribute("data-unchecked", c === !1), e.toggleAttribute("data-indeterminate", c === "indeterminate"), c !== !1 !== s && (s = c !== !1, o?.(), o = void 0, s ? o = r(e) : (l || a.keepMounted) && (o = n(e, () => {
							o = void 0, t.internal.finishExit();
						})));
					});
					return () => {
						c(), o?.();
					};
				}
			})
		};
	},
	agent: { actions: ["setChecked"] }
}), R = /* @__PURE__ */ e(A(), 1), z = j(), B = c(L, {
	root: "button",
	indicator: "span"
}), V = R.createContext(null);
function H() {
	return a(L, "input", {}, {}, "input");
}
function U({ disabled: e, name: t, render: n, ...r }) {
	let a = R.useContext(V), o = O(), s = a ? null : o;
	return /* @__PURE__ */ (0, z.jsx)(B.Root, {
		...r,
		disabled: e || s?.disabled,
		name: t ?? s?.name,
		group: a ? i(a, () => a.api) : void 0,
		render: k(s, "button", n, /* @__PURE__ */ (0, z.jsx)(H, {}))
	});
}
B.Indicator;
// src/components/liquid-glass/controls/Checkbox.tsx
var W = {
	sm: 18,
	md: 22,
	lg: 28
}, G = 100, K = {
	x: 40,
	top: 40,
	bottom: 120
}, q = 1.2, J = .55;
function Y({ box: e, radius: t, on: n, pressed: r, swell: i, color: a, drawMark: o }) {
	let s = e / G, c = (0, R.useRef)({
		fill: {
			x: +!!n,
			v: 0
		},
		press: {
			x: 0,
			v: 0
		}
	}), l = {
		width: (G + K.x * 2) * s,
		height: (G + K.top + K.bottom) * s
	}, { canvasRef: u } = S({
		...l,
		unit: s,
		cursorLight: !0,
		step(e, t) {
			let i = c.current;
			if (t) return i.fill = {
				x: +!!n,
				v: 0
			}, i.press = {
				x: +!!r(),
				v: 0
			}, !1;
			let a = f(i.fill, +!!n, 18, 1, e), o = f(i.press, +!!r(), _.omega, _.zeta, e);
			return a || o;
		},
		draw(n, r, l) {
			let u = c.current, f = K.x * s, m = K.top * s, h = t / G * e;
			T(n, f, m, e, e, h), n.fillStyle = l.well, n.fill();
			let g = b(u.fill.x);
			g > 0 && (n.save(), n.globalAlpha = g, T(n, f, m, e, e, h), n.fillStyle = a ?? l.accent, n.fill(), o(n, g, f + e / 2, m + e / 2, e, l), n.restore());
			let _ = p(C, G * q * i / 120), v = {
				..._,
				restRefraction: _.refraction * J,
				cornerRadius: t * q * i
			}, y = d(u.press.x, {
				w: G * q,
				h: G * q
			}, {
				w: G * q * i,
				h: G * q * i
			}, 0, v);
			return y.radius = t * (y.hy / (G / 2)), {
				...y,
				x: K.x + G / 2,
				y: K.top + G / 2,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0
			};
		}
	});
	return /* @__PURE__ */ (0, z.jsx)("canvas", {
		ref: u,
		"aria-hidden": "true",
		className: "pointer-events-none absolute",
		style: {
			left: -K.x * s,
			top: -K.top * s,
			...l
		}
	});
}
function X({ checked: e = !0, onChange: t, label: n = "Remember this device", description: r, theme: i, color: a, shape: o = "rounded", size: s = "md", disabled: c = !1, name: l, swell: u = 1.18 }) {
	let d = (0, R.useId)(), [f, p] = y(e, t), m = W[s], h = (0, R.useRef)(!1), g = Y({
		box: m,
		radius: o === "circle" ? G / 2 : 30,
		on: f,
		pressed: () => h.current,
		swell: u,
		color: a,
		drawMark(e, t, n, r, i) {
			if (t <= .02) return;
			let a = [
				[-.27, .02],
				[-.08, .2],
				[.29, -.2]
			].map(([e, t]) => [n + e * i, r + t * i]), o = Math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]), s = Math.hypot(a[2][0] - a[1][0], a[2][1] - a[1][1]);
			e.save(), e.strokeStyle = "#ffffff", e.lineWidth = i * .13, e.lineCap = "round", e.lineJoin = "round", e.setLineDash([o + s, o + s]), e.lineDashOffset = (o + s) * (1 - t), e.beginPath(), e.moveTo(a[0][0], a[0][1]), e.lineTo(a[1][0], a[1][1]), e.lineTo(a[2][0], a[2][1]), e.stroke(), e.restore();
		}
	});
	return /* @__PURE__ */ (0, z.jsxs)("div", {
		"data-theme": i,
		className: "inline-flex items-start gap-3",
		children: [/* @__PURE__ */ (0, z.jsx)(U, {
			id: d,
			checked: f,
			onCheckedChange: (e) => p(e === !0),
			disabled: c,
			name: l,
			onPointerDown: () => h.current = !0,
			onPointerUp: () => h.current = !1,
			onPointerLeave: () => h.current = !1,
			onPointerCancel: () => h.current = !1,
			className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${w}`,
			style: {
				width: m,
				height: m,
				borderRadius: o === "circle" ? m / 2 : m * .3
			},
			children: g
		}), n && /* @__PURE__ */ (0, z.jsxs)("label", {
			htmlFor: d,
			className: "relative flex cursor-pointer flex-col justify-center select-none",
			style: { minHeight: m },
			children: [/* @__PURE__ */ (0, z.jsx)("span", {
				className: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white",
				children: n
			}), r && /* @__PURE__ */ (0, z.jsx)("span", {
				className: "text-[12px] text-neutral-500",
				children: r
			})]
		})]
	});
}
export { X as Checkbox, X as default };
