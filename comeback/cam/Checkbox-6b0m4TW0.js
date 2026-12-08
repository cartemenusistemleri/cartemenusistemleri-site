import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./presence-C8Ujmvqy.js";
import { a as r, d as i, g as a, j as o, n as s } from "./use-primitive-DBU3jVmm.js";
import { c } from "./form-C-9FIhsY.js";
import { _ as l, a as u, c as d, d as f, f as p, g as m, h, i as g, m as _, n as v, o as y, p as b, r as x, s as S, t as C, u as w, v as T } from "./shared-DyNiFJKG.js";
import { r as E } from "./live-ZiqFTyS5.js";
import { n as D } from "./input-source-pET3ECMr.js";
import { n as O, t as k } from "./jsx-runtime-CeLZwjoV.js";
import { n as A, t as j } from "./field-context-CkDo3Iox.js";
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
	let { store: t, element: n, options: r } = e, i = D(e), a = () => r().group?.(), s = () => !!r().parent, l = h(e, i, {
		owner: a,
		write(e, n, r) {
			let { reason: a, event: o } = r, c = {
				reason: a === "press" ? "item-press" : a,
				event: o
			};
			return (s() ? e.setAll(n === !0 && !e.allEnabledChecked(), c) : e.setChild(t.get().value, n === !0, c)) ? (i("checked", s() ? e.parentChecked() : e.checked(t.get().value), r), !0) : !1;
		}
	}), u = !1, d = (e, t) => t === !1 && e !== !1 && !!n("indicator");
	o(e, ["exiting"], (e, t) => "checked" in e && e.checked !== t.checked ? { exiting: d(t.checked, e.checked) } : void 0);
	let f = t.get().checked;
	return t.subscribe(() => {
		let { checked: e } = t.get();
		if (e === f) return;
		let n = f;
		f = e, u = !0, t.set({ exiting: d(n, e) });
	}), {
		...l,
		isChanged: () => u,
		internal: {
			...l.internal,
			joinGroup(e) {
				let n = a();
				if (!n) return () => {};
				let i = () => {
					let { name: e, disabled: i, readOnly: a, form: o } = M(r());
					t.set({
						checked: s() ? n.parentChecked() : n.checked(t.get().value),
						controls: s() && n.childIds() || void 0,
						name: e,
						disabled: i,
						readOnly: a,
						form: o
					});
				}, o = n.subscribe(i);
				if (i(), s()) return o;
				let l = () => n.register(t.get().value, e, () => c(t.get())), u = l(), { value: d } = t.get(), f = c(t.get()), p = t.subscribe(() => {
					let e = t.get();
					e.value === d ? c(e) !== f && n.internal.refreshChildren() : (d = e.value, u(), u = l()), f = c(e);
				});
				return () => {
					o(), p(), u();
				};
			},
			finishExit() {
				t.set({ exiting: !1 });
			}
		}
	};
}
var F = P, I = (e) => ({
	...b(e),
	indeterminate: e.checked === "indeterminate"
}), L = /* @__PURE__ */ a({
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
		let { root: r, input: i } = l("checkbox", e, I);
		return {
			root: e({
				...r,
				live: E((e) => ({ "aria-controls": e.controls })),
				bind: (e, t) => {
					let n = t.api.internal.joinGroup(e), i = r.bind?.(e, t);
					return () => {
						i?.(), n();
					};
				}
			}),
			input: i,
			indicator: e({
				props: { keepMounted: "boolean" },
				present: (e, { props: t }) => !!t.keepMounted || e.checked !== !1 || e.exiting,
				state: I,
				attrs: (e) => m(e),
				bind(e, { api: r, store: i, props: a }) {
					let o, s = i.get().checked !== !1;
					s && r.isChanged() && (o = n(e));
					let c = i.subscribe(() => {
						let { checked: c, exiting: l } = i.get();
						e.toggleAttribute("data-checked", c === !0), e.toggleAttribute("data-unchecked", c === !1), e.toggleAttribute("data-indeterminate", c === "indeterminate"), c !== !1 !== s && (s = c !== !1, o?.(), o = void 0, s ? o = n(e) : (l || a.keepMounted) && (o = t(e, () => {
							o = void 0, r.internal.finishExit();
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
}), R = /* @__PURE__ */ e(O(), 1), z = k(), B = s(L, {
	root: "button",
	indicator: "span"
}), V = R.createContext(null);
function H() {
	return i(L, "input", {}, {}, "input");
}
function U({ disabled: e, name: t, render: n, ...i }) {
	let a = R.useContext(V), o = A(), s = a ? null : o;
	return /* @__PURE__ */ (0, z.jsx)(B.Root, {
		...i,
		disabled: e || s?.disabled,
		name: t ?? s?.name,
		group: a ? r(a, () => a.api) : void 0,
		render: j(s, "button", n, /* @__PURE__ */ (0, z.jsx)(H, {}))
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
