import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { C as t, K as n, M as r, _ as i, a, d as o, g as s, n as c } from "./use-primitive-BNPjnd12.js";
import { _ as l, a as u, c as d, d as f, f as p, g as m, h, i as g, m as _, n as v, o as y, p as b, r as x, s as S, t as C, u as w, v as T } from "./shared-DMTtKio_.js";
import { a as E, f as D, n as O, t as k } from "./field-context-vG7D46an.js";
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
	} : _(e);
}
function P(e) {
	let { store: r, element: i, options: a } = e, o = t(e), s = () => a().group?.(), c = () => !!a().parent, l = h(e, o, {
		owner: s,
		write(e, t, n) {
			let { reason: i, event: a } = n, s = {
				reason: i === "press" ? "item-press" : i,
				event: a
			};
			return (c() ? e.setAll(t === !0 && !e.allEnabledChecked(), s) : e.setChild(r.get().value, t === !0, s)) ? (o("checked", c() ? e.parentChecked() : e.checked(r.get().value), n), !0) : !1;
		}
	}), u = !1, d = (e, t) => t === !1 && e !== !1 && !!i("indicator");
	n(e, ["exiting"], (e, t) => "checked" in e && e.checked !== t.checked ? { exiting: d(t.checked, e.checked) } : void 0);
	let f = r.get().checked;
	return r.subscribe(() => {
		let { checked: e } = r.get();
		if (e === f) return;
		let t = f;
		f = e, u = !0, r.set({ exiting: d(t, e) });
	}), {
		...l,
		isChanged: () => u,
		internal: {
			...l.internal,
			joinGroup(e) {
				let t = s();
				if (!t) return () => {};
				let n = () => {
					let { name: e, disabled: n, readOnly: i, form: o } = M(a());
					r.set({
						checked: c() ? t.parentChecked() : t.checked(r.get().value),
						controls: c() && t.childIds() || void 0,
						name: e,
						disabled: n,
						readOnly: i,
						form: o
					});
				}, i = t.subscribe(n);
				if (n(), c()) return i;
				let o = () => t.register(r.get().value, e, () => D(r.get())), l = o(), { value: u } = r.get(), d = D(r.get()), f = r.subscribe(() => {
					let e = r.get();
					e.value === u ? D(e) !== d && t.internal.refreshChildren() : (u = e.value, l(), l = o()), d = D(e);
				});
				return () => {
					i(), f(), l();
				};
			},
			finishExit() {
				r.set({ exiting: !1 });
			}
		}
	};
}
var F = P, I = (e) => ({
	...b(e),
	indeterminate: e.checked === "indeterminate"
}), L = /* @__PURE__ */ r({
	name: "checkbox",
	options: {
		checked: p,
		defaultChecked: p,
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
			...T(t ? {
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
		let { root: t, input: n } = l("checkbox", e, I);
		return {
			root: e({
				...t,
				live: E((e) => ({ "aria-controls": e.controls })),
				bind: (e, n) => {
					let r = n.api.internal.joinGroup(e), i = t.bind?.(e, n);
					return () => {
						i?.(), r();
					};
				}
			}),
			input: n,
			indicator: e({
				props: { keepMounted: "boolean" },
				present: (e, { props: t }) => !!t.keepMounted || e.checked !== !1 || e.exiting,
				state: I,
				attrs: (e) => m(e),
				bind(e, { api: t, store: n, props: r }) {
					let a, o = n.get().checked !== !1;
					o && t.isChanged() && (a = s(e));
					let c = n.subscribe(() => {
						let { checked: c, exiting: l } = n.get();
						e.toggleAttribute("data-checked", c === !0), e.toggleAttribute("data-unchecked", c === !1), e.toggleAttribute("data-indeterminate", c === "indeterminate"), c !== !1 !== o && (o = c !== !1, a?.(), a = void 0, o ? a = s(e) : (l || r.keepMounted) && (a = i(e, () => {
							a = void 0, t.internal.finishExit();
						})));
					});
					return () => {
						c(), a?.();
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
	return o(L, "input", {}, {}, "input");
}
function U({ disabled: e, name: t, render: n, ...r }) {
	let i = R.useContext(V), o = O(), s = i ? null : o;
	return /* @__PURE__ */ (0, z.jsx)(B.Root, {
		...r,
		disabled: e || s?.disabled,
		name: t ?? s?.name,
		group: i ? a(i, () => i.api) : void 0,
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
	}, { canvasRef: p } = x({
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
			let a = d(i.fill, +!!n, 18, 1, e), o = d(i.press, +!!r(), g.omega, g.zeta, e);
			return a || o;
		},
		draw(n, r, l) {
			let d = c.current, p = K.x * s, m = K.top * s, h = t / G * e;
			w(n, p, m, e, e, h), n.fillStyle = l.well, n.fill();
			let g = y(d.fill.x);
			g > 0 && (n.save(), n.globalAlpha = g, w(n, p, m, e, e, h), n.fillStyle = a ?? l.accent, n.fill(), o(n, g, p + e / 2, m + e / 2, e, l), n.restore());
			let _ = f(S, G * q * i / 120), v = {
				..._,
				restRefraction: _.refraction * J,
				cornerRadius: t * q * i
			}, b = u(d.press.x, {
				w: G * q,
				h: G * q
			}, {
				w: G * q * i,
				h: G * q * i
			}, 0, v);
			return b.radius = t * (b.hy / (G / 2)), {
				...b,
				x: K.x + G / 2,
				y: K.top + G / 2,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0
			};
		}
	});
	return /* @__PURE__ */ (0, z.jsx)("canvas", {
		ref: p,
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
	let d = (0, R.useId)(), [f, p] = v(e, t), m = W[s], h = (0, R.useRef)(!1), g = Y({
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
			className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${C}`,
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
