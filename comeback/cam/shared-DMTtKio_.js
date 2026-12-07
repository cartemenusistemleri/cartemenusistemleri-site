import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t } from "./jsx-runtime-CeLZwjoV.js";
import { y as n } from "./use-primitive-BNPjnd12.js";
import { _ as r, d as i, f as a, h as o, l as s, m as c, o as l, s as u, u as d } from "./field-context-vG7D46an.js";
// node_modules/@ui-sdk/core/dist/foundation/forms/toggle-control.js
function f(e) {
	if (e !== null) return e === "indeterminate" ? "indeterminate" : e !== "false";
}
function p(e) {
	let t = e.checked ?? e.defaultChecked ?? !1;
	return {
		checked: t,
		initial: t,
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		value: e.value ?? "on",
		form: e.form,
		formDisabled: !1
	};
}
function m(e) {
	return {
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		value: e.value ?? "on",
		form: e.form,
		...e.defaultChecked === void 0 ? {} : { initial: e.defaultChecked },
		...e.checked === void 0 ? {} : { checked: e.checked }
	};
}
function h({ store: e, element: t, options: n }, i, o) {
	let c = () => {
		let e = t("root");
		return d(e) ? e : t("input");
	}, l = () => {
		let e = t("root");
		return d(e)?.form ?? t("input")?.form ?? o?.owner()?.formOwner();
	};
	function u(e, t) {
		let n = o?.owner();
		return o && n ? o.write(n, e, t) : i("checked", e, t);
	}
	function f(t, { reason: n = "imperative", event: r } = {}) {
		let i = e.get();
		if (a(i) || i.readOnly) return !1;
		let o = u(t, {
			reason: n,
			event: r
		});
		return o && n !== "restore" && s(c()), o;
	}
	return {
		getChecked: () => e.get().checked,
		setChecked: (e, t) => f(e, t),
		toggle(t = {}) {
			return f(e.get().checked !== !0, t);
		},
		focus: () => t("root")?.focus(),
		form: l,
		internal: {
			restore(e) {
				u(e === "indeterminate" ? "indeterminate" : e === "true", { reason: "restore" });
			},
			reset() {
				o?.owner() || r(n().checked, n().defaultChecked) || i("checked", e.get().initial, { reason: "reset" });
			},
			setFormDisabled(t) {
				e.set({ formDisabled: t });
			},
			root: () => t("root")
		}
	};
}
var g = (e) => e instanceof HTMLButtonElement, _ = (e) => ({
	checked: e.checked === !0,
	disabled: a(e),
	readOnly: e.readOnly,
	required: e.required
}), v = (e) => ({
	...n(e.checked),
	"data-disabled": a(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0
});
function y(e, t, n) {
	return {
		root: t({
			...e === "checkbox" ? { role: "checkbox" } : { role: "switch" },
			focus: "tab-stop",
			state: n,
			attrs: (e) => ({
				type: "button",
				"aria-checked": e.checked === "indeterminate" ? "mixed" : String(e.checked),
				"aria-readonly": e.readOnly ? "true" : void 0,
				"aria-required": e.required ? "true" : void 0,
				"aria-disabled": a(e) ? "true" : void 0,
				disabled: e.disabled ? "" : void 0,
				tabindex: a(e) ? void 0 : "0",
				...v(e)
			}),
			press: ({ api: e }, t) => {
				t?.preventDefault(), e.toggle({
					reason: "press",
					event: t
				});
			},
			on: {
				keydown: (e, { api: t, el: n }) => {
					e.key === "Enter" ? (e.preventDefault(), e.repeat || c(t.form())) : e.key === " " && !g(n) && e.preventDefault();
				},
				keyup: (e, { api: t, el: n }) => {
					e.key === " " && !g(n) && t.toggle({
						reason: "press",
						event: e
					});
				}
			},
			bind: (e, { api: t, store: n }) => u(e, {
				value: () => n.get().checked === !0 && n.get().name !== void 0 ? n.get().value : null,
				state: () => String(n.get().checked),
				restore: t.internal.restore,
				valueMissing: () => n.get().required && n.get().checked !== !0,
				message: () => o("checkbox"),
				reset: t.internal.reset,
				disabled: t.internal.setFormDisabled,
				subscribe: n.subscribe
			})
		}),
		input: t({
			attrs: (e) => ({
				type: "checkbox",
				name: e.name,
				value: e.value,
				form: e.form,
				checked: e.initial === !0 ? "" : void 0,
				required: e.required ? "" : void 0,
				disabled: e.disabled ? "" : void 0,
				"aria-hidden": "true",
				tabindex: "-1",
				style: i
			}),
			bind: (e, { api: t, store: n }) => l(e, {
				checked: () => n.get().checked === !0,
				indeterminate: () => n.get().checked === "indeterminate",
				subscribe: n.subscribe,
				focus: t.focus,
				control: t.internal.root,
				activate: (e) => t.toggle({
					reason: "press",
					event: e
				}),
				reset: t.internal.reset,
				disabled: t.internal.setFormDisabled
			})
		})
	};
}
// src/components/liquid-glass/controls/glass/draw.ts
function b(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(a, r / 2, i / 2));
	e.beginPath(), e.roundRect(t, n, Math.max(r, 0), Math.max(i, 0), o);
}
function x(e, t) {
	let { x: n, y: r, length: i, height: a, fillEnd: o } = t;
	b(e, n, r - a / 2, i, a, a / 2), e.fillStyle = t.track, e.fill();
	let s = Math.max(n + a, o);
	o <= n || (t.fillOpacity ?? 1) <= 0 || (e.save(), e.globalAlpha = t.fillOpacity ?? 1, b(e, n, r - a / 2, s - n, a, a / 2), e.fillStyle = t.accent, e.fill(), e.restore());
}
function S(e, t) {
	return {
		...e,
		refraction: e.refraction * t,
		restRefraction: e.restRefraction * t,
		bevelWidth: e.bevelWidth * t,
		shadowSoftness: e.shadowSoftness * t,
		shadowOffset: e.shadowOffset * t
	};
}
// src/components/liquid-glass/controls/glass/physics.ts
function C(e, t, n, r, i) {
	let a = e.x - t;
	if (r > .9995) {
		let r = e.v + n * a, o = Math.exp(-n * i);
		e.x = t + (a + r * i) * o, e.v = (e.v - n * r * i) * o;
	} else {
		let o = n * Math.sqrt(1 - r * r), s = (e.v + r * n * a) / o, c = Math.exp(-r * n * i), l = Math.cos(o * i), u = Math.sin(o * i), d = (a * l + s * u) * c;
		e.x = t + d, e.v = c * o * (s * l - a * u) - r * n * d;
	}
	let o = Math.abs(e.x - t) < 5e-4 * Math.max(1, Math.abs(t)) && Math.abs(e.v) < .005;
	return o && (e.x = t, e.v = 0), !o;
}
var w = {
	omega: 16,
	zeta: .6
}, T = (e, t, n) => e + (t - e) * n, E = (e) => Math.max(0, Math.min(1, e)), D = {
	refraction: 37,
	restRefraction: 6,
	bevelWidth: 62,
	cornerRadius: 126,
	magnification: 0,
	dispersion: .12,
	blurCenter: .35,
	blurEdge: 2.2,
	frostBlur: 4,
	rimIntensity: .55,
	topReflection: .3,
	innerShading: .1,
	causticStrength: .08,
	shadowOpacity: .12,
	shadowSoftness: 34,
	shadowOffset: 22
};
function O(e, t, n, r, i = D) {
	let a = Math.max(-.12, Math.min(1.15, e)), o = E(e), s = T(t.w / 2, n.w / 2, a), c = T(t.h / 2, n.h / 2, a), l = r * (1 - o), u = 1 - l;
	return {
		hx: s,
		hy: c,
		radius: Math.min(T(t.h / 2, i.cornerRadius, o), Math.min(s, c) - 1),
		bevel: Math.max(T(t.h * .42, i.bevelWidth, o), 2),
		refract: T(i.restRefraction, i.refraction, o) * T(.06, 1, u),
		mag: i.magnification * o,
		disp: i.dispersion * u,
		blurCenter: T(i.blurCenter, i.frostBlur, l),
		blurEdge: T(i.blurEdge, i.frostBlur, l),
		frost: l,
		rim: i.rimIntensity * T(.04, 1, u),
		caustic: i.causticStrength * u,
		inner: i.innerShading * u,
		topRefl: i.topReflection * u,
		shadowOpacity: i.shadowOpacity * T(.55, 1, o) * u,
		shadowSoftness: i.shadowSoftness * T(.6, 1, o),
		shadowOffset: i.shadowOffset * T(.5, 1, o)
	};
}
// src/components/liquid-glass/controls/glass/useGlassCanvas.ts
var k = /* @__PURE__ */ e(t(), 1);
function A(e) {
	let t = (0, k.useRef)(null), n = (0, k.useRef)(e);
	n.current = e;
	let r = (0, k.useRef)(null);
	return (0, k.useEffect)(() => {
		let e = t.current;
		if (!e) return;
		let i = !1;
		return import("./runtime-Ctl7qDYx.js").then(({ getGlassRuntime: e }) => e()).then((t) => t.createView(e, () => n.current)).then((e) => {
			i ? e.dispose() : r.current = e;
		}).catch((e) => console.warn("Liquid glass renderer unavailable", e)), () => {
			i = !0, r.current?.dispose(), r.current = null;
		};
	}, []), (0, k.useEffect)(() => {
		r.current?.invalidate();
	}), {
		canvasRef: t,
		invalidate: (0, k.useCallback)(() => r.current?.invalidate(), []),
		stats: (0, k.useCallback)(() => r.current?.stats() ?? {
			renders: 0,
			ms: 0
		}, [])
	};
}
// src/components/liquid-glass/controls/shared.ts
function j(e, t) {
	let [n, r] = (0, k.useState)(e);
	return (0, k.useEffect)(() => r(e), [e]), [n, (e) => {
		r(e), t?.(e);
	}];
}
var M = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]";
export { y as _, O as a, C as c, S as d, f, v as g, h, w as i, x as l, m, j as n, E as o, _ as p, A as r, D as s, M as t, b as u, p as v };
