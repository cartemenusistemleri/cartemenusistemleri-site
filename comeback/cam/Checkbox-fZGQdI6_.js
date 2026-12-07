import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { P as t, T as n, V as r, _ as i, d as a, i as o, n as s, nt as c, s as l, t as u, v as d, y as f } from "./field-context-BV7r7itN.js";
import { _ as p, a as m, c as h, d as g, f as _, g as v, h as y, i as b, m as x, n as S, o as C, p as w, r as T, s as E, t as D, u as O, v as k } from "./shared-Drov4kSa.js";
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
	} : x(e);
}
function P(e) {
	let { store: t, element: i, options: a } = e, o = n(e), s = () => a().group?.(), l = () => !!a().parent, u = y(e, o, {
		owner: s,
		write(e, n, r) {
			let { reason: i, event: a } = r, s = {
				reason: i === "press" ? "item-press" : i,
				event: a
			};
			return (l() ? e.setAll(n === !0 && !e.allEnabledChecked(), s) : e.setChild(t.get().value, n === !0, s)) ? (o("checked", l() ? e.parentChecked() : e.checked(t.get().value), r), !0) : !1;
		}
	}), d = !1, f = (e, t) => t === !1 && e !== !1 && !!i("indicator");
	r(e, ["exiting"], (e, t) => "checked" in e && e.checked !== t.checked ? { exiting: f(t.checked, e.checked) } : void 0);
	let p = t.get().checked;
	return t.subscribe(() => {
		let { checked: e } = t.get();
		if (e === p) return;
		let n = p;
		p = e, d = !0, t.set({ exiting: f(n, e) });
	}), {
		...u,
		isChanged: () => d,
		internal: {
			...u.internal,
			joinGroup(e) {
				let n = s();
				if (!n) return () => {};
				let r = () => {
					let { name: e, disabled: r, readOnly: i, form: o } = M(a());
					t.set({
						checked: l() ? n.parentChecked() : n.checked(t.get().value),
						controls: l() && n.childIds() || void 0,
						name: e,
						disabled: r,
						readOnly: i,
						form: o
					});
				}, i = n.subscribe(r);
				if (r(), l()) return i;
				let o = () => n.register(t.get().value, e, () => c(t.get())), u = o(), { value: d } = t.get(), f = c(t.get()), p = t.subscribe(() => {
					let e = t.get();
					e.value === d ? c(e) !== f && n.internal.refreshChildren() : (d = e.value, u(), u = o()), f = c(e);
				});
				return () => {
					i(), p(), u();
				};
			},
			finishExit() {
				t.set({ exiting: !1 });
			}
		}
	};
}
var F = P, I = (e) => ({
	...w(e),
	indeterminate: e.checked === "indeterminate"
}), L = /* @__PURE__ */ t({
	name: "checkbox",
	options: {
		checked: _,
		defaultChecked: _,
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
			...k(t ? {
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
		let { root: t, input: n } = p("checkbox", e, I);
		return {
			root: e({
				...t,
				live: i((e) => ({ "aria-controls": e.controls })),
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
				attrs: (e) => v(e),
				bind(e, { api: t, store: n, props: r }) {
					let i, a = n.get().checked !== !1;
					a && t.isChanged() && (i = d(e));
					let o = n.subscribe(() => {
						let { checked: o, exiting: s } = n.get();
						e.toggleAttribute("data-checked", o === !0), e.toggleAttribute("data-unchecked", o === !1), e.toggleAttribute("data-indeterminate", o === "indeterminate"), o !== !1 !== a && (a = o !== !1, i?.(), i = void 0, a ? i = d(e) : (s || r.keepMounted) && (i = f(e, () => {
							i = void 0, t.internal.finishExit();
						})));
					});
					return () => {
						o(), i?.();
					};
				}
			})
		};
	},
	agent: { actions: ["setChecked"] }
}), R = /* @__PURE__ */ e(A(), 1), z = j(), B = o(L, {
	root: "button",
	indicator: "span"
}), V = R.createContext(null);
function H() {
	return a(L, "input", {}, {}, "input");
}
function U({ disabled: e, name: t, render: n, ...r }) {
	let i = R.useContext(V), a = s(), o = i ? null : a;
	return /* @__PURE__ */ (0, z.jsx)(B.Root, {
		...r,
		disabled: e || o?.disabled,
		name: t ?? o?.name,
		group: i ? l(i, () => i.api) : void 0,
		render: u(o, "button", n, /* @__PURE__ */ (0, z.jsx)(H, {}))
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
	}, { canvasRef: u } = T({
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
			let a = h(i.fill, +!!n, 18, 1, e), o = h(i.press, +!!r(), b.omega, b.zeta, e);
			return a || o;
		},
		draw(n, r, l) {
			let u = c.current, d = K.x * s, f = K.top * s, p = t / G * e;
			O(n, d, f, e, e, p), n.fillStyle = l.well, n.fill();
			let h = C(u.fill.x);
			h > 0 && (n.save(), n.globalAlpha = h, O(n, d, f, e, e, p), n.fillStyle = a ?? l.accent, n.fill(), o(n, h, d + e / 2, f + e / 2, e, l), n.restore());
			let _ = g(E, G * q * i / 120), v = {
				..._,
				restRefraction: _.refraction * J,
				cornerRadius: t * q * i
			}, y = m(u.press.x, {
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
	let d = (0, R.useId)(), [f, p] = S(e, t), m = W[s], h = (0, R.useRef)(!1), g = Y({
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
			className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${D}`,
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
